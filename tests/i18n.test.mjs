import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_LOCALE,
  HTML_ALLOWED_KEYS,
  LOCALES,
  applyTranslation,
  getAlternateLocale,
  homePath,
  isLocale,
  localizedHomeUrl,
  t,
  translations,
} from '../src/i18n/index.ts';
import { experiences } from '../src/data/experiences.ts';

test('es and en locale files share the exact same non-empty keys', () => {
  const esKeys = Object.keys(translations.es).sort();
  const enKeys = Object.keys(translations.en).sort();
  assert.deepEqual(esKeys, enKeys);
  assert.ok(esKeys.length > 0);
  for (const locale of LOCALES) {
    for (const key of esKeys) {
      const value = translations[locale][key];
      assert.equal(typeof value, 'string', `${locale}.${key} must be a string`);
      assert.ok(value.trim().length > 0, `${locale}.${key} must not be empty`);
    }
  }
});

test('HTML allowlist only references valid keys and applyTranslation defaults to textContent', () => {
  for (const key of HTML_ALLOWED_KEYS) {
    assert.ok(key in translations[DEFAULT_LOCALE], `Allowlisted key ${key} must exist`);
  }
  const fakePlain = { textContent: '', innerHTML: '' };
  applyTranslation(fakePlain, 'nav.home', '<b>Inicio</b>');
  assert.equal(fakePlain.textContent, '<b>Inicio</b>');
  assert.equal(fakePlain.innerHTML, '');

  const fakeRich = { textContent: '', innerHTML: '' };
  applyTranslation(fakeRich, 'experiences.chapterTitle', 'Experiencias <span>web</span>');
  assert.equal(fakeRich.innerHTML, 'Experiencias <span>web</span>');
});

test('locale helpers and gallery copy stay aligned with i18n configuration', () => {
  assert.equal(isLocale('es'), true);
  assert.equal(isLocale('en'), true);
  assert.equal(isLocale('fr'), false);
  assert.equal(getAlternateLocale('es'), 'en');
  assert.equal(getAlternateLocale('en'), 'es');
  assert.equal(homePath('es'), '/');
  assert.equal(homePath('en'), '/en/');
  assert.equal(localizedHomeUrl('en', 'https://example.test/#work'), 'https://example.test/en/#work');
  assert.equal(localizedHomeUrl('es', 'https://example.test/en/#contact'), 'https://example.test/#contact');
  assert.equal(localizedHomeUrl('en', 'https://example.test/portfolio/#about', '/portfolio/'), 'https://example.test/portfolio/en/#about');
  assert.equal(experiences.es.title, t('es', 'gallery.title'));
  assert.equal(experiences.en.title, t('en', 'gallery.title'));
});
