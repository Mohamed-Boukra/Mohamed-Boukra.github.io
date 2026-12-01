import type { UiStrings } from '../lib/data';
import { SECTIONS } from '../lib/career';

export interface PaletteItem {
  id: string;
  label: string;
  meta: string;
  kind: 'section' | 'command';
  run: () => void;
}

function fuzzyScore(query: string, target: string): number {
  const q = query.toLowerCase();
  const t = target.toLowerCase();
  if (!q) return 1;
  if (t.includes(q)) return 100 - t.indexOf(q);
  let qi = 0;
  let score = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) {
      qi++;
      score += 2;
    }
  }
  return qi === q.length ? score : 0;
}

export interface PaletteController {
  open: () => void;
  close: () => void;
  toggle: () => void;
}

export function mountCommandPalette(
  ui: UiStrings,
  onJumpSection: (id: string) => void,
  onRunCommand: (cmd: string) => void
): PaletteController {
  const backdrop = document.createElement('div');
  backdrop.id = 'cmd-palette';
  backdrop.className = 'palette-backdrop';
  backdrop.hidden = true;
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', ui.palette.placeholder);

  const box = document.createElement('div');
  box.className = 'palette-box';

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'palette-input';
  input.placeholder = ui.palette.placeholder;
  input.setAttribute('aria-label', ui.palette.placeholder);

  const list = document.createElement('ul');
  list.className = 'palette-results';
  list.setAttribute('role', 'listbox');

  box.append(input, list);
  backdrop.appendChild(box);
  document.body.appendChild(backdrop);

  const items: PaletteItem[] = [
    ...SECTIONS.map((s) => ({
      id: `sec-${s.id}`,
      label: ui.sections[s.key],
      meta: ui.palette.sectionsGroup,
      kind: 'section' as const,
      run: () => onJumpSection(s.id),
    })),
    ...Object.entries(ui.shell.helpCommands).map(([cmd, desc]) => ({
      id: `cmd-${cmd}`,
      label: cmd,
      meta: desc,
      kind: 'command' as const,
      run: () => onRunCommand(cmd),
    })),
  ];

  let filtered: PaletteItem[] = items.slice(0, 12);
  let selectedIdx = 0;

  const render = () => {
    list.replaceChildren();
    if (filtered.length === 0) {
      const emptyLi = document.createElement('li');
      emptyLi.className = 'palette-item';
      emptyLi.textContent = ui.palette.empty;
      list.appendChild(emptyLi);
      return;
    }
    filtered.forEach((item, idx) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'palette-item';
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', idx === selectedIdx ? 'true' : 'false');

      const left = document.createElement('span');
      left.textContent = item.kind === 'command' ? `>_ ${item.label}` : `# ${item.label}`;
      const right = document.createElement('span');
      right.className = 'palette-item-meta';
      right.textContent = item.meta;

      btn.append(left, right);
      btn.addEventListener('click', () => {
        close();
        item.run();
      });
      li.appendChild(btn);
      list.appendChild(li);
    });
  };

  const open = () => {
    backdrop.hidden = false;
    input.value = '';
    filtered = items.slice(0, 12);
    selectedIdx = 0;
    render();
    input.focus();
  };

  const close = () => {
    backdrop.hidden = true;
  };

  input.addEventListener('input', () => {
    const q = input.value.trim();
    if (!q) {
      filtered = items.slice(0, 12);
    } else {
      filtered = items
        .map((it) => ({ it, score: Math.max(fuzzyScore(q, it.label), fuzzyScore(q, it.meta) * 0.5) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 12)
        .map((x) => x.it);
    }
    selectedIdx = 0;
    render();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) {
        selectedIdx = (selectedIdx + 1) % filtered.length;
        render();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) {
        selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
        render();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = filtered[selectedIdx];
      if (chosen) {
        close();
        chosen.run();
      }
    }
  });

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });

  return {
    open,
    close,
    toggle: () => (backdrop.hidden ? open() : close()),
  };
}
