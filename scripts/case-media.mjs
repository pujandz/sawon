// Draws every case study's pictures from src/content.ts: three plates, two thumbnails and the hover film.
//   node scripts/case-media.mjs                 all cases
//   node scripts/case-media.mjs hospital-seo    one or more cases by slug; add --stills to skip the films
// Needs ffmpeg and Playwright with Chromium on the machine. Neither is a dependency of the site.
import { spawn } from 'node:child_process';
import { mkdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import sharp from 'sharp';
import { cases } from '../src/content.ts';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(import.meta.dirname, '..'), media = join(root, 'public/media');
const args = process.argv.slice(2), stills = args.includes('--stills'), only = args.filter((a) => !a.startsWith('--'));
const PAPER = '#F5F3EF';

/* ---------- drawing ---------- */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
/** DM Mono is 0.6 em wide per letter; ls is letter-spacing in em. */
const wide = (s, size, ls = 0) => [...s].length * size * (0.6 + ls);
const fit = (s, size, max, ls = 0) => Math.min(size, max / ([...s].length * (0.6 + ls)));
const T = (x, y, s, size, { fill, w = 400, ls = 0, a = 'start', o = 1 }) => `<text x="${x}" y="${y}" font-size="${size.toFixed(1)}" font-weight="${w}" letter-spacing="${(ls * size).toFixed(2)}" text-anchor="${a}" fill="${fill}" opacity="${o}">${esc(s)}</text>`;
const R = (x, y, w, h, attr) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${attr}/>`;
const lens = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s / 32})" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="13" r="10"/><path d="M20.5 20.5 L29 29 M8.6 13.2 L11.8 16.4 L17.6 10.2"/></g>`;
const corners = (w, h, c, m = 22, l = 26, only = [0, 1, 2, 3]) => [[m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]].filter((_, i) => only.includes(i)).map(([x, y, a, b]) => `<path d="M${x + a * l} ${y} H${x} V${y + b * l}" fill="none" stroke="${c}" stroke-width="1.6" opacity=".6"/>`).join('');
/** The ink edge: columns of dots that shrink towards the paper. */
const halftone = (x, h, c, k = 1) => [15.8, 14.6, 12.2, 10, 7.8, 5.6, 3.6, 1.3].map((r, i) => Array.from({ length: Math.ceil(h / (30 * k)) + 2 }, (_, j) => `<circle cx="${(x + (15 + 30 * i) * k).toFixed(1)}" cy="${((30 * j - (i % 2 ? 0 : 15)) * k).toFixed(1)}" r="${(r * k).toFixed(2)}" fill="${c}"/>`).join('')).join('');
const hatch = (id, c) => `<pattern id="${id}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="14" fill="${c}" opacity=".55"/></pattern>`;
const CODE39 = { 0: 'nnnwwnwnn', 1: 'wnnwnnnnw', 2: 'nnwwnnnnw', 3: 'wnwwnnnnn', 4: 'nnnwwnnnw', 5: 'wnnwwnnnn', 6: 'nnwwwnnnn', 7: 'nnnwnnwnw', 8: 'wnnwnnwnn', 9: 'nnwwnnwnn', A: 'wnnnnwnnw', B: 'nnwnnwnnw', C: 'wnwnnwnnn', D: 'nnnnwwnnw', E: 'wnnnwwnnn', F: 'nnwnwwnnn', G: 'nnnnnwwnw', H: 'wnnnnwwnn', I: 'nnwnnwwnn', J: 'nnnnwwwnn', K: 'wnnnnnnww', L: 'nnwnnnnww', M: 'wnwnnnnwn', N: 'nnnnwnnww', O: 'wnnnwnnwn', P: 'nnwnwnnwn', Q: 'nnnnnnwww', R: 'wnnnnnwwn', S: 'nnwnnnwwn', T: 'nnnnwnwwn', U: 'wwnnnnnnw', V: 'nwwnnnnnw', W: 'wwwnnnnnn', X: 'nwnnwnnnw', Y: 'wwnnwnnnn', Z: 'nwwnwnnnn', '-': 'nwnnnnwnw', '*': 'nwnnwnwnn' };
function barcode(code, x0, y, w, h, c) {
  const bars = []; let x = 0;
  for (const ch of `*${code}*`) { [...CODE39[ch]].forEach((k, i) => { const b = k === 'w' ? 2.6 : 1; if (i % 2 === 0) bars.push([x, b]); x += b; }); x += 1; }
  return bars.map(([a, b]) => R((x0 + a * w / x).toFixed(2), y, (b * w / x).toFixed(2), h, `fill="${c}"`)).join('');
}
/** Breaks a label into lines of at most n letters. */
const wrap = (s, n) => s.split(' ').reduce((l, word) => { const last = l.at(-1); if (last && `${last} ${word}`.length <= n) l[l.length - 1] += ` ${word}`; else l.push(word); return l; }, []);
const svg = (w, h, body, bg = PAPER) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="DM Mono">${R(0, 0, w, h, `fill="${bg}"`)}${body}</svg>`;

/* ---------- the plates ---------- */
function result(c) {
  const k = c.ink, P = { fill: PAPER }, I = { fill: k }, big = fit(c.art.big, 258, 800, -0.045);
  const side = c.nums.slice(1).map(([n, label], i) => {
    const y = 170 + i * 210;
    return R(1220, y - 1, 310, 2, `fill="${k}"`) + T(1220, y + 100, n, fit(n, 94, 312, -0.035), { ...I, w: 500, ls: -0.035 }) + wrap(label.split(' · ')[0], 25).map((l, j) => T(1220, y + 140 + j * 25, l, 19, { ...I, ls: 0.045, o: 0.92 })).join('');
  }).join('');
  return svg(1600, 800, R(0, 0, 946, 800, `fill="${k}"`) + halftone(945, 800, k) + T(72, 96, c.kicker, fit(c.kicker, 28, 670, 0.08), { ...P, ls: 0.08, o: 0.88 }) + lens(786, 62, 50, PAPER)
    + T(72 - big * 0.04, 510, c.art.big, big, { ...P, w: 500, ls: -0.045 }) + T(72, 640, c.art.label, 44, { ...P, ls: 0.05 }) + T(72, 694, c.art.sub, 30, { ...P, ls: 0.06, o: 0.82 })
    + side + barcode(c.ref, 1220, 650, 308, 50, k) + T(1220, 730, `REF ${c.ref}`, 23, { ...I, ls: 0.08 }) + corners(1600, 800, k, 26, 26, [1, 3]));
}
function chart(c) {
  const k = c.ink, I = { fill: k }, ch = c.art.chart; let b = '';
  if (ch.kind === 'bars') {
    const top = Math.max(...ch.groups.flatMap((g) => [g.a, g.b])), one = ch.groups.length === 1, w = one ? 330 : 210, gap = one ? 90 : 26, size = one ? 88 : 64;
    ch.groups.forEach((g, i) => {
      const mid = one ? 600 : 332 + i * 536;
      [[g.a, g.la, mid - gap / 2 - w, 'START'], [g.b, g.lb, mid + gap / 2, 'AFTER']].forEach(([v, l, x, t], j) => {
        const h = Math.max(4, v / top * 508), y = 758 - h, s = fit(l, size, w + gap - 14, -0.03);
        b += R(x, y, w, h, j ? `fill="${k}"` : `fill="url(#h)" stroke="${k}" stroke-width="3"`) + T(x + w / 2, y - 24, l, s, { ...I, w: 500, ls: -0.03, a: 'middle' }) + T(x + w / 2, 796, t, one ? 26 : 22, { ...I, ls: 0.08, a: 'middle', o: 0.88 });
      });
      if (g.name) b += T(mid, 838, g.name, 26, { ...I, w: 500, ls: 0.06, a: 'middle' });
    });
    b += R(64, 756.5, 1072, 3, `fill="${k}"`);
  } else if (ch.kind === 'scale') {
    const X = (v) => 90 + v / ch.max * 1020;
    [[ch.a, 'START', 118, 0.75], [ch.b, 'AFTER', 200, 1]].forEach(([v, t, s, o], i) => { const x = i ? X(v) : X(v) - wide(String(v), s, -0.05) - 26; b += T(x, 420, v, s, { ...I, w: 500, ls: -0.05, o }) + T(x + 4, 466, t, 28, { ...I, ls: 0.08, o: 0.9 }) + R(X(v) - 1.5, 490, 3, 68, `fill="${k}"`); });
    b += R(90, 562, 1020, 96, `fill="none" stroke="${k}" stroke-width="3"`) + R(90, 562, X(ch.a) - 90, 96, 'fill="url(#h)"') + R(X(ch.a), 562, X(ch.b) - X(ch.a), 96, `fill="${k}"`);
    for (let i = 0; i <= 10; i++) b += R(X(i * 10) - 1.2, 674, 2.4, i % 5 ? 14 : 28, `fill="${k}"`);
    b += [0, 50, 100].map((v) => T(X(v), 742, v, 28, { ...I, a: 'middle' })).join('');
  } else if (ch.kind === 'tally') {
    [[ch.a, 'START', 170, 1], [ch.b, 'AFTER', 500, 0]].forEach(([v, t, y, start]) => {
      b += T(64, y + 40, t, 28, { ...I, ls: 0.08 });
      for (let i = 0; i < ch.max; i++) b += R(64 + (i % 11) * 74, y + 68 + Math.floor(i / 11) * 82, 58, 66, `fill="${i < v ? (start ? 'url(#h)' : k) : 'none'}" stroke="${k}" stroke-width="2.6"`);
      b += T(1136, y + 196, v, start ? 130 : 170, { ...I, w: 500, ls: -0.05, a: 'end' });
    });
    b += T(64, 838, `ONE BOX = ONE SEARCH`, 24, { ...I, ls: 0.07, o: 0.88 });
  } else {
    ch.rows.forEach((r, i) => {
      const y = 160 + i * 228;
      b += T(64, y + 130, r.l, 130, { ...I, w: 500, ls: -0.05 }) + T(66, y + 182, r.t, 27, { ...I, ls: 0.07 });
      for (let j = 0; j < r.n; j++) b += R(470 + (j % 13) * 52, y + 30 + Math.floor(j / 13) * 54, 40, 42, i % 2 ? `fill="url(#h)" stroke="${k}" stroke-width="2.4"` : `fill="${k}"`);
      if (i) b += R(64, y - 8, 1072, 1.6, `fill="${k}" opacity=".5"`);
    });
  }
  return svg(1200, 900, `<defs>${hatch('h', k)}</defs>` + T(64, 92, ch.title, fit(ch.title, 32, 1072, 0.06), { ...I, ls: 0.06 }) + R(64, 121, 1072, 2, `fill="${k}"`) + b + corners(1200, 900, k));
}
function order(c) {
  const k = c.ink, I = { fill: k }, line = `RESULT: ${c.art.big} ${c.art.label}`;
  return svg(1200, 900, T(64, 92, 'ORDER OF WORK', 32, { ...I, ls: 0.06 }) + T(1136, 92, `REF ${c.ref}`, 27, { ...I, ls: 0.08, a: 'end', o: 0.85 })
    + c.art.steps.map((s, i) => { const x = 64 + 56 * i, y = 138 + 165 * i, last = i === c.art.steps.length - 1, f = last ? PAPER : k; return R(x, y, 1136 - x, 149, `fill="${last ? k : 'none'}" stroke="${k}" stroke-width="3"`) + T(x + 32, y + 87, `0${i + 1}`, 36, { fill: f, o: 0.88 }) + T(x + 134, y + 94, s, 64, { fill: f, w: 500, ls: 0.01 }); }).join('')
    + T(64, 842, line, fit(line, 30, 1072, 0.04), { ...I, ls: 0.04 }) + corners(1200, 900, k));
}
const thumb = (c) => svg(240, 160, lens(14, 13, 18, PAPER) + T(120, 95, c.art.big, fit(c.art.big, 66, 208, -0.05), { fill: PAPER, w: 500, ls: -0.05, a: 'middle' }) + T(120, 130, c.art.label, fit(c.art.label, 15, 212, 0.04), { fill: PAPER, ls: 0.04, a: 'middle' }), c.ink);
const strip = (c) => svg(600, 300, R(0, 0, 336, 300, `fill="${c.ink}"`) + halftone(335, 300, c.ink, 0.5) + lens(30, 28, 38, PAPER) + T(26, 212, c.art.big, fit(c.art.big, 86, 296, -0.05), { fill: PAPER, w: 500, ls: -0.05 }) + T(27, 258, c.art.sub, fit(c.art.sub, 16, 296, 0.04), { fill: PAPER, ls: 0.04, o: 0.9 }) + wrap(c.name.toUpperCase(), 10).map((l, i) => T(474, 108 + i * 28, l, fit(l, 18, 114), { fill: c.ink, w: 500 })).join(''));

/* ---------- the hover film: 5.5 seconds, the number counts up, then the ink closes over it ---------- */
const FPS = 24, FRAMES = 132, ease = (t) => 1 - (1 - Math.min(1, Math.max(0, t))) ** 3;
function frame(c, f) {
  const k = c.ink, t = f / FPS, { to, pre, suf } = c.art.count, v = to * ease((t - 0.25) / 1.9);
  const n = pre + (Number.isInteger(to) ? Math.round(v).toLocaleString('en-US') : v.toFixed(1)) + suf, size = fit(c.art.big, 158, 452, -0.04);
  const slide = -260 * (1 - ease((t + 0.15) / 0.6)), show = (at) => ease((t - at) / 0.45), up = 540 * (1 - ease((t - 4.85) / 0.6)), small = show(2.5);
  return svg(960, 540, R(0, 0, 336, 540, `fill="${k}"`) + halftone(220 + 115 * ease((t + 0.3) / 0.7), 540, k, 0.5) + lens(36, 33, 40, PAPER)
    + c.h.map((l, i) => T(36 + slide, 238 + i * 30, l.toUpperCase(), fit(l, 22, 270, 0.03), { fill: PAPER, w: 500, ls: 0.03 })).join('') + T(36, 499, c.ref, 18, { fill: PAPER, ls: 0.06, o: 0.9 })
    + T(474, 300, n, size, { fill: k, w: 500, ls: -0.04 }) + T(476, 354, c.art.label, fit(c.art.label, 27, 452, 0.03), { fill: k, ls: 0.03, o: show(1.5) }) + T(476, 391, c.art.sub, fit(c.art.sub, 18, 452, 0.05), { fill: k, ls: 0.05, o: 0.85 * show(1.9) })
    + R(474, 427, 448 * small, 2, `fill="${k}"`) + c.nums.slice(1).map(([a, b], i) => { const s = `${a} ${b.split(' · ')[0]}`; return T(476, 461 + i * 30, s, fit(s, 16, 448, 0.02), { fill: k, ls: 0.02, o: show(2.7 + i * 0.15) }); }).join('')
    + R(0, up, 960, 540, `fill="${k}"`));
}

/* ---------- output ---------- */
const font = async (w) => `@font-face{font-family:'DM Mono';font-weight:${w};src:url(data:font/woff2;base64,${(await readFile(join(root, `public/fonts/dm-mono-${w}-latin.woff2`))).toString('base64')})}`;
const css = `${await font(400)}${await font(500)}*{margin:0}svg{display:block;font-variant-ligatures:none}`;
const list = only.length ? cases.filter((c) => only.includes(c.slug)) : cases, queue = [...list], browser = await chromium.launch();
await mkdir(join(media, 'th'), { recursive: true });

async function worker() {
  const page = await browser.newPage();
  await page.setContent(`<style>${css}</style><p style="font:400 20px 'DM Mono'">0<b style="font-weight:500">0</b></p><div id="d"></div>`);
  await page.evaluate(() => document.fonts.ready.then(() => { document.querySelector('p').remove(); }));
  const shot = async (markup, w, h, type = 'png') => {
    await page.evaluate((m) => { document.getElementById('d').innerHTML = m; }, markup);
    return page.screenshot({ clip: { x: 0, y: 0, width: w, height: h }, type, ...(type === 'jpeg' && { quality: 95 }) });
  };
  for (let c; (c = queue.shift());) {
    const dir = join(media, 'cases', c.slug); await mkdir(dir, { recursive: true });
    await page.setViewportSize({ width: 1600, height: 900 });
    await sharp(await shot(result(c), 1600, 800)).webp({ quality: 86 }).toFile(join(dir, '01.webp'));
    await sharp(await shot(chart(c), 1200, 900)).webp({ quality: 86 }).toFile(join(dir, '02.webp'));
    await sharp(await shot(order(c), 1200, 900)).webp({ quality: 86 }).toFile(join(dir, '03.webp'));
    await sharp(await shot(strip(c), 600, 300)).jpeg({ quality: 84 }).toFile(join(dir, '01_t.jpg'));
    await sharp(await shot(thumb(c), 240, 160)).webp({ quality: 90 }).toFile(join(media, 'th', `${c.slug}.webp`));
    if (!stills) {
      await page.setViewportSize({ width: 960, height: 540 });
      const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-threads', '1', '-pix_fmt', 'yuv420p', '-crf', '23', '-preset', 'medium', '-movflags', '+faststart', '-an', join(media, `${c.slug}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
      const done = new Promise((ok, no) => ff.on('close', (code) => (code ? no(new Error(`ffmpeg ${code}`)) : ok())));
      let last = '', buf;
      for (let f = 0; f < FRAMES; f++) { const m = frame(c, f); if (m !== last) { buf = await shot(m, 960, 540, 'jpeg'); last = m; } if (!ff.stdin.write(buf)) await new Promise((ok) => ff.stdin.once('drain', ok)); }
      ff.stdin.end(); await done;
    }
    console.log('drawn', c.slug);
  }
}
await Promise.all(Array.from({ length: Math.min(3, list.length) }, worker));
await browser.close();
