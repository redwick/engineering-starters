# Server-side model client

Use Node.js 22.17 or newer. Run `npm test` with no installation or credentials. The tests inject a fake transport and never contact a live model.

Import `createClient` from `client.ts` in your server code. Pass the full OpenAI-compatible chat completions endpoint, a model identifier and a token from your secret store. The function returns an async text completion function. An optional abort signal replaces the default 15-second timeout. Keep the list of allowed provider URLs on the server.
