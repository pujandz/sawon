import { briefSchema } from '@/lib/brief';

/** Takes the form, checks it, and passes it to the Rust API. The API's address and secret stay on the server. */
export async function POST(request: Request) {
  const api = process.env.API_URL?.replace(/\/$/, ''), secret = process.env.API_SHARED_SECRET;
  if (!api || !secret) return Response.json({ error: 'not_configured' }, { status: 503 });
  const parsed = briefSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: 'invalid' }, { status: 422 });
  const { extra, ...brief } = parsed.data;
  if (extra) return Response.json({ ok: true }, { status: 201 });
  // the first address is the visitor's; the host in front of this site sets the header
  const visitor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '';
  try {
    const answer = await fetch(`${api}/v1/briefs`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-web-secret': secret, 'x-visitor': visitor }, body: JSON.stringify(brief), signal: AbortSignal.timeout(8000), cache: 'no-store' });
    if (answer.ok) return Response.json({ ok: true }, { status: 201 });
    return Response.json({ error: answer.status === 429 ? 'slow_down' : 'unavailable' }, { status: answer.status === 429 ? 429 : 502 });
  } catch {
    return Response.json({ error: 'unavailable' }, { status: 502 });
  }
}
