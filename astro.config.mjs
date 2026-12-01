import { defineConfig } from 'astro/config';
import { rm, readdir, writeFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const SITE = 'https://dunncreative.com';

// Brief v06 §5 and §7 (task #67): reference and studio pages never reach production. Deploy Previews keep them so
// Freeman can still open /explore/ and /held/; the production build (Netlify CONTEXT=production) drops them.
const PRODUCTION = process.env.CONTEXT === 'production';
const NOT_IN_PRODUCTION = ['explore', 'held'];
// Not listed in sitemap.xml on any build: the reference pages, the 404, and pages still waiting on copy Freeman
// approves (privacy and the AI statement still carry placeholder text; v06: How we use AI and Privacy replace them).
const NOT_IN_SITEMAP = [/^\/explore\//, /^\/held\//, /^\/404\//, /^\/privacy\//, /^\/ai-statement\//, /^\/ai\//];

async function htmlRoutes(dir, base = '') {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.isDirectory()) out.push(...(await htmlRoutes(join(dir, e.name), `${base}/${e.name}`)));
    else if (e.name === 'index.html') out.push(`${base}/`);
  }
  return out;
}

const launchBuild = {
  name: 'dc-launch-build',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const root = fileURLToPath(dir);
      if (PRODUCTION) {
        for (const d of NOT_IN_PRODUCTION) await rm(join(root, d), { recursive: true, force: true });
        logger.info(`production: removed /${NOT_IN_PRODUCTION.join('/, /')}/ from the build`);
      }
      // sitemap.xml from the pages actually built, minus the ones above.
      const routes = (await htmlRoutes(root)).filter((r) => !NOT_IN_SITEMAP.some((re) => re.test(r))).sort();
      // Skip any page that is only a redirect stub.
      const keep = [];
      for (const r of routes) {
        const html = await readFile(join(root, r, 'index.html'), 'utf8');
        if (!/http-equiv="refresh"/i.test(html.slice(0, 600))) keep.push(r);
      }
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${keep
        .map((r) => `  <url><loc>${SITE}${r}</loc></url>`)
        .join('\n')}\n</urlset>\n`;
      await writeFile(join(root, 'sitemap.xml'), xml);
      logger.info(`sitemap.xml: ${keep.length} pages`);
    },
  },
};

export default defineConfig({
  site: SITE,
  trailingSlash: 'ignore',
  integrations: [launchBuild],
});
