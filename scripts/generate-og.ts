import fs from 'node:fs';
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { getIdentity, getUi, type Locale } from '../src/lib/data';

function escapeXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildOgSvg(lang: Locale): string {
  const identity = getIdentity();
  const ui = getUi(lang);
  const tagline = lang === 'fr'
    ? 'Étudiant en ingénierie IA · Entraîneur et organisateur d’olympiades'
    : 'AI engineering student · Olympiad coach and organizer';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#16181C" stroke-opacity="0.06" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="#F4F2EC"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect x="36" y="36" width="1128" height="558" fill="none" stroke="#CFCABD" stroke-width="1.5"/>

  <text x="72" y="96" font-family="monospace" font-size="22" font-weight="700" fill="#5B606A">${escapeXml(ui.header.manualTitle)}</text>
  <text x="72" y="210" font-family="monospace" font-size="56" font-weight="700" fill="#16181C">${escapeXml(identity.name)}</text>
  <text x="72" y="268" font-family="serif" font-size="30" fill="#0B6E55">${escapeXml(tagline)}</text>
  <text x="72" y="328" font-family="monospace" font-size="22" fill="#5B606A">ENSIA (Algiers) · ${escapeXml(identity.email)}</text>
  <text x="72" y="544" font-family="monospace" font-size="20" fill="#5B606A">${escapeXml(identity.siteUrl)}/${lang}/</text>

  <!-- Triangle + circumcircle + nine-point circle motif -->
  <g transform="translate(780, 140)">
    <circle cx="170" cy="175" r="145" fill="none" stroke="#5B606A" stroke-width="2" stroke-dasharray="6 5"/>
    <circle cx="185" cy="182" r="72.5" fill="none" stroke="#0B6E55" stroke-width="3"/>
    <polygon points="155,35 45,255 315,240" fill="none" stroke="#16181C" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="155" cy="35" r="6" fill="#F4F2EC" stroke="#0B6E55" stroke-width="3"/>
    <circle cx="45" cy="255" r="6" fill="#F4F2EC" stroke="#0B6E55" stroke-width="3"/>
    <circle cx="315" cy="240" r="6" fill="#F4F2EC" stroke="#0B6E55" stroke-width="3"/>
  </g>
</svg>`;
}

const publicDir = path.resolve(process.cwd(), 'public');
for (const lang of ['en', 'fr'] as const) {
  const svg = buildOgSvg(lang);
  const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } });
  const png = resvg.render().asPng();
  const out = path.join(publicDir, `og-${lang}.png`);
  fs.writeFileSync(out, png);
  console.log(`Generated ${out} (${png.length} bytes)`);
}
