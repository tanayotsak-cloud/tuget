/* TU-GET ติวด่วน — single-page app (no build step) */
(function () {
'use strict';

const VOCAB = window.VOCAB || [];
const LESSONS = (window.LESSONS || []).flat();
const MOCKS = window.MOCKS || [];
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const app = $('#app');
const L = 'ABCD';

/* ---------- storage ---------- */
const KEY = 'tuget-progress-v1';
let S;
function load() {
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  S.lessons = S.lessons || {}; S.words = S.words || {}; S.mocks = S.mocks || {};
  S.wrong = S.wrong || {}; S.rate = S.rate || 0.9; S.day = S.day || {};
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
load();
function applyPrefs() {
  const d = document.documentElement;
  d.dataset.theme = S.theme || 'sepia';
  d.style.setProperty('--fs', (S.fs || 17) + 'px');
  d.classList.toggle('calm', S.calm !== false);
  const bg = getComputedStyle(d).getPropertyValue('--bg').trim();
  const m = document.querySelector('meta[name="theme-color"]'); if (m && bg) m.content = bg;
}
applyPrefs();
const THEMES = [['sepia', 'ถนอมสายตา'], ['light', 'สว่าง'], ['dark', 'มืด']];
function prefBar() {
  return `<span class="seg"><button data-fs="-1" aria-label="ตัวเล็กลง">ก−</button><button data-fs="1" aria-label="ตัวใหญ่ขึ้น" style="font-size:18px">ก+</button></span>
    <span class="seg">${THEMES.map(([k, n]) => `<button data-th="${k}" class="${(S.theme || 'sepia') === k ? 'on' : ''}">${n}</button>`).join('')}</span>`;
}
function bindPrefs(redraw) {
  $$('[data-fs]').forEach(b => b.onclick = () => { S.fs = Math.max(14, Math.min(26, (S.fs || 17) + 2 * +b.dataset.fs)); save(); applyPrefs(); });
  $$('[data-th]').forEach(b => b.onclick = () => { S.theme = b.dataset.th; save(); applyPrefs(); $$('[data-th]').forEach(x => x.classList.toggle('on', x === b)); if (redraw) redraw(); });
}
/* offline */
let offlineReady = false;
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => {
    offlineReady = true; const el = $('#offst'); if (el) el.innerHTML = offlineHTML();
  }).catch(() => {});
}
function offlineHTML() {
  return offlineReady ? '✅ <span><b>พร้อมใช้ออฟไลน์แล้ว</b><br><small class="muted">ปิดเน็ต/โหมดเครื่องบินก็เปิดเว็บนี้ได้ ทุกบทเรียน ศัพท์ และข้อสอบอยู่ในเครื่องแล้ว</small></span>'
    : '⏳ <span><b>กำลังเตรียมโหมดออฟไลน์…</b><br><small class="muted">เปิดหน้านี้ตอนมีเน็ตไว้สักครั้ง แล้วรอให้ขึ้น ✅</small></span>';
}
function today() { return new Date().toISOString().slice(0, 10); }
function bump(k, n = 1) { const d = today(); S.day[d] = S.day[d] || {}; S.day[d][k] = (S.day[d][k] || 0) + n; }

/* ---------- utils ---------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const pct = (a, b) => b ? Math.round(a * 100 / b) : 0;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 1600); }
const shortTh = th => String(th).split(/[;；]/)[0].trim();
const cleanWord = w => String(w).replace(/\s*\(.*?\)\s*/g, ' ').replace(/\//g, ' or ').trim();
function fmtQ(t) {
  return esc(t)
    .replace(/\{([ABCD])\|(.+?)\}/g, (m, k, x) => `<u class="ul" data-l="${k}">${x}<sub>${k}</sub></u>`)
    .replace(/\*\*(.+?)\*\*/g, '<b class="hl">$1</b>')
    .replace(/_{3,}/g, '<span class="gap">_____</span>')
    .replace(/\n/g, '<br>');
}
function errParts(q) { const out = []; String(q).replace(/\{([ABCD])\|(.+?)\}/g, (m, k, x) => out.push(x)); return out; }

/* ---------- speech ---------- */
let voice = null, thVoice = null;
const NATURAL = /Natural|Neural|Premium|Enhanced|Siri|Online|Wavenet|Studio/i;
function voiceScore(v, lang) {
  let s = 0;
  if (NATURAL.test(v.name)) s += 60;                       // neural / premium voices sound most human
  if (/Google/i.test(v.name)) s += 25;
  if (lang === 'en') {
    if (/en[-_]US/i.test(v.lang)) s += 15;
    if (/Ava|Jenny|Aria|Ana|Emma|Michelle|Samantha|Zoe|Nicky|Allison|Zira|Libby|Sonia|Female/i.test(v.name)) s += 12; // bright, friendly voices
  } else if (/Premwadee|Kanya|Narisa/i.test(v.name)) s += 12;
  if (/Compact|eSpeak/i.test(v.name)) s -= 40;
  if (v.localService) s += 3;
  return s;
}
function voicesFor(lang) {
  if (!('speechSynthesis' in window)) return [];
  const re = lang === 'en' ? /^en[-_]/i : /^th/i;
  const off = !navigator.onLine;
  return speechSynthesis.getVoices().filter(v => re.test(v.lang) && (!off || v.localService)).sort((a, b) => voiceScore(b, lang) - voiceScore(a, lang));
}
function pickVoice() {
  if (!('speechSynthesis' in window)) return;
  const en = voicesFor('en'), th = voicesFor('th');
  voice = en.find(v => v.name === S.enVoice) || en[0] || null;
  thVoice = th.find(v => v.name === S.thVoice) || th[0] || null;
}
window.addEventListener('online', pickVoice); window.addEventListener('offline', pickVoice);
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function speak(text, rate) {
  if (!('speechSynthesis' in window)) { toast('เครื่องนี้ไม่รองรับเสียงอ่าน'); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(cleanWord(text));
  u.lang = 'en-US'; u.rate = rate || S.rate; u.pitch = S.pitch || 1.1; if (voice) u.voice = voice;
  speechSynthesis.speak(u);
}
document.addEventListener('click', e => {
  const s = e.target.closest('[data-say]');
  if (s) { e.stopPropagation(); speak(s.dataset.say); return; }
  const sp = e.target.closest('.say');
  if (sp) speak(sp.textContent);
});

/* ---------- vocab progress ---------- */
const wlv = id => (S.words[id] && S.words[id].l) || 0;
function setW(id, ok) {
  const w = S.words[id] || { l: 0 };
  w.l = ok ? Math.min(3, w.l + 1) : 0; w.t = Date.now(); if (!ok) w.miss = (w.miss || 0) + 1;
  S.words[id] = w; bump(ok ? 'wordOk' : 'wordBad'); save();
}
const learnedCount = () => Object.values(S.words).filter(w => w.l >= 2).length;
const SET = 20;
const setsCount = () => Math.ceil(VOCAB.length / SET);
const setWords = i => VOCAB.slice(i * SET, i * SET + SET);
function deckFrom(key) {
  if (key === 'weak') return VOCAB.filter(w => S.words[w.id] && S.words[w.id].l < 2);
  if (key === 'p1') return pick(VOCAB.filter(w => w.p === 1).slice(0, 300), 20);
  if (key === 'mix') return pick(VOCAB.slice(0, (Math.max(1, nextSet()) + 1) * SET), 20);
  return setWords(+key);
}
function nextSet() { for (let i = 0; i < setsCount(); i++) if (setWords(i).some(w => wlv(w.id) < 2)) return i; return 0; }
function distract(word, field, n = 3) {
  const near = VOCAB.slice(Math.max(0, word.id - 60), word.id + 60).filter(w => w.id !== word.id && w[field] !== word[field]);
  const same = near.filter(w => w.pos && word.pos && w.pos[0] === word.pos[0]);
  const pool = same.length >= n ? same : near;
  const out = []; const seen = new Set([shortTh(word.th), word.w.toLowerCase()]);
  for (const w of shuffle(pool)) { const k = field === 'th' ? shortTh(w.th) : w.w.toLowerCase(); if (!seen.has(k)) { seen.add(k); out.push(w); } if (out.length === n) break; }
  return out;
}

/* ---------- wrong-answer bank ---------- */
function markWrong(key, isWrong) { if (isWrong) S.wrong[key] = Date.now(); else delete S.wrong[key]; save(); }
function qByKey(key) {
  const p = key.split(':');
  if (p[0] === 'L') { const l = LESSONS.find(x => x.id === p[1]); return l && l.quiz[+p[2]] && { q: l.quiz[+p[2]], from: 'บทเรียน: ' + l.title }; }
  if (p[0] === 'M') { const m = flatMock(p[1]); const it = m && m.items[+p[2]]; return it && { q: it.q, from: m.mock.title + ' ข้อ ' + (+p[2] + 1), ctx: it }; }
  return null;
}

/* ---------- question renderer ---------- */
function qHTML(q, st) {
  // st: {picked, reveal, num}
  const isErr = q.type === 'error' || /\{A\|/.test(q.q || '');
  let stem = q.q ? fmtQ(q.q) : '';
  if (isErr && st.picked != null) {
    stem = stem.replace(/<u class="ul" data-l="([ABCD])">/g, (m, k) => {
      const i = L.indexOf(k); let c = '';
      if (st.reveal) { if (i === q.ans) c = ' right'; else if (i === st.picked) c = ' wrong'; } else if (i === st.picked) c = ' pickd';
      return `<u class="ul${c}" data-l="${k}">`;
    });
  }
  const opts = isErr ? errParts(q.q) : (q.opts || []);
  const ob = opts.map((o, i) => {
    let c = '';
    if (st.reveal) { if (i === q.ans) c = ' right'; else if (i === st.picked) c = ' wrong'; }
    else if (i === st.picked) c = ' sel';
    return `<button class="opt${c}" data-opt="${i}" ${st.reveal ? 'disabled' : ''}><span class="k">${L[i]}</span><span>${isErr ? esc(o) : fmtQ(o)}</span></button>`;
  }).join('');
  let exp = '';
  if (st.reveal) {
    const ok = st.picked === q.ans;
    exp = (st.picked != null ? `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? '✓ ถูกต้อง เก่งมาก!' : '✗ ยังไม่ถูก คำตอบคือ ' + L[q.ans]}</div>` : `<div class="fb no">ไม่ได้ตอบ · คำตอบคือ ${L[q.ans]}</div>`) +
      `<div class="exp">${isErr && q.fix ? `<b>แก้เป็น:</b> <span style="font-family:Nunito">${esc(q.fix)}</span><br>` : ''}${esc(q.exp || '')}</div>`;
  }
  return `<div class="q">${st.num ? `<b>${st.num}.</b> ` : ''}${isErr ? '<small class="muted">หาส่วนที่ผิด</small><br>' : ''}${stem}</div><div class="opts">${ob}</div>${exp}`;
}

/* ---------- router ---------- */
let cleanup = null;
function route() {
  if (cleanup) { cleanup(); cleanup = null; }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const parts = (location.hash.replace(/^#\/?/, '') || '').split('/');
  const r = parts[0] || '';
  $$('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === (r === 'lesson' ? 'learn' : r === 'game' || r === 'words' ? 'vocab' : r === 'take' || r === 'result' ? 'mock' : r || 'home')));
  app.classList.remove('wide');
  const views = { '': home, learn, lesson, read, listen, vocab, words, game, mock, take, result, review };
  window.scrollTo(0, 0);
  (views[r] || home)(...parts.slice(1));
}
window.addEventListener('hashchange', route);

/* ---------- home ---------- */
function home() {
  const done = LESSONS.filter(l => S.lessons[l.id] && S.lessons[l.id].done).length;
  const next = LESSONS.find(l => !(S.lessons[l.id] && S.lessons[l.id].done));
  const lw = learnedCount();
  const mocksDone = MOCKS.filter(m => S.mocks[m.id] && S.mocks[m.id].best != null);
  const wrongN = Object.keys(S.wrong).length;
  const minsLeft = LESSONS.filter(l => !(S.lessons[l.id] && S.lessons[l.id].done)).reduce((a, l) => a + (l.mins || 10), 0);
  const d = S.day[today()] || {};
  app.innerHTML = `
  <h1>สวัสดี! วันนี้ลุยกันเลย 💪</h1>
  <p class="sub">เรียนทีละขั้น · ท่องศัพท์ที่ออกบ่อยก่อน · ลองทำข้อสอบจำลองจับเวลา</p>
  <div class="card t-pink">
    <div class="row between"><b>${next ? 'บทเรียนถัดไป' : 'เรียนครบทุกบทแล้ว 🎉'}</b><span class="pill">${done}/${LESSONS.length} บท</span></div>
    ${next ? `<p style="margin:6px 0 10px;font-size:19px">${esc(next.title)}</p>` : '<p>ไปทำข้อสอบจำลองหรือทวนข้อผิดต่อได้เลย</p>'}
    <div class="bar"><i style="width:${pct(done, LESSONS.length)}%"></i></div>
    <div class="row between mt"><small class="muted">${minsLeft ? 'เหลือประมาณ ' + minsLeft + ' นาที' : ''}</small>
    ${next ? `<a class="btn" href="#/lesson/${next.id}">เรียนต่อ →</a>` : `<a class="btn" href="#/mock">ทำข้อสอบจำลอง →</a>`}</div>
  </div>
  <div class="grid g3 mt">
    <div class="card stat"><small class="muted">ศัพท์ที่จำได้แล้ว</small><span class="n">${lw}</span><div class="bar"><i style="width:${pct(lw, Math.min(VOCAB.length, 600))}%"></i></div><small class="muted">เป้าแรก: 600 คำแรก</small></div>
    <div class="card stat"><small class="muted">ข้อสอบจำลอง</small><span class="n">${mocksDone.length}/${MOCKS.length}</span><small class="muted">${mocksDone.length ? 'ล่าสุด ' + mocksDone.map(m => S.mocks[m.id].last).slice(-1)[0] + ' คะแนน' : 'ยังไม่ได้ทำ'}</small></div>
    <div class="card stat"><small class="muted">วันนี้</small><span class="n">${(d.wordOk || 0) + (d.qOk || 0)}</span><small class="muted">ข้อ/คำที่ตอบถูกวันนี้</small></div>
  </div>
  <h2>ไปที่</h2>
  <div class="grid g2">
    <a class="tile t-sky" href="#/learn"><span class="em">📘</span><b>บทเรียนทีละขั้น</b><small>Structure · Vocabulary · Reading พร้อมแบบทดสอบท้ายบท</small></a>
    <a class="tile t-mint" href="#/vocab"><span class="em">🃏</span><b>เกมคำศัพท์</b><small>${VOCAB.length.toLocaleString()} คำ เรียงจากคำที่น่าจะออกมากที่สุด</small></a>
    <a class="tile t-sun" href="#/mock"><span class="em">📝</span><b>ข้อสอบจำลอง ${MOCKS.length} ชุด</b><small>100 ข้อ 3 ชั่วโมง เหมือนสนามจริง มีเฉลยละเอียด</small></a>
    <a class="tile t-lav" href="#/review"><span class="em">🔁</span><b>ทวนข้อที่ผิด</b><small>${wrongN ? wrongN + ' ข้อรอทวนอยู่' : 'ยังไม่มีข้อผิด'}</small></a>
  </div>
  <div class="card mt offline" id="offst">${offlineHTML()}</div>
  <div class="grid g2" style="margin-top:12px">
    <a class="tile t-mint" href="#/listen"><span class="em">🎧</span><b>โหมดฟัง (เมาเครื่องใช้อันนี้)</b><small>หลับตาฟังศัพท์และบทเรียน ไม่ต้องมองจอ</small></a>
    <a class="tile t-sun" href="#/read"><span class="em">📖</span><b>โหมดอ่าน</b><small>รวมทุกบทเป็นหน้าเดียว ตัวใหญ่ สีถนอมสายตา ไม่มีอะไรขยับ</small></a>
  </div>
  <h2>ตั้งค่า</h2>
  <div class="card">
    <div class="row between"><span>ตัวอักษร / สีพื้น</span><span class="row" style="gap:6px">${prefBar()}</span></div>
    <div class="row between mt"><span>ปิดภาพเคลื่อนไหว (ลดอาการเวียนหัว)</span><input type="checkbox" id="calm" ${S.calm !== false ? 'checked' : ''} style="width:22px;height:22px"></div>
    <div class="row between mt"><span>ความเร็วเสียงอ่าน</span>
      <select id="rate"><option value="0.7">ช้า</option><option value="0.9">ปกติ</option><option value="1.05">เร็ว</option></select>
      <button class="btn small ghost" data-say="Welcome to the TU-GET practice site">🔊 ทดสอบเสียง</button></div>
    <div class="row between mt"><small class="muted">ความคืบหน้าบันทึกในเบราว์เซอร์เครื่องนี้</small><button class="btn small ghost" id="reset">ล้างความคืบหน้า</button></div>
  </div>`;
  const rs = $('#rate'); rs.value = String(S.rate); if (!rs.value) rs.value = '0.9';
  rs.onchange = () => { S.rate = +rs.value; save(); };
  bindPrefs();
  $('#calm').onchange = e => { S.calm = e.target.checked; save(); applyPrefs(); };
  $('#reset').onclick = () => { if (confirm('ล้างความคืบหน้าทั้งหมด? ย้อนกลับไม่ได้')) { try { localStorage.removeItem(KEY); } catch (e) {} load(); route(); } };
}

/* ---------- lessons ---------- */
function learn() {
  const units = [];
  LESSONS.forEach(l => { let u = units.find(x => x.name === l.unit); if (!u) units.push(u = { name: l.unit, ls: [] }); u.ls.push(l); });
  const icons = { 'เริ่มต้น': '🌱', Structure: '🧩', Vocabulary: '🔤', Reading: '📖', 'วันสอบ': '🎒' };
  app.innerHTML = `<h1>บทเรียน</h1><p class="sub">เรียงตามลำดับที่ควรเรียน: เรื่องที่ออกบ่อยและได้คะแนนง่ายมาก่อน</p>` +
    (LESSONS.length ? '' : '<div class="card">กำลังเตรียมบทเรียน…</div>') +
    units.map(u => `<div class="unit"><h2>${icons[u.name] || '⭐'} ${esc(u.name)}</h2>` + u.ls.map(l => {
      const st = S.lessons[l.id] || {};
      return `<a class="lrow ${st.done ? 'done' : ''}" href="#/lesson/${l.id}"><span class="chk">${st.done ? '✓' : (LESSONS.indexOf(l) + 1)}</span><span class="t">${esc(l.title)}<br><small>${l.mins || 10} นาที · ${l.quiz ? l.quiz.length : 0} ข้อท้ายบท${st.best != null ? ' · ทำได้ ' + st.best + '/' + l.quiz.length : ''}</small></span><span>›</span></a>`;
    }).join('') + '</div>').join('');
}

function lesson(id, mode) {
  const l = LESSONS.find(x => x.id === id);
  if (!l) { location.hash = '#/learn'; return; }
  const st = S.lessons[id] = S.lessons[id] || {};
  let i = mode === 'quiz' ? l.steps.length : Math.min(st.step || 0, l.steps.length);
  const idx = LESSONS.indexOf(l);
  function draw() {
    if (i >= l.steps.length) return quiz();
    st.step = i; save();
    const s = l.steps[i];
    app.innerHTML = `<div class="row between"><a href="#/learn" class="muted">‹ บทเรียน</a><small class="muted">บทที่ ${idx + 1} · ${esc(l.unit)}</small></div>
      <h1>${esc(l.title)}</h1>
      <div class="dots">${l.steps.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}<i></i></div>
      <div class="card lesson"><h2 style="margin-top:0">${i + 1}. ${esc(s.h)}</h2>${s.html}</div>
      <div class="row between mt"><button class="btn ghost" id="prev" ${i ? '' : 'disabled'}>‹ ย้อน</button>
      <button class="btn" id="next">${i === l.steps.length - 1 ? 'ไปทำแบบทดสอบ ✏️' : 'ต่อไป ›'}</button></div>`;
    $('#prev').onclick = () => { i--; draw(); window.scrollTo(0, 0); };
    $('#next').onclick = () => { i++; draw(); window.scrollTo(0, 0); };
  }
  function quiz() {
    const qs = l.quiz || [];
    let k = 0, score = 0, picked = null;
    function dq() {
      if (k >= qs.length) return fin();
      const q = qs[k];
      app.innerHTML = `<div class="row between"><a href="#/lesson/${id}" class="muted" id="back">‹ กลับไปอ่านบทเรียน</a><span class="pill">ข้อ ${k + 1}/${qs.length}</span></div>
        <h1>แบบทดสอบท้ายบท</h1><div class="bar"><i style="width:${pct(k, qs.length)}%"></i></div>
        <div class="card mt" id="qb">${qHTML(q, { picked, reveal: picked != null })}</div>
        <div class="row mt" style="justify-content:flex-end">${picked != null ? `<button class="btn" id="nx">${k === qs.length - 1 ? 'ดูผล' : 'ข้อต่อไป ›'}</button>` : ''}</div>`;
      $('#back').onclick = e => { e.preventDefault(); st.step = 0; save(); i = 0; draw(); };
      $$('#qb [data-opt]').forEach(b => b.onclick = () => {
        if (picked != null) return;
        picked = +b.dataset.opt; const ok = picked === q.ans; if (ok) score++;
        bump(ok ? 'qOk' : 'qBad'); markWrong(`L:${id}:${k}`, !ok); dq();
      });
      const nx = $('#nx'); if (nx) nx.onclick = () => { k++; picked = null; dq(); window.scrollTo(0, 0); };
    }
    function fin() {
      st.done = true; st.step = 0; st.best = Math.max(st.best || 0, score); save();
      const nxt = LESSONS[idx + 1];
      const p = pct(score, qs.length);
      app.innerHTML = `<div class="card center mt"><div class="burst">${p >= 80 ? '🎉' : p >= 50 ? '👍' : '🌱'}</div>
        <div class="score-big">${score}/${qs.length}</div>
        <p>${p >= 80 ? 'สุดยอด! เข้าใจบทนี้แล้ว' : p >= 50 ? 'ดีเลย ข้อที่ผิดจะไปรออยู่ในหน้า "ทวนข้อผิด"' : 'ไม่เป็นไร อ่านทวนอีกรอบแล้วลองใหม่นะ'}</p>
        <div class="row" style="justify-content:center">
        <a class="btn ghost" href="#/lesson/${id}/quiz" id="again">ทำใหม่</a>
        ${nxt ? `<a class="btn" href="#/lesson/${nxt.id}">บทถัดไป ›</a>` : `<a class="btn" href="#/mock">ไปทำข้อสอบจำลอง ›</a>`}</div></div>`;
      $('#again').onclick = e => { e.preventDefault(); k = 0; score = 0; picked = null; dq(); };
    }
    dq();
  }
  draw();
}

/* ---------- reading mode: every lesson on one long, calm page ---------- */
function read() {
  const units = [];
  LESSONS.forEach(l => { let u = units.find(x => x.name === l.unit); if (!u) units.push(u = { name: l.unit, ls: [] }); u.ls.push(l); });
  const top = VOCAB.slice(0, 300);
  app.innerHTML = `<div class="rbar">${prefBar()}<button class="btn ghost small" id="totoc">สารบัญ</button><a class="btn ghost small" href="#/listen">🎧 ฟังแทน</a></div>
  <article class="reader">
    <h1 style="margin-top:14px">โหมดอ่าน ✈️</h1>
    <p class="muted">อ่านต่อเนื่องได้ทั้งเล่ม ไม่ต้องกดทีละขั้น ใช้ได้แม้ไม่มีเน็ต · ระบบจำตำแหน่งที่อ่านค้างไว้ให้ · อยากทำแบบทดสอบ ค่อยกลับไปที่หน้า "บทเรียน"</p>
    <div class="card"><b>สารบัญ</b><nav class="toc" id="toc">${units.map(u => `<div class="secttl">${esc(u.name)}</div>` + u.ls.map(l => `<a href="#" data-jump="rd-${l.id}">${esc(l.title)} <small>· ${l.mins || 10} นาที</small></a>`).join('')).join('')}
      <div class="secttl">ท้ายเล่ม</div><a href="#" data-jump="rd-vocab">ศัพท์ที่น่าจะออก 300 คำแรก</a></nav></div>
    ${units.map(u => `<div class="unit-h">— ${esc(u.name)} —</div>` + u.ls.map(l => `<section id="rd-${l.id}"><h2>${esc(l.title)}</h2>${l.steps.map((s, i) => `<h3>${i + 1}. ${esc(s.h)}</h3>${s.html}`).join('')}</section>`).join('')).join('')}
    <section id="rd-vocab"><h2>ศัพท์ที่น่าจะออก 300 คำแรก</h2><p class="muted">แตะคำเพื่อฟังเสียง (ถ้าเครื่องมีเสียงภาษาอังกฤษในตัว ใช้ได้แม้ออฟไลน์)</p>
      <table class="vt">${top.map((w, i) => `<tr><td><span class="say">${esc(w.w)}</span></td><td>${esc(w.th)} <small class="muted">${esc(w.pos)}</small></td></tr>`).join('')}</table></section>
    <p class="center muted mt">จบเล่ม 🎉 เก่งมาก</p>
  </article>`;
  bindPrefs();
  $$('[data-jump]').forEach(a => a.onclick = e => { e.preventDefault(); const t = document.getElementById(a.dataset.jump); if (t) window.scrollTo(0, t.getBoundingClientRect().top + scrollY - 110); });
  $('#totoc').onclick = () => window.scrollTo(0, $('#toc').getBoundingClientRect().top + scrollY - 120);
  if (S.readY) setTimeout(() => window.scrollTo(0, S.readY), 0);
  let h; const onScroll = () => { clearTimeout(h); h = setTimeout(() => { S.readY = Math.round(scrollY); save(); }, 400); };
  window.addEventListener('scroll', onScroll, { passive: true });
  cleanup = () => window.removeEventListener('scroll', onScroll);
}

/* ---------- listen mode: eyes closed, for motion sickness ---------- */
const isEn = s => /[A-Za-z]/.test(s) && !/[฀-๿]/.test(s);
function splitLang(text) {
  // split a mixed Thai/English line into [{t, en}] runs, then cut long runs to < 180 chars
  const out = [];
  const clean = String(text).replace(/[\u{1F300}-\u{1FAFF}☀-➿→←⇒✓✗•·★☆|*_]/gu, ' ').replace(/\s+/g, ' ').trim();
  if (!clean) return out;
  const re = /[A-Za-z][A-Za-z0-9 ,.'’"?!;:()\-–\/%&+=]*/g;
  let last = 0, m;
  const push = (t, en) => {
    t = t.trim(); if (!t || !/[A-Za-z฀-๿0-9]/.test(t)) return;
    while (t.length > 180) { let cut = t.lastIndexOf(' ', 180); if (cut < 60) cut = 180; out.push({ t: t.slice(0, cut), en }); t = t.slice(cut).trim(); }
    if (t) out.push({ t, en });
  };
  while ((m = re.exec(clean))) {
    const seg = m[0].replace(/[\s,(–-]+$/, '');
    if (!/[A-Za-z]{2,}|^[A-D]$/.test(seg)) continue;
    push(clean.slice(last, m.index), false); push(seg, true); last = m.index + seg.length;
  }
  push(clean.slice(last), false);
  // merge tiny English bits ("V1", "S") into the Thai around them
  return out.reduce((a, c) => { const p = a[a.length - 1]; if (p && c.en && c.t.length < 4 && !p.en) p.t += ' ' + c.t; else a.push(c); return a; }, []);
}
function htmlLines(html) {
  const d = document.createElement('div'); d.innerHTML = html;
  d.querySelectorAll('br').forEach(b => b.replaceWith('\n'));
  d.querySelectorAll('p,li,div,h1,h2,h3,tr,small').forEach(b => b.append('\n'));
  d.querySelectorAll('td,th').forEach(b => b.append(' , '));
  d.querySelectorAll('.tip').forEach(b => b.prepend('ทางลัด: '));
  d.querySelectorAll('.trap').forEach(b => b.prepend('ระวังกับดัก: '));
  return d.textContent.split('\n').map(s => s.trim()).filter(Boolean);
}
function lessonQueue(l, host) {
  const q = [{ t: (host ? any(HOST.lessonHi) + ' ' : 'บทเรียน: ') + l.title, en: false, show: l.title, gap: 900 }];
  l.steps.forEach((s, i) => {
    q.push({ t: `ขั้นที่ ${i + 1}. ${s.h}`, en: false, show: s.h, gap: 700 });
    htmlLines(s.html).forEach(line => splitLang(line).forEach((c, k, arr) => q.push(Object.assign(c, { show: line, gap: k === arr.length - 1 ? 650 : 250 }))));
  });
  q.push({ t: host ? any(HOST.lessonBye) : 'จบบทนี้แล้ว', en: false, show: '🎉', gap: 1200 });
  return q;
}
/* a friendly "host" voice between words, like a kids' study cartoon */
const HOST = {
  hi: ['สวัสดีจ้า! มาฟังศัพท์กันเถอะ หลับตาสบาย ๆ แล้วฟังตามนะ', 'เย้! ได้เวลาฟังศัพท์แล้ว ทำตัวสบาย ๆ แล้วไปกันเลย', 'พร้อมยัง? วันนี้ฟังศัพท์ชุดนี้กัน ไม่ต้องมองจอเลยนะ'],
  next: ['คำต่อไป', 'ต่อเลย', 'คำนี้นะ', 'มาดูคำนี้กัน', 'ถัดไปจ้า'],
  hot: ['คำนี้ออกสอบบ่อยมากเลยนะ', 'คำนี้สำคัญ จำไว้ให้ดี', 'อันนี้เจอในข้อสอบบ่อย'],
  rep: ['พูดตามนะ', 'ลองพูดตามในใจ', 'อีกครั้งนะ'],
  ex: ['ลองฟังในประโยค', 'ตัวอย่างเช่น', 'ใช้แบบนี้'],
  cheer: ['เก่งมาก! ไปต่อกัน', 'สุดยอด ฟังมาครึ่งทางแล้ว', 'ดีมากเลย หายใจลึก ๆ แล้วไปต่อ', 'เยี่ยม! อีกนิดเดียว'],
  bye: ['จบชุดนี้แล้ว เก่งมาก! พักสายตาสักหน่อยนะ', 'เย้ จบแล้ว! ภูมิใจในตัวเองด้วยนะ'],
  lessonHi: ['มาเรียนเรื่องนี้กันนะ', 'บทนี้ไม่ยาก ฟังสบาย ๆ'],
  lessonBye: ['จบบทนี้แล้ว เก่งมากเลย!', 'เย้ จบบทแล้ว ไว้ลองทำแบบทดสอบท้ายบทนะ'],
};
const any = a => a[Math.floor(Math.random() * a.length)];
function vocabQueue(ws, withEx, host) {
  const q = [];
  if (host) q.push({ t: any(HOST.hi), en: false, show: '🐣 ' + ws.length + ' คำ', gap: 700, host: true });
  ws.forEach((w, i) => {
    const show = `${w.w} — ${shortTh(w.th)}`;
    if (host && i) q.push({ t: i % 7 === 0 ? any(HOST.cheer) : w.p === 1 && i % 3 === 1 ? any(HOST.hot) : any(HOST.next), en: false, show, gap: 250, host: true, wid: w.id });
    q.push({ t: cleanWord(w.w), en: true, show, gap: 450, wid: host && i ? undefined : w.id, word: w.id });
    q.push({ t: shortTh(w.th), en: false, show, gap: 450 });
    if (host) q.push({ t: any(HOST.rep), en: false, show, gap: 200, host: true });
    q.push({ t: cleanWord(w.w), en: true, show, gap: withEx && w.ex ? 500 : 1200, slow: true });
    if (withEx && w.ex) {
      if (host && i % 2 === 0) q.push({ t: any(HOST.ex), en: false, show, gap: 150, host: true });
      q.push({ t: w.ex, en: true, show: show + '\n' + w.ex, gap: 1200 });
    }
  });
  if (host) q.push({ t: any(HOST.bye), en: false, show: '🎉', gap: 800, host: true });
  return q;
}
let wakeLock = null;
async function keepAwake(on) {
  try {
    if (on && 'wakeLock' in navigator && !wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); }
    if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch (e) {}
}
function listen() {
  const hasTTS = 'speechSynthesis' in window;
  let mode = S.lmode || 'vocab', set = S.lset != null ? S.lset : nextSet(), lid = S.llid || (LESSONS[0] && LESSONS[0].id);
  let withEx = S.lex !== false, queue = [], pos = 0, playing = false, timer = null, rounds = 0;
  function build() {
    const host = S.host !== false;
    queue = mode === 'vocab' ? vocabQueue(set === 'weak' ? deckFrom('weak') : setWords(+set), withEx, host) : lessonQueue(LESSONS.find(l => l.id === lid) || LESSONS[0], host);
    pos = 0;
  }
  /* --- AI narration (pre-made mp3 files) --- */
  let au = null, auFile = null, auURL = null, aiAt = 0;
  const AUD = window.AUDIO;
  const aiEntry = () => S.ai !== false && AUD ? (mode === 'vocab' ? AUD.sets[String(set)] : AUD.lessons[lid]) : null;
  const RATE = { '0.7': 0.85, '0.9': 1, '1.05': 1.15 };
  function curMark(e, t) { let k = 0; for (let i = 0; i < e.m.length; i++) if (e.m[i][0] <= t + 0.05) k = i; return k; }
  async function playAI(e) {
    playing = true; keepAwake(true); draw(true);
    const now = $('#now'); if (now) now.textContent = 'กำลังโหลดเสียง…';
    try {
      if (auFile !== e.f) {
        if (au) au.pause(); if (auURL) URL.revokeObjectURL(auURL);
        auURL = await audioURL(e.f); auFile = e.f; au = new Audio(auURL); aiAt = 0;
      }
    } catch (err) { playing = false; draw(true); if (now) now.textContent = 'โหลดเสียงไม่ได้ (ยังไม่ได้โหลดไว้ตอนมีเน็ต) · ใช้เสียงในเครื่องแทน'; S.ai = false; return; }
    if (!playing) return;
    au.playbackRate = RATE[String(S.rate)] || 1; au.preservesPitch = true;
    au.currentTime = aiAt; let last = -1;
    au.ontimeupdate = () => {
      aiAt = au.currentTime; const k = curMark(e, aiAt);
      if (k !== last) { last = k; const n = $('#now'); if (n) n.textContent = e.m[k][1]; const key = e.m[k][2]; if (typeof key === 'number') { S.words[key] = S.words[key] || { l: 0 }; S.words[key].heard = (S.words[key].heard || 0) + 1; } }
      const pr = $('#lpos'); if (pr) pr.style.width = pct(aiAt, e.d) + '%';
    };
    au.onended = () => { aiAt = 0; if (mode === 'vocab' && ++rounds < 3) { au.currentTime = 0; au.play(); } else { stop(); save(); draw(true); } };
    try { await au.play(); } catch (err) { stop(); draw(true); }
    if ('mediaSession' in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: mode === 'vocab' ? `ศัพท์ชุด ${+set + 1}` : (LESSONS.find(l => l.id === lid) || {}).title, artist: 'TU-GET ติวด่วน' });
      navigator.mediaSession.setActionHandler('play', () => play());
      navigator.mediaSession.setActionHandler('pause', () => { stop(); draw(true); });
      navigator.mediaSession.setActionHandler('nexttrack', () => aiJump(1));
      navigator.mediaSession.setActionHandler('previoustrack', () => aiJump(-1));
    }
  }
  function aiJump(d) {
    const e = aiEntry(); if (!e) return;
    const t = au ? au.currentTime : aiAt; const k = curMark(e, t);
    let i = k + (d > 0 ? 1 : (t - e.m[k][0] > 1.5 ? 0 : -1));
    while (i > 0 && i < e.m.length && e.m[i][2] == null) i += d > 0 ? 1 : -1;
    i = Math.max(0, Math.min(e.m.length - 1, i));
    aiAt = e.m[i][0]; if (au) au.currentTime = aiAt;
    const n = $('#now'); if (n) n.textContent = e.m[i][1];
  }
  function stop() { playing = false; clearTimeout(timer); if (hasTTS) speechSynthesis.cancel(); if (au) { aiAt = au.currentTime; au.pause(); } keepAwake(false); }
  function step() {
    if (!playing) return;
    if (pos >= queue.length) {
      if (mode === 'vocab' && S.lloop !== false && ++rounds < 3) { pos = 0; } else { stop(); draw(); return; }
    }
    const it = queue[pos];
    const show = $('#now'); if (show) show.textContent = it.show;
    const pr = $('#lpos'); if (pr) pr.style.width = pct(pos, queue.length) + '%';
    if (!it.en && !thVoice) { pos++; timer = setTimeout(step, 150); return; } // no Thai voice: skip Thai parts
    const u = new SpeechSynthesisUtterance(it.t);
    const P = S.pitch || 1.1;
    if (it.en) { u.lang = 'en-US'; if (voice) u.voice = voice; u.rate = it.slow ? Math.min(S.rate, 0.65) : S.rate * 0.92; u.pitch = P; }
    else { u.lang = 'th-TH'; u.voice = thVoice; u.rate = (S.thRate || 1) * (it.host ? 1.05 : 1); u.pitch = it.host ? Math.min(2, P + 0.1) : P; }
    let done = false;
    const next = () => { if (done) return; done = true; if (it.wid != null) { S.words[it.wid] = S.words[it.wid] || { l: 0 }; S.words[it.wid].heard = (S.words[it.wid].heard || 0) + 1; } pos++; timer = setTimeout(step, it.gap || 400); };
    u.onend = next; u.onerror = next;
    speechSynthesis.speak(u);
  }
  function play() { const e = aiEntry(); if (e) { rounds = 0; return playAI(e); } if (!hasTTS) return; if (pos >= queue.length) pos = 0; playing = true; rounds = 0; keepAwake(true); speechSynthesis.cancel(); step(); draw(true); }
  function draw(keep) {
    if (keep) { const b = $('#pp'); if (b) b.innerHTML = playing ? '⏸ หยุดชั่วคราว' : '▶️ เริ่มฟัง'; return; }
    const setOpts = []; for (let i = 0; i < setsCount(); i++) setOpts.push(`<option value="${i}" ${String(set) === String(i) ? 'selected' : ''}>ชุด ${i + 1} (คำที่ ${i * SET + 1}-${Math.min(VOCAB.length, i * SET + SET)})</option>`);
    const weakN = deckFrom('weak').length;
    app.innerHTML = `<h1>โหมดฟัง 🎧</h1>
      <p class="sub">สำหรับคนเมารถ/เมาเครื่อง: กดเริ่มแล้ว<b>หลับตาฟัง</b>ได้เลย ไม่ต้องมองจอ ระบบอ่านต่อไปเองเรื่อย ๆ</p>
      ${AUD ? `<div class="card t-mint"><div class="row between"><label class="row" style="gap:8px"><input type="checkbox" id="ai" ${S.ai !== false ? 'checked' : ''} style="width:20px;height:20px"> <b>🤖 ใช้เสียง AI เหมือนคนจริง</b></label><button class="btn small" id="dl">⬇️ โหลดเสียงไว้ฟังออฟไลน์</button></div>
        <small class="muted" id="dlst">มีเสียง AI สำหรับศัพท์ชุด 1-${Object.keys(AUD.sets).length} (${Object.keys(AUD.sets).length * SET} คำแรก) และบทเรียนทุกบท · ชุดอื่นใช้เสียงในเครื่องแทน</small></div>` : ''}
      ${aiEntry() ? '' : !hasTTS ? '<div class="card trap">เบราว์เซอร์นี้ไม่มีเสียงอ่าน ลองเปิดด้วย Chrome หรือ Safari</div>' : !thVoice ?'<div class="card trap">เครื่องนี้ยังไม่มีเสียงภาษาไทย จะอ่านเฉพาะภาษาอังกฤษ (โหมดศัพท์ยังใช้ได้) · วิธีเพิ่ม: iPhone → ตั้งค่า > การช่วยการเข้าถึง > เนื้อหาที่พูด > เสียง > ไทย / Android → ตั้งค่า > ภาษา > เอาต์พุตการอ่านออกเสียง > ดาวน์โหลดภาษาไทย</div>' : ''}
      <div class="card">
        <div class="seg" style="margin-bottom:12px"><button data-m="vocab" class="${mode === 'vocab' ? 'on' : ''}">🔤 ฟังศัพท์</button><button data-m="lesson" class="${mode === 'lesson' ? 'on' : ''}">📘 ฟังบทเรียน</button></div>
        ${mode === 'vocab' ? `<select id="lset" style="width:100%">${weakN ? `<option value="weak" ${set === 'weak' ? 'selected' : ''}>😵 คำที่ยังจำไม่แม่น (${weakN})</option>` : ''}${setOpts.join('')}</select>
          <p class="muted" style="margin:8px 0 0;font-size:.9em">อ่านแบบ: คำอังกฤษ → ความหมายไทย → คำอังกฤษช้า ๆ ให้พูดตามในใจ · วนซ้ำ 3 รอบ</p>
          <label class="row mt" style="gap:8px"><input type="checkbox" id="lex" ${withEx ? 'checked' : ''}> อ่านประโยคตัวอย่างด้วย</label>`
        : `<select id="llid" style="width:100%">${LESSONS.map((l, i) => `<option value="${l.id}" ${l.id === lid ? 'selected' : ''}>${i + 1}. ${esc(l.title)}</option>`).join('')}</select>
          <p class="muted" style="margin:8px 0 0;font-size:.9em">อ่านเนื้อหาบทเรียนทั้งบท ภาษาไทยเสียงไทย ตัวอย่างอังกฤษเสียงอังกฤษ</p>`}
      </div>
      <div class="card mt center" style="padding:22px">
        <div id="now" style="min-height:3.4em;font-size:1.25em;white-space:pre-line;font-family:Nunito,Mali">${playing ? '' : 'พร้อมแล้ว'}</div>
        <div class="bar mt"><i id="lpos" style="width:0%"></i></div>
        <div class="row mt" style="justify-content:center"><button class="btn" id="pp" style="font-size:1.25em;padding:14px 30px">▶️ เริ่มฟัง</button></div>
        <div class="row mt" style="justify-content:center;gap:8px"><button class="btn ghost small" id="back10">⏮ ย้อน</button><button class="btn ghost small" id="fwd10">ข้าม ⏭</button></div>
        <div class="row mt" style="justify-content:center;gap:8px"><span class="muted">ความเร็ว</span><span class="seg">${[['0.7', 'ช้า'], ['0.9', 'ปกติ'], ['1.05', 'เร็ว']].map(([v, n]) => `<button data-rate="${v}" class="${String(S.rate) === v ? 'on' : ''}">${n}</button>`).join('')}</span></div>
        <div class="row mt" style="justify-content:center;gap:8px"><span class="muted">โทนเสียง</span><span class="seg">${[['1', 'ปกติ'], ['1.1', 'สดใส'], ['1.3', 'การ์ตูน']].map(([v, n]) => `<button data-pitch="${v}" class="${String(S.pitch || 1.1) === v ? 'on' : ''}">${n}</button>`).join('')}</span></div>
      </div>
      <div class="card mt"><b>🎙️ เลือกเสียง</b> <small class="muted">⭐ = เสียงธรรมชาติแบบ AI</small>
        <div class="grid g2 mt">
          <label>เสียงไทย<select id="thv" style="width:100%">${voicesFor('th').map(v => `<option ${thVoice && v.name === thVoice.name ? 'selected' : ''}>${NATURAL.test(v.name) ? '⭐ ' : ''}${esc(v.name)}</option>`).join('') || '<option>ไม่มี</option>'}</select></label>
          <label>เสียงอังกฤษ<select id="env" style="width:100%">${voicesFor('en').map(v => `<option ${voice && v.name === voice.name ? 'selected' : ''}>${NATURAL.test(v.name) ? '⭐ ' : ''}${esc(v.name)}</option>`).join('') || '<option>ไม่มี</option>'}</select></label>
        </div>
        <div class="row mt between"><label class="row" style="gap:8px"><input type="checkbox" id="host" ${S.host !== false ? 'checked' : ''}> มีพิธีกรชวนคุย (เชียร์ + บอกคำสำคัญ)</label><button class="btn ghost small" id="tryv">🔊 ลองฟัง</button></div>
        <details class="mt"><summary class="muted">อยากได้เสียงเหมือนคนจริงมากขึ้น (ฟรี + ใช้ออฟไลน์ได้)</summary>
          <ul style="padding-left:20px;margin:6px 0">
          <li><b>iPhone/iPad:</b> ตั้งค่า → การช่วยการเข้าถึง → เนื้อหาที่พูด → เสียง → ไทย → ดาวน์โหลด <b>Kanya (คุณภาพสูง)</b> · อังกฤษ → ดาวน์โหลด <b>Ava (พรีเมียม)</b> หรือเสียง Siri แล้วกลับมาเลือกที่นี่</li>
          <li><b>Android:</b> ตั้งค่า → ระบบ → ภาษา → เอาต์พุตการอ่านออกเสียง → เครื่องมือของ Google → ติดตั้งข้อมูลเสียง ไทย และ English (US) แบบคุณภาพสูง</li>
          <li><b>คอม Windows:</b> เปิดเว็บนี้ด้วย <b>Microsoft Edge</b> จะมีเสียง ⭐ Natural (Premwadee, Ava, Jenny) ที่เป็นธรรมชาติมาก แต่ต้องต่อเน็ต</li>
          <li>เสียงที่ต้องใช้เน็ตจะถูกซ่อนอัตโนมัติตอนออฟไลน์ แล้วสลับไปใช้เสียงในเครื่องแทน</li></ul></details>
      </div>
      <div class="card mt"><b>ทริคกันเมาเครื่อง ✈️</b><ul style="margin:6px 0 0;padding-left:20px">
        <li>ฟังพร้อมหลับตา หรือมองไกล ๆ ออกนอกหน้าต่าง ดีกว่าจ้องจอ</li>
        <li>ปรับจอให้มืดลง ใส่หูฟัง แล้ววางมือถือไว้บนตัก</li>
        <li>ช่วงเครื่องขึ้น-ลง หรือตกหลุมอากาศ หยุดพักไปก่อน</li>
        <li>ทดสอบก่อนขึ้นเครื่อง: เปิดโหมดเครื่องบิน แล้วลองกดฟังดูว่าเสียงยังออก</li>
        <li>เรื่องยาแก้เมา ถามเภสัชกรก่อนเดินทางนะ</li></ul></div>`;
    $$('[data-m]').forEach(b => b.onclick = () => { stop(); aiAt = 0; mode = S.lmode = b.dataset.m; save(); build(); draw(); });
    const ls = $('#lset'); if (ls) ls.onchange = e => { stop(); aiAt = 0; set = S.lset = e.target.value; save(); build(); draw(); };
    const ll = $('#llid'); if (ll) ll.onchange = e => { stop(); aiAt = 0; lid = S.llid = e.target.value; save(); build(); draw(); };
    const lx = $('#lex'); if (lx) lx.onchange = e => { withEx = S.lex = e.target.checked; save(); const p = pos; build(); pos = Math.min(p, queue.length - 1); };
    $('#pp').onclick = () => { if (playing) { stop(); draw(true); } else play(); };
    const jump = d => {
      const was = playing; stop();
      if (mode === 'vocab') {
        let i = pos; while (i > 0 && queue[i] && queue[i].wid == null) i--; // start of current word
        i += d > 0 ? 1 : (i === pos ? -1 : 0);
        while (i > 0 && i < queue.length && queue[i].wid == null) i += d > 0 ? 1 : -1;
        pos = Math.max(0, Math.min(queue.length - 1, i));
      } else pos = Math.max(0, Math.min(queue.length - 1, pos + d * 4));
      if (was) play(); else { const s = $('#now'); if (s && queue[pos]) s.textContent = queue[pos].show; }
    };
    $('#back10').onclick = () => aiEntry() ? aiJump(-1) : jump(-1); $('#fwd10').onclick = () => aiEntry() ? aiJump(1) : jump(1);
    const aib = $('#ai'); if (aib) aib.onchange = e => { stop(); S.ai = e.target.checked; save(); draw(); };
    const dl = $('#dl'); if (dl) { audioStatus().then(([n, t]) => { if (n === t) { dl.textContent = '✅ โหลดเสียงครบแล้ว'; dl.disabled = true; } }); dl.onclick = () => downloadAudio(dl, $('#dlst')); }
    $$('[data-rate]').forEach(b => b.onclick = () => { S.rate = +b.dataset.rate; save(); $$('[data-rate]').forEach(x => x.classList.toggle('on', x === b)); });
    $$('[data-pitch]').forEach(b => b.onclick = () => { S.pitch = +b.dataset.pitch; save(); $$('[data-pitch]').forEach(x => x.classList.toggle('on', x === b)); tryVoice(); });
    const nm = s => s.replace(/^⭐ /, '');
    $('#thv').onchange = e => { S.thVoice = nm(e.target.value); save(); pickVoice(); tryVoice(); };
    $('#env').onchange = e => { S.enVoice = nm(e.target.value); save(); pickVoice(); tryVoice(); };
    $('#host').onchange = e => { S.host = e.target.checked; save(); stop(); build(); draw(true); };
    $('#tryv').onclick = tryVoice;
    draw(true);
  }
  function tryVoice() {
    if (!hasTTS) return; stop(); draw(true);
    const P = S.pitch || 1.1;
    const a = new SpeechSynthesisUtterance('สวัสดีจ้า คำนี้แปลว่า บรรเทา'); a.lang = 'th-TH'; a.voice = thVoice; a.pitch = P;
    const b = new SpeechSynthesisUtterance('alleviate. The new road will alleviate traffic.'); b.lang = 'en-US'; if (voice) b.voice = voice; b.pitch = P; b.rate = S.rate;
    if (thVoice) speechSynthesis.speak(a); speechSynthesis.speak(b);
  }
  build(); draw();
  if (hasTTS && !thVoice) setTimeout(() => { pickVoice(); if (thVoice && !playing) draw(); }, 800);
  const onVoices = () => { pickVoice(); if (!playing) draw(); };
  if (hasTTS) speechSynthesis.addEventListener('voiceschanged', onVoices);
  cleanup = () => { stop(); save(); if (auURL) URL.revokeObjectURL(auURL); if (hasTTS) speechSynthesis.removeEventListener('voiceschanged', onVoices); };
}
/* audio files are kept in their own cache so app updates never delete them */
const ACACHE = 'tuget-audio';
const audioFiles = () => window.AUDIO ? [...Object.values(AUDIO.sets), ...Object.values(AUDIO.lessons)].map(e => e.f) : [];
async function audioURL(f) {
  let r = null, c = null;
  try { c = await caches.open(ACACHE); r = await c.match(f); } catch (e) {}
  if (!r) { r = await fetch(f); if (!r.ok) throw new Error('fetch'); if (c) try { await c.put(f, r.clone()); } catch (e) {} }
  return URL.createObjectURL(await r.blob()); // blob URL: plays offline on iPhone too (no range requests)
}
async function audioStatus() {
  try { const c = await caches.open(ACACHE); const ks = new Set((await c.keys()).map(r => new URL(r.url).pathname.split('/audio/')[1])); const fs = audioFiles(); return [fs.filter(f => ks.has(f.split('audio/')[1])).length, fs.length]; } catch (e) { return [0, 1]; }
}
async function downloadAudio(btn, st) {
  const fs = audioFiles(); let n = 0, fail = 0;
  btn.disabled = true;
  let c; try { c = await caches.open(ACACHE); } catch (e) { st.textContent = 'เบราว์เซอร์นี้เก็บไฟล์ออฟไลน์ไม่ได้'; return; }
  for (const f of fs) {
    try { if (!(await c.match(f))) { const r = await fetch(f); if (!r.ok) throw 0; await c.put(f, r); } n++; } catch (e) { fail++; }
    btn.textContent = `⏳ ${n + fail}/${fs.length}`;
  }
  btn.textContent = fail ? `⚠️ โหลดไม่ครบ (${fail}) ลองใหม่` : '✅ โหลดเสียงครบแล้ว';
  btn.disabled = !fail;
  st.textContent = fail ? 'เน็ตหลุดระหว่างโหลด กดอีกครั้งเพื่อโหลดต่อ' : 'เสียง AI ทั้งหมดอยู่ในเครื่องแล้ว ฟังบนเครื่องบินได้เลย ✈️';
}

/* ---------- vocab hub ---------- */
const GAMES = [
  { id: 'flash', em: '🃏', name: 'แฟลชการ์ด', d: 'พลิกดูความหมาย ฟังเสียง แล้วบอกว่าจำได้ไหม' },
  { id: 'mean', em: '🤔', name: 'ทายความหมาย', d: 'เห็นคำอังกฤษ เลือกความหมายไทย' },
  { id: 'rev', em: '🔄', name: 'ไทย → อังกฤษ', d: 'เห็นความหมายไทย เลือกคำอังกฤษ' },
  { id: 'listen', em: '👂', name: 'ฟังแล้วเลือก', d: 'ฟังเสียงแล้วเลือกคำที่ได้ยิน + ความหมาย' },
  { id: 'match', em: '🧩', name: 'จับคู่', d: 'จับคู่คำกับความหมายให้ไวที่สุด' },
  { id: 'speed', em: '⚡', name: 'Speed 60 วิ', d: 'ความหมายนี้ถูกไหม? ตอบให้ได้มากที่สุดใน 60 วินาที' },
];
function vocab(sel) {
  const ns = nextSet();
  let deck = sel || String(ns);
  const weakN = VOCAB.filter(w => S.words[w.id] && S.words[w.id].l < 2).length;
  function draw() {
    const opts = [];
    for (let i = 0; i < setsCount(); i++) {
      const ws = setWords(i); const m = ws.filter(w => wlv(w.id) >= 2).length;
      opts.push(`<option value="${i}" ${deck === String(i) ? 'selected' : ''}>ชุด ${i + 1} (คำที่ ${i * SET + 1}-${i * SET + ws.length})${m === ws.length ? ' ✓' : m ? ` · จำได้ ${m}/${ws.length}` : ''}</option>`);
    }
    const ws = deckFrom(deck);
    app.innerHTML = `<h1>เกมคำศัพท์</h1><p class="sub">เรียงจากคำที่น่าจะออกสอบมากที่สุด ทำทีละชุด ชุดละ ${SET} คำ ตอบถูก 2 ครั้งติดกันถือว่าจำได้</p>
      <div class="card"><div class="row"><b>เลือกชุดคำ</b></div>
      <select id="deck" class="mt" style="width:100%">
        <optgroup label="แนะนำ"><option value="mix" ${deck === 'mix' ? 'selected' : ''}>🎲 สุ่มทวนจากชุดที่เรียนมาแล้ว</option>
        <option value="p1" ${deck === 'p1' ? 'selected' : ''}>⭐ สุ่มคำสำคัญมาก (priority 1)</option>
        ${weakN ? `<option value="weak" ${deck === 'weak' ? 'selected' : ''}>😵 คำที่ยังจำไม่แม่น (${weakN})</option>` : ''}</optgroup>
        <optgroup label="เรียงตามโอกาสออกสอบ">${opts.join('')}</optgroup></select>
      <div class="row mt" style="gap:6px">${ws.slice(0, 12).map(w => `<span class="pill">${esc(w.w)}</span>`).join('')}${ws.length > 12 ? `<span class="pill">+${ws.length - 12}</span>` : ''}</div></div>
      <h2>เลือกเกม</h2>
      <div class="grid g2">${GAMES.map(g => `<a class="tile" href="#/game/${g.id}/${deck}"><span class="em">${g.em}</span><b>${g.name}</b><small>${g.d}</small></a>`).join('')}</div>
      <div class="row between mt"><span class="muted">จำได้แล้ว ${learnedCount()} จาก ${VOCAB.length.toLocaleString()} คำ</span><a class="btn ghost small" href="#/words">📚 ดูรายการคำทั้งหมด</a></div>`;
    $('#deck').onchange = e => { deck = e.target.value; draw(); };
  }
  draw();
}

function words() {
  let qy = '', lim = 100;
  app.innerHTML = `<div class="row between"><a href="#/vocab" class="muted">‹ เกมคำศัพท์</a></div><h1>คำศัพท์ทั้งหมด</h1>
    <p class="sub">เรียงจากคำที่น่าจะออกสอบมากที่สุด · แตะ 🔊 เพื่อฟังเสียง</p>
    <input type="search" id="qy" placeholder="ค้นหาคำอังกฤษหรือความหมายไทย…"><div class="wlist mt" id="wl"></div>`;
  function draw() {
    const q = qy.toLowerCase();
    const list = q ? VOCAB.filter(w => w.w.toLowerCase().includes(q) || w.th.includes(qy)) : VOCAB;
    $('#wl').innerHTML = list.slice(0, lim).map(w => `<div class="wr"><button class="spk" data-say="${esc(w.w)}" aria-label="ฟังเสียง">🔊</button>
      <div style="flex:1"><span class="ww">${esc(w.w)}</span> <span class="pos">${esc(w.pos)}</span> ${w.p === 1 ? '<span class="pill" style="font-size:11px">⭐ สำคัญ</span>' : ''}<br>${esc(w.th)}${w.ex ? `<br><small class="muted say" style="font-family:Nunito">${esc(w.ex)}</small>` : ''}</div>
      <span class="lvl">${[1, 2, 3].map(n => `<i class="${wlv(w.id) >= n ? 'on' : ''}"></i>`).join('')}</span></div>`).join('') +
      (list.length > lim ? `<div class="center mt"><button class="btn ghost" id="more">แสดงเพิ่ม (${list.length - lim})</button></div>` : '');
    const m = $('#more'); if (m) m.onclick = () => { lim += 200; draw(); };
  }
  $('#qy').oninput = e => { qy = e.target.value.trim(); lim = 100; draw(); };
  draw();
}

/* ---------- games ---------- */
function game(gid, deck) {
  const G = GAMES.find(g => g.id === gid) || GAMES[0];
  let ws = deckFrom(deck || '0');
  if (!ws.length) { app.innerHTML = `<div class="card">ยังไม่มีคำในชุดนี้ <a href="#/vocab">กลับ</a></div>`; return; }
  const head = extra => `<div class="row between"><a href="#/vocab/${deck}" class="muted">‹ เลือกเกม</a><span class="pill">${G.em} ${G.name}</span></div>${extra || ''}`;
  const doneScreen = (score, total, again) => {
    app.innerHTML = head() + `<div class="card center mt"><div class="burst">${score >= total * .8 ? '🌟' : '💪'}</div><div class="score-big">${score}/${total}</div>
      <p>${score >= total * .8 ? 'เยี่ยมมาก!' : 'ลองอีกรอบ คำที่ผิดจะวนกลับมาให้ทวน'}</p>
      <div class="row" style="justify-content:center"><button class="btn ghost" id="ag">เล่นอีกรอบ</button><a class="btn" href="#/vocab">เกม/ชุดอื่น</a></div></div>`;
    $('#ag').onclick = again;
  };

  if (gid === 'flash') {
    let q = shuffle(ws), k = 0, known = 0, total = q.length;
    const draw = () => {
      if (!q.length) return doneScreen(known, total, () => game(gid, deck));
      const w = q[0];
      app.innerHTML = head(`<p class="sub mt">เหลือ ${q.length} ใบ · แตะการ์ดเพื่อพลิก</p>`) + `
        <div class="flash" id="fc"><div class="in">
          <div class="f"><div class="w">${esc(w.w)}</div><div class="muted">${esc(w.pos)}</div><button class="spk mt" data-say="${esc(w.w)}">🔊</button></div>
          <div class="b"><div class="w" style="font-size:24px">${esc(w.w)}</div><div class="th">${esc(w.th)}</div>${w.ex ? `<div class="exs say">${esc(w.ex)}</div>` : ''}</div>
        </div></div>
        <div class="row" style="justify-content:center"><button class="btn ghost" id="no">😵 ยังจำไม่ได้</button><button class="btn" id="yes">😎 จำได้</button></div>`;
      $('#fc').onclick = e => { if (!e.target.closest('[data-say],.say')) $('#fc').classList.toggle('flip'); };
      speak(w.w);
      $('#yes').onclick = () => { setW(w.id, true); known++; q.shift(); draw(); };
      $('#no').onclick = () => { setW(w.id, false); q.push(q.shift()); if (q.length > 1) { const x = q.pop(); q.splice(Math.min(3, q.length), 0, x); } draw(); };
    };
    return draw();
  }

  if (gid === 'mean' || gid === 'rev' || gid === 'listen') {
    let q = shuffle(ws).slice(0, 20), k = 0, score = 0, retry = [];
    const draw = () => {
      if (k >= q.length) { if (retry.length) { q = q.concat(retry); retry = []; } else return doneScreen(score, q.length, () => game(gid, deck)); }
      if (k >= q.length) return doneScreen(score, q.length, () => game(gid, deck));
      const w = q[k];
      const ds = distract(w, gid === 'mean' ? 'th' : 'w');
      const all = shuffle([w, ...ds]);
      const ans = all.indexOf(w);
      let prompt;
      if (gid === 'mean') prompt = `<div class="big">${esc(w.w)} <button class="spk" data-say="${esc(w.w)}">🔊</button></div><div class="center muted">${esc(w.pos)}</div>`;
      else if (gid === 'rev') prompt = `<div class="big" style="font-family:Mali;font-size:24px">${esc(w.th)}</div><div class="center muted">${esc(w.pos)}</div>`;
      else prompt = `<div class="center"><button class="btn" id="play" style="font-size:22px">🔊 ฟังอีกครั้ง</button><br><button class="btn ghost small mt" id="slow">🐢 ฟังช้า ๆ</button></div>`;
      const lab = o => gid === 'mean' ? esc(shortTh(o.th)) : `<span style="font-family:Nunito;font-weight:700">${esc(o.w)}</span>`;
      app.innerHTML = head(`<div class="bar mt"><i style="width:${pct(k, q.length)}%"></i></div>`) + `<div class="card mt">${prompt}
        <div class="opts">${all.map((o, i) => `<button class="opt" data-opt="${i}"><span class="k">${L[i]}</span><span>${lab(o)}</span></button>`).join('')}</div><div id="fb"></div></div>`;
      if (gid === 'listen') { speak(w.w); $('#play').onclick = () => speak(w.w); $('#slow').onclick = () => speak(w.w, 0.55); }
      $$('[data-opt]').forEach(b => b.onclick = () => {
        const p = +b.dataset.opt, ok = p === ans;
        $$('[data-opt]').forEach((x, i) => { x.disabled = true; if (i === ans) x.classList.add('right'); else if (i === p) x.classList.add('wrong'); });
        if (ok) score++; else retry.push(w);
        setW(w.id, ok);
        if (gid !== 'mean') speak(w.w);
        $('#fb').innerHTML = `<div class="exp"><b style="font-family:Nunito">${esc(w.w)}</b> (${esc(w.pos)}) = ${esc(w.th)}${w.ex ? `<br><span class="say" style="font-family:Nunito">${esc(w.ex)}</span>` : ''}</div><div class="row mt" style="justify-content:flex-end"><button class="btn" id="nx">ต่อไป ›</button></div>`;
        $('#nx').onclick = () => { k++; draw(); };
        if (ok) setTimeout(() => { if ($('#nx')) $('#nx').focus(); }, 0);
      });
    };
    return draw();
  }

  if (gid === 'match') {
    let round = 0, t0 = Date.now(), miss = 0;
    const rounds = Math.ceil(Math.min(ws.length, 18) / 6);
    const pool = shuffle(ws).slice(0, 18);
    const draw = () => {
      if (round >= rounds) {
        const sec = Math.round((Date.now() - t0) / 1000);
        doneScreen(Math.max(0, pool.length - miss), pool.length, () => game(gid, deck));
        app.querySelector('.card p').insertAdjacentHTML('beforeend', `<br>ใช้เวลา ${sec} วินาที · พลาด ${miss} ครั้ง`);
        return;
      }
      const set = pool.slice(round * 6, round * 6 + 6);
      const left = shuffle(set), right = shuffle(set);
      app.innerHTML = head(`<p class="sub mt">รอบ ${round + 1}/${rounds} · แตะคำ แล้วแตะความหมายที่คู่กัน</p>`) + `<div class="match">
        <div class="deck">${left.map(w => `<button class="mt-item en" data-id="${w.id}" data-side="L">${esc(w.w)}</button>`).join('')}</div>
        <div class="deck">${right.map(w => `<button class="mt-item" data-id="${w.id}" data-side="R">${esc(shortTh(w.th))}</button>`).join('')}</div></div>`;
      let sel = null, left2 = set.length;
      $$('.mt-item').forEach(b => b.onclick = () => {
        if (b.classList.contains('gone')) return;
        if (!sel || sel.dataset.side === b.dataset.side) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); if (b.dataset.side === 'L') speak(b.textContent); return; }
        if (sel.dataset.id === b.dataset.id) {
          sel.classList.add('gone'); b.classList.add('gone'); setW(+b.dataset.id, true); sel = null;
          if (--left2 === 0) { round++; setTimeout(draw, 300); }
        } else {
          miss++; const s = sel; [s, b].forEach(x => { x.classList.add('bad'); setTimeout(() => x.classList.remove('bad', 'sel'), 350); });
          const w = VOCAB[+(s.dataset.side === 'L' ? s : b).dataset.id]; if (w) setW(w.id, false); sel = null;
        }
      });
    };
    return draw();
  }

  if (gid === 'speed') {
    let score = 0, wrong = 0, end = 0, timer;
    const big = shuffle(VOCAB.slice(0, Math.max(ws[ws.length - 1].id + 1, 60)));
    const start = () => {
      end = Date.now() + 60000; score = 0; wrong = 0;
      timer = setInterval(() => { const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)); const el = $('#tm'); if (el) el.textContent = s + ' วิ'; if (s <= 0) stop(); }, 250);
      next();
    };
    const stop = () => { clearInterval(timer); doneScreen(score, score + wrong, () => game(gid, deck)); };
    cleanup = () => clearInterval(timer);
    const next = () => {
      const w = ws[Math.floor(Math.random() * ws.length)];
      const truth = Math.random() < 0.5;
      const shown = truth ? w : (distract(w, 'th', 1)[0] || big[0]);
      app.innerHTML = head(`<div class="row between mt"><span class="timer" id="tm">60 วิ</span><span class="pill ok">ถูก ${score}</span></div>`) + `<div class="card mt center">
        <div class="big">${esc(w.w)}</div><p style="font-size:21px">= ${esc(shortTh(shown.th))} ?</p>
        <div class="row" style="justify-content:center"><button class="btn ghost" id="f" style="font-size:22px;min-width:110px">✗ ผิด</button><button class="btn" id="t" style="font-size:22px;min-width:110px">✓ ถูก</button></div></div>`;
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)); $('#tm').textContent = s + ' วิ';
      const ans = v => { const ok = v === truth; if (ok) score++; else { wrong++; toast(`${w.w} = ${shortTh(w.th)}`); setW(w.id, false); } next(); };
      $('#t').onclick = () => ans(true); $('#f').onclick = () => ans(false);
    };
    app.innerHTML = head() + `<div class="card center mt"><div class="burst">⚡</div><p>มีคำศัพท์กับความหมายขึ้นมา ตอบว่า <b>ถูก</b> หรือ <b>ผิด</b> ให้ได้มากที่สุดใน 60 วินาที</p><button class="btn" id="go">เริ่ม!</button></div>`;
    $('#go').onclick = start;
  }
}

/* ---------- mock tests ---------- */
const flatCache = {};
function flatMock(mid) {
  if (flatCache[mid]) return flatCache[mid];
  const m = MOCKS.find(x => x.id === mid); if (!m) return null;
  const items = [];
  m.sections.forEach((sec, si) => sec.groups.forEach((g, gi) => (g.items || []).forEach((q, qi) => {
    const qq = Object.assign({}, q);
    if (g.type === 'error') qq.type = 'error';
    if (g.type === 'cloze' && !qq.q) qq.q = `ช่องว่าง (${items.length + 1}) ในบทความ: เลือกคำที่เหมาะสมที่สุด`;
    items.push({ q: qq, sec: sec.name, si, g, gi, qi, start: items.length - qi });
  })));
  return (flatCache[mid] = { mock: m, items });
}
function mockState(mid) { return S.mocks[mid] = S.mocks[mid] || {}; }
function mock() {
  app.innerHTML = `<h1>ข้อสอบจำลอง</h1><p class="sub">ทำเหมือนสอบจริง: 100 ข้อ · 3 ชั่วโมง · ตอบให้ครบทุกข้อ ไม่ต้องเว้นว่าง</p>
    <div class="card t-sun"><b>แบ่งเวลาแนะนำ</b><div class="tagrow"><span>🧩 Structure 25 ข้อ</span><span>~30 นาที</span></div><div class="tagrow"><span>🔤 Vocabulary 25 ข้อ</span><span>~25 นาที</span></div><div class="tagrow"><span>📖 Reading 50 ข้อ</span><span>~110 นาที</span></div><div class="tagrow" style="border:0"><span>✏️ ไล่ฝนให้ครบทุกข้อ</span><span>10 นาทีสุดท้าย</span></div></div>
    <div class="grid g2 mt">${MOCKS.length ? MOCKS.map((m, i) => {
      const st = S.mocks[m.id] || {}; const fm = flatMock(m.id); const n = fm.items.length;
      const inprog = st.answers && !st.submitted && Object.keys(st.answers).length;
      return `<div class="card"><div class="row between"><b style="font-size:19px">📝 ${esc(m.title)}</b>${st.best != null ? `<span class="pill ok">สูงสุด ${st.best}</span>` : ''}</div>
        <p class="muted" style="margin:6px 0">${n} ข้อ${i === MOCKS.length - 1 ? ' · ยากใกล้เคียงวันสอบจริง' : ''}${inprog ? ` · ทำค้างไว้ ${Object.keys(st.answers).length} ข้อ` : ''}</p>
        <div class="row">${st.submitted ? `<a class="btn ghost small" href="#/result/${m.id}">ดูผล/เฉลย</a><button class="btn small" data-reset="${m.id}">ทำใหม่</button>` : `<a class="btn small" href="#/take/${m.id}">${inprog ? 'ทำต่อ' : 'เริ่มทำ'} →</a>`}</div></div>`;
    }).join('') : '<div class="card">กำลังเตรียมข้อสอบ…</div>'}</div>`;
  $$('[data-reset]').forEach(b => b.onclick = () => { const id = b.dataset.reset; const st = mockState(id); S.mocks[id] = { best: st.best, last: st.last, hist: st.hist }; save(); location.hash = '#/take/' + id; });
}

function passageHTML(g, cur, start) {
  const paras = String(g.passage || '').split(/\n\s*\n|\n/).filter(Boolean);
  return `<div class="passage">${g.title ? `<h3 style="margin-top:0">${esc(g.title)}</h3>` : ''}${paras.map(p => '<p>' + esc(p).replace(/\[(\d+)\]/g, (m, n) => {
    const gl = start + (+n) - 1; return `<span class="blank${gl === cur ? ' cur' : ''}">(${gl + 1})</span>`;
  }) + '</p>').join('')}</div>`;
}

function take(mid, qn) {
  const fm = flatMock(mid); if (!fm) { location.hash = '#/mock'; return; }
  const st = mockState(mid);
  if (st.submitted) { location.hash = '#/result/' + mid; return; }
  st.answers = st.answers || {}; st.flags = st.flags || {}; st.el = st.el || 0; save();
  let cur = qn != null ? +qn : (st.cur || 0);
  app.classList.add('wide');
  const total = fm.items.length, LIMIT = 180 * 60;
  const tick = setInterval(() => { st.el++; if (st.el % 10 === 0) save(); const t = $('#tmr'); if (t) t.textContent = fmtTime(LIMIT - st.el); }, 1000);
  cleanup = () => { clearInterval(tick); save(); };
  function fmtTime(s) { const neg = s < 0; s = Math.abs(s); return (neg ? '-' : '') + Math.floor(s / 3600) + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  function sheet() {
    let html = '', last = '';
    fm.items.forEach((it, i) => {
      if (it.sec !== last) { html += (last ? '</div>' : '') + `<div class="secttl">${esc(it.sec)}</div><div class="sheet">`; last = it.sec; }
      html += `<button data-go="${i}" class="${st.answers[i] != null ? 'ans' : ''}${i === cur ? ' cur' : ''}${st.flags[i] ? ' flag' : ''}">${i + 1}</button>`;
    });
    return html + '</div>';
  }
  function draw() {
    st.cur = cur; save();
    const it = fm.items[cur]; const g = it.g;
    const hasP = g.type === 'reading' || g.type === 'cloze';
    const answered = Object.keys(st.answers).length;
    app.innerHTML = `<div class="mockbar"><a href="#/mock" class="muted">‹ ออก (บันทึกไว้)</a><b>${esc(fm.mock.title)}</b><span class="timer">⏱ <span id="tmr">${fmtTime(LIMIT - st.el)}</span></span></div>
      <div class="row between"><span class="pill">${esc(it.sec)}${g.type === 'error' ? ' · หาส่วนที่ผิด' : g.type === 'synonym' ? ' · คำเหมือน' : g.type === 'cloze' ? ' · เติมคำในบทความ' : g.type === 'complete' ? ' · เติมประโยค' : ''}</span><small class="muted">ตอบแล้ว ${answered}/${total}</small></div>
      ${g.instr && it.qi === 0 ? `<p class="muted" style="font-size:15px;margin:6px 0">${esc(g.instr)}</p>` : ''}
      <div class="split ${hasP ? 'two' : ''} mt">${hasP ? passageHTML(g, cur, it.start) : ''}
        <div><div class="card" id="qb">${qHTML(it.q, { picked: st.answers[cur], num: cur + 1 })}</div>
        <div class="row between mt"><button class="btn ghost" id="pv" ${cur ? '' : 'disabled'}>‹</button>
          <button class="btn ghost small" id="fl">${st.flags[cur] ? '🚩 ทำเครื่องหมายแล้ว' : '🏳️ กลับมาดูทีหลัง'}</button>
          ${cur < total - 1 ? `<button class="btn" id="nx">ถัดไป ›</button>` : `<button class="btn" id="sb">ส่งข้อสอบ</button>`}</div>
        <details class="sheetbox" ${innerWidth > 900 ? 'open' : ''}><summary>กระดาษคำตอบ (กดเลขข้อเพื่อไปยังข้อนั้น)</summary>${sheet()}
          <div class="row mt"><button class="btn small" id="sb2">ส่งข้อสอบ</button></div></details></div></div>`;
    const bl = $('.passage .blank.cur'); if (bl) bl.scrollIntoView({ block: 'center' });
    function rebind() { $$('#qb [data-opt]').forEach(b => b.onclick = () => { st.answers[cur] = +b.dataset.opt; save(); $('#qb').innerHTML = qHTML(it.q, { picked: st.answers[cur], num: cur + 1 }); rebind(); const s = $(`[data-go="${cur}"]`); if (s) s.classList.add('ans'); }); }
    rebind();
    $('#pv').onclick = () => { cur--; draw(); };
    const nx = $('#nx'); if (nx) nx.onclick = () => { cur++; draw(); };
    $('#fl').onclick = () => { st.flags[cur] = !st.flags[cur]; save(); draw(); };
    $$('[data-go]').forEach(b => b.onclick = () => { cur = +b.dataset.go; draw(); });
    [$('#sb'), $('#sb2')].forEach(b => b && (b.onclick = submit));
  }
  function submit() {
    const blank = total - Object.keys(st.answers).length;
    if (!confirm(blank ? `ยังไม่ได้ตอบ ${blank} ข้อ (ในสนามจริงให้เดาให้ครบนะ) ส่งเลยไหม?` : 'ส่งข้อสอบและดูคะแนน?')) return;
    let ok = 0; fm.items.forEach((it, i) => { const r = st.answers[i] === it.q.ans; if (r) ok++; markWrong(`M:${mid}:${i}`, !r); });
    st.submitted = true; st.last = ok * 10; st.best = Math.max(st.best || 0, ok * 10); st.hist = (st.hist || []).concat([{ d: today(), s: ok * 10 }]); save();
    location.hash = '#/result/' + mid;
  }
  draw();
}

const TAGTH = { 'sv-agreement': 'ประธาน-กริยาสอดคล้อง', 'verb-form': 'รูปกริยา', tense: 'Tense', passive: 'Passive', parallel: 'Parallel', 'sentence-structure': 'โครงสร้างประโยค', connector: 'คำเชื่อม', relative: 'Relative clause', 'gerund-infinitive': 'V-ing / to V', participle: 'Participle', 'word-form': 'ชนิดคำ (word form)', article: 'Article', preposition: 'Preposition', comparison: 'การเปรียบเทียบ', conditional: 'If-clause', subjunctive: 'Subjunctive', inversion: 'Inversion', pronoun: 'Pronoun', usage: 'คำที่ใช้สับสน', synonym: 'คำเหมือน' };
function result(mid, mode) {
  const fm = flatMock(mid); const st = S.mocks[mid];
  if (!fm || !st || !st.submitted) { location.hash = '#/mock'; return; }
  if (mode === 'review') return reviewMock(mid, fm, st);
  const secs = {}; const tags = {};
  fm.items.forEach((it, i) => {
    const s = secs[it.sec] = secs[it.sec] || { ok: 0, n: 0 }; s.n++; const ok = st.answers[i] === it.q.ans; if (ok) s.ok++;
    if (it.q.tag && it.si === 0 || it.q.tag === 'synonym') { const t = tags[it.q.tag] = tags[it.q.tag] || { ok: 0, n: 0 }; t.n++; if (ok) t.ok++; }
  });
  const tot = Object.values(secs).reduce((a, s) => a + s.ok, 0);
  const weak = Object.entries(tags).filter(([, t]) => t.ok < t.n).sort((a, b) => (a[1].ok / a[1].n) - (b[1].ok / b[1].n)).slice(0, 6);
  app.innerHTML = `<div class="row between"><a href="#/mock" class="muted">‹ ข้อสอบจำลอง</a></div>
    <div class="card center mt"><div class="muted">${esc(fm.mock.title)}</div><div class="score-big mt">${tot * 10}</div><div class="muted">จาก ${fm.items.length * 10} คะแนน · ถูก ${tot} ข้อ · ใช้เวลา ${Math.round((st.el || 0) / 60)} นาที</div></div>
    <div class="grid g3 mt">${Object.entries(secs).map(([k, s]) => `<div class="card stat"><small class="muted">${esc(k)}</small><span class="n">${s.ok * 10}<small class="muted" style="font-size:15px">/${s.n * 10}</small></span><div class="bar"><i style="width:${pct(s.ok, s.n)}%"></i></div></div>`).join('')}</div>
    ${weak.length ? `<h2>เรื่องที่ควรทวน</h2><div class="card">${weak.map(([k, t]) => `<div class="tagrow"><span>${esc(TAGTH[k] || k)}</span><span>ถูก ${t.ok}/${t.n}</span></div>`).join('')}<p class="muted" style="margin-bottom:0">ข้อที่ผิดทั้งหมดถูกเก็บไว้ในหน้า "ทวนข้อผิด" แล้ว</p></div>` : ''}
    ${(st.hist || []).length > 1 ? `<p class="muted">ประวัติ: ${st.hist.map(h => h.s).join(' → ')}</p>` : ''}
    <div class="row mt"><a class="btn" href="#/result/${mid}/review">ดูเฉลยทีละข้อ</a><button class="btn ghost" id="redo">ทำใหม่</button></div>`;
  $('#redo').onclick = () => { S.mocks[mid] = { best: st.best, last: st.last, hist: st.hist }; save(); location.hash = '#/take/' + mid; };
}
function reviewMock(mid, fm, st) {
  let cur = 0, onlyWrong = true;
  app.classList.add('wide');
  const list = () => fm.items.map((_, i) => i).filter(i => !onlyWrong || st.answers[i] !== fm.items[i].q.ans);
  function draw() {
    const ids = list(); if (!ids.length) { onlyWrong = false; return draw(); }
    if (!ids.includes(cur)) cur = ids[0];
    const it = fm.items[cur]; const g = it.g; const hasP = g.type === 'reading' || g.type === 'cloze';
    const pos = ids.indexOf(cur);
    app.innerHTML = `<div class="mockbar"><a href="#/result/${mid}" class="muted">‹ ผลคะแนน</a><b>เฉลย ${esc(fm.mock.title)}</b>
      <label class="row" style="gap:6px;font-size:15px"><input type="checkbox" id="ow" ${onlyWrong ? 'checked' : ''}> เฉพาะข้อที่ผิด</label></div>
      <div class="split ${hasP ? 'two' : ''}">${hasP ? passageHTML(g, cur, it.start) : ''}
      <div><div class="card">${qHTML(it.q, { picked: st.answers[cur], reveal: true, num: cur + 1 })}</div>
      <div class="row between mt"><button class="btn ghost" id="pv" ${pos ? '' : 'disabled'}>‹</button><small class="muted">${pos + 1}/${ids.length}</small><button class="btn" id="nx" ${pos < ids.length - 1 ? '' : 'disabled'}>›</button></div>
      <details class="sheetbox"><summary>ไปที่ข้อ…</summary><div class="sheet">${fm.items.map((x, i) => `<button data-go="${i}" class="${st.answers[i] === x.q.ans ? 'right' : 'wrong'}${i === cur ? ' cur' : ''}">${i + 1}</button>`).join('')}</div></details></div></div>`;
    const bl = $('.passage .blank.cur'); if (bl) bl.scrollIntoView({ block: 'center' });
    $('#pv').onclick = () => { cur = ids[pos - 1]; draw(); };
    $('#nx').onclick = () => { cur = ids[pos + 1]; draw(); };
    $('#ow').onchange = e => { onlyWrong = e.target.checked; draw(); };
    $$('[data-go]').forEach(b => b.onclick = () => { onlyWrong = false; cur = +b.dataset.go; draw(); });
  }
  draw();
}

/* ---------- review wrong answers ---------- */
function review() {
  const keys = Object.keys(S.wrong).sort((a, b) => S.wrong[a] - S.wrong[b]).filter(k => qByKey(k));
  const weakW = VOCAB.filter(w => S.words[w.id] && S.words[w.id].l < 2);
  if (!keys.length) {
    app.innerHTML = `<h1>ทวนข้อผิด</h1><div class="card center"><div class="burst">🌈</div><p>ยังไม่มีข้อที่ผิดค้างอยู่ ทำแบบทดสอบท้ายบทหรือข้อสอบจำลองแล้วข้อที่ผิดจะมารออยู่ตรงนี้</p></div>
      ${weakW.length ? `<div class="card mt row between"><span>😵 คำศัพท์ที่ยังจำไม่แม่น ${weakW.length} คำ</span><a class="btn small" href="#/game/flash/weak">ทวนเลย</a></div>` : ''}`;
    return;
  }
  let k = 0, picked = null, fixed = 0;
  function draw() {
    if (k >= keys.length) {
      app.innerHTML = `<h1>ทวนข้อผิด</h1><div class="card center"><div class="burst">✨</div><div class="score-big">${fixed}/${keys.length}</div><p>ข้อที่ตอบถูกรอบนี้ถูกลบออกจากรายการแล้ว</p><a class="btn" href="#/review">ทวนรอบใหม่</a></div>`;
      return;
    }
    const r = qByKey(keys[k]); const g = r.ctx && r.ctx.g;
    const hasP = g && (g.type === 'reading' || g.type === 'cloze');
    if (hasP) app.classList.add('wide'); else app.classList.remove('wide');
    app.innerHTML = `<h1>ทวนข้อผิด</h1><div class="row between"><small class="muted">${esc(r.from)}</small><span class="pill">${k + 1}/${keys.length}</span></div>
      ${weakW.length ? `<p style="margin:4px 0"><a href="#/game/flash/weak" class="muted">😵 มีคำศัพท์ที่ยังจำไม่แม่น ${weakW.length} คำ → ทวนด้วยแฟลชการ์ด</a></p>` : ''}
      <div class="split ${hasP ? 'two' : ''} mt">${hasP ? passageHTML(g, r.ctx.start + r.ctx.qi, r.ctx.start) : ''}
      <div><div class="card" id="qb">${qHTML(r.q, { picked, reveal: picked != null })}</div>
      <div class="row mt" style="justify-content:flex-end">${picked != null ? '<button class="btn" id="nx">ต่อไป ›</button>' : '<button class="btn ghost small" id="sk">ข้าม</button>'}</div></div></div>`;
    $$('#qb [data-opt]').forEach(b => b.onclick = () => { picked = +b.dataset.opt; const ok = picked === r.q.ans; if (ok) { fixed++; markWrong(keys[k], false); } else S.wrong[keys[k]] = Date.now(); bump(ok ? 'qOk' : 'qBad'); save(); draw(); });
    const nx = $('#nx'); if (nx) nx.onclick = () => { k++; picked = null; draw(); window.scrollTo(0, 0); };
    const sk = $('#sk'); if (sk) sk.onclick = () => { k++; draw(); };
  }
  draw();
}

route();
})();
