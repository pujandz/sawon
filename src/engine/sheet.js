/* The hand-made effects of the sheet: loader, ink strikes, label gun, receipt, sound, case sheets.
   Plain DOM code on purpose: it draws on canvases and writes styles every frame, outside React.
   Smooth scrolling, parallax, reveals and headings live in motion/ (GSAP and Lenis); the form is a React component. */
import Lenis from 'lenis';

export function startSheet(opts){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var LITE = document.documentElement.classList.contains('lite');

  /* ---- marking system: Code 39 barcodes from REF codes ---- */
  (function(){
    var T = {'0':'nnnwwnwnn','1':'wnnwnnnnw','2':'nnwwnnnnw','3':'wnwwnnnnn','4':'nnnwwnnnw','5':'wnnwwnnnn','6':'nnwwwnnnn','7':'nnnwnnwnw','8':'wnnwnnwnn','9':'nnwwnnwnn',
      'A':'wnnnnwnnw','B':'nnwnnwnnw','C':'wnwnnwnnn','D':'nnnnwwnnw','E':'wnnnwwnnn','F':'nnwnwwnnn','G':'nnnnnwwnw','H':'wnnnnwwnn','I':'nnwnnwwnn','J':'nnnnwwwnn',
      'K':'wnnnnnnww','L':'nnwnnnnww','M':'wnwnnnnwn','N':'nnnnwnnww','O':'wnnnwnnwn','P':'nnwnwnnwn','Q':'nnnnnnwww','R':'wnnnnnwwn','S':'nnwnnnwwn','T':'nnnnwnwwn',
      'U':'wwnnnnnnw','V':'nwwnnnnnw','W':'wwwnnnnnn','X':'nwnnwnnnw','Y':'wwnnwnnnn','Z':'nwwnwnnnn','-':'nwnnnnwnw','.':'wwnnnnwnn',' ':'nwwnnnwnn','*':'nwnnwnwnn'};
    window.__bc = function(svg, code){
      if(!svg) return;
      code = '*' + String(code || '').toUpperCase().replace(/[^0-9A-Z\-. ]/g, '-') + '*';
      var x = 0, r = '';
      for(var c = 0; c < code.length; c++){
        var p = T[code[c]] || T['-'];
        for(var i = 0; i < 9; i++){
          var w = p[i] === 'w' ? 2.6 : 1;
          if(i % 2 === 0) r += '<rect x="' + x.toFixed(1) + '" y="0" width="' + w + '" height="10"/>';
          x += w;
        }
        x += 1;
      }
      svg.setAttribute('viewBox', '0 0 ' + x.toFixed(1) + ' 10');
      svg.innerHTML = r;
    };
    document.querySelectorAll('svg[data-bc]').forEach(function(s){ __bc(s, s.getAttribute('data-bc')); });
  })();

  /* ---- marking system: crop marks and a register target on every field ---- */
  document.querySelectorAll('main > section.field, .case-in').forEach(function(f){
    if(f.querySelector(':scope > .crop')) return;
    var c = document.createElement('div'); c.className = 'crop'; c.setAttribute('aria-hidden', 'true');
    c.innerHTML = '<i></i><i></i><i></i><i></i><svg viewBox="0 0 13 13"><circle cx="6.5" cy="6.5" r="3.5"/><path d="M6.5 0V13M0 6.5H13"/></svg>';
    if(getComputedStyle(f).position === 'static') f.style.position = 'relative';
    f.appendChild(c);
  });

  (function(){
    var root = document.documentElement, first = document.getElementById('pre');
    if(!first) return;
    var TPL = first.outerHTML, timers = [];
    function run(force){
      timers.forEach(clearTimeout); timers = [];
      var old = document.getElementById('pre'); if(old) old.remove();
      var q0 = null; try{ q0 = localStorage.getItem('ss-snd-q'); }catch(err){}
      if(!force && q0 && window.__ssBack === undefined){ window.__ssBack = (function(){ try{ var e = performance.getEntriesByType('navigation')[0], r = JSON.parse(sessionStorage.getItem('ss-ret') || 'null'); if(!r || Date.now() - r.t > 1800000) return null; return (e && e.type === 'back_forward') ? r : null; }catch(err){ return null; } })(); }

      if(!force && q0 && window.__ssBack){ root.classList.add('ready'); var Y = window.__ssBack.y || 0, me = false; if('scrollRestoration' in history) history.scrollRestoration = 'manual'; addEventListener('wheel', function(){ me = true; }, { once: true, passive: true }); addEventListener('touchstart', function(){ me = true; }, { once: true, passive: true }); [0, 120, 400, 900, 1600].forEach(function(t){ setTimeout(function(){ if(!me && !location.hash) scrollTo(0, Y); }, t); }); window.__ssBack = null; return; }
      /* reduced motion hides the loader, so it must not lock the scroll either */
      if(reduce && !force){ root.classList.add('ready'); return; }

      var box = document.createElement('div'); box.innerHTML = TPL;
      var pre = box.firstElementChild; document.body.insertBefore(pre, document.body.firstChild);
      pre.hidden = false; root.style.overflow = 'hidden';
      pre.querySelectorAll('svg[data-bc]').forEach(function(s){ if(window.__bc) __bc(s, s.getAttribute('data-bc')); });
      var n = pre.querySelector('#preN'), st = pre.querySelector('#preS'), t0 = performance.now();
      /* the whole sheet prints 1.7x faster: same choreography, less waiting */
      var SPD = 1.7; void pre.offsetWidth; pre.getAnimations({ subtree: true }).forEach(function(a){ a.playbackRate = SPD; });
      (function count(now){
        if(!pre.isConnected) return;
        var k = Math.min(1, (now - t0) / 1120);
        st.textContent = k < .3 ? 'LOADING DATA' : k < .62 ? 'READING CASES' : k < .9 ? 'CHECKING NUMBERS' : 'PRINTED';
        n.textContent = ('00' + Math.round(k * k * (3 - 2 * k) * 100)).slice(-3);
        if(k < 1) requestAnimationFrame(count);
      })(t0);
      function leave(){
        timers.forEach(clearTimeout); timers = [];
        pre.classList.add('out'); root.style.overflow = '';
        timers.push(setTimeout(function(){ root.classList.add('ready'); }, 260));
        timers.push(setTimeout(function(){ pre.remove(); }, 1000));
      }
      var asked = null; try{ asked = localStorage.getItem('ss-snd-q'); }catch(err){ asked = null; }
      if(asked === null && !force){

        var box2 = pre.querySelector('.pre-snd');
        timers.push(setTimeout(function(){ ; box2.hidden = false; if(window.__ssT) __ssT('gate:show'); }, 1300));
        box2.addEventListener('click', function(e){
          var b = e.target.closest('button'); if(!b) return;
          if(window.__ssT) __ssT(b.getAttribute('data-v') === '1' ? 'gate:sound' : 'gate:mute');
          if(window.__sndSet) __sndSet(b.getAttribute('data-v') === '1');
          leave();
        });
        timers.push(setTimeout(leave, 14000));
      } else timers.push(setTimeout(leave, 1550));
    }
    first.remove();
    run(/[?&]pre=1/.test(location.search));
    window.__reprint = function(){ run(true); };
    document.addEventListener('keydown', function(e){
      if((e.key === 'r' || e.key === 'R') && !e.metaKey && !e.ctrlKey && !e.altKey && !(e.target.closest && e.target.closest('input, textarea, [contenteditable]'))) run(true);
    });
    var brand = document.querySelector('.bar .brand .box');
    if(brand) brand.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); run(true); });
  })();

  /* ---- cursor tag ---- */
  var tag = document.getElementById('tag'),
      tRef = document.getElementById('tagRef'),
      tName = document.getElementById('tagName'),
      tYear = document.getElementById('tagYear'),
      tMark = document.querySelector('#tagMark use'),
      tM = document.getElementById('tagM'), tV = document.getElementById('tagV'), tPh = document.getElementById('tagPh'),
      tx=0, ty=0, cx=0, cy=0, live=false;

  function follow(){
    cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
    tag.style.left = cx + 'px'; tag.style.top = cy + 'px';
    if(live) requestAnimationFrame(follow);
  }
  document.querySelectorAll('.job').forEach(function(job){
    /* rows that open a case carry the REF mark */
    if(job.target === '_blank' || job.dataset.case){
      var c = job.querySelector('.c');
      c.insertAdjacentHTML('beforeend', '<svg class="ic go" aria-hidden="true"><use href="#m-ref"/></svg>');
      job.setAttribute('aria-label', job.dataset.name + (job.dataset.case ? ', opens the case sheet' : ', opens in a new tab'));
    }
    job.addEventListener('pointerenter', function(e){
      if(e.pointerType === 'touch' || reduce) return;
      tRef.textContent = 'REF ' + job.dataset.ref;
      tName.textContent = job.dataset.name;
      (function(){
        var d = '', role = '';
        var cs = job.dataset.case && document.getElementById('case-' + job.dataset.case);
        if(cs){
          var p = cs.querySelector('.case-t p.body'); d = p ? p.textContent.trim() : '';
          cs.querySelectorAll('.case-spec > div').forEach(function(r){ var b = r.querySelector('b'); if(b && /^SCOPE$/.test(b.textContent.trim())){ var v = r.querySelector('span'); role = v ? v.textContent.trim() : ''; } });
        } else { d = job.dataset.desc || ''; role = job.dataset.role || ''; }
        document.getElementById('tagDesc').textContent = d;
        document.getElementById('tagRole').textContent = role || ('SELECTED WORK');
      })();
      tYear.textContent = job.dataset.year;
      tMark.setAttribute('href', '#' + (job.dataset.mark || 'm-ref'));
      tPh.setAttribute('href', '#' + (job.dataset.mark || 'm-ref'));
      /* drop a short muted loop into data-video on any row and it plays here */
      if(job.dataset.video){
        tM.classList.add('has-v');
        /* the window takes the clip's own proportions, so wide screen recordings fit whole */
        var fit = function(){ if(tV.videoWidth) tM.style.aspectRatio = tV.videoWidth + ' / ' + tV.videoHeight; };
        tV.onloadedmetadata = fit;
        tV.muted = true; tV.defaultMuted = true; tV.playsInline = true;
        if(tV.getAttribute('src') !== job.dataset.video){ tV.src = job.dataset.video; tV.load(); }
        var go = function(){ var pr = tV.play(); if(pr && pr.catch) pr.catch(function(){ setTimeout(function(){ tV.play().catch(function(){}); }, 120); }); };
        if(tV.readyState >= 1) fit();
        if(tV.readyState >= 2) go(); else tV.addEventListener('canplay', go, { once: true });
      } else { tM.classList.remove('has-v'); tM.style.aspectRatio = ''; tV.pause(); }
      /* the print stays red until the clip really has a frame on screen, then develops: otherwise it finished while the video was still loading */
      clearTimeout(tM._dt); tM.classList.remove('dev'); if(!reduce) tM.classList.add('red');
      var develop = function(){ clearTimeout(tM._dt); tM._dt = setTimeout(function(){ tM.classList.remove('red'); void tM.offsetWidth; tM.classList.add('dev'); }, 380); };
      if(reduce) tM.classList.remove('red');
      else if(job.dataset.video){ if(tV.readyState >= 3 && !tV.paused) develop(); else { tV.addEventListener('playing', develop, { once: true }); tM._dt = setTimeout(develop, 3000); } }
      else develop();
      tx = cx = e.clientX; ty = cy = e.clientY;
      tag.classList.add('on');
      if(!live){ live = true; requestAnimationFrame(follow); }
    });
    job.addEventListener('pointermove', function(e){
      if(e.pointerType === 'touch') return;
      tx = Math.min(e.clientX, window.innerWidth - tag.offsetWidth - 26);
      ty = Math.min(e.clientY, window.innerHeight - tag.offsetHeight - 26);
    });
    job.addEventListener('pointerleave', function(){ tag.classList.remove('on'); live = false; });
    job.addEventListener('blur', function(){ tag.classList.remove('on'); live = false; });
  });

  /* ---- switch: a strike, the red floods, then the other sheet opens ---- */

  /* ---- award rows stamp a seal next to the cursor ---- */
  var seal = document.getElementById('seal'),
      sealT = document.getElementById('sealT'),
      sealL = document.getElementById('sealL'),
      sealM = document.getElementById('sealM'),
      sealLg = document.getElementById('sealLg'),
      LOGOS = [];
  function sealAt(e){
    seal.style.left = Math.min(e.clientX + 130, window.innerWidth - 90) + 'px';
    seal.style.top = Math.max(90, Math.min(e.clientY, window.innerHeight - 90)) + 'px';
  }
  /* while the page scrolls under a resting cursor the rows slide past it: the seal waits, then stamps the row it settles on */
  var sealScroll = false, sealPt = null, sealTm = 0;
  document.addEventListener('pointermove', function(e){ if(e.pointerType !== 'touch') sealPt = { clientX: e.clientX, clientY: e.clientY }; }, { passive: true });
  window.addEventListener('scroll', function(){
    if(!sealScroll){ sealScroll = true; seal.classList.remove('on'); }
    clearTimeout(sealTm);
    sealTm = setTimeout(function(){
      sealScroll = false; if(!sealPt) return;
      var el = document.elementFromPoint(sealPt.clientX, sealPt.clientY), row = el && el.closest('.aw-l');
      if(row && row._seal) row._seal(sealPt);
    }, 180);
  }, { passive: true });
  document.querySelectorAll('.aw-l').forEach(function(row){
    var body = row.querySelector('span:last-child'),
        head = body.firstChild.textContent.trim(),
        cat = (body.querySelector('em') || {}).textContent || '',
        year = row.querySelector('.n').textContent.trim(),
        cut = head.lastIndexOf(','),
        name = cut > 0 ? head.slice(0, cut) : head,
        lvl = cut > 0 ? head.slice(cut + 1).trim() : '',
        mk = ((row.querySelector('.ic use') || body).getAttribute('href') || '#m-awd').slice(1);
    row._seal = function(e){
      sealT.textContent = (name + ' · ' + year + ' · ' + lvl + ' ·').toUpperCase();
      sealL.textContent = lvl.toUpperCase(); sealL.style.fontSize = lvl.length > 8 ? '11px' : lvl.length > 6 ? '13px' : '';
      sealM.setAttribute('href', '#' + mk);
      var lg = null; LOGOS.forEach(function(p){ if(!lg && p[0].test(name)) lg = p[1]; });
      seal.classList.toggle('has-lg', !!lg);
      sealLg.style.setProperty('--m', lg ? 'var(--lg-' + lg + ')' : 'none');
      var lw = null; LOGOS.forEach(function(p){ if(!lw && p[0].test(name) && p[2]) lw = p; });
      sealLg.style.width = lw ? lw[2] + 'px' : ''; sealLg.style.height = lw ? lw[3] + 'px' : '';
      sealAt(e);
      seal.classList.remove('on'); void seal.offsetWidth; seal.classList.add('on');
    };
    row.addEventListener('pointerenter', function(e){ if(e.pointerType === 'touch' || sealScroll) return; row._seal(e); });
    row.addEventListener('pointermove', function(e){ if(!sealScroll) sealAt(e); });
    var link = row.querySelector('a[href]');
    if(link) row.addEventListener('click', function(ev){ if(!ev.target.closest('a')) link.click(); });
    row.addEventListener('pointerleave', function(){ seal.classList.remove('on'); });
  });

  /* ---- strike: the bolt draws, then the red floods out from where it lands ---- */
  function seg(p, a, b){ return Math.max(0, Math.min(1, (p - a) / (b - a))); }
  /* style writes only when the value really changes: hundreds of strands re-styled every frame made the phone stutter */
  function SD(el, v){ if(el._sd !== v){ el._sd = v; el.style.strokeDashoffset = v; } }
  function dash(el, v){ SD(el, (1 - v).toFixed(4)); if(el._cl) el._cl.forEach(function(c){ SD(c, (1 - v * c._k).toFixed(4)); }); }
  function strobe(g){
    if(g <= 0) return 0;
    if(g >= 0.82) return 1;
    var peaks = [[0.06, 0.13, 0.85], [0.24, 0.3, 0.55], [0.4, 0.47, 1], [0.6, 0.66, 0.9]];
    for(var i = 0; i < peaks.length; i++) if(g >= peaks[i][0] && g < peaks[i][1]) return peaks[i][2];
    return Math.min(0.6, g * 0.55);
  }

  /* ---- ink on paper: the strike is a drop that bleeds along the fibres of the sheet ---- */
  (function(){
    var NS = 'http://www.w3.org/2000/svg';
    function rnd(seed){ return function(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
    function path(cls, pts){
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('class', cls); p.setAttribute('pathLength', '1');
      p.setAttribute('d', 'M' + pts.map(function(q){ return q[0].toFixed(2) + ' ' + q[1].toFixed(2); }).join(' L'));
      return p;
    }
    document.querySelectorAll('.strike .bolt').forEach(function(svg, k){
      var out = svg.closest('.strike').classList.contains('strike--out');
      var R = rnd(out ? 977 : 4211), x0 = out ? 41 : 52, y0 = out ? 52 : 47;
      svg.innerHTML = '';
      var mains = [], brs = [];
      /* the drop: falls from the top edge and lands */
      var drip = [[x0 + 1.2, -4]];
      for(var yy = -2; yy <= y0; yy += 3) drip.push([x0 + Math.sin(yy * .21) * .35, yy]);
      drip.push([x0, y0]);
      function fibre(x, y, a, len, isBr){
        var pts = [[x, y]], wv = R() * 6;
        for(var d = 0; d < len; d += 1.3){
          a += (R() - .5) * .2 + Math.sin(d * .35 + wv) * .05;
          x += Math.cos(a) * 1.3; y += Math.sin(a) * 1.3; pts.push([x, y]);
          if(!isBr && brs.length < 140 && R() < .09) fibre(x, y, a + (R() < .5 ? -1 : 1) * (.25 + R() * .55), 4 + R() * 14, true);
        }
        var pp = path(isBr ? 'br' : 'main', pts); pp._pts = pts; (isBr ? brs : mains).push(pp);
      }
      /* fibres run with the grain (vertical), a few cross it */
      for(var i = 0; out && i < 34; i++){
        var vert = i < 24, a = vert ? (i % 2 ? Math.PI / 2 : -Math.PI / 2) + (R() - .5) * 1.1 : (i % 2 ? 0 : Math.PI) + (R() - .5) * .7;
        fibre(x0 + (R() - .5) * 1.4, y0 + (R() - .5) * 1.4, a, (vert ? 26 : 14) + R() * (vert ? 40 : 26), false);
      }
      /* depth: a hair layer behind, a few heavy strands in front */
      var mk = function(cls){ var v = document.createElementNS(NS, 'svg'); v.setAttribute('class', 'fib ' + cls); v.setAttribute('viewBox', svg.getAttribute('viewBox')); v.setAttribute('preserveAspectRatio', svg.getAttribute('preserveAspectRatio')); v.setAttribute('aria-hidden', 'true'); return v; };
      var back = mk('fib-back'), front = mk('fib-front'), gb = document.createElementNS(NS, 'g'), gf = document.createElementNS(NS, 'g');
      gb.setAttribute('filter', 'url(#inkb)'); gf.setAttribute('filter', 'url(#inkb)');
      for(var h = 0; h < 90; h++){
        var ha = (R() < .75 ? (R() < .5 ? -1 : 1) * Math.PI / 2 : (R() < .5 ? 0 : Math.PI)) + (R() - .5) * 1.4, hx = x0 + (R() - .5) * 26, hy = y0 + (R() - .5) * 30, hp = [[hx, hy]];
        for(var hd = 0, hl = 2 + R() * 7; hd < hl; hd += 1){ ha += (R() - .5) * .3; hx += Math.cos(ha); hy += Math.sin(ha); hp.push([hx, hy]); }
        var hpath = path('hair', hp); hpath.style.strokeWidth = (.025 + R() * .03).toFixed(3); gb.appendChild(hpath);
      }
      for(var f = 0; f < 7; f++){
        var fa = (f % 2 ? 1 : -1) * Math.PI / 2 + (R() - .5) * .9, fx = x0 + (R() - .5) * 2, fy = y0 + (R() - .5) * 2, fp = [[fx, fy]], fw = R() * 6;
        for(var fd = 0, fl = 30 + R() * 36; fd < fl; fd += 1.4){ fa += (R() - .5) * .14 + Math.sin(fd * .3 + fw) * .04; fx += Math.cos(fa) * 1.4; fy += Math.sin(fa) * 1.4; fp.push([fx, fy]); }
        var fpath = path('thick', fp); fpath.style.strokeWidth = (.16 + R() * .14).toFixed(3); gf.appendChild(fpath);
      }
      back.appendChild(gb); front.appendChild(gf);
      svg.parentNode.insertBefore(back, svg); svg.parentNode.insertBefore(front, svg.nextSibling);

      /* micro events along the fibres: strands snap, specks of ink jump off, tiny marks get measured */
      if(false){
        var ev = document.createElementNS(NS, 'g'); ev.setAttribute('class', 'ev');
        var LBL = ['0.3 MM', 'BLEED', 'FIBRE', '+0.1', 'GSM 80', 'ΔE 2.1', 'DOT 34%', 'WET'];
        for(var e = 0; e < 70; e++){
          var mi = 1 + Math.floor(R() * (mains.length - 1)), mp = mains[mi], pts2 = mp._pts, fr = .25 + R() * .72,
              ix = Math.min(pts2.length - 2, Math.floor(fr * (pts2.length - 1))), P0 = pts2[ix], P1 = pts2[ix + 1],
              an = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]), nx = -Math.sin(an), ny = Math.cos(an), side = R() < .5 ? -1 : 1,
              type = e % 9 === 0 ? 'tag' : e % 3 === 0 ? 'snap' : 'speck', gg = document.createElementNS(NS, 'g');
          if(type === 'snap'){
            var L = .7 + R() * .9, sx = P0[0] + nx * side * .35, sy = P0[1] + ny * side * .35;
            gg.innerHTML = '<line x1="' + sx.toFixed(2) + '" y1="' + sy.toFixed(2) + '" x2="' + (sx + Math.cos(an) * L).toFixed(2) + '" y2="' + (sy + Math.sin(an) * L).toFixed(2) + '" stroke-width=".09"/>' +
                           '<line x1="' + (sx + Math.cos(an) * (L + .25)).toFixed(2) + '" y1="' + (sy + Math.sin(an) * (L + .25)).toFixed(2) + '" x2="' + (sx + Math.cos(an) * (L * 2)).toFixed(2) + '" y2="' + (sy + Math.sin(an) * (L * 2)).toFixed(2) + '" stroke-width=".07"/>';
          } else if(type === 'speck'){
            var c = '', k2 = 1 + Math.floor(R() * 3);
            for(var q = 0; q < k2; q++) c += '<circle class="d" cx="' + (P0[0] + nx * side * (.3 + R() * .9)).toFixed(2) + '" cy="' + (P0[1] + ny * side * (.3 + R() * .9)).toFixed(2) + '" r="' + (.07 + R() * .13).toFixed(3) + '"/>';
            gg.innerHTML = c;
          } else {
            var tx = P0[0] + nx * side * 1.6, ty = P0[1] + ny * side * 1.6;
            gg.innerHTML = '<circle class="r" cx="' + P0[0].toFixed(2) + '" cy="' + P0[1].toFixed(2) + '" r=".35" stroke-width=".04"/><line x1="' + P0[0].toFixed(2) + '" y1="' + P0[1].toFixed(2) + '" x2="' + tx.toFixed(2) + '" y2="' + ty.toFixed(2) + '" stroke-width=".03"/><text x="' + (tx + (side > 0 ? .2 : -.2)).toFixed(2) + '" y="' + (ty + .2).toFixed(2) + '" text-anchor="' + (side > 0 ? 'start' : 'end') + '">' + LBL[e % LBL.length] + '</text>';
          }
          gg._mi = mi + 1; gg._fr = fr; gg._nx = nx * side; gg._ny = ny * side; gg._type = type;
          ev.appendChild(gg);
        }
        svg.appendChild(ev);
        var hud = document.createElement('div'); hud.className = 'ink-hud mk'; hud.setAttribute('aria-hidden', 'true');
        hud.innerHTML = '<span><b>INK </b><i class="h1">00</i>%</span><span><b>PRINTED </b><i class="h2">00</i>/' + ('0' + Math.min(6, document.querySelectorAll('#work .job').length)).slice(-2) + '</span>';
        svg.parentNode.appendChild(hud);
      }
      var origin = path('main origin', drip);
      svg.appendChild(origin);
      mains.forEach(function(p){ svg.appendChild(p); });
      brs.forEach(function(p){ svg.appendChild(p); });
    });
  })();

  document.querySelectorAll('.strike .bolt').forEach(function(svg){
    var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('filter', 'url(#inkb)');
    Array.prototype.slice.call(svg.querySelectorAll('path')).forEach(function(p){ g.appendChild(p); });
    svg.appendChild(g);
    Array.prototype.slice.call(g.querySelectorAll('path')).forEach(function(p){
      var br = p.classList.contains('br'), org = p.classList.contains('origin'), base = br ? .05 : org ? .12 : .08;
      p._cl = [[.8, br ? .09 : org ? .22 : .16], [.5, br ? .14 : org ? .36 : .3]].map(function(c){
        var q = p.cloneNode(); q.removeAttribute('class'); q.style.strokeWidth = c[1]; q._k = c[0];
        q.setAttribute('pathLength', '1'); g.insertBefore(q, p); return q;
      });
      p.style.strokeWidth = base;
    });
  });
  /* halftone: two dot screens run ahead of the solid flood */
  document.querySelectorAll('.strike').forEach(function(el){
    var fill = el.querySelector('.strike-fill'), out = el.classList.contains('strike--out');
    [['3.4px', '9px', 34], ['1.8px', '9px', 96]].forEach(function(d){
      var e = document.createElement('div'); e.className = 'strike-dots';
      e.style.setProperty('--dc', out ? 'var(--paper)' : 'var(--field)');
      e.style.setProperty('--dr', d[0]); e.style.setProperty('--ds', d[1]); e._ahead = d[2];
      fill.parentNode.insertBefore(e, fill.nextSibling);
    });
  });

  var IMAP = (function(){
    var stick = document.querySelector('.strike:not(.strike--out) .strike-stick'); if(!stick) return null;
    var hud = document.createElement('div'); hud.className = 'ink-hud mk'; hud.setAttribute('aria-hidden', 'true');
    hud.innerHTML = '<span><b>INK </b><i class="h1">00</i>%</span><span><b>PRINTED </b><i class="h2">00</i>/' + ('0' + Math.min(6, document.querySelectorAll('#work .job').length)).slice(-2) + '</span>';
    stick.appendChild(hud);

    var rows = [], wk = document.getElementById('work');
    if(wk){ var stop = false; wk.querySelectorAll('.job, .reg .mk').forEach(function(el){ if(stop) return; if(!el.classList.contains('job')){ return; } rows.push(el); }); }
    /* the ink names the first six cases; the full list is right below it */
    rows = rows.slice(0, 6);
    var W = rows.map(function(r, i){
      var tn = r.querySelector('.t') || r, t = [].slice.call(tn.childNodes).filter(function(n){ return !(n.classList && n.classList.contains('res')); }).map(function(n){ return n.textContent; }).join('').replace(/[✧✦★☆]/g, '').trim(), c = (r.querySelector('.c') || {}).textContent || '';
      return [('0' + (i + 1)).slice(-2), t, r.getAttribute('data-ref') || '', c.replace(/\s+/g, ' ').trim().toUpperCase(), r.getAttribute('data-fact') || '', r.getAttribute('data-case') || '', r];
    });
    var T = W.length <= 6 ? [[.08,.13],[.40,.07],[.66,.24],[.63,.64],[.34,.83],[.06,.60]] : [[.06,.10],[.33,.04],[.60,.10],[.66,.27],[.64,.45],[.66,.63],[.50,.79],[.24,.80],[.05,.66],[.11,.48],[.05,.29],[.36,.9]];
    var TM = W.map(function(w, i){ return [i % 2 ? .95 : .05, .07 + i * (.88 / Math.max(1, W.length - 1))]; });
    function layer(top){
      var box = document.createElement('div'); box.className = 'imap mk' + (top ? ' on-red' : '');
      if(top) box.setAttribute('aria-hidden', 'true'); else box.setAttribute('aria-label', 'Selected work, printed by the ink');
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('aria-hidden', 'true'); box.appendChild(svg);
      var labs = W.map(function(w){
        var a = document.createElement('a'); a.className = 'w'; a.href = w[6].getAttribute('href') || '#'; if(w[5]) a.dataset.open = w[5]; if(!w[5]){ a.target = '_blank'; a.rel = 'noopener'; } if(top) a.tabIndex = -1;
        a.innerHTML = '<span class="n">[' + w[0] + ']</span> <span class="t">' + w[1] + '</span><br><span class="c">REF ' + w[2] + ' · ' + w[3] + '</span>' + (w[4] ? '<span class="f">◦ ' + w[4] + '</span>' : '');
        box.appendChild(a); return a;
      });
      return { box: box, svg: svg, labs: labs, strands: [], br: [], ends: [] };
    }
    var red = layer(false), paper = layer(true), L2 = [red, paper];
    stick.insertBefore(red.box, stick.querySelector('.strike-fill'));
    paper.box.style.clipPath = 'circle(0px at 50% 50%)';
    stick.appendChild(paper.box);
    var built = null;
    function rnd(seed){ return function(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
    function build(ix, iy){
      var w = stick.clientWidth, h = stick.clientHeight, g = document.documentElement.classList.contains('sf') ? '<g>' : '<g filter="url(#ink)">';
      red.labs.forEach(function(a, i){
        var TT = w < 700 ? TM : T, lx = TT[i][0] * w, ly = TT[i][1] * h;
        var aw = Math.max(a.offsetWidth, a.scrollWidth, (a.textContent.length * 3.2)); lx = Math.max(10, Math.min(lx, w - Math.min(aw, 440) - 16)); var right = lx > ix;
        L2.forEach(function(Ly){ Ly.labs[i].style.left = lx.toFixed(0) + 'px'; Ly.labs[i].style.top = ly.toFixed(0) + 'px'; });
        var ex = right ? lx - 14 : lx + a.offsetWidth + 14, ey = ly + 10, R = rnd(31 + i * 13);
        var px = -(ey - iy), py = ex - ix, L = Math.hypot(px, py) || 1; px /= L; py /= L;
        var ph = R() * 6, amp = 8 + R() * 14, pts = [];
        for(var k = 0; k <= 48; k++){
          var t = k / 48, wv = Math.sin(t * Math.PI) * (Math.sin(t * 9 + ph) * amp * .35 + (R() - .5) * 4);
          pts.push([ix + (ex - ix) * t + px * wv, iy + (ey - iy) * t + py * wv]);
        }
        g += '<path class="s" d="M' + pts.map(function(q){ return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(' L') + '" pathLength="1" style="stroke-width:' + (2 - (i % 3) * .45) + ';stroke-dasharray:1;stroke-dashoffset:1"/>';
        for(var b = 6; b < pts.length - 4; b += 6){
          var q = pts[b], an = Math.atan2(pts[b + 1][1] - q[1], pts[b + 1][0] - q[0]) + (R() < .5 ? -1 : 1) * (.5 + R() * .45), bl = 8 + R() * 24;
          g += '<path class="b" data-i="' + i + '" data-t="' + (b / 48).toFixed(3) + '" d="M' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ' l' + (Math.cos(an) * bl).toFixed(1) + ' ' + (Math.sin(an) * bl).toFixed(1) + '" pathLength="1" style="stroke-width:.8;stroke-dasharray:1;stroke-dashoffset:1"/>';
        }
        g += '<circle class="e" cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="0"/>';
      });
      g += '<circle cx="' + ix.toFixed(1) + '" cy="' + iy.toFixed(1) + '" r="5"/></g>';
      L2.forEach(function(Ly){
        Ly.svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h); Ly.svg.innerHTML = g;
        Ly.strands = Ly.svg.querySelectorAll('path.s'); Ly.br = Ly.svg.querySelectorAll('path.b'); Ly.ends = Ly.svg.querySelectorAll('circle.e');
      });
      built = w + 'x' + h + '@' + ix.toFixed(0) + ',' + iy.toFixed(0);
    }

    var bw0 = innerWidth; window.addEventListener('resize', function(){ if(innerWidth !== bw0){ bw0 = innerWidth; built = null; } });
    return {
      clip: function(c){ paper.box.style.clipPath = c; },
      paint: function(sp, g, ix, iy){
        if(!stick._w || stick._vw !== innerWidth){ stick._w = stick.clientWidth; stick._h = stick.clientHeight; stick._vw = innerWidth; stick._vh = innerHeight; }
        var bk = stick._w + 'x' + stick._h + '@' + ix.toFixed(0) + ',' + iy.toFixed(0); if(built !== bk) build(ix, iy);
        var printed = 0, ks = [];
        var step = 0.45 / Math.max(1, W.length); red.strands.forEach(function(p, i){ var k = Math.max(0, Math.min(1, (sp - (0.07 + i * step)) / 0.15)); ks.push(k); if(k >= 1) printed++; });
        /* the map becomes the list: strands pull back into the drop, names slide onto their rows */
        var m = Math.max(0, Math.min(1, (sp - 0.86) / 0.125)), me = 1 - Math.pow(1 - m, 3);
        var work = document.getElementById('work'), wr = m ? work.getBoundingClientRect() : null, sr = m ? stick.getBoundingClientRect() : null;
        var moves = W.map(function(w, i){
          var row = w[6] && w[6].querySelector('.t'); if(!row || !m) return null;
          var rr = row.getBoundingClientRect(), a = red.labs[i], tt = a.querySelector('.t');
          var tx = rr.left - sr.left - tt.offsetLeft, ty = (rr.top - wr.top) - tt.offsetTop + 5;
          return [(tx - a.offsetLeft) * me, (ty - a.offsetTop) * me];
        });
        L2.forEach(function(Ly){
          Ly.strands.forEach(function(p, i){ SD(p, (1 - ks[i] * (1 - me)).toFixed(4)); var rr = ks[i] >= 1 && me < .2 ? 3 : 0; if(Ly.ends[i]._r !== rr){ Ly.ends[i]._r = rr; Ly.ends[i].setAttribute('r', rr); } Ly.labs[i].classList.toggle('on', ks[i] >= 1); });
          Ly.br.forEach(function(b){ var k = ks[+b.dataset.i] * (1 - me), t = +b.dataset.t; SD(b, (1 - Math.max(0, Math.min(1, (k - t) * 6))).toFixed(4)); });
          Ly.labs.forEach(function(a, i){
            var mv = moves[i];
            a.style.transform = mv ? 'translate3d(' + mv[0].toFixed(1) + 'px,' + mv[1].toFixed(1) + 'px,0)' : '';
            a.querySelectorAll('.c, .f, .n').forEach(function(x){ x.style.opacity = m ? Math.max(0, 1 - m * 2.2).toFixed(2) : ''; });
          });
          Ly.box.style.opacity = sp >= 0.99 ? 0 : 1;
        });
        /* hand over to the real list at the exact frame the names arrive */
        var done = sp >= 0.99;
        if(done && work.classList.contains('hold')){ work.querySelectorAll('.rv-i').forEach(function(x){ x.classList.add('in'); }); }
        work.classList.toggle('hold', !done);
        return printed;
      }
    };
  })();

  var strikes = Array.prototype.map.call(document.querySelectorAll('.strike'), function(el){
    return {
      el: el, out: el.classList.contains('strike--out'),
      stick: el.querySelector('.strike-stick'), fill: el.querySelector('.strike-fill'),
      mains: el.querySelectorAll('.bolt .main'), brs: el.querySelectorAll('.bolt .br'),
      origin: el.querySelector('.bolt .origin') || el.querySelector('.bolt .main'),
      label: el.querySelector('.strike-label'), g: 0,
      flash: el.querySelector('.strike-flash'), ring: el.querySelector('.strike-ring'), shook: false,
      th: el.classList.contains('strike--out') ? [0.2, 0.26, 0.32] : [0.36, 0.43, 0.5], fired: [],
      ldr: el.querySelector('.ldr'), marks: el.querySelectorAll('.ldr .ic-l'), num: el.querySelector('.ldr-n'),
      stamp: el.querySelector('.strike-stamp'),
      hairs: el.querySelectorAll('.fib-back path'), thick: el.querySelectorAll('.fib-front path'),
      layers: [el.querySelector('.fib-back'), el.querySelector('.bolt'), el.querySelector('.fib-front')],
      evs: el.querySelectorAll('.ev > g'), hud: el.querySelector('.ink-hud'), ix: null, iy: null, map: el.classList.contains('strike--out') ? null : IMAP
    };
  });

  var SY = window.scrollY, VH = window.innerHeight;
  /* strike positions are measured once and on resize: reading layout on every frame forced the phone to re-layout the page */
  function measure(){ var y = window.scrollY; strikes.forEach(function(s){ var b = s.el.getBoundingClientRect(); s.top = b.top + y; s.h = b.height; s.vw = innerWidth; s.vh = innerHeight; }); }
  measure(); addEventListener('resize', measure); addEventListener('load', measure);
  if('ResizeObserver' in window) new ResizeObserver(function(){ measure(); }).observe(document.body);
  /* strands make sound only while they grow: the crackle follows the finger and stops when the scroll stops */
  function grow(s, a, b, sp){ if(!window.__sfx) return; var p = seg(sp, a, b); if(s.gp !== undefined && p > s.gp && p < 1){ s.gacc = (s.gacc || 0) + (p - s.gp); if(s.gacc > .014){ __sfx('crackle', Math.min(1, .45 + s.gacc * 18)); s.gacc = 0; } } s.gp = p; }
  function paint(s){
    var vh = window.innerHeight, ty = s.top - SY, r = { top: ty, bottom: ty + s.h, height: s.h };
    /* a jump past the strike (nav link, fast scroll) still settles it in its final state once */
    if(r.top > vh){ s.fin = false; return; }
    if(r.bottom < 0){ if(s.fin) return; s.fin = true; } else s.fin = false;
    var sp = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - vh))), g;
    /* the scene follows the scroll with a soft lag, like it is pulled on an elastic: heavier on a desktop, lighter on a phone */
    if(LITE || !reduce){
      if(s.sps == null || s.fin || Math.abs(sp - s.sps) > .3){ s.sps = sp; s.sv = 0; }
      else {
        var nt = performance.now(), dt = Math.min(100, nt - (s.lt || nt));
        if(LITE){
          /* a phone: the scene hangs on a soft spring, not a straight ease. It trails the finger, catches up and settles with a small overshoot, so the ink feels alive instead of glued to the thumb */
          var steps = Math.max(1, Math.min(6, Math.round(dt / 16.7))), sv = s.sv || 0;
          for(var q = 0; q < steps; q++){ sv += (sp - s.sps) * .036 - sv * .26; s.sps += sv; }
          s.sv = sv;
        } else s.sps += (sp - s.sps) * (1 - Math.pow(1 - .07, dt / 16.7 || 1));
      }
      s.lt = performance.now(); s.more = Math.abs(sp - s.sps) > .0006 || Math.abs(s.sv || 0) > .0004; sp = Math.max(0, Math.min(1, s.sps));
    } else s.more = false;
    /* the return ends on paper: no dead scroll after the zoom lands, the awards follow at once */
    /* the awards slide over this sheet on desktop; its label goes once the zoom has landed, so Safari never shows it twice */
    if(s.out && !LITE && s.label) s.label.style.opacity = sp > .55 ? '0' : '';
    if(s.out) sp = LITE ? Math.min(1, sp / 0.7) : Math.min(1, sp * 1.4);
    /* each finished bolt makes the screen blink once */
    if(s.flash) s.th.forEach(function(t, i){
      if(sp >= t && !s.fired[i]){
        s.fired[i] = true;
        s.flash.classList.remove('go'); void s.flash.offsetWidth; s.flash.classList.add('go'); if(window.__sfx) __sfx('snap');
      }
      if(sp < t - 0.05) s.fired[i] = false;
    });
    if(s.out){
      /* return: three strikes in quick succession, then the paper snaps back */
      var nm = Math.max(1, s.mains.length - 1), nb = Math.max(1, s.brs.length - 1);
      s.mains.forEach(function(m, i){ dash(m, seg(sp, 0.02 + i / nm * 0.22, 0.3 + i / nm * 0.2)); });
      s.brs.forEach(function(b, i){ dash(b, seg(sp, 0.18 + i / nb * 0.26, 0.42 + i / nb * 0.16)); });
      grow(s, 0.02, 0.58, sp);
      /* hold the drawn strikes on red, then the camera pulls out of the ink: the red was one halftone dot */
      g = seg(sp, 0.78, 0.84);
      if(!s.zd){
        s.zd = document.createElement('div'); s.zd.className = 'zoom-dots'; s.zd.setAttribute('aria-hidden', 'true');
        s.stick.insertBefore(s.zd, s.stick.firstChild.nextSibling);
        s.zt = document.createElement('div'); s.zt.className = 'zoom-tag mk'; s.zt.setAttribute('aria-hidden', 'true');
        s.zt.innerHTML = '<b>×400 </b><span>THE WHOLE RED SCREEN WAS ONE DOT OF PRINT</span>';
        s.zr = document.createElement('div'); s.zr.className = 'zoom-ret mk'; s.zr.setAttribute('aria-hidden', 'true'); s.zr.innerHTML = '<i>ø 0.15 MM · HALFTONE DOT</i>'; s.stick.appendChild(s.zr);
        ;
        s.stick.appendChild(s.zt);
      }
      var zt = seg(sp, 0.46, 0.8), ze = zt * zt * (3 - 2 * zt), S = Math.exp(Math.log(120) + (Math.log(0.5) - Math.log(120)) * ze);
      s.zd.style.opacity = zt > 0 ? (1 - seg(sp, 0.74, 0.8)).toFixed(3) : '0';
      var bs = Math.max(5, 24 * S).toFixed(1) + 'px'; s.zd.style.backgroundSize = bs + ' ' + bs;
      s.boltZ = zt > 0 ? Math.max(0.01, S / 120) : 1;
      var mag = Math.max(1, Math.round(S / 120 * 400)), mb = Math.round(Math.log(mag) * 5); if(zt > 0 && zt < 1 && s.mb !== undefined && mb !== s.mb && window.__sfx) __sfx('crackle', .3); s.mb = mb;
      s.zt.querySelector('b').textContent = '×' + mag;
      s.zt.style.opacity = (seg(sp, 0.42, 0.48) * (1 - seg(sp, 0.72, 0.78))).toFixed(3);
      s.zt.style.transform = 'translateX(-50%)';
      var dr = 0.269 * Math.max(5, 24 * S), vmin = Math.min(innerWidth, innerHeight);
      s.zr.style.width = s.zr.style.height = (dr * 2 + 18).toFixed(1) + 'px';
      s.zr.style.opacity = (zt > 0 && dr < vmin * .42 && dr > 10 ? Math.min(1, (vmin * .42 - dr) / 60) * (1 - seg(sp, 0.7, 0.76)) : 0).toFixed(3);
      /* on the fresh paper the marks click in one by one, like a loader */
      if(s.ldr){
        var n = Math.round(seg(sp, 0.8, 0.96) * s.marks.length);
        s.marks.forEach(function(ic, i){ ic.classList.toggle('on', i < n); });
        if(s.lastN !== undefined && n > s.lastN && window.__sfx) __sfx('stamp', .35); s.lastN = n;
        s.num.textContent = ('0' + n).slice(-2);
        s.ldr.style.opacity = g > 0.6 ? 1 : 0;
      }
    } else {
      var nm = Math.max(1, s.mains.length - 1), nb = Math.max(1, s.brs.length - 1);
      var win = function(i){ return i ? [0.08 + i / nm * 0.22, 0.42 + i / nm * 0.2] : [0.0, 0.08]; };
      s.mains.forEach(function(m, i){ var w = win(i); dash(m, seg(sp, w[0], w[1])); });
      s.brs.forEach(function(b, i){ dash(b, seg(sp, 0.22 + i / nb * 0.3, 0.46 + i / nb * 0.18)); });
      g = seg(sp, 0.7, 0.88);
      /* micro events fire when the growing strand reaches them */
      var shown = 0;
      s.evs.forEach(function(ev){
        var w = win(ev._mi), th = w[0] + (w[1] - w[0]) * ev._fr, k = seg(sp, th, th + 0.035), fade = 1 - seg(sp, 0.7, 0.76);
        if(k > 0) shown++;
        var push = ev._type === 'snap' ? k * 1.1 : ev._type === 'speck' ? k * 1.4 : 0;
        ev.style.opacity = (k > 0 ? Math.min(1, k * 3) * fade : 0).toFixed(3);
        ev.style.transform = 'translate(' + (ev._nx * push).toFixed(3) + 'px,' + (ev._ny * push).toFixed(3) + 'px)';
      });
      if(!s.ii){ s.ii = document.createElement('div'); s.ii.className = 'ink-in mk'; s.ii.setAttribute('aria-hidden', 'true'); s.ii.innerHTML = '<span>ENTERING THE INK</span><b>×1 </b>'; ; s.stick.appendChild(s.ii); }
      var gi = seg(sp, 0.71, 0.9);
      if(window.__sfx){ if(s.pSp !== undefined && s.pSp < .02 && sp >= .02) __sfx('drop'); if(s.pSp !== undefined && s.pSp < .71 && sp >= .71) __sfx('swell'); } s.pSp = sp;
      s.ii.querySelector('b').textContent = '×' + Math.max(1, Math.round(Math.pow(400, gi)));
      s.ii.style.opacity = (seg(sp, 0.71, 0.74) * (1 - seg(sp, 0.9, 0.95))).toFixed(3);
      if(s.hud){
        s.hud.querySelector('.h1').textContent = ('0' + Math.min(99, Math.round(seg(sp, 0, 0.94) * 100))).slice(-2);
        s.hud.classList.toggle('on-red', g > 0.55);
      }
    }
    var nh = Math.max(1, s.hairs.length - 1), nt = Math.max(1, s.thick.length - 1);
    s.hairs.forEach(function(p, i){ SD(p, (1 - seg(sp, 0.1 + i / nh * 0.45, 0.24 + i / nh * 0.45)).toFixed(4)); });
    s.thick.forEach(function(p, i){ SD(p, (1 - seg(sp, 0.12 + i / nt * 0.18, 0.5 + i / nt * 0.16)).toFixed(4)); });
    grow(s, 0.08, 0.66, sp);

    if(s.ix !== null){
      var c = seg(sp, 0, 0.82), ce = c * c * (3 - 2 * c);

      (LITE ? [[0.16, 40, 12], [0.3, 0, 0], [1.0, -230, -30]] : [[0.06, 8], [0.16, 0], [0.42, -46]]).forEach(function(L, j){
        var el = s.layers[j]; if(!el) return;
        el.style.transformOrigin = s.ix.toFixed(1) + 'px ' + s.iy.toFixed(1) + 'px';
        el.style.transform = 'translate3d(' + ((L[2] || 0) * ce).toFixed(2) + 'px,' + (L[1] * ce).toFixed(2) + 'px,0) scale(' + ((1 + L[0] * ce) * (s.boltZ || 1)).toFixed(4) + ')';
      });
      if(s.layers[2]) s.layers[2].style.opacity = (1 - seg(sp, 0.6, 0.8) * 0.85).toFixed(3);
    }
    var o = s.origin, x, y, sr;
    var wk = innerWidth.toFixed(0) + 'x' + innerHeight.toFixed(0);
    if(LITE && s.ix !== null && s.key === wk){ x = s.ix; y = s.iy; sr = { width: innerWidth, height: innerHeight }; }
    /* desktop: the drop is measured while the camera rests; reading it mid-zoom forced a full layout every frame */
    else if(!LITE && s.ix !== null && s.sr && s.wk === wk && sp > 0.002){ x = s.ix; y = s.iy; sr = s.sr; }
    else {
      if(!s.pt) s.pt = o.getPointAtLength(o.getTotalLength());
      var pt = s.pt, m = o.getScreenCTM(); sr = s.stick.getBoundingClientRect();
      if(!m) return;
      x = m.a * pt.x + m.c * pt.y + m.e - sr.left; y = m.b * pt.x + m.d * pt.y + m.f - sr.top;
      s.sr = { width: sr.width, height: sr.height }; s.wk = wk;
    }
    /* the drop is re-measured whenever the camera is at rest or the sheet changes size; a reading outside the sheet is ignored */
    var key = sr.width.toFixed(0) + 'x' + sr.height.toFixed(0), ok = x > 0 && y > 0 && x < sr.width && y < sr.height;
    if(ok && (s.ix === null || s.key !== key || sp <= 0.002)){ s.ix = x; s.iy = y; s.key = key; }
    if(s.ix === null) return;
    if(s.map){ var pr = s.map.paint(sp, g, s.ix, s.iy); if(s.hud) s.hud.querySelector('.h2').textContent = ('0' + pr).slice(-2); }
    var R = Math.hypot(Math.max(x, sr.width - x), Math.max(y, sr.height - y));
    /* no growing circle: the colour arrives through flashes, each strobe leaves more of it behind */
    /* the circle is back, but it bursts: fast out of the impact, a shockwave ring runs ahead, the frame jolts */
    var e = 1 - Math.pow(1 - g, 4);
    s.fill.style.opacity = '1';
    s.fill.style.clipPath = 'circle(' + (R * e).toFixed(1) + 'px at ' + x.toFixed(1) + 'px ' + y.toFixed(1) + 'px)';
    if(!s.mis){ s.mis = document.createElement('div'); s.mis.className = 'strike-mis'; s.fill.parentNode.insertBefore(s.mis, s.fill); }
    var off = (1 - e) * Math.min(26, R * 0.03), rm = g > 0 && g < 1 ? R * e * 1.015 : 0;
    s.mis.style.clipPath = 'circle(' + rm.toFixed(1) + 'px at ' + (x + off * 1.4).toFixed(1) + 'px ' + (y - off).toFixed(1) + 'px)';
    if(s.map) s.map.clip(s.fill.style.clipPath);
    s.el.querySelectorAll('.strike-dots').forEach(function(dl){ var rr = g > 0 && g < 1 ? R * e + dl._ahead : 0; dl.style.clipPath = 'circle(' + rr.toFixed(1) + 'px at ' + x.toFixed(1) + 'px ' + y.toFixed(1) + 'px)'; });
    if(s.ring){
      var rr = R * Math.min(1.3, e * 1.22 + 0.03);
      s.ring.style.width = s.ring.style.height = (rr * 2).toFixed(1) + 'px';
      s.ring.style.left = x.toFixed(1) + 'px'; s.ring.style.top = y.toFixed(1) + 'px';
      s.ring.style.opacity = (g > 0 && g < 1) ? (1 - e * 0.85).toFixed(3) : '0';
    }
    if(g > 0 && !s.shook){ s.shook = true; s.stick.classList.remove('shake'); void s.stick.offsetWidth; s.stick.classList.add('shake'); s.imp = performance.now(); if(LITE && navigator.vibrate){ try{ navigator.vibrate([18, 30, 12]); }catch(err){} } }
    if(LITE && s.stick){
      var tn = performance.now(), dv = Math.abs(sp - (s.tp === undefined ? sp : s.tp)); s.tp = sp;
      var gr = !s.out && sp > .04 && sp < .72 ? 1 : 0, im = s.imp ? Math.max(0, 1 - (tn - s.imp) / 420) : 0;
      var am = Math.min(3.4, dv * 520) * gr + 9 * im * im;
      s.stick.style.transform = am > .08 ? 'translate3d(' + (Math.sin(tn * .091) * am).toFixed(2) + 'px,' + (Math.cos(tn * .127) * am * .8).toFixed(2) + 'px,0)' : '';
      if(im > 0) s.more = true;
    }
    if(g <= 0) s.shook = false;
    s.label.classList.toggle('on-red', g > 0.55);
    if(s.stamp){
      s.stamp.style.left = x.toFixed(1) + 'px'; s.stamp.style.top = y.toFixed(1) + 'px';
      var set = g >= 0.985;
      if(set && !s.stamp.classList.contains('on')){ s.stamp.classList.add('on'); s.stick.classList.remove('press'); void s.stick.offsetWidth; s.stick.classList.add('press'); }
      if(!set && g < 0.9) s.stamp.classList.remove('on');
    }
    s.g = g;
  }

  var bar = document.querySelector('.bar'),
      bands = document.querySelectorAll('.red');
  /* band positions and the bar height are cached: no layout read while scrolling */
  var bandPos = [], barB = 0;
  function measureBands(){ var y = window.scrollY; barB = bar.getBoundingClientRect().bottom; bandPos = Array.prototype.map.call(bands, function(b){ var r = b.getBoundingClientRect(); return [r.top + y, r.bottom + y]; }); }
  measureBands(); addEventListener('resize', measureBands); addEventListener('load', measureBands);
  if('ResizeObserver' in window) new ResizeObserver(function(){ measureBands(); }).observe(document.body);
  function flip(){
    var line = barB - 1, over = false, y = SY;
    bandPos.forEach(function(b){
      if(b[0] - y <= line && b[1] - y >= line) over = true;
    });
    if(!reduce) strikes.forEach(function(s){
      var r = { top: s.top - SY, bottom: s.top + s.h - SY };
      if(r.top <= line && r.bottom >= line) over = s.out ? s.g < 0.5 : s.g > 0.5;
    });
    bar.classList.toggle('inv', over);
    document.body.classList.toggle('inv', over);
  }


  /* ---- crosshair cursor: grows on anything live, turns paper over red ---- */
  /* print-shop tools, one per case: a metal sort, halftone dots, an ink drop, crop marks, a colour bar, a squeegee, a rubber stamp, film perforation, a brayer, a loupe, a numbering wheel, a foil star, a pen nib */
  var CUR = {
    'case-rangs-emart-ecommerce-seo': '<path d="M7 11 H25 L23.5 27 H8.5 Z M12 11 V8.5 A4 4 0 0 1 20 8.5 V11"/><path d="M12 21.5 L16 17.5 L20 21.5"/>',
    'case-truck-lagbe-seo-aeo': '<path d="M3 8 H19 V23 H3 Z M19 13 H25 L29 18 V23 H19"/><circle cx="9" cy="24" r="2.8" fill="currentColor"/><circle cx="23.5" cy="24" r="2.8" fill="currentColor"/>',
    'case-mybl-app-store-optimization': '<path d="M9 3.5 H23 V28.5 H9 Z M14 25 H18"/><path d="M12.5 16 L16 12 L19.5 16 M16 12 V20.5"/>',
    'case-cement-brand-seo': '<path d="M4 7 H28 V25 H4 Z M4 13 H28 M4 19 H28 M16 7 V13 M10 13 V19 M22 13 V19 M16 19 V25"/>',
    'case-hospital-seo': '<path d="M12 4 H20 V12 H28 V20 H20 V28 H12 V20 H4 V12 H12 Z"/>',
    'case-insurance-hack-recovery': '<path d="M16 3.5 L27 7.5 V15 C27 22 22 26.5 16 28.5 C10 26.5 5 22 5 15 V7.5 Z"/><path d="M11 15.5 L15 19.5 L21.5 12"/>',
    'case-green-delta-insurance-seo': '<path d="M7 4 H20 L25 9 V28 H7 Z M20 4 V9 H25"/><path d="M11 14 H21 M11 18.5 H21 M11 23 H17"/>',
    'case-jcx-developments-seo': '<path d="M5 28 V11 H15 V28 M15 28 V4 H27 V28 M3 28 H29"/><path d="M19 9 H23 M19 14 H23 M19 19 H23 M8.5 16 H11.5 M8.5 21 H11.5"/>',
    'case-ritz-restaurant-local-seo': '<path d="M9 4 V12 M6 4 V10 A3 3 0 0 0 12 10 V4 M9 13 V28 M22 28 V4 C18.5 6 17.5 11 18 17 H22"/>',
    'case-seraphic-associate-b2b-seo': '<circle cx="16" cy="16" r="8"/><circle cx="16" cy="16" r="2.6" fill="currentColor"/><path d="M16 8 V3.5 M16 28.5 V24 M8 16 H3.5 M28.5 16 H24 M10.3 10.3 L7.2 7.2 M24.8 24.8 L21.7 21.7 M10.3 21.7 L7.2 24.8 M24.8 7.2 L21.7 10.3"/>',
    'case-real-estate-seo-recovery': '<path d="M4 27 V21 H11 V15.5 H18 V10 H25 V4.5 M4 27 H28"/><path d="M21.5 7.5 L25 4 L28.5 7.5"/>',
    'case-interior-design-seo': '<path d="M9 16 V9 A3 3 0 0 1 12 6 H20 A3 3 0 0 1 23 9 V16 M5 14 V23 H27 V14 A2.2 2.2 0 0 0 23 14 V18 H9 V14 A2.2 2.2 0 0 0 5 14 Z M8 23 V27 M24 23 V27"/>',
    'case-luxury-real-estate-seo': '<path d="M9 5 H23 L28.5 12 L16 27.5 L3.5 12 Z M3.5 12 H28.5 M12 12 L16 27.5 L20 12 L16 5 Z"/>',
    'case-lazeez-bazar-online-store': '<path d="M9 4 H23 V9 H9 Z M10 9 C7 11 7 13 7 15 V28 H25 V15 C25 13 25 11 22 9"/><path d="M7 16 H25 M7 23.5 H25"/>',
    'case-cci-foundation-website': '<path d="M16 27 C6 20 4 15.5 4 11.8 A6 6 0 0 1 16 9.5 A6 6 0 0 1 28 11.8 C28 15.5 26 20 16 27 Z"/>'
  };
  var cur = document.getElementById('cur'), go = document.getElementById('go');
  if(cur && window.matchMedia('(hover: hover) and (pointer: fine)').matches){
    document.documentElement.classList.add('has-cur');
    document.addEventListener('pointermove', function(e){
      cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px';
      cur.classList.add('on');
      var t = e.target.closest ? e.target : document.body;
      var light = !!t.closest('.red');
      var st = t.closest('.strike');
      if(st) strikes.forEach(function(s){ if(s.el === st) light = s.out ? s.g < 0.5 : s.g > 0.5; });
      if(t.closest('.bar')) light = bar.classList.contains('inv');
      if(t.closest('.case-bar')) light = true;
      /* inside a case the cursor becomes a tool of the print shop, in that case's ink */
      var cs = t.closest('.case'), cid = cs ? cs.id : '';
      if(cid !== cur.dataset.k){ cur.dataset.k = cid; var sym = CUR[cid];
        cur.querySelector('svg').innerHTML = sym ? sym : '<use href="#m-loc"/>';
        cur.dataset.ink = cs ? getComputedStyle(cs).getPropertyValue('--ink').trim() : ''; }
      cur.style.color = light ? '' : (cur.dataset.ink || '');
      cur.classList.toggle('light', light);
      cur.classList.toggle('big', !!t.closest('a, .aw-l, .key, .stamp span, .xl'));
      var ga = t.closest('a[target="_blank"]');
      if(ga && !ga.classList.contains('job')){
        var h = ''; try{ h = new URL(ga.href).hostname.replace(/^www\./,'').toUpperCase(); }catch(err){}
        go.textContent = ('OPEN ') + h + ' ↗';
        go.style.left = e.clientX + 'px'; go.style.top = e.clientY + 'px';
        go.classList.add('on');
      } else go.classList.remove('on');
    });
    document.documentElement.addEventListener('mouseleave', function(){ cur.classList.remove('on'); go.classList.remove('on'); });
  }

  var lenis = opts.lenis;

  /* ---- case sheets, motion: weighted scroll of their own, three depths of drift, pictures printed in as they arrive ---- */
  (function(){
    var ease = function(t){ return Math.min(1, 1.001 - Math.pow(2, -10 * t)); };
    var store = new Map(), active = null;
    function depth(f){
      if(f.classList.contains('wide')) return -18;
      var row = f.parentElement; if(row && row.classList.contains('case-row')){ var k = Array.prototype.indexOf.call(row.children, f); return k % 2 ? -34 : -8; }
      return -18;
    }
    function setup(el){
      var st = { el: el, lenis: null, figs: [], io: null, vio: null };
      if(!reduce){ try{ st.lenis = new Lenis({ wrapper: el, content: el.querySelector('.case-in') || el, lerp: 0.085, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.3 }); }catch(e){ st.lenis = null; } }
      el.querySelectorAll('.case-fig').forEach(function(f){ st.figs.push({ f: f, k: depth(f), cur: 0 }); });
      var h = el.querySelector('.case-h');
      if(h && !h.dataset.split){ h.dataset.split = '1'; h.innerHTML = h.innerHTML.split(/<br\s*\/?>/i).map(function(l, i){ return '<span class="ln"><span style="transition-delay:' + (0.12 + i * 0.09).toFixed(2) + 's">' + l + '</span></span>'; }).join(''); }
      if('IntersectionObserver' in window){
        st.io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); st.io.unobserve(e.target); } }); }, { root: el, threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

        st.area = new Map();
        st.pick = function(){
          var best = null, max = 0;
          st.area.forEach(function(a, v){ if(a > max){ max = a; best = v; } });
          if(window.__cPref){ if(st.area.has(window.__cPref)) best = window.__cPref; else window.__cPref = null; }
          el.querySelectorAll('.case-fig video').forEach(function(v){ if(v !== best && !v.paused) v.pause(); });
          if(!best || reduce) return;
          var snd = !!(window.__cSnd && best.closest('.case-fig').querySelector('.snd'));
          best.muted = !snd;
          if(best.paused){ var p = best.play(); if(p && p.catch) p.catch(function(){ best.muted = true; var q = best.play(); if(q && q.catch) q.catch(function(){}); }); }
          if(window.__cSndPaint) window.__cSndPaint();
        };
        st.vio = new IntersectionObserver(function(es){ es.forEach(function(e){ var r = e.intersectionRect; if(e.isIntersecting && e.intersectionRatio >= 0.2) st.area.set(e.target, r.width * r.height); else st.area.delete(e.target); }); st.pick(); }, { root: el, threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] });
      }
      return st;
    }
    var tkT = 0;
    function tick(t){
      var dtc = tkT ? Math.min(64, Math.max(4, t - tkT)) : 16.67, kc = 1 - Math.pow(1 - 0.1, dtc / 16.67); tkT = t;
      if(active){
        var st = active;
        if(st.lenis) st.lenis.raf(t);
        var vh = window.innerHeight;
        for(var i = 0; i < st.figs.length; i++){
          var o = st.figs[i], r = o.f.getBoundingClientRect();
          if(r.bottom < -200 || r.top > vh + 200) continue;
          var tgt = reduce ? 0 : ((r.top + r.height / 2 - vh / 2) / vh) * o.k;
          o.cur += (tgt - o.cur) * kc;
          if(Math.abs(tgt - o.cur) > 0.05 || !o.set){ o.f.style.transform = 'translate3d(0,' + o.cur.toFixed(2) + 'px,0)'; o.set = 1; }
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    window.__caseOpen = function(el){
      var st = store.get(el); if(!st){ st = setup(el); store.set(el, st); }
      active = st;
      var ink = el.style.getPropertyValue('--ink'); if(ink){ document.documentElement.style.setProperty('--ink', ink); }
      if(st.lenis){ st.lenis.scrollTo(0, { immediate: true }); st.lenis.start(); }
      el.classList.remove('in'); void el.offsetWidth; setTimeout(function(){ el.classList.add('in'); }, 60);
      el.querySelectorAll('.case-fig').forEach(function(f){ if(reduce || !st.io) f.classList.add('in'); else st.io.observe(f); });
      el.querySelectorAll('.case-fig video').forEach(function(v){ v.muted = true; if(reduce){ v.controls = true; return; } if(st.vio) st.vio.observe(v); else { var p = v.play(); if(p && p.catch) p.catch(function(){}); } });
    };
    window.__caseClose = function(el){
      if(!document.querySelector('section.case.open')) document.documentElement.style.removeProperty('--ink');
      var st = store.get(el); if(!st) return;
      if(st.lenis) st.lenis.stop();
      if(st.vio) el.querySelectorAll('.case-fig video').forEach(function(v){ st.vio.unobserve(v); v.pause(); }); if(st.area) st.area.clear();
      if(active === st) active = null;
    };
  })();

  /* ---- case sheets: leaf left / right — arrows, keys, horizontal swipe; a hairline shows how far you've read ---- */
  (function(){
    var cases = Array.prototype.slice.call(document.querySelectorAll('section.case'));
    if(cases.length < 2) return;
    var ids = cases.map(function(c){ return c.id.replace(/^case-/, ''); });
    var title = function(c){ var h = c.querySelector('.case-h'); if(!h) return ''; var ls = h.querySelectorAll('.ln'); var t = ls.length ? Array.prototype.map.call(ls, function(x){ return x.textContent; }).join(' ') : h.innerHTML.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ''); var d = document.createElement('textarea'); d.innerHTML = t; return d.value.replace(/\s+/g, ' ').trim(); };
    var coarse = window.matchMedia('(hover: none) and (pointer: coarse)').matches, hintBox = null, hintT = 0, lastGo = 0;
    /* a closed sheet gives its pictures and video back: leafing fast through 12 sheets on a phone otherwise fills the tab's memory */
    function load(c){
      c.dataset.ld = '1';
      c.querySelectorAll('img[data-s]').forEach(function(im){ if(im.dataset.ss) im.srcset = im.dataset.ss; im.src = im.dataset.s; im.removeAttribute('data-s'); im.removeAttribute('data-ss'); });
      c.querySelectorAll('video[data-s]').forEach(function(v){ v.src = v.dataset.s; v.removeAttribute('data-s'); });
    }
    function unload(c){
      delete c.dataset.ld;
      setTimeout(function(){
        if(c.classList.contains('open')) return;
        c.querySelectorAll('img[src]').forEach(function(im){ im.dataset.s = im.getAttribute('src'); var ss = im.getAttribute('srcset'); if(ss){ im.dataset.ss = ss; im.removeAttribute('srcset'); } im.removeAttribute('src'); });
        c.querySelectorAll('video[src]').forEach(function(v){ try{ v.pause(); }catch(err){} v.dataset.s = v.getAttribute('src'); v.removeAttribute('src'); try{ v.load(); }catch(err){} });
      }, 900);
    }
    function hint(c){
      /* teach the gestures: a phone learns swipe left and right (next project) and down (close); a laptop learns the arrow keys and Esc. Three openings, then it stays quiet. */
      var key = coarse ? 'ss-swipe2' : 'ss-keys', n = 0; try{ n = +localStorage.getItem(key) || 0; }catch(err){}
      if(n >= 3) return; try{ localStorage.setItem(key, n + 1); }catch(err){}
      if(!hintBox){ hintBox = document.createElement('div'); hintBox.className = 'sw-hint mk'; hintBox.setAttribute('aria-hidden', 'true'); document.body.appendChild(hintBox); }
      hintBox.innerHTML = coarse
        ? '<div><span>←</span><i></i><span>' + ('SWIPE FOR THE NEXT PROJECT') + '</span><span>→</span></div><div class="sw-dn"><span>↓</span><span>' + ('PULL DOWN TO CLOSE') + '</span></div>'
        : '<div><kbd>←</kbd><kbd>→</kbd><span>' + ('NEXT AND PREVIOUS PROJECT') + '</span></div><div class="sw-dn"><kbd>ESC</kbd><span>' + ('CLOSE') + '</span></div>';
      setTimeout(function(){ hintBox.classList.add('in'); if(coarse){ c.classList.remove('nudge'); void c.offsetWidth; c.classList.add('nudge'); } }, 700);
      clearTimeout(hintT); hintT = setTimeout(function(){ hintBox.classList.remove('in'); c.classList.remove('nudge'); }, coarse ? 5200 : 6200);
      if(coarse) c.addEventListener('touchstart', function(){ hintBox.classList.remove('in'); }, { once: true, passive: true });
      else document.addEventListener('keydown', function(e){ if(/^Arrow(Left|Right)$|^Escape$/.test(e.key)) hintBox.classList.remove('in'); }, { once: true });
    }
    /* sheets sit side by side like pages: the next one slides in as the current one slides out */
    var EASE = 'transform .5s cubic-bezier(.22,.9,.24,1)';
    function nb(cur, dir){ var i = ids.indexOf(cur.id.replace(/^case-/, '')); return document.getElementById('case-' + ids[(i + dir + ids.length) % ids.length]); }
    function place(nx, dir, off){ nx.hidden = false; nx.style.transition = 'none'; nx.style.transform = 'translate3d(calc(' + (dir * 100) + '% + ' + (off || 0) + 'px),0,0)'; }
    function commit(cur, nx, dir){
      lastGo = Date.now();
      void nx.offsetWidth;
      cur.style.transition = EASE; cur.style.transform = 'translate3d(' + (-dir * 100) + '%,0,0)';
      nx.classList.remove('settle-r', 'settle-l'); void nx.offsetWidth; nx.classList.add(dir > 0 ? 'settle-r' : 'settle-l'); setTimeout(function(){ nx.classList.remove('settle-r', 'settle-l'); }, 900);
      nx.style.transition = EASE; nx.style.transform = 'translate3d(0,0,0)';
      window.__swap = true;
      window.__openCase(nx.id.replace(/^case-/, ''));
      setTimeout(function(){ [cur, nx].forEach(function(x){ x.style.transition = ''; x.style.transform = ''; }); window.__swap = false; }, 540);
    }
    function go(cur, dir){
      if(Date.now() - lastGo < 560) return;
      var nx = nb(cur, dir); place(nx, dir, 0); commit(cur, nx, dir);
    }
    cases.forEach(function(c, i){
      var bar = c.querySelector('.case-bar'), r = bar && bar.querySelector('.case-r'); if(!r) return;
      var p = cases[(i - 1 + cases.length) % cases.length], n = cases[(i + 1) % cases.length];
      var box = document.createElement('span'); box.className = 'case-pn';
      box.innerHTML = '<button type="button" data-d="-1" aria-label="Previous sheet: ' + title(p) + '" title="' + title(p) + '">←</button><button type="button" data-d="1" aria-label="Next sheet: ' + title(n) + '" title="' + title(n) + '">→</button>';
      r.insertBefore(box, r.firstChild);
      var pr = document.createElement('i'); pr.className = 'case-prog'; bar.appendChild(pr);
      var el = document.createElement('button'); el.type = 'button'; el.className = 'case-edge l mk'; el.dataset.d = '-1'; el.textContent = '← ' + title(p); c.appendChild(el);
      var er = document.createElement('button'); er.type = 'button'; er.className = 'case-edge r mk'; er.dataset.d = '1'; er.textContent = title(n) + ' →'; c.appendChild(er);
      c.addEventListener('click', function(e){ var b = e.target.closest('[data-d]'); if(b && c.contains(b) && (b.closest('.case-pn') || b.classList.contains('case-edge'))){ e.preventDefault(); go(c, +b.dataset.d); } });
      c.addEventListener('scroll', function(){ var m = c.scrollHeight - c.clientHeight; pr.style.transform = 'scaleX(' + (m > 0 ? Math.min(1, c.scrollTop / m) : 0).toFixed(4) + ')'; }, { passive: true });
      var acc = 0, lock = 0;
      c.addEventListener('wheel', function(e){
        if(Math.abs(e.deltaX) < Math.abs(e.deltaY) * 1.5 || e.target.closest('.case-live')) { acc = 0; return; }
        acc += e.deltaX; if(Date.now() < lock) return;
        if(Math.abs(acc) > 140){ lock = Date.now() + 900; go(c, acc > 0 ? 1 : -1); acc = 0; }
      }, { passive: true });
      /* the whole sheet follows the finger 1:1 and the neighbouring sheet comes in from the edge with it */
      var sx = 0, sy = 0, st = 0, drag = false, lock = false, peek = null, pd = 0, lx = 0;
      function unpeek(){ if(!peek) return; var pk = peek; peek = null; pk.style.transition = EASE; pk.style.transform = 'translate3d(' + (pd * 100) + '%,0,0)'; setTimeout(function(){ if(!pk.classList.contains('open')){ pk.hidden = true; pk.style.transition = ''; pk.style.transform = ''; } }, 520); }
      c.addEventListener('touchstart', function(e){ var t = e.touches[0]; sx = lx = t.clientX; sy = t.clientY; st = Date.now(); drag = lock = false; c.classList.remove('nudge'); }, { passive: true });
      c.addEventListener('touchmove', function(e){
        if(lock || !c.classList.contains('open') || Date.now() - lastGo < 560 || e.target.closest('.case-live, .tg-cmp, .tg-live, .tg-can1, .case-ba')) return;
        var t = e.touches[0], dx = t.clientX - sx, dy = t.clientY - sy; lx = t.clientX;
        if(!drag){ if(Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)){ lock = true; return; } if(Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.3) drag = true; else return; }
        var d = dx < 0 ? 1 : -1;
        if(peek && pd !== d){ peek.hidden = true; peek.style.transform = ''; peek = null; }
        if(!peek){ peek = nb(c, d); pd = d; }
        place(peek, d, dx); c.style.transition = 'none'; c.style.transform = 'translate3d(' + dx + 'px,0,0)';
      }, { passive: true });
      c.addEventListener('touchend', function(){
        if(!drag) return; drag = false;
        var dx = lx - sx, v = dx / Math.max(1, Date.now() - st);
        if(peek && (Math.abs(dx) > innerWidth * .22 || (Math.abs(dx) > 40 && Math.abs(v) > .35))){ var nx = peek; peek = null; commit(c, nx, pd); }
        else { c.style.transition = EASE; c.style.transform = 'translate3d(0,0,0)'; setTimeout(function(){ c.style.transition = ''; c.style.transform = ''; }, 520); unpeek(); }
      }, { passive: true });
      /* pull the sheet down from its top edge and it follows the finger; let go past a third of the way (or flick) and it closes */
      (function(){
        var py0 = 0, px0 = 0, pt0 = 0, top = false, mode = 0, py = 0, bound = false;
        function ease(y){ return y <= 160 ? y : 160 + (y - 160) * .55; }
        function move(e){
          var t = e.touches[0], dy = t.clientY - py0, dx = t.clientX - px0;
          if(!mode){
            if(Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * .8){ mode = -1; return; }
            if(dy > 12 && dy > Math.abs(dx) * 1.3 && c.scrollTop <= 0) mode = 1; else if(dy < -10 || c.scrollTop > 0){ mode = -1; return; } else return;
          }
          if(mode !== 1) return;
          if(e.cancelable) e.preventDefault();
          py = Math.max(0, dy - 12);
          c.style.transition = 'none'; c.style.transform = 'translate3d(0,' + ease(py).toFixed(1) + 'px,0)';
          var m = document.querySelector('main'); if(m){ m.style.transition = 'none'; m.style.transform = 'scale(' + (.97 + Math.min(1, py / 400) * .03).toFixed(4) + ')'; }
        }
        function unbind(){ if(!bound) return; bound = false; c.removeEventListener('touchmove', move); }
        c.addEventListener('touchstart', function(e){
          mode = 0; py = 0; top = c.scrollTop <= 0; unbind();
          if(!top || !c.classList.contains('open') || e.touches.length !== 1 || e.target.closest('.case-live, .tg-cmp, .tg-live, .tg-can1, .case-ba, .case-bar')) { mode = -1; return; }
          py0 = e.touches[0].clientY; px0 = e.touches[0].clientX; pt0 = Date.now();
          c.addEventListener('touchmove', move, { passive: false }); bound = true;
        }, { passive: true });
        function end(){
          unbind();
          if(mode !== 1){ return; } mode = 0;
          var v = py / Math.max(1, Date.now() - pt0), m = document.querySelector('main');
          if(m){ m.style.transition = ''; m.style.transform = ''; }
          if(py > Math.min(180, innerHeight * .26) || (py > 50 && v > .45)){
            c.style.transition = ''; void c.offsetWidth; c.style.transform = ''; var x = c.querySelector('.case-x'); if(x) x.click();
            setTimeout(function(){ c.style.transition = ''; c.style.transform = ''; }, 900);
          } else {
            c.style.transition = 'transform .5s cubic-bezier(.22,.9,.24,1)'; c.style.transform = 'translate3d(0,0,0)';
            setTimeout(function(){ c.style.transition = ''; c.style.transform = ''; }, 520);
          }
        }
        c.addEventListener('touchend', end, { passive: true }); c.addEventListener('touchcancel', end, { passive: true });
      })();

      new MutationObserver(function(){
        if(!c.classList.contains('open')){ if(c.dataset.ld) unload(c); return; }
        load(c);
        c.querySelectorAll('video[data-poster]').forEach(function(v){ v.poster = v.dataset.poster; v.removeAttribute('data-poster'); });
        hint(c);
      }).observe(c, { attributes: true, attributeFilter: ['class'] });
    });
    document.addEventListener('keydown', function(e){
      if(e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      var c = document.querySelector('section.case.open'); if(!c || document.querySelector('.case-live.max')) return;
      if(/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || '')) return;
      e.preventDefault(); go(c, e.key === 'ArrowRight' ? 1 : -1);
    });
  })();

  (function(){
    var tgt = document.getElementById('tgt'), hud = document.getElementById('hud'), rpt = document.getElementById('rpt'),
        rangeBtn = document.getElementById('rangeBtn');
    if(!tgt || reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches){ if(rangeBtn) rangeBtn.hidden = true; return; }
    var MAG = 30, ROUND = 15000;
    var $ = function(id){ return document.getElementById(id); };
    var hM = $('hudM'), hS = $('hudS'), hT = $('hudT'), rS = $('rS'), rA = $('rA'), rB = $('rB'), rP = $('rP'), rTip = $('rTip'),
        rF = $('rF'), rN = $('rN'), rL = $('rL'), rLn = $('rLn'), rangeRec = $('rangeRec'), curEl = $('cur');
    var live = false, ammo = 0, score = 0, shots = 0, hits = 0, bulls = 0, t0 = 0, bx = 0, by = 0, tx = -999, ty = -999,
        raf = 0, endT = 0, nextT = 0, mx = 0, my = 0, firing = 0, burst = 0, bmax = 0, secL = -1, hitLog = [];
    var amm = $('amm'), ammN = $('ammN'), ammS = $('ammS'), tgtS = $('tgtS'), tgtClk = $('tgtClk'), rNx = $('rNx');
    var best = 0, db = null, me = null, myBoardBest = 0, board = [];
    try{ best = parseInt(localStorage.getItem('ss-sheet-best') || '0', 10) || 0; }catch(err){}
    /* two ignored targets pause the range for a day, not forever */
    var skips = 0, free = false;
    try{
      skips = parseInt(localStorage.getItem('ss-sheet-skips') || '0', 10) || 0;
      var skT = parseInt(localStorage.getItem('ss-sheet-skipT') || '0', 10) || 0;
      /* someone who ignored the target can come back for it: after an hour away it is offered again */
      if(skips >= 2 && Date.now() - skT > 3600000){ skips = 0; localStorage.setItem('ss-sheet-skips', '0'); }
    }catch(err){}
    function pad(n, k){ n = String(n); while(n.length < k) n = '0' + n; return n; }

    var myRank = 0;
    function keepRank(){ try{ if(myRank){ localStorage.setItem('ss-qc-rank', String(myRank)); localStorage.setItem('ss-qc-best', String(myBoardBest)); } else { localStorage.removeItem('ss-qc-rank'); } }catch(err){} }
    var rounds = 0;
    function take(d){
      if(!d || !d.top) return; db = true;
      board = d.top.map(function(r){ return { name: r.tag, score: r.score, acc: r.acc, me: r.me }; });
      myBoardBest = d.mine ? d.mine.score : 0; myRank = d.mine && d.mine.rank <= 20 ? d.mine.rank : 0; keepRank();
      if(d.round) rounds = d.round;
      if(tk && d.round && !tk.serial) tk.serial = d.round;
      renderBoard(); if(tk && !rpt.hidden) paintTk();
    }
    function roundNo(){ var n = 1; try{ n = (parseInt(localStorage.getItem('ss-rounds') || '0', 10) || 0) + 1; localStorage.setItem('ss-rounds', String(n)); }catch(err){} return n; }
    function renderBoard(){
      rL.textContent = '';
      board.forEach(function(r, i){
        var li = document.createElement('li'); if(r.me) li.className = 'me';
        var a = document.createElement('span'); a.textContent = pad(i + 1, 2);
        var b = document.createElement('span'); b.textContent = String(r.name || '???').slice(0, 14);
        var c = document.createElement('span'); c.className = 'a'; c.textContent = (r.acc || 0) + '%';
        var e = document.createElement('span'); e.textContent = pad(r.score || 0, 3);
        var g = document.createElement('span'); g.className = 'a g'; g.textContent = i === 0 ? 'LEAD' : '-' + Math.max(0, (board[0].score || 0) - (r.score || 0));
        li.appendChild(a); li.appendChild(b); li.appendChild(c); li.appendChild(e); li.appendChild(g); rL.appendChild(li);
      });
      var lh = rL.parentNode.querySelector('.rpt-lh'); if(lh){ lh.hidden = !db; var rn = rounds || (tk && tk.serial) || 0; lh.textContent = 'QC LOG · TOP 20' + (rn ? ' · ' + rn + ' ROUNDS PLAYED' : ''); }
      if(!db) rLn.textContent = 'YOUR BEST IS KEPT IN THIS BROWSER';
      else if(!board.length) rLn.textContent = 'LOG IS EMPTY · TAKE THE FIRST LINE';

      if(db && myRank){ var rb = document.createElement('button'); rb.type = 'button'; rb.className = 'rpt-rn'; rb.id = 'rRn'; rb.textContent = ' · RENAME'; rLn.appendChild(rb); var rm = document.createElement('button'); rm.type = 'button'; rm.className = 'rpt-rn'; rm.id = 'rRm'; rm.textContent = ' · REMOVE'; rLn.appendChild(rm); }
      nextRival();
      var top = board[0];
      rangeRec.textContent = top ? 'RECORD ' + pad(top.score, 3) + ' · ' + top.name : (best ? 'YOUR BEST ' + pad(best, 3) : '');
      var li0 = rL.querySelector('li.me'); if(li0 && !rpt.hidden) li0.scrollIntoView({ block: 'nearest' });
    }
    /* the next reachable line: how many points to pass the one above you */
    var lastRound = 0;
    function nextRival(){
      if(!rNx) return;
      var ref = myRank ? myBoardBest : lastRound;
      if(!db || !board.length || !ref){ rNx.hidden = true; return; }
      var txt = '', pts = 0;
      if(myRank === 1){
        var b2 = board[1]; if(!b2){ rNx.hidden = true; return; }
        pts = myBoardBest - b2.score;
        txt = ('YOUR LEAD OVER #2 · ') + b2.name + ' ' + pad(b2.score, 3);
      } else {
        var i = myRank ? myRank - 2 : -1;
        if(!myRank){ for(i = board.length - 1; i >= 0; i--) if(board[i].score > ref) break; if(i < 0){ var b1 = board[0]; rNx.innerHTML = ''; var s1 = document.createElement('span'); s1.textContent = ('OVER #1 · ') + b1.name + ' ' + pad(b1.score, 3); var s2 = document.createElement('b'); s2.textContent = ref === b1.score ? ('TIE') : '+' + (ref - b1.score) + (' PTS'); rNx.appendChild(s1); rNx.appendChild(s2); rNx.hidden = false; return; } }
        var r = board[i]; if(!r){ rNx.hidden = true; return; }
        pts = r.score - ref + 1;
        txt = (myRank || board.length < 20 || ref > board[19].score ? ('TO #' + (i + 1) + ' · ') : ('TO THE LOG · ')) + r.name + ' ' + pad(r.score, 3);
        if(!myRank && board.length >= 20 && ref <= board[19].score){ r = board[19]; pts = r.score - ref + 1; txt = ('TO THE LOG · #20 ') + r.name + ' ' + pad(r.score, 3); }
      }
      rNx.innerHTML = '';
      var a = document.createElement('span'); a.textContent = txt;
      var b = document.createElement('b'); b.textContent = (myRank === 1 ? '+' : '') + pts + (' PTS');
      rNx.appendChild(a); rNx.appendChild(b); rNx.hidden = false;
    }
    renderBoard();

    /* ---- the target ---- */
    function move(now){
      if(!live) return;
      var t = Math.max(0, (now - t0) / 1000);
      tx = bx + Math.sin(t * 1.1) * 90 + Math.sin(t * 3.3) * 12;
      ty = by + Math.cos(t * 0.85) * 46 + Math.sin(t * 4.1) * 7;
      tgt.style.left = tx + 'px'; tgt.style.top = ty + 'px';
      tgtClk.setAttribute('stroke-dashoffset', (-Math.min(1, t * 1000 / ROUND) * 295.31).toFixed(2)); tgtClk.style.strokeDashoffset = '';
      var sl = Math.max(0, Math.ceil(ROUND / 1000 - t)); if(sl !== secL){ secL = sl; tgtS.textContent = String(sl); tgt.classList.toggle('late', sl <= 5); }
      raf = requestAnimationFrame(move);
    }
    function paintHud(){ hM.textContent = pad(ammo, 2); hS.textContent = pad(score, 3); ammN.textContent = pad(ammo, 2); ammS.textContent = pad(score, 3); amm.classList.toggle('low', ammo <= 5); }
    function ammAt(){ amm.style.transform = 'translate(' + (mx + 16) + 'px,' + (my + 14) + 'px)'; }
    var spawned = false;
    function spawn(){
      spawned = true; clearTimeout(nextT); rpt.hidden = true;
      var w = window.innerWidth, h = window.innerHeight;
      bx = 160 + Math.random() * (w - 320); by = 140 + Math.random() * (h * 0.42);
      ammo = MAG; score = shots = hits = bulls = bmax = 0; paintHud();
      secL = -1; hitLog = []; tgt.classList.remove('late');
      tgtClk.setAttribute('stroke-dashoffset', '0');
      t0 = performance.now(); live = true; move(t0);
      tgt.classList.add('on'); hud.classList.add('on'); ammAt(); amm.classList.add('on');
      hT.style.transition = 'none'; hT.style.width = '100%'; void hT.offsetWidth;
      hT.style.transition = 'width ' + ROUND + 'ms linear'; hT.style.width = '0%';
      endT = setTimeout(end, ROUND);
    }
    function end(){
      if(!live) return;
      live = false; stop(); cancelAnimationFrame(raf); clearTimeout(endT); tx = ty = -999;
      tgt.classList.remove('on'); hud.classList.remove('on'); amm.classList.remove('on');
      if(shots === 0){
        /* ignored target: no report; two ignores and it stops coming on its own */
        decline();
        return;
      }
      skips = 0; try{ localStorage.setItem('ss-sheet-skips', '0'); }catch(err){}
      if(window.__ach){ __ach('gun'); if(score >= 150) __ach('sharp'); }
      var prevBest = best, isNew = score > best;
      if(isNew){ best = score; try{ localStorage.setItem('ss-sheet-best', String(best)); }catch(err){} }
      lastRound = score; rS.textContent = pad(score, 3);
      rA.textContent = (shots ? Math.round(hits / shots * 100) : 0) + '%';
      rB.textContent = String(bulls);
      /* one tip per round, the one this round needed: the mechanics are learnable, so the report teaches them */

      var dsx = 0, dsy = 0, dn = 0, drift = '';
      hitLog.forEach(function(h){ if(h[2] > 0){ dsx += h[0]; dsy += h[1]; dn++; } });
      if(dn >= 6){ var dmx = dsx / dn, dmy = dsy / dn, sp = 0; hitLog.forEach(function(h){ if(h[2] > 0) sp += Math.hypot(h[0] - dmx, h[1] - dmy); }); sp = sp / dn + 1;
        if(Math.hypot(dmx, dmy) > sp * .45){ var hz = Math.abs(dmx) >= Math.abs(dmy);
          drift = hz ? (dmx > 0 ? (['RIGHT OF', 'LEFT']) : (['LEFT OF', 'RIGHT'])) : (dmy > 0 ? (['BELOW', 'UP']) : (['ABOVE', 'DOWN'])); } }
      rTip.textContent = bmax >= 4 ? ('TIP · TAP, DON\'T HOLD: A BURST KICKS THE SIGHT UP')
        : drift ? ('TIP · YOUR HITS LAND ' + drift[0] + ' CENTER: AIM A LITTLE ' + drift[1] + '. CHECK THE MAP ON THE TICKET')
        : shots < MAG ? ('TIP · USE ALL 30 ROUNDS: TWO A SECOND FILLS THE 15 SECONDS')
        : bulls < 3 ? ('TIP · AIM AT THE DOT, NOT THE RING: THE DOT IS +10')
        : ('TIP · CATCH IT AT THE TURN: IT SLOWS DOWN AT THE EDGES');
      rTip.classList.remove('ss-cue'); void rTip.offsetWidth; rTip.classList.add('ss-cue');
      rP.textContent = pad(best, 3) + (isNew && score ? ' ← NEW' : '');
      renaming = false; rF.querySelector('label').textContent = 'YOUR NAME';
      rF.hidden = !(db && me && score > 0 && score > myBoardBest && (board.length < 20 || score > (board[19].score || 0)));
      var no = roundNo();

      renderBoard();
      tk = { serial: no, score: score, shots: hitLog.slice(), hits: hits, bulls: bulls, acc: shots ? Math.round(hits / shots * 100) : 0, first: !prevBest, isNew: isNew && !!prevBest, perfect: shots === MAG && hits === MAG, date: stamp() };
      pinned = null; rPin.classList.remove('done'); rPm.hidden = true; pinLabel();
      rpt.hidden = false; paintTk();
      if(window.__ssX){ __ssX('qc:end'); __ssT('qc:pts', Math.max(1, score)); __ssT('qc:score:' + (score < 50 ? '0-49' : score < 100 ? '50-99' : score < 150 ? '100-149' : '150-plus')); }

      /* a record under a name the log already knows is saved by itself; only a new name is asked for */
    }
    function decline(){
      skips++; try{ localStorage.setItem('ss-sheet-skips', String(skips)); localStorage.setItem('ss-sheet-skipT', String(Date.now())); }catch(err){}
      clearTimeout(nextT);
      if(skips < 2) nextT = setTimeout(spawn, 45000 + Math.random() * 20000);
    }
    /* closing the report after a played round is not ignoring the game: the next target just comes later */
    function closeReport(){ rpt.hidden = true; clearTimeout(nextT); nextT = setTimeout(spawn, 45000 + Math.random() * 20000); }

    var renaming = false;

    /* the loupe: hover the ticket to read it up close, where every shot landed */
    (function(){
      var tkc = $('rTk'), box = $('rpt'); if(!tkc || !box) return;
      var lp = document.createElement('div'), lc = document.createElement('canvas'), D = 176, M = 2.6;
      lp.className = 'rpt-lp'; lc.width = lc.height = D * 2; lp.appendChild(lc); document.body.appendChild(lp);
      var cx = lc.getContext('2d'); tkc.style.cursor = 'zoom-in'; tkc.title = 'Hover to inspect';
      function look(e){
        if(e.pointerType === 'touch') return;
        var r = tkc.getBoundingClientRect(), k = tkc.width / r.width, src = D / M * k;
        var sx = (e.clientX - r.left) * k - src / 2, sy = (e.clientY - r.top) * k - src / 2;
        cx.fillStyle = '#EBEAE5'; cx.fillRect(0, 0, lc.width, lc.height);
        try{ cx.drawImage(tkc, sx, sy, src, src, 0, 0, lc.width, lc.height); }catch(err){}
        lp.style.transform = 'translate(' + Math.round(e.clientX - D / 2) + 'px,' + Math.round(e.clientY - D / 2) + 'px)'; lp.classList.add('on');
      }
      var hint = $('rHint'); try{ if(localStorage.getItem('ss-loupe') === '1' && hint) hint.classList.add('off'); }catch(err){}
      function hintDone(){ if(!hint || hint.classList.contains('off')) return; hint.classList.add('off'); try{ localStorage.setItem('ss-loupe', '1'); }catch(err){} }
      tkc.addEventListener('pointermove', look); tkc.addEventListener('pointerenter', function(e){ if(e.pointerType !== 'touch') hintDone(); look(e); });
      tkc.addEventListener('pointerleave', function(){ lp.classList.remove('on'); });
      document.addEventListener('keydown', function(e){ if(e.key === 'Escape') lp.classList.remove('on'); });
    })();
    /* the live shimmer on a black plate: the hologram and a faint sheen follow the pointer (or the tilt of a phone); the saved PNG keeps one frame */
    (function(){
      var w = $('rTkW'), c = $('rTk'); if(!w || !c) return;
      var red = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)'), tx = .5, ty = .22, cx = .5, cy = .22, hov = false, run = false, ori = false;
      function place(){ var h = c.clientHeight; if(h) w.style.setProperty('--s', (h / 990).toFixed(4)); }
      function paint(){ w.style.setProperty('--a', ((cx * 300 + cy * 90) % 360).toFixed(1) + 'deg'); w.style.setProperty('--mx', (cx * 100).toFixed(1) + '%'); w.style.setProperty('--my', (cy * 100).toFixed(1) + '%'); }
      function frame(now){
        if(!run) return;
        if(rpt.hidden || !c.classList.contains('blk') || document.hidden){ run = false; return; }
        if(!hov && !ori){ var t = now / 2600; tx = .5 + .42 * Math.sin(t); ty = .22 + .18 * Math.sin(t * .7 + 1); }
        cx += (tx - cx) * .12; cy += (ty - cy) * .12; paint(); requestAnimationFrame(frame);
      }
      function kick(){ if(!run){ run = true; requestAnimationFrame(frame); } }
      window.__rtHolo = function(on){ place(); w.classList.toggle('blk', !!on); if(on && !(red && red.matches)) kick(); else { run = false; cx = .5; cy = .22; paint(); } };
      w.addEventListener('pointermove', function(e){ if((red && red.matches) || !c.classList.contains('blk') || e.pointerType === 'touch') return; var r = w.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width; ty = (e.clientY - r.top) / r.height; hov = true; kick(); });
      w.addEventListener('pointerleave', function(){ hov = false; });
      function onori(e){ if(e.gamma == null) return; ori = true; tx = .5 + Math.max(-30, Math.min(30, e.gamma)) / 60; ty = .5 + Math.max(-30, Math.min(30, (e.beta || 0) - 45)) / 60; }
      w.addEventListener('pointerdown', function(e){ if(e.pointerType !== 'touch' || w.__o) return; w.__o = 1;
        try{ var D = window.DeviceOrientationEvent; if(D && D.requestPermission) D.requestPermission().then(function(r){ if(r === 'granted') addEventListener('deviceorientation', onori); }).catch(function(){}); else addEventListener('deviceorientation', onori); }catch(err){} });
      addEventListener('resize', place);
    })();
    $('rX').addEventListener('click', closeReport);
    $('rAgain').addEventListener('click', spawn);
    if(rangeBtn) rangeBtn.addEventListener('click', function(){ skips = 0; try{ localStorage.setItem('ss-sheet-skips', '0'); }catch(err){} if(!live) spawn(); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && !rpt.hidden) closeReport(); });

    var tk = null, pinned = null, pinBusy = false, rTk = $('rTk'), rPin = $('rPin'), rPm = $('rPm'), rSave = $('rSave');
    function stamp(){ var d = new Date(); return pad(d.getDate(), 2) + '.' + pad(d.getMonth() + 1, 2) + '.' + String(d.getFullYear()).slice(2) + ' · ' + pad(d.getHours(), 2) + ':' + pad(d.getMinutes(), 2); }
    /* where this round would stand on the log, against everyone else's best line */
    function others(){ return board.filter(function(r){ return !r.me; }); }
    function posOf(sc){ if(!db) return 0; var o = others(), n = 1; o.forEach(function(r){ if(r.score > sc) n++; }); return n <= 20 ? n : 0; }
    function tkFacts(){
      var pos = posOf(tk.score), o = others(), st, nx;
      if(pos === 1) st = ['BEST SHOT', '#1 · QC LOG'];
      else if(tk.perfect) st = ['30 OF 30', 'PERFECT ALIGNMENT'];
      else if(tk.first) st = ['FIRST PRINT', pos ? 'TOP 20 · #' + pos : 'LABEL GUN 30-15'];
      else if(tk.isNew) st = ['PERSONAL BEST', pos ? 'TOP 20 · #' + pos : 'LABEL GUN 30-15'];
      else if(pos) st = ['TOP 20 · #' + pos, 'LABEL GUN 30-15'];
      else st = ['QC PASSED', 'LABEL GUN 30-15'];
      var nmc = function(n){ n = String(n || ''); return n.length > 14 ? n.slice(0, 13) + '.' : n; };
      if(!db || !o.length) nx = ['NEXT · BEAT YOURSELF', ''];
      else if(pos === 1) nx = ['#2 · ' + nmc(o[0].name) + ' ' + pad(o[0].score, 3), (tk.score - o[0].score) + ' PTS AHEAD'];
      else if(pos) nx = ['NEXT · #' + (pos - 1) + ' ' + nmc(o[pos - 2].name) + ' ' + pad(o[pos - 2].score, 3), (o[pos - 2].score - tk.score + 1) + ' PTS TO GO'];
      else { var l = o[Math.min(19, o.length - 1)]; nx = ['NEXT · #20 ' + nmc(l.name) + ' ' + pad(l.score, 3), (l.score - tk.score + 1) + ' PTS TO GO']; }
      var tag = ''; try{ tag = (localStorage.getItem('ss-name') || '').toUpperCase(); }catch(err){}
      return { pos: pos, stamp: st, next: nx, tag: tag };
    }
    function blackHint(f){
      var rBk = $('rBk'); if(!rBk) return;
      if(isBlack(tk)){ rBk.hidden = true; rBk.classList.remove('ss-cue'); return; }
      if(tk.score < HINT_AT){
        var gap0 = RED_AT - tk.score, c0 = Math.max(1, Math.ceil(gap0 / 5)), ap0 = c0 <= 6;
        var t0 = 'NEXT LEVEL · RED TICKET FROM ' + RED_AT + ' · ' + gap0 + ' PTS TO GO' + (ap0 ? ' ≈ ' + c0 + ' MORE CENTER HITS' : '');
        rBk.innerHTML = '<i class="rpt-bk-i red"></i><span></span>'; rBk.lastChild.textContent = t0 + ' · '; var pv0 = document.createElement('u'); pv0.textContent = 'PREVIEW IT ↗'; rBk.lastChild.appendChild(pv0); rBk.hidden = false;
        rBk.classList.remove('ss-cue'); void rBk.offsetWidth; rBk.classList.add('ss-cue'); return; }
      var gap = BLACK_AT - tk.score, c = Math.max(1, Math.ceil(gap / 5)), ap = c <= 6, near = gap <= 15;
      var t = 'NEXT LEVEL · BLACK PLATE FROM ' + BLACK_AT + ' · ' + gap + ' PTS TO GO' + (ap ? ' ≈ ' + c + ' MORE CENTER HITS' : '') + ' · OR 30 OF 30';
      rBk.innerHTML = '<i class="rpt-bk-i"></i><span></span>'; rBk.lastChild.textContent = t + ' · '; var pv = document.createElement('u'); pv.textContent = 'PREVIEW IT ↗'; rBk.lastChild.appendChild(pv); rBk.hidden = false;
      rBk.classList.remove('ss-cue'); if(near){ void rBk.offsetWidth; rBk.classList.add('ss-cue'); }
    }
    /* a sample of the black plate, so a player can see the prize before earning it; it is marked SAMPLE and cannot be saved or pinned */
    var previewing = false;
    function sampleRound(kind){
      var seed = 7, sp = 20.5, tries = 0, shots, sc, hi, bu;
      function r(){ seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
      function g(){ var u = 0; for(var i = 0; i < 6; i++) u += r(); return (u - 3) / 1.55; }
      if(kind === 'red'){ sp = 31; seed = 3; }
      do { if(kind === 'red' && tries) seed = 3 + tries * 17; tries++;
      shots = []; sc = 0; hi = 0; bu = 0;
      for(var i = 0; i < 30; i++){ var dx = g() * sp + 3, dy = g() * sp - 2, dd = Math.hypot(dx, dy), pt = dd <= 5 ? 10 : dd <= 9.5 ? 5 : dd <= 17.5 ? 3 : dd <= 25.5 ? 1 : 0; shots.push([dx, dy, pt]); sc += pt; if(pt) hi++; if(pt === 10) bu++; }
      } while(kind === 'red' && tries < 400 && !(sc >= 56 && sc <= 88 && hi < 30));
      return { serial: tk.serial || 0, score: sc, shots: shots, hits: hi, bulls: bu, acc: Math.round(hi / 30 * 100), first: false, isNew: false, perfect: hi === 30, date: tk.date };
    }
    function showPreview(on){
      var rBk = $('rBk'); previewing = !!on;
      if(on){
        var kind = tk.score < HINT_AT ? 'red' : 'black', d = sampleRound(kind), f = tkFacts(); f.pos = 0; f.next = ['SAMPLE · NOT YOUR ROUND', kind === 'red' ? ('REACH 50 PTS') : ('REACH 100 PTS')];
        drawTk(rTk, d, f);
        var x = rTk.getContext('2d'); x.setTransform(2, 0, 0, 2, 0, 0); x.save(); x.translate(270, 618); x.rotate(-.12); x.textAlign = 'center'; x.font = "700 34px 'Martian Mono', ui-monospace, monospace"; if('letterSpacing' in x) x.letterSpacing = '5px';
        x.strokeStyle = 'rgba(232,53,46,.6)'; x.lineWidth = 2; x.strokeRect(-130, -32, 260, 48); x.fillStyle = 'rgba(232,53,46,.5)'; x.fillText('SAMPLE', 0, 0); x.restore();
        rBk.innerHTML = '<i class="rpt-bk-i' + (kind === 'red' ? ' red' : '') + '"></i><span></span>'; rBk.lastChild.textContent = kind === 'red' ? ('THIS IS HOW THE RED TICKET PRINTS · ') : ('THIS IS HOW THE BLACK PLATE PRINTS · '); var u2 = document.createElement('u'); u2.textContent = '← MY TICKET'; rBk.lastChild.appendChild(u2);
        rBk.classList.remove('ss-cue'); if(window.__ssX) __ssX('qc:preview');
      } else paintTk();
    }
    (function(){ var rBk = $('rBk'); if(!rBk) return; rBk.setAttribute('role', 'button'); rBk.tabIndex = 0; rBk.style.cursor = 'pointer';
      rBk.addEventListener('click', function(){ if(tk) showPreview(!previewing); });
      rBk.addEventListener('keydown', function(e){ if((e.key === 'Enter' || e.key === ' ') && tk){ e.preventDefault(); showPreview(!previewing); } }); })();
    function paintTk(){ if(!tk || !rTk.getContext) return; previewing = false;
      var go = function(){ var ff = tkFacts(); drawTk(rTk, tk, ff); blackHint(ff); keepBest(); };
      if(document.fonts && document.fonts.load) document.fonts.load('150px "Nanum Pen Script"').then(go, go); else go(); }
    function drawTkPaper(cv, d, f){
      var W = 540, H = 990, S = 2, INK = '#C8271F', PAP = '#EFEDE7', RULE = 'rgba(200,39,31,.55)', FAINT = 'rgba(200,39,31,.10)';
      var M = "'Martian Mono', ui-monospace, monospace", DM = "'DM Mono', ui-monospace, monospace", HAND = "'Nanum Pen Script', 'Martian Mono', cursive";
      var x = cv.getContext('2d'); x.setTransform(S, 0, 0, S, 0, 0);
      function txt(t, X, Y, fn, a, al, ls){ x.save(); x.font = fn; x.fillStyle = INK; x.globalAlpha = a == null ? 1 : a; x.textAlign = al || 'left'; if(ls && 'letterSpacing' in x) x.letterSpacing = ls + 'px'; x.fillText(t, X, Y); x.restore(); }
      function line(x1, y1, x2, y2, c, w, dash){ x.save(); x.strokeStyle = c || RULE; x.lineWidth = w || 1; if(dash) x.setLineDash(dash); x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2); x.stroke(); x.restore(); }
      function lab(t, X, Y){ txt(t, X, Y, '400 8.5px ' + DM, .85, 'left', 1.3); }
      x.fillStyle = PAP; x.fillRect(0, 0, W, H);
      var seed = (d.score * 131 + d.shots.length * 7 + 11) % 233280; function rnd(){ seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
      for(var i = 0; i < 2600; i++){ x.fillStyle = 'rgba(120,90,70,' + (rnd() * .05).toFixed(3) + ')'; x.fillRect(rnd() * W, rnd() * H, 1, 1); }
      var L = 22, R = W - 22, T = 26, B = 862;
      /* the form: one hairline frame, ruled into cells like a docket */
      x.save(); x.strokeStyle = INK; x.lineWidth = 1.2; x.strokeRect(L, T, R - L, B - T); x.restore();
      /* row 1: sheet title and the all-time round number */
      lab('QC TICKET', L + 10, T + 20);
      txt('SAWON SAHA', L + 10, T + 62, '500 21px ' + M, 1, 'left', .5);
      txt('A TICKET OF ONE ROUND · SAWONSAHA.COM', L + 10, T + 78, '400 8.5px ' + DM, .75, 'left', 1.1);
      line(350, T, 350, T + 90); lab('ROUND #', 360, T + 20);
      txt((d.serial ? pad(d.serial, 4) : '····'), 360, T + 66, '400 38px ' + M, 1, 'left', -1.5);
      x.save(); x.strokeStyle = INK; x.globalAlpha = .8; x.lineWidth = 1.6; x.lineCap = 'round'; x.beginPath();
      x.ellipse(424, T + 54, 56, 24, -.05, Math.PI * .1, Math.PI * 2.07); x.stroke(); x.restore();
      line(L, T + 90, R, T + 90);
      /* row 2: inspector and date */
      lab('INSPECTOR', L + 10, T + 108); txt(String(f.tag || '-').slice(0, 14), L + 10, T + 128, '500 15px ' + M, 1, 'left', .3);
      line(290, T + 90, 290, T + 140); lab('DATE · TIME', 300, T + 108); txt(d.date, 300, T + 128, '400 12px ' + M, 1, 'left', .2);
      line(L, T + 140, R, T + 140);
      /* row 3: the score, thin type, circled by hand; the stamp sits in its own cell */
      lab('SCORE', L + 10, T + 158);
      var sc = String(d.score), fs = 100, sw = 0; x.save(); for(; fs > 70; fs -= 6){ x.font = '400 ' + fs + 'px ' + M; if('letterSpacing' in x) x.letterSpacing = '-4px'; sw = x.measureText(sc).width; if(sw <= 250) break; } x.restore();
      txt(sc, L + 34, T + 176 + fs * .82, '400 ' + fs + 'px ' + M, 1, 'left', -4);
      x.save(); x.strokeStyle = INK; x.lineWidth = 2; x.lineCap = 'round'; x.globalAlpha = .85;
      x.beginPath(); x.ellipse(L + 34 + sw / 2, T + 176 + fs * .45, sw / 2 + 22, fs * .56, -.03, Math.PI * .08, Math.PI * 2.1); x.stroke(); x.restore();
      line(350, T + 140, 350, T + 330);
      x.save(); x.translate(435, T + 236); x.rotate(.09); x.globalAlpha = .9; x.strokeStyle = INK; x.lineWidth = 1.8;
      x.strokeRect(-70, -36, 140, 72); x.lineWidth = .8; x.strokeRect(-66, -32, 132, 64);
      txt(f.stamp[0], 0, -4, '500 ' + (f.stamp[0].length > 12 ? 11 : 14) + 'px ' + M, 1, 'center', .6); txt(f.stamp[1], 0, 16, '400 8px ' + DM, 1, 'center', 1.2); x.restore();
      line(L, T + 330, R, T + 330);
      /* row 4: how the round split across the rings, like the days of a week; the best is circled */
      var tiers = [[10, '10'], [5, '5'], [3, '3'], [1, '1'], [0, 'MISS']], cnt = [0, 0, 0, 0, 0], bi = 0;
      d.shots.forEach(function(sh){ var q = sh[2] >= 10 ? 0 : sh[2] >= 5 ? 1 : sh[2] >= 3 ? 2 : sh[2] >= 1 ? 3 : 4; cnt[q]++; });
      for(var q = 1; q < 4; q++) if(cnt[q] > cnt[bi]) bi = q;
      var cw = (R - L) / 5, ry = T + 330;
      tiers.forEach(function(t, q){ var X = L + q * cw; if(q) line(X, ry, X, ry + 56);
        lab(q === 4 ? 'MISSED' : 'RING ×' + t[1], X + 10, ry + 17); txt(String(cnt[q]), X + 10, ry + 46, '400 24px ' + M, q === 4 ? .6 : 1, 'left', -1); });
      x.save(); x.strokeStyle = INK; x.lineWidth = 1.6; x.lineCap = 'round'; x.globalAlpha = .85; x.beginPath();
      x.ellipse(L + bi * cw + 25, ry + 40, 22, 17, -.15, Math.PI * .1, Math.PI * 2.08); x.stroke(); x.restore();
      line(L, ry + 56, R, ry + 56);
      /* row 5: the hit map in its own frame, annotated like a drawing */
      var my0 = ry + 56, box = 160, K = 7.6 * box / 222, cx = W / 2, cy = my0 + box + 14;
      x.save(); x.beginPath(); x.rect(L + 1, my0 + 1, R - L - 2, box * 2 + 26); x.clip();
      for(var g = -(R - L) / 2; g <= (R - L) / 2; g += 12){ var gq = Math.round(g / 12) % 5 === 0 ? 'rgba(200,39,31,.15)' : FAINT; line(cx + g, my0, cx + g, my0 + box * 2 + 28, gq, .7); }
      for(var g2 = -box - 12; g2 <= box + 12; g2 += 12){ var gq2 = Math.round(g2 / 12) % 5 === 0 ? 'rgba(200,39,31,.15)' : FAINT; line(L, cy + g2, R, cy + g2, gq2, .7); }
      [[25.5, '1'], [17.5, '3'], [9.5, '5'], [5, '10']].forEach(function(z, j){
        x.beginPath(); x.arc(cx, cy, z[0] * K, 0, Math.PI * 2); x.fillStyle = PAP; if(j === 0) x.fill(); x.strokeStyle = INK; x.lineWidth = j === 3 ? 1.5 : 1; x.stroke();
        txt(z[1], cx + z[0] * K - 4, cy - 5, '400 8.5px ' + DM, .7, 'right');
      });
      var RR = 25.5 * K;
      line(cx, cy - RR - 14, cx, cy - RR + 8, INK, 1); line(cx, cy + RR - 8, cx, cy + RR + 14, INK, 1);
      line(cx - RR - 14, cy, cx - RR + 8, cy, INK, 1); line(cx + RR - 8, cy, cx + RR + 14, cy, INK, 1);
      var best = null;
      d.shots.forEach(function(sh){
        if(sh[2] && (!best || sh[2] > best[2] || (sh[2] === best[2] && Math.hypot(sh[0], sh[1]) < Math.hypot(best[0], best[1])))) best = sh;
        x.save(); x.translate(cx + sh[0] * K, cy + sh[1] * K); x.rotate((rnd() - .5) * .5); x.strokeStyle = INK;
        if(sh[2]){ var r = sh[2] === 10 ? 5.5 : 4.5; x.lineWidth = sh[2] === 10 ? 2.2 : 1.7; x.globalAlpha = .9; x.beginPath(); x.moveTo(-r, -r); x.lineTo(r, r); x.moveTo(r, -r); x.lineTo(-r, r); x.stroke(); }
        else { x.lineWidth = 1.1; x.globalAlpha = .55; x.beginPath(); x.arc(0, 0, 3.6, 0, Math.PI * 2); x.stroke(); }
        x.restore();
      });
      x.restore();
      if(best){ var bx0 = cx + best[0] * K, by0 = cy + best[1] * K;
        x.save(); x.strokeStyle = INK; x.lineWidth = 1.4; x.beginPath(); x.ellipse(bx0, by0, 12, 10, -.3, 0, Math.PI * 2); x.stroke();
        x.lineWidth = .8; x.beginPath(); x.moveTo(bx0 + 9, by0 - 7); x.lineTo(R - 112, my0 + 36); x.stroke(); x.restore();
        txt('BEST SHOT +' + best[2], R - 12, my0 + 34, '500 9px ' + M, 1, 'right', .8); }
      lab('FIG. 1 · HIT MAP', L + 10, my0 + 18);
      txt('× HIT   ○ MISS', L + 10, my0 + box * 2 + 20, '400 8.5px ' + DM, .8, 'left', 1.1);
      txt('LABEL GUN · 30 RDS · 15 S', R - 10, my0 + box * 2 + 20, '400 8.5px ' + DM, .8, 'right', 1.1);
      var y0 = my0 + box * 2 + 28; line(L, y0, R, y0);
      /* row 6: three plain figures */
      [['ACCURACY', d.acc + '%'], ['CENTER HITS', String(d.bulls)], ['HITS', d.hits + ' / ' + d.shots.length]].forEach(function(c, j){
        var X = L + j * (R - L) / 3; if(j) line(X, y0, X, y0 + 54); lab(c[0], X + 10, y0 + 17); txt(c[1], X + 10, y0 + 43, '400 22px ' + M, 1, 'left', -1); });
      line(L, y0 + 54, R, y0 + 54);
      lab('NEXT · ' + f.next[0].replace(/^NEXT · /, ''), L + 10, y0 + 76); txt(f.next[1], R - 10, y0 + 76, '500 13px ' + M, 1, 'right');
      /* the punched edge and the stub below the form */
      x.save(); x.fillStyle = '#D9D6CF'; for(var hy = T + 14; hy < B - 6; hy += 28){ x.beginPath(); x.arc(9, hy, 4, 0, Math.PI * 2); x.fill(); } x.restore();
      var yp = B + 30; x.save(); x.fillStyle = '#D9D6CF'; x.beginPath(); x.arc(0, yp, 11, 0, Math.PI * 2); x.arc(W, yp, 11, 0, Math.PI * 2); x.fill(); x.restore();
      line(16, yp, W - 16, yp, INK, 1.1, [3, 5]);
      txt('BEAT ' + pad(d.score, 3), L, yp + 52, '400 30px ' + M, 1, 'left', -.5);
      txt('SAWONSAHA.COM · KEEP THIS STUB', L, yp + 74, '400 9px ' + DM, .8, 'left', 1.3);
      var bx = R - 150, bs = (d.serial || 1) * 7919 + d.score; x.fillStyle = INK;
      for(var b = 0; b < 46; b++){ bs = (bs * 1103515245 + 12345) % 2147483648; var w = 1 + (bs >> 8) % 3; if((bs >> 4) % 3) x.fillRect(bx, yp + 22, w, 40); bx += w + 1.2; }
      txt('QC-' + pad(d.serial || 0, 4) + '-' + (d.score * 37 % 4096).toString(16).toUpperCase(), R, yp + 78, '400 8.5px ' + DM, .8, 'right', 1.2);
    }

    function drawTkBlack(cv, d, f){
      var W = 540, H = 990, S = 2, BK = '#101010', SV = '#CFCFCF', GR = '#B9B9B9', RD = '#E8352E';
      var M = "'Martian Mono', ui-monospace, monospace", DM = "'DM Mono', ui-monospace, monospace";
      var x = cv.getContext('2d'); x.setTransform(S, 0, 0, S, 0, 0); x.clearRect(0, 0, W, H);
      function txt(t, X, Y, fn, a, al, ls, col){ x.save(); x.font = fn; x.fillStyle = col || SV; x.globalAlpha = a == null ? 1 : a; x.textAlign = al || 'left'; if(ls && 'letterSpacing' in x) x.letterSpacing = ls + 'px'; x.fillText(t, X, Y); x.restore(); }
      function line(x1, y1, x2, y2, c, w, dash){ x.save(); x.strokeStyle = c || SV; x.lineWidth = w || 1; if(dash) x.setLineDash(dash); x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2); x.stroke(); x.restore(); }
      function box(X, Y, w, h, c, lw, fill, r){ x.save(); x.beginPath(); if(r && x.roundRect) x.roundRect(X, Y, w, h, r); else x.rect(X, Y, w, h); if(fill){ x.fillStyle = fill; x.fill(); } if(lw){ x.strokeStyle = c || SV; x.lineWidth = lw; x.stroke(); } x.restore(); }
      function fit(t, maxW, fn){ x.save(); x.font = fn; var q = String(t); while(q.length > 3 && x.measureText(q).width > maxW) q = q.slice(0, -2); x.restore(); return q === String(t) ? q : q.replace(/\s+$/, '') + '…'; }
      var seed = (d.score * 131 + d.shots.length * 7 + 11) % 233280; function rnd(){ seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
      box(4, 4, W - 8, H - 8, 0, 0, '#8f8f8c', 40); box(10, 10, W - 20, H - 20, 0, 0, BK, 34);
      x.save(); x.beginPath(); if(x.roundRect) x.roundRect(10, 10, W - 20, H - 20, 34); else x.rect(10, 10, W - 20, H - 20); x.clip();
      for(var i = 0; i < 5000; i++){ x.fillStyle = 'rgba(255,255,255,' + (rnd() * .04).toFixed(3) + ')'; x.fillRect(20 + rnd() * (W - 40), 20 + rnd() * (H - 40), 1, 1); }
      x.restore();
      var L = 34, R = W - 34;
      [[27, 27], [W - 27, 27], [27, H - 27], [W - 27, H - 27]].forEach(function(q){ x.save(); x.strokeStyle = SV; x.lineWidth = 1; x.beginPath(); x.arc(q[0], q[1], 5, 0, 7); x.stroke(); x.fillStyle = '#0a0a0a'; x.beginPath(); x.arc(q[0], q[1], 3.4, 0, 7); x.fill(); x.restore(); });
      /* the hologram sticker on the logo: baked as one frame here, the live shimmer is a layer over the canvas */
      (function(X, Y, r){
        x.save(); x.beginPath(); x.arc(X, Y, r, 0, 7); x.clip();
        var g = x.createConicGradient ? x.createConicGradient(.9, X, Y) : x.createLinearGradient(X - r, Y, X + r, Y);
        [[0, '#79ecff'], [.2, '#b39bff'], [.4, '#ff8ed6'], [.6, '#ffe27d'], [.8, '#8cffb2'], [1, '#79ecff']].forEach(function(c){ g.addColorStop(c[0], c[1]); });
        x.fillStyle = g; x.fillRect(X - r, Y - r, r * 2, r * 2);
        x.strokeStyle = 'rgba(16,16,16,.16)'; x.lineWidth = .6; for(var a = 0; a < 30; a++){ x.beginPath(); x.moveTo(X, Y); x.lineTo(X + Math.cos(a * Math.PI / 15 + .9) * r, Y + Math.sin(a * Math.PI / 15 + .9) * r); x.stroke(); }
        var lg = x.createLinearGradient(X - r + 8, Y - r, X - r + 36, Y + r); lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(.5, 'rgba(255,255,255,.7)'); lg.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = lg; x.fillRect(X - r, Y - r, r * 2, r * 2); x.restore();
        x.save(); x.strokeStyle = SV; x.lineWidth = 1.6; x.beginPath(); x.arc(X, Y, r, 0, 7); x.stroke(); x.beginPath(); x.arc(X + 20, Y, r, -1.2, 1.2); x.stroke(); x.restore();
        txt('SS', X - 1, Y + 4, '700 13.6px ' + M, 1, 'center', 0, BK);
      })(L + 26, 66, 22);
      txt('SAWON SAHA', L + 94, 84, '700 50px ' + M, 1, 'left', -3);
      txt('QC TICKET', L, 120, '500 12px ' + M, 1, 'left', 1.5);
      var sc = String(d.score); txt(sc, L, 208, '400 92px ' + M, 1, 'left', -6); txt('PTS', L + (sc.length > 2 ? 205 : 140), 208, '400 32px ' + M, 1, 'left', -1);
      txt('ROUND # ' + (d.serial ? pad(d.serial, 4) : '····'), R, 156, '500 13px ' + M, 1, 'right', .5);
      txt(fit(f.tag || '-', 200, '500 15px ' + M), R, 180, '500 15px ' + M, 1, 'right', .5); txt(d.date, R, 198, '400 10px ' + DM, .9, 'right', 1);
      var gy = 232; box(L, gy, R - L, 60, 0, 0, GR, 6);
      txt('INPUT: 30 RDS · 15 S · 1 TARGET', L + 12, gy + 23, '500 11.5px ' + M, 1, 'left', .2, '#111'); txt('OUTPUT: SCORE ' + d.score + ' · ACC ' + d.acc + '%', L + 12, gy + 47, '500 11.5px ' + M, 1, 'left', .2, '#111');
      var cy0 = 306; [['ACCURACY', d.acc + '%'], ['CENTER HITS', String(d.bulls)], ['HITS', d.hits + ' / ' + d.shots.length]].forEach(function(c, j){
        var X = L + j * ((R - L) / 3); box(X, cy0, (R - L) / 3 - 4, 52, SV, 1.2, null, 4); txt(c[0], X + 10, cy0 + 17, '400 8.5px ' + DM, 1, 'left', 1.2); txt(c[1], X + 10, cy0 + 42, '500 20px ' + M, 1, 'left', -1); });
      var my = 374, bx0 = 118, K = 7.6 * bx0 / 222, cx = W / 2, cy = my + 17 + bx0;
      box(L, my, R - L, bx0 * 2 + 34, SV, 1.2, null, 6);
      x.save(); x.beginPath(); x.rect(cx - bx0 - 30, cy - bx0, bx0 * 2 + 60, bx0 * 2); x.clip();
      for(var g = -bx0 - 30; g <= bx0 + 30; g += 12) line(cx + g, cy - bx0, cx + g, cy + bx0, 'rgba(207,207,207,.14)', .6);
      for(var g2 = -bx0; g2 <= bx0; g2 += 12) line(cx - bx0 - 30, cy + g2, cx + bx0 + 30, cy + g2, 'rgba(207,207,207,.14)', .6);
      [[25.5, '1'], [17.5, '3'], [9.5, '5'], [5, '10']].forEach(function(z, j){ x.beginPath(); x.arc(cx, cy, z[0] * K, 0, 7); if(j === 0){ x.fillStyle = '#181818'; x.fill(); } x.strokeStyle = SV; x.lineWidth = j === 3 ? 1.6 : 1; x.stroke(); txt(z[1], cx + z[0] * K - 4, cy - 5, '400 8px ' + DM, .8, 'right'); });
      var RR = 25.5 * K; line(cx, cy - RR - 12, cx, cy - RR + 8); line(cx, cy + RR - 8, cx, cy + RR + 12); line(cx - RR - 12, cy, cx - RR + 8, cy); line(cx + RR - 8, cy, cx + RR + 12, cy);
      var best = null;
      d.shots.forEach(function(sh){
        if(sh[2] && (!best || sh[2] > best[2] || (sh[2] === best[2] && Math.hypot(sh[0], sh[1]) < Math.hypot(best[0], best[1])))) best = sh;
        x.save(); x.translate(cx + sh[0] * K, cy + sh[1] * K); x.rotate((rnd() - .5) * .5); x.strokeStyle = SV;
        if(sh[2]){ var r = sh[2] === 10 ? 5.5 : 4.5; x.lineWidth = sh[2] === 10 ? 2.2 : 1.7; x.beginPath(); x.moveTo(-r, -r); x.lineTo(r, r); x.moveTo(r, -r); x.lineTo(-r, r); x.stroke(); }
        else { x.lineWidth = 1.1; x.globalAlpha = .55; x.beginPath(); x.arc(0, 0, 3.6, 0, 7); x.stroke(); }
        x.restore(); });
      x.restore();
      txt('FIG. 1 · HIT MAP', L + 10, my + 20, '400 8.5px ' + DM, 1, 'left', 1.3);
      if(best){ var bx = cx + best[0] * K, by = cy + best[1] * K; x.save(); x.strokeStyle = RD; x.lineWidth = 2; x.beginPath(); x.ellipse(bx, by, 12, 10, -.3, 0, 7); x.stroke(); x.restore();
        line(bx + 9, by - 7, R - 104, my + 34, RD, .9); txt('BEST SHOT +' + best[2], R - 12, my + 32, '500 9px ' + M, 1, 'right', .8, RD); }
      var ty = my + bx0 * 2 + 46, cnt = [0, 0, 0, 0, 0], cw = (R - L) / 5;
      d.shots.forEach(function(sh){ cnt[sh[2] >= 10 ? 0 : sh[2] >= 5 ? 1 : sh[2] >= 3 ? 2 : sh[2] >= 1 ? 3 : 4]++; });
      ['×10', '×5', '×3', '×1', 'MISS'].forEach(function(t, q){ var X = L + q * cw; box(X, ty, cw - 4, 44, SV, 1.2, null, 4); txt(t, X + 8, ty + 15, '400 8px ' + DM, 1, 'left', 1.1); txt(String(cnt[q]), X + 8, ty + 37, '500 19px ' + M, q === 4 ? .55 : 1, 'left', -1); });
      var cy2 = ty + 58, cwid = R - L - 104; box(L, cy2, cwid, 74, SV, 1.4, null, 4);
      x.save(); x.strokeStyle = SV; x.lineWidth = 1.8; x.beginPath(); x.moveTo(L + 14, cy2 + 56); x.lineTo(L + 38, cy2 + 16); x.lineTo(L + 62, cy2 + 56); x.closePath(); x.stroke(); x.restore(); txt('!', L + 38, cy2 + 50, '700 22px ' + M, 1, 'center', 0);
      var hi = d.score >= 150; txt('CAUTION', L + 78, cy2 + 27, '700 16px ' + M, 1, 'left', 1); txt(hi ? 'RISK OF HIGH SCORE' : 'NO RISK DETECTED', L + 78, cy2 + 46, '500 9.5px ' + M, 1, 'left', .6); txt(hi ? 'DO NOT OPEN' : 'OPEN', L + 78, cy2 + 61, '500 9.5px ' + M, 1, 'left', .6);
      var st3 = f.pos === 1 ? ['BEST SHOT', '#1', 'QC LOG'] : d.perfect ? ['PERFECT', '30/30', 'QC OK'] : f.pos ? ['TOP 20', '#' + f.pos, 'QC OK'] : ['ELITE', '100+', 'QC OK'];
      var sx = R - 48, sy = cy2 + 37; x.save(); x.strokeStyle = RD; x.lineWidth = 2.2; x.beginPath(); x.arc(sx, sy, 37, 0, 7); x.stroke(); x.lineWidth = 1; x.setLineDash([2, 3]); x.beginPath(); x.arc(sx, sy, 31, 0, 7); x.stroke(); x.restore();
      txt(st3[0], sx, sy - 13, '600 8px ' + M, 1, 'center', .6, RD); txt(st3[1], sx, sy + 7, '700 17px ' + M, 1, 'center', 0); txt(st3[2], sx, sy + 21, '500 7px ' + M, 1, 'center', .6, RD);
      var fy = cy2 + 88; box(L, fy, R - L, 46, SV, 1.2, null, 4); txt('ONE ROUND / LABEL GUN 30-15', L + 10, fy + 19, '500 10px ' + M, 1, 'left', .4); txt('KEPT IN THIS BROWSER · SAWONSAHA.COM', L + 10, fy + 36, '400 8.5px ' + DM, .9, 'left', 1);
      var yp = fy + 66; line(30, yp, W - 30, yp, SV, 1, [3, 5]);
      txt(f.next[0], L, yp + 22, '400 8.5px ' + DM, 1, 'left', 1.3); txt(fit(f.next[1] || ('BEAT ' + pad(d.score, 3)), 250, '500 26px ' + M), L, yp + 54, '500 26px ' + M, 1, 'left', -1);
      var bx = R - 150, bs = (d.serial || 1) * 7919 + d.score; x.fillStyle = SV;
      for(var b = 0; b < 44; b++){ bs = (bs * 1103515245 + 12345) % 2147483648; var w = 1 + (bs >> 8) % 3; if((bs >> 4) % 3) x.fillRect(bx, yp + 14, w, 34); bx += w + 1.2; }
      txt('SERIAL ' + pad(d.serial || 0, 4) + '-' + (d.score * 37 % 4096).toString(16).toUpperCase(), R, yp + 62, '400 8px ' + DM, .9, 'right', 1.2);
    }
    /* the red plate: the middle level, from 50 points. black ink on solid red card, a pictogram sheet */
    function drawTkRed(cv, d, f){
      var W = 540, H = 990, S = 2, BG = '#C8271F', K1 = '#1A1311', CR = '#F1E3D3';
      var M = "'Martian Mono', ui-monospace, monospace", DM = "'DM Mono', ui-monospace, monospace";
      var x = cv.getContext('2d'); x.setTransform(S, 0, 0, S, 0, 0); x.clearRect(0, 0, W, H);
      function txt(t, X, Y, fn, al, ls, col, a){ x.save(); x.font = fn; x.fillStyle = col || K1; x.globalAlpha = a == null ? 1 : a; x.textAlign = al || 'left'; if(ls && 'letterSpacing' in x) x.letterSpacing = ls + 'px'; x.fillText(t, X, Y); x.restore(); }
      function line(x1, y1, x2, y2, c, w, dash){ x.save(); x.strokeStyle = c || K1; x.lineWidth = w || 1; if(dash) x.setLineDash(dash); x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2); x.stroke(); x.restore(); }
      function box(X, Y, w, h, lw, fill){ x.save(); x.beginPath(); x.rect(X, Y, w, h); if(fill){ x.fillStyle = fill; x.fill(); } if(lw){ x.strokeStyle = K1; x.lineWidth = lw; x.stroke(); } x.restore(); }
      function fit(t, maxW, fn){ x.save(); x.font = fn; var q = String(t); while(q.length > 3 && x.measureText(q).width > maxW) q = q.slice(0, -2); x.restore(); return q === String(t) ? q : q.replace(/\s+$/, '') + '…'; }
      var seed = (d.score * 131 + d.shots.length * 7 + 5) % 233280; function rnd(){ seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
      var L = 26, R = W - 26;
      /* the card: rounded like the other plates, the edge a little lighter */
      x.save(); x.beginPath(); if(x.roundRect) x.roundRect(4, 4, W - 8, H - 8, 30); else x.rect(4, 4, W - 8, H - 8); x.fillStyle = BG; x.fill(); x.clip();
      for(var i = 0; i < 9000; i++){ var a = rnd(); x.fillStyle = a < .5 ? 'rgba(255,230,210,' + (rnd() * .07).toFixed(3) + ')' : 'rgba(40,5,5,' + (rnd() * .08).toFixed(3) + ')'; x.fillRect(rnd() * W, rnd() * H, rnd() * 3 + 1, 1); }
      box(L, 30, 150, 50, 0, K1); txt('QC PASSED', L + 75, 50, '700 15px ' + M, 'center', .5, CR); txt('QC · ' + String(d.date || '').slice(0, 8), L + 75, 69, '400 9px ' + DM, 'center', 1.2, CR);
      box(L + 168, 30, 170, 50, 1.8); txt('LABEL GUN®', L + 253, 62, 'italic 700 19px ' + M, 'center', 0);
      var bt = f.pos ? ['TOP', String(f.pos === 1 ? '1' : '20')] : ['QC', 'OK'];
      x.save(); x.translate(R - 56, 55); x.fillStyle = K1; x.beginPath(); for(var s2 = 0; s2 < 16; s2++){ var an = s2 * Math.PI / 8, rr = s2 % 2 ? 24 : 34; x.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } x.fill(); x.restore();
      txt(bt[0], R - 56, 52, '700 11px ' + M, 'center', .5, CR); txt(bt[1], R - 56, 66, '700 13px ' + M, 'center', 0, CR);
      txt('SCORE', L, 106, '500 10px ' + DM, 'left', 1.6);
      txt(String(d.score), L - 4, 232, '700 150px ' + M, 'left', -10);
      txt('A.', L + 2, 270, '700 24px ' + M, 'left', 0);
      /* the hit map in a plain box */
      var bx0 = 118, K = 7.6 * bx0 / 222, cx = L + 18 + bx0 - 6 + 0, cy = 422;
      box(L, 292, W - L * 2 - 196, bx0 * 2 + 18, 1.6);
      var mcx = L + (W - L * 2 - 196) / 2, mcy = 292 + (bx0 * 2 + 18) / 2, K2 = (bx0 - 2) / 25.5 * 0.86;
      x.save(); x.beginPath(); x.rect(L + 1, 293, W - L * 2 - 198, bx0 * 2 + 16); x.clip();
      for(var g = -130; g <= 130; g += 12){ line(mcx + g, 293, mcx + g, 293 + bx0 * 2 + 16, 'rgba(26,19,17,.16)', .6); line(L + 1, mcy + g, L + W - L * 2 - 197, mcy + g, 'rgba(26,19,17,.16)', .6); }
      [[25.5, '1'], [17.5, '3'], [9.5, '5'], [5, '10']].forEach(function(z, j){ x.beginPath(); x.arc(mcx, mcy, z[0] * K2, 0, 7); x.strokeStyle = K1; x.lineWidth = j === 3 ? 1.8 : 1.1; x.stroke(); txt(z[1], mcx + z[0] * K2 - 3, mcy - 4, '400 7px ' + DM, 'right', 0, K1, .8); });
      var RR = 25.5 * K2; line(mcx, mcy - RR - 14, mcx, mcy - RR + 8); line(mcx, mcy + RR - 8, mcx, mcy + RR + 14); line(mcx - RR - 14, mcy, mcx - RR + 8, mcy); line(mcx + RR - 8, mcy, mcx + RR + 14, mcy);
      d.shots.forEach(function(sh){ x.save(); x.translate(mcx + sh[0] * K2, mcy + sh[1] * K2); x.rotate((rnd() - .5) * .5); x.strokeStyle = K1;
        if(sh[2]){ var r = sh[2] === 10 ? 5.5 : 4.5; x.lineWidth = sh[2] === 10 ? 2.2 : 1.7; x.beginPath(); x.moveTo(-r, -r); x.lineTo(r, r); x.moveTo(r, -r); x.lineTo(-r, r); x.stroke(); }
        else { x.lineWidth = 1.1; x.globalAlpha = .55; x.beginPath(); x.arc(0, 0, 3.6, 0, 7); x.stroke(); }
        x.restore(); });
      x.restore();
      /* ring counts, one pictogram each */
      var cnt = [0, 0, 0, 0, 0]; d.shots.forEach(function(sh){ cnt[sh[2] >= 10 ? 0 : sh[2] >= 5 ? 1 : sh[2] >= 3 ? 2 : sh[2] >= 1 ? 3 : 4]++; });
      ['×10', '×5', '×3', '×1', 'MISS'].forEach(function(t, q){ var Y = 292 + q * 50; box(R - 180, Y, 180, 44, 1.6, q === 0 ? K1 : null); txt(t, R - 168, Y + 27, '700 15px ' + M, 'left', 0, q === 0 ? CR : K1); txt(String(cnt[q]), R - 12, Y + 31, '700 26px ' + M, 'right', -1, q === 0 ? CR : K1); });
      txt('B.', R - 180, 562, '700 24px ' + M, 'left', 0); txt('RINGS', R - 146, 562, '500 9.5px ' + DM, 'left', 1.4);
      var ry = 592; box(L, ry, 190, 62, 1.8); txt('INSPECTOR', L + 10, ry + 17, '400 9px ' + DM, 'left', 1.3); txt(fit(f.tag || '-', 170, '700 20px ' + M), L + 10, ry + 46, '700 20px ' + M, 'left', 0);
      box(L + 198, ry, 152, 62, 1.8); txt('ROUND #', L + 208, ry + 17, '400 9px ' + DM, 'left', 1.3); txt(d.serial ? pad(d.serial, 4) : '····', L + 208, ry + 46, '700 26px ' + M, 'left', -1);
      box(L + 358, ry, R - L - 358, 62, 1.8, K1); txt('ACC', L + 368, ry + 17, '400 9px ' + DM, 'left', 1.3, CR); txt(d.acc + '%', L + 368, ry + 46, '700 22px ' + M, 'left', -1, CR);
      var my = 682; [['CENTER', String(d.bulls)], ['HITS', d.hits + '/' + d.shots.length], ['TIME', '15 S']].forEach(function(r, j){ var X = L + j * 170; box(X, my, 160, 52, 1.6); txt(r[0], X + 10, my + 17, '400 9px ' + DM, 'left', 1.3); txt(r[1], X + 10, my + 42, '700 22px ' + M, 'left', -1); });
      [0, 1, 2].forEach(function(j){ var X = L + 40 + j * 100, Y = 804; x.save(); x.strokeStyle = K1; x.lineWidth = 2.4; x.beginPath(); x.arc(X, Y, 32, 0, 7); x.stroke(); x.restore(); txt(['SS', 'QC', 'OK'][j], X, Y + 8, '700 24px ' + M, 'center', -1); });
      x.save(); x.strokeStyle = K1; x.lineWidth = 2.4; x.beginPath(); x.moveTo(R - 150, 834); x.lineTo(R - 110, 772); x.lineTo(R - 70, 834); x.closePath(); x.stroke(); x.restore(); txt('!', R - 110, 824, '700 34px ' + M, 'center', 0);
      var nx = String((f.next && f.next[1]) || '').split(' ')[0]; txt('NEXT', R - 50, 790, '400 8px ' + DM, 'left', 1); txt(nx || '·', R - 50, 810, '700 18px ' + M, 'left', -.5); txt('PTS', R - 50, 826, '400 8px ' + DM, 'left', 1);
      var yp = H - 98; line(16, yp, W - 16, yp, K1, 1.4, [3, 5]); txt(fit((f.next && f.next[0] && f.pos === 0) ? 'BEAT ' + pad(d.score, 3) : 'BEAT ' + pad(d.score, 3), 250, '700 34px ' + M), L, yp + 50, '700 34px ' + M, 'left', -1); txt('SAWONSAHA.COM · KEEP THIS STUB', L, yp + 72, '400 9px ' + DM, 'left', 1.3);
      var bx = R - 150, bs = (d.serial || 1) * 7919 + d.score; x.fillStyle = K1; for(var b = 0; b < 44; b++){ bs = (bs * 1103515245 + 12345) % 2147483648; var w = 1 + (bs >> 8) % 3; if((bs >> 4) % 3) x.fillRect(bx, yp + 18, w, 44); bx += w + 1.2; }
      txt(pad(d.serial || 0, 4), R, yp + 80, '400 12px ' + M, 'right', 3);
      line(0, H / 2, W, H / 2, 'rgba(0,0,0,.10)', 2); line(0, H / 2 + 2, W, H / 2 + 2, 'rgba(255,230,210,.08)', 1);
      x.restore();
    }
    /* the black plate is the elite level: 100 points (about 6% of rounds) or a clean 30 of 30; the hint to it starts at 50 */
    var BLACK_AT = 100, HINT_AT = 50, RED_AT = 50;
    function isRed(d){ return !isBlack(d) && d.score >= RED_AT; }
    function isBlack(d){ return d.score >= BLACK_AT || !!d.perfect; }
    function drawTk(cv, d, f){
      var blk = isBlack(d);
      cv.classList.toggle('blk', blk);
      var x = cv.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height);
      if(blk) drawTkBlack(cv, d, f); else if(isRed(d)) drawTkRed(cv, d, f); else drawTkPaper(cv, d, f);
      if(window.__rtHolo) window.__rtHolo(blk);
    }

    function keepBest(){}
    function pinLabel(){ rPin.hidden = true; }
    rSave.addEventListener('click', function(){ if(!tk || !rTk.toBlob || previewing) return;
      rTk.toBlob(function(bl){ if(!bl) return; var u = URL.createObjectURL(bl), a = document.createElement('a'); a.download = 'qc-ticket-' + pad(tk.serial || 0, 4) + '-' + pad(tk.score, 3) + '.png'; a.href = u; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(u); }, 4000); }, 'image/png'); });

    /* ---- the gun ---- */
    /* the portrait collects ink stamps: they stay until the page reloads */
    var opv = document.querySelector('.op-v');
    function hole(x, y){
      if(!opv) return;
      var r = opv.getBoundingClientRect();
      if(x < r.left || x > r.right || y < r.top || y > r.bottom) return;
      var h = document.createElement('i'); h.className = 'hole';
      h.style.left = ((x - r.left) / r.width * 100).toFixed(2) + '%';
      h.style.top = ((y - r.top) / r.height * 100).toFixed(2) + '%';
      /* a hit leaves an ink stamp, not damage: one of the sheet's marks, now and then an APPROVED */
      var MARKS = ['m-sel', 'm-awd', 'm-ss', 'm-typ', 'm-brd', 'm-gen', 'm-3d', 'm-loc'];
      h.style.setProperty('--r', (Math.random() * 50 - 25).toFixed(1) + 'deg');
      if(Math.random() < 0.12){ h.className = 'hole word mk'; h.textContent = 'APPROVED'; }
      else h.innerHTML = '<svg viewBox="0 0 32 32"><use href="#' + MARKS[Math.floor(Math.random() * MARKS.length)] + '"/></svg>';
      opv.appendChild(h);
      var all = opv.querySelectorAll('.hole'); if(all.length > 60) all[0].remove();
      opv.classList.remove('hit'); void opv.offsetWidth; opv.classList.add('hit');
    }
    function label(x, y, txt){
      var p = document.createElement('span'); p.className = 'pts mk'; p.textContent = txt;
      p.style.left = x + 'px'; p.style.top = y + 'px'; document.body.appendChild(p);
      setTimeout(function(){ p.remove(); }, 950);
    }
    function eject(x, y){
      if(window.__sfx) __sfx('gun');
      var s = document.createElement('i'); s.className = 'shell'; document.body.appendChild(s);
      var px = x + 18, py = y + 10, vx = 2.5 + Math.random() * 3.5, vy = -(4 + Math.random() * 4),
          a = Math.random() * 180, va = 10 + Math.random() * 12, h = window.innerHeight;
      (function fall(){
        vy += 0.42; px += vx; py += vy; a += va;
        s.style.transform = 'translate(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px) rotate(' + a.toFixed(1) + 'deg)';
        if(py < h + 30) requestAnimationFrame(fall); else s.remove();
      })();
    }
    function tracer(ax, ay, done){
      var w = window.innerWidth, h = window.innerHeight,
          ox = Math.min(w - 20, ax + w * 0.18), oy = h + 40,
          dx = ax - ox, dy = ay - oy, ang = Math.atan2(dy, dx) * 180 / Math.PI,
          s = document.createElement('i'); s.className = 'trc'; document.body.appendChild(s);
      var T = 150, st = performance.now();
      (function fly(now){
        var k = Math.min(1, (now - st) / T), e = 1 - Math.pow(1 - k, 2),
            x = ox + dx * e, y = oy + dy * e, len = 90 * (1 - e) + 10, th = 3.2 * (1 - e) + 1;
        s.style.width = len.toFixed(1) + 'px'; s.style.height = th.toFixed(2) + 'px';
        s.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + ang.toFixed(1) + 'deg) translateX(-100%)';
        if(k < 1) requestAnimationFrame(fly); else { s.remove(); done(); }
      })(st);
    }
    function shoot(){
      if(live){
        if(ammo <= 0){ stop(); return; }
        ammo--; shots++; paintHud();
      } else if(!free){ stop(); return; }
      var spread = Math.min(22, 1.5 + burst * 2.2), climb = Math.min(40, burst * 3.2);
      var ax = mx + (Math.random() - 0.5) * 2 * spread, ay = my - climb + (Math.random() - 0.5) * 2 * spread;
      burst++; if(live && burst > bmax) bmax = burst;
      if(curEl){ curEl.classList.add('kick'); setTimeout(function(){ curEl.classList.remove('kick'); }, 60); }
      eject(mx, my);
      var last = ammo === 0;
      /* score against where the target was when the trigger was pulled: the round takes 150 ms to land and the target keeps moving */
      var fx = tx, fy = ty, d = Math.hypot(ax - fx, ay - fy), pts = d <= 5 ? 10 : d <= 9.5 ? 5 : d <= 17.5 ? 3 : d <= 25.5 ? 1 : 0;
      if(live) hitLog.push([ax - fx, ay - fy, pts]);
      tracer(ax, ay, function(){
        if(pts && live){ ax += tx - fx; ay += ty - fy; }
        var im = document.createElement('i'); im.className = 'imp'; im.style.left = ax + 'px'; im.style.top = ay + 'px'; im.style.setProperty('--r', (Math.random() * 40 - 20).toFixed(1) + 'deg');
        document.body.appendChild(im); setTimeout(function(){ im.remove(); }, 920);
        hole(ax, ay);
        if(!live) return;
        if(pts){
          hits++; score += pts; if(pts === 10) bulls++; paintHud();
          label(ax, ay, pts === 10 ? '+10 CENTER ✓' : '+' + pts);
          tgt.classList.remove('hit'); void tgt.offsetWidth; tgt.classList.add('hit');
        }
        if(last) setTimeout(end, 250);
      });
    }
    function stop(){ clearInterval(firing); firing = 0; burst = 0; free = false; document.documentElement.classList.remove('firing'); }
    document.addEventListener('pointermove', function(e){ mx = e.clientX; my = e.clientY; if(live) ammAt(); });
    document.addEventListener('pointerdown', function(e){
      /* the page only turns into a gun while a target is up; otherwise clicks and text selection stay normal */
      if(e.button !== 0 || e.pointerType !== 'mouse') return;
      var onOp = !!(e.target.closest && e.target.closest('.op-v'));
      if(!live && !onOp) return;
      /* over a link or a button the page stays clickable, unless the shot is aimed at the target itself: then it is a shot, and the click under it is swallowed */
      var onTgt = live && Math.hypot(e.clientX - tx, e.clientY - ty) < 70;
      if(!onOp && !onTgt && e.target.closest && e.target.closest('a, button, input, textarea, video, label, .rpt')) return;
      if(onTgt){ eatClick = true; setTimeout(function(){ eatClick = false; }, 600); }
      free = !live && onOp;
      if(onOp){ var ps = document.getElementById('pass'); if(ps) ps.classList.add('fired'); }
      e.preventDefault();
      mx = e.clientX; my = e.clientY;
      document.documentElement.classList.add('firing');
      shoot(); clearInterval(firing); firing = setInterval(shoot, 95);
    });
    document.addEventListener('pointerup', stop);
    var eatClick = false;
    document.addEventListener('click', function(e){ if(eatClick){ eatClick = false; e.preventDefault(); e.stopPropagation(); } }, true);
    (function(){
      var ps = document.getElementById('pass'), ov = ps && ps.querySelector('.op-v'), at = 0; if(!ov) return;
      ov.addEventListener('pointerenter', function(e){ if(e.pointerType !== 'mouse') return; clearTimeout(at); at = setTimeout(function(){ ps.classList.add('aim'); }, 500); });
      ov.addEventListener('pointerleave', function(){ clearTimeout(at); at = setTimeout(function(){ ps.classList.remove('aim'); }, 2200); });
      /* mouse only: while the photo is on screen and nobody has shot yet, the two hint lines take turns (rub, then label gun) */
      if(window.matchMedia('(hover: hover)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
        var vis = false, alt = 0; try{ new IntersectionObserver(function(en){ vis = en[0].isIntersecting; }, { threshold: .4 }).observe(ps); }catch(err){ vis = true; }
        setInterval(function(){ if(!vis || document.hidden || ps.classList.contains('fired') || ps.classList.contains('aim')) { ps.classList.remove('alt'); return; } alt = alt ? 0 : 1; ps.classList.toggle('alt', !!alt); }, 3600);
      }
    })();
    window.addEventListener('blur', stop);
    document.documentElement.addEventListener('mouseleave', stop);

    if(skips < 2){
      var first = function(){ if(spawned || live) return; spawn(); };
      nextT = setTimeout(first, 15000);
      try{
        var aw = document.getElementById('awards');
        if(aw) new IntersectionObserver(function(en, ob){ en.forEach(function(e){ if(e.isIntersecting){ ob.disconnect(); setTimeout(first, 600); } }); }, { rootMargin: '0px 0px -40% 0px' }).observe(aw);
      }catch(err){}
    }
  })();

  /* ---- copying anything stamps COPIED next to the pointer ---- */
  (function(){
    var px = window.innerWidth / 2, py = window.innerHeight / 2;
    document.addEventListener('pointermove', function(e){ px = e.clientX; py = e.clientY; });
    var cm = document.getElementById('copyMail');
    if(cm) cm.addEventListener('click', function(){
      var done = function(){ cm.textContent = 'COPIED ✓'; setTimeout(function(){ cm.textContent = 'COPY EMAIL'; }, 1600); };
      try{
        navigator.clipboard.writeText('sawon.s907@gmail.com').then(done, function(){ selectMail(); });
      }catch(err){ selectMail(); }
    });
    function selectMail(){
      var m = document.querySelector('.mail'), r = document.createRange();
      r.selectNodeContents(m); var s = getSelection(); s.removeAllRanges(); s.addRange(r);
      cm.textContent = 'SELECTED · COPY IT NOW';
    }
    document.addEventListener('copy', function(){
      var s = document.createElement('span'); s.className = 'copied mk'; s.textContent = 'COPIED ✓';
      s.style.left = Math.min(px + 14, window.innerWidth - 110) + 'px'; s.style.top = Math.max(10, py - 30) + 'px';
      document.body.appendChild(s); setTimeout(function(){ s.remove(); }, 1150);
    });
  })();

  /* ---- achievements: the sheet keeps a tally of the visit and hands out marks ---- */
  (function(){
    var A = [
      ['first', 'FIRST LOOK', 'opened a case', 'm-sel'],
      ['inspector', 'INSPECTOR', 'opened 3 cases', 'm-awd'],
      ['audit', 'FULL AUDIT', 'opened all ' + document.querySelectorAll('.case').length + ' cases', 'm-brd'],
      ['roll', 'END OF ROLL', 'read the whole sheet', 'm-ref'],
      ['shift', 'LONG SHIFT', '5 minutes on the sheet', 'm-loc'],
      ['night', 'NIGHT SHIFT', 'came between 22:00 and 06:00', 'm-sel'],
      ['hand', 'HEAVY HAND', '100 clicks', 'm-gen'],
      ['gun', 'LABEL GUN', 'played the QC point', 'm-loc'],
      ['sharp', 'SHARPSHOOTER', '150+ points at the QC point', 'm-awd'],
      ['seals', 'SEAL COLLECTOR', 'stamped 5 credentials', 'm-awd'],
      ['copy', 'COPYCAT', 'copied something', 'm-ref'],
      ['contact', 'CONTACT MADE', 'took the email address', 'm-ref'],
      ['face', 'FACE CONTROL', 'warmed the ink on the photo', 'm-loc'],
      ['press', 'PRINTED', 'printed a receipt', 'm-ref']
    ];
    var V = window.__visit = { t0: Date.now(), seen: [], clicks: 0, depth: 0, seals: [], got: [], list: A };
    var ac0 = document.getElementById('achCount'); if(ac0) ac0.textContent = '00/' + A.length;

    var box = document.createElement('div'); box.className = 'ach-toasts'; box.setAttribute('aria-live', 'polite'); document.body.appendChild(box);
    function toast(a){
      var t = document.createElement('div'); t.className = 'ach-t mk';

      var oc = document.querySelector('.case.open'); if(oc){ var cs = getComputedStyle(oc), ci = cs.getPropertyValue('--ink').trim(); if(ci){ t.style.setProperty('--ink', ci); t.style.setProperty('--ink-t', (cs.getPropertyValue('--ink-t') || ci).trim() || ci); } }
      t.innerHTML = '<span class="ach-i"><svg class="ic" aria-hidden="true"><use href="#' + a[3] + '"/></svg></span><span><em>' + ('ACHIEVEMENT') + ' · ' + ('0' + V.got.length).slice(-2) + '/' + A.length + '</em><b>' + (a[1]) + '</b><i>' + a[2] + '</i></span>';
      box.appendChild(t); requestAnimationFrame(function(){ requestAnimationFrame(function(){ t.classList.add('in'); }); });
      var gone = false;
      function bye(dx){ if(gone) return; gone = true; t.classList.remove('drag'); t.classList.add('gone'); t.style.transform = 'translateX(' + (dx < 0 ? -130 : 130) + '%)'; setTimeout(function(){ t.remove(); }, 260); }
      /* a toast can be flicked away or tapped: nobody has to wait for it */
      var sx = 0, dx = 0, down = false;
      t.addEventListener('pointerdown', function(e){ down = true; sx = e.clientX; dx = 0; t.classList.add('drag'); try{ t.setPointerCapture(e.pointerId); }catch(err){} });
      t.addEventListener('pointermove', function(e){ if(!down) return; dx = e.clientX - sx; t.style.transform = 'translateX(' + dx + 'px) rotate(' + (dx / 40) + 'deg)'; });
      function up(){ if(!down) return; down = false; if(Math.abs(dx) > 40 || Math.abs(dx) < 6) bye(dx || -1); else { t.classList.remove('drag'); t.style.transform = ''; } }
      t.addEventListener('pointerup', up); t.addEventListener('pointercancel', function(){ down = false; t.classList.remove('drag'); t.style.transform = ''; });
      setTimeout(function(){ if(gone) return; gone = true; t.classList.remove('in'); setTimeout(function(){ t.remove(); }, 450); }, 3400);
      var c = document.getElementById('achCount'); if(c) c.textContent = ('0' + V.got.length).slice(-2) + '/' + A.length;
    }
    window.__ach = function(id){
      if(V.got.indexOf(id) >= 0) return; var a = A.filter(function(x){ return x[0] === id; })[0]; if(!a) return;
      V.got.push(id); toast(a);
    };

    document.querySelectorAll('.case').forEach(function(c){
      var bc = c.querySelector('svg[data-bc]'), ref = bc && bc.getAttribute('data-bc');
      new MutationObserver(function(){
        if(!c.classList.contains('open') || !ref || V.seen.indexOf(ref) >= 0) return;
        V.seen.push(ref); var n = V.seen.length;
        __ach('first'); if(n >= 3) __ach('inspector'); if(n >= document.querySelectorAll('.case').length) __ach('audit');
      }).observe(c, { attributes: true, attributeFilter: ['class'] });
    });
    document.addEventListener('click', function(e){
      V.clicks++; if(V.clicks >= 100) __ach('hand');
      var t = e.target; if(!t || !t.closest) return;

      if(t.closest('#copyMail, a.mail, a[href^="mailto:"]')) __ach('contact');

    }, true);
    document.addEventListener('copy', function(){ __ach('copy'); });
    document.querySelectorAll('.aw-l').forEach(function(r, i){ r.addEventListener('pointerenter', function(){ if(V.seals.indexOf(i) < 0){ V.seals.push(i); if(V.seals.length >= 5) __ach('seals'); } }); });
    /* reading scrollHeight forces a full layout: on a phone, doing it on every scroll event made the glide stutter, so it is measured at most twice a second */
    var dT = 0, docH = 0;
    if('ResizeObserver' in window) new ResizeObserver(function(es){ docH = es[0].contentRect.height; }).observe(document.body);
    window.addEventListener('scroll', function(){ var now = Date.now(); if(now - dT < 500 || !docH) return; dT = now; var h = docH - innerHeight; if(h > 0){ V.depth = Math.max(V.depth, Math.min(1, scrollY / h)); if(V.depth > .985) __ach('roll'); } }, { passive: true });
    var hr = new Date().getHours(); if(hr >= 22 || hr < 6) setTimeout(function(){ __ach('night'); }, 6000);
    setInterval(function(){ if(Date.now() - V.t0 >= 300000) __ach('shift'); }, 5000);
  })();

  /* ---- visitor receipt: what this visit did, printed as a till receipt and stamped by QC ---- */
  (function(){
    var card = document.getElementById('vlCard');
    if(!card) return;
    var V = window.__visit, cases = [].slice.call(document.querySelectorAll('.case')), NAMES = {};
    cases.forEach(function(c){
      var bc = c.querySelector('svg[data-bc]'), ref = bc && bc.getAttribute('data-bc');
      if(ref) NAMES[ref] = (c.getAttribute('aria-label') || ref).replace(/,\s*case$/i, '').replace(/\s+/g, ' ').trim();
    });
    var seen = V.seen;
    /* the old in-place card is retired: the slip now prints in the slot as the page scrolls */
    function p2(n){ return ('0' + n).slice(-2); }
    function esc(t){ return String(t).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function data(){
      var d = new Date(), sec = Math.round((Date.now() - V.t0) / 1000), Y = d.getFullYear();
      var date = p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + '/';
      var lot = String(Y).slice(2) + p2(d.getMonth() + 1) + p2(d.getDate()) + '-' + p2(d.getHours()) + p2(d.getMinutes());
      var pass = seen.length > 0, ng = V.got.length, NA = V.list.length;
      var ach = V.list.filter(function(a){ return V.got.indexOf(a[0]) >= 0; }).map(function(a){ return [true, a[1], 'OK']; });
      if(NA - ng > 0) ach.push([false, ('') + (NA - ng) + (' MORE HIDDEN ON THE SITE'), 'FIND']);
      return {
        lot: lot, code: 'SS-' + lot,
        prod: date + Y, exp: date + (Y + 100), time: p2(d.getHours()) + ':' + p2(d.getMinutes()),
        items: seen.map(function(r){ return [r, NAMES[r] || r]; }),
        stats: [['TIME ON SHEET', p2(Math.floor(sec / 60)) + ':' + p2(sec % 60)], ['SHEET READ', Math.round(V.depth * 100) + '%'], ['CLICKS', String(V.clicks)]],
        total: ['CASES', p2(seen.length) + '/' + p2(cases.length)],
        pass: pass,
        ach: ach, achN: ['ACHIEVEMENTS', ('0' + ng).slice(-2) + '/' + NA],
        st: ng >= NA ? (['MASTER', 'INSPECTOR']) : ng >= 7 ? (['CERT.', 'INSPECTOR']) : pass ? (['QC', 'PASSED']) : (['QUICK', 'LOOK']),
        /* the visit's own fingerprint: the slip's pattern is grown from it, so every visit prints a different one */
        fp: { sec: sec, clicks: V.clicks, cases: seen.length, ach: ng, read: Math.round(V.depth * 100), got: V.got.slice(), time: p2(Math.floor(sec / 60)) + ':' + p2(sec % 60), k: [sec, V.clicks, Math.round(V.depth * 100), seen.join(','), V.got.join(','), V.t0].join('/') },
        tier: ng >= NA ? 2 : ng >= 7 ? 1 : 0,
        ring: 'SAWON SAHA · QUALITY CONTROL · DHAKA · ',
        thx: ['THANK YOU FOR THE VISIT', 'WRITE: SAWON.S907@GMAIL.COM'],
        sec: ['CASES YOU OPENED', 'YOUR VISIT'],
        none: 'NO CASES OPENED · OPEN ONE',
        head: ['VISITOR RECEIPT', 'WHAT YOU DID ON THE SHEET']
      };
    }
    /* the stub hanging out of the printer is the top of the real slip: the visit counts up on it live, the bits stream past */
    var vlTab = document.getElementById('vlTab'), vBits = '';
    for(var bi = 0; bi < 48; bi++) vBits += Math.random() < .5 ? '0' : '1';
    function stub(){
      if(!vlTab || document.hidden) return;
      var D = data(), b = vBits.replace(/(.{4})/g, '$1 ');
      vBits = vBits.slice(1) + (Math.random() < .5 ? '0' : '1');
      vlTab.innerHTML = '<div class="vt-h"><span>VISITOR RECEIPT</span><span>' + D.code + '</span></div>' +
        [D.stats[0], D.stats[1], D.total].map(function(r){ return '<div class="vt-r"><span>' + r[0] + '</span><span>' + r[1] + '</span></div>'; }).join('') +
        '<div class="vt-b">' + b + '</div><div class="vt-more">' + ('↓ keep scrolling, it prints here') + '</div>';
    }
    stub(); setInterval(stub, 1000);
    /* ---- the slip: printed in place as the page scrolls down to it ---- */
    var vlSlot = document.querySelector('.vl-slot'), paper = document.getElementById('vlPaper'), pin = document.getElementById('vlPin'), frame = document.getElementById('vlFrame'),
        done = document.getElementById('vlDone'), why = document.getElementById('vlWhy'), nameIn = document.getElementById('vlName'), mouth = document.querySelector('.vl-mouth'),
        ready = false, Hd = 0, shown = 0, reach = 0, printed = false, started = false, lastT = 0, lastStep = -1, sent = false;
    try{ nameIn.value = localStorage.getItem('ss-name') || ''; }catch(err){}

    var DXON = false; try{ DXON = localStorage.getItem('ss-dx-on') === '1'; }catch(err){}

    var sty = 0, sw = 760;
    function send(m){ m.ss = 'slip'; try{ frame.contentWindow.postMessage(m, '*'); }catch(err){} }

  /* a profession heats up under the cursor like the ribbon: the longer it is rubbed or held, the more of it turns red, then it cools in patches */
  function chipHeat(b){
    var cv = null, x = null, hm = document.createElement('canvas'), hx = hm.getContext('2d'), W = 0, H = 0, D = 1, last = null, warm = 0, raf = 0, over = false;
    var root = getComputedStyle(document.documentElement), INKC = (root.getPropertyValue('--ink') || '').trim() || '#C8271F', PAP = '#F5F3EE';
    function ensure(){ if(cv && cv.parentNode === b) return; cv = document.createElement('canvas'); cv.className = 'hc'; cv.setAttribute('aria-hidden', 'true'); b.appendChild(cv); x = cv.getContext('2d'); W = 0; }
    function size(){ var r = b.getBoundingClientRect(); D = Math.min(2, window.devicePixelRatio || 1); var w = Math.max(2, Math.round(r.width * D)), h = Math.max(2, Math.round(r.height * D)); if(w === W && h === H) return; W = cv.width = w; H = cv.height = h; hm.width = Math.ceil(w / 3); hm.height = Math.ceil(h / 3); }
    function blob(fx, fy, a){ var w = hm.width, h = hm.height, R = h * .95, X = fx * w, Y = fy * h, g = hx.createRadialGradient(X, Y, 0, X, Y, R);
      g.addColorStop(0, 'rgba(0,0,0,' + a + ')'); g.addColorStop(.6, 'rgba(0,0,0,' + (a * .45) + ')'); g.addColorStop(1, 'rgba(0,0,0,0)'); hx.fillStyle = g; hx.fillRect(X - R, Y - R, R * 2, R * 2); }
    function txt(){ for(var n = b.firstChild; n; n = n.nextSibling) if(n.nodeType === 3 && n.nodeValue.trim()) return n; return null; }
    function paint(){ if(!x) return; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H); x.fillStyle = INKC; x.fillRect(0, 0, W, H);
      var tn = txt(); if(tn){ var cs = getComputedStyle(b), fs = parseFloat(cs.fontSize) * D, ls = (parseFloat(cs.letterSpacing) || 0) * D, s = tn.nodeValue; if(cs.textTransform === 'uppercase') s = s.toUpperCase();
        var rg = document.createRange(); rg.selectNodeContents(tn); var tr = rg.getBoundingClientRect(), br = b.getBoundingClientRect();
        x.font = cs.fontWeight + ' ' + fs + 'px ' + cs.fontFamily; x.fillStyle = PAP; x.textBaseline = 'middle'; var adv = x.measureText('M').width + ls, x0 = (tr.left - br.left) * D, y0 = (tr.top - br.top + tr.height / 2) * D;
        for(var i = 0; i < s.length; i++) x.fillText(s[i], x0 + i * adv, y0); }
      x.globalCompositeOperation = 'destination-in'; x.drawImage(hm, 0, 0, W, H); x.globalCompositeOperation = 'source-over'; }
    function tick(){ raf = 0;
      if(over && last){ blob(last[0], last[1], .035); warm = 90; }
      else if(warm > 0){ warm--; if(warm < 70){ hx.globalCompositeOperation = 'destination-out'; hx.fillStyle = 'rgba(0,0,0,.05)'; hx.fillRect(0, 0, hm.width, hm.height);
        for(var i = 0; i < 3; i++){ var px = Math.random(), py = Math.random(); blob(px, py, .3); } hx.globalCompositeOperation = 'source-over'; } }
      paint(); if(over || warm > 0) raf = requestAnimationFrame(tick); }
    function go(){ if(!raf) raf = requestAnimationFrame(tick); }
    b.addEventListener('pointerenter', function(e){ if(e.pointerType !== 'mouse') return; ensure(); size(); over = true; last = null; go(); });
    b.addEventListener('pointermove', function(e){ if(e.pointerType !== 'mouse') return; ensure(); size(); var r = b.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
      if(last){ var dx = fx - last[0], dy = fy - last[1], n = Math.min(10, Math.ceil(Math.hypot(dx * r.width, dy * r.height) / 5)); for(var i = 1; i <= n; i++) blob(last[0] + dx * i / n, last[1] + dy * i / n, .09); } else blob(fx, fy, .09);
      last = [fx, fy]; over = true; go(); });
    b.addEventListener('pointerleave', function(){ over = false; last = null; warm = Math.max(warm, 90); go(); });
  }
    var WHOS = [['owner', 'Business owner'], ['marketing', 'Marketing manager'], ['agency', 'Agency'], ['dev', 'Developer'], ['seo', 'SEO specialist'], ['hr', 'Recruiter'], ['look', 'Just looking'], ['other', 'Other ✎']];
    var WHO = ''; try{ WHO = localStorage.getItem('ss-who') || ''; if(!WHOS.some(function(w){ return w[0] === WHO; })) WHO = ''; }catch(err){}
    var whoEl = document.getElementById('vlWho'), roleIn = document.getElementById('vlRole');
    try{ var rr0 = localStorage.getItem('ss-role-other'); if(rr0) roleIn.value = rr0; }catch(err){}
    WHOS.forEach(function(w){ var b = document.createElement('button'); b.type = 'button'; b.dataset.k = w[0]; b.textContent = w[1]; b.setAttribute('aria-pressed', w[0] === WHO ? 'true' : 'false');
      var hxy = function(e){ if(b.getAttribute('aria-pressed') === 'true') return; var r = b.getBoundingClientRect(); b.style.setProperty('--hx', (e.clientX - r.left) + 'px'); b.style.setProperty('--hy', (e.clientY - r.top) + 'px'); };
      chipHeat(b);
      b.addEventListener('click', function(){ WHO = WHO === w[0] ? '' : w[0]; if(WHO && window.__ssT){ __ssT('slip:who:' + WHO); if(__ssOnce('slip:who')) __ssT('slip:who'); } try{ localStorage.setItem('ss-who', WHO); }catch(err){} whoEl.querySelectorAll('button').forEach(function(x){ x.setAttribute('aria-pressed', x.dataset.k === WHO ? 'true' : 'false'); }); roleIn.hidden = WHO !== 'other'; if(WHO === 'other') roleIn.focus();

        if(printed && DXON && WHO && WHO !== 'other' && nameIn.value.trim()) window.__dxStart(nameIn.value.trim()); }); whoEl.appendChild(b); });
    roleIn.hidden = WHO !== 'other';
    roleIn.addEventListener('input', function(){ try{ localStorage.setItem('ss-role-other', roleIn.value.trim()); }catch(err){} });
    function guest(){ var w = WHOS.filter(function(x){ return x[0] === WHO; })[0], r = WHO === 'other' ? roleIn.value.trim() : w ? w[1] : ''; return { name: nameIn.value.trim() || 'Guest', role: DXON && r ? r : 'Sheet visitor' }; }
    var fpLock = null;
    function full(){ var D = data(), g = guest(); if(started){ if(!fpLock) fpLock = D.fp; D.fp = fpLock; } send({ visit: D, name: g.name, role: g.role, stamped: printed, face: DXON }); sent = true; }
    window.addEventListener('message', function(e){
      if(e.source !== frame.contentWindow) return; var m = e.data || {};
      if(m.ss === 'ready'){ ready = true; full(); }

      if(m.ss === 'size'){ sty = m.ty || 0; sw = m.w || 760; var w = paper.clientWidth || 360; Hd = Math.round(w * m.h / m.w); frame.style.height = Hd + 'px'; vlSlot.style.minHeight = (Hd + 4) + 'px'; if(started) reach = Hd; if(printed) shown = Hd; }
    });

    setTimeout(function(){ if(!frame.getAttribute('src')) frame.src = '/receipt/index.html'; }, 4000);
    new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting && !frame.getAttribute('src')){ frame.src = '/receipt/index.html'; } }); }, { rootMargin: '150% 0px' }).observe(document.getElementById('vl'));
    function finish(){
      printed = true; send({ stamped: true }); if(window.__sfx) __sfx('stamp', 1); if(window.__ach) __ach('press');

      done.hidden = false; why.hidden = true;
      var dh = done.querySelector('.vl-dh'); if(dh && DXON) dh.textContent = 'YOUR PERSONAL RECEIPT';
    }
    (function loop(t){
      requestAnimationFrame(loop);
      var dt = Math.min(64, t - (lastT || t)); lastT = t;
      if(!ready || !Hd) return;
      if(!sent) full();
      var r = mouth.getBoundingClientRect(); if(r.top > innerHeight * 1.2 || r.bottom < -Hd) return;
      /* the printer starts as soon as it comes into view and runs the whole slip out by itself, like a real one */
      if(!started && r.top < innerHeight * .88){ started = true; reach = Hd; full(); }
      if(!started) return;

      shown = Math.min(reach, shown + dt * .55); var stp = Math.floor(shown / 12), y = stp * 12;
      if(y > 36) vlSlot.classList.add('printing');
      if(shown >= Hd - .5) y = Hd;
      paper.style.height = y + 'px'; pin.style.transform = 'translateY(' + (y - Hd) + 'px)';
      if(stp !== lastStep){ lastStep = stp; if(stp % 2 === 0 && window.__sfx && y > 0 && y < Hd) __sfx('tick', stp % 4); }
      if(!printed && y >= Hd) finish();
    })(0);
    window.__dxStart = function(nm){
      DXON = true; nameIn.value = nm; try{ localStorage.setItem('ss-name', nm); localStorage.setItem('ss-dx-on', '1'); }catch(err){}
      if(printed){ printed = false; started = false; reach = 0; shown = 0; lastStep = -1; done.hidden = true; why.hidden = false; vlSlot.classList.remove('printing'); }
      if(!frame.getAttribute('src')) frame.src = '/receipt/index.html';
      if(ready) full();
      try{ window.dispatchEvent(new CustomEvent('ss-dx', { detail: nm })); }catch(err){}
    };
    window.__dxState = function(){ return { printed: printed, top: mouth.getBoundingClientRect().top + scrollY }; };
    var nmT = 0; nameIn.addEventListener('input', function(){ if(nameIn.value.trim() && window.__ssOnce && __ssOnce('slip:name')) __ssT('slip:name'); clearTimeout(nmT); nmT = setTimeout(function(){ try{ localStorage.setItem('ss-name', nameIn.value.trim()); }catch(err){} send(guest()); }, 220); });
    document.getElementById('vlSave2').addEventListener('click', function(){ send({ save: true }); if(window.__ssT) __ssT('slip:save'); });

    var inStrip = false;
    function stripAt(x, y){ if(!sty || !printed) return null; var r = frame.getBoundingClientRect(), k = r.width / sw, L = r.left + 70 * k, T = r.top + sty * k, W2 = 620 * k, H2 = 66 * k;
      if(x < L || x > L + W2 || y < T || y > T + H2) return null; return [(x - L) / W2, (y - T) / H2]; }
    function rubAt(x, y){ var f = stripAt(x, y); if(f){ inStrip = true; send({ rub: f }); return true; } if(inStrip){ inStrip = false; send({ lift: 1 }); } return false; }
    paper.addEventListener('mousemove', function(e){ rubAt(e.clientX, e.clientY); });
    paper.addEventListener('mouseleave', function(){ if(inStrip){ inStrip = false; send({ lift: 1 }); } });
    paper.addEventListener('touchmove', function(e){ var t = e.touches[0]; if(rubAt(t.clientX, t.clientY)) e.preventDefault(); }, { passive: false });
    paper.addEventListener('touchend', function(){ if(inStrip){ inStrip = false; send({ lift: 1 }); } });
    /* a sent brief reprints the slip as the order's receipt, right here */
    document.querySelectorAll('.vl-opt').forEach(function(a){ a.addEventListener('click', function(e){ e.preventDefault(); var v = (document.getElementById('vlName').value || '').trim(); try{ localStorage.setItem('ss-name', v); }catch(err){}

      e.stopPropagation(); if(!v){ nameIn.focus(); nameIn.classList.remove('need'); void nameIn.offsetWidth; nameIn.classList.add('need'); return; }
        if(!WHO || (WHO === 'other' && !roleIn.value.trim())){ whoEl.classList.remove('need'); void whoEl.offsetWidth; whoEl.classList.add('need'); if(WHO === 'other') roleIn.focus(); return; }
        window.__dxStart(v); a.blur(); }, true); });

  })();

  /* ---- staff pass: the portrait video printed in red ink, a loupe for the real footage, a swing on the lanyard ---- */
  (function(){
    var pass = document.getElementById('pass'); if(!pass) return;
    var card = pass.querySelector('.pass-card'), box = pass.querySelector('.op-v'), vid = box.querySelector('video'), cv = box.querySelector('.op-ht');
    if(window.__bc) window.__bc(pass.querySelector('.pass-bc svg'), 'SS-0001');
    /* the photo is printed in one ink: shadows become red, highlights stay paper. It is inked once and then only moved,
       so the first screen scrolls freely; the film underneath stays in colour and shows where the ink has been warmed away */
    var ctx = cv.getContext('2d'), N = 560, NH = N, vis = false, last = 0, cX = 0, cY = 0, cW = 1, cH = 1, print = null, S = 900;
    function fit(){
      var b = box.getBoundingClientRect(); if(!b.width || !b.height) return;
      NH = Math.round(N * b.height / b.width); cv.width = N; cv.height = NH;
      if(print) paint(); else { ctx.fillStyle = '#D52D29'; ctx.fillRect(0, 0, N, NH); }
    }
    var photo = new Image(); photo.onload = function(){
      var c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), P = [245, 243, 238], I = [213, 45, 41], L = []; c.width = c.height = S; g.drawImage(photo, 0, 0, S, S);
      for(var i = 0; i < 256; i++){ var l = Math.min(1, Math.max(0, (Math.pow(i / 255, .8) - .08) * 1.28)); L[i] = [I[0] + (P[0] - I[0]) * l, I[1] + (P[1] - I[1]) * l, I[2] + (P[2] - I[2]) * l]; }
      try{ var im = g.getImageData(0, 0, S, S), px = im.data; for(var k = 0; k < px.length; k += 4){ var v = L[(px[k] * 77 + px[k + 1] * 151 + px[k + 2] * 28) >> 8]; px[k] = v[0]; px[k + 1] = v[1]; px[k + 2] = v[2]; } g.putImageData(im, 0, 0); }
      catch(err){ cv.style.display = 'none'; return; }
      print = c; box.classList.add('inked'); paint();
    }; photo.src = vid.getAttribute('poster');
    /* the same slow zoom as the film (six seconds, 1 to 1.06), so the ink and the colour below line up */
    function paint(){
      var ar = N / NH; if(ar < 1){ cH = 1; cW = ar; cX = (1 - cW) / 2; cY = 0; } else { cW = 1; cH = 1 / ar; cX = 0; cY = (1 - cH) / 2; }
      var z = 1.03 - .03 * Math.cos(Math.PI * 2 * (vid.currentTime || 0) / 6), o = 1 - 1 / z;
      ctx.drawImage(print, (o / 2 + cX / z) * S, (o * .36 + cY / z) * S, cW / z * S, cH / z * S, 0, 0, N, NH);
    }
    fit(); if('ResizeObserver' in window) new ResizeObserver(fit).observe(box);
    function frame(t){
      if(!vis) return;
      requestAnimationFrame(frame);
      if(t - last < 40 || !print) return; last = t;
      if(document.querySelector('.case.open')){ if(!vid.paused) vid.pause(); return; }
      if(vid.paused) go();
      paint(); heat();
    }
    var hc = document.createElement('canvas'), hx = hc.getContext('2d'), HN = 64, warm = 0, lastP = null;
    hc.width = hc.height = HN;
    function blob(fx, fy, a){
      var r = HN * .22, g = hx.createRadialGradient(fx * HN, fy * HN, 0, fx * HN, fy * HN, r);
      g.addColorStop(0, 'rgba(0,0,0,' + a + ')'); g.addColorStop(.55, 'rgba(0,0,0,' + (a * .55) + ')'); g.addColorStop(1, 'rgba(0,0,0,0)');
      hx.fillStyle = g; hx.fillRect(fx * HN - r, fy * HN - r, r * 2, r * 2);
    }
    function warmAt(fx, fy){
      if(lastP){ var dx = fx - lastP[0], dy = fy - lastP[1], d = Math.hypot(dx, dy), n = Math.min(12, Math.ceil(d / .025)); for(var i = 1; i <= n; i++) blob(lastP[0] + dx * i / n, lastP[1] + dy * i / n, .3); }
      else blob(fx, fy, .3);
      lastP = [fx, fy]; warm = 90; box.classList.add('hot');
      if(!vis) return;
    }
    function heat(){
      if(warm <= 0) return; warm--;
      hx.globalCompositeOperation = 'destination-out'; hx.fillStyle = 'rgba(0,0,0,.028)'; hx.fillRect(0, 0, HN, HN); hx.globalCompositeOperation = 'source-over';
      ctx.globalCompositeOperation = 'destination-out'; ctx.drawImage(hc, 0, 0, N, NH); ctx.globalCompositeOperation = 'source-over';
    }
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    /* the film is started by hand as well: iPhone can hold back muted autoplay until the first gesture, so every early touch or scroll nudges it */
    vid.muted = true; vid.setAttribute('muted', ''); vid.playsInline = true;
    function go(){ if(vid.paused && vis){ var pr = vid.play(); if(pr && pr.catch) pr.catch(function(){}); } }
    ['touchstart', 'pointerdown', 'scroll', 'keydown'].forEach(function(ev){ addEventListener(ev, go, { passive: true }); });
    vid.addEventListener('canplay', go); document.addEventListener('visibilitychange', function(){ if(!document.hidden) go(); });
    if('IntersectionObserver' in window) new IntersectionObserver(function(es){ vis = es[0].isIntersecting; if(vis){ go(); requestAnimationFrame(frame); } }).observe(box);
    else { vis = true; go(); requestAnimationFrame(frame); }
    /* loupe + face control */
    var hold = 0, done = false;
    function stamp(){ if(done) return; done = true; pass.classList.add('ok'); if(window.__ach) __ach('face'); }
    function at(cx, cy){ var r = cv.getBoundingClientRect(); return [(cx - r.left) / r.width, (cy - r.top) / r.height]; }
    box.addEventListener('touchstart', function(e){ lastP = null; var f = at(e.touches[0].clientX, e.touches[0].clientY); warmAt(f[0], f[1]); }, { passive: true });
    box.addEventListener('touchmove', function(e){ var f = at(e.touches[0].clientX, e.touches[0].clientY); if(f[0] >= 0 && f[0] <= 1 && f[1] >= 0 && f[1] <= 1) warmAt(f[0], f[1]); }, { passive: true });
    box.addEventListener('pointermove', function(e){
      if(e.pointerType === 'touch') return;
      var f = at(e.clientX, e.clientY), fx = f[0], fy = f[1];
      warmAt(fx, fy);
      var onFace = fx > .32 && fx < .68 && fy > .12 && fy < .58;
      if(onFace && !hold && !done) hold = setTimeout(stamp, 700);
      if(!onFace && hold){ clearTimeout(hold); hold = 0; }
    });
    box.addEventListener('pointerleave', function(){ lastP = null; if(hold){ clearTimeout(hold); hold = 0; } });
    box.addEventListener('click', function(e){ if(e.pointerType === 'touch' || window.matchMedia('(hover: none)').matches) stamp(); });
    /* the pass hangs on its strap and swings toward the cursor, then settles */
    if(reduce || !window.matchMedia('(hover: hover)').matches) return;
    var tx = 0, ty = 0, rx = 0, ry = 0, vx = 0, vy = 0, run = false;
    document.addEventListener('pointermove', function(e){
      var r = card.getBoundingClientRect(); if(r.bottom < -100 || r.top > innerHeight + 100) return;
      tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 500));
      ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 500));
      if(!run){ run = true; requestAnimationFrame(sw); }
    }, { passive: true });
    function sw(){
      vx += (tx * 2.6 - ry) * .045; vy += (-ty * 1.6 - rx) * .045; vx *= .74; vy *= .74; ry += vx; rx += vy;
      card.style.setProperty('--ry', ry.toFixed(2) + 'deg'); card.style.setProperty('--rx', rx.toFixed(2) + 'deg'); card.style.setProperty('--rz', (-ry * .15).toFixed(2) + 'deg');
      if(Math.abs(vx) + Math.abs(vy) > .01 || Math.abs(tx * 2.6 - ry) > .03) requestAnimationFrame(sw); else run = false;
    }
  })();

  /* ---- phones: the pass swings on its long strap — from scrolling, from a tap, and from shaking the phone ---- */
  (function(){
    var pass = document.getElementById('pass');
    if(!pass || reduce) return;
    pass.classList.add('pend');
    var a = 0, v = 0, run = false, lastY = scrollY;

    var vis = true; new IntersectionObserver(function(es){ vis = es[0].isIntersecting; }).observe(pass);
    function seen(){ return vis; }
    function kick(f){ v += f; if(!run){ run = true; requestAnimationFrame(step); } }
    /* only a touch, a click or a shake swings it; the swing is written straight onto the element and stops when it settles */
    function step(){
      v += -a * .012; v *= .955; a += v; a = Math.max(-1.6, Math.min(1.6, a));
      if(Math.abs(v) > .002 || Math.abs(a) > .01){ pass.style.transform = 'rotate(' + a.toFixed(3) + 'deg)'; requestAnimationFrame(step); }
      else { run = false; a = v = 0; pass.style.transform = ''; }
    }

    window.__motionAsk = function(){};
    pass.addEventListener('pointerdown', function(e){ if(e.pointerType === 'mouse'){ var r = pass.getBoundingClientRect(); kick(e.clientX < r.left + r.width / 2 ? .05 : -.05); } });
    var px = null;
    pass.addEventListener('touchstart', function(e){ px = e.touches[0].clientX; kick(e.touches[0].clientX < innerWidth / 2 ? .07 : -.07); }, { passive: true });
    pass.addEventListener('touchmove', function(e){ var x = e.touches[0].clientX; if(px !== null){ kick(Math.max(-.05, Math.min(.05, -(x - px) * .003))); } px = x; }, { passive: true });

  })();

  /* ---- phones: once the finger lets go inside an ink scene, the page glides through it on its own ---- */
  (function(){
    if(reduce || LITE || !window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;
    var els = [].slice.call(document.querySelectorAll('.strike')); if(!els.length) return;
    var touching = false, anim = 0, idle = 0, lastY = scrollY, dir = 1, dragged = false;
    function stop(){ if(anim){ cancelAnimationFrame(anim); anim = 0; document.documentElement.style.scrollBehavior = ''; } }
    function glide(to){
      var from = scrollY, d = to - from, t0 = performance.now(), T = Math.min(2600, Math.max(900, Math.abs(d) / innerHeight * 900)), de = document.documentElement;
      /* html has scroll-behavior:smooth: every per-frame jump would start its own smooth scroll and stall, so switch it off while gliding */
      de.style.scrollBehavior = 'auto';
      (function f(t){ var k = Math.min(1, ((t || t0) - t0) / T), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        window.scrollTo({ top: from + d * e, left: 0, behavior: 'instant' });
        if(k < 1) anim = requestAnimationFrame(f); else { anim = 0; de.style.scrollBehavior = ''; } })();
    }
    function check(){
      /* only after the reader's own swipe: a tap on a menu link must land where the link points */
      if(touching || anim || !dragged) return;
      for(var i = 0; i < els.length; i++){
        var el = els[i], r = el.getBoundingClientRect(), span = el.offsetHeight - innerHeight; if(span <= 0) continue;
        var p = -r.top / span;
        /* start as soon as the scene's top reaches the middle of the screen, not only once it is pinned */
        if(dir > 0 ? (r.top < innerHeight * .5 && p < 0.97) : (p > 0.03 && p < 0.97)){ glide(dir > 0 ? (el.classList.contains('strike--out') ? scrollY + r.bottom - 64 : scrollY + r.top + span + 2) : scrollY + r.top - 2); return; }
      }
    }
    addEventListener('touchstart', function(){ touching = true; dragged = false; stop(); }, { passive: true });
    addEventListener('touchmove', function(){ dragged = true; }, { passive: true });
    if('onscrollend' in window) addEventListener('scrollend', function(){ if(!anim && !touching){ clearTimeout(idle); check(); } });
    addEventListener('touchend', function(){ touching = false; clearTimeout(idle); idle = setTimeout(check, 160); }, { passive: true });
    addEventListener('scroll', function(){ var y = scrollY; if(!anim && Math.abs(y - lastY) > 2) dir = y > lastY ? 1 : -1; lastY = y; if(anim) return; clearTimeout(idle); idle = setTimeout(check, 160); }, { passive: true });
  })();

  (function(){
    var w = document.querySelector('.cvd-w'), card = w && w.querySelector('.cvd'); if(!card) return;
    var art = card.querySelector('.cvd-art img'); if(!art) return;
    var im = new Image(); im.onload = function(){
      var C = 60, R = 66, cv = document.createElement('canvas'), S = 4; cv.width = C * S; cv.height = R * S; cv.setAttribute('aria-hidden', 'true');
      var o = document.createElement('canvas'); o.width = C; o.height = R; var ox = o.getContext('2d'); ox.drawImage(im, 0, 0, C, R); var d = ox.getImageData(0, 0, C, R).data;
      var x = cv.getContext('2d'), col = getComputedStyle(card).color, rnd = 7; x.fillStyle = col; x.font = '500 ' + (S * 1.15) + 'px "DM Mono", monospace'; x.textAlign = 'center'; x.textBaseline = 'middle';
      for(var j = 0; j < R; j++) for(var i = 0; i < C; i++){ var v = 1 - (d[(j * C + i) * 4] / 255); if(v < .14) continue; rnd = (rnd * 16807) % 2147483647; x.globalAlpha = .15 + v * .85; x.fillText(v > .55 ? '0' : '1', i * S + S / 2, j * S + S / 2); }
      art.replaceWith(cv);
    }; im.src = '/media/faces/sawon-saha.jpg';
  })();

  /* ---- the CV card prints out of its slot once, then takes an ISSUED stamp when downloaded ---- */
  (function(){
    var w = document.querySelector('.cvd-w'); if(!w) return;
    var card = w.querySelector('.cvd');
    w.querySelectorAll('.cvd-h, .cvd-r, .cvd-b, .cvd-s').forEach(function(el, i){ el.style.setProperty('--i', i); });
    var dl = w.querySelector('.cvd-b');
    if(dl) dl.addEventListener('click', function(){ card.classList.remove('got'); void card.offsetWidth; card.classList.add('got'); if(window.__sfx) setTimeout(function(){ __sfx('stamp', .8); }, 60); });
    if(reduce || !('IntersectionObserver' in window)) return;
    /* rows are hidden and shown one by one from script, so every browser ends on the full card */
    var rows = [].slice.call(w.querySelectorAll('.cvd-h, .cvd-r, .cvd-b, .cvd-s'));
    w.classList.add('wait'); rows.forEach(function(r){ r.classList.add('hid'); });
    function show(){ w.classList.remove('wait'); rows.forEach(function(r){ r.classList.remove('hid'); }); }
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){
      if(!e.isIntersecting) return; io.disconnect();
      requestAnimationFrame(function(){ w.classList.remove('wait'); });
      rows.forEach(function(r, i){ setTimeout(function(){ r.classList.remove('hid'); if(window.__sfx) __sfx('tick', i); }, 300 + i * 90); });
      setTimeout(show, 300 + rows.length * 90 + 200);
      if(window.__sfx){ __sfx('printer', 1.1); }
    }); }, { threshold: .2 });
    setTimeout(function(){ if(w.classList.contains('wait') && w.getBoundingClientRect().top < innerHeight) show(); }, 4000);
    io.observe(w);
  })();

  /* ---- sound: off by default. Every sound is synthesised here (no files): a print shop, not music.
         Ticks of a print head, paper feed, a drop of ink, a rubber stamp, a thermal printer, a loupe ratchet ---- */
  (function(){
    var on = false, ctx = null, master = null, noise = null;
    try{ on = localStorage.getItem('ss-sound') === 'on'; }catch(err){}
    var btn = document.getElementById('sndBtn');
    function init(){
      if(ctx) return true;
      var AC = window.AudioContext || window.webkitAudioContext; if(!AC) return false;
      ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.55;
      var comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination);
      var n = ctx.sampleRate * 1.5; noise = ctx.createBuffer(1, n, ctx.sampleRate); var d = noise.getChannelData(0);
      for(var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      return true;
    }
    window.__sndSet = function(v){ on = !!v; try{ localStorage.setItem('ss-sound', on ? 'on' : 'off'); localStorage.setItem('ss-snd-q', '1'); }catch(err){} if(on && init()){ if(ctx.state === 'suspended') ctx.resume(); S.stamp(.7); } paint(); };
    function paint(){ if(!btn) return; btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', on ? 'true' : 'false'); var t = btn.querySelector('.snd-t'); if(t) t.textContent = on ? 'ON' : 'OFF'; }
    paint();

    if(btn) btn.addEventListener('click', function(){
      on = !on; try{ localStorage.setItem('ss-sound', on ? 'on' : 'off'); }catch(err){}
      if(on && init()){ if(ctx.state === 'suspended') ctx.resume(); S.stamp(.6); }
      paint();
    });

    document.addEventListener('pointerdown', function(){ if(on && init() && ctx.state === 'suspended') ctx.resume(); }, { capture: true, passive: true });
    document.addEventListener('keydown', function(){ if(on && init() && ctx.state === 'suspended') ctx.resume(); }, true);
    function env(g, t, a, peak, d){ g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
    function nz(t, dur, type, f, q, peak, a){
      var s = ctx.createBufferSource(); s.buffer = noise; var fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q || 1;
      var g = ctx.createGain(); env(g, t, a || .002, peak, dur); s.connect(fl); fl.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + dur + .05); return g;
    }
    function tone(t, type, f0, f1, dur, peak){
      var o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); if(f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      var g = ctx.createGain(); env(g, t, .003, peak, dur); o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .05);
    }
    var last = {};
    function ok(name, gap){ if(!on || !init() || ctx.state === 'closed') return false; if(ctx.state === 'suspended') ctx.resume(); var n = ctx.currentTime; if(last[name] && n - last[name] < (gap || 0)) return false; last[name] = n; return true; }
    var S = {
      click: function(v){ if(!ok('click', .04)) return; var t = ctx.currentTime; tone(t, 'square', v ? 900 : 1300, v ? 500 : 700, .03, .07); nz(t, .025, 'bandpass', 3200, 1.2, .1); },
      tick: function(k){ if(!ok('tick', .03)) return; var t = ctx.currentTime; tone(t, 'square', 1700 + (k || 0) * 70, 0, .025, .05); nz(t, .02, 'highpass', 5000, .7, .05); },
      feed: function(){ if(!ok('feed', .3)) return; var t = ctx.currentTime, g = nz(t, .42, 'bandpass', 1400, .8, .12, .05); },
      drop: function(){ if(!ok('drop', .5)) return; var t = ctx.currentTime; tone(t, 'sine', 1100, 170, .14, .22); nz(t + .02, .05, 'lowpass', 900, 1, .06); },
      swell: function(){ if(!ok('swell', 1.5)) return; var t = ctx.currentTime; tone(t, 'sine', 48, 62, 1.3, .2); nz(t, 1.1, 'lowpass', 260, .7, .09, .5); },
      /* ink strands: dry crackle of a drawn line, a few tiny pops at random pitch */
      crackle: function(v){ if(!ok('crackle', .03)) return; v = v || .6; var t = ctx.currentTime, r = Math.random;
        nz(t, .006 + r() * .01, 'bandpass', 2200 + r() * 3600, 2.2, .07 * v); nz(t + .01 + r() * .02, .005, 'highpass', 4200, 1, .045 * v); if(r() < .35) nz(t + .03 + r() * .02, .004, 'bandpass', 1500 + r() * 900, 3, .04 * v); },
      /* a bolt lands: a short electric crack over a soft low thump */
      snap: function(){ if(!ok('snap', .12)) return; var t = ctx.currentTime; nz(t, .045, 'highpass', 2400, .8, .16); nz(t + .005, .09, 'bandpass', 900, .9, .06); tone(t, 'sine', 120, 50, .12, .12); },
      ratchet: function(){ if(!ok('ratchet', .045)) return; var t = ctx.currentTime; nz(t, .012, 'highpass', 3800, 1.2, .14); tone(t, 'square', 2600, 0, .01, .02); },
      stamp: function(v){ if(!ok('stamp', .08)) return; v = v || 1; var t = ctx.currentTime; tone(t, 'sine', 150, 46, .16, .45 * v); nz(t, .07, 'lowpass', 520, .8, .32 * v); nz(t, .02, 'bandpass', 2200, 1, .05 * v); },
      printer: function(dur){ if(!ok('printer', .5)) return; var t = ctx.currentTime; dur = dur || 1.9;
        var s = ctx.createBufferSource(); s.buffer = noise; s.loop = true; var fl = ctx.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = 2600; fl.Q.value = 1.4;
        var g = ctx.createGain(); g.gain.value = 0; var lfo = ctx.createOscillator(); lfo.type = 'square'; lfo.frequency.value = 7.4; var lg = ctx.createGain(); lg.gain.value = .05;
        lfo.connect(lg); lg.connect(g.gain); var base = ctx.createConstantSource ? ctx.createConstantSource() : null;
        if(base){ base.offset.value = .05; base.connect(g.gain); base.start(t); base.stop(t + dur); }
        s.connect(fl); fl.connect(g); g.connect(master); s.start(t); lfo.start(t); s.stop(t + dur); lfo.stop(t + dur);
        tone(t, 'sawtooth', 95, 0, dur, .015); },
      gun: function(){ if(!ok('gun', .04)) return; var t = ctx.currentTime; nz(t, .03, 'highpass', 2000, 1, .25); tone(t, 'square', 420, 120, .05, .08); },
      ding: function(){ if(!ok('ding', .3)) return; var t = ctx.currentTime; tone(t, 'sine', 1320, 0, .25, .07); tone(t + .08, 'sine', 1760, 0, .35, .06); }
    };
    window.__sfx = function(n, a){ try{ if(S[n]) S[n](a); }catch(err){ window.__sfxErr = n + ': ' + err.message; } };

    document.querySelectorAll('#work .job').forEach(function(j, i){ j.addEventListener('pointerenter', function(e){ if(e.pointerType !== 'touch') S.tick(i); }); });

    var LIVE = '.line.wd, a, button, [role="tab"], [role="button"], .flow .br, .aw-l, .key, .stamp span, .vl-slot, .op-v, .case-fig, .hero-pass, summary, label, input, select';
    document.addEventListener('pointerdown', function(e){
      var t = e.target && e.target.closest ? e.target.closest(LIVE) : null;
      if(!t || t.id === 'sndBtn') return;
      S.click(t.matches('a') ? 0 : 1);
    }, true);
    document.addEventListener('copy', function(){ S.stamp(.4); });
    document.querySelectorAll('.bar nav a, .aw-l, .stg button, .flow .br, .xl, .links a, .hero-cta a').forEach(function(a, i){ a.addEventListener('pointerenter', function(e){ if(e.pointerType !== 'touch') S.tick(3 + (i % 6)); }); });
    document.querySelectorAll('.case').forEach(function(c){ new MutationObserver(function(){ if(c.classList.contains('open')) S.feed(); }).observe(c, { attributes: true, attributeFilter: ['class'] }); });
    var pass = document.getElementById('pass'); if(pass) new MutationObserver(function(){ if(pass.classList.contains('ok')) S.stamp(1); }).observe(pass, { attributes: true, attributeFilter: ['class'] });
    var seal = document.getElementById('seal'); if(seal) new MutationObserver(function(){ if(seal.classList.contains('on')) setTimeout(function(){ S.stamp(.5); }, 120); }).observe(seal, { attributes: true, attributeFilter: ['class'] });
    var box = document.querySelector('.ach-toasts'); if(box) new MutationObserver(function(m){ if(m.some(function(r){ return r.addedNodes.length; })) S.ding(); }).observe(box, { childList: true });
  })();

  /* ---- what I do: claim → proof. Hover (or tap) a line: it opens to the two cases where it was done ---- */
  (function(){
    var rows = document.querySelectorAll('.line.wd'); if(!rows.length) return;
    var hov = window.matchMedia('(hover: hover)').matches, openRow = null;
    rows.forEach(function(r){
      var txt = r.children[1], wb = document.createElement('div'); wb.className = 'wd-b'; r.insertBefore(wb, txt); wb.appendChild(txt);
      var h = document.createElement('div'); h.className = 'wd-h mk'; h.textContent = 'SEEN IN'; wb.appendChild(h);
      var x = document.createElement('div'); x.className = 'wd-x';
      r.dataset.cases.split(' ').forEach(function(slug){
        var j = document.querySelector('#work .job[data-case="' + slug + '"]'), nm = j ? j.getAttribute('data-name') : slug, ref = j ? j.getAttribute('data-ref') : '';
        var a = document.createElement('a'); a.className = 'wd-c mk'; a.href = '/' + slug + '/'; a.dataset.open = slug;
        a.innerHTML = '<i><img src="' + opts.asset('/media/cases/') + slug + '/01_t.jpg" alt="" loading="lazy" decoding="async"></i><span><b></b><em>REF ' + ref + ' ↗</em></span>';
        a.querySelector('b').textContent = nm; x.appendChild(a);
      });
      wb.appendChild(x);
      function open(){ if(openRow === r && r.classList.contains('wdo')) return; if(openRow && openRow !== r) openRow.classList.remove('wdo'); r.classList.add('wdo'); openRow = r; if(window.__sfx) __sfx('feed'); }
      if(hov){ r.addEventListener('pointerenter', open); r.addEventListener('pointerleave', function(e){ var b = r.getBoundingClientRect(); if(e.clientX > b.left && e.clientX < b.right && e.clientY > b.top && e.clientY < b.bottom) return; r.classList.remove('wdo'); if(openRow === r) openRow = null; }); }
      r.addEventListener('click', function(e){ if(e.target.closest('a')) return; if(!hov && r.classList.contains('wdo')){ r.classList.remove('wdo'); openRow = null; } else open(); });
    });
  })();


  /* ---- case titles fit their column: the longest word sets the size ---- */
  (function(){
    function fit(h){ if(!h.offsetParent) return; h.style.fontSize = ''; var max = h.parentNode.clientWidth, i = 0; while(h.scrollWidth > max + 1 && i < 30){ var fs = parseFloat(getComputedStyle(h).fontSize); h.style.fontSize = (fs * .94).toFixed(1) + 'px'; i++; } }
    function all(){ document.querySelectorAll('.case.open .case-h, .case:not([hidden]) .case-h').forEach(fit); }
    document.querySelectorAll('.case').forEach(function(c){ new MutationObserver(function(){ if(c.classList.contains('open')) requestAnimationFrame(function(){ c.querySelectorAll('.case-h').forEach(fit); }); }).observe(c, { attributes: true, attributeFilter: ['class'] }); });
    window.addEventListener('resize', all);
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(all);
  })();

  (function(){
    var g = document.getElementById('lgG');
    if(g && 'IntersectionObserver' in window) new IntersectionObserver(function(es){ g.classList.toggle('on', es[0].isIntersecting); }, { threshold: .15 }).observe(g); else if(g) g.classList.add('on');
    var sh = document.querySelector('.lg-c[data-k=shoot]'), rb = document.getElementById('rangeBtn');
    if(sh && rb && !rb.hidden) sh.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); rb.click(); });
  })();

  /* ---- process: pick a stage, see what happens there and where it was done ---- */
  (function(){
    var ST = window.__stages || [    ];
    var br = document.querySelectorAll('.flow .br'), tabs = document.querySelectorAll('.stg button'), stp = document.querySelector('.stp');
    if(!stp) return;
    var cur = -1, auto = 0;
    function stopAuto(){ clearInterval(auto); auto = null; tabs.forEach(function(b){ var tm = b.querySelector('i.tm'); if(tm) tm.classList.remove('run'); }); }
    function pick(i, user, force){
      if(user) stopAuto();
      if(i === cur && !force) return; cur = i;
      var L = ST[i];
      br.forEach(function(g){ var k = +g.dataset.i; g.classList.toggle('on', k === i); g.classList.toggle('done', k <= i); g.style.setProperty('--pp', ((+g.dataset.p || 0) / 100).toFixed(2)); });
      tabs.forEach(function(b){ var tm = b.querySelector('i.tm'); if(!tm){ tm = document.createElement('i'); tm.className = 'tm'; tm.setAttribute('aria-hidden', 'true'); b.appendChild(tm); } tm.classList.remove('run'); if(!user && auto !== null && +b.dataset.i === i && !reduce){ void tm.offsetWidth; tm.classList.add('run'); } });
      tabs.forEach(function(b){ b.setAttribute('aria-selected', +b.dataset.i === i ? 'true' : 'false'); b.tabIndex = +b.dataset.i === i ? 0 : -1; });
      document.getElementById('stN').textContent = '0' + (i + 1);
      document.getElementById('stT').textContent = L.t;
      document.getElementById('stDo').textContent = L.d;
      document.getElementById('stGet').textContent = L.g;
      document.getElementById('stSeen').innerHTML = L.s;
      stp.classList.remove('swap'); void stp.offsetWidth; stp.classList.add('swap');
    }
    br.forEach(function(g){
      g.addEventListener('click', function(){ pick(+g.dataset.i, true); });
      g.addEventListener('pointerenter', function(){ if(window.matchMedia('(hover: hover)').matches) pick(+g.dataset.i, true); });
    });
    tabs.forEach(function(b, k){
      b.addEventListener('click', function(){ pick(+b.dataset.i, true); });
      b.addEventListener('keydown', function(e){
        if(e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var n = (k + (e.key === 'ArrowRight' ? 1 : 3)) % 4; tabs[n].focus(); pick(n, true);
      });
    });
    window.__stageRefresh = function(){ if(cur >= 0) pick(cur, false, true); };
    pick(0, false);

    /* until someone picks, the stages walk themselves */
    if(!reduce) auto = setInterval(function(){ pick((cur + 1) % 4, false); }, 5200);
  })();


  /* ---- mobile index: a dropdown list of the sections under the bar ---- */
  (function(){
    var bar = document.querySelector('.bar'), btn = bar && bar.querySelector('.menu-t'); if(!btn) return;
    var list = document.createElement('div'); list.className = 'navlist mk';
    bar.querySelectorAll('nav a:not(.cta-nav)').forEach(function(a){ var c = a.cloneNode(true); c.removeAttribute('class'); list.appendChild(c); });

    bar.querySelector('.sheet').appendChild(list);
    var set = function(o){ bar.classList.toggle('open', o); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); };
    btn.addEventListener('click', function(){ set(!bar.classList.contains('open')); });
    list.addEventListener('click', function(e){ if(e.target.closest('a')) set(false); });
    document.addEventListener('click', function(e){ if(!bar.contains(e.target)) set(false); });
  })();

  /* ---- live sites inside the case sheets: start on demand, full screen inside the page ---- */
  /* ---- clip loader: a small ink notch shows how much of a case clip has arrived ---- */
  document.querySelectorAll('.case-fig video').forEach(function(v){
    var f = v.closest('.case-fig'), box = document.createElement('span'), t = document.createElement('span');
    box.className = 'case-ld mk'; box.setAttribute('aria-hidden', 'true');
    var sp = document.createElement('i');
    box.appendChild(sp); box.appendChild(t); f.appendChild(box);
    var lbl = function(){ var p = 0;
      try{ if(v.duration && v.buffered.length) p = Math.min(99, Math.round(v.buffered.end(v.buffered.length - 1) / v.duration * 100)); }catch(err){}
      t.textContent = ('LOADING ') + String(p).padStart(2, '0') + '%'; };
    var on = function(){ if(v.readyState < 3){ f.classList.add('ld'); lbl(); } };
    var off = function(){ f.classList.remove('ld'); };
    v.addEventListener('loadstart', on); v.addEventListener('waiting', on); v.addEventListener('progress', function(){ if(f.classList.contains('ld')) lbl(); });
    v.addEventListener('canplay', off); v.addEventListener('playing', off);
  });
  /* ---- sound toggle on case clips that carry audio: one voice at a time ---- */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.case-fig .snd'); if(!b) return;
    e.preventDefault(); e.stopPropagation();
    var v = b.closest('.case-fig').querySelector('video'); if(!v) return;
    /* the choice is kept: with sound on, the next film that takes the screen plays with its sound too */
    window.__cSnd = !window.__cSnd;
    document.querySelectorAll('.case-fig video').forEach(function(w){ if(w !== v){ w.muted = true; if(window.__cSnd && !w.paused) w.pause(); } });
    if(window.__cSnd){ window.__cPref = v; v.muted = false; v.volume = 1; var pr = v.play(); if(pr && pr.catch) pr.catch(function(){}); } else v.muted = true;
    window.__cSndPaint();
  });
  window.__cSndPaint = function(){ var on = !!window.__cSnd; document.querySelectorAll('.case-fig .snd').forEach(function(x){ x.setAttribute('aria-pressed', on ? 'true' : 'false'); x.textContent = ('SOUND') + (on ? ' ●' : ' ○'); }); };

  (function(){
    var open = null, back = 0;
    var bgV = [];
    document.addEventListener('play', function(e){ var v = e.target; if(open && v && v.tagName === 'VIDEO' && !v.closest('[id^="case-"]')){ v.pause(); if(bgV.indexOf(v) < 0) bgV.push(v); } }, true);
    function show(id){
      var el = document.getElementById('case-' + id); if(!el) return;
      back = window.scrollY; open = el;
      el.querySelectorAll('img[data-src]').forEach(function(i){ if(i.dataset.srcset) i.srcset = i.dataset.srcset; i.src = i.dataset.src; i.removeAttribute('data-src'); });
      el.hidden = false; void el.offsetWidth; el.classList.add('open'); el.scrollTop = 0;
      setTimeout(function(){ if(window.__caseOpen && open === el) window.__caseOpen(el); }, 0);
      document.documentElement.classList.add('case-on');
      var cu = document.querySelector('#cur use'); if(cu) cu.setAttribute('href', '#m-sel');
      if(lenis) lenis.stop();
      /* the page under the case stops its own films: less load, no sound or motion behind the sheet */
      bgV = []; document.querySelectorAll('video').forEach(function(v){ if(!v.closest('[id^="case-"]') && !v.paused){ v.pause(); bgV.push(v); } });
      var t = document.getElementById('tag'); if(t) t.classList.remove('on');
      setTimeout(function(){ var x = el.querySelector('.case-x'); if(x) x.focus({ preventScroll: true }); }, 300);
    }
    function hide(toHash){
      if(!open) return;
      var el = open; open = null;
      el.classList.remove('open');
      document.documentElement.classList.remove('case-on');
      if(window.__caseClose) window.__caseClose(el);
      var cu = document.querySelector('#cur use'); if(cu) cu.setAttribute('href', '#m-loc');
      if(lenis) lenis.start();
      setTimeout(function(){ el.hidden = true; el.querySelectorAll('video').forEach(function(v){ v.pause(); }); }, 750);
      bgV.forEach(function(v){ var p = v.play(); if(p && p.catch) p.catch(function(){}); }); bgV = [];
      if(current()){ try{ history.replaceState(null, '', '/'); }catch(err){} }
      if(toHash){ var t = document.querySelector(toHash); if(t){ if(lenis) lenis.scrollTo(t, { offset: -56, duration: 1.4 }); else t.scrollIntoView(); } }
    }
    /* a case opens over the page and takes its own address, /slug/. Back closes it; a reload shows the case's own page */
    function current(){ var id = location.pathname.replace(/^\/|\/$/g, ''); return id && document.getElementById('case-' + id) ? id : ''; }
    window.__openCase = function(id){ history.pushState(null, '', '/' + id + '/'); route(); };
    document.addEventListener('click', function(e){
      var a = e.target.closest && e.target.closest('a[data-open]');
      if(!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); window.__openCase(a.dataset.open);
    });
    function route(){
      var id = current();
      if(id){ if(open && open.id !== 'case-' + id){ var o = open; open = null;
        if(window.__swap){ o.querySelectorAll('video').forEach(function(v){ v.pause(); }); setTimeout(function(){ o.classList.remove('open'); o.hidden = true; }, 520); }
        else { o.classList.remove('open'); o.hidden = true; o.querySelectorAll('video').forEach(function(v){ v.pause(); }); } } if(!open) show(id); }
      else if(open) hide();
    }
    window.addEventListener('popstate', route);
    document.querySelectorAll('.case .case-x, .case .case-x2').forEach(function(b){ b.addEventListener('click', function(){ hide(); }); });
    document.querySelectorAll('.case [data-close]').forEach(function(a){ a.addEventListener('click', function(e){ e.preventDefault(); hide(a.getAttribute('href')); }); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && open) hide(); });
    route();
  })();

  var queued = false;
  /* scroll position is read once per frame, before anything is written */
  function tick(){ SY = window.scrollY; VH = window.innerHeight; queued = false; flip(); if(!reduce) strikes.forEach(paint);
    /* on phones the scene trails the finger a little and keeps easing after it stops */
    if(!reduce && strikes.some(function(s){ return s.more; })){ queued = true; requestAnimationFrame(tick); } }
  window.addEventListener('scroll', function(){ if(!queued){ queued = true; requestAnimationFrame(tick); } }, {passive:true});
  window.addEventListener('resize', tick);
  tick();

