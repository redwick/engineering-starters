export type Completion = (prompt: string, signal?: AbortSignal) => Promise<string>;

type Provider = {
  endpoint: string;
  model: string;
  token: string;
};

// Server-side only. Keep the provider URL and credentials in the trusted configuration.
export function createClient(provider: Provider, request: typeof fetch = fetch): Completion {
  const url = new URL(provider.endpoint);
  if (url.protocol !== 'https:' || !provider.token || !provider.model) {
    throw new Error('Provide an HTTPS endpoint, token and model');
  }
  return async (prompt, signal = AbortSignal.timeout(15000)) => {
    if (!prompt.trim()) throw new Error('An empty prompt is not allowed');
    const response = await request(url, {
      method: 'POST',
      redirect: 'error',
      signal,
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + provider.token },
      body: JSON.stringify({ model: provider.model, messages: [{ role: 'user', content: prompt }] }),
    });
    if (!response.ok) throw new Error('Provider returned HTTP ' + response.status);
    const data = await response.json() as {choices?: Array<{message?: {content?: unknown}}>};
    const text = data?.choices?.[0]?.message?.content;
    if (typeof text !== 'string' || !text.trim()) throw new Error('Missing reply text');
    return text;
  };
}
