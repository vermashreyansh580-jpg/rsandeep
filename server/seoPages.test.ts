import test from 'node:test';
import assert from 'node:assert/strict';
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
import { INITIAL_FAQS, INITIAL_PACKAGES, INITIAL_REVIEWS, INITIAL_SERVICES, INITIAL_SETTINGS, INITIAL_VIDEOS } from './seed';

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
