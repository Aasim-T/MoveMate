import assert from 'node:assert/strict';
import test from 'node:test';
import { catalog } from '../lib/movemate/bengaluru.mjs';
import { createGuide } from '../lib/movemate/recommendations.mjs';
import { recommendationCategories, sampleProfile, validateProfile } from '../lib/movemate/profile.mjs';

const noProvider = { apiKey: '' };
const categories = Object.keys(recommendationCategories);

test('normalizes city names and rejects incompatible or out-of-range inputs', () => {
  assert.equal(validateProfile({ ...sampleProfile, originCity: '  São  Paulo ' }).profile.originCity, 'São Paulo');
  const invalid = validateProfile({
    ...sampleProfile, destinationCity: 'Chennai', monthlyBudget: 1.25,
    foodPreferences: ['vegan', 'non-vegetarian'], interests: ['flexible', 'parks'],
  });
  assert.deepEqual(Object.keys(invalid.errors), ['destinationCity', 'monthlyBudget', 'foodPreferences', 'interests']);
  assert.ok(validateProfile({ ...sampleProfile, transportPreferences: ['constructor'] }).errors.transportPreferences);
});

test('curated results cover all categories and every plan reference resolves', async () => {
  const guide = await createGuide(sampleProfile, noProvider);
  assert.deepEqual(guide.personalization, { mode: 'curated', fallbackReason: 'provider_not_configured' });
  assert.equal(guide.destination, 'Bengaluru');
  const chosenIds = new Set(categories.flatMap((key) => {
    assert.ok(guide[key].length > 0);
    return guide[key].map(({ id }) => id);
  }));
  assert.deepEqual(guide.settling_plan.map(({ day }) => day), [1, 2, 3]);
  for (const { tasks } of guide.settling_plan) {
    assert.ok(tasks.length >= 2);
    for (const { recommendationId } of tasks) {
      assert.ok(!recommendationId || chosenIds.has(recommendationId));
    }
  }
  assert.ok(guide.food.some(({ id }) => id === 'nagarjuna-residency-road'));
  assert.ok(guide.transport.slice(0, 2).every(({ id }) => id === 'namma-metro' || id === 'bmtc-bus'));
  assert.ok(guide.settling_plan[1].tasks[0].text.includes('campus'));
});

test('diet constraints exclude incompatible places and leave unknown addresses unset', async () => {
  const guide = await createGuide({ ...sampleProfile, foodPreferences: ['vegan'] }, noProvider);
  assert.deepEqual(guide.food.map(({ id }) => id), ['vegan-kitchens']);
  assert.equal(guide.food[0].location, undefined);
  for (const rec of categories.flatMap((key) => guide[key])) {
    if (rec.location) {
      assert.equal(rec.kind, 'verified_place');
      assert.ok(rec.source.url.startsWith('https://'));
      assert.equal(new URL(rec.location.mapUrl).hostname, 'www.google.com');
    }
    assert.equal(rec.price, undefined);
  }
});

const candidate = (text, finishReason = 'STOP') => Response.json({
  candidates: [{ finishReason, content: { parts: [{ text }] } }],
});

test('Gemini changes ranking without supplying listing facts or receiving origin text', async () => {
  const result = await createGuide(sampleProfile, {
    apiKey: 'synthetic-test-key',
    fetchImpl: async (url, request) => {
      assert.equal(new URL(url).hostname, 'generativelanguage.googleapis.com');
      assert.equal(request.headers['x-goog-api-key'], 'synthetic-test-key');
      assert.ok(!request.body.includes(sampleProfile.originCity));
      const body = JSON.parse(request.body);
      assert.ok(body.generationConfig.responseFormat.text.schema.properties.ranked_ids.items.enum.includes('bmtc-bus'));
      assert.ok(!body.generationConfig.responseFormat.text.schema.properties.ranked_ids.items.enum.includes('mtr-lalbagh'));
      return candidate(JSON.stringify({ ranked_ids: ['bmtc-bus', 'namma-metro'], address: 'Made up' }));
    },
  });
  assert.equal(result.personalization.mode, 'gemini');
  assert.equal(result.transport[0].id, 'bmtc-bus');
  assert.equal(result.transport[0].description, catalog.find(({ id }) => id === 'bmtc-bus').description);
  assert.ok(!JSON.stringify(result).includes('Made up'));
});

for (const [description, fetchImpl] of [
  ['rejects the request', async () => new Response('unavailable', { status: 503 })],
  ['returns malformed JSON', async () => candidate('invalid')],
  ['returns a made-up ID', async () => candidate('{"ranked_ids":["made-up"]}')],
  ['returns an incomplete candidate', async () => candidate('{"ranked_ids":["bmtc-bus"]}', 'MAX_TOKENS')],
  ['times out', async () => { throw new DOMException('timed out', 'TimeoutError'); }],
]) {
  test('curated fallback when Gemini ' + description, async () => {
    const result = await createGuide(sampleProfile, { apiKey: 'synthetic-test-key', fetchImpl });
    assert.deepEqual(result.personalization, { mode: 'curated', fallbackReason: 'provider_unavailable' });
    assert.deepEqual(result.settling_plan.map(({ day }) => day), [1, 2, 3]);
  });
}
