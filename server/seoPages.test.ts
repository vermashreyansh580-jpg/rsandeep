import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildLlmsFullText,
  buildLlmsSummaryText,
  escapeHtml,
  renderAboutPageHtml,
  renderStudioGuideHtml,
  safeExternalUrl,
  safeJsonForScript,
  type SeoBundle,
} from './seoPages';
import {
  buildHomepagePrerenderHtml,
  buildImageSitemapXml,
  buildRobotsTxt,
  buildSitemapXml,
  renderServiceLandingPageHtml,
  SEO_REDIRECTS,
  SEO_SITEMAP_ROUTES,
  SERVICE_LANDING_SLUGS,
} from './seoLandingPages';
import {
  INITIAL_FAQS,
  INITIAL_PACKAGES,
  INITIAL_PHOTOS,
  INITIAL_REVIEWS,
  INITIAL_SERVICES,
  INITIAL_SETTINGS,
  INITIAL_VIDEOS,
} from './seed';

const SAMPLE_BUNDLE: SeoBundle = {
  settings: INITIAL_SETTINGS,
  services: INITIAL_SERVICES,
  packages: INITIAL_PACKAGES,
  reviews: INITIAL_REVIEWS,
  faqs: INITIAL_FAQS,
  videos: INITIAL_VIDEOS,
  photoCount: 42,
};

test('escapeHtml and safeJsonForScript prevent XSS injection', () => {
  assert.equal(escapeHtml('<script>"test"&\'x\'</script>'), '&lt;script&gt;&quot;test&quot;&amp;&#39;x&#39;&lt;/script&gt;');
  assert.equal(safeJsonForScript({ msg: '</script><script>alert(1)</script>' }).includes('</script>'), false);
});

test('safeExternalUrl blocks dangerous schemes', () => {
  assert.equal(safeExternalUrl('javascript:alert(1)'), '#');
  assert.equal(safeExternalUrl('//evil.example'), '#');
  assert.equal(safeExternalUrl('https://rsandeepphotography.com'), 'https://rsandeepphotography.com');
  assert.equal(safeExternalUrl('/assets/images/logo.png'), '/assets/images/logo.png');
});

test('buildLlmsSummaryText and buildLlmsFullText include canonical studio facts', () => {
  const summary = buildLlmsSummaryText(SAMPLE_BUNDLE);
  assert.ok(summary.includes('R Sandeep Photography'));
  assert.ok(summary.includes('/llms-full.txt'));
  assert.ok(summary.includes('/about'));

  const full = buildLlmsFullText(SAMPLE_BUNDLE);
  assert.ok(full.includes('Golghar, Gorakhpur'));
  assert.ok(full.includes('₹6,500'));
  assert.ok(full.includes('₹1,20,000'));
  assert.ok(full.includes('Courtyard by Marriott Gorakhpur'));
  assert.ok(full.includes('Nauka Vihar'));
});

test('renderAboutPageHtml and renderStudioGuideHtml render complete escaped semantic HTML with JSON-LD', () => {
  const aboutHtml = renderAboutPageHtml(SAMPLE_BUNDLE);
  assert.ok(aboutHtml.includes('<title>About R Sandeep Photography'));
  assert.ok(aboutHtml.includes('"@type":"AboutPage"'));
  assert.ok(aboutHtml.includes('"@type":"ProfessionalService"'));
  assert.equal(aboutHtml.includes('"@type":"Review"'), false);
  assert.ok(aboutHtml.includes('"@type":"FAQPage"'));
  assert.ok(aboutHtml.includes('Maternity Photoshoot Special'));

  const guideHtml = renderStudioGuideHtml(SAMPLE_BUNDLE);
  assert.ok(guideHtml.includes('Packages Comparison Table'));
  assert.ok(guideHtml.includes('Published Real Wedding &amp; Event Films'));
  assert.ok(guideHtml.includes('/llms-full.txt'));

  const withOldDomain: SeoBundle = {
    ...SAMPLE_BUNDLE,
    settings: { ...INITIAL_SETTINGS, alternateDomain: 'https://rsandeep.com' },
  };
  assert.equal(buildLlmsSummaryText(withOldDomain).includes('rsandeep.com'), false);
  assert.equal(buildLlmsFullText(withOldDomain).includes('rsandeep.com'), false);
  assert.equal(renderAboutPageHtml(withOldDomain).includes('rsandeep.com'), false);
  assert.equal(renderStudioGuideHtml(withOldDomain).includes('rsandeep.com'), false);
});

