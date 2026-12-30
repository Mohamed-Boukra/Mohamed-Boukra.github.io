import { getIdentity, getResolvedEntries, getUi, safeJson, type Locale } from './data';

export function buildPersonJsonLd(lang: Locale, siteUrl: string): string {
  const identity = getIdentity();
  const ui = getUi(lang);
  const verifiedEntries = getResolvedEntries(lang).filter((e) => e.status === 'verified');

  const affiliations = Array.from(
    new Set(
      verifiedEntries
        .filter((e) => e.kind === 'education' || e.kind === 'experience')
        .map((e) => e.org)
    )
  ).map((name) => ({
    '@type': 'Organization',
    name,
  }));

  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: identity.name,
    alternateName: identity.nameAr,
    url: `${siteUrl.replace(/\/$/, '')}/${lang}/`,
    email: `mailto:${identity.email}`,
    inLanguage: lang,
    description: ui.meta.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Algiers',
      addressCountry: 'DZ',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'École Nationale Supérieure en Intelligence Artificielle (ENSIA)',
    },
    affiliation: affiliations,
    sameAs: [identity.github, identity.linkedin],
    knowsLanguage: identity.languagesSpoken[lang].map((l) => l.name),
  };

  return safeJson(data);
}
