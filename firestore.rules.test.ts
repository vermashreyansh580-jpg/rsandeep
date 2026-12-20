import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const rulesText = fs.readFileSync('firestore.rules', 'utf8');

test('firestore.rules enforces global default deny', () => {
  assert.match(rulesText, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;/);
});

test('firestore.rules isolates customer enquiries PII to admin reads and create-only status=new', () => {
  assert.match(rulesText, /match \/enquiries\/\{enquiryId\}[\s\S]*allow get: if isValidId\(enquiryId\) && isAdmin\(\);/);
  assert.match(rulesText, /match \/enquiries\/\{enquiryId\}[\s\S]*allow list: if isAdmin\(\);/);
  assert.match(rulesText, /incoming\(\)\.status == 'new'/);
  assert.match(rulesText, /incoming\(\)\.createdAt == request\.time/);
  assert.match(rulesText, /incoming\(\)\.updatedAt == request\.time/);
  assert.match(rulesText, /affectedKeys\(\)\.hasOnly\(\['status', 'updatedAt'\]\)/);
});

test('firestore.rules locks admin allowlist against client writes', () => {
  assert.match(rulesText, /match \/admins\/\{uid\}[\s\S]*allow write: if false;/);
});

test('firestore.rules never contains permissive allow write: if true', () => {
  assert.doesNotMatch(rulesText, /allow\s+(write|create|update|delete)\s*:\s*if\s+true/);
});

test('firestore.rules validates safe URLs and strict keys on catalog collections', () => {
  assert.match(rulesText, /function isSafeMediaUrl\(val\)/);
  assert.match(rulesText, /match \/categories\/\{categoryId\}[\s\S]*isAdmin\(\)/);
  assert.match(rulesText, /match \/photos\/\{photoId\}[\s\S]*isAdmin\(\)/);
  assert.match(rulesText, /match \/settings\/\{settingId\}[\s\S]*allow delete: if false;/);
});
