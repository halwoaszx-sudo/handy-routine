/* 핸디루틴 도표. 데이터는 로고의 파랑, 형광 점은 '지금 여기'에만 쓴다. 모든 그림은 숫자로 계산해서 그린다. */
const G = {
  pt: (cx, cy, r, t) => [cx - r * Math.cos(Math.PI * t), cy - r * Math.sin(Math.PI * t)], /* 반원 위의 자리. t: 0 왼쪽 끝 ~ 1 오른쪽 끝 */
  f: n => +n.toFixed(2),

  /* 100명 중 n명 */
  people(n, label) { return `<svg class="g" data-v viewBox="0 0 330 296" role="img" aria-label="${label}">${Array.from({ length: 100 }, (_, i) => `<path class="${i < n ? 'on' : 'off'}" style="--i:${i}" transform="translate(${(i % 10) * 33 + 8} ${Math.floor(i / 10) * 29.500 + 2})" d="M8.500 0a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM0 21a8.500 9 0 0 1 17 0v2.200a1.800 1.800 0 0 1-1.800 1.800H1.800A1.800 1.800 0 0 1 0 23.200z"/>`).join('')}</svg>` },

  /* 가로 막대: [이름, 값, 옅게?] */
  bars(rows, { max = 100, unit = '%', label = '' } = {}) { return `<div class="bars" data-v role="img" aria-label="${label || rows.map(r => `${r[0]} ${r[1]}${unit}`).join(', ')}">${rows.map((r, i) => `<div class="br ${r[2] ? 'dim' : ''}"><span>${r[0]}</span><b>${r[1]}<small>${unit}</small></b><i><u style="width:${G.f(r[1] / max * 100)}%;--i:${i}"></u></i></div>`).join('')}${unit === '%' ? '<p class="ax" aria-hidden="true"><s>0</s><s>25</s><s>50</s><s>75</s><s>100%</s></p>' : ''}</div>` },

  /* 핸디루틴의 문: 로고의 파란 면과 형광 점(손잡이). t: 0 닫힘 ~ 1 활짝. 원근은 눈높이에서 본 대로 계산한다 */
  door(t, { id = 'd', lit = '#fff', S = 250, scene = 1, sun = 0 } = {}) { /* sun: 파란 벽에 설 때. 문짝이 벽보다 조금 밝다 */
    const f = G.f, D = 470, cx = -30, ey = 112, a = Math.max(0, Math.min(1, t)) * 104 * Math.PI / 180, co = Math.cos(a), si = Math.sin(a);
    const P = (X, Y, Z = 0) => { const s = D / (D - Z); return [cx + (X - cx) * s, ey + (Y - ey) * s] }, A = (r, Y, d = 0) => P(100 - r * co - d * si, Y, r * si - d * co), q = (...p) => 'M' + p.map(v => f(v[0]) + ' ' + f(v[1])).join('L') + 'z';
    const face = d => q(A(0, 2, d), A(98, 2, d), A(98, 208, d), A(0, 208, d)), pan = (d, y0, y1) => { const p = [A(15, y0, d), A(83, y0, d), A(83, y1, d), A(15, y1, d)], L = (...k) => 'M' + k.map(v => f(v[0]) + ' ' + f(v[1])).join('L'); return `<path d="${q(...p)}" fill="url(#${id}p)"/><path d="${L(p[3], p[0], p[1])}" fill="none" stroke="#1a22b4" stroke-width="1.600"/><path d="${L(p[1], p[2], p[3])}" fill="none" stroke="#7c85ff" stroke-width="1.300"/>` };
    const knob = d => { const [x, y] = A(90.500, 104, d), k = D / (D - (90.500 * si - d * co)); return `<ellipse cx="${f(x + 1.500)}" cy="${f(y + 2.500)}" rx="${f(6.200 * k * Math.max(.5, Math.abs(co)))}" ry="${f(6.200 * k)}" fill="#0b1070" opacity=".45"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(5.800 * k * Math.max(.55, Math.abs(co)))}" ry="${f(5.800 * k)}" fill="#d4ff14"/><ellipse cx="${f(x - 1.400 * k)}" cy="${f(y - 1.900 * k)}" rx="${f(1.700 * k)}" ry="${f(1.500 * k)}" fill="#fff"/>` };
    const h = A(0, 2), fr = A(98, 2), fb = A(98, 208), front = (fr[0] - h[0]) * (fb[1] - h[1]) - (fb[0] - h[0]) * (fr[1] - h[1]) < 0;
    const F = (d, on) => `<path d="${face(d)}" fill="url(#${id}${d ? 'b' : 'a'})"/>${on ? pan(d, 16, 90) + pan(d, 118, 194) + knob(d) : ''}`, edge = `<path d="${q(A(98, 2), A(98, 2, 5), A(98, 208, 5), A(98, 208))}" fill="${front ? '#aeb4ff' : '#1d26c4'}"/>`;
    const w = Math.min(100, 100 - 98 * co + 49 * si), fl = (X, Z) => P(X, 210, Z), beam = a > .01 ? `<path d="${q(fl(0, 0), fl(w, 0), fl(w - .62 * S, S), fl(-.62 * S - 26, S))}" fill="url(#${id}w)"/>` : '', z = -15;
    return `<defs><linearGradient id="${id}a" x1="0" x2="1">${(sun ? ["#7680ff", "#5f6aff", "#4a55fb"] : ["#4652ff", "#2f3bff", "#2631ea"]).map((c, i) => `<stop offset="${[0, .55, 1][i]}" stop-color="${c}"/>`).join("")}</linearGradient><linearGradient id="${id}b" x1="0" x2="1"><stop stop-color="${sun ? "#828bff" : "#5a65ff"}"/><stop offset="1" stop-color="${sun ? "#5863ff" : "#3540f5"}"/></linearGradient><linearGradient id="${id}p" x2="0" y2="1"><stop stop-color="${sun ? "#4c57f8" : "#2731e6"}"/><stop offset="1" stop-color="${sun ? "#6771ff" : "#3a46ff"}"/></linearGradient><linearGradient id="${id}w" gradientUnits="userSpaceOnUse" x1="0" y1="210" x2="0" y2="${f(fl(0, S)[1])}"><stop stop-color="${lit}"/><stop offset=".4" stop-color="${lit}" stop-opacity=".7"/><stop offset="1" stop-color="${lit}" stop-opacity="0"/></linearGradient><linearGradient id="${id}s" x2="0" y2="1"><stop stop-color="${scene ? '#fff' : lit}"/><stop offset="1" stop-color="${scene ? '#d9deff' : lit}"/></linearGradient><linearGradient id="${id}f" x2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#e7e9f4"/></linearGradient><clipPath id="${id}c"><path d="M0 0h100v210H0z"/></clipPath></defs>
    <path d="M109-6h7v216h-7z" fill="#10101414"/>${beam}
    <g clip-path="url(#${id}c)"><path d="M0 0h100v210H0z" fill="url(#${id}s)"/>${scene ? `<circle cx="38" cy="44" r="12" fill="#d4ff14"/><path d="M52 128l14-13 14 13v44H52z" fill="#c5caff"/><path d="M49 130l17-16 17 16z" fill="#9aa2ff"/><path d="M60 138h5v7h-5zM69 138h5v7h-5zM60 151h5v7h-5zM69 151h5v7h-5z" fill="#fff"/><path d="M4 138l15-12 15 12v36H4z" fill="#dcdfff"/><path d="M1 140l18-15 18 15z" fill="#b5bbff"/><path d="M12 147h5v7h-5zM21 147h5v7h-5z" fill="#fff"/><path d="M43 176v-20" stroke="#2f3bff" stroke-width="2.600"/><circle cx="43" cy="148" r="11" fill="#5661ff"/><path d="M43 137a11 11 0 0 1 0 22c5-6 5-16 0-22z" fill="#3b47f2"/><path d="M-10 172c30-7 78-7 120 0v40H-10z" fill="#a3acff"/><path d="M44 171h10l36 41H2z" fill="#fff"/>` : ''}<path d="${q(P(100, 0), P(100, 210), P(100, 210, z), P(100, 0, z))}" fill="#cfd3f5"/><path d="${q(P(-20, 0), P(100, 0), P(100, 0, z), P(-20, 0, z))}" fill="#e3e6fb"/></g>
    <path fill-rule="evenodd" d="M-9-9h118v219h-9V0H0v210h-9z" fill="url(#${id}f)"/><path d="M0 210V0h100" fill="none" stroke="#c3c7e6" stroke-width="1"/><path d="M-9 210h118v2.500H-9z" fill="#10101426"/>
    ${front ? edge + F(0, 1) : F(0) + edge + F(5, 1)}`;
  },

  /* 문 열 개 중 n개가 열린다 */
  doors(n, label, per = 5) { const rows = 10 / per, H = rows * 150 + 20; return `<svg class="g" data-v viewBox="0 0 ${per * 64 + 10} ${H}" role="img" aria-label="${label}">${Array.from({ length: rows }, (_, r) => `<path d="M-3000 ${117 + r * 150}h7000v${r < rows - 1 ? 33 : 80}h-7000z" class="flr"/><path d="M-3000 ${115 + r * 150}h7000v2.500h-7000z" class="bsb"/>`).join('')}${Array.from({ length: 10 }, (_, i) => { const x = 22 + (i % per) * 64, y = 12 + Math.floor(i / per) * 150; return `<g transform="translate(${x} ${y}) scale(.5)">${i < n ? `<g class="op" style="--i:${i}">${G.door(.4, { id: 'x' + i, lit: '#fff', S: 105, scene: 0, sun: 1 })}</g>` : G.door(0, { id: 'x' + i, scene: 0, sun: 1 })}</g>` }).join('')}</svg>` },

  /* 로고의 아치로 만든 비율 도표 */
  arch(p, big, small, label) { const [x, y] = G.pt(165, 158, 128, p / 100); return `<svg class="g" data-v viewBox="0 0 330 186" role="img" aria-label="${label}"><path class="tr" d="M37 158A128 128 0 0 1 293 158" fill="none" stroke-width="26" stroke-linecap="round"/>${Array.from({ length: 11 }, (_, i) => { const a = G.pt(165, 158, 106, i / 10), b = G.pt(165, 158, i % 5 ? 101 : 96, i / 10); return `<path class="tk" d="M${a.map(G.f)}L${b.map(G.f)}"/>` }).join('')}<path class="vl" pathLength="100" d="M37 158A128 128 0 0 1 293 158" fill="none" stroke-width="26" stroke-linecap="round" stroke-dasharray="${p} 200" style="--p:${p}"/><circle class="nd" cx="${G.f(x)}" cy="${G.f(y)}" r="8"/><text class="b" x="165" y="136" text-anchor="middle">${big}</text><text class="m" x="165" y="162" text-anchor="middle">${small}</text></svg>` },

  /* 7일 길: 아치를 따라 하루씩 */
  seven(done, now, pop) {
    const at = i => G.pt(165, 160, 130, i / 6), pc = Math.round(done / 7 * 100);
    return `<svg class="g sv" viewBox="0 0 330 186" role="img" aria-label="7일 중 ${done}일 인증, 달성률 ${pc}%"><path class="tr" d="M35 160A130 130 0 0 1 295 160" fill="none" stroke-width="10"/>${done > 1 ? `<path class="vl" pathLength="6" d="M35 160A130 130 0 0 1 295 160" fill="none" stroke-width="10" stroke-dasharray="${done - 1} 12"/>` : ''}
    ${[0, 1, 2, 3, 4, 5, 6].map(i => { const [x, y] = at(i).map(G.f), d = i < done; return `<g transform="translate(${x} ${y})"><g class="${i === pop ? 'pop' : ''}"><rect class="${d ? 'dn' : i === now ? 'nw' : 'wt'}" x="-18" y="-18" width="36" height="36" rx="10"/>${d ? '<g transform="translate(-15.500 -15.500) scale(1.290)"><path class="mk" d="M6.900 5.100v13.800M6.900 13.200c0-2.800 2.200-4.300 5.100-4.300s5.100 1.700 5.100 4.200v1.100"/><circle class="dt1" cx="17.100" cy="19.100" r="2.100"/></g>' : `<text y="5.500" text-anchor="middle">${i + 1}</text>`}</g></g>` }).join('')}
    <text class="b" x="165" y="128" text-anchor="middle">${pc}%</text><text class="m" x="165" y="155" text-anchor="middle">달성률</text></svg>`;
  },

  /* 28일 지도: 아치 네 개가 점점 커진다. n: 챌린지마다 채운 날 */
  route(names, n = [7, 7, 7, 7]) {
    const R = [27, 33, 39, 46], Y = [32, 54, 78, 106], gap = 12; let x = 2; const base = 122;
    return `<svg class="g rt" data-v viewBox="0 0 330 162" role="img" aria-label="${names.map((a, i) => `${a} 7일 중 ${n[i]}일`).join(', ')}"><path class="tk" d="M0 ${base + 9}H330"/>${R.map((r, k) => { const cx = x + r, s = `<path class="tr" d="M${x} ${base}A${r} ${Y[k]} 0 0 1 ${x + 2 * r} ${base}" fill="none" stroke-width="2.500"/>${Array.from({ length: 7 }, (_, i) => { const t = Math.PI * (i + .35) / 6.700, a = G.f(cx - r * Math.cos(t)), b = G.f(base - Y[k] * Math.sin(t)), end = k === 3 && i === 6; return `<circle class="${i < n[k] ? 'fl' : 'em'} ${end ? 'nd' : ''}" style="--i:${k * 7 + i}" cx="${a}" cy="${b}" r="${end ? 7 : 4.200}"/>` }).join('')}<text class="m" x="${cx}" y="${base + 30}" text-anchor="middle">${names[k]}</text>`; x += 2 * r + gap; return s }).join('')}</svg>`;
  },

  /* 28칸 기록: 하루 인증 수(0~3)가 많을수록 진하다 */
  heat(rows) { return `<div class="ht"><span></span>${[1, 2, 3, 4, 5, 6, 7].map(i => `<em>${i}</em>`).join('')}${rows.map((r, h) => `<span>${r.n}</span>${r.c.map((c, i) => `<button class="q${c === null ? 'x' : c}" data-heat="${h}-${i}" aria-label="${r.n} ${i + 1}일째${c === null ? ', 아직' : `, 인증 ${c}번`}"></button>`).join('')}`).join('')}</div><p class="lg0"><i class="qx"></i>아직<i class="q1"></i>1번<i class="q2"></i>2번<i class="q3"></i>3번</p>` },

  /* 출석 하루마다 한 칸씩 오르는 계단. n: 지금까지 며칠, goal: 몇 칸 */
  money(n, goal, lab, label) {
    const X = 8, L = 314, B = 150, H = 122, sx = L / goal, sy = H / goal, c = Math.min(n, goal), st = k => { let d = `M${X} ${B}`; for (let i = 1; i <= k; i++) d += `V${G.f(B - i * sy)}H${G.f(X + i * sx)}`; return d + `V${B}z` }, x = X + (c ? c - .5 : 0) * sx, y = B - c * sy;
    return `<svg class="g" data-v viewBox="0 0 330 180" role="img" aria-label="${label}"><path class="st0" d="${st(goal)}"/>${c ? `<path class="st1" d="${st(c)}"/>` : ''}${[.25, .5, .75, 1].map(k => `<path class="tk" d="M${G.f(X + L * k)} ${B}v6"/><text x="${G.f(X + L * k)}" y="174" text-anchor="${k === 1 ? 'end' : 'middle'}">${goal * k}일</text>`).join('')}${c ? `<circle class="nd" cx="${G.f(x)}" cy="${G.f(y)}" r="7"/><text class="v" x="${G.f(x < 120 ? Math.max(x - 6, 2) : x - 14)}" y="${G.f(y - 14)}" text-anchor="${x < 120 ? 'start' : 'end'}">${lab}</text>` : ''}</svg>`;
  },

  /* 마음 날씨 일주일. v: [요일, 0 맑음 ~ 4 천둥 또는 null], ic: 날씨 그림들 */
  moods(v, ic, label) {
    const X = i => 24 + i * 47, Y = m => 22 + m * 25, on = v.map((a, i) => [i, a[1]]).filter(a => a[1] !== null);
    return `<svg class="g" viewBox="0 0 330 182" role="img" aria-label="${label}"><path class="tk" d="M4 146H326"/>${on.length > 1 ? `<path class="mv" d="M${on.map(([i, m]) => `${X(i)} ${Y(m)}`).join('L')}"/>` : ''}${v.map((a, i) => a[1] === null ? `<circle class="off" cx="${X(i)}" cy="146" r="5"/>` : `<g transform="translate(${X(i) - 17} ${Y(a[1]) - 17})"><rect class="mb" width="34" height="34" rx="11"/><g class="mi" transform="translate(5 5) scale(.86)">${ic[a[1]]}</g></g>`).join('')}${v.map((a, i) => `<text x="${X(i)}" y="172" text-anchor="middle">${a[0]}</text>`).join('')}</svg>`;
  },

  /* 주별 출석: 세로 막대 0~7 */
  weeks(v) { return `<svg class="g wk4" data-v viewBox="0 0 330 176" role="img" aria-label="${v.map(a => `${a[0]} ${a[1]}일`).join(', ')}">${[0, 7].map(t => `<path class="tk" d="M24 ${140 - t * 16}H330"/><text class="m" x="14" y="${145 - t * 16}" text-anchor="end">${t}</text>`).join('')}${v.map((a, i) => { const h = a[1] * 16, x = 50 + i * 74; return `${a[1] ? `<path class="cl" style="--i:${i}" d="M${x} 140v-${h - 6}q0-6 6-6h28q6 0 6 6v${h - 6}z"/>` : ''}<text class="v" x="${x + 20}" y="${132 - h}" text-anchor="middle">${a[1]}</text>${i === 3 ? `<circle class="nd" cx="${x + 20}" cy="${140 - Math.max(h, 7) + 14}" r="${a[1] ? 5 : 0}"/>` : ''}<text class="m" x="${x + 20}" y="163" text-anchor="middle">${a[0]}</text>` }).join('')}</svg>` }
};
