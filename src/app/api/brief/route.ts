import { briefSchema } from '@/lib/brief';

/** The longest brief the form allows fits in this many bytes, even when every letter takes four. */
const MAX_BYTES = 32_000;
const HOUR = 3_600_000, PER_HOUR = 5;
/** When each visitor sent their last briefs. Kept in memory, so every copy of the server counts for itself: a first brake, and the API holds the real limit. */
const sent = new Map<string, number[]>();

function tooMany(visitor: string) {
  const now = Date.now(), recent = (sent.get(visitor) ?? []).filter((time) => now - time < HOUR);
  if (recent.length >= PER_HOUR) return true;
  if (sent.size > 5000) for (const [key, times] of sent) if (now - times[times.length - 1] >= HOUR) sent.delete(key);
  if (sent.size > 5000) sent.clear();
  sent.set(visitor, [...recent, now]);
  return false;
}

/** Browsers name the page a request comes from. Only this site's own pages may send the form. */
function fromThisSite(request: Request) {
  const origin = request.headers.get('origin');
  return !!origin && URL.canParse(origin) && new URL(origin).host === request.headers.get('host');
}

/** Reads the body, and stops as soon as it is longer than any real brief. */
async function readBody(request: Request) {
  if (Number(request.headers.get('content-length')) > MAX_BYTES) return null;
  const reader = request.body?.getReader(), decoder = new TextDecoder();
  let text = '', size = 0;
  while (reader) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BYTES) { await reader.cancel(); return null; }
    text += decoder.decode(value, { stream: true });
  }
  return text + decoder.decode();
}

function parse(text: string): unknown {
  try { return JSON.parse(text); } catch { return null; }
}

/** Takes the form, checks it, and passes it to the Rust API. The API's address and secret stay on the server. */
export async function POST(request: Request) {
  const api = process.env.API_URL?.replace(/\/$/, ''), secret = process.env.API_SHARED_SECRET;
  if (!api || !secret) return Response.json({ error: 'not_configured' }, { status: 503 });
  if (!fromThisSite(request)) return Response.json({ error: 'wrong_site' }, { status: 403 });
  if (!/^application\/json\b/i.test(request.headers.get('content-type') ?? '')) return Response.json({ error: 'not_json' }, { status: 415 });
  const text = await readBody(request);
  if (text === null) return Response.json({ error: 'too_long' }, { status: 413 });
  const parsed = briefSchema.safeParse(parse(text));
  if (!parsed.success) return Response.json({ error: 'invalid' }, { status: 422 });
  const { extra, ...brief } = parsed.data;
  if (extra) return Response.json({ ok: true }, { status: 201 });
  // the first address is the visitor's; the host in front of this site sets the header
  const visitor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '';
  if (tooMany(visitor)) return Response.json({ error: 'slow_down' }, { status: 429 });
  try {
    const answer = await fetch(`${api}/v1/briefs`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-web-secret': secret, 'x-visitor': visitor }, body: JSON.stringify(brief), signal: AbortSignal.timeout(8000), cache: 'no-store' });
    if (answer.ok) return Response.json({ ok: true }, { status: 201 });
    return Response.json({ error: answer.status === 429 ? 'slow_down' : 'unavailable' }, { status: answer.status === 429 ? 429 : 502 });
  } catch {
    return Response.json({ error: 'unavailable' }, { status: 502 });
  }
}
