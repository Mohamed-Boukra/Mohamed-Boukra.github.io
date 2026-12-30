import type { PortfolioViewModel } from '../lib/viewModel';
import type { ResolvedEntry } from '../lib/data';
import type { TerminalEntry, TerminalPayload } from './vfs';

/** Public fields only: internal notes such as `source` and `status` stay out of the page. */
function toTerminalEntry(e: ResolvedEntry): TerminalEntry {
  const { id, kind, org, role, start, end, tags, links, event, resolvedEvidence, text } = e;
  const bullets = text.bullets?.map((b) => (typeof b === 'string' ? b : b.text));
  return { id, kind, org, role, start, end, tags, links, event, resolvedEvidence, text: { ...text, bullets } };
}

/** What the terminal needs from the page. Never include the phone number here. */
export function buildTerminalPayload(vm: PortfolioViewModel): TerminalPayload {
  const { lang, ui, identity, stats, score } = vm;
  return {
    lang,
    identity: {
      name: identity.name,
      handle: identity.handle,
      location: identity.location[lang],
      email: identity.email,
      github: identity.github,
      linkedin: identity.linkedin,
      siteUrl: identity.siteUrl,
      languagesSpoken: identity.languagesSpoken[lang],
      skills: identity.skills,
    },
    stats,
    ui: { labels: { skillGroups: ui.labels.skillGroups }, roles: ui.roles, about: ui.about, sections: ui.sections },
    score: {
      years: score.years,
      now: score.now,
      lanes: score.lanes.map((lane) => ({
        label: lane.label,
        items: lane.items.map(({ short, start, end, shape, open, field }) => ({ short, start, end, shape, open, field })),
      })),
    },
    entries: [
      ...vm.education,
      ...vm.experience,
      ...vm.competitions,
      ...vm.projectsFeatured,
      ...vm.projectsCommunity,
    ].map(toTerminalEntry),
    careerGitLog: vm.careerGitLog,
  };
}
