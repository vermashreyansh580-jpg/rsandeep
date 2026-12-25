import fs from 'node:fs';
import path from 'node:path';
import {
  INITIAL_FAQS,
  INITIAL_PACKAGES,
  INITIAL_PHOTOS,
  INITIAL_REVIEWS,
  INITIAL_SERVICES,
  INITIAL_SETTINGS,
  INITIAL_VIDEOS,
} from '../server/seed';
import {
  buildHomepagePrerenderHtml,
  buildImageSitemapXml,
  buildRobotsTxt,
  buildSitemapXml,
  renderServiceLandingPageHtml,
  SERVICE_LANDING_SLUGS,
} from '../server/seoLandingPages';
import {
  buildLlmsFullText,
  buildLlmsSummaryText,
  renderAboutPageHtml,
  renderStudioGuideHtml,
  type SeoBundle,
} from '../server/seoPages';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

function writeFileEnsureDir(rootDir: string, relPath: string, content: string): void {
  const fullPath = path.join(rootDir, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf8');
}

function writeBoth(relPath: string, content: string): void {
  writeFileEnsureDir(PUBLIC_DIR, relPath, content);
  writeFileEnsureDir(DIST_DIR, relPath, content);
}

function run(): void {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('dist/ directory not found. Run `vite build` before generate-seo.ts.');
  }

  const bundle: SeoBundle = {
    settings: INITIAL_SETTINGS,
    services: INITIAL_SERVICES,
    packages: INITIAL_PACKAGES,
    reviews: INITIAL_REVIEWS,
    faqs: INITIAL_FAQS,
    videos: INITIAL_VIDEOS,
    photoCount: INITIAL_PHOTOS.length,
  };

  const base = (INITIAL_SETTINGS.domainUrl || 'https://rsandeepphotography.com').replace(/\/$/, '');
  const today = new Date().toISOString().split('T')[0];

  // 1. Pre-render full crawlable semantic HTML inside <div id="root"> of dist/index.html
  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  if (fs.existsSync(indexHtmlPath)) {
    const rawHtml = fs.readFileSync(indexHtmlPath, 'utf8');
    const prerender = buildHomepagePrerenderHtml(bundle);
    const updated = rawHtml.replace('<div id="root"></div>', `<div id="root">${prerender}</div>`);
    if (updated !== rawHtml) {
      fs.writeFileSync(indexHtmlPath, updated, 'utf8');
    }
  }

  // 2. Core crawler & AI discovery files (written to both public/ and dist/ for bulletproof Vercel/CDN serving)
  writeBoth('robots.txt', buildRobotsTxt(base));
  writeBoth('sitemap.xml', buildSitemapXml(base, today));
  writeBoth('image-sitemap.xml', buildImageSitemapXml(base, INITIAL_PHOTOS));
  writeBoth('llms.txt', buildLlmsSummaryText(bundle));
  writeBoth('llms-full.txt', buildLlmsFullText(bundle));

  // 3. Dedicated full-HTML studio profile pages
  writeBoth('about/index.html', renderAboutPageHtml(bundle));
  writeBoth('studio-guide/index.html', renderStudioGuideHtml(bundle));

  // 4. Dedicated high-intent Gorakhpur & Maharajganj SEO landing pages
  for (const slug of SERVICE_LANDING_SLUGS) {
    writeBoth(`${slug}/index.html`, renderServiceLandingPageHtml(bundle, slug, INITIAL_PHOTOS));
  }

  console.log(
    `[generate-seo] Generated robots.txt, sitemap.xml, image-sitemap.xml, llms.txt, llms-full.txt, about, studio-guide, and ${SERVICE_LANDING_SLUGS.length} service landing pages into public/ and dist/.`
  );
}

run();
