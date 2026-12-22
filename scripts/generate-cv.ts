import fs from 'node:fs';
import path from 'node:path';
import { getIdentity, getResolvedEntries, getUi, type Locale, type ResolvedEntry } from '../src/lib/data';
import { formatDateRange } from '../src/lib/format';
import { sortReverseChrono } from '../src/lib/career';

function texEscape(str: string): string {
  return str
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/&/g, '\\&')
    .replace(/%/g, '\\%')
    .replace(/\$/g, '\\$')
    .replace(/#/g, '\\#')
    .replace(/_/g, '\\_')
    .replace(/\{/g, '\\{')
    .replace(/\}/g, '\\}')
    .replace(/~/g, '\\textasciitilde{}')
    .replace(/\^/g, '\\textasciicircum{}')
    .replace(/±/g, '$\\pm$');
}

function decodeB64(b64: string): string {
  return Buffer.from(b64, 'base64').toString('utf8');
}

function renderEntryLatex(entry: ResolvedEntry, lang: Locale): string {
  const dagger = entry.status === 'self-reported' ? '$^\\dagger$' : '';
  const date = formatDateRange(entry.start, entry.end, lang);
  const title = `${texEscape(entry.text.title)}${dagger}`;
  const orgLine = `${texEscape(entry.org)}${entry.location ? ` · ${texEscape(entry.location)}` : ''}`;
  const lines: string[] = [];
  lines.push(`\\noindent\\textbf{${title}} \\hfill {\\small\\ttfamily ${texEscape(date)}}\\\\`);
  lines.push(`{\\small\\itshape ${orgLine}}\\\\`);
  lines.push(`${texEscape(entry.text.summary)}`);

  if (entry.text.bullets?.length) {
    lines.push('\\begin{itemize}');
    for (const b of entry.text.bullets) {
      if (typeof b === 'string') {
        lines.push(`  \\item ${texEscape(b)}`);
      } else {
        const bDagger = b.status === 'self-reported' ? '$^\\dagger$' : '';
        lines.push(`  \\item ${texEscape(b.text)}${bDagger}`);
      }
    }
    lines.push('\\end{itemize}');
  }
  lines.push('\\vspace{4pt}');
  return lines.join('\n');
}

function generateForLang(lang: Locale): string {
  const template = fs.readFileSync(path.resolve(process.cwd(), 'cv/template.tex'), 'utf8');
  const identity = getIdentity();
  const ui = getUi(lang);
  const entries = getResolvedEntries(lang).filter((e) => e.cv && e.status !== 'needs-details');

  const education = entries.filter((e) => e.kind === 'education').sort(sortReverseChrono);
  const experience = entries.filter((e) => e.kind === 'experience').sort(sortReverseChrono);
  const competitions = entries.filter((e) => e.kind === 'competition').sort(sortReverseChrono);
  const projects = entries.filter((e) => e.kind === 'project');

  const phone = decodeB64(identity.phoneB64);
  const babel = lang === 'fr' ? '\\usepackage[french]{babel}' : '\\usepackage[english]{babel}';
  const summary = `${ui.about.paragraphs[0]} ${ui.about.paragraphs[1]}`;

  const compLines = [
    '\\begin{itemize}',
    ...competitions.map((c) => {
      const d = formatDateRange(c.start, c.end, lang);
      const role = c.role ? `[${ui.roles[c.role]}]` : '';
      const dag = c.status === 'self-reported' ? '$^\\dagger$' : '';
      return `  \\item \\textbf{${texEscape(c.text.title)}} {\\small\\ttfamily ${texEscape(role)}}${dag} (${texEscape(d || '—')})`;
    }),
    '\\end{itemize}',
  ].join('\n');

  const s = identity.skills;
  const g = ui.labels.skillGroups;
  const skillsLines = [
    `\\noindent\\textbf{${texEscape(g.languages)}:} ${texEscape(s.languages.join(', '))}\\\\`,
    `\\textbf{${texEscape(g.aiAndBackend)}:} ${texEscape(s.mobileAndBackend.join(', '))}\\\\`,
    `\\textbf{${texEscape(g.tools)}:} ${texEscape(s.tools.join(', '))}\\\\`,
    `\\textbf{Systems:} ${texEscape(s.systems.join(', '))}\\\\`,
    `\\textbf{Familiar:} ${texEscape(s.familiar.join(', '))}`,
  ].join('\n');

  const langsLine = identity.languagesSpoken[lang]
    .map((l) => `${texEscape(l.name)} (${texEscape(l.level)})`)
    .join(' · ');

  const daggerNote = lang === 'fr' ? "déclaré par l'auteur" : 'stated by the author';
  const today = new Date().toISOString().slice(0, 10);
  const footerGen =
    lang === 'fr'
      ? `Généré depuis ${identity.siteUrl} le ${today}`
      : `Generated from ${identity.siteUrl} on ${today}`;

  const expTitle = lang === 'fr' ? 'Expérience' : 'Experience';

  return template
    .replace('%%BABEL%%', babel)
    .replace('%%NAME%%', texEscape(identity.name))
    .replace('%%LOCATION%%', texEscape(identity.location[lang]))
    .replaceAll('%%EMAIL%%', identity.email)
    .replace('%%PHONE%%', texEscape(phone))
    .replace('%%GITHUB%%', identity.github)
    .replace('%%LINKEDIN%%', identity.linkedin)
    .replaceAll('%%SITE_URL%%', identity.siteUrl)
    .replace('%%SUMMARY%%', texEscape(summary))
    .replace('%%SEC_EDUCATION%%', texEscape(ui.sections.education))
    .replace('%%EDUCATION_ITEMS%%', education.map((e) => renderEntryLatex(e, lang)).join('\n'))
    .replace('%%SEC_EXPERIENCE%%', texEscape(expTitle))
    .replace('%%EXPERIENCE_ITEMS%%', experience.map((e) => renderEntryLatex(e, lang)).join('\n'))
    .replace('%%SEC_COMPETITIONS%%', texEscape(ui.sections.competitions))
    .replace('%%COMPETITIONS_ITEMS%%', compLines)
    .replace('%%SEC_PROJECTS%%', texEscape(ui.sections.projects))
    .replace('%%PROJECTS_ITEMS%%', projects.map((e) => renderEntryLatex(e, lang)).join('\n'))
    .replace('%%SEC_SKILLS%%', texEscape(ui.sections.skills))
    .replace('%%SKILLS_ITEMS%%', skillsLines)
    .replace('%%SEC_LANGUAGES%%', texEscape(ui.about.languagesLabel))
    .replace('%%LANGUAGES_LINE%%', langsLine)
    .replace('%%DAGGER_NOTE%%', texEscape(daggerNote))
    .replace('%%FOOTER_GENERATED%%', texEscape(footerGen));
}

const outDir = path.resolve(process.cwd(), 'cv');
fs.mkdirSync(outDir, { recursive: true });

for (const lang of ['en', 'fr'] as const) {
  const tex = generateForLang(lang);
  const outPath = path.join(outDir, `cv.${lang}.tex`);
  fs.writeFileSync(outPath, tex, 'utf8');
  console.log(`Generated ${outPath}`);
}
