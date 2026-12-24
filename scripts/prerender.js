/**
 * Writes the public pages to static HTML after `vite build`, so crawlers that do
 * not run JavaScript can read them. Browsers still load the app as usual.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const serverDir = path.join(root, 'node_modules', '.prerender');

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function replaceOnce(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`index.html has nothing matching ${pattern}`);
  // A function keeps "$" in page content from being treated as a pattern
  return html.replace(pattern, () => replacement);
}

await build({
  root,
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-server.jsx',
    outDir: serverDir,
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: 'entry-server.js' } },
  },
});

const { PUBLIC_PAGES, loadContent, render } = await import(
  pathToFileURL(path.join(serverDir, 'entry-server.js')).href
);

try {
  await loadContent();
} catch (err) {
  // Still deploy: visitors get live data either way, only the static copy is older
  console.warn(`Prerender: using built-in programs and stories (${err.message})`);
}

const template = await readFile(path.join(distDir, 'index.html'), 'utf8');

for (const [view, page] of Object.entries(PUBLIC_PAGES)) {
  let html = replaceOnce(template, /<title>[^<]*<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
  html = replaceOnce(
    html,
    /<meta name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(page.description)}" />`
  );
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${render(view)}</div>`);

  const file = path.join(distDir, page.path, 'index.html');
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(`Prerendered ${page.path} (${Math.round(html.length / 1024)} kB)`);
}

await rm(serverDir, { recursive: true, force: true });
process.exit(0); // The Supabase client can keep Node running
