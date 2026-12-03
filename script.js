const LITE = matchMedia('(prefers-reduced-motion:reduce)').matches || (navigator.deviceMemory || 4) <= 2 || (navigator.hardwareConcurrency || 4) <= 4;
document.documentElement.classList.toggle('lite', LITE);
// Dure thaka shuru: 28 Nov 2026, 10:00 AM (Bangladesh time)
const START = Date.parse('2026-11-28T10:00:00+06:00');
// Shobar love click ek shathe gonar free service
const API = 'https://abacus.jasoncameron.dev';
const KEY = 'alwaysfahimjim/love-7k3q9';

const $ = id => document.getElementById(id);
const bn = s => String(s).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);

function yearsLater(n) {
  const d = new Date(START);
  d.setUTCFullYear(d.getUTCFullYear() + n);
  return d.getTime();
}
function parts(now) {
  let y = 0;
  while (yearsLater(y + 1) <= now) y++;
  const t = Math.max(0, Math.floor((now - yearsLater(y)) / 1000));
  const list = [['d', 'দিন', Math.floor(t / 86400)], ['h', 'ঘণ্টা', Math.floor(t / 3600) % 24],
    ['m', 'মিনিট', Math.floor(t / 60) % 60], ['s', 'সেকেন্ড', t % 60]];
  if (y > 0) list.unshift(['y', 'বছর', y]); // bosor shudhu 1 bosor purno hole
  return list;
}
function tick() {
  for (const [id, label, value] of parts(Date.now())) {
    let u = $('u-' + id);
    if (!u) {
      u = document.createElement('div');
      u.className = 'unit'; u.id = 'u-' + id;
      u.innerHTML = '<div class="num"></div><small>' + label + '</small>';
      id === 'y' ? $('clock').prepend(u) : $('clock').append(u);
    }
    const text = bn(id === 'y' || id === 'd' ? value : String(value).padStart(2, '0'));
    const num = u.firstChild;
    while (num.children.length > text.length) num.lastChild.remove();
    [...text].forEach((c, i) => {
      let box = num.children[i];
      if (!box) { box = document.createElement('div'); box.className = 'digit'; num.append(box); }
      const old = box.lastChild;
      if (old && old.textContent === c) return;
      const s = document.createElement('span'); s.textContent = c;
      if (old) { old.className = 'out'; setTimeout(() => old.remove(), 600); }
      box.append(s);
    });
  }
}
tick(); setInterval(tick, 250);

// love button
let total = 0, pending = 0, busy = false, online = true;
const show = () => $('count').textContent = bn(total + pending);
const store = {
  get() { try { return +localStorage.getItem('fj-love') || 0; } catch (e) { return 0; } },
  set(v) { try { localStorage.setItem('fj-love', v); } catch (e) {} }
};
async function call(action) {
  const r = await fetch(`${API}/${action}/${KEY}`, {cache: 'no-store'});
  if (r.status === 404) return 0;
  if (!r.ok) throw new Error(r.status);
  return (await r.json()).value;
}
function offline() {
  online = false;
  $('note').textContent = 'বার আপনি ভালোবাসা দিয়েছেন (এই ডিভাইসে)';
}
function onlineAgain() { online = true; $('note').textContent = 'বার ভালোবাসা এসেছে'; }
async function refresh() {
  if (busy || pending) return;
  try { total = await call('get'); onlineAgain(); } catch (e) { offline(); total = store.get(); }
  show();
}
async function flush() {
  if (busy || !pending) return;
  busy = true;
  try { total = await call('hit'); pending--; onlineAgain(); show(); }
  catch (e) { if (e.message !== '429') { offline(); total = store.get(); pending = 0; show(); } }
  busy = false;
  if (pending) setTimeout(flush, 400); // rate limit mene dhire pathano
}
$('heart').onclick = e => {
  store.set(store.get() + 1);
  if (online) { pending++; flush(); } else total = store.get();
  show();
  $('count').classList.remove('bump'); void $('count').offsetWidth; $('count').classList.add('bump');
  const b = $('heart').getBoundingClientRect();
  for (let i = 0; i < (LITE ? 6 : 12); i++) {
    const h = document.createElement('span');
    h.className = 'fly';
    h.textContent = ['❤️', '💖', '💕', '✨'][i % 4];
    h.style.cssText = `left:${b.x + b.width / 2 - 10}px;top:${b.y + b.height / 2 - 10}px;font-size:${16 + Math.random() * 20}px;--x:${(Math.random() - .5) * 300}px;--y:${-60 - Math.random() * 260}px;--r:${(Math.random() - .5) * 90}deg`;
    document.body.append(h);
    setTimeout(() => h.remove(), 1400);
  }
};
refresh(); setInterval(refresh, 15000);
addEventListener('pagehide', () => { while (pending > 1 && pending--) fetch(`${API}/hit/${KEY}`, {keepalive: true}); });

// twinkling stars
const cv = $('sky'), cx = cv.getContext('2d');
function size() { cv.width = innerWidth; cv.height = innerHeight; }
size(); addEventListener('resize', size);
const stars = Array.from({length: LITE ? 28 : 56}, () => [Math.random(), Math.random(), Math.random() * 1.8 + .4, Math.random() * 6]);
const hearts = Array.from({length: LITE ? 6 : 12}, () => [Math.random(), Math.random(), 10 + Math.random() * 16, 40000 + Math.random() * 40000, Math.random() * 6]);
let lastF = 0; const FI = LITE ? 50 : 33;
(function frame(now = 0) {
  if (document.hidden || now - lastF < FI) { requestAnimationFrame(frame); return; } lastF = now;
  cx.clearRect(0, 0, cv.width, cv.height);
  for (const [x, y, r, p] of stars) {
    cx.fillStyle = `rgba(255,255,255,${.25 + .55 * Math.abs(Math.sin(now / 900 + p))})`;
    cx.beginPath(); cx.arc(x * cv.width, ((y - now / 90000 * r) % 1 + 1) % 1 * cv.height, r, 0, 7); cx.fill();
  }
  cx.textAlign = 'center'; cx.fillStyle = '#f08aa3';
  for (const h of hearts) {
    const y = ((h[1] - now / h[3]) % 1 + 1) % 1;
    cx.globalAlpha = .4 * Math.sin(y * Math.PI); cx.font = h[2] + 'px serif';
    cx.fillText('♥', (h[0] + Math.sin(now / 1500 + h[4]) * .03) * cv.width, y * cv.height);
  }
  cx.globalAlpha = 1;
  requestAnimationFrame(frame);
})();

// ===== Admin panel + content =====
// Firebase config (nije boshan; khali thakle shudhu ei device-e save hobe)
const CFG = {db: '', key: '', mail: ''};   // db: https://PROJECT-default-rtdb.firebaseio.com , key: Web API key , mail: admin email
const PRE = 'fj@', LOCALPIN = '1111';
const DEF = {msgs: [
  {t: 'আজ {day} দিন হলো তোমার কাছ থেকে দূরে আছি 💔', on: 1, d: 6},
  {t: 'ঠিক {sec} সেকেন্ড ধরে তোমাকে মিস করছি...', on: 1, d: 8},
  {t: '{hour} ঘণ্টা পার হয়ে গেছে, তবু মনটা তোমার কাছেই পড়ে আছে ❤', on: 1, d: 6},
  {t: '{min} মিনিট... প্রতিটা মিনিটে শুধু তোমাকেই খুঁজি', on: 1, d: 6},
  {t: 'দূরত্ব যতই হোক, ভালোবাসা একটুও কমেনি 💖', on: 1, d: 6}], days: [], about: [], tag: 'আমরা দূরে আছি'};
let D = JSON.parse(JSON.stringify(DEF)), tok = null, editing = false;
const cloud = () => CFG.db && CFG.key && CFG.mail;
const f = n => n.toLocaleString('bn-BD');

async function load() {
  if (editing) return;
  try {
    let v = null;
    if (cloud()) v = await (await fetch(CFG.db + '/fj.json', {cache: 'no-store'})).json();
    else v = JSON.parse(localStorage.getItem('fj-data') || 'null');
    if (v && v.ok) D = {msgs: v.msgs || [], days: v.days || [], about: v.about || [], tag: v.tag == null ? DEF.tag : v.tag};
  } catch (e) {}
  renderDays(); say(); $('tag').textContent = D.tag; $('tag').hidden = !D.tag;
}
function rel(d) {
  const t = Date.parse(d + 'T00:00:00+06:00'), now = Date.now();
  if (now >= t + 864e5) return f(Math.floor((now - t) / 864e5)) + ' দিন আগে';
  if (now >= t) return 'আজই! 🎉';
  return 'আর ' + f(Math.ceil((t - now) / 864e5)) + ' দিন বাকি';
}
function renderDays() {
  const box = $('days'), L = D.days.filter(x => x.on && x.date && x.title).sort((a, b) => a.date < b.date ? -1 : 1);
  box.hidden = !L.length; box.replaceChildren();
  L.forEach(x => {
    const c = document.createElement('div'); c.className = 'card day';
    const h = document.createElement('h3'); h.className = 'hl';
    [...x.title].forEach((ch, i) => { const s = document.createElement('span'); s.textContent = ch; s.style.setProperty('--i', i); h.append(s); });
    const p = document.createElement('p');
    p.textContent = new Date(x.date + 'T12:00:00+06:00').toLocaleDateString('bn-BD', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Dhaka'}) + ' · ' + rel(x.date);
    c.append(h, p); box.append(c);
  });
}

// timer-er niche ghure ghure kotha
let si = 0, st = Date.now();
function fill(t) {
  const s = Math.max(0, Math.floor((Date.now() - START) / 1e3));
  return t.replace(/\{sec\}/g, f(s)).replace(/\{min\}/g, f(Math.floor(s / 60))).replace(/\{hour\}/g, f(Math.floor(s / 3600))).replace(/\{day\}/g, f(Math.floor(s / 86400)));
}
function say() {
  const L = D.msgs.filter(m => m.on && m.t), e = $('say');
  if (!L.length) { e.textContent = ''; return; }
  if (si >= L.length) si = 0;
  let m = L[si];
  if (L.length > 1 && Date.now() - st >= (+m.d || 6) * 1e3) { si = (si + 1) % L.length; st = Date.now(); m = L[si]; }
  const key = si + ':' + m.t, t = fill(m.t);
  if (e.dataset.k !== key) { e.dataset.k = key; e.classList.remove('in'); void e.offsetWidth; e.classList.add('in'); }
  if (e.textContent !== t) e.textContent = t;
}
setInterval(say, 1000); load(); setInterval(load, 30000);

// admin
const mk = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const norm = s => s.replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)).trim();
async function login(pin) {
  if (!cloud()) return pin === LOCALPIN;
  try {
    const r = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=' + CFG.key, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({email: CFG.mail, password: PRE + pin, returnSecureToken: true})});
    const j = await r.json(); if (!j.idToken) return false; tok = j.idToken; return true;
  } catch (e) { return false; }
}
async function save() {
  const body = JSON.stringify({ok: 1, msgs: D.msgs, days: D.days, about: D.about, tag: D.tag});
  try {
    if (!cloud()) { localStorage.setItem('fj-data', body); return true; }
    return (await fetch(CFG.db + '/fj.json?auth=' + tok, {method: 'PUT', body})).ok;
  } catch (e) { return false; }
}
function panel() {
  if (document.querySelector('.ov')) return;
  editing = true; document.documentElement.style.overflow = 'hidden';
  const o = mk('div', 'ov'), b = mk('div', 'pn'); o.append(b); document.body.append(o);
  const close = () => { o.remove(); editing = false; document.documentElement.style.overflow = ''; load(); };
  const head = sub => {
    const h = mk('div', 'ph'), im = mk('img'), t = mk('div'), x = mk('button', 'bt g x', '✕');
    im.src = 'logo.png'; im.alt = ''; t.append(mk('b', 0, 'Fahim & Jim'), mk('small', 0, sub)); x.onclick = close;
    h.append(im, t, x); return h;
  };
  const lock = () => {
    const c = mk('div', 'lk'), i = mk('input'), go = mk('button', 'bt', 'ঢুকুন'), s = mk('p', 'st');
    i.type = 'password'; i.inputMode = 'numeric'; i.placeholder = '••••'; i.autocomplete = 'off';
    const run = async () => {
      s.textContent = 'যাচাই হচ্ছে...';
      if (await login(norm(i.value))) edit();
      else { s.textContent = 'ভুল পাসওয়ার্ড'; i.value = ''; c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); }
    };
    go.onclick = run; i.onkeydown = e => { if (e.key === 'Enter') run(); };
    c.append(mk('div', 'ic', '🔐'), mk('h2', 0, 'শুধু আমাদের জন্য'), mk('p', 'tip', 'অ্যাডমিন পাসওয়ার্ড দিন'), i, go, s);
    b.replaceChildren(head('PRIVATE ADMIN'), c); setTimeout(() => i.focus(), 400);
  };
  const edit = () => {
    let tab = 0;
    const tabs = mk('div', 'tabs'), pb = mk('div', 'pb'), pf = mk('div', 'pf');
    const sw = m => { const l = mk('label', 'sw'), c = mk('input'); c.type = 'checkbox'; c.checked = !!m.on; c.onchange = () => m.on = c.checked ? 1 : 0; l.append(c, mk('i')); return l; };
    const del = (k, m, card) => { const x = mk('button', 'bt d', '🗑'); x.onclick = () => { D[k] = D[k].filter(z => z !== m); card.remove(); }; return x; };
    const draw = () => {
      tabs.replaceChildren(...['✏️ হেডলাইন', '💬 টাইমার', '🎉 বিশেষ দিন', '📖 আমাদের কথা', '💌 গোপন বার্তা'].map((n, k) => { const t = mk('button', k === tab ? 'on' : '', n); t.onclick = () => { tab = k; draw(); }; return t; }));
      const L = mk('div'), add = mk('button', 'bt', '+ নতুন যোগ করুন');
      const tips = ['নামের নিচের লেখাটা এখান থেকে বদলাতে পারবেন। খালি রাখলে লেখাটা দেখাবে না।', 'লেখায় {day} {hour} {min} {sec} দিলে নিজে থেকে সংখ্যা বসবে।', 'এখানের দিনগুলো হেডলাইনের মতো অ্যানিমেশনে দেখাবে।', 'ওয়েবসাইটের "আমাদের কথা" বাটনে চাপলে এগুলো সুন্দর করে ভেসে উঠবে।', 'ভালোবাসা সেকশন থেকে আসা গোপন কথাগুলো এখানে দেখবেন।'];
      if (tab === 0) {
        const i = mk('input'), c = mk('div', 'it'); i.value = D.tag || ''; i.placeholder = 'যেমন: আমরা দূরে আছি'; i.oninput = () => D.tag = i.value; c.append(i); L.append(c); add.hidden = true;
      } else if (tab === 1) {
        D.msgs.forEach(m => {
          const c = mk('div', 'it'), r = mk('div', 'r'), t = mk('textarea'), d = mk('input');
          t.rows = 2; t.value = m.t; t.oninput = () => m.t = t.value;
          d.type = 'number'; d.min = 2; d.value = m.d || 6; d.oninput = () => m.d = +d.value;
          r.append(sw(m), mk('span', 'lb', 'দেখান'), mk('span', 'lb sp', 'সেকেন্ড'), d, del('msgs', m, c)); c.append(t, r); L.append(c);
        });
        add.onclick = () => { D.msgs.push({t: '', on: 1, d: 6}); draw(); };
      } else if (tab === 2) {
        D.days.forEach(m => {
          const c = mk('div', 'it'), r = mk('div', 'r'), a = mk('input'), t = mk('input');
          a.type = 'date'; a.value = m.date || ''; a.oninput = () => m.date = a.value;
          t.value = m.title || ''; t.placeholder = 'শিরোনাম (যেমন: আমাদের প্রথম দেখা)'; t.oninput = () => m.title = t.value;
          r.append(sw(m), a, del('days', m, c)); c.append(r, t); L.append(c);
        });
        add.onclick = () => { D.days.push({date: '', title: '', on: 1}); draw(); };
      } else if (tab === 3) {
        D.about.forEach(m => {
          const c = mk('div', 'it'), r = mk('div', 'r'), a = mk('input'), t = mk('input'), x = mk('textarea');
          a.type = 'date'; a.value = m.date || ''; a.oninput = () => m.date = a.value;
          t.value = m.title || ''; t.placeholder = 'শিরোনাম (যেমন: প্রথম পরিচয়)'; t.oninput = () => m.title = t.value;
          x.rows = 4; x.value = m.text || ''; x.placeholder = 'আমাদের সম্পর্কে যা লিখতে চান...'; x.oninput = () => m.text = x.value;
          r.append(sw(m), a, del('about', m, c)); c.append(r, t, x); L.append(c);
        });
        add.onclick = () => { D.about.push({date: '', title: '', text: '', on: 1}); draw(); };
      } else {
        add.hidden = true; L.textContent = 'লোড হচ্ছে...';
        getIn().then(a => L.replaceChildren(...(a.length ? a.map(m => {
          const c = mk('div', 'it'), x = mk('button', 'bt d', '🗑 মুছুন');
          x.onclick = async () => { await delIn(m.id); draw(); };
          c.append(mk('small', 0, new Date(m.at).toLocaleString('bn-BD')), mk('p', 0, m.t), x); return c;
        }) : [mk('p', 'tip', 'এখনও কোনো গোপন কথা আসেনি।')])));
      }
      pb.replaceChildren(mk('p', 'tip', tips[tab]), L, add);
    };
    const sv = mk('button', 'bt', '💾 সেভ করুন'), s = mk('span', 'st');
    sv.onclick = async () => { s.textContent = '...'; s.textContent = await save() ? 'সেভ হয়েছে ✓' : 'সেভ হয়নি, আবার লগইন করুন'; };
    pf.append(sv, s); draw();
    b.replaceChildren(head('ADMIN PANEL'), tabs, pb, pf);
  };
  lock();
}
const ft = $('ft'); let lt = 0;
ft.addEventListener('dblclick', e => { e.preventDefault(); panel(); });
ft.addEventListener('touchend', e => { const n = Date.now(); if (n - lt < 400) { lt = 0; e.preventDefault(); panel(); } else lt = n; });

// shadharon surokkha (shudhu dekhate nirutshahito kore)
addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (e.key === 'F12' || (e.ctrlKey && (k === 'u' || k === 's')) || (e.ctrlKey && e.shiftKey && 'ijc'.includes(k))) e.preventDefault();
});

// ===== গোপন কথা (inbox) + আমাদের কথা =====
const INK = 'fj-in';
const lin = () => { try { return JSON.parse(localStorage.getItem(INK) || '[]'); } catch (e) { return []; } };
async function getIn() {
  try {
    if (!cloud()) return lin().map((m, i) => ({...m, id: i})).reverse();
    const v = await (await fetch(CFG.db + '/fj_in.json?auth=' + tok)).json();
    return Object.entries(v || {}).map(([id, m]) => ({...m, id})).sort((a, b) => b.at - a.at);
  } catch (e) { return []; }
}
async function delIn(id) {
  try {
    if (!cloud()) { const a = lin(); a.splice(id, 1); localStorage.setItem(INK, JSON.stringify(a)); return; }
    await fetch(CFG.db + '/fj_in/' + id + '.json?auth=' + tok, {method: 'DELETE'});
  } catch (e) {}
}
$('send').onclick = async () => {
  const t = $('secret').value.trim(), s = $('sent'); if (!t) return;
  $('send').disabled = true; s.textContent = 'পাঠানো হচ্ছে...';
  let ok = true;
  try {
    const m = {t, at: Date.now()};
    if (!cloud()) { const a = lin(); a.push(m); localStorage.setItem(INK, JSON.stringify(a)); }
    else ok = (await fetch(CFG.db + '/fj_in.json', {method: 'POST', body: JSON.stringify(m)})).ok;
  } catch (e) { ok = false; }
  $('send').disabled = false;
  s.textContent = ok ? 'গোপন কথা পৌঁছে গেছে 💖' : 'পাঠানো যায়নি, আবার চেষ্টা করুন';
  if (ok) $('secret').value = '';
};
$('story').onclick = () => {
  if (document.querySelector('.ov')) return;
  const o = mk('div', 'ov'), b = mk('div', 'pn story'), h = mk('div', 'ph'), pb = mk('div', 'pb'), x = mk('button', 'bt g x', '✕');
  const im = mk('img'), t = mk('div'); im.src = 'logo.png'; im.alt = ''; t.append(mk('b', 0, 'আমাদের কথা'), mk('small', 0, 'FAHIM & JIM'));
  x.onclick = () => o.remove(); o.onclick = e => { if (e.target === o) o.remove(); };
  h.append(im, t, x);
  const L = D.about.filter(m => m.on && (m.title || m.text)).sort((a, b) => (a.date || '9') < (b.date || '9') ? -1 : 1);
  if (!L.length) pb.append(mk('p', 'tip', 'আমাদের গল্প খুব শিগগিরই এখানে ফুটে উঠবে ✨'));
  L.forEach(m => {
    const c = mk('div', 'it');
    if (m.date) c.append(mk('small', 0, new Date(m.date + 'T12:00:00+06:00').toLocaleDateString('bn-BD', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Dhaka'})));
    if (m.title) c.append(mk('h3', 0, m.title));
    if (m.text) c.append(mk('p', 0, m.text));
    pb.append(c);
  });
  b.append(h, pb); o.append(b); document.body.append(o);
};

// নামের অক্ষর একে একে ফুটে ওঠা
document.querySelectorAll('h1 .nm').forEach((e, k) => {
  const t = e.textContent; e.textContent = '';
  [...t].forEach((c, i) => { const l = document.createElement('i'); l.textContent = c; l.style.setProperty('--i', i + k * 6); e.append(l); });
});