test('buildRobotsTxt, buildSitemapXml, and buildImageSitemapXml emit valid crawlable files with zero fragment URLs', () => {
  const robots = buildRobotsTxt('https://rsandeepphotography.com');
  assert.ok(robots.includes('Sitemap: https://rsandeepphotography.com/sitemap.xml'));
  assert.ok(robots.includes('Sitemap: https://rsandeepphotography.com/image-sitemap.xml'));

  const sitemap = buildSitemapXml('https://rsandeepphotography.com', '2026-12-23');
  assert.equal(sitemap.includes('#'), false);
  for (const slug of SERVICE_LANDING_SLUGS) {
    assert.ok(sitemap.includes(`https://rsandeepphotography.com/${slug}`));
  }
  assert.ok(sitemap.includes('https://rsandeepphotography.com/about'));
  assert.ok(sitemap.includes('https://rsandeepphotography.com/studio-guide'));

  const imgSitemap = buildImageSitemapXml('https://rsandeepphotography.com', INITIAL_PHOTOS);
  assert.ok(imgSitemap.includes('<image:loc>https://rsandeepphotography.com/assets/images/real/'));
  assert.equal(imgSitemap.includes('rsandeep.com'), false);
});

test('renderServiceLandingPageHtml and buildHomepagePrerenderHtml emit rich SEO HTML without self-serving reviews or rsandeep.com', () => {
  const titles = new Set<string>();
  for (const slug of SERVICE_LANDING_SLUGS) {
    const html = renderServiceLandingPageHtml(SAMPLE_BUNDLE, slug, INITIAL_PHOTOS);
    assert.ok(html.includes(`rel="canonical" href="https://rsandeepphotography.com/${slug}"`));
    assert.ok(html.includes('"@type":"BreadcrumbList"'));
    assert.ok(html.includes('"@type":"ProfessionalService"'));
    assert.ok(html.includes('"@type":"FAQPage"'));
    assert.equal(html.includes('"@type":"Review"'), false);
    assert.equal(html.includes('aggregateRating'), false);
    assert.equal(html.includes('rsandeep.com'), false);
    const titleMatch = /<title>(.*?)<\/title>/.exec(html);
    assert.ok(titleMatch && titleMatch[1].length >= 30);
    titles.add(titleMatch[1]);
  }
  assert.equal(titles.size, SERVICE_LANDING_SLUGS.length);

  const prerender = buildHomepagePrerenderHtml(SAMPLE_BUNDLE);
  assert.ok(prerender.includes('Best Wedding Photographer &amp; 4K Cinema in Gorakhpur'));
  assert.ok(prerender.includes('/wedding-photographer-gorakhpur'));
  assert.ok(prerender.includes('/maternity-photography-gorakhpur'));
  assert.equal(prerender.includes('rsandeep.com'), false);
});

test('SEO_REDIRECTS and vercel.json permanently redirect legacy URLs and fix cleanUrls SPA fallback', () => {
  const validDestinations = new Set(SEO_SITEMAP_ROUTES.map((r) => r.path));
  assert.ok(
    SEO_REDIRECTS.some(
      (r) =>
        r.source === '/best-wedding-photographer-gorakhpur' &&
        r.destination === '/wedding-photographer-gorakhpur'
    )
  );
  for (const r of SEO_REDIRECTS) {
    assert.ok(validDestinations.has(r.destination), `Unexpected redirect target: ${r.destination}`);
  }

  const vercelConfig = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'vercel.json'), 'utf8')) as {
    cleanUrls?: boolean;
    redirects?: Array<{ source: string; destination: string; statusCode?: number }>;
    rewrites?: Array<{ source: string; destination: string }>;
  };
  assert.ok(Array.isArray(vercelConfig.redirects));
  for (const r of SEO_REDIRECTS) {
    assert.ok(
      vercelConfig.redirects!.some(
        (v) => v.source === r.source && v.destination === r.destination && v.statusCode === 301
      ),
      `Missing 301 redirect in vercel.json for ${r.source}`
    );
  }
  if (vercelConfig.cleanUrls) {
    assert.ok(
      vercelConfig.rewrites?.every((rw) => rw.destination !== '/index.html'),
      'vercel.json rewrite destination must not be /index.html when cleanUrls is true'
    );
  }
});
