import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';

/**
 * GitHub Pages cannot send headers, so the policy is a <meta> tag added to each built page.
 * Executable inline scripts are allowed by hash only. Styles keep 'unsafe-inline' because
 * xterm.js and the pages use inline styles. frame-ancestors cannot be set from a <meta> tag.
 */
const INLINE_SCRIPT = /<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/gi;

export function buildPolicy(html: string): string {
  const hashes = new Set<string>();
  for (const [, attrs = '', body = ''] of html.matchAll(INLINE_SCRIPT)) {
    if (/type="application\/(ld\+)?json"/i.test(attrs)) continue;
    hashes.add(`'sha256-${crypto.createHash('sha256').update(body, 'utf8').digest('base64')}'`);
  }
  return [
    "default-src 'self'",
    // wasm-unsafe-eval: the mesh decoder of the 3D head is WebAssembly
    ["script-src 'self' 'wasm-unsafe-eval'", ...hashes].join(' '),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "connect-src 'self' blob: data:",
    "worker-src 'self' blob:",
    "frame-src 'self'",
    "object-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ');
}

export function injectPolicy(html: string): string {
  const tag = `<meta http-equiv="Content-Security-Policy" content="${buildPolicy(html)}">`;
  return html.replace(/<meta charset="utf-8"\s*\/?>/i, (charset) => `${charset}${tag}`);
}

export default function csp(): AstroIntegration {
  return {
    name: 'portfolio-csp',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const pages = fs
          .readdirSync(root, { recursive: true, encoding: 'utf8' })
          .filter((f) => f.endsWith('.html'));
        for (const page of pages) {
          const file = path.join(root, page);
          const out = injectPolicy(fs.readFileSync(file, 'utf8'));
          if (!out.includes('Content-Security-Policy')) throw new Error(`No CSP added to ${page}`);
          fs.writeFileSync(file, out);
        }
        logger.info(`Content-Security-Policy added to ${pages.length} pages`);
      },
    },
  };
}
