/**
 * Prerenders every route to static HTML after `vite build`, so the
 * first HTML a visitor, search engine or social-media scraper sees
 * already contains the page content and that page's own title,
 * description, canonical and share tags. The browser then hydrates
 * the same markup (see src/main.jsx), so behaviour is unchanged:
 * news and stories still load at runtime, the story form still
 * posts to Netlify Forms, and /admin is untouched.
 */
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const SITE = 'https://www.mollyrose.ie';

const ROUTES = [
  '/',
  '/story/',
  '/childhoodcancer/',
  '/helpout/',
  '/news/',
  '/stories/',
  '/about/',
  '/privacy/',
];

function escapeAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');
}

function setMeta(html, pattern, value) {
  if (!pattern.test(html)) {
    throw new Error(`Prerender: pattern not found in index.html: ${pattern}`);
  }
  return html.replace(pattern, (match, prefix) => `${prefix}${escapeAttr(value)}"`);
}

// The render below runs through Vite's dev server (ssrLoadModule), so
// imported images come out with dev-server paths such as
// /src/assets/img/molly-intro.jpg. Those files do not exist in the
// deployed site: `vite build` emitted them hashed under dist/assets/.
// Rewrite every dev asset path in the prerendered HTML to the hashed
// file the client build produced, and fail the build rather than ship
// a page pointing at /src/... again.
const builtAssets = await readdir(path.join(dist, 'assets'));

function rewriteDevAssetPaths(html, route) {
  const rewritten = html.replace(
    /\/src\/assets\/(?:[^"'\s)]*\/)?([^/"'\s)]+)(\.[a-zA-Z0-9]+)/g,
    (match, base, ext) => {
      const built = builtAssets.find(
        (file) => file === `${base}${ext}` || file.startsWith(`${base}-`) && file.endsWith(ext),
      );
      if (!built) {
        throw new Error(
          `Prerender: no built asset in dist/assets for ${match} (route ${route})`,
        );
      }
      return `/assets/${built}`;
    },
  );
  if (rewritten.includes('/src/')) {
    throw new Error(`Prerender: unresolved /src/ path left in ${route}`);
  }
  return rewritten;
}

const template = await readFile(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) {
  throw new Error('Prerender: <div id="root"></div> not found in dist/index.html');
}
if (!template.includes('name="story-submission"')) {
  throw new Error('Prerender: Netlify story-submission detection form missing');
}

const vite = await createServer({
  root,
  logLevel: 'warn',
  appType: 'custom',
  server: { middlewareMode: true },
});

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');

  for (const route of ROUTES) {
    const { html: rawAppHtml, title, description } = render(route);
    const appHtml = rewriteDevAssetPaths(rawAppHtml, route);
    if (!title || !description) {
      throw new Error(`Prerender: no PageMeta title/description for ${route}`);
    }
    const canonical = `${SITE}${route}`;

    let page = template.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`,
    );
    page = page.replace(
      /<title>[^<]*<\/title>/,
      `<title>${escapeAttr(title)}</title>`,
    );
    page = setMeta(page, /(<meta name="description" content=")[^"]*"/, description);
    page = setMeta(page, /(<link rel="canonical" href=")[^"]*"/, canonical);
    page = setMeta(page, /(<meta property="og:url" content=")[^"]*"/, canonical);
    page = setMeta(page, /(<meta property="og:title" content=")[^"]*"/, title);
    page = setMeta(page, /(<meta property="og:description" content=")[^"]*"/, description);
    page = setMeta(page, /(<meta name="twitter:title" content=")[^"]*"/, title);
    if (!page.includes('name="twitter:description"')) {
      page = page.replace(
        /(<meta name="twitter:title" content="[^"]*" \/>)/,
        `$1\n    <meta name="twitter:description" content="${escapeAttr(description)}" />`,
      );
    } else {
      page = setMeta(page, /(<meta name="twitter:description" content=")[^"]*"/, description);
    }
    if (!page.includes('name="story-submission"')) {
      throw new Error(`Prerender: detection form lost for ${route}`);
    }

    const outFile =
      route === '/'
        ? path.join(dist, 'index.html')
        : path.join(dist, route, 'index.html');
    await mkdir(path.dirname(outFile), { recursive: true });
    await writeFile(outFile, page);
    console.log(`Prerendered ${route} -> ${path.relative(root, outFile)}`);
  }
} finally {
  await vite.close();
}