/* phones get their own game: a tap on the portrait leaves an ink stamp, a swipe still rubs the photo */
  (function(){
    if(!window.matchMedia('(hover: none)').matches) return;
    var opv = document.querySelector('.op-v'); if(!opv) return;
    var MARKS = ['m-sel', 'm-awd', 'm-ss', 'm-typ', 'm-brd', 'm-gen', 'm-3d', 'm-loc'], sx = 0, sy = 0, st = 0;
    var ha = document.querySelector('.pass-hint .ph-a');
    if(ha){ ha.textContent = '◍ RUB THE PHOTO OR TAP TO STAMP IT'; }
    opv.addEventListener('touchstart', function(e){ var t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); }, { passive: true });
    opv.addEventListener('touchend', function(e){
      var t = e.changedTouches[0]; if(Math.hypot(t.clientX - sx, t.clientY - sy) > 10 || Date.now() - st > 400) return;
      var r = opv.getBoundingClientRect(), h = document.createElement('i'); h.className = 'hole';
      h.style.left = ((t.clientX - r.left) / r.width * 100).toFixed(2) + '%'; h.style.top = ((t.clientY - r.top) / r.height * 100).toFixed(2) + '%';
      h.style.setProperty('--r', (Math.random() * 50 - 25).toFixed(1) + 'deg');
      if(Math.random() < 0.15){ h.className = 'hole word mk'; h.textContent = 'APPROVED'; }
      else h.innerHTML = '<svg viewBox="0 0 32 32"><use href="#' + MARKS[Math.floor(Math.random() * MARKS.length)] + '"/></svg>';
      opv.appendChild(h); var all = opv.querySelectorAll('.hole'); if(all.length > 40) all[0].remove();
      if(window.__sfx) __sfx('gun'); if(navigator.vibrate) navigator.vibrate(12);
    }, { passive: true });
  })();

