import type { ResolvedEntry, UiStrings, Locale } from './data';
import { formatDateRange } from './format';

/**
 * "The score": every dated role and event on one time scale.
 * Lanes say what kind of work it was; the field colour says which discipline.
 * Dates always come from entries.json; only placement is decided here.
 */
export type Lane = 'compete' | 'coach' | 'study' | 'build';
export type Field = 'math' | 'info' | 'other';
type ShortKey = keyof UiStrings['journey']['short'];

interface Spec {
  key: ShortKey;
  entry: string;
  lane: Lane;
  row: number;
  field: Field;
  phase?: 'team' | 'coach';
}

const SPECS: Spec[] = [
  { key: 'amo-team', entry: 'amo-coach', phase: 'team', lane: 'compete', row: 0, field: 'math' },
  { key: 'aoi-team', entry: 'aoi', phase: 'team', lane: 'compete', row: 1, field: 'info' },
  { key: 'igo-2023', entry: 'igo-2023', lane: 'compete', row: 2, field: 'math' },
  { key: 'emc-2023', entry: 'emc-2023', lane: 'compete', row: 2, field: 'math' },
  { key: 'ofm-2024', entry: 'ofm-2024', lane: 'compete', row: 2, field: 'math' },
  { key: 'bmo-2024', entry: 'bmo-2024', lane: 'compete', row: 3, field: 'math' },
  { key: 'amo-coach', entry: 'amo-coach', phase: 'coach', lane: 'coach', row: 0, field: 'math' },
  { key: 'aoi-coach', entry: 'aoi', phase: 'coach', lane: 'coach', row: 1, field: 'info' },
  { key: 'aoa-trainer', entry: 'aoa-trainer', lane: 'coach', row: 2, field: 'other' },
  { key: 'ofm-2026-observer', entry: 'ofm-2026-observer', lane: 'coach', row: 3, field: 'math' },
  { key: 'naoi-2025', entry: 'naoi-2025', lane: 'coach', row: 3, field: 'info' },
  { key: 'almo-2025', entry: 'almo-2025', lane: 'coach', row: 3, field: 'math' },
  { key: 'amo-external-relations', entry: 'amo-external-relations', lane: 'coach', row: 2, field: 'math' },
  { key: 'bac', entry: 'bac', lane: 'study', row: 1, field: 'math' },
  { key: 'ensia', entry: 'ensia', lane: 'study', row: 0, field: 'info' },
  { key: 'a2sv', entry: 'a2sv', lane: 'study', row: 1, field: 'info' },
  { key: 'exam-scheduler', entry: 'exam-scheduler', lane: 'build', row: 0, field: 'info' },
  { key: 'bea-kyc', entry: 'bea-kyc', lane: 'build', row: 1, field: 'info' },
];

export interface ScoreItem {
  key: string;
  row: number;
  field: Field;
  /** bar: a period; point: a single month; year: only the year is on record */
  shape: 'bar' | 'point' | 'year';
  open: boolean;
  start: number;
  end: number;
  short: string;
  dates: string;
  phase?: string;
  entry: ResolvedEntry;
}

export interface ScoreLane {
  id: Lane;
  label: string;
  rows: number;
  items: ScoreItem[];
}

export interface Score {
  lanes: ScoreLane[];
  years: Array<{ label: string; at: number }>;
  now: number;
}

const FIRST_YEAR = 2023;

function toMonths(value: string, edge: 'start' | 'end'): number {
  const [y = '0', m] = value.split('-');
  const months = (Number(y) - FIRST_YEAR) * 12;
  if (!m) return months + (edge === 'end' ? 12 : 0);
  return months + Number(m) - (edge === 'end' ? 0 : 1);
}

export function buildScore(entries: ResolvedEntry[], ui: UiStrings, lang: Locale, today = new Date()): Score {
  const nowMonths = (today.getFullYear() - FIRST_YEAR) * 12 + today.getMonth() + today.getDate() / 31;
  const span = Math.ceil(nowMonths / 12) * 12;
  const frac = (months: number) => Math.min(1, Math.max(0, months / span));
  const byId = new Map(entries.map((e) => [e.id, e]));

  const items = SPECS.flatMap((spec): Array<ScoreItem & { lane: Lane }> => {
    const entry = byId.get(spec.entry);
    const dated = spec.phase ? entry?.phases?.find((p) => p.key === spec.phase) : entry;
    if (!entry || !dated?.start) return [];
    const endValue = dated.end ?? dated.start;
    const start = toMonths(dated.start, 'start');
    const end = endValue === 'present' ? nowMonths : toMonths(endValue, 'end');
    const yearOnly = !dated.start.includes('-');
    return [
      {
        key: spec.key,
        lane: spec.lane,
        row: spec.row,
        field: spec.field,
        shape: yearOnly ? 'year' : end - start <= 1 ? 'point' : 'bar',
        open: endValue === 'present' || end > nowMonths,
        start: frac(start),
        end: frac(end),
        short: ui.journey.short[spec.key],
        dates: formatDateRange(dated.start, dated.end, lang),
        ...(spec.phase ? { phase: ui.journey.phases[spec.phase] } : {}),
        entry,
      },
    ];
  });

  const laneIds: Lane[] = ['compete', 'coach', 'study', 'build'];
  return {
    lanes: laneIds.map((id) => {
      const own = items.filter((i) => i.lane === id).sort((a, b) => a.start - b.start);
      return {
        id,
        label: ui.journey.lanes[id],
        rows: Math.max(...own.map((i) => i.row)) + 1,
        items: own,
      };
    }),
    years: Array.from({ length: span / 12 }, (_, i) => ({
      label: String(FIRST_YEAR + i),
      at: (i * 12) / span,
    })),
    now: frac(nowMonths),
  };
}
