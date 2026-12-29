export const dynamic = 'force-dynamic';

/** Tells a visitor their own address and the place it points to, as the host in front of this site reports them. Nothing is kept. */
export function GET(request: Request) {
  const read = (name: string) => {
    const value = request.headers.get(name)?.slice(0, 120) ?? '';
    try { return decodeURIComponent(value); } catch { return value; }
  };
  const ip = read('x-real-ip') || read('x-forwarded-for').split(',')[0].trim();
  return Response.json(
    { ip, country: read('x-vercel-ip-country'), city: read('x-vercel-ip-city'), zone: read('x-vercel-ip-timezone') },
    { headers: { 'Cache-Control': 'private, no-store' } },
  );
}