/* the sheet shows the next step: a thin red outline on whatever to do now, name first, then the profession. it goes away as soon as it is done */
(function(){
  var vl = document.getElementById('vl'), nm = document.getElementById('vlName'), who = document.getElementById('vlWho'), done = document.getElementById('vlDone');
  if(!vl || !nm || !who) return;
  var seen = false;
  function cue(el, on){ if(el) el.classList.toggle('ss-cue', !!on); }
  function step(){
    if(!seen || !done || done.hidden){ cue(nm.closest('label'), false); cue(who, false); return; }
    var hasName = !!nm.value.trim(), hasWho = !!who.querySelector('[aria-pressed="true"]');
    cue(nm.closest('label'), !hasName); cue(who, hasName && !hasWho);
    cue(done.querySelector('.vl-opt-m'), hasName && hasWho && !done.dataset.mine);
  }
  var pm = document.querySelector('.vl-opt-m'); if(pm) pm.addEventListener('click', function(){ if(nm.value.trim() && who.querySelector('[aria-pressed="true"]')) done.dataset.mine = 1; setTimeout(step, 60); });
  new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ seen = true; setTimeout(step, 900); } }); }, { threshold: .35 }).observe(vl);
  nm.addEventListener('input', step); who.addEventListener('click', function(){ setTimeout(step, 60); });
  if(done) new MutationObserver(step).observe(done, { attributes: true, attributeFilter: ['hidden'] });
  /* the hero button lands on the slip with the name field ready */
  document.querySelectorAll('a.hero-slip').forEach(function(a){ a.addEventListener('click', function(){ setTimeout(function(){ seen = true; step(); if(done && !done.hidden && !nm.value) try{ nm.focus({ preventScroll: true }); }catch(e){} }, 1200); }); });
})();

}
