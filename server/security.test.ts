import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {
  detectImageSignature,
  extractYouTubeId,
  hashPassword,
  isSafeMediaUrl,
  isValidUploadId,
  resolveSafeUploadPath,
  safeCompareStrings,
  signSessionToken,
  slugifyCategoryName,
  verifyPasswordHash,
  verifySessionToken,
} from './security';

test('hashPassword and verifyPasswordHash validate matching password with scrypt', () => {
  const rec = hashPassword('MyStudioPass!99');
  assert.equal(verifyPasswordHash('MyStudioPass!99', rec), true);
  assert.equal(verifyPasswordHash('WrongPassword', rec), false);
});

test('signSessionToken and verifySessionToken roundtrip and reject tampering', () => {
  const secret = 'test-signing-secret-key';
  const token = signSessionToken(secret, 60);
  assert.equal(verifySessionToken(token, secret), true);
  assert.equal(verifySessionToken(`${token}x`, secret), false);
  assert.equal(verifySessionToken(token, 'other-secret'), false);
});

test('safeCompareStrings matches equal strings safely', () => {
  assert.equal(safeCompareStrings('abc123', 'abc123'), true);
  assert.equal(safeCompareStrings('abc123', 'abc124'), false);
});

test('extractYouTubeId supports full URLs, short links, embeds, and raw IDs', () => {
  assert.equal(extractYouTubeId('UdxhRtiEy8g'), 'UdxhRtiEy8g');
  assert.equal(extractYouTubeId('https://www.youtube.com/watch?v=VJqBy_wZiEI'), 'VJqBy_wZiEI');
  assert.equal(extractYouTubeId('https://youtu.be/xn1_rnwPODE'), 'xn1_rnwPODE');
  assert.equal(extractYouTubeId('https://www.youtube-nocookie.com/embed/E2cEnVJx-_c'), 'E2cEnVJx-_c');
  assert.equal(extractYouTubeId('https://example.com/not-youtube'), null);
});

test('isSafeMediaUrl blocks javascript: and data: schemes', () => {
  assert.equal(isSafeMediaUrl('/assets/images/logo.png'), true);
  assert.equal(isSafeMediaUrl('https://rsandeepphotography.com/a.jpg'), true);
  assert.equal(isSafeMediaUrl('javascript:alert(1)'), false);
  assert.equal(isSafeMediaUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeMediaUrl('//evil.example/x.jpg'), false);
});

test('resolveSafeUploadPath prevents directory traversal and restricts extensions', () => {
  const base = path.resolve('data/uploads');
  const ok = resolveSafeUploadPath(base, 'studio_123.jpg');
  assert.ok(ok && ok.startsWith(base + path.sep));
  assert.equal(resolveSafeUploadPath(base, '../../etc/passwd.jpg'), path.join(base, 'passwd.jpg'));
  assert.equal(resolveSafeUploadPath(base, 'shell.php'), null);
  assert.equal(resolveSafeUploadPath(base, 'script.svg'), null);
});

test('slugifyCategoryName produces clean URL-safe slugs', () => {
  assert.equal(slugifyCategoryName('Haldi & Mehndi 2026!'), 'haldi-mehndi-2026');
  assert.equal(slugifyCategoryName('   '), 'album');
});

test('isValidUploadId allows strictly 32-char lowercase hex IDs', () => {
  assert.equal(isValidUploadId('0123456789abcdef0123456789abcdef'), true);
  assert.equal(isValidUploadId('../evil'), false);
  assert.equal(isValidUploadId('0123456789ABCDEF0123456789ABCDEF'), false);
  assert.equal(isValidUploadId('short'), false);
});

test('detectImageSignature verifies JPEG, PNG, and WebP magic bytes and rejects fake files', () => {
  const jpg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
  const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
  const webp = Buffer.from('RIFF1234WEBP', 'ascii');
  const fake = Buffer.from('<?php echo 1; ?>', 'ascii');
  assert.equal(detectImageSignature(jpg), '.jpg');
  assert.equal(detectImageSignature(png), '.png');
  assert.equal(detectImageSignature(webp), '.webp');
  assert.equal(detectImageSignature(fake), null);
});
