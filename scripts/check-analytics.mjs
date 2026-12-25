import assert from 'node:assert/strict';
import { sanitizeEvent, clickProperties } from '../src/app/components/analytics-policy.mjs';

const origin = 'https://example.test';
const url = origin + '/hizmetler/private-topic?text=private-message#private';
const view = { type: 'pageview', url };
const click = { type: 'event', url, payload: { name: 'phone_click', data: { placement: 'header', phone: 'private' } } };
assert.deepEqual(sanitizeEvent(view, origin, ''), { type: 'pageview', url: origin + '/guide' });
assert.deepEqual(sanitizeEvent(click, origin, 'https://example.org/'), {
  type: 'event', url: origin + '/guide', payload: { name: 'phone_click', data: { page: 'guide', placement: 'header' } },
});
assert.equal(sanitizeEvent(click, origin, 'https://example.org/private'), null);
assert.equal(sanitizeEvent(view, 'https://example.org', ''), null);
assert.equal(sanitizeEvent({ ...click, payload: { name: 'private' } }, origin, ''), null);
for (const path of ['/kvkk', '/gizlilik-politikasi', '/unknown', '/blogger']) {
  assert.equal(sanitizeEvent({ ...view, url: origin + path }, origin, ''), null);
  assert.equal(clickProperties(path, 'header'), null);
}
assert.deepEqual(clickProperties('/blog/private', 'private'), { page: 'guide', placement: 'body' });
console.log('PASS analytics privacy checks');
