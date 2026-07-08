const COUNTER_KEY = "world-cup-ai-goddess-visitors";
const DEFAULT_SEED = 202600;

export async function onRequestGet(context) {
  const seed = safeNumber(context.env.VISITOR_COUNTER_SEED, DEFAULT_SEED);
  const store = context.env.VISITOR_COUNTER || context.env.WorldCup_Visitors || context.env.WORLD_CUP_VISITORS;

  if (store?.get && store?.put) {
    const current = safeNumber(await store.get(COUNTER_KEY), seed);
    const next = current + 1;
    await store.put(COUNTER_KEY, String(next));
    return json({ count: next, source: "cloudflare-kv", updatedAt: new Date().toISOString() });
  }

  const cache = caches.default;
  const url = new URL(context.request.url);
  const cacheKey = new Request(`${url.origin}/api/visitor-cache/${COUNTER_KEY}`);
  const cached = await cache.match(cacheKey);
  const cachedPayload = cached ? await cached.json().catch(() => null) : null;
  const next = safeNumber(cachedPayload?.count, seed) + 1;
  const payload = {
    count: next,
    source: "cloudflare-cache",
    updatedAt: new Date().toISOString(),
    message: "建议绑定 VISITOR_COUNTER KV，以获得更稳定的全站累计访问计数。"
  };
  const response = json(payload);
  await cache.put(cacheKey, response.clone());
  return response;
}

function safeNumber(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function json(value, status = 200) {
  return new Response(JSON.stringify(value), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}
