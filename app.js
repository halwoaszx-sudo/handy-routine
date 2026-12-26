{
/* 실제 주소(netlify.app)에는 예시가 나오지 않는다. 주소 뒤에 ?demo 를 붙이면 예시가 채워진 미리보기 */
const LIVE = /\.netlify\.app$/.test(location.hostname), DEMO = !LIVE || /[?&]demo\b/.test(location.search), KEY = DEMO ? 'handy-demo' : 'handy', { CH, DAY, TIMER, DRAW, ASK, PRIZE, NICK } = W;
/* 그림 주소. 파일 하나로 묶은 판에서는 FILES 에서 꺼낸다 */
const fp = p => self.FILES?.[p] || p;
/* 이야기 공간이 닫혀 있으면 이야기를 권하는 말과 배지는 뺀다 */
const fit = a => DEMO || W.TALK.open ? a : a.filter(x => !/이야기에|이야기할 곳|^cheer/.test(String(x))), WHY = fit(W.WHY), BADGE = fit(W.BADGE), HI = Object.fromEntries(Object.entries(W.HI).map(([k, v]) => [k, fit(v)])), CHEER = { ...W.CHEER, three: fit(W.CHEER.three) };
const CL = 'M8 21a5 5 0 0 1-.5-9.980A6.500 6.500 0 0 1 20 12.500 4.300 4.300 0 0 1 19.700 21z';
const MOODS = [
  ['맑음', '좋은 날이네요! 무슨 일이 있었는지 적어 둘까요?', '<circle cx="14" cy="14" r="5"/><path d="M14 3v2.500M14 22.500V25M3 14h2.500M22.500 14H25M6.200 6.200l1.800 1.800M20 20l1.800 1.800M21.800 6.200L20 8M8 20l-1.800 1.800"/>'],
  ['구름 조금', '이만하면 괜찮은 날이에요. 구름 사이로 해가 보여요.', `<path d="M18 7.500a4.500 4.500 0 1 1 5.500 6.500M19.500 1.500v1.200M26.500 8.500h-1.200M24.600 3.600l-.9.900"/><path d="${CL}"/>`],
  ['흐림', '흐린 날도 있어요. 오늘은 조금만 해도 돼요.', `<path d="${CL}"/><path d="M12 24.500h9"/>`],
  ['비', '힘든 하루였나 봐요. 인증은 쉬어도 괜찮아요. 혼자 안고 있기 힘들면 아래로 이야기해 봐요.', `<path d="${CL}" transform="translate(0 -3)"/><path d="M10 21.500l-1 3.500M14.500 21.500l-1 3.500M19 21.500l-1 3.500"/>`],
  ['천둥', '정말 힘든 날이네요. 오늘 인증은 안 해도 돼요. 지금은 누군가와 이야기하는 게 먼저예요.', `<path d="${CL}" transform="translate(0 -3)"/><path d="M15 15l-3.500 5h4L13 25.500"/>`]
];
/* 그림: 24×24 줄 아이콘 */
const IC = {
  door: '<path d="M5.500 21V5A2 2 0 0 1 7.500 3h9a2 2 0 0 1 2 2v16M3 21h18"/><path d="M14.800 12v1"/>', flag: '<path d="M5 21V4M5 4.500c5-3 8 2.500 14 0v9c-6 2.500-9-3-14 0"/>',
  talk: '<path d="M5 4.500h14a2 2 0 0 1 2 2V15a2 2 0 0 1-2 2h-7.500L7 20.500V17H5a2 2 0 0 1-2-2V6.500a2 2 0 0 1 2-2z"/>', won: '<circle cx="12" cy="12" r="9"/><path d="M8 9l2 6.500L12 9l2 6.500L16 9M6.800 12h10.400"/>',
  me: '<circle cx="12" cy="8" r="4.200"/><path d="M4 20.500c.9-4 4-6 8-6s7.100 2 8 6"/>', bell: '<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15zM10 21h4"/>', timer: '<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 2M9.500 3h5"/>',
  card: '<rect x="5" y="3.500" width="14" height="17" rx="3.500"/><path d="M12 8.500v7M8.500 12h7"/>', cloud: '<path d="M7 18.500a4.500 4.500 0 0 1-.4-8.980 5.800 5.800 0 0 1 11.200 1.080A4 4 0 0 1 17.500 18.500z"/>', medal: '<circle cx="12" cy="9" r="6"/><path d="M8.500 14L7 21l5-2.500L17 21l-1.500-7"/>',
  pen: '<path d="M4 20l1-4.500L16 4.500a2.100 2.100 0 0 1 3 0l.5.500a2.100 2.100 0 0 1 0 3L8.500 19z"/>', turn: '<path d="M19.500 12a7.500 7.500 0 1 1-2.200-5.300M19.500 3.500v4h-4"/>', heart: '<path d="M12 20s-8-4.800-8-10.500A4.400 4.400 0 0 1 12 7a4.400 4.400 0 0 1 8 2.500C20 15.200 12 20 12 20z"/>',
  star: '<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z"/>', check: '<path d="M5 12.800l4.600 4.700L19 6.500"/>', two: '<circle cx="9" cy="12" r="5.500"/><circle cx="15" cy="12" r="5.500"/>', smile: '<circle cx="12" cy="12" r="8.500"/><path d="M8.500 14c1.800 2.600 5.200 2.600 7 0M9.300 9.500v.200M14.700 9.500v.200"/>',
  cam: '<path d="M8.500 5.500L10 3.500h4l1.500 2H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7.500a2 2 0 0 1 2-2z"/><circle cx="12" cy="12.500" r="3.700"/>', send: '<path d="M12 19V5M5.500 11L12 4.500l6.500 6.500"/>', dots: '<path d="M5.500 12v.100M12 12v.100M18.500 12v.100" stroke-width="3"/>', back: '<path d="M14.500 5l-7 7 7 7"/>', next: '<path d="M9.500 5l7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  gear: '<path d="M4 7.500h8M18 7.500h2M4 16.500h2M12 16.500h8"/><circle cx="15" cy="7.500" r="2.500"/><circle cx="9" cy="16.500" r="2.500"/>', ret: '<path d="M9 7H15a5 5 0 0 1 0 10H7M9 7l3-3M9 7l3 3"/>', copy: '<rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

/* ── 저장: 이 기기에만 남긴다 ─────────────────────────────── */
const $ = i => document.getElementById(i), main = $('main'), sh = $('sh');
const MK = '<path d="M6.900 5.100v13.800M6.900 13.200c0-2.800 2.200-4.300 5.100-4.300s5.100 1.700 5.100 4.200v1.100" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17.100" cy="19.100" r="2.100" fill="#d4ff14"/>', MARK = `<svg viewBox="0 0 24 24" aria-hidden="true">${MK}</svg>`, CK = `<span class="ck">${MARK}</span>`;
const tilt = n => `--r:${(n * 37 % 13) - 6}deg`; /* 손으로 찍은 것처럼 도장마다 조금씩 기울인다 */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const store = { get(k) { try { return localStorage.getItem(k) } catch { return null } }, set(k, v) { try { localStorage.setItem(k, v); return true } catch { return false } }, del(k) { try { localStorage.removeItem(k) } catch { } } };
let last = ''; const pick = a => { let x; do x = a[Math.floor(Math.random() * a.length)]; while (a.length > 1 && x === last); return last = x };
const Tk = Talk({ esc, ic: n => ic(n), ava: a => ava(a), toast: t => toast(t), pick, DEMO, CK, S: () => S, save: () => save(), me: () => me(), now: () => Date.now() + shift * 864e5, today: () => today(), num: k => num(k), get bar() { return bar() }, crew: () => { const I = info(); return S.cur && I.run ? { h: I.h, d: Math.min(7, I.run) } : null }, sheet: (...a) => sheet(...a), close: () => close(), isOpen: () => sh.open, draw: s => draw(s), go: t => go(t), badge: () => badge(), help: m => help(m) });
const blank = () => ({ v: 1, name: '', on: false, album: false, days: {}, att: [], cur: null, fin: [], seq: 10, id: 1 + Math.floor(Math.random() * 9999), nick: '', av: null, tiny: {}, tm: 0, bd: {}, pz: { d: PRIZE.day, p: 100, a: 20 }, talk: Tk.clean() });

const bad = h => !(Number.isInteger(h) && h >= 0 && h < CH.length), isDay = k => /^\d{4}-\d\d-\d\d$/.test(k), lim = (x, a, b, d) => Number.isFinite(+x) ? Math.min(b, Math.max(a, Math.round(+x))) : d;
const clean = o => { /* 불러온 기록은 아는 모양만 받는다 */
  if (!o || o.v !== 1 || typeof o.days !== 'object' || !o.days) return null;
  const s = blank(); if (o.ex) s.ex = true; s.name = String(o.name || '').slice(0, 12); s.on = !!o.on; s.album = !!o.album; s.seq = Math.max(10, o.seq | 0); if (Array.isArray(o.att)) s.att = [...new Set(o.att.filter(isDay))]; let n = 0;
  for (const k of Object.keys(o.days).filter(isDay).sort()) { const d = o.days[k] || {}, x = { h: bad(d.h) ? null : d.h, r: Number.isInteger(d.r) ? d.r : null, c: [0, 1, 2].map(i => !!d.c?.[i]), e: [0, 1, 2].map(i => !!d.e?.[i]), m: d.m >= 0 && d.m < 5 && d.m !== null ? d.m | 0 : null, memo: String(d.memo || '').slice(0, 300), wish: String(d.wish || '').slice(0, 60) };
    if (x.c.some(Boolean)) { if (x.h === null) x.h = x.r = Math.min(3, Math.floor(n / 7)); n++ } s.days[k] = x }
  if (o.cur === undefined && s.on) { /* 예전 28일 기록 이어받기 */ for (let i = 0; i < Math.min(4, Math.floor(n / 7)); i++) s.fin.push({ h: i, r: i }); const h = Math.floor(n / 7); s.cur = h < 4 ? { h, r: h } : null }
  else { if (o.cur && !bad(o.cur.h) && Number.isInteger(o.cur.r)) s.cur = { h: o.cur.h, r: o.cur.r }; if (Array.isArray(o.fin)) s.fin = o.fin.filter(f => f && !bad(f.h) && Number.isInteger(f.r)).map(f => ({ h: f.h, r: f.r })) }
  if (o.id > 0) s.id = o.id | 0; s.nick = String(o.nick || '').slice(0, 12); if (Number.isInteger(o.av)) s.av = lim(o.av, 0, 47, 0); s.tm = lim(o.tm, 0, 1e6, 0);
  for (const k of Object.keys(o.tiny || {})) if (isDay(k) && Array.isArray(o.tiny[k])) s.tiny[k] = o.tiny[k].filter(i => DRAW[i]).slice(0, 30);
  for (const k of Object.keys(o.bd || {})) if (BADGE.some(b => b[0] === k) && isDay(o.bd[k])) s.bd[k] = o.bd[k];
  if (o.pz) s.pz = { d: lim(o.pz.d, 0, 1e4, PRIZE.day), p: lim(o.pz.p, 1, 5000, 100), a: lim(o.pz.a, 1, 28, 20) }; s.talk = Tk.clean(o.talk); return s;
};
let shift = 0, S = blank(), tab = 'home', was = -1, fresh = -1, stamp = false, month = false, days = 5, why = 0;
const TABS = ['home', 'list', 'talk', 'prize', 'me', 'mind', 'why'];
const load = d => { let raw = d?.S; if (!raw) try { raw = JSON.parse(store.get(KEY) || 'null') } catch { } S = clean(raw) || blank(); why = S.on ? Math.floor(Math.random() * WHY.length) : 0; if (d) { tab = d.w === 2 && TABS.includes(d.tab) ? d.tab : 'home'; shift = d.shift | 0 } };
const save = () => store.set(KEY, JSON.stringify(S));

/* 사진은 용량이 커서 IndexedDB에 둔다. 이름: 날짜-순서(0~2). 못 쓰는 브라우저에서는 켜 둔 동안만 남는다 */
const P = { url: {}, blob: {}, db: null };
const idb = f => new Promise(r => { if (!P.db) return r(false); try { const t = P.db.transaction('p', 'readwrite'); f(t.objectStore('p')); t.oncomplete = () => r(true); t.onerror = t.onabort = () => r(false) } catch { r(false) } });
const keep = (k, b) => { if (P.url[k]) URL.revokeObjectURL(P.url[k]); P.blob[k] = b; P.url[k] = URL.createObjectURL(b) };
const putP = (k, b) => { keep(k, b); return idb(s => s.put(b, k)) };
const delP = k => { if (P.url[k]) URL.revokeObjectURL(P.url[k]); delete P.url[k]; delete P.blob[k]; return idb(s => s.delete(k)) };
const allP = () => { Object.values(P.url).forEach(u => URL.revokeObjectURL(u)); P.url = {}; P.blob = {}; return idb(s => s.clear()) };
const openP = () => new Promise(r => { const end = setTimeout(r, 1500), ok = () => { clearTimeout(end); r() }; try { const q = indexedDB.open(KEY, 1); q.onupgradeneeded = () => q.result.createObjectStore('p'); q.onerror = ok; q.onsuccess = () => { P.db = q.result; const c = P.db.transaction('p').objectStore('p').openCursor(); c.onerror = ok; c.onsuccess = () => { const x = c.result; if (!x) return ok(); if (x.value instanceof Blob) keep(String(x.key), x.value); x.continue() } } } catch { ok() } });
/* 하루는 새벽 4시에 바뀐다. 밤에 깨어 있는 사람도 같은 하루로 친다 */
const dk = t => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
const today = () => dk(new Date(Date.now() + shift * 864e5 - 4 * 36e5));
const num = k => { const [y, m, d] = k.split('-').map(Number); return Date.UTC(y, m - 1, d) / 864e5 }, key = n => new Date(n * 864e5).toISOString().slice(0, 10), WD = ['월', '화', '수', '목', '금', '토', '일'], wday = n => (n + 3) % 7;
const md = k => { const [, m, d] = k.split('-').map(Number); return `${m}월 ${d}일` };
const did = d => !!d && d.c.some(Boolean);
const doneKeys = () => Object.keys(S.days).filter(k => did(S.days[k])).sort();
/* 출석: 출석 칸을 눌렀거나, 그날 인증을 하나라도 한 날 */
const here = k => S.att.includes(k) || did(S.days[k]), hereAll = () => [...new Set([...S.att, ...doneKeys()])].sort();
const streak = () => { let n = num(today()), c = 0; if (!here(key(n))) n--; while (here(key(n))) { c++; n-- } return c };
const runKeys = r => doneKeys().filter(k => S.days[k].r === r);
/* 오늘 기록. 아직 인증 전이면 지금 챌린지의 것으로 둔다 */
const rec = () => { const d = S.days[today()] ||= { h: null, r: null, c: [false, false, false], e: [false, false, false], m: null, memo: '', wish: '' }; if (!did(d) && S.cur) { d.h = S.cur.h; d.r = S.cur.r } return d };
const info = () => { const t = today(), all = doneKeys(), o = { t, all, total: hereAll().length }; if (S.cur) { let k = runKeys(S.cur.r); if (k.filter(x => x < t).length >= 7) { if (!S.fin.some(f => f.r === S.cur.r)) S.fin.push({ ...S.cur }); S.cur = null; save() } else { const d = S.days[t]; o.h = S.cur.h; o.run = k.length; o.got = k.includes(t); o.n = k.length + (o.got ? 0 : 1); o.wait = did(d) && !o.got; o.full = k.length >= 7; const l = all.filter(x => x < t).pop(); o.away = !o.got && l && num(t) - num(l) > 1 } } return o };
/* 챌린지마다 가장 많이 채운 도전의 날짜들 */
const best = h => { const o = {}; for (const k of doneKeys()) if (S.days[k].h === h) (o[S.days[k].r] ||= []).push(k); return Object.values(o).sort((a, b) => b.length - a.length)[0]?.slice(0, 7) || [] };
const pct = n => Math.round(n / 7 * 100);
const still = () => matchMedia('(prefers-reduced-motion:reduce)').matches, buzz = n => { try { navigator.vibrate?.(n || 18) } catch { } };

/* ── 나: 별명과 그림 ───────────────────────────────────── */
const PAL = [['#2f3bff', '#ffffff'], ['#c9ceff', '#2f3bff'], ['#171d8f', '#d4ff14'], ['#9da6ff', '#171d8f'], ['#b9c1ff', '#2f3bff'], ['#6a74ff', '#ffffff']], SHP = [
  '<path d="M13 31V17a7 7 0 0 1 14 0v14z"/>', '<circle cx="20" cy="20" r="6.500"/><path d="M20 8.500v2.500M20 29v2.500M8.500 20H11M29 20h2.500M11.900 11.900l1.700 1.700M26.400 26.400l1.700 1.700M28.100 11.900l-1.700 1.700M13.600 26.400l-1.700 1.700" stroke-width="3" stroke-linecap="round"/>',
  '<path d="M14 28.500a5.500 5.500 0 0 1-.500-10.980A7.500 7.500 0 0 1 28 16.500a6 6 0 0 1-.500 12z"/>', '<path d="M20 9c5 6.500 8 10.200 8 14.200a8 8 0 0 1-16 0C12 19.200 15 15.500 20 9z"/>', '<path d="M12 28c-2-11 4.500-17 17-16.500C29.500 24 23.500 30 14.500 27.500L11 31z"/>',
  '<path d="M20 9.500l3.200 6.700 7.300 1-5.300 5.100 1.300 7.300-6.500-3.500-6.500 3.500 1.300-7.300-5.300-5.100 7.300-1z" stroke-width="1.500" stroke-linejoin="round"/>', '<path d="M28.500 24.500A10 10 0 1 1 17 10a8.500 8.500 0 0 0 11.500 14.500z"/>', '<circle cx="20" cy="14" r="5"/><circle cx="26" cy="20" r="5"/><circle cx="20" cy="26" r="5"/><circle cx="14" cy="20" r="5"/>'];
const ava = a => { const [bg, fg] = PAL[Math.floor(a / 8) % 6], s = a % 8; return `<svg class="av" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="13" fill="${bg}"/><g fill="${fg}" stroke="${s === 1 || s === 5 ? fg : 'none'}">${SHP[s]}</g>${s === 0 ? `<circle cx="23.500" cy="24" r="1.500" fill="${bg}"/>` : s === 7 ? `<circle cx="20" cy="20" r="3" fill="${bg}"/>` : ''}</svg>` };
const nickOf = n => `${NICK[0][n % 16]} ${NICK[1][Math.floor(n / 16) % 16]}`, me = () => ({ n: S.nick || nickOf(S.id), a: S.av ?? S.id % 48 });

/* ── 알림 글, 아래 창, 반짝이 ──────────────────────────────── */
const TQ = []; let tOn = 0;
const tNext = () => { const el = $('toast'), t = TQ.shift(); if (!t) { tOn = 0; return } tOn = 1; el.textContent = t; const r = document.querySelector('.app').getBoundingClientRect(); el.style.left = r.left + 12 + 'px'; el.style.width = Math.min(460, r.width) - 24 + 'px'; el.style.bottom = innerHeight - r.bottom + 86 + 'px'; try { el.showPopover?.() } catch { } requestAnimationFrame(() => el.classList.add('on')); setTimeout(() => { el.classList.remove('on'); setTimeout(() => { try { el.hidePopover?.() } catch { } tNext() }, 220) }, 2500) };
const toast = t => { TQ.push(t); if (!tOn) tNext() };
let shut = null; const sheet = (x, label, off) => { shut?.(); shut = off || null; sh.innerHTML = `<button class="ib x" data-x aria-label="닫기">${ic('x')}</button>` + x; sh.setAttribute('aria-label', label); if (!sh.open) sh.showModal(); sh.scrollTop = 0; sh.querySelector('h2')?.focus({ preventScroll: true }) }, close = () => { if (!sh.open) return; const f = shut; shut = null; sh.close(); f?.() };
sh.addEventListener('close', () => { if (sh.open) return; /* 닫자마자 다른 창을 연 때 */ const f = shut; shut = null; sh.innerHTML = ''; f?.() });
sh.addEventListener('click', e => { if (e.target !== sh) return; const r = sh.getBoundingClientRect(); if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) close() });
const burst = el => { if (still() || !el) return; const A = document.querySelector('.app'), a = A.getBoundingClientRect(), r = el.getBoundingClientRect(), d = document.createElement('div'); d.className = 'burst'; d.style.left = r.left - a.left + r.width / 2 + 'px'; d.style.top = r.top - a.top + r.height / 2 + 'px'; d.innerHTML = Array.from({ length: 20 }, (_, i) => { const t = i / 20 * 6.283 + Math.random() * .3, l = 70 + Math.random() * 120; return `<i class="b${i % 4}" style="--x:${Math.round(Math.cos(t) * l)}px;--y:${Math.round(Math.sin(t) * l - 30)}px;--r:${Math.round(Math.random() * 360)}deg"></i>` }).join(''); A.append(d); setTimeout(() => d.remove(), 1200) };

/* 문이 열린 정도: 출석 0일이면 틈만 있고, 28일이면 활짝 */
const wide = n => n ? .2 + .8 * Math.min(1, (n - 1) / 27) : .05;
const LIT = { lit: '#fff', sun: 1 }, DO = { T: { ...LIT, S: 130 }, H: { ...LIT, S: 170 }, L: { ...LIT, S: 1 }, M: LIT, D: LIT, ...Object.fromEntries([0, 1, 2, 3].map(h => ['q' + h, { ...LIT, S: 96 }])) }, leaf = (t, id) => G.door(t, { id, ...DO[id] });
const door = (cls, t, id) => `<svg class="${cls}" viewBox="0 0 100 210" aria-hidden="true">${leaf(t, id)}</svg>`;
const swing = (el, a, b, ms, id) => { if (!el) return; const set = t => el.innerHTML = leaf(t, id); if (still() || a === b) return set(b); const t0 = performance.now(), run = n => { if (!el.isConnected) return; const p = Math.max(0, Math.min(1, (n - t0) / ms)); set(a + (b - a) * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(run) }; set(a); requestAnimationFrame(run) };
const week = n => `<div class="d7" role="img" aria-label="7일 중 ${n}일 인증">${[0, 1, 2, 3, 4, 5, 6].map(i => `<i class="${i < n ? 'y' : ''}" style="${tilt(i + 3)}">${i < n ? MARK : i + 1}</i>`).join('')}</div>`;
const NAMES = CH.map(C => C.n.replace(' 챌린지', ''));

/* ── 출석, 배지, 상금 ─────────────────────────────────────── */
const attend = () => { const t = today(); if (here(t)) return false; const l = hereAll().pop(), gap = l ? num(t) - num(l) : 0; was = hereAll().length; stamp = true; S.on = true; S.att.push(t); save(); const n = hereAll().length; toast(CHEER.mile[n] || pick(gap > 2 ? CHEER.back : CHEER.in)); badge(); buzz(); return true };
const tally = () => { const a = hereAll(), c = doneKeys(), F = new Set(S.fin.map(f => f.h)); if (S.cur && runKeys(S.cur.r).length >= 7) F.add(S.cur.h); return { n: a.length, gap: a.some((k, i) => i && num(k) - num(a[i - 1]) > 3), one: c.length, all: c.some(k => S.days[k].c.every(Boolean)), photo: Object.keys(P.url).length, fin: F.size, talk: S.talk.posts.length + Object.keys(S.talk.ans).length, cheer: Object.values(S.talk.re).flat().length, mood: Object.values(S.days).filter(d => d.m !== null).length, timer: S.tm, tiny: Object.values(S.tiny).flat().length } };
const GOT = { in1: s => s.n > 0, in3: s => s.n > 2, in7: s => s.n > 6, in14: s => s.n > 13, in28: s => s.n > 27, back: s => s.gap, one: s => s.one > 0, all: s => s.all, photo: s => s.photo > 0, fin1: s => s.fin > 0, fin4: s => s.fin > 3, talk: s => s.talk > 0, cheer: s => s.cheer > 4, mood: s => s.mood > 2, timer: s => s.timer > 0, tiny: s => s.tiny > 2 };
const badge = quiet => { const s = tally(), add = BADGE.filter(b => !S.bd[b[0]] && GOT[b[0]](s)); if (!add.length) return; for (const b of add) S.bd[b[0]] = today(); save(); if (!quiet) toast(`배지를 받았어요! ${add.map(b => b[1]).join(', ')}`) };
const rate = () => DEMO ? S.pz.d : PRIZE.day, PAY = DEMO || PRIZE.open, won = n => n.toLocaleString('ko-KR') + '원';

/* ── 화면 ─────────────────────────────────────────────── */
const news = () => { const I = info(), t = I.t, L = [], d = S.days[t], b = BADGE.filter(b => S.bd[b[0]] === t);
  if (!here(t)) L.push(['check', '오늘 출석을 기다리고 있어요', '한 번만 누르면 돼요.', 'data-in']); if (!S.cur) L.push(['flag', '참가할 챌린지를 골라 봐요', '7일짜리 챌린지가 네 개 있어요.', 'data-to="list"']); else if (!I.wait && !did(d)) L.push(['flag', `${CH[I.h].n}, 오늘 루틴이 남았어요`, `완주까지 ${7 - I.run}일 남았어요.`, 'data-scr="ch"']);
  if (!S.talk.ans[t]) L.push(['talk', '오늘의 질문이 왔어요', ASK[num(t) % ASK.length][0], 'data-to="talk"']); if (b.length) L.push(['medal', `오늘 받은 배지 ${b.length}개`, b.map(x => x[1]).join(', '), 'data-scr="bg" data-in-tab="me"']); if (LIVE && !DEMO && !APPED) L.push(['door', '홈 화면에 두면 앱처럼 열려요', '설정에서 한 번만 해 두면 돼요.', 'data-set']); return L };
const LOGO = `<img class="lk" src="${fp('img/logo-s.webp')}" alt=""><img class="lw" src="${fp('img/logo-w-s.webp')}" alt="">`;
/* 탭 머리말 바탕은 둘: blu 파랑, sky 연한 파랑. 형광은 머리말에 쓰지 않는다 */
const bar = (c = 'blu') => `<div class="top ${c}"><button class="lg" data-to="home" aria-label="핸디루틴 홈">${c === 'blu' ? `<img src="${fp('img/logo-w-s.webp')}" alt="">` : LOGO}</button><button class="ib ${here(today()) ? '' : 'dot'}" data-bell aria-label="알림">${ic('bell')}</button><button class="ib" data-to="me" aria-label="내 정보">${ava(me().a)}</button></div>`;
const backBar = (t, to) => `<div class="top bk blu"><button class="ib" data-to="${to}" aria-label="뒤로">${ic('back')}</button><b>${t}</b></div>`;
const greet = () => { const d = new Date(Date.now() + shift * 864e5), h = d.getHours(), n = num(today()); return (n + h) % 4 === 0 && h >= 4 ? DAY[wday(n)] : (x => x[(n + h) % x.length])(HI[h < 4 ? 'night' : h < 11 ? 'morning' : h < 17 ? 'noon' : h < 21 ? 'evening' : 'late']) };
const answer = () => `<p class="t an1">${WHY[why][0]}</p><p class="an2">${WHY[why][1]}</p>`;
/* 슬로건은 늘 같은 말. 마침표는 로고의 점. 처음 열 때만 한 줄씩 나온다 */
let shown = false; const slogan = tag => { const L = W.SLOGAN.split('/'), go = !shown && !still() ? ' go' : ''; shown = true; const em = l => [...l].reduce((a, c) => a + (c === ' ' ? .24 : /[0-9]/.test(c) ? .43 : .92), 0), wd = Math.max(...L.map((l, i) => em(l) + (i === L.length - 1 ? .29 : 0))).toFixed(2); /* 제일 긴 줄이 폭에 꽉 차게 */ return `<${tag} class="slg${go}" style="--w:${wd}">${L.map((l, i) => `<span style="--i:${i}">${l}${i === L.length - 1 ? '<i></i>' : ''}</span>`).join(' ')}</${tag}>` };
const fig = (t, s, x) => `<figure class="fig"><h4>${t}${s ? `<span>${s}</span>` : ''}</h4>${x}</figure>`;
const sec = (n, h, lead, x, cls = '') => `<section class="sec ${cls}" id="s${n}"><div class="in"><header class="hd9"><h2>${h}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</header>${x}</div></section>`;
/* 바로 하기 그림: 로고 색 두 가지로만 */
const PIC = { timer: '<path d="M17 4h10" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="22" cy="25" r="16.500" fill="#2f3bff"/><path d="M22 15.500V25l6.500 4" fill="none" stroke="#d4ff14" stroke-width="3.800" stroke-linecap="round" stroke-linejoin="round"/>', one: '<path d="M8 3h25v38H8z" fill="#d4ff14"/><path d="M36 0L18 5v34l18 5z" fill="#2f3bff"/><circle cx="22.500" cy="23" r="2.300" fill="#d4ff14"/>', mood: '<circle cx="31" cy="14" r="10" fill="#d4ff14"/><path d="M13 38a9.500 9.500 0 0 1-.900-18.900A12.500 12.500 0 0 1 36 22.500 7.900 7.900 0 0 1 35 38z" fill="#2f3bff"/>', badge: `<g transform="rotate(-9 22 22)"><rect x="3" y="3" width="38" height="38" rx="10.500" fill="#2f3bff"/><g transform="translate(5.200 5.200) scale(1.400)">${MK}</g></g>` }, pic = n => `<svg viewBox="0 0 44 44" aria-hidden="true">${PIC[n]}</svg>`;
const card = (t, x, r = '', id = '') => `<section class="card" ${id ? `id="${id}"` : ''}><div class="tl"><h2>${t}</h2>${r}</div>${x}</section>`;

const V = {
  /* 홈: 왜 하는지 → 출석 → 챌린지 → 상금 → 이야기 */
  home() {
    const I = info(), on = here(I.t), d = S.days[I.t], c = d ? d.c.filter(Boolean).length : 0, go = !on ? ['id="in" data-in', '오늘 출석하기'] : !S.cur ? ['data-to="list"', '챌린지 고르러 가기'] : c < 3 && !I.wait ? ['data-scr="ch"', c ? '오늘 루틴 이어서 하기' : '오늘 루틴 하러 가기'] : Tk.OPEN ? ['data-to="talk"', '이야기하러 가기'] : ['data-to="me"', '내 기록 보기'];
    return `${bar()}<header class="hd blu home glow" style="--o:${wide(I.total).toFixed(2)}"><p class="k">학교 밖 청소년 습관 챌린지</p>${slogan('h1')}<div class="wq"><h2 lang="en">Why routine?</h2><button class="lk2" data-why>다른 이유${ic('turn')}</button></div><div id="ans" aria-live="polite">${answer()}</div><button class="btn p" ${go[0]}>${go[1]}</button>${door('dr', wide(was >= 0 ? was : I.total), 'T')}</header>
    <div class="sc"><h2>숫자로 보는 이유</h2><div class="pn"><button class="ib" data-dk="-1" aria-label="이전 그림">${ic('back')}</button><button class="ib" data-dk="1" aria-label="다음 그림">${ic('next')}</button></div></div>${V.deck()}
    ${V.att(I)}<div class="qk"><button data-timer="1">${pic('timer')}1분 타이머</button><button data-card1>${pic('one')}오늘은 이것만</button><button data-to="mind">${pic('mood')}마음 날씨</button><button data-scr="bg" data-in-tab="me">${pic('badge')}배지 ${Object.keys(S.bd).length}개</button></div>
    ${V.chal(I)}${V.bank()}${Tk.teaser()}`;
  },
  deck: () => `<div class="deck" id="dk" tabindex="0" role="group" aria-label="왜 하는지 그림 다섯 장"><article class="c1"><h3><b>35.1<small>%</small></b>학교 밖 청소년 세 명 중 한 명은 집에만 머문 적이 있어요</h3>${G.people(35, '학교 밖 청소년 100명 중 35명이 은둔을 겪었다')}</article><article class="c2"><h3><b>71.7<small>%</small></b>그런데 열 명 중 일곱 명은 벗어나고 싶다고 답했어요</h3>${G.doors(7, '문 열 개 중 일곱 개가 열려 빛이 나온다')}</article><article class="c3"><h3><b>39.7<small>%</small></b>열 명 중 네 명은 나왔다가 다시 들어갔어요. 가장 많은 이유는 힘들고 지쳐서</h3>${G.arch(39.7, '4명', '열 명 중', '고립·은둔 청소년의 39.7%가 다시 은둔한 적이 있다')}</article><article class="c4"><h3>그래서 하루에<br>한 뼘씩만 해요</h3><ul><li><b>작게</b>힘든 날에는 더 쉽게 바꿔요</li><li><b>똑같이</b>참가한 사람은 모두 같은 루틴</li><li><b>그대로</b>며칠 쉬어도 0으로 안 돌아가요</li></ul></article><article class="c5"><h3>28일이면<br>방에서 동네까지</h3>${G.route(NAMES)}<button class="btn f" data-to="why">이유 자세히 보기</button></article></div><p class="ex1" style="padding-bottom:24px">2025 학교 밖 청소년, 2024 고립·은둔 청소년 실태조사</p>`,

  /* 데일리 출석: 이번 주 한 줄, 누르면 한 달 */
  att(I) {
    const on = here(I.t), T = num(I.t), w = wday(T), [y, m, dd] = I.t.split('-').map(Number), first = num(`${y}-${String(m).padStart(2, '0')}-01`), len = new Date(Date.UTC(y, m, 0)).getUTCDate(), mon = Array.from({ length: len }, (_, i) => first + i), st = streak();
    const cell = n => { const a = here(key(n)), t = n === T, c = `${a ? 'y' : ''} ${t ? 't' : n > T ? 'f' : ''} ${t && stamp ? 'new' : ''}`; return t && !a ? `<button class="${c}" data-in aria-label="${md(key(n))}, 눌러서 출석하기">${+key(n).slice(8)}</button>` : `<i class="${c}" style="${tilt(n)}" aria-label="${md(key(n))}${a ? ' 출석' : ''}">${a ? MARK : +key(n).slice(8)}</i>` };
    return `<section class="card" id="at"><div class="tl"><h2>데일리 출석</h2><button class="lk2" data-mon aria-expanded="${month}">${month ? '이번 주만 보기' : '한 달 보기'}</button></div><p class="dt">${m}월 ${dd}일 ${WD[w]}요일</p><p class="gr">${on ? '오늘 도장을 찍었어요. 나머지는 천천히 해요.' : greet()}</p><div class="d7 wd" aria-hidden="true">${WD.map(d => `<b>${d}</b>`).join('')}</div><div class="d7" role="group" aria-label="출석 칸">${month ? '<s></s>'.repeat(wday(first)) + mon.map(cell).join('') : WD.map((_, i) => cell(T - w + i)).join('')}</div>
      <p class="cn">${I.total ? `이번 주에 <b>${WD.filter((_, i) => here(key(T - w + i))).length}일</b>, ${m}월에는 <b>${mon.filter(n => here(key(n))).length}일</b> 왔어요.${st > 1 ? ` <b>${st}일째</b> 이어 오는 중!` : ''}` : '오늘 첫 도장을 찍어 볼까요?'}</p>${on ? '' : '<button class="btn f" data-in>오늘 출석하기</button>'}</section>`;
  },

  /* 오늘의 챌린지 */
  chal(I) {
    if (!S.cur) { const all = new Set(S.fin.map(f => f.h)).size >= CH.length, l = S.fin[S.fin.length - 1];
      return card(all ? '동네까지, 다 왔어요!' : l ? '다음 문을 열어 볼까요?' : '첫 챌린지를 골라 볼까요?', `<p class="stt">${all ? '챌린지 네 개를 모두 완주했어요.' : l ? `${CH[l.h].n}를 완주했어요.` : '7일짜리 챌린지가 네 개 있어요. 모두 같은 루틴을 해요.'}</p><div class="two" style="margin-top:16px">${l ? `<button class="btn ${all ? '' : 'o'} f" data-cert="${l.r}">완주증 받기</button>` : ''}<button class="btn ${all ? 'o' : ''} f" data-to="list">챌린지 고르기</button></div>${all ? `<div class="go2"><a href="https://bandion.netlify.app" target="_blank" rel="noopener">반디온 크루<span>학교 밖 청소년이 직접 축제를 만드는 팀이에요.</span></a><a href="https://www.1388.go.kr" target="_blank" rel="noopener">가까운 꿈드림센터 찾기<span>청소년1388 누리집의 '내 주변 시설'에서 찾을 수 있어요.</span></a></div>` : ''}`, '', 'ch') }
    const C = CH[I.h], d = rec(), c = d.c.filter(Boolean).length, day = I.full && I.got ? 7 : I.n;
    if (I.wait) return card('내일부터 시작해요', `<p class="stt">${C.n}를 골랐어요. 오늘은 이미 다른 챌린지를 인증했으니 푹 쉬고 내일 만나요.</p>`, '', 'ch');
    return `<section class="card prog" id="ch"><div class="tl"><h2>${I.full ? '7일을 모두 채웠어요!' : I.away ? '하던 데서 이어서 해요' : '오늘의 챌린지'}</h2><span class="tg on">${C.n}</span></div><p class="stt">${I.full ? `${C.n}를 완주했어요.` : `${I.run}일 했어요. 완주까지 ${7 - I.run}일`}</p>${G.seven(I.run, I.full && I.got ? -1 : day - 1, fresh)}
    <div class="lst">${C.r.map((r, i) => { const pk = `${I.t}-${i}`, u = P.url[pk], on = d.c[i], f = (cls, txt) => `<label class="${cls}">${txt}<input class="fi" type="file" accept="image/*" ${S.album ? '' : 'capture="environment"'} ${cls === 'sh' ? `id="f${i}"` : ''} data-f="${i}" aria-label="${r.t} 사진으로 인증하기"></label>`; return `<section class="r" id="r${i}"><div><small>${r.w}</small><h3>${r.t}</h3><p>${d.e[i] ? r.e : r.d}</p>${r.input ? `<input id="wish" maxlength="60" autocomplete="off" aria-label="내일 해 보고 싶은 것" placeholder="예) 우유 사 오기" value="${esc(d.wish)}">` : ''}<div class="ln">${on ? (u ? '' : f('', '사진 더하기')) + `<button data-c="${i}">인증 취소</button>` : `<button data-c="${i}">사진 없이 체크</button><button data-e="${i}">${d.e[i] ? '원래대로' : '더 쉽게'}</button>`}</div></div>
      ${u ? `<button class="sh" data-see="${pk}" aria-label="${r.t} 사진 보기"><img src="${u}" alt="">${on ? CK : ''}</button>` : on ? `<span class="sh ok" role="img" aria-label="인증함">${MARK}</span>` : f('sh', ic('cam') + '인증')}</section>` }).join('')}</div>
    <p class="note" role="status">${I.full ? '오늘은 완주증부터 받아 볼까요?' : c === 3 ? '오늘 인증을 다 했어요. 이제 푹 쉬어도 돼요.' : c ? `${day}일째 인증 완료. 나머지는 하고 싶으면 해요.` : '하나만 인증해도 하루로 쳐요.'}</p>
    <div class="two">${I.full ? `<button class="btn f" data-cert="${S.cur.r}">완주증 받기</button><button class="btn o f" data-to="list">다음 챌린지 보기</button>` : c ? `<button class="btn f" data-card="${I.t}">오늘 인증 올리기</button>` : ''}</div><div class="seg"><span>인증 사진</span><button data-al="0" aria-pressed="${!S.album}">바로 찍기</button><button data-al="1" aria-pressed="${S.album}">앨범에서 고르기</button></div></section>`;
  },

  /* 출석 통장: 파란 겉장과 줄 쳐진 속지 */
  bank(up) { const all = hereAll(), n = all.length, r = rate(), k = n ? (n - 1) % 28 + 1 : 0, on = here(today()), L = all.map((d, i) => [d, i + 1]).slice(up ? -7 : -3).reverse(), c = x => x.toLocaleString('ko-KR');
    return `<section class="bank ${up ? 'up' : ''}"><div class="pb"><div class="cv"><p class="no"><span>출석 통장</span><span class="tg">${PAY ? DEMO && !PRIZE.open ? '예시 금액' : '상금' : '준비 중'}</span></p>${PAY ? `<p class="am">${c(n * r)}<small>원</small></p><p class="by">출석 ${n}일, 하루 ${won(r)}씩</p>` : `<p class="am">${n}<small>일</small></p><p class="by">지금까지 출석한 날이에요</p>`}<div class="coin" role="img" aria-label="28칸 중 ${k}칸">${Array.from({ length: 28 }, (_, i) => `<i class="${i < k ? 'y' : ''} ${i === k - (on ? 1 : 0) ? 't' : ''}"></i>`).join('')}</div><p class="ft1"><span>${k}일째</span><span>${PAY ? `28일이면 ${won(28 * r)}` : '28일이면 문이 활짝'}</span></p></div>${L.length ? `<ul class="pp">${L.map(([d, i]) => `<li><span>${+d.slice(5, 7)}.${d.slice(8)} ${WD[wday(num(d))]}</span><span>${did(S.days[d]) ? '인증' : '출석'}</span><b>${PAY ? '+' + c(r) : '도장'}</b><span>${PAY ? c(i * r) : i + '일'}</span></li>`).join('')}</ul>` : ''}</div>${up ? '' : '<button class="btn o f" data-to="prize">상금 자세히 보기</button>'}</section>` },

  prize() {
    const n = hereAll().length, r = rate(), z = S.pz, goal = 28 * Math.max(1, Math.ceil(n / 28)), rules = [['출석한 날만 더해요', '하루에 한 번, 출석만 해도 쌓여요.'], ['빠져도 깎이지 않아요', '쉬었다 오면 그다음부터 다시 쌓여요.'], ['참가비가 없어요', '내는 돈도, 벌금도 없어요.'], ['순위를 매기지 않아요', '다른 사람과 비교하지 않고 내 출석만 봐요.']], R = card('상금 약속', `<ul class="rul">${rules.map(x => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ul>`);
    const head = `${bar('sky')}<header class="hd sky"><h1 class="slg" style="--w:5.95">출석한 만큼<br>상금이 쌓여요</h1></header>${V.bank(1)}`;
    if (!PAY) return `${head}${card('상금을 준비하고 있어요', '<p class="sub">금액과 받는 방법이 정해지면 여기서 제일 먼저 알려 줄게요.</p>')}${R}`;
    return `${head}${here(today()) ? '' : `<section class="card"><h2>오늘 출석하면 ${won(r)}이 더 쌓여요</h2><button class="btn f" data-in style="margin-top:14px">오늘 출석하기</button></section>`}
    ${card('이렇게 쌓여요', `<div style="margin-top:4px">${G.money(n, goal, won(n * r), `${goal}일 중 ${n}일 출석, ${won(n * r)}`)}</div>`)}
    ${card('다음 목표', `<ul class="led">${[7, 14, 28, 50, 100].map(d => `<li><b>출석 ${d}일</b><b>${won(d * r)}</b><span>${n >= d ? '채웠어요!' : `${d - n}일 남았어요`}</span></li>`).join('')}</ul>`)}${R}
    ${DEMO ? `<section class="card calc" id="calc"><h2>상금 예산 계산기</h2><p class="tip" style="margin:4px 0 12px">운영자만 보는 미리보기예요. 실제 앱에는 나오지 않아요. 하루 금액을 바꾸면 위의 통장도 같이 바뀌어요.</p>${[['d', '하루 금액', won(z.d), 500], ['p', '참가 인원', z.p.toLocaleString('ko-KR') + '명', 10]].map(x => `<div class="stp"><span>${x[1]}</span><div><button class="ib" data-pz="${x[0]}" data-by="-${x[3]}" aria-label="${x[1]} 줄이기">−</button><output id="pz-${x[0]}">${x[2]}</output><button class="ib" data-pz="${x[0]}" data-by="${x[3]}" aria-label="${x[1]} 늘리기">＋</button></div></div>`).join('')}<label class="stp" for="pza"><span>한 사람이 평균</span><output id="pz-a">${z.a}일 출석</output></label><input type="range" id="pza" min="1" max="28" value="${z.a}"><div class="sum"><p>예상 상금 <b id="sm1">${won(z.d * z.p * z.a)}</b></p><p>모두 28일을 채우면 <b id="sm2">${won(z.d * z.p * 28)}</b></p></div></section><div style="height:24px"></div>` : ''}`;
  },

  list() {
    const I = info(), next = CH.findIndex((_, i) => !S.fin.some(f => f.h === i) && S.cur?.h !== i), at = S.cur ? S.cur.h : next, isFin = h => S.fin.some(f => f.h === h);
    /* 문 네 개: 완주한 문은 활짝, 하는 중인 문은 한 날만큼, 아직인 문은 닫혀 있다 */
    const doors = CH.map((C, h) => { const on = S.cur?.h === h, fin = isFin(h) && !on, t = on ? .2 + .58 * Math.min(1, I.run / 7) : fin ? .8 : .04, say = on ? `${I.run} / 7일` : fin ? '완주' : '7일'; return `<button data-ch="${h}" class="${on ? 'on' : fin ? 'fin' : ''}" aria-label="${C.n}, ${on ? `참가 중, 7일 중 ${I.run}일` : fin ? '완주' : '아직'}"><i>${h === at ? on ? '지금' : '여기부터' : ''}</i><svg data-t="${t.toFixed(2)}" viewBox="0 0 100 210" aria-hidden="true">${leaf(t, 'q' + h)}</svg><b>${NAMES[h]}</b><span>${say}</span></button>` }).join('');
    return `${bar()}<header class="hd blu go4" style="--at:${at < 0 ? 3 : at}"><h1 class="slg" style="--w:4.62"><span>어디까지</span> <span>가 볼까요<em>?</em></span></h1><p>문 하나에 7일, 하루 세 번이면 돼요. 참가비는 없고, 모두 같은 루틴을 해요.</p><div class="d4" role="group" aria-label="챌린지 문 네 개">${doors}</div></header>
    <div class="fl4">${S.cur ? `<button class="btn f" data-scr="ch" data-in-tab="home">${NAMES[at]} 챌린지, 오늘 ${I.got ? '인증 보러' : '인증하러'} 가기</button>` : next < 0 ? '<p><b>네 문을 다 열었어요!</b><br>한 번 더 하고 싶은 문을 골라 봐요.</p>' : `<button class="btn f" data-join="${next}">${next ? `${NAMES[next]} 챌린지 시작하기` : '방 안부터 시작하기'}</button>`}</div>
    ${CH.map((C, h) => { const on = S.cur?.h === h, fin = isFin(h), rc = h === next && !S.cur; return `<article class="card c k${h}" id="c${h}"><img class="cov" src="${fp(`ph/c${h}.webp`)}" alt="" loading="lazy"><div class="ttl"><div><h2>${C.n}</h2><p>${C.s}</p></div>${on ? '<span class="tg on">참가 중</span>' : fin ? '<span class="tg wh">완주</span>' : rc ? '<span class="tg on">추천</span>' : ''}</div><div class="in1"><ul class="ex">${C.r.map((r, i) => `<li><img src="${fp(`ph/${h}-${i}.webp`)}" alt="" loading="lazy"><span>${r.w}</span>${r.t}</li>`).join('')}</ul>${on ? week(I.run) + '<button class="btn f" data-scr="ch" data-in-tab="home">오늘 인증하러 가기</button>' : `<button class="btn ${rc || (!S.cur && next < 0) ? '' : 'o'} f" data-join="${h}">${fin ? '한 번 더 참가하기' : '참가하기'}</button>`}</div></article>` }).join('')}`;
  },

  talk: () => Tk.view(),

  /* 나: 숫자, 배지, 마음 날씨, 도표, 사진 */
  me() {
    const m = me(), all = doneKeys(), T = num(today()), wk = Array.from({ length: 7 }, (_, i) => key(T - 6 + i)), L = all.slice().reverse();
    return `${bar()}<header class="hd blu"><div class="pf">${ava(m.a)}<div><h1>${esc(m.n)}</h1><button class="lk2" data-nick style="margin:-4px 0 -8px">별명 바꾸기</button></div></div><div class="n4"><p><b>${hereAll().length}</b>출석</p><p><b>${streak()}</b>연속</p><p><b>${Object.keys(P.url).length}</b>사진</p><p><b>${tally().fin}</b>완주</p></div></header>
    ${card('배지', `<div class="bdg">${BADGE.map(b => { const g = S.bd[b[0]]; return `<button class="${g ? '' : 'off'}" style="${tilt(b[1].length * 5 + b[0].length)}" data-bg="${b[0]}" aria-label="${b[1]}, ${g ? '받음' : '아직'}"><span class="${IC[b[3]] ? '' : 'nm'}">${IC[b[3]] ? ic(b[3]) : b[3]}</span>${b[1]}</button>` }).join('')}</div>`, `<span class="tg">${Object.keys(S.bd).length} / ${BADGE.length}</span>`, 'bg')}
    ${card('마음 날씨', `${G.moods(wk.map(k => [WD[wday(num(k))], S.days[k]?.m ?? null]), MOODS.map(x => x[2]), '지난 7일 마음 날씨: ' + wk.map(k => `${WD[wday(num(k))]} ${S.days[k] && S.days[k].m !== null ? MOODS[S.days[k].m][0] : '없음'}`).join(', '))}<button class="btn o f" data-to="mind" style="margin-top:12px">${S.days[today()] && S.days[today()].m !== null ? '오늘 마음 다시 보기' : '오늘 마음 남기기'}</button>`, '<span class="sub tip">지난 7일</span>')}
    ${all.length ? V.charts() + card('날마다 찍은 사진', `${S.ex ? '<p class="tip" style="margin-bottom:8px">미리보기용 예시 사진이에요.</p>' : ''}${L.slice(0, days).map(k => { const d = S.days[k], C = CH[d.h], n = runKeys(d.r).indexOf(k) + 1; return `<section class="dy" id="d${k}"><div class="hd2"><div><h3>${md(k)}</h3><p class="sub tip">${C.n} ${n}일째</p></div><button class="lk2" data-card="${k}" aria-label="${md(k)} 인증 올리기">올리기</button></div><div class="c3">${C.r.map((r, i) => { const u = P.url[`${k}-${i}`]; return u ? `<button data-see="${k}-${i}" aria-label="${r.t} 사진 크게 보기"><img src="${u}" alt="${r.t}"></button>` : d.c[i] ? `<div><span>${CK}${r.t}</span></div>` : '<div aria-hidden="true"></div>' }).join('')}</div>${d.wish ? `<p class="say">해 보고 싶은 것: ${esc(d.wish)}</p>` : ''}${d.memo ? `<p class="say">${esc(d.memo)}</p>` : ''}</section>` }).join('')}${L.length > days ? `<button class="btn o pl f" data-days>더 보기 (${L.length - days}일)</button>` : ''}`) : card('기록', '<p class="sub" style="margin-bottom:14px">루틴을 인증하면 사진과 도표가 여기에 하루씩 쌓여요.</p><button class="btn f" data-scr="ch" data-in-tab="home">첫 인증하러 가기</button>')}
    <section class="card mn">${all.length ? `<button data-share1>${ic('copy')}기록을 글로 복사하기</button>` : ''}<button data-to="mind">${ic('cloud')}마음 남기기</button><button data-to="why">${ic('door')}왜 하는지 보기</button><button data-set>${ic('gear')}설정</button></section><p class="ex1" id="shmsg" role="status" style="margin-top:12px"></p>`;
  },
  /* 기록 도표 세 가지 */
  charts() {
    const T = num(today()), mon0 = T - wday(T), wk = ['3주 전', '2주 전', '지난주', '이번 주'].map((n, i) => [n, [0, 1, 2, 3, 4, 5, 6].filter(d => here(key(mon0 - (3 - i) * 7 + d))).length]), slot = [0, 1, 2].map(i => doneKeys().filter(k => S.days[k].c[i]).length), top = Math.max(...slot, 1), g = '<div style="height:12px"></div>';
    return card('챌린지 28칸', g + G.heat(CH.map((C, h) => { const b = best(h); return { n: NAMES[h], c: [0, 1, 2, 3, 4, 5, 6].map(i => b[i] ? S.days[b[i]].c.filter(Boolean).length : null) } })) + '<p class="tip" id="hm" role="status" style="margin-top:10px">칸을 누르면 그날이 보여요.</p>', '<span class="sub tip">하루 인증 수</span>') + card('주마다 출석한 날', g + G.weeks(wk), '<span class="sub tip">7일 중</span>') + card('언제 많이 했나요', g + G.bars(['일어나서', '낮에', '자기 전'].map((n, i) => [n, slot[i]]), { max: top, unit: '번' }), '<span class="sub tip">인증한 횟수</span>');
  },

  mind() {
    const d = rec(), hot = d.m !== null && d.m > 2;
    return `${backBar('마음 날씨', 'me')}<header class="hd blu"><h1 class="slg" style="--w:7.5">오늘 마음 날씨는<br>어때요?</h1><div class="md">${MOODS.map((m, i) => `<button data-m="${i}" aria-pressed="${d.m === i}"><svg viewBox="0 0 28 28" aria-hidden="true">${m[2]}</svg>${m[0]}</button>`).join('')}</div></header>
    ${d.m === null ? '' : `<section class="card"><h2 role="status" style="font-size:20px;line-height:1.5">${MOODS[d.m][1]}</h2></section>`}${hot ? V.help(true) : ''}
    <section class="card"><label for="memo"><b>한 줄 적어 두기</b><textarea id="memo" rows="3" maxlength="300" style="margin-top:10px">${esc(d.memo)}</textarea></label><p class="tip" style="margin-top:10px">이 글은 이 휴대폰에만 남고, 아무에게도 전해지지 않아요. 답이 필요한 이야기는 아래 상담 선생님에게 해 주세요.</p></section>${hot ? '' : V.help(false)}`;
  },
  help: hot => `<section class="card help ${hot ? 'hot' : ''}"><h2>이야기하고 싶을 때</h2><p>청소년상담 1388은 24시간 열려 있고 무료예요. 9~24세면 누구나 이용할 수 있어요.</p><ul>
    <li><b>글로 하기</b><span>문자 <a href="sms:1388">1388</a>로 보내거나 카카오톡에서 '청소년상담1388'을 검색해요.</span></li>
    <li><b>전화로 하기</b><span>휴대폰은 지역번호를 먼저 눌러요. 서울이면 <span style="white-space:nowrap">02-1388</span>이에요.</span></li>
    <li><b>지금 많이 위험하다고 느끼면</b><span>자살예방상담 <a href="tel:109">109</a> 또는 <a href="tel:119">119</a>로 바로 전화해요.</span></li></ul></section>`,

  /* 왜 하는지 자세히: PC에서는 넓은 소개 화면이 된다 */
  why() {
    const I = info(), on = here(I.t), L = on ? ['data-to="home"', '홈으로 가기'] : ['data-in', '오늘 출석하기'], R = S.cur ? ['data-scr="ch"', '오늘 인증하기'] : ['data-to="list"', '챌린지 참여하기'];
    const T = num(I.t), wd = wday(T);
    return `<div class="why"><div class="top bk blu"><button class="ib ph" data-to="home" aria-label="홈으로">${ic('back')}</button><b class="ph">왜 하는지</b><button class="lg pc" data-to="home" aria-label="핸디루틴 홈">${LOGO}</button><div class="an"><button data-s="1">왜 하는지</button><button data-s="4">하는 방법</button><button data-s="6">챌린지</button><button data-s="7">궁금한 것</button></div><button class="btn pc" ${R[0]}>${S.cur ? '인증하기' : '참여하기'}</button></div>
    <header class="hero blu glow" style="--o:.36"><div class="in"><p class="k">학교 밖 청소년 습관 챌린지</p>${slogan('h1')}<p class="t wl" lang="en">Why routine?</p><p class="a">한 번에 나오면 지치거든요. 그래서 하루 한 뼘씩만 열어요.</p><div class="act"><button class="btn p" ${L[0]}>${L[1]}</button><button class="btn w" ${R[0]}>${R[1]}</button></div>${door('hd1', .36, 'H')}</div></header>
    <ul class="fact"><li><b>35.1<small>%</small></b>은둔을 겪은 학교 밖 청소년</li><li><b>71.7<small>%</small></b>벗어나고 싶다는 은둔 청소년</li><li><b>39.7<small>%</small></b>나왔다가 다시 은둔한 비율</li><li><b>30.7<small>%</small></b>다시 은둔한 이유 1위, 지쳐서</li></ul>
    ${sec(1, '세 명 중 한 명은<br>집에만 머문 적이 있어요', '혼자만의 일이 아니에요. 학교 밖 청소년에게 물었더니 35.1%가 은둔을 겪었다고 답했어요.', `<div class="figs">${fig('학교 밖 청소년이 100명이라면', '2025년', G.people(35, '학교 밖 청소년 100명 중 35명이 은둔을 겪었다') + '<p class="lg0"><i style="background:var(--blue)"></i>은둔을 겪은 35명<i style="background:var(--trk)"></i>겪지 않은 65명</p>')}<div><p class="big1 pcx" aria-hidden="true">35.1<small>%</small></p>${fig('그래도 조금씩 줄고 있어요', '은둔 경험', G.bars([['2023년', 42.6, 1], ['2025년', 35.1]]))}</div></div>`)}
    ${sec(2, '나가고 싶은 마음은<br>이미 있어요', '고립·은둔 청소년 열 명 중 일곱 명이 지금 상태에서 벗어나고 싶다고 답했어요.', `<div class="figs"><p class="big1">71.7<small>%</small></p>${G.doors(7, '문 열 개 중 일곱 개가 열려 빛이 나온다', innerWidth < 900 ? 5 : 10)}</div>`, 'wall')}
    ${sec(3, '그런데 한 번에 나오면<br>지쳐요', '열 명 중 네 명은 나왔다가 다시 은둔했어요. 가장 많은 이유가 힘들고 지쳐서였어요.', `<div class="figs">${fig('다시 은둔한 적이 있어요', '고립·은둔 청소년', G.arch(39.7, '39.7%', '열 명 중 네 명', '고립·은둔 청소년의 39.7%가 다시 은둔한 적이 있다'))}${fig('다시 은둔한 이유 1위', '', G.bars([['힘들고 지쳐서', 30.7]]))}${fig('처음 방에 머물게 된 이유', '여러 개 선택', G.bars([['친구 등 대인관계', 65.5], ['공부와 학업', 48.1], ['진로와 직업', 36.8]]))}</div><p class="src">은둔 경험은 2023년과 2025년 학교 밖 청소년 실태조사(성평등가족부), 나머지는 2024 고립·은둔 청소년 실태조사(여성가족부, 한국청소년정책연구원)에서 가져왔어요.</p>`)}
    ${sec(4, '그래서 핸디루틴은<br>하루 한 뼘만 해요', '', `<ul class="spec"><li class="on"><b>작게</b><p>물 한 컵, 커튼 한 뼘이면 돼요. 힘든 날에는 더 쉽게 바꿔요.</p></li><li><b>똑같이</b><p>계획을 세우지 않아도 돼요. 참가한 사람은 모두 같은 루틴을 해요.</p></li><li><b>그대로</b><p>며칠 빠져도 0으로 돌아가지 않아요. 하던 데서 이어서 해요.</p></li></ul>`, 'g1')}
    ${sec(5, '매일 하는 건<br>세 가지예요', '', `<ol class="tri"><li><h3>출석 도장 찍기</h3><p>앱을 열고 한 번 눌러요. 이것만 해도 되는 날이 있어요.</p><div class="bx"><div class="d7 wd" aria-hidden="true">${WD.map(d => `<b>${d}</b>`).join('')}</div><div class="d7" role="img" aria-label="이번 주 출석">${WD.map((_, i) => { const n = T - wd + i, a = here(key(n)); return `<i class="${a ? 'y' : ''} ${n === T ? 't' : ''}" style="${tilt(n)}">${a ? MARK : +key(n).slice(8)}</i>` }).join('')}</div></div></li><li><h3>사진으로 인증하기</h3><p>루틴을 하고 사진을 찍어요. 하루 세 번, 하나만 해도 하루로 쳐요.</p><div class="bx i3" aria-hidden="true">${[0, 1, 2].map(i => `<img src="${fp(`ph/0-${i}.webp`)}" alt="" loading="lazy">`).join('')}</div></li><li><h3>7일 완주하기</h3><p>7일을 채우면 완주증을 받고, 다음 챌린지로 넘어가요.</p><div class="bx">${week(7)}</div></li></ol>`)}
    ${sec(6, '28일이면<br>방에서 동네까지', '점 하나가 하루예요. 7일을 채우면 다음 챌린지로 넘어가요.', `<div class="ds" style="margin-top:36px">${G.route(NAMES)}</div><div class="rd">${CH.map((C, h) => `<button data-to="list" data-h="${h}"><img src="${fp(`ph/c${h}.webp`)}" alt="" loading="lazy"><span>${h * 7 + 1}일부터 ${h * 7 + 7}일까지<strong>${C.n}</strong>${C.r.map(r => r.t).join(', ')}</span></button>`).join('')}</div>`, 'g1')}
    ${sec(7, '궁금할 수 있는 것', '', `<div class="qa">${[['돈이 드나요?', '아니요. 참가비도 없고 벌금도 없어요.'], ['사진은 누가 보나요?', '아무도 못 봐요. 사진과 기록은 이 휴대폰에만 남고, 올릴지는 내가 정해요.'], ['가입해야 하나요?', '아니요. 이름도 전화번호도 묻지 않아요.'], ['하다가 그만둬도 되나요?', '언제든 돼요. 다시 오면 하던 데서 이어서 해요.'], ['상금은 어떻게 쌓이나요?', '출석한 날만큼 쌓여요. 빠진 날이 있어도 깎이지 않아요. 금액과 받는 방법은 정해지면 상금 화면에서 알려 줄게요.'], ...(Tk.OPEN ? [['이야기 공간은 안전한가요?', '별명으로만 이야기해요. 연락처와 링크는 올라가지 않고, 불편한 글은 바로 숨기고 신고할 수 있어요.']] : [])].map(q => `<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</div>`)}
    <section class="last blu"><div class="in"><p class="t">오늘은 한 뼘만<br>열어 볼까요?</p><button class="btn p" ${R[0]}>${R[1]}</button>${door('ld1', .5, 'L')}</div></section>
    <footer class="ft"><div class="in"><img src="${fp('img/logo-w.webp')}" alt="핸디루틴 handy routine"><p>브로큰컴퍼니가 만드는 학교 밖 청소년 습관 챌린지예요.</p><p>이야기할 사람이 필요하면 <a href="tel:1388">청소년상담 1388</a>이 24시간 열려 있어요.</p></div></footer></div>`;
  }
};

/* ── 그리기 ─────────────────────────────────────────────── */
const NAV = [
  ['home', '홈', '<path d="M6.500 2.500h11A1.500 1.500 0 0 1 19 4v17.500H5V4a1.500 1.500 0 0 1 1.500-1.500z"/><circle class="d" cx="15.200" cy="12.600" r="1.600"/>'], ['list', '챌린지', '<path d="M5.200 2.300c.8 0 1.400.600 1.400 1.400v.300c4.500-1.700 7.300 1.700 12.600.300.700-.200 1.300.300 1.300 1v8.600c0 .500-.300.900-.800 1-5.500 1.600-8.600-1.800-13.100-.100v5.700a1.400 1.400 0 0 1-2.800 0V3.700c0-.800.600-1.400 1.400-1.400z"/>'],
  ['talk', '이야기', '<path d="M5.500 3.500h13a3 3 0 0 1 3 3V14a3 3 0 0 1-3 3h-6.300l-4.400 3.700c-.600.500-1.400.100-1.400-.600V17H5.500a3 3 0 0 1-3-3V6.500a3 3 0 0 1 3-3z"/><path class="h" d="M7.500 8.700h9M7.500 12h5.500"/>'], ['prize', '상금', '<circle cx="12" cy="12" r="9.700"/><path class="h" d="M7.800 9l2 6L12 9l2.200 6 2-6M6.800 12h10.400"/>'],
  ['me', '나', '<circle cx="12" cy="7.500" r="4.700"/><path d="M12 13.500c5 0 8.300 2.700 9 6.800.100.700-.400 1.200-1 1.200H4c-.600 0-1.100-.500-1-1.200.700-4.100 4-6.800 9-6.800z"/>']];
document.querySelector('nav').innerHTML = NAV.map(n => `<button data-to="${n[0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${n[2]}</svg>${n[1]}</button>`).join('');
const draw = same => {
  const y = main.scrollTop, x = $('dk')?.scrollLeft || 0, W1 = tab === 'why', a = was, f = fresh, now = { why: 'home', mind: 'me' }[tab] || tab; main.classList.toggle('en', !same); main.innerHTML = V[tab](); main.scrollTop = same ? y : 0; if (same && x && $('dk')) $('dk').scrollLeft = x; was = fresh = -1; stamp = false; watch(same);
  if (a >= 0) { swing(main.querySelector('.dr'), wide(a), wide(hereAll().length), 1000, 'T'); burst(main.querySelector('#at .t.y') && inView(main.querySelector('#at .t.y')) ? main.querySelector('#at .t.y') : main.querySelector('.dr, .bank .coin .t')) } else if (f >= 0) burst(main.querySelector('.sv .pop'));
  else if (!same && tab === 'home') swing(main.querySelector('.dr'), 0, wide(hereAll().length), 1100, 'T'); if (W1 && !same) swing(main.querySelector('.hd1'), 0, .36, 1500, 'H'); if (!same && tab === 'list') main.querySelectorAll('.d4 svg').forEach((e, h) => swing(e, 0, +e.dataset.t, 800 + h * 260, 'q' + h));
  document.querySelectorAll('nav button').forEach(b => b.dataset.to === now ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')); $('all').classList.toggle('land', W1);
};
const inView = e => { const r = e.getBoundingClientRect(), m = main.getBoundingClientRect(); return r.top >= m.top && r.bottom <= m.bottom };
/* 도표는 화면에 들어올 때 한 번 그려지고, 흐르는 글과 문은 보일 때만 움직인다 */
let ios = []; const watch = same => {
  ios.forEach(o => o.disconnect()); ios = []; if (!self.IntersectionObserver) return;
  const see = (q, o, f) => { const l = main.querySelectorAll(q); if (!l.length) return; const io = new IntersectionObserver(es => es.forEach(e => f(e, io)), { root: main, ...o }); l.forEach(x => io.observe(x)); ios.push(io) };
  see('.mq div', {}, e => e.target.classList.toggle('idle', !e.isIntersecting)); see('.spec li', { rootMargin: '-46% 0px -46% 0px' }, e => { if (e.isIntersecting) e.target.parentNode.querySelectorAll('li').forEach(x => x.classList.toggle('on', x === e.target)) });
  if (same || still()) return; main.querySelectorAll('[data-v]').forEach(d => d.classList.add('wait')); see('[data-v]', { threshold: .35 }, (e, io) => { if (e.isIntersecting) { e.target.classList.remove('wait'); io.unobserve(e.target) } });
  const L = main.querySelector('.ld1'); if (L) L.innerHTML = leaf(0, 'L'); see('.ld1', { threshold: .6 }, (e, io) => { if (e.isIntersecting) { io.unobserve(e.target); swing(e.target, 0, .5, 1600, 'L') } });
};
const go = t => { tab = t; draw(); main.focus({ preventScroll: true }) };
const roll = q => { const x = main.querySelector(q); if (x) main.scrollTo({ top: x.offsetTop - 66, behavior: still() ? 'auto' : 'smooth' }) };
const wipe = () => { allP(); store.del(KEY) };
const check = (i, on) => { const d = rec(), b = info(), g = did(d), h = here(b.t); d.c[i] = on; S.on = true; const c = d.c.filter(Boolean).length; if (!g && c) { fresh = b.run; if (!h) { was = b.total; stamp = true } } save(); draw(true); if (on) { toast(pick(CHEER[c === 3 ? 'three' : c === 2 ? 'two' : 'one'])); badge(); buzz() } };

/* ── 사진 ─────────────────────────────────────────────── */
const small = async f => { const im = await createImageBitmap(f, { imageOrientation: 'from-image' }), r = Math.min(1, 1080 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * r); c.height = Math.round(im.height * r); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(), 'image/jpeg', .82)) };
const take = async (f, k, say) => { let b; try { b = await small(f) } catch { say('이 사진은 열 수 없어요. 다른 사진으로 해 볼래요?'); return false } const ok = await putP(k, b), i = +k.slice(-1); if (k.startsWith(today()) && !rec().c[i]) check(i, true); else { draw(true); badge() } if (!ok) say('저장 공간이 부족해서 앱을 닫으면 사라질 수 있어요.'); return true };
const see = k => { const i = +k.slice(-1), day = k.slice(0, 10), d = S.days[day]; sheet(`<h2 tabindex="-1">${CH[d.h].r[i].t}</h2><img class="im" src="${P.url[k]}" alt="${md(day)} 인증 사진"><div class="row">${day === today() ? `<label class="btn o pl">다시 찍기<input class="fi" type="file" accept="image/*" capture="environment" data-re="${k}"></label><label class="btn o pl">앨범에서 바꾸기<input class="fi" type="file" accept="image/*" data-re="${k}"></label>` : ''}<button class="btn o pl" data-del="${k}">사진 지우기</button></div><p class="msg" role="status"></p>`, '사진') };

/* 올리는 사진: 인증 카드(1080×1440)와 완주증(1080×1350) */
const img = src => new Promise((ok, no) => { const m = new Image(); m.onload = () => ok(m); m.onerror = no; m.src = src });
const FT = '"ONE Mobile Title","ONE Mobile","Apple SD Gothic Neo",sans-serif', FB = '"ONE Mobile","Apple SD Gothic Neo","Noto Sans KR",sans-serif', fonts = t => Promise.race([Promise.all(['400 40px "ONE Mobile Title"', '400 40px "ONE Mobile"', '700 40px "ONE Mobile"'].map(f => document.fonts.load(f, t))).catch(() => { }), new Promise(r => setTimeout(r, 2500))]);
const cover = (x, m, X, Y, w, h) => { const r = Math.max(w / m.width, h / m.height); x.drawImage(m, X + (w - m.width * r) / 2, Y + (h - m.height * r) / 2, m.width * r, m.height * r) };
const jpg = c => new Promise(r => c.toBlob(r, 'image/jpeg', .92));
/* 앱의 파란 문을 그대로 사진에 그린다. h: 문 높이, (X, Y): 문틀 안쪽 왼쪽 위 */
const drawDoor = async (x, t, X, Y, h, o) => { const k = h / 210, m = await img('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-300 -30 480 520" width="${Math.round(480 * k)}" height="${Math.round(520 * k)}">${G.door(t, { id: 'c', ...o })}</svg>`)); x.drawImage(m, X - 300 * k, Y - 30 * k, 480 * k, 520 * k) };
const wash = (x, W, H, C) => { const g = x.createLinearGradient(0, 0, 0, H); C.forEach((c, i) => g.addColorStop([0, .55, 1][i], c)); x.fillStyle = g; x.fillRect(0, 0, W, H) };
const pen = x => (s, X, Y, w, z, sp = -.03, col = '#101014', al = 'left') => { x.font = w > 700 ? `400 ${z}px ${FT}` : `${w > 500 ? 700 : 400} ${z}px ${FB}`; x.letterSpacing = `${sp * z}px`; x.fillStyle = col; x.textAlign = al; x.fillText(s, X, Y); return x.measureText(s).width };
const mark = (x, X, Y, z, on, n, bg = '#2f3bff') => { /* bg: 도장 바탕. 파랑이 아니면 글자가 파랗다 */ const k = z / 24; if (!on) { x.strokeStyle = '#ffffff80'; x.lineWidth = 3; x.beginPath(); x.roundRect(X + 2, Y + 2, z - 4, z - 4, z * .27); x.stroke(); return pen(x)(String(n), X + z / 2, Y + z * .63, 700, z * .34, 0, '#ffffff', 'center') } x.save(); x.translate(X + z / 2, Y + z / 2); x.rotate(((X * 7 + 3) % 9 - 4) * .017); x.translate(-z / 2, -z / 2); x.scale(k, k); x.fillStyle = bg; const fg = bg === '#2f3bff'; x.beginPath(); x.roundRect(0, 0, 24, 24, 6.500); x.fill(); x.strokeStyle = fg ? '#fff' : '#2f3bff'; x.lineWidth = 3.400; x.lineCap = x.lineJoin = 'round'; x.stroke(new Path2D('M6.900 5.100v13.800M6.900 13.200c0-2.800 2.200-4.300 5.100-4.300s5.100 1.700 5.100 4.200v1.100')); x.fillStyle = fg ? '#d4ff14' : '#2f3bff'; x.beginPath(); x.arc(17.100, 19.100, 2.100, 0, 7); x.fill(); x.restore() };
const shot = async day => {
  const d = S.days[day], C = CH[d.h], n = runKeys(d.r).indexOf(day) + 1, on = [0, 1, 2].filter(i => d.c[i] || P.blob[`${day}-${i}`]), logo = await img(fp('img/logo-w.webp')); await fonts(C.n + C.r.map(r => r.t).join('') + '일째인증월일학교밖청소년습관챌린지0123456789');
  const c = document.createElement('canvas'), x = c.getContext('2d'), W = c.width = 1080, H = c.height = 1440, w = pen(x), M = 60; wash(x, W, H, ['#1a1fc9', '#2f3bff', '#4a5dff']); const ph = on.filter(i => P.blob[`${day}-${i}`]), no = on.filter(i => !ph.includes(i)), op = wide(hereAll().filter(k => k <= day).length); if (ph.length) await drawDoor(x, op, 856, 66, 284, { ...LIT, S: 135 });
  w(`${n}일째`, M - 6, 206, 800, 170, -.03, '#fff'); w(C.n, M, 304, 800, 50, -.02, '#fff'); w(md(day), M, 356, 400, 34, -.01, '#e0e3ff'); const z = (W - 2 * M - 6 * 14) / 7; for (let i = 0; i < 7; i++) mark(x, M + i * (z + 14), 412, z, i < n, i + 1, i === n - 1 ? '#d4ff14' : '#ffffff');
  let y = 412 + z + 26; const gap = 14, bar = 112, h = (1326 - y - no.length * (bar + gap) - gap * (ph.length - 1)) / (ph.length || 1);
  for (const i of ph) { x.save(); x.beginPath(); x.roundRect(M, y, W - 2 * M, h, 14); x.clip(); cover(x, await createImageBitmap(P.blob[`${day}-${i}`]), M, y, W - 2 * M, h); const g = x.createLinearGradient(0, y + h - 130, 0, y + h); g.addColorStop(0, '#0000'); g.addColorStop(1, '#000b'); x.fillStyle = g; x.fillRect(M, y + h - 130, W - 2 * M, 130); x.restore(); w(C.r[i].t, M + 30, y + h - 32, 700, 36, -.03, '#fff'); y += h + gap }
  if (!ph.length) await drawDoor(x, op, 690, 712, 520, LIT); /* 사진 없이 체크만 한 날은 문을 크게 */
  for (const i of no) { x.fillStyle = '#1a24c4'; x.beginPath(); x.roundRect(M, y, ph.length ? W - 2 * M : 560, bar, 14); x.fill(); mark(x, M + 24, y + 24, 64, true, 0, '#ffffff'); w(C.r[i].t, M + 112, y + 69, 700, ph.length ? 36 : 32, -.03, '#fff'); y += bar + gap }
  x.drawImage(logo, M, 1352, 216, 216 * logo.height / logo.width); w('학교 밖 청소년 습관 챌린지', W - M, 1394, 600, 30, -.02, '#ffffff', 'right'); return jpg(c);
};
const cert = async r => {
  const ks = runKeys(r).slice(0, 7), h = S.days[ks[0]].h, C = CH[h], cnt = ks.reduce((a, k) => a + S.days[k].c.filter(Boolean).length, 0), logo = await img(fp('img/logo.webp')); await fonts(C.n + '완주증이름챌린지기간월일부터까지동안번인증학교밖청소년습관Done.~0123456789' + S.name);
  const c = document.createElement('canvas'), x = c.getContext('2d'), W = c.width = 1080, H = c.height = 1350, w = pen(x), M = 70; wash(x, W, H, ['#c4cdff', '#dfe3ff', '#f1f3ff']); await drawDoor(x, .3 + .18 * h, 700, 640, 520); x.drawImage(logo, M, 66, 300, 300 * logo.height / logo.width);
  w('완주증', M - 6, 344, 800, 190, -.03, '#2f3bff'); const rows = [['챌린지', C.n], ['기간', `${md(ks[0])} ~ ${md(ks[ks.length - 1])}`], ['인증', `${cnt}번`]]; if (S.name) rows.unshift(['이름', S.name]); let y = 430; x.fillStyle = '#101014'; x.fillRect(M, y, W - 2 * M, 4);
  if (S.name) { const a = rows.shift(); w(a[0], M, y + 62, 600, 32); w(a[1], M + 190, y + 65, 800, 44, -.02); y += 92; x.fillRect(M, y, W - 2 * M, 2) } for (const [a, b] of rows.slice(0, 1)) { w(a, M, y + 62, 600, 32); w(b, M + 190, y + 65, 800, 44, -.02); y += 92 }
  let y2 = y; x.fillStyle = '#101014'; x.fillRect(M, y2, 470, 2); for (const [a, b] of rows.slice(1)) { w(a, M, y2 + 50, 600, 28); w(b, M, y2 + 100, 800, 40, -.02); y2 += 134; x.fillRect(M, y2, 470, 2) }
  const z = 58; for (let i = 0; i < 7; i++) mark(x, M + i * (z + 9), H - 200, z, true); w('학교 밖 청소년 습관 챌린지', M, H - 78, 600, 30, -.02); return jpg(c);
};
let made = null;
const openCard = async (title, make, name) => {
  sheet(`<h2 tabindex="-1">${title}</h2><p class="msg" role="status">만들고 있어요.</p>`, title); const b = await make().catch(() => null); if (!sh.open) return; if (!b) { sh.querySelector('.msg').textContent = '지금은 만들 수 없어요. 앱을 새로 열고 다시 해 주세요.'; return }
  if (made) URL.revokeObjectURL(made.u); made = { u: URL.createObjectURL(b), f: new File([b], name, { type: 'image/jpeg' }) }; const can = !DEMO && !!navigator.canShare?.({ files: [made.f] });
  sheet(`<h2 tabindex="-1">${title}</h2><img class="im" src="${made.u}" alt="${title}"><p class="tip" style="margin-top:12px">올리기 전에 얼굴, 집 주소, 이름이 보이는지 한 번만 봐 주세요.</p><div class="row">${can ? '<button class="btn n pl" data-share>올리기</button>' : ''}${DEMO ? '' : `<a class="btn o pl" href="${made.u}" download="${name}">사진으로 저장</a>`}</div>${DEMO ? '<p class="msg">미리보기에서는 사진을 길게 눌러 저장해요. 실제 앱에는 올리기 버튼이 나와요.</p>' : ''}<p class="msg" role="status" id="cmsg"></p>`, title);
};

/* ── 아래 창: 타이머, 오늘은 이것만, 별명, 설정, 상담 ──────────────── */
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; let tmr = 0;
const timer = m => sheet(`<h2 tabindex="-1">타이머</h2><div class="chips" role="radiogroup" aria-label="시간">${[1, 3, 10].map(x => `<button role="radio" aria-checked="${x === m}" data-timer="${x}">${x}분</button>`).join('')}</div><div class="tm blu tw" style="margin-top:12px"><p class="cl" id="tmc" role="timer">${mmss(m * 60)}</p><p id="tml">시작하면 문이 천천히 열려요.</p><svg id="tmd" viewBox="0 0 100 210" aria-hidden="true">${leaf(0, 'M')}</svg></div><button class="btn pl f" id="tgo" data-tgo="${m}">시작하기</button>`, '타이머', () => clearInterval(tmr));
const tick1 = (end, all) => { const l = Math.max(0, end - Date.now()), p = 1 - l / all; if (!$('tmc')) return clearInterval(tmr); $('tmc').textContent = mmss(Math.ceil(l / 1000)); $('tmd').innerHTML = leaf(p * .9, 'M'); if (l) { $('tml').textContent = TIMER[Math.min(TIMER.length - 1, Math.floor(p * TIMER.length))]; return } clearInterval(tmr); $('tml').textContent = '문이 활짝 열렸어요!'; $('tgo').textContent = '한 번 더 하기'; $('tgo').hidden = false; S.tm++; save(); buzz([40, 60, 40]); toast(pick(CHEER.tiny)); badge(); draw(true) };
let di = -1; const drawer = () => sheet(`<h2 tabindex="-1">오늘은 이것만</h2><p class="sub">아무것도 하기 싫은 날, 문을 열면 작은 일이 하나 나와요.</p><div class="tm blu"><svg id="dwd" viewBox="0 0 100 210" aria-hidden="true">${leaf(0, 'D')}</svg><b id="dwt" role="status">뭐가 나올까요?</b></div><div class="two" id="dwb"><button class="btn pl f" data-pull>문 열어 보기</button></div>`, '오늘은 이것만');
let nk = null; const nickS = () => { nk ||= me(); sheet(`<h2 tabindex="-1">별명 정하기</h2><p class="sub">이야기에서는 이 별명으로만 보여요. 진짜 이름은 쓰지 않는 게 좋아요.</p><div class="tm" style="background:var(--g);display:grid;justify-items:center;gap:10px"><span id="nka">${ava(nk.a).replace('class="av"', 'class="av" style="width:92px;height:92px;margin:4px 0"')}</span><input id="nki" maxlength="12" autocomplete="off" aria-label="별명" value="${esc(nk.n)}" style="text-align:center;font-weight:800;font-size:20px;background:var(--ui)"></div><div class="row"><button class="btn o pl" data-nkr="a">다른 그림</button><button class="btn o pl" data-nkr="n">다른 별명</button></div><p class="msg" id="nkm" role="status"></p><button class="btn pl f" data-nks>이걸로 할래요</button>`, '별명 정하기', () => { nk = null }) };
const help = m => sheet(`<h2 tabindex="-1">이야기해 줘서 고마워요</h2><p class="sub">${m}</p>${V.help(true)}<button class="btn o pl f" data-x style="margin-top:12px">닫기</button>`, '이야기하고 싶을 때');
/* 홈 화면에 두기. 카톡이나 인스타 안에서 열면 기록이 따로 저장되니 브라우저로 안내한다 */
const UA = navigator.userAgent, KK = /KAKAOTALK/i.test(UA), INAPP = KK || /Instagram|NAVER\(inapp|FBAN|FBAV|\bLine\//i.test(UA), IOS = /iPhone|iPad|iPod/.test(UA) || (/Mac/.test(UA) && navigator.maxTouchPoints > 1), APPED = matchMedia('(display-mode:standalone)').matches || navigator.standalone === true;
let dip = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); dip = e }); addEventListener('appinstalled', () => { dip = null; toast('홈 화면에 담았어요!') });
const instal = () => !LIVE || DEMO || APPED ? '' : `<h3>홈 화면에 두기</h3><p class="tip">${INAPP ? '먼저 사파리나 크롬으로 열어 주세요. 지금은 다른 앱 안에서 열려 있어요.' : dip ? '한 번 눌러 두면 앱처럼 열려요.' : IOS ? '공유 버튼을 누르고 "홈 화면에 추가"를 고르면 앱처럼 열리고 기록도 더 오래 남아요. 이미 쌓은 기록은 아래 코드로 옮겨 주세요.' : '브라우저 메뉴에서 "홈 화면에 추가"를 고르면 앱처럼 열려요.'}</p>${dip && !INAPP ? '<div class="row"><button class="btn pl" data-inst>홈 화면에 설치하기</button></div>' : ''}`;
const settings = () => { calm(); sheet(`<h2 tabindex="-1">설정</h2><label for="nm">완주증에 넣을 이름<input id="nm" maxlength="12" autocomplete="off" value="${esc(S.name)}" style="margin-top:6px;font-weight:400"></label>${instal()}<h3>기록은 어디에 있나요?</h3><p class="tip">사진과 기록은 이 휴대폰의 이 앱 안에만 있어요. 내가 직접 올리기 전에는 브로큰컴퍼니도, 센터도 볼 수 없어요. 앱 데이터를 지우거나 휴대폰을 바꾸면 사라지니 아래 코드를 가끔 저장해 두세요.</p><h3>기록 옮기기</h3><p class="tip">코드를 복사해 두면 다른 휴대폰에서도 이어서 할 수 있어요. 마음 기록도 함께 들어 있으니 다른 사람에게 보내지 마세요. 사진은 옮겨지지 않아요.</p><div class="row"><button class="btn o pl" data-cp id="cp">코드 복사</button></div><label for="code" style="display:block;margin-top:16px">가지고 있는 코드 넣기<textarea id="code" autocomplete="off" spellcheck="false" rows="3" style="margin-top:6px;font-weight:400"></textarea></label><div class="row"><button class="btn o pl" data-ld id="ld">이 코드로 이어서 하기</button></div><h3>모두 지우기</h3><p class="tip">기록과 사진을 이 휴대폰에서 지워요. 되돌릴 수 없어요.</p><div class="row"><button class="btn o pl" data-rm id="rm">모두 지우기</button></div><p id="msg" class="msg" role="status"></p>`, '설정', () => { if (tab !== 'why') draw(true) }) };
const enc = o => { const b = new TextEncoder().encode(JSON.stringify(o)); let s = ''; b.forEach(x => s += String.fromCharCode(x)); return btoa(s) }, dec = t => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/\s/g, '')), c => c.charCodeAt(0))));
let sure = 0; const calm = () => { sure = 0; if ($('rm')) { $('rm').textContent = '모두 지우기'; $('ld').textContent = '이 코드로 이어서 하기' } };
const report = () => { const ks = doneKeys(); return [`핸디루틴 기록${S.name ? ` (${S.name})` : ''}`, `${md(ks[0])} ~ ${md(ks[ks.length - 1])}, 출석 ${hereAll().length}일, 인증한 날 ${ks.length}일, 완주한 챌린지 ${S.fin.length}개`, '', ...ks.map(k => { const d = S.days[k]; return `${md(k)} ${CH[d.h].n}: ${CH[d.h].r.filter((_, i) => d.c[i]).map(r => r.t).join(', ')}` })].join('\n') };
const copy = async (t, el, ok) => { try { await navigator.clipboard.writeText(t); el.textContent = ok } catch { const a = document.createElement('textarea'); a.value = t; a.readOnly = true; a.rows = 5; a.setAttribute('aria-label', '복사할 내용'); el.replaceChildren('자동 복사가 안 돼요. 아래 글을 길게 눌러 복사해 주세요.', a); a.select() } };

