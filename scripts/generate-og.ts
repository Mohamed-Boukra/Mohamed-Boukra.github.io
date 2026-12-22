import fs from 'node:fs';
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { getIdentity, type Locale } from '../src/lib/data';

function escapeXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const MB_INK_PATH =
  'M171.0 512.0L171.0 270.0L215.2 270.0L259.5 270.0L298.5 333.7C382.6 471.0 385.7 476.0 386.8 474.7C387.6 473.7 497.3 294.6 508.4 276.2L512.2 269.9L585.4 270.3C655.4 270.7 658.9 270.8 668.4 272.8C728.1 285.6 768.5 327.1 777.6 384.7C779.6 397.5 779.1 419.3 776.6 430.8C770.1 460.7 753.1 486.7 729.2 503.5C725.3 506.2 722.1 508.8 722.0 509.1C722.0 509.4 723.5 510.3 725.3 511.2C731.1 514.0 744.7 524.8 751.5 532.2C778.4 561.3 789.2 601.8 780.9 643.2C770.4 695.7 730.2 736.7 676.5 749.5C660.2 753.5 648.3 754.0 578.2 754.0L512.0 754.0L512.0 632.1L512.0 510.1L530.3 480.8C540.3 464.7 558.9 434.8 571.5 414.4L594.5 377.3L595.0 424.4L595.5 471.5L621.0 471.4C649.0 471.4 653.7 470.7 665.0 465.0C704.8 444.9 706.5 383.2 667.9 361.7C654.9 354.4 651.3 354.0 602.0 354.0L558.2 354.0L554.0 360.8C551.6 364.5 536.2 389.3 519.7 416.0C458.1 515.4 440.7 543.6 414.0 586.8C398.9 611.1 386.3 631.0 385.9 631.0C385.6 631.0 372.0 609.5 355.8 583.2C301.6 495.6 258.7 426.5 256.4 423.0L254.0 419.5L253.8 586.5L253.5 753.5L212.2 753.8L171.0 754.0L171.0 512.0ZM656.9 668.5C676.7 663.8 693.2 647.4 698.4 627.4C700.4 619.5 700.5 603.3 698.5 595.5C693.1 574.4 676.0 558.0 654.5 553.5C649.4 552.4 640.4 552.0 621.2 552.0L595.0 552.0L595.0 611.0L595.0 670.0L622.8 670.0C643.9 670.0 652.0 669.6 656.9 668.5Z';
const MB_BLUE_PATH =
  'M728.5 750.2C746.5 740.3 765.4 723.2 778.3 705.2C789.3 689.9 799.0 667.5 803.5 647.0C806.0 635.7 806.6 606.9 804.7 594.4C802.4 580.2 798.7 568.1 792.6 555.4C785.3 540.2 778.4 530.4 766.7 518.3L756.7 508.1L764.3 500.0C772.0 491.8 782.1 477.7 786.6 468.9C810.6 421.4 805.3 360.6 773.3 315.8C762.6 300.8 742.7 282.6 728.0 274.3C725.2 272.8 723.0 271.2 723.0 270.9C723.0 269.9 737.1 272.0 747.6 274.5C791.0 284.9 827.8 316.5 844.0 357.4C845.7 361.8 848.3 370.1 849.8 375.9C852.3 385.7 852.5 388.1 852.5 406.5C852.5 425.2 852.3 427.2 849.6 437.5C842.5 465.3 828.5 488.3 808.1 505.8L801.3 511.7L811.1 520.9C823.6 532.5 832.6 544.5 839.5 558.5C849.2 578.4 853.0 595.0 853.0 617.6C853.0 639.1 848.8 657.5 839.7 675.9C822.7 709.9 793.1 735.4 756.8 746.9C746.8 750.1 732.2 753.0 726.6 753.0C723.6 753.0 723.6 752.9 728.5 750.2Z';

function buildOgSvg(lang: Locale): string {
  const identity = getIdentity();
  const tagline =
    lang === 'fr'
      ? 'Étudiant en ingénierie IA · Entraîneur d’olympiades'
      : 'AI Engineering Student · Olympiad Coach';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#EEF1F7"/>
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="#141833" stroke-opacity="0.14" stroke-width="1.5"/>

  <text x="80" y="210" font-family="sans-serif" font-size="68" font-weight="700" fill="#141833">${escapeXml(identity.name)}</text>
  <text x="80" y="275" font-family="sans-serif" font-size="30" font-weight="600" fill="#4D45E2">${escapeXml(tagline)}</text>
  <text x="80" y="340" font-family="sans-serif" font-size="22" fill="#525A7A">ENSIA (Algiers) · ${escapeXml(identity.email)}</text>
  <text x="80" y="535" font-family="sans-serif" font-size="20" fill="#525A7A">${escapeXml(identity.siteUrl)}/${lang}/</text>

  <g transform="translate(810, 145) scale(0.45)">
    <path fill="#141833" fill-rule="evenodd" d="${MB_INK_PATH}"/>
    <path fill="#4D45E2" fill-rule="evenodd" d="${MB_BLUE_PATH}"/>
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

// Generate favicons from the MB monogram
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="162 162 700 700">
  <style>
    .ink { fill: #141833; }
    .pri { fill: #4D45E2; }
    @media (prefers-color-scheme: dark) {
      .ink { fill: #ECEEFF; }
      .pri { fill: #9A94FF; }
    }
  </style>
  <path class="ink" fill-rule="evenodd" d="${MB_INK_PATH}"/>
  <path class="pri" fill-rule="evenodd" d="${MB_BLUE_PATH}"/>
</svg>`;

fs.writeFileSync(path.join(publicDir, 'favicon.svg'), faviconSvg, 'utf8');

const iconLightSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 700">
  <rect width="700" height="700" rx="120" fill="#EEF1F7"/>
  <g transform="translate(-162, -162)">
    <path fill="#141833" fill-rule="evenodd" d="${MB_INK_PATH}"/>
    <path fill="#4D45E2" fill-rule="evenodd" d="${MB_BLUE_PATH}"/>
  </g>
</svg>`;

for (const [name, size] of [
  ['favicon-32x32.png', 32],
  ['apple-touch-icon.png', 180],
  ['icon-512.png', 512],
] as const) {
  const resvg = new Resvg(iconLightSvg, { fitTo: { mode: 'width', value: size } });
  fs.writeFileSync(path.join(publicDir, name), resvg.render().asPng());
}
