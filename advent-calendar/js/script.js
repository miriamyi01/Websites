(() => {
  // ====== CUSTOMIZE CONTENT AND DATES ======
  // Edit START, GIFTS, DAILY, PRE_MESSAGE, FINAL_MESSAGE, and PATIENCE to personalize the calendar.
  // Keep 24 entries in GIFTS and DAILY, in matching day order. PATIENCE supports the {d} date placeholder.
  const unpack = t => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t), c => c.charCodeAt(0))));
  const START = new Date(2026, 11, 1);   // Day 1 is December 1, 2026; the last day is December 24.
  const TOTAL = 24;
  // PREVIEW shows every gift as open without saving progress.
  // It is turned on only with the eye button (bottom right) and the password.
  let PREVIEW = false;
  // SHA-256 of the preview password.
  const PREVIEW_HASH = '5639116cbb030e5bc480632927ff46348249d1f7d99d2c671d1e20e148ed7834';
  const KEY = 'advent-calendar-2026';

  const GIFTS = unpack('W1si8J+NqyIsIlR1IGNob2NvbGF0ZSBmYXZvcml0byIsIlZhbGUgcG9yIGVsIGNob2NvbGF0ZSBxdWUgbcOhcyB0ZSBndXN0ZSwgbWkgYW1vci4gVMO6IGxvIGVsaWdlcyB5IHlvIGxvIHBhZ28uIl0sWyLwn42/IiwiTm9jaGUgZGUgcGVsw61jdWxhIiwiVMO6IGVsaWdlcyBsYSBwZWxpLCBjaWVsbywgeSB5byBwb25nbyBsYXMgcGFsb21pdGFzIHkgbG9zIGFicmF6b3MuIl0sWyLwn42qIiwiR2FsbGV0YXMgcGFyYSB0aSIsIlVuYSB0YW5kYSBkZSBnYWxsZXRpdGFzIHJpY2FzLCBtaSBuacOxbyBib25pdG8sIGVzY29naWRhcyBjb24gY2FyacOxbyBwYXJhIHRpLiJdLFsi4piVIiwiQ2l0YSBkZSBjYWbDqSIsIlVuIGNhZmVjaXRvIGp1bnRvcywgbWkgdmlkYSwgc2luIGNlbHVsYXJlcyB5IGNvbiBtdWNoYSBwbMOhdGljYS4iXSxbIvCfkowiLCJVbmEgY2FydGEgcGFyYSB0aSIsIlRlIGVzY3JpYmlyw6kgY2luY28gcmF6b25lcyBwb3IgbGFzIHF1ZSB0ZSBhbW8sIGNpZWxvLiJdLFsi8J+NrCIsIkJvbHNpdGEgZGUgZHVsY2VzIiwiVW5hIGJvbHNpdGEgY29uIHR1cyBkdWxjZXMgZmF2b3JpdG9zIHBhcmEgZWwgYW50b2pvLCBtaSBhbW9yLiJdLFsi8J+NlSIsIk5vY2hlIGRlIHBpenphIiwiUGl6emEgYSB0dSBndXN0bywgcGlqYW1hIHkgY2VybyBwcmVvY3VwYWNpb25lcywgSm9yZ2UuIl0sWyLwn6SXIiwiQWJyYXpvcyB5IG1pbW9zIiwiVmFsZSBwb3IgdW4gbWFzYWplIHkgdG9kb3MgbG9zIGFicmF6b3MgcXVlIHF1aWVyYXMsIG1pIHZpZGEuIl0sWyLwn46uIiwiVGFyZGUgZGUgdmlkZW9qdWVnb3MiLCJVbmEgdGFyZGUganVnYW5kbyBsbyBxdWUgdMO6IHF1aWVyYXMsIGNpZWxvICh5IHRlIGRlam8gZ2FuYXIuLi4gdGFsIHZleikuIl0sWyLwn42mIiwiQ2l0YSBkZSBoZWxhZG8iLCJTYWxpbW9zIHBvciB1biBoZWxhZG8geSBjYW1pbmFtb3Mgc2luIHByaXNhLCBtaSBhbW9yLiJdLFsi8J+TuCIsIlNlc2nDs24gZGUgZm90b3MiLCJVbmEgbWluaSBzZXNpw7NuIGRlIGZvdG9zIGp1bnRvcyBwYXJhIGd1YXJkYXIgZXN0ZSByZWN1ZXJkbywgbWkgbmnDsW8gYm9uaXRvLiJdLFsi8J+ngSIsIlBvc3RyZSBzb3JwcmVzYSIsIlVuIHBvc3RyZWNpdG8gc29ycHJlc2EgcGFyYSBlbmR1bHphcnRlIGVsIGTDrWEsIG1pIHZpZGEuIl0sWyLwn462IiwiUGxheWxpc3QgcGFyYSB0aSIsIlVuYSBwbGF5bGlzdCBjb24gY2FuY2lvbmVzIHF1ZSBtZSByZWN1ZXJkYW4gYSB0aSwgY2llbG8uIl0sWyLwn42dIiwiQ2VuYSBlbiBjYXNhIiwiUGVkaW1vcyB0dSBwbGF0aWxsbyBmYXZvcml0byB5IGNlbmFtb3MgY29uIHZlbGl0YXMgeSB0b2RvLCBtaSBhbW9yLiJdLFsi8J+OiCIsIlBsYW4gc29ycHJlc2EiLCJVbiBwbGFuIHNlY3JldG8gcXVlIHNvbG8geW8gc8OpLiBUw7ogc29sbyBkaSBxdWUgc8OtLCBtaSBuacOxbyBib25pdG8uIl0sWyLwn42pIiwiRHVsY2UgZGVsIGTDrWEiLCJQYXNhbW9zIHBvciB0dSBkdWxjZSBmYXZvcml0bywgZWwgcXVlIHF1aWVyYXMsIG1pIHZpZGEuIl0sWyLwn5Wv77iPIiwiTm9jaGUgZGUgc3BhIiwiVmVsaXRhcywgbWFzY2FyaWxsYXMgeSBtw7pzaWNhIHRyYW5xdWlsYSBwYXJhIGxvcyBkb3MsIGNpZWxvLiJdLFsi8J+OsiIsIk5vY2hlIGRlIGp1ZWdvcyIsIkp1ZWdvcyBkZSBtZXNhLiBFbCBxdWUgcGllcmRhIGxlIGRhIHVuIGJlc28gYWwgZ2FuYWRvciwgbWkgYW1vci4iXSxbIvCfpYIiLCJDaXRhIGVsZWdhbnRlIiwiTm9zIGFycmVnbGFtb3MgeSBzYWxpbW9zIGEgY2VuYXIgYm9uaXRvLCBtaSBuacOxbyBib25pdG8uIl0sWyLwn6e4IiwiRMOtYSBkZSBtaW1vcyIsIkhveSBlcyBkw61hIGRlIGFwYXBhY2hvcywgbWkgdmlkYS4gVMO6IGRlY2lkZXMgY3XDoW50b3MuIl0sWyLwn42tIiwiUGFsZXRhIGdpZ2FudGUiLCJVbiBkdWxjZSBnaWdhbnRlIHBhcmEgZWwgbmnDsW8gbGluZG8gcXVlIGxsZXZhcyBkZW50cm8sIGNpZWxvLiJdLFsi8J+MnyIsIk51ZXN0cm9zIHJlY3VlcmRvcyIsIlZlbW9zIG51ZXN0cmFzIGZvdG9zIHkgcmVjb3JkYW1vcyBsb3MgbWVqb3JlcyBtb21lbnRvcywgbWkgYW1vci4iXSxbIvCfjoEiLCJSZWdhbG8gZXNwZWNpYWwiLCJVbiByZWdhbGl0byBxdWUgcHJlcGFyw6kgY29uIG11Y2hvIGNhcmnDsW8sIEpvcmdlLiJdLFsi8J+SnSIsIk1pIHByb21lc2EiLCJIb3kgZXMgTm9jaGVidWVuYSB5IG1pIG1lam9yIHJlZ2FsbyBlcmVzIHTDui4gVGUgcHJvbWV0byBvdHJvIGHDsW8gYSB0dSBsYWRvLiBUZSBhbW8sIG1pIHZpZGEuIl1d');

  // Customize one daily message per calendar day; these appear below the title.
  const DAILY = unpack('WyJFbXBlemFtb3MsIG1pIGFtb3IuIENhZGEgZMOtYSBkZSBkaWNpZW1icmUgZ3VhcmRhcsOhIHVuIHBvcXVpdG8gZGUgdGkgeSBkZSBtw60uIiwiTWkgbmnDsW8gaGVybW9zbywgY29udGlnbyBoYXN0YSBlbCBpbnZpZXJubyBzZSBzaWVudGUgY2FsZW50aXRvLiIsIk1pIGNpZWxvLCBlcmVzIG1pIHBhcnRlIGZhdm9yaXRhIGRlIGNhZGEgZMOtYS4iLCJKb3JnZSwgZ3JhY2lhcyBwb3IgaGFjZXJtZSBzb25yZcOtciBzaW4gaW50ZW50YXJsby4iLCJIb3kgdGUgbWFuZG8gdW4gYWJyYXpvIGxhcmdvIHkgYXByZXRhZGl0bywgbWkgbmnDsW8gYm9uaXRvLiIsIk1pIHZpZGEsIHR1IHJpc2EgZXMgbWkgdmlsbGFuY2ljbyBmYXZvcml0by4iLCJNaSBuacOxbyBib25pdG8sIHNpIHB1ZGllcmEsIHRlIGVudm9sdmVyw61hIGVuIGVzdHJlbGxhcy4iLCJDb250aWdvIHRvZG8gZXMgbWVqb3IsIG1pIGFtb3IsIGhhc3RhIGxvcyBsdW5lcy4iLCJNaSBjaWVsbywgZXJlcyBtaSByZWdhbG8gYW50ZXMgZGUgTmF2aWRhZC4iLCJNZSBlbmNhbnRhIGxvIGJvbml0byBxdWUgZXJlcyBwb3IgZGVudHJvIHkgcG9yIGZ1ZXJhLCBtaSBuacOxbyBib25pdG8uIiwiSm9yZ2UsIHF1w6kgc3VlcnRlIGxhIG3DrWEgZGUgdGVuZXJ0ZS4iLCJBIG1pdGFkIGRlbCBjYW1pbm8sIG1pIG5pw7FvIGhlcm1vc28sIHNvbG8gcXVpZXJvIHNlZ3VpciBjb250aWdvLiIsIk1pIHZpZGEsIGVyZXMgbWkgY2FsbWEgeSBtaSBhbGVncsOtYSBhbCBtaXNtbyB0aWVtcG8uIiwiTWkgYW1vciwgcXVlIG51bmNhIHRlIGZhbHRlIHVuIGFicmF6byBtw61vLiIsIkNhZGEgZMOtYSB0ZSBxdWllcm8gdW4gcG9xdWl0byBtw6FzLCBtaSBuacOxbyBib25pdG8uIFlhIHBlcmTDrSBsYSBjdWVudGEuIiwiTWkgY2llbG8sIHR1IG1hbm8gZW4gbGEgbcOtYSBlcyBtaSBsdWdhciBmYXZvcml0by4iLCJNaSBuacOxbyBib25pdG8sIGdyYWNpYXMgcG9yIGN1aWRhcm1lIHRhbnRvLiIsIkZhbHRhbiBwb2NvcyBkw61hcywgSm9yZ2UsIHkgbWkgZGVzZW8geWEgc2UgY3VtcGxpw7MsIHRlbmVydGUuIiwiTWkgdmlkYSwgbWUgaW1hZ2lubyBtaWwgTmF2aWRhZGVzIG3DoXMgY29udGlnby4iLCJNaSBuacOxbyBoZXJtb3NvLCBlcmVzIGxvIG3DoXMgYm9uaXRvIHF1ZSBtZSBwYXPDsyBlc3RlIGHDsW8uIiwiTWkgYW1vciwgZ3JhY2lhcyBwb3IgdGFudG8gY2FyacOxbyB5IHRhbnRhIHBhY2llbmNpYS4iLCJNaSBjaWVsbywgaG95IHBpZG8gdW4gZGVzZW8sIHF1ZSBzaWdhbW9zIGFzw60gZGUgZmVsaWNlcy4iLCJNYcOxYW5hIGVzIE5vY2hlYnVlbmEsIEpvcmdlLiBHcmFjaWFzIHBvciBzZXIgbWkgaG9nYXIuIiwiRmVsaXogTm9jaGVidWVuYSwgbWkgbmnDsW8gYm9uaXRvLiBUw7ogZXJlcyBtaSBtZWpvciByZWdhbG8uIFRlIGFtby4iXQ==');
  const PRE_MESSAGE = 'Mañana empieza la magia, mi amor. Prepárate para 24 sorpresas.';
  const FINAL_MESSAGE = 'Gracias por esta Navidad, mi niño hermoso. Te amo muchísimo.';

  // Customize the messages shown when someone tries to open a future gift.
  const PATIENCE = [
    { e: '🎀', t: 'Un poquito de paciencia, mi amor', s: 'Este regalito se abre el {d}.' },
    { e: '🌸', t: 'Lo bonito también sabe esperar', s: 'Vuelve el {d}, mi niño hermoso.' },
    { e: '💗', t: 'Todavía no, mi cielo', s: 'Pero ya casi, se abre el {d}.' },
    { e: '✨', t: 'Las sorpresas más lindas llegan a su tiempo', s: 'Esta llega el {d}, mi vida.' },
    { e: '🤍', t: 'Shhh, Jorge', s: 'Esta sorpresa todavía duerme. Despierta el {d}.' },
    { e: '🌹', t: 'Paciencia, mi niño bonito', s: 'Te prometo que vale la espera hasta el {d}.' },
    { e: '💌', t: 'Sigue envuelto con cariño', s: 'Lo guardo para ti hasta el {d}, mi niño bonito.' },
    { e: '🌙', t: 'Todo a su tiempo, mi amor', s: 'Hoy toca otro regalito. Este es del {d}.' },
    { e: '🫀', t: 'Qué curioso eres, mi vida', s: 'Pero este se abre el {d}. Te va a encantar.' },
    { e: '⭐', t: 'Casi, casi, mi cielo', s: 'Falta poquito para el {d}.' },
  ];



  // Gift importance controls card size (s = small, m = medium, l = large).
  const SIZE = { 4:'m', 5:'m', 11:'m', 15:'m', 17:'m', 22:'m', 14:'l', 19:'l', 23:'l', 24:'l' };
  const THICK = { s: 14, m: 17, l: 24 };
  const SIZE_NAME = { s: 'small', m: 'medium', l: 'large' };
  const ribbon = t => `<svg class="advent-card__ribbon" aria-hidden="true">
    <svg x="50%" y="0" width="1" height="100%" overflow="visible"><rect class="advent-card__ribbon-band" x="${-t/2}" width="${t}" height="100%"/><rect class="advent-card__ribbon-shine" x="${-t/2 + 3}" width="3" height="100%"/></svg>
    <svg x="0" y="50%" width="100%" height="1" overflow="visible"><rect class="advent-card__ribbon-band" y="${-t/2}" width="100%" height="${t}"/><rect class="advent-card__ribbon-shine" y="${-t/2 + 3}" width="100%" height="3"/></svg></svg>`;
  const BOW = `<svg class="advent-card__bow" viewBox="0 0 114 98" aria-hidden="true"><use href="#bow"/></svg>`;
  const LOCK = `<svg class="advent-card__lock" viewBox="0 0 40 48" aria-hidden="true">
    <path class="advent-card__lock-shackle" d="M10 22V15a10 10 0 0 1 20 0v7"/><rect class="advent-card__lock-body" x="5" y="21" width="30" height="24" rx="6"/>
    <circle class="advent-card__lock-hole" cx="20" cy="31" r="3.5"/><rect class="advent-card__lock-hole" x="18.3" y="32" width="3.4" height="8" rx="1.5"/></svg>`;

  // ====== HELPERS ======
  const $ = s => document.querySelector(s);
  const cal = $('#calendar'), modal = $('#modal'), toastEl = $('#toast'), status = $('#status');
  let offset = 0, synced = false; // Difference between the server clock and the device clock.
  async function syncClock() {
    if (!location.protocol.startsWith('http')) return;
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 3000);
    try {
      const res = await fetch(location.pathname + '?t=' + Date.now(), { method: 'HEAD', cache: 'no-store', signal: stop.signal });
      const server = Date.parse(res.headers.get('Date'));
      if (server) { offset = server + (+res.headers.get('Age') || 0) * 1000 - Date.now(); synced = true; }
    } catch {} finally { clearTimeout(timer); }
  }
  const now = () => {
    return new Date(Date.now() + offset);
  };
  const sod = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const rawDay = () => Math.round((sod(now()) - START) / 864e5) + 1;
  const MAXKEY = KEY + '-maxday';
  // Store the latest day seen so missed gifts stay closed if the device date changes.
  const dayNum = () => {
    const d = rawDay();
    if (PREVIEW) return d;
    if (synced) { try { localStorage.setItem(MAXKEY, String(d)); } catch {} return d; }
    let m = 0; try { m = +localStorage.getItem(MAXKEY) || 0; } catch {}
    if (d > m) { try { localStorage.setItem(MAXKEY, String(d)); } catch {} m = d; }
    return m;
  };
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const store = a => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch {} };
  const dateOf = i => { const d = new Date(START); d.setDate(START.getDate() + i - 1); return d.getDate(); };
  const label = i => dateOf(i) + ' de diciembre';
  const pad = n => String(n).padStart(2, '0');

  let toastT;
  function toast(title, text = '', icon = '💕') {
    toastEl.innerHTML = '<span class="advent-toast__icon"></span><span><strong class="advent-toast__title"></strong><span class="advent-toast__text"></span></span>';
    toastEl.querySelector('.advent-toast__icon').textContent = icon;
    toastEl.querySelector('.advent-toast__title').textContent = title;
    toastEl.querySelector('.advent-toast__text').textContent = text;
    toastEl.classList.add('is-visible');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-visible'), 3400);
  }
  // Choose a different patience message and gift reaction each time.
  let lastWait = -1, lastFx = -1;
  const pick = (len, last) => { let k; do k = Math.random() * len | 0; while (k === last && len > 1); return k; };
  function wait(el, i) {
    const FX = ['is-shaking', 'is-wobbling', 'is-hopping'];
    FX.forEach(f => el.classList.remove(f)); void el.offsetWidth;
    lastFx = pick(FX.length, lastFx); el.classList.add(FX[lastFx]);
    lastWait = pick(PATIENCE.length, lastWait);
    const m = PATIENCE[lastWait];
    toast(m.t, m.s.replace('{d}', label(i)), m.e);
  }
  function missedGift(el, i) {
    el.classList.remove('is-shaking'); void el.offsetWidth; el.classList.add('is-shaking');
    toast('Este regalito ya pasó', 'Se abría el ' + label(i) + ' y se quedó sin abrir, mi amor.', '🔒');
  }
  // Set the daily message below the title.
  // Show the day status in two paragraphs, with the second one in bold.
  function setStatus(top, bottom) {
    status.innerHTML = '';
    const p1 = document.createElement('p'), p2 = document.createElement('p'), b = document.createElement('strong');
    p1.textContent = top; b.textContent = bottom; p2.appendChild(b);
    status.append(p1, p2);
  }
  const msgEl = $('#daily-message');
  function setMessage(text) {
    if (msgEl.textContent === text) return;
    msgEl.textContent = text;
    msgEl.classList.remove('is-changing'); void msgEl.offsetWidth; msgEl.classList.add('is-changing');
  }

  // ====== GAP-FREE GRID LAYOUT ======
  const DIMS = { s: [1, 1], m: [2, 1], l: [2, 2] };
  const gridCols = () => getComputedStyle(cal).gridTemplateColumns.split(' ').length;
  function pack(list, C) {
    const occ = [], at = (r, c) => occ[r] && occ[r][c];
    const free = (r, c, w, h) => { for (let y = r; y < r + h; y++) for (let x = c; x < c + w; x++) if (x >= C || at(y, x)) return false; return true; };
    const mark = it => { for (let y = it.r; y < it.r + it.h; y++) for (let x = it.c; x < it.c + it.w; x++) (occ[y] = occ[y] || [])[x] = it; };
    for (const it of list) {
      it.w = Math.min(it.w, C);
      search: for (let r = 0; ; r++) for (let c = 0; c < C; c++) if (free(r, c, it.w, it.h)) { it.r = r; it.c = c; break search; }
      mark(it);
    }
    // Fill any remaining gaps by expanding a neighboring card.
    for (let guard = 0, moved = true; moved && guard < 80; guard++) {
      moved = false;
      for (let r = 0; r < occ.length; r++) for (let c = 0; c < C; c++) {
        if (at(r, c)) continue;
        const L = c > 0 && at(r, c - 1), U = r > 0 && at(r - 1, c), R = c < C - 1 && at(r, c + 1);
        if (L && L.c + L.w === c && Array.from({ length: L.h }, (_, k) => !at(L.r + k, c)).every(Boolean)) { L.w++; mark(L); moved = true; }
        else if (U && U.r + U.h === r && Array.from({ length: U.w }, (_, k) => !at(r, U.c + k)).every(Boolean)) { U.h++; mark(U); moved = true; }
        else if (R && R.c === c + 1 && Array.from({ length: R.h }, (_, k) => !at(R.r + k, c)).every(Boolean)) { R.c--; R.w++; mark(R); moved = true; }
      }
    }
  }

  // ====== RENDER ======
  let lastCols = 0;
  const previewOpened = new Set(); // Preview progress is not saved.
  let previewDay = 1;
  function render() {
    const n = dayNum(), done = PREVIEW ? [...previewOpened] : load();
    const C = lastCols = gridCols(), list = [];
    for (let i = 1; i <= TOTAL; i++) {
      const [w, h] = DIMS[SIZE[i] || 's'];
      list.push({ i, w, h });
    }
    pack(list, C);
    cal.innerHTML = '';
    list.forEach((it, k) => {
      const i = it.i, isNow = !PREVIEW && i === n, isPast = !PREVIEW && i < n, isOpen = done.includes(i),
        ready = PREVIEW || isNow || (isPast && isOpen), missed = isPast && !isOpen;
      const big = it.w >= 2 && it.h >= 2, wide = it.w > 1 || it.h > 1;
      const b = document.createElement('button');
      b.className = 'advent-card advent-card--' + (big ? 'large' : wide ? 'medium' : 'small') +
        ' advent-card--' + (isNow ? 'today' : ready ? 'ready' : 'locked') + (missed ? ' advent-card--missed' : '') + (isOpen ? ' advent-card--opened' : '');
      b.style.gridColumn = `${it.c + 1} / span ${it.w}`;
      b.style.gridRow = `${it.r + 1} / span ${it.h}`;
      b.style.setProperty('--k', k);
      b.setAttribute('aria-label', `Regalo #${i} · ${label(i)}`);
      b.innerHTML = ribbon(THICK[big ? 'l' : wide ? 'm' : 's']) +
        `<span class="advent-card__label"><span class="advent-card__topper">${ready ? BOW : LOCK}</span>` +
        `<span class="advent-card__tag"><span class="advent-card__number">${dateOf(i)}</span><span class="advent-card__month">de diciembre</span></span></span>` +
        `<span class="advent-card__badge">${isOpen ? GIFTS[i - 1][0] : ''}</span>`;
      b.addEventListener('click', e => onCard(i, b, e));
      cal.appendChild(b);
    });
    const d = PREVIEW ? previewDay : Math.min(Math.max(n, 1), TOTAL);
    setMessage(PREVIEW ? DAILY[d - 1] : n < 1 ? PRE_MESSAGE : n > TOTAL ? FINAL_MESSAGE : DAILY[n - 1], d);
    if (PREVIEW) status.textContent = '';
    else if (n < 1) status.textContent = '¡Empieza el 1 de diciembre! Prepárate, mi amor ⊹ ࣪ ˖';
    else if (n > TOTAL) {
      status.textContent = '';
      cal.innerHTML = '<div class="advent-calendar__finale"><b>¡Feliz Navidad, mi niño hermoso!</b>Gracias por dejarme ser parte de tu vida. Te amo ❤︎</div>';
    } else if (done.includes(n)) setStatus('Ya abriste el regalo de hoy ❤︎', 'Vuelve mañana');
    else setStatus(`¡Hoy toca tu regalo del ${label(n)}!`, 'Tócalo ❤︎');
    tick();
  }

  function onCard(i, el, e) {
    const n = dayNum();
    burst(e.clientX, e.clientY, 10);
    if (!PREVIEW && i !== n) {
      if (i < n) {
        if (load().includes(i)) return openGift(i, el); // Previously opened gifts can be viewed again.
        return missedGift(el, i);                        // Missed gifts stay locked.
      }
      return wait(el, i);
    }
    openGift(i, el);
  }

  function openGift(i, el) {
    const [emoji, title, text] = GIFTS[i - 1];
    $('#modal-label').textContent = `Regalo #${i} · ${label(i)}`;
    $('#modal-emoji').textContent = emoji;
    $('#modal-title').textContent = title;
    $('#modal-text').textContent = text;
    current = i;
    if (PREVIEW) { previewDay = i; setMessage(DAILY[i - 1], i); }
    modal.hidden = false;
    $('#modal-close').focus({ preventScroll: true });
    const done = PREVIEW ? [...previewOpened] : load();
    if (!done.includes(i)) {
      if (PREVIEW) previewOpened.add(i); else { done.push(i); store(done); setStatus('Ya abriste el regalo de hoy ❤︎', 'Vuelve mañana'); }
      el.classList.add('advent-card--opened'); el.querySelector('.advent-card__badge').textContent = emoji;
      setTimeout(() => burst(innerWidth / 2, innerHeight / 3, 140), 350);
    }
  }
  const close = () => { modal.hidden = true; };
  $('#modal-close').addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { close(); closeLock(); } });

  // ====== PASSWORD-PROTECTED PREVIEW ======
  const eye = $('#preview-toggle'), lock = $('#lock'), pass = $('#lock-input'), lockError = $('#lock-error');
  const show = $('#lock-show');
  function showPass(on) {
    pass.type = on ? 'text' : 'password';
    show.setAttribute('aria-pressed', String(on));
    show.setAttribute('aria-label', on ? 'Ocultar contraseña' : 'Mostrar contraseña');
  }
  show.addEventListener('click', () => { showPass(pass.type === 'password'); pass.focus({ preventScroll: true }); });
  const closeLock = () => { lock.hidden = true; pass.value = ''; lockError.textContent = ''; showPass(false); };
  const sha256 = async text => {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf), x => x.toString(16).padStart(2, '0')).join('');
  };
  function setPreview(on) {
    PREVIEW = on;
    previewOpened.clear();
    previewDay = Math.min(Math.max(rawDay(), 1), TOTAL);
    $('#preview-badge').hidden = !on;
    eye.classList.toggle('is-active', on);
    eye.setAttribute('aria-pressed', String(on));
    eye.setAttribute('aria-label', on ? 'Salir de la vista previa' : 'Vista previa');
    render();
  }
  eye.addEventListener('click', () => {
    if (PREVIEW) return setPreview(false);
    lock.hidden = false;
    pass.focus({ preventScroll: true });
  });
  $('#lock-form').addEventListener('submit', async e => {
    e.preventDefault();
    if (!window.crypto || !crypto.subtle) { lockError.textContent = 'Abre la página con https, mi amor.'; return; }
    const TRIES = KEY + '-tries';
    let t = { n: 0, until: 0 }; try { t = JSON.parse(localStorage.getItem(TRIES)) || t; } catch {}
    const left = t.until - (Date.now() + offset);
    if (left > 0) { lockError.textContent = `Paciencia, mi cielo. Vuelve en ${Math.ceil(left / 60000)} min.`; return; }
    const ok = await sha256(pass.value.trim()) === PREVIEW_HASH;
    t = ok ? { n: 0, until: 0 } : { n: t.n + 1, until: 0 };
    if (t.n >= 3) t = { n: 0, until: Date.now() + offset + 5 * 60000 };
    try { localStorage.setItem(TRIES, JSON.stringify(t)); } catch {}
    if (!ok) {
      lockError.textContent = t.until ? 'Paciencia, mi cielo. Vuelve en 5 min.' : 'Esa no es, mi amor';
      pass.select();
      return;
    }
    closeLock();
    setPreview(true);
  });
  $('#lock-cancel').addEventListener('click', closeLock);
  lock.addEventListener('click', e => { if (e.target === lock) closeLock(); });


  // ====== COUPON (PNG IMAGE) ======
  let current = null;

  // Draw the bow as an image because canvas cannot resolve the CSS var(--rib) value.
  const bowImage = async (color = '#c42040') => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 114 98" width="456" height="392"><g fill="${color}">
      <path d="M54 42.5L7 77.5C6 82 5 88 5 91.8L58.5 44Z"/>
      <path d="M62 42.8C75 54 92 68 108.8 72.7V88.3C90 84 70 66 58.5 44Z"/>
      <g id="d"><path d="M5.5 23.5C5.5 30 9 37 15 41C25 48 42 51 54 43L37 30.5C27 28.5 18 25 9 17.5Z"/><path fill="#000" fill-opacity=".22" d="M5.5 23.5C5.5 30 9 37 15 41C25 48 42 51 54 43L37 30.5C27 28.5 18 25 9 17.5Z"/></g>
      <use href="#d" transform="matrix(-1 0 0 1 114 0)"/>
      <path id="t" d="M6.5 10C12 3 28 5 40 14C46 19 50 26 53.5 34.5L54 42.5C46 38 36 28 27 20.5C21 16 16 14.5 9 17.5C6 21 5.5 22 5.5 23.5C5.3 17 5.8 12 6.5 10Z"/>
      <use href="#t" transform="matrix(-1 0 0 1 114 0)"/>
      <rect x="53.5" y="33" width="8" height="10.5" rx="2.2"/>
      <rect x="53.5" y="33" width="8" height="10.5" rx="2.2" fill="#fff" fill-opacity=".16"/></g></svg>`;
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    await img.decode();
    return img;
  };

  // Wrap text automatically.
  const wrapText = (ctx, text, x, y, maxW, lh) => {
    let line = '';
    for (const w of text.split(' ')) {
      const t = line + w + ' ';
      if (ctx.measureText(t).width > maxW && line) { ctx.fillText(line.trim(), x, y); line = w + ' '; y += lh; }
      else line = t;
    }
    ctx.fillText(line.trim(), x, y);
    return y + lh;
  };

  async function couponPNG(i) {
    const [emoji, title, text] = GIFTS[i - 1];
    // Wait for Google Fonts to load before drawing.
    await Promise.all(['88px Yellowtail', '700 40px "Playfair Display"', '40px Jost', '500 36px Jost'].map(f => document.fonts.load(f)));
    const W = 1080, H = 1350, c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d');
    const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); };

    // Wine-colored background.
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#2a0614'); g.addColorStop(.5, '#45091f'); g.addColorStop(1, '#2b0716');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // Soft pink glow.
    const glow = ctx.createRadialGradient(W * .2, 0, 0, W * .2, 0, 700);
    glow.addColorStop(0, 'rgba(212,82,122,.35)'); glow.addColorStop(1, 'rgba(212,82,122,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);

    // Cream card with a double border.
    rr(70, 200, W - 140, H - 290, 56);
    ctx.fillStyle = '#fff4ee'; ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = '#f1d3a0'; ctx.stroke();
    rr(94, 224, W - 188, H - 338, 40);
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(155,27,58,.35)'; ctx.stroke();

    // Bow.
    const bow = await bowImage('#c42040');
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
    ctx.drawImage(bow, W / 2 - 228, 56, 456, 392);
    ctx.restore();

    ctx.textAlign = 'center';
    // Gift label.
    ctx.font = '500 34px Jost, sans-serif';
    const lab = `Regalo #${i} · ${label(i)}`;
    const lw = ctx.measureText(lab).width + 70;
    rr(W / 2 - lw / 2, 470, lw, 62, 31);
    ctx.fillStyle = 'rgba(155,27,58,.1)'; ctx.fill();
    ctx.fillStyle = '#9b1b3a'; ctx.fillText(lab, W / 2, 512);

    // Emoji.
    ctx.font = '190px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    ctx.fillStyle = '#000'; ctx.fillText(emoji, W / 2, 740);

    // Title and description.
    ctx.font = '92px Yellowtail, cursive';
    ctx.fillStyle = '#9b1b3a'; ctx.fillText(title, W / 2, 880);
    ctx.font = '40px Jost, sans-serif';
    ctx.fillStyle = '#4a0b22';
    wrapText(ctx, text, W / 2, 960, 760, 58);

    // Dotted coupon line.
    ctx.setLineDash([14, 12]); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(155,27,58,.45)';
    ctx.beginPath(); ctx.moveTo(150, 1125); ctx.lineTo(W - 150, 1125); ctx.stroke(); ctx.setLineDash([]);

    // Footer.
    ctx.font = 'italic 26px Jost, sans-serif'; ctx.fillStyle = '#4a0b22';
    ctx.fillText('Canjéalo conmigo, 1 uso y sin caducidad', W / 2, 1190);

    return new Promise(r => c.toBlob(r, 'image/png'));
  }

  $('#modal-save').addEventListener('click', async () => {
    if (!current) return;
    const btn = $('#modal-save'), txt = btn.textContent;
    btn.disabled = true; btn.textContent = 'Preparando…';
    try {
      const blob = await couponPNG(current);
      const file = new File([blob], `cupon-${pad(current)}.png`, { type: 'image/png' });
      // On mobile, offer the share sheet with a "Save image" option.
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: 'Mi cupón de adviento' }); return; }
        catch (e) { if (e.name === 'AbortError') return; }
      }
      // On desktop or as a fallback, download the image directly.
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = file.name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      toast('Cupón descargado', 'Búscalo en tus descargas, mi amor', '💌');
    } catch (err) {
      toast('No se pudo guardar', 'Intenta de nuevo, mi amor', '🥺');
    } finally {
      btn.disabled = false; btn.textContent = txt;
    }
  });

  // ====== COUNTDOWN ======
  function tick() {
    // Preview mode also uses the real date so the countdown can be checked.
    const n = PREVIEW ? rawDay() : dayNum(), box = $('#countdown');
    if (n > TOTAL) { box.hidden = true; return; }
    const t = n < 1 ? START : new Date(now().getFullYear(), now().getMonth(), now().getDate() + 1);
    const rem = t - now();
    if (rem <= 0) return render();
    box.hidden = false;
    $('#countdown-label').textContent = n < 1 ? 'Faltan para empezar' : 'Próximo regalo en';
    const s = Math.max(0, Math.floor(rem / 1000));
    $('#countdown-hours').textContent = pad(Math.floor(s / 3600));
    $('#countdown-minutes').textContent = pad(Math.floor(s % 3600 / 60));
    $('#countdown-seconds').textContent = pad(s % 60);
  }

  // ====== SOFT SNOW AND CONFETTI ======
  const cv = $('#snow-canvas'), ctx = cv.getContext('2d');
  let W, H, flakes = [], bits = [];
  const COLORS = ['#ffe1e6', '#f4a3b8', '#d4527a', '#f1d3a0', '#ffffff'];
  function size() {
    const r = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * r; cv.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0);
  }
  addEventListener('resize', size); size();
  const mkFlake = top => {
    const r = .8 + Math.random() * 2.6; // Vary flake size, speed, and opacity.
    return { x: Math.random() * W, y: top ? -10 : Math.random() * H, r, v: .25 + r * .2,
      a: .25 + Math.random() * .45, d: Math.random() * 6.3 };
  };
  flakes = Array.from({ length: W < 640 ? 38 : 70 }, () => mkFlake(false));

  function burst(x, y, count) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, s = 2 + Math.random() * (count > 30 ? 9 : 4);
      bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 3, w: 5 + Math.random() * 6,
        rot: Math.random() * 6, vr: (Math.random() - .5) * .4, life: 1,
        c: COLORS[Math.random() * COLORS.length | 0] });
    }
  }
  (function loop() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#fff0f4';
    for (const f of flakes) {
      f.d += .008; f.y += f.v; f.x += Math.sin(f.d) * .35;
      if (f.y > H + 5) Object.assign(f, mkFlake(true));
      ctx.globalAlpha = f.a; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.3); ctx.fill();
    }
    bits = bits.filter(p => p.life > 0);
    for (const p of bits) {
      p.vy += .22; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= .008;
      ctx.save(); ctx.globalAlpha = Math.max(p.life, 0); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2); ctx.restore();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  })();

  // ====== START THE CALENDAR ======
  document.body.classList.add('is-ready');
  syncClock().then(() => {
    render();
    setInterval(tick, 1000);
    addEventListener('resize', () => { if (gridCols() !== lastCols) render(); });
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) syncClock().then(render); });
})();