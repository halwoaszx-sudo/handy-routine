/* 이야기 공간: 오늘의 질문, 글, 댓글, 응원 스티커, 안전장치.
   지금은 이 휴대폰 안에서만 움직인다. 서버를 붙일 때는 all, add, say, put, hide 다섯 곳만 바꾸면 된다. */
const Talk = h => {
  const { esc, ic, ava, toast, pick, DEMO } = h, { ROOM, STICK, START, REPLY, RULE, ASK, POST, CH, CHEER } = W, SI = ['star', 'two', 'check', 'heart'], OPEN = DEMO || W.TALK.open;
  let room = -1, tray = ''; const half = {}; /* 쓰다 만 댓글 */
  const T = () => h.S().talk, ago = m => m < 1 ? '방금' : m < 60 ? `${Math.floor(m)}분 전` : m < 1440 ? `${Math.floor(m / 60)}시간 전` : m < 2880 ? '어제' : `${Math.floor(m / 1440)}일 전`;
  const mins = p => p.t ? Math.max(0, (h.now() - p.t) / 6e4) : p.m, who = p => p.me ? h.me() : p;

  /* 글 목록: 내 글 + (미리보기에서만) 예시 글 */
  const all = () => [...T().posts.map(p => ({ ...p, me: 1 })), ...(DEMO ? POST : [])].filter(p => !T().hide.includes(p.id)).sort((a, b) => mins(a) - mins(b)), find = id => all().find(p => p.id === id);
  const talks = p => [...(p.c || []).map(c => ({ n: c[0], a: c[1], m: c[2], x: c[3] })), ...(T().com[p.id] || []).map(c => ({ ...c, me: 1 }))];
  const add = p => { T().posts.unshift({ id: 'm' + h.now().toString(36), t: h.now(), ...p }); T().posts.length = Math.min(60, T().posts.length); h.save() };
  const say = (id, x) => { (T().com[id] ||= []).push({ t: h.now(), x }); h.save() };
  const put = (id, i) => { const r = T().re[id] ||= [], on = r.includes(i); T().re[id] = on ? r.filter(k => k !== i) : [...r, i]; if (!T().re[id].length) delete T().re[id]; h.save(); return !on };
  const hide = id => { T().hide.push(id); h.save() };

  /* 올리기 전에 살펴본다: 연락처, 링크, 만남, 거친 말은 막고, 힘든 말이면 상담을 먼저 보여 준다 */
  const guard = x => { const t = x.replace(/\s+/g, ' ');
    if (/죽고\s?싶|죽을래|죽어\s?버리|자살|자해|사라지고\s?싶|살기\s?싫|살고\s?싶지|없어지고\s?싶/.test(t)) return ['help'];
    if (/01[016789][\s.\-]*\d{3,4}[\s.\-]*\d{4}/.test(t) || /\d{3,}[\s.\-]+\d{3,}/.test(t)) return ['no', '전화번호처럼 보이는 숫자가 있어요. 연락처는 빼고 올려 주세요.'];
    if (/https?:|www\.|[a-z0-9-]{2,}\.(com|net|org|kr|io|me|gg|ly)\b/i.test(t)) return ['no', '링크는 올릴 수 없어요. 제목만 적어 주세요.'];
    if (/(카톡|카카오톡|오픈\s?채팅|오픈\s?챗|텔레그램|디스코드|디엠|인스타|(^|[^온프])라인)\s*(아이디|친구|친추|추가|주소|으로|로|줘|주세요|보내|하자|할래|와)|@[a-z0-9_.]{3,}|친추/i.test(t)) return ['no', '다른 앱으로 부르는 말은 올릴 수 없어요. 이야기는 여기서만 해요.'];
    if (/만나자|만날래|만나실|어디\s?(살|사세)|몇\s?살이|나이가\s?몇|얼굴\s?사진/.test(t)) return ['no', '사는 곳, 나이, 만남은 묻지 않기로 했어요.'];
    if (/씨발|시발|ㅅㅂ|ㅆㅂ|병신|ㅂㅅ|지랄|꺼져|미친\s?(놈|년)|닥쳐/.test(t)) return ['no', '조금 거친 말이 있어요. 다르게 적어 볼까요?'];
    return null };
  /* 통과하면 true. msg: 안내가 나올 자리 */
  const ok = (x, msg) => { const g = guard(x); if (!g) return true; if (g[0] === 'help') h.help('많이 힘든 것 같아요. 이 이야기는 글로 올리기보다 지금 사람과 바로 나누면 좋겠어요. 쓴 글은 지우지 않고 그대로 뒀어요.'); else if (msg) msg.textContent = g[1]; else toast(g[1]); return false };
  /* 처음 쓸 때 한 번만 약속을 보여 준다 */
  let next = null; const need = f => { if (T().ok) return f(); next = f; h.sheet(`<h2 tabindex="-1">이야기 약속 세 가지</h2><ul class="rul">${RULE.map(r => `<li><b>${r[0]}</b><span>${r[1]}</span></li>`).join('')}</ul><button class="btn pl f" data-tok style="margin-top:22px">약속하고 들어가기</button>`, '이야기 약속') };

  const sticks = p => { const mine = T().re[p.id] || [], n = STICK.map((_, i) => (p.s?.[i] || 0) + mine.includes(i)), show = [0, 1, 2, 3].filter(i => n[i]).sort((a, b) => mine.includes(b) - mine.includes(a) || n[b] - n[a]).slice(0, 2); return `<div class="stk">${show.map(i => `<button data-stick="${p.id}" data-i="${i}" aria-pressed="${mine.includes(i)}" aria-label="${STICK[i]} ${n[i]}명">${ic(SI[i])}${n[i]}</button>`).join('')}<button data-tray="${p.id}" aria-expanded="${tray === p.id}" aria-label="응원 스티커 붙이기">${ic('smile')}스티커</button><button class="cm" data-open="${p.id}">${ic('talk')}댓글 ${talks(p).length || '쓰기'}</button></div>${tray === p.id ? `<div class="tray">${STICK.map((s, i) => `<button data-stick="${p.id}" data-i="${i}" aria-pressed="${mine.includes(i)}">${ic(SI[i])}${s}</button>`).join('')}</div>` : ''}` };
  const post = p => { const w = who(p); return `<article class="po" id="p-${p.id}"><header>${ava(w.a)}<div><b>${esc(w.n)}</b><span>${ago(mins(p))}, ${ROOM[p.room]}${p.me ? ', 내 글' : ', 예시'}</span></div><button class="ib" data-more="${p.id}" aria-label="${p.me ? '내 글 지우기' : '숨기기와 신고'}">${ic('dots')}</button></header><p class="tx">${esc(p.x)}</p>${p.d ? `<p class="crw">${CH[p.h].n} ${p.d}일째<i aria-hidden="true">${[1, 2, 3, 4, 5, 6, 7].map(i => `<u class="${i <= p.d ? 'y' : ''}"></u>`).join('')}</i></p>` : ''}${sticks(p)}</article>` };
  const bub = (w, x, sm, me) => `<div class="bub ${me ? 'me' : ''}">${ava(w.a)}<p>${esc(x)}</p>${sm ? `<small>${sm}</small>` : ''}</div>`;

  /* 오늘의 질문: 날마다 하나씩 */
  const ask = top => { const t = h.today(), i = h.num(t) % ASK.length, [q, a] = ASK[i], my = T().ans[t], me = h.me(), H = top ? 'h1' : 'h2'; return `<section class="ask ${top ? 'blu' : 'sky'}"><p>오늘의 질문</p><${H}>${q}</${H}>${DEMO ? a.map((x, k) => bub({ a: (i * 7 + k * 13 + 4) % 48 }, x, '예시')).join('') : ''}${my ? bub(me, my, '나', 1) + '<button class="lk2" data-reask style="display:block;margin:6px 0 -8px auto">다시 쓰기</button>' : `<form class="fm" data-f="ans"><input id="ansi" maxlength="60" autocomplete="off" placeholder="한 줄로 답해 봐요" aria-label="오늘의 질문에 답하기"><button class="ib" aria-label="답 남기기">${ic('send')}</button></form>`}${top ? `<button class="mei" data-nick>${ava(me.a)}<b>${esc(me.n)}</b><u>별명 바꾸기</u></button>` : ''}${OPEN ? '' : '<p class="tip" style="margin-top:10px;color:inherit">지금은 내 답이 이 휴대폰에만 남아요.</p>'}</section>` };

  const view = () => { const L = all().filter(p => room < 0 || p.room === room);
    return `${h.bar}${ask(1)}
    ${OPEN ? `<div class="chips rm" role="group" aria-label="이야기 방"><button data-room="-1" aria-pressed="${room < 0}">전체</button>${ROOM.map((r, i) => `<button data-room="${i}" aria-pressed="${room === i}">${r}</button>`).join('')}</div><div class="feed">${DEMO ? '<p class="ex1">미리보기예요. 다른 사람 글은 예시이고, 내가 쓴 글은 이 휴대폰에만 남아요.</p>' : ''}
    ${L.map(p => post(p)).join('') || '<p class="none1" style="padding:26px 20px 40px">아직 글이 없어요. 첫 이야기를 남겨 볼래요?</p>'}</div><button class="fab" data-write>${ic('pen')}글쓰기</button>` : `<section class="card"><h2>이야기 공간을 준비하고 있어요</h2><p class="sub" style="margin-top:6px">글을 함께 봐 줄 운영자 선생님이 정해지면 문을 열어요. 약속은 미리 알려 줄게요.</p><ul class="rul">${RULE.map(r => `<li><b>${r[0]}</b><span>${r[1]}</span></li>`).join('')}</ul></section>`}` };
  const teaser = () => `${ask()}${OPEN ? `<div class="feed">${all().slice(0, 2).map(p => post(p)).join('')}<div style="padding:18px 20px 26px"><button class="btn o f" data-to="talk">이야기 더 보기</button></div></div>` : ''}`;

  const PH = ['오늘 있었던 일을 적어 봐요', '짧아도 괜찮아요', '아무 말이나 좋아요', '지금 떠오르는 것부터 적어 봐요'];
  const write = () => need(() => { const me = h.me(), d = T().draft || { x: '', room: Math.max(0, room) }, c = h.crew(); h.sheet(`<h2 tabindex="-1">이야기 쓰기</h2><div class="who">${ava(me.a)}${esc(me.n)}</div><div class="chips" role="radiogroup" aria-label="어느 방에 쓸까요">${ROOM.map((r, i) => `<button role="radio" aria-checked="${i === d.room}" data-wr="${i}">${r}</button>`).join('')}</div><textarea id="wx" rows="5" maxlength="300" placeholder="${pick(PH)}" aria-label="이야기">${esc(d.x)}</textarea><div class="chips s" aria-label="첫마디 고르기">${START.map((s, i) => `<button data-st="${i}">${s.trim()}</button>`).join('')}</div>${c ? `<p class="tip" id="wc" style="margin-top:10px" ${d.room === 1 ? '' : 'hidden'}>${CH[c.h].n} ${c.d}일째라고 함께 보여요.</p>` : ''}<p class="msg" id="wm" role="status"></p><button class="btn pl f" data-post>올리기</button>`, '이야기 쓰기') });
  const draft = o => { T().draft = { x: '', room: Math.max(0, room), ...T().draft, ...o }; h.save() };
  const open = id => { const p = find(id); if (!p) return; const L = talks(p); h.sheet(`<h2 tabindex="-1" style="font-size:19px">이야기</h2>${post(p)}<div class="cmt" id="cmt">${L.map(c => bub(who(c), c.x, ago(mins(c)), c.me)).join('') || '<p class="none1">첫 댓글을 남겨 볼래요?</p>'}</div><div class="chips s" style="margin-top:14px">${REPLY.map((r, i) => `<button data-rp="${i}">${r}</button>`).join('')}</div><form class="fm" data-f="com" data-id="${id}" style="margin-top:8px"><input id="ci" maxlength="120" autocomplete="off" placeholder="댓글 쓰기" aria-label="댓글" value="${esc(half[id] || '')}"><button class="ib" aria-label="댓글 올리기">${ic('send')}</button></form><p class="msg" id="wm" role="status"></p>`, '이야기와 댓글') };
  const redraw = id => { if (h.isOpen() && document.getElementById('cmt')) open(id); h.draw(true) };

  /* 누르는 것들 */
  const A = {
    room: v => { room = +v; h.draw(true); const c = document.querySelector('.rm'); c?.querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'center' }) },
    write, tok: () => { T().ok = true; h.save(); const f = next; next = null; h.close(); f?.() },
    wr: (v, b) => { draft({ room: +v, x: document.getElementById('wx').value }); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-checked', x === b)); const c = document.getElementById('wc'); if (c) c.hidden = v !== '1' },
    st: v => { const x = document.getElementById('wx'); x.value = (x.value ? x.value.replace(/\s*$/, '\n') : '') + START[v]; x.focus(); draft({ x: x.value }) },
    post: () => { const x = document.getElementById('wx').value.trim(), m = document.getElementById('wm'), r = T().draft?.room ?? Math.max(0, room); if (!x) { m.textContent = '한 글자라도 적어 주세요.'; return } draft({ x }); if (!ok(x, m)) return; const c = r === 1 && h.crew(); add({ room: r, x: x.slice(0, 300), ...(c ? { h: c.h, d: c.d } : {}) }); delete T().draft; if (room >= 0) room = r; h.save(); h.close(); h.go('talk'); toast(pick(CHEER.talk)); h.badge() },
    open, tray: v => { tray = tray === v ? '' : v; redraw(v); document.querySelector(`#sh[open] [data-tray="${v}"]`)?.focus() },
    stick: (v, b) => { const on = put(v, +b.dataset.i); tray = ''; redraw(v); if (on) { toast(pick(CHEER.stick)); h.badge() } },
    rp: v => { const i = document.getElementById('ci'); i.value = REPLY[v]; i.focus() },
    reask: () => { delete T().ans[h.today()]; h.save(); h.draw(true); document.getElementById('ansi')?.focus() },
    more: v => { const p = find(v); if (!p) return; h.sheet(p.me ? `<h2 tabindex="-1">내 글을 지울까요?</h2><p class="sub">${esc(p.x.slice(0, 80))}</p><button class="btn pl f" data-gone="${v}">지우기</button>` : `<h2 tabindex="-1">이 글이 불편한가요?</h2><p class="sub">고르면 이 글이 바로 안 보여요.${DEMO ? ' 실제로 문을 열 때는 운영자에게도 전달되게 할 거예요.' : ''}</p><div class="mn">${['연락처나 만남을 물어봐요', '기분 나쁜 말이 있어요', '걱정되는 글이에요', '그냥 안 보고 싶어요'].map(t => `<button data-hide="${v}">${t}</button>`).join('')}</div>`, '글 관리') },
    hide: v => { hide(v); h.close(); h.draw(true); toast('숨겼어요. 이제 안 보여요.') },
    gone: v => { T().posts = T().posts.filter(p => p.id !== v); delete T().com[v]; delete T().re[v]; h.save(); h.close(); h.draw(true); toast('글을 지웠어요.') }
  };
  const F = {
    ans: f => { const x = f.querySelector('input').value.trim(); if (x) need(() => { if (!ok(x)) return; T().ans[h.today()] = x.slice(0, 60); h.save(); h.draw(true); toast(pick(CHEER.talk)); h.badge() }) },
    com: f => { const x = f.querySelector('input').value.trim(), id = f.dataset.id; if (x) need(() => { if (!document.getElementById('cmt')) open(id); if (!ok(x, document.getElementById('wm'))) { half[id] = x; const i = document.getElementById('ci'); if (i) i.value = x; return } delete half[id]; say(id, x.slice(0, 120)); redraw(id); const s = document.getElementById('sh'); s.scrollTop = s.scrollHeight; h.badge() }) }
  };
  return { view, teaser, A, F, guard, draft, OPEN, reset: () => { room = -1; tray = '' },
    clean: o => { const t = { ok: false, posts: [], com: {}, re: {}, hide: [], ans: {} }; if (!o || typeof o !== 'object') return t; t.ok = !!o.ok; const id = x => /^[a-z0-9]{1,16}$/.test(x), s = (x, n) => String(x ?? '').slice(0, n);
      if (Array.isArray(o.posts)) t.posts = o.posts.filter(p => p && id(p.id) && p.t > 0 && ROOM[p.room]).slice(0, 60).map(p => ({ id: p.id, t: +p.t, room: p.room | 0, x: s(p.x, 300), ...(CH[p.h] && p.d > 0 && p.d < 8 ? { h: p.h | 0, d: p.d | 0 } : {}) }));
      if (Array.isArray(o.hide)) t.hide = o.hide.filter(id).slice(0, 300);
      for (const k of Object.keys(o.com || {}).slice(0, 200)) if (id(k) && Array.isArray(o.com[k])) t.com[k] = o.com[k].filter(c => c && c.t > 0).slice(0, 50).map(c => ({ t: +c.t, x: s(c.x, 120) }));
      for (const k of Object.keys(o.re || {}).slice(0, 400)) if (id(k) && Array.isArray(o.re[k])) t.re[k] = [...new Set(o.re[k].filter(i => STICK[i]))];
      for (const k of Object.keys(o.ans || {})) if (/^\d{4}-\d\d-\d\d$/.test(k)) t.ans[k] = s(o.ans[k], 60);
      if (o.draft) t.draft = { x: s(o.draft.x, 300), room: ROOM[o.draft.room] ? o.draft.room | 0 : 0 }; return t } };
};
