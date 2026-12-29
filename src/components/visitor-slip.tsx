'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';

type Row = [name: string, value: string];
type Group = { title: string; rows: Row[] };
type Place = { ip: string; country: string; city: string; zone: string };
type Slip = { country: string; city: string; code: string; groups: Group[] };
type Net = { effectiveType?: string; downlink?: number; type?: string };
type Extra = Navigator & { deviceMemory?: number; connection?: Net; userAgentData?: { brands?: { brand: string }[] }; getBattery?: () => Promise<{ level: number; charging: boolean }> };

const two = (n: number) => String(n).padStart(2, '0');
const clock = (s: number) => (s < 60 ? `${s} sec` : `${Math.floor(s / 60)} min ${two(s % 60)} sec`);
const ago = (ms: number) => {
  const min = Math.round(ms / 60_000);
  return min < 1 ? 'just now' : min < 60 ? `${min} min ago` : min < 1440 ? `${Math.round(min / 60)} h ago` : `${Math.round(min / 1440)} d ago`;
};
const nth = (n: number) => `${n}${n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`;

function device() {
  const ua = navigator.userAgent, pad = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const system = pad ? 'iPadOS' : /iPhone/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /CrOS/.test(ua) ? 'ChromeOS' : /Macintosh/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : '';
  const kind = pad || (/Android/.test(ua) && !/Mobile/.test(ua)) ? 'Tablet' : /iPhone|Mobile/.test(ua) ? 'Phone' : 'Computer';
  return [kind, system].filter(Boolean).join(' · ');
}
function browser() {
  const ua = navigator.userAgent, brands = (navigator as Extra).userAgentData?.brands?.map((b) => b.brand) ?? [];
  if (brands.includes('Brave')) return 'Brave';
  const known: [RegExp, string][] = [[/Edg(e|A|iOS)?\//, 'Edge'], [/OPR\/|Opera/, 'Opera'], [/SamsungBrowser/, 'Samsung Internet'], [/Firefox|FxiOS/, 'Firefox'], [/Chrome|CriOS/, 'Chrome'], [/Safari/, 'Safari']];
  return known.find(([test]) => test.test(ua))?.[1] ?? '';
}
/** The graphics chip, without the driver names around it. */
function graphics() {
  try {
    const gl = document.createElement('canvas').getContext('webgl');
    if (!gl) return '';
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const raw = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    if (/SwiftShader|llvmpipe|Basic Render/i.test(raw)) return 'Software only';
    const chip = raw.match(/^ANGLE \([^,]+, (.+)$/)?.[1] ?? raw;
    return chip.replace(/ANGLE Metal Renderer: /, '').split(/, (?:Unspecified|OpenGL|D3D|Vulkan)| \(0x| Direct3D|\/PCIe/)[0].replace(/\((R|TM|C)\)/gi, '').replace(/^NVIDIA GeForce/, 'GeForce').replace(/\s+/g, ' ').trim().slice(0, 34);
  } catch { return ''; }
}
function link() {
  const net = (navigator as Extra).connection;
  if (!net) return '';
  const kind = net.type === 'wifi' ? 'Wi-Fi' : net.type === 'cellular' ? 'Mobile data' : net.type === 'ethernet' ? 'Cable' : '';
  // browsers round this number and never report more than 10
  const speed = net.downlink ? (net.downlink >= 10 ? '10+ Mbps' : `about ${net.downlink} Mbps`) : '';
  return [kind, speed].filter(Boolean).join(' · ');
}
function cameFrom() {
  try { const host = document.referrer ? new URL(document.referrer).host : ''; return !host ? 'Direct' : host === location.host ? 'This site' : host.replace(/^www\./, ''); } catch { return 'Direct'; }
}
/** Counts a visit once per tab. The count never leaves this browser. */
function visits() {
  try {
    const kept = sessionStorage.getItem('ss-visit');
    if (kept) return kept;
    const old = JSON.parse(localStorage.getItem('ss-visits') ?? 'null') as { n: number; t: number } | null;
    const n = (Number(old?.n) || 0) + 1, text = old?.t && n > 1 ? `${nth(n)} · last ${ago(Date.now() - old.t)}` : '1st';
    localStorage.setItem('ss-visits', JSON.stringify({ n, t: Date.now() }));
    sessionStorage.setItem('ss-visit', text);
    return text;
  } catch { return ''; }
}
/** Minutes a time zone is ahead of UTC right now. */
function offset(zone: string) {
  const now = new Date(), at = (timeZone: string) => Date.parse(`${now.toLocaleString('en-US', { timeZone })} UTC`);
  return Math.round((at(zone) - at('UTC')) / 60_000);
}
function sameZone(ip: string, own: string) {
  try { return ip && own ? (offset(ip) === offset(own) ? 'Matches your IP' : 'Differs, maybe a VPN') : ''; } catch { return ''; }
}

/** Case sheets opened so far. engine/sheet.js keeps the tally. */
const opened = (cases: number) => `${(window as Window & { __visit?: { seen: string[] } }).__visit?.seen.length ?? 0} of ${cases}`;

async function readSlip(): Promise<Slip> {
  const nav = navigator as Extra, zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
  const [place, power] = await Promise.all([
    fetch('/api/here/', { cache: 'no-store', signal: AbortSignal.timeout(6000) }).then((r) => (r.ok ? (r.json() as Promise<Place>) : null)).catch(() => null),
    nav.getBattery?.().catch(() => null) ?? null,
  ]);
  let country = '';
  try { if (place?.country) country = new Intl.DisplayNames(['en'], { type: 'region' }).of(place.country) ?? ''; } catch { /* the code was not a country */ }
  const likes = (query: string) => matchMedia(query).matches;
  const groups: Group[] = [
    { title: 'Network', rows: [['IP address', place?.ip ?? ''], ['Connection', link()], ['Came from', cameFrom()], ['Time zone', sameZone(place?.zone ?? '', zone)]] },
    { title: 'Device', rows: [['Type', device()], ['Browser', browser()], ['Processor', nav.hardwareConcurrency ? `${nav.hardwareConcurrency} cores` : ''], ['Memory', nav.deviceMemory ? `${nav.deviceMemory} GB${nav.deviceMemory >= 8 ? ' or more' : ''}` : ''], ['Graphics', graphics()], ['Battery', power ? `${Math.round(power.level * 100)}%${power.charging ? ' · charging' : ''}` : '']] },
    { title: 'Screen', rows: [['Screen', `${screen.width} × ${screen.height}${devicePixelRatio > 1 ? ` @ ${Number(devicePixelRatio.toFixed(2))}x` : ''}`], ['Window', `${innerWidth} × ${innerHeight}`], ['Touch', navigator.maxTouchPoints > 0 ? 'Yes' : 'No'], ['Prefers', [likes('(prefers-color-scheme: dark)') ? 'Dark' : 'Light', likes('(prefers-reduced-motion: reduce)') && 'less motion'].filter(Boolean).join(' · ')]] },
    { title: 'You', rows: [['Clock set to', zone.replace(/_/g, ' ')], ['Languages', (navigator.languages ?? [navigator.language]).slice(0, 3).join(', ')], ['Visit', visits()]] },
  ];
  // a browser that keeps something to itself simply gets a shorter slip
  return { country: country || 'Somewhere', city: place?.city ?? '', code: place?.country ?? '', groups: groups.map((g) => ({ ...g, rows: g.rows.filter(([, value]) => value) })) };
}

const Line = ({ row: [name, value], i }: { row: Row; i: number }) => <div className="vc-r" style={{ '--i': i } as CSSProperties}><dt>{name}</dt><i aria-hidden="true" /><dd>{value}</dd></div>;

/** The visitor's own details, printed as a slip. They are read when the slip comes into view. */
export function VisitorSlip({ note, cases }: { note: string; cases: number }) {
  const box = useRef<HTMLDivElement>(null), start = useRef(0), away = useRef(0);
  const [slip, setSlip] = useState<Slip | null>(null), [busy, setBusy] = useState(false), [prints, setPrints] = useState(0), [live, setLive] = useState({ time: '', rows: [] as Row[] });

  const check = async () => {
    setBusy(true);
    const next = await readSlip();
    setSlip(next); setPrints((n) => n + 1); setBusy(false);
    window.__ach?.('press');
  };

  useEffect(() => {
    start.current = performance.timeOrigin;
    let deepest = 0, inView = false, asked = false;
    const onScroll = () => { deepest = Math.max(deepest, scrollY + innerHeight); };
    const onHide = () => { if (document.hidden) away.current++; };
    const tick = () => {
      if (!inView || document.hidden) return;
      setLive({ time: new Date().toLocaleTimeString('en-US'), rows: [['Cases opened', opened(cases)], ['On this page', clock(Math.floor((Date.now() - start.current) / 1000))], ['Scrolled', `${Math.min(100, Math.round((deepest / document.documentElement.scrollHeight) * 100))}% of the page`], ['Left the tab', away.current ? `${away.current} ${away.current === 1 ? 'time' : 'times'}` : 'Never']] });
    };
    const look = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !asked) { asked = true; void check(); }
      tick();
    }, { rootMargin: '0px 0px -12% 0px' });
    if (box.current) look.observe(box.current);
    onScroll();
    const timer = setInterval(tick, 1000);
    addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onHide);
    return () => { look.disconnect(); clearInterval(timer); removeEventListener('scroll', onScroll); document.removeEventListener('visibilitychange', onHide); };
  }, [cases]);

  const count = slip?.groups.reduce((n, g) => n + g.rows.length, 0) ?? 0;
  let i = 0;
  return (
    <div className="vc" ref={box} data-nosnippet aria-busy={busy}>
      <div className="vc-h mk"><span>VISITOR CHECK</span><span className="vc-live"><i aria-hidden="true" />{slip ? 'LIVE' : 'READING'}</span></div>
      <div className="vc-top" key={`top${prints}`}>
        <div><span className="mk">YOU ARE IN</span><strong className="vc-big">{slip?.country ?? '...'}</strong>{slip?.city && <span className="mk">NEAR {slip.city}</span>}</div>
        <div><span className="mk">YOUR LOCAL TIME</span><strong className="vc-big vc-time">{live.time || '--:--:--'}</strong><span className="mk">{slip ? `${count} DETAILS, 0 QUESTIONS ASKED` : ' '}</span></div>
        {slip?.code && <span className="vc-stamp" aria-hidden="true"><b>{slip.code}</b>SEEN</span>}
      </div>
      <div className="vc-g" key={prints}>
        {slip?.groups.map((g) => <section key={g.title}><h4 className="mk">{g.title}</h4><dl>{g.rows.map((row) => <Line row={row} i={i++} key={row[0]} />)}</dl></section>)}
        {slip && <section className="vc-now"><h4 className="mk">Right now</h4><dl>{live.rows.map((row) => <Line row={row} i={i++} key={row[0]} />)}</dl></section>}
      </div>
      <div className="vc-f"><p>{note}</p><button className="cta mk" type="button" onClick={check} disabled={busy}>{busy ? 'READING' : 'CHECK AGAIN'} <span aria-hidden="true">↻</span></button></div>
    </div>
  );
}
