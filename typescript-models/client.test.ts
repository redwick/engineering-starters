import test from 'node:test';
import assert from 'node:assert/strict';
import { createClient } from './client.ts';

const config = { endpoint: 'https://example.org/v1/chat/completions', token: 'test', model: 'fixture' };
test('sends one prompt and extracts the reply', async () => {
  const ask = createClient(config, async (_, options) => {
    assert.equal(JSON.parse(String(options?.body)).messages[0].content, 'FILTER-7');
    return Response.json({ choices: [{ message: { content: 'Part number' } }] });
  });
  assert.equal(await ask('FILTER-7'), 'Part number');
});
test('reports provider and schema errors', async () => {
  await assert.rejects(createClient(config, async () => new Response(null, {status:429}))('x'), /429/);
  await assert.rejects(createClient(config, async () => Response.json({}))('x'), /Missing/);
});
