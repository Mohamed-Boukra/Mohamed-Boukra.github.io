/** Monochrome 24x24 Simple Icons / custom technical glyphs (single color via currentColor). */
export const SKILL_ICON_PATHS: Record<string, string> = {
  // Simple Icons & clean monochrome brand/glyph marks (24x24)
  Python:
    '<path d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S3 5.9 3 10.1s3.1 4.1 3.1 4.1h1.8v-2s-.1-3 3-3h4.1s2.8.1 2.8-2.7V4.7S18.2 2 11.9 2zm-2.1 1.6a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8zM12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5s3.5.4 3.5-3.8-3.1-4.1-3.1-4.1h-1.8v2s.1 3-3 3H9s-2.8-.1-2.8 2.7v1.8S5.8 22 12.1 22zm2.1-1.6a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"/>',
  'C++':
    '<path d="M12 2 3.3 7v10L12 22l8.7-5V7L12 2zm0 4.2a5.8 5.8 0 0 1 5 2.9l-2.5 1.4a2.9 2.9 0 1 0 0 3l2.5 1.4a5.8 5.8 0 1 1-5-8.7zm4.2 4.8h1v-1h.9v1h1v.9h-1v1h-.9v-1h-1V11zm3.4 0h1v-1h.9v1h1v.9h-1v1h-.9v-1h-1V11z"/>',
  Dart:
    '<path d="M6.4 4.2 3.2 7.4v8.2l3.2 3.2h8.4l3.5-3.5-5.6-5.6-6.3-5.5zm2.4 1.6 7.8 7.8 2.8-2.8-4.5-4.5c-.6-.6-1.5-.9-2.4-.9H8.8zm-3.2 2.4v6.7l2.5 2.5h6.7L5.6 8.2z"/>',
  JavaScript:
    '<path d="M3 3h18v18H3V3zm10.2 13.7c0 1.5-.9 2.3-2.3 2.3-1.1 0-1.9-.6-2.3-1.4l1.3-.8c.2.5.5.8 1 .8.5 0 .8-.2.8-1v-4.9h1.5v5zm5.7.1c0 1.4-1.1 2.2-2.7 2.2-1.4 0-2.4-.7-2.9-1.6l1.3-.8c.3.6.8 1 1.6 1 .7 0 1.2-.3 1.2-.8 0-.6-.5-.8-1.4-1.2l-.5-.2c-1.4-.6-2.2-1.3-2.2-2.7 0-1.3 1-2.3 2.6-2.3 1.1 0 2 .4 2.5 1.4l-1.3.8c-.3-.5-.6-.7-1.2-.7-.5 0-.9.3-.9.7 0 .5.4.7 1.2 1.1l.5.2c1.6.7 2.2 1.3 2.2 2.6z"/>',
  'Kotlin (Android)':
    '<path d="M3 3h18l-9 9 9 9H3V3z"/>',
  'HTML / CSS':
    '<path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3zm3.2 4.2.4 4.2h6.8l-.2 2.6-2.2.6-2.2-.6-.1-1.5H7.7l.3 3.2 4 1.1 4-1.1.5-5.9H9.5l-.2-1.9h7.4l.2-2H7.2z"/>',
  'RISC-V':
    '<path fill="none" stroke="currentColor" stroke-width="1.8" d="M7 7h10v10H7zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/><circle cx="12" cy="12" r="2.2"/>',
  FastAPI:
    '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-.6 15.8v-4.6H8.6L13.1 6v4.6h2.8l-4.5 7.2z"/>',
  'CSP & Genetic Algorithms':
    '<path fill="none" stroke="currentColor" stroke-width="1.8" d="M12 4v4M12 8L6 14M12 8l6 6M6 14l-2 5M6 14l3 5M18 14l-3 5M18 14l2 5"/><circle cx="12" cy="4" r="2"/><circle cx="6" cy="14" r="2"/><circle cx="18" cy="14" r="2"/>',
  'ONNX / InsightFace / MediaPipe':
    '<path fill="none" stroke="currentColor" stroke-width="1.8" d="M4 8V5h3M17 5h3v3M4 16v3h3M17 19h3v-3"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="1.4"/>',
  Firebase:
    '<path d="M5.6 17.5 8.1 3.7c.1-.5.8-.6 1-.1l2.7 5.1 3.1-3c.4-.4 1-.2 1.1.3l2.4 11.5-6.4 3.6-6.4-3.6z"/>',
  Supabase:
    '<path d="M13.3 21.1c-.5.6-1.5.3-1.5-.5v-7.2H5.6c-.9 0-1.4-1-.8-1.7L10.7 2.9c.5-.6 1.5-.3 1.5.5v7.2h6.2c.9 0 1.4 1 .8 1.7l-5.9 8.8z"/>',
  Flutter:
    '<path d="M14.3 2 4.4 11.9l3.1 3.1L20.4 2h-6.1zm0 9.2-5.3 5.3 5.3 5.5h6.1l-5.3-5.4 5.3-5.4h-6.1z"/>',
  Provider:
    '<path fill="none" stroke="currentColor" stroke-width="1.8" d="M12 3 3 8l9 5 9-5-9-5zM3 13l9 5 9-5M3 17.5l9 4.5 9-4.5"/>',
  'Google ML Kit':
    '<path fill="none" stroke="currentColor" stroke-width="1.8" d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3z"/><circle cx="12" cy="12" r="3"/>',
  'Tailwind CSS':
    '<path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.2-4.6-2.2z"/>',
  'Git & Linux (CLI)':
    '<path d="M21.3 11.1 12.9 2.7a1.3 1.3 0 0 0-1.8 0L9.3 4.5l2.3 2.3a1.6 1.6 0 0 1 2 2l2.2 2.2a1.6 1.6 0 1 1-.9.9l-2.1-2.1v5.5a1.6 1.6 0 1 1-1.3 0V9.7a1.6 1.6 0 0 1-.9-2.1L8.3 5.4l-5.6 5.7a1.3 1.3 0 0 0 0 1.8l8.4 8.4a1.3 1.3 0 0 0 1.8 0l8.4-8.4a1.3 1.3 0 0 0 0-1.8z"/>',
  LaTeX:
    '<path fill="none" stroke="currentColor" stroke-width="1.8" d="M5 6h12l-6 6 6 6H5"/>',
  Qt:
    '<rect x="3" y="4" width="18" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><text x="12" y="15.5" text-anchor="middle" font-size="9.5" font-weight="700" font-family="sans-serif">Qt</text>',
  Docker:
    '<path d="M13 7h2v2h-2V7zm-3 0h2v2h-2V7zm-3 0h2v2H7V7zm-3 3h2v2H4v-2zm3 0h2v2H7v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zm-3-6h2v2h-2V4zm10.8 6.8c-.4-.3-1.4-.4-2.1-.2-.1-.9-.7-1.6-1.4-2.2l-.3-.2-.2.3c-.4.6-.5 1.5-.3 2.2.1.4.4.8.7 1.1-.5.3-1.1.4-1.7.4H2.3c-.2 2.2.4 4.4 1.8 6 1.5 1.7 3.7 2.6 6.4 2.6 5.4 0 9.4-2.5 11.3-7 .8 0 2.5 0 3.3-1.7l.2-.4-.5-.9z"/>',
};