/* ── 누르기: data-이름 하나에 일 하나 ─────────────────────────── */
const back = q => main.querySelector(q)?.focus({ preventScroll: true });
const A = {
  ...Tk.A,
  x: close, to: (v, b) => { close(); if (v === tab) { main.scrollTo({ top: 0, behavior: still() ? 'auto' : 'smooth' }); return } if (v === 'talk') Tk.reset(); go(v); if (b.dataset.h) main.scrollTop = $('c' + b.dataset.h).offsetTop - 66 },
  scr: (v, b) => { close(); const t = b.dataset.inTab || 'home'; if (tab !== t) { go(t); main.scrollTop = $(v).offsetTop - 66 } else roll('#' + v) },
  s: v => roll('#s' + v), ch: v => roll('#c' + v),
  in: () => { close(); if (!attend()) return; if (tab === 'why') go('home'); else draw(true); main.focus({ preventScroll: true }) },
  why: () => { const b = $('ans'); why = (why + 1) % WHY.length; b.classList.remove('sw'); void b.offsetWidth; b.innerHTML = answer(); b.classList.add('sw') },
  dk: v => { const d = $('dk'), w = d.firstElementChild.offsetWidth + 10; d.scrollTo({ left: (Math.round(d.scrollLeft / w) + +v) * w, behavior: still() ? 'auto' : 'smooth' }) },
  mon: () => { month = !month; draw(true); back('[data-mon]') }, bell: () => { const L = news(); sheet(`<h2 tabindex="-1">알림</h2><div class="nws">${L.map(n => `<button ${n[3]}><span>${ic(n[0])}</span><b>${esc(n[1])}</b><small>${esc(n[2])}</small></button>`).join('') || '<p class="none1">오늘 할 일을 다 했어요. 푹 쉬어요!</p>'}</div>`, '알림') },
  join: (v, b) => { const I = info(); if (S.cur && I.run && !I.full && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = `${CH[I.h].n}를 멈추고 참가하기`; return } if (S.cur && I.full && !S.fin.some(f => f.r === S.cur.r)) S.fin.push({ ...S.cur }); S.on = true; S.cur = { h: +v, r: S.seq++ }; save(); go('home'); main.scrollTop = $('ch').offsetTop - 66; toast(`${CH[v].n}에 참가했어요!`) },
  c: v => { check(+v, !rec().c[+v]); back(`[data-c="${v}"]`) }, e: v => { const x = rec(); x.e[+v] = !x.e[+v]; save(); draw(true); back(`[data-e="${v}"]`) }, al: v => { S.album = v === '1'; save(); draw(true); back(`[data-al="${v}"]`) },
  see, card: v => openCard(`${v === today() ? '오늘' : md(v)}의 인증`, () => shot(v), `핸디루틴-${v}.jpg`), cert: v => openCard('완주증', () => cert(+v), '핸디루틴-완주증.jpg'),
  del: async (v, b) => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = '정말 지우기'; return } await delP(v); close(); draw(true) }, share: async () => { try { await navigator.share({ files: [made.f] }) } catch (x) { if (x.name !== 'AbortError') $('cmsg').textContent = '여기서는 바로 올릴 수 없어요. 사진으로 저장한 뒤 올려 주세요.' } },
  heat: (v, b) => { const [h, i] = v.split('-').map(Number), k = best(h)[i]; main.querySelectorAll('[data-heat]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('hm').textContent = `${CH[h].n} ${i + 1}일째` + (k ? `, ${md(k)}. ${CH[h].r.filter((_, j) => S.days[k].c[j]).map(r => r.t).join(', ')}` : '는 아직 비어 있어요.') },
  days: () => { days += 7; draw(true) }, share1: () => copy(report(), $('shmsg'), '복사했어요. 선생님에게 보여 주거나 자기소개에 붙여 넣을 수 있어요. 마음 기록은 빠져요.'),
  m: v => { const x = rec(); x.m = x.m === +v ? null : +v; save(); draw(true); back(`[data-m="${v}"]`); badge() },
  bg: v => { const b = BADGE.find(b => b[0] === v), g = S.bd[v]; toast(g ? `${b[1]} 배지, ${md(g)}에 받았어요!` : `${b[1]} 배지를 받는 방법: ${b[2]}`) },
  timer: v => { clearInterval(tmr); timer(+v) }, tgo: v => { const all = v * 6e4, end = Date.now() + all; $('tgo').hidden = true; clearInterval(tmr); tmr = setInterval(() => tick1(end, all), 250); tick1(end, all) },
  card1: () => { di = -1; drawer() }, pull: () => { let i; do i = Math.floor(Math.random() * DRAW.length); while (i === di); di = i; const box = $('dwd').parentElement; box.classList.remove('on'); $('dwt').textContent = DRAW[i]; swing($('dwd'), 0, .8, 800, 'D'); setTimeout(() => box.classList.add('on'), still() ? 0 : 280); $('dwb').innerHTML = '<button class="btn pl f" data-done>했어요!</button><button class="btn o pl f" data-pull>다른 거 볼래요</button>' },
  done: () => { (S.tiny[today()] ||= []).push(di); S.on = true; save(); close(); const n = attend(); toast(pick(CHEER.tiny)); if (!n) badge(); draw(true) },
  nick: () => { nk = null; nickS() }, nkr: v => { nk = { n: $('nki').value.trim() || nk.n, a: nk.a }; if (v === 'a') nk.a = (nk.a + 1 + Math.floor(Math.random() * 46)) % 48; else nk.n = nickOf(Math.floor(Math.random() * 256)); const k = nk; nickS(); nk = k }, nks: () => { const n = $('nki').value.replace(/\s+/g, ' ').trim(), g = Tk.guard(n); if (n.length < 2 || !/^[가-힣a-z0-9 ]+$/i.test(n)) { $('nkm').textContent = '한글, 영어, 숫자로 두 글자 넘게 적어 주세요.'; return } if (g) { $('nkm').textContent = g[1] || '다른 별명으로 해 볼까요?'; return } S.nick = n; S.av = nk.a; save(); close(); draw(true); toast(`별명을 바꿨어요! ${n}, 잘 어울려요.`) },
  set: settings, inst: async () => { const d = dip; if (!d) return; dip = null; d.prompt(); await d.userChoice; settings() }, out: () => { location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(location.href) }, cp: () => copy(enc(S), $('msg'), '코드를 복사했어요. 메모장에 붙여 넣어 두세요.'),
  ld: () => { let s = null; try { s = clean(dec($('code').value)) } catch { } if (!s) { $('msg').textContent = '코드가 맞지 않아요. 처음부터 끝까지 복사했는지 봐 주세요.'; return } if (hereAll().length && sure !== 1) { calm(); sure = 1; $('ld').textContent = '지금 기록 대신 불러오기'; $('msg').textContent = '지금 휴대폰에 있는 기록은 사라져요. 괜찮으면 한 번 더 눌러 주세요.'; return } S = s; S.on = true; save(); $('code').value = ''; calm(); $('nm').value = S.name; tab = 'home'; draw(); $('msg').textContent = `불러왔어요. 출석 ${hereAll().length}일을 이어서 해요.` },
  rm: () => { if (sure !== 2) { calm(); sure = 2; $('rm').textContent = '정말 지우기'; $('msg').textContent = '지우면 되돌릴 수 없어요. 괜찮으면 한 번 더 눌러 주세요.'; return } wipe(); S = blank(); why = 0; tab = 'home'; close(); draw() },
  pz: (v, b) => { const z = S.pz; z[v] = lim(z[v] + +b.dataset.by, v === 'd' ? 100 : 10, v === 'd' ? 1e4 : 5000, 0); if (v === 'd' && z.d % 500 && z.d !== 100) z.d = Math.round(z.d / 500) * 500; save(); draw(true); back(`[data-pz="${v}"][data-by="${b.dataset.by}"]`) }
};
document.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; for (const k in b.dataset) if (A[k]) { A[k](b.dataset[k], b); return } });
document.addEventListener('submit', e => { e.preventDefault(); Tk.F[e.target.dataset.f]?.(e.target) });
document.addEventListener('input', e => { const t = e.target, v = t.value; if (t.id === 'memo') { rec().memo = v; save() } else if (t.id === 'wish') { rec().wish = v; save() } else if (t.id === 'nm') { S.name = v.trim().slice(0, 12); save() } else if (t.id === 'wx') Tk.draft({ x: v }); else if (t.id === 'pza') { const z = S.pz; z.a = +v; save(); $('pz-a').textContent = `${z.a}일 출석`; $('sm1').textContent = won(z.d * z.p * z.a) } });
document.addEventListener('change', async e => { const t = e.target, f = t.files?.[0]; if (!f) return; if (t.dataset.f) take(f, `${today()}-${t.dataset.f}`, x => { const n = main.querySelector('.note'); if (n) n.textContent = x }); else if (t.dataset.re) { const k = t.dataset.re; if (await take(f, k, x => { const m = sh.querySelector('.msg'); if (m) m.textContent = x })) see(k) } });

/* ── 미리보기 버튼: 실제 주소에서는 나오지 않는다 ──────────────── */
if (DEMO) { $('demo').hidden = false; const D = {}, sample = async (h, i) => D[`${h}-${i}`] ||= await (await fetch(fp(`ph/${h}-${i}.webp`))).blob(); /* 예시 사진 */
  const fill = async n => { wipe(); S = blank(); S.on = S.ex = true; S.id = 34; shift = 0; const now = Date.now() - 4 * 36e5, prev = i => dk(new Date(now - i * 864e5)); let gone = n + 3; for (let i = 0; i < n; i++) { if (i === 5) gone -= 3; const k = prev(gone--), h = Math.floor(i / 7); S.days[k] = { h, r: h, c: [true, i % 3 !== 1, i % 4 !== 2], e: [false, false, false], m: [1, 0, 2, 0, 1, 3, 0][i % 7], memo: '', wish: '' }; for (const j of i > n - 5 ? [0, 1, 2] : [i % 3]) if (S.days[k].c[j]) await putP(`${k}-${j}`, await sample(h, j)) } for (let h = 0; h < Math.floor(n / 7); h++) S.fin.push({ h, r: h }); S.cur = n < 28 ? { h: Math.floor(n / 7), r: Math.floor(n / 7) } : null;
    S.tm = 2; S.tiny = { [prev(1)]: [2, 10], [prev(2)]: [5] }; Object.assign(S.talk, { ok: true, re: { e1: [0], e4: [0], e6: [0, 2], e8: [2] }, posts: [{ id: 'mine1', t: Date.now() - 52 * 6e4, room: 1, x: '어제도 해냈어요. 오늘은 좀 천천히 하려고요.', ...(n < 28 ? { h: Math.floor(n / 7), d: n % 7 || 7 } : { h: 3, d: 7 }) }] }); badge(true); for (const k in S.bd) S.bd[k] = prev(1) };
  $('demo').onclick = async e => { const d = e.target.dataset.d; if (!d) return; e.stopPropagation(); close(); if (d === 'next') shift++; if (d === 'reset') { wipe(); S = blank(); shift = 0; why = 0; month = false } if (d === 'mid') await fill(16); if (d === 'end') await fill(28); Tk.reset(); days = 5; tab = 'home'; save(); draw() } }

if (LIVE && !DEMO && INAPP) { $('demo').hidden = false; $('demo').innerHTML = `<span>기록이 남게 브라우저로 열어 주세요</span>${KK ? '<button data-out>브라우저로 열기</button>' : '<span>메뉴에서 "외부 브라우저로 열기"</span>'}` }
if (LIVE && !DEMO && !self.FILES && navigator.serviceWorker) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));

/* 켜 둔 채로 날이 바뀌면 새 하루로 */
let seen = today(); const tick = () => { const t = today(); if (t !== seen) { seen = t; if (!document.querySelector('dialog[open]') && !/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)) draw(true) } }; setInterval(tick, 30000); document.addEventListener('visibilitychange', () => { if (!document.hidden) tick() });

const hot = self.claude?.hot, boot = async d => { load(d?.S ? d : null); seen = today(); save(); draw(); await openP(); if (!Object.keys(P.url).length) return; if (tab === 'home') { const c = $('ch'); if (c) c.outerHTML = V.chal(info()) } else if (tab === 'me') draw(true) };
if (LIVE && DEMO) addEventListener('load', () => { if (!S.on) $('demo').querySelector('[data-d=mid]').click() });
hot?.snapshot?.(() => ({ S, tab, shift, w: 2 }));
hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
