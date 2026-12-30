/* 이음수산 어락실 순위 — 게임마다 한 줄로 불러 쓴다. 게임 속 규칙은 건드리지 않고,
 * 끝난 화면(자랑하기 단추가 보일 때)에서 그 게임이 남긴 최고 기록을 읽어 순위에 올린다.
 * API 가 비어 있으면 아무것도 하지 않는다. 서버 코드는 server.gs */
(function () {
  'use strict';
  if (window.IeumRank) return;
  var API = 'https://script.google.com/macros/s/AKfycbxGXbj_iWWaskkE8-pRC_BTL5v_RrlCS6RhCdmM0f3vfSSgXVYcyog-wpQlQFvA_Lwp/exec';
  var me = document.currentScript, ROOT = me ? me.src.replace(/rank\/[^/]*$/, '') : '';
  if (window.__rankApi) API = window.__rankApi;
  function J(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function T(id) { var e = document.getElementById(id); return e ? e.textContent : ''; }
  function N(s) { var m = /-?[\d,]+(\.\d+)?/.exec(s || ''); return m ? +m[0].replace(/,/g, '') : null; }
  function sum(a, f) { return (a || []).reduce(function (s, v) { return s + (v == null ? 0 : f ? f(v) : +v || 0); }, 0); }
  function num(v) { return (Math.round(v * 10) / 10).toLocaleString('ko-KR'); }
  // [단위, 기록 읽는 법, 보여 주는 법, 작을수록 좋은가]
  var C = {
    1: ['초', function () { return J('ieum-memory1-best-full'); }, 0, 1], 2: ['초', function () { return J('ieum-halffish-best'); }, 0, 1], 3: ['초', function () { return J('ieum-plate-best'); }, 0, 1], 4: ['점', function () { return J('ieum-match3-best'); }],
    5: ['', function () { var o = J('ieum-depth-best'); return o ? o.hits * 10000 + Math.max(1, o.sec) : null; }, function (v) { return '부딪힘 ' + Math.floor(v / 10000) + '번 · ' + v % 10000 + '초'; }, 1],
    6: ['점', function () { var t = T('rGain'); return /합계/.test(t) ? N(t) : null; }],
    7: ['', function () { var s = N(T('fStars').replace('★', '')), f = /팔딱 (\d+)/.exec(T('fP')); return s && f ? s * 10000 - Math.min(9999, +f[1]) : null; }, function (v) { var s = Math.ceil(v / 10000); return '별 ' + s + ' · 팔딱 ' + (s * 10000 - v) + '번'; }],
    8: ['점', function () { return N(T('total')); }],
    9: ['', function () { var o = N(T('total')), d = 0; (T('plates').match(/떨어뜨림 \d+/g) || []).forEach(function (x) { d += N(x); }); return o ? o * 1000 - d : null; }, function (v) { var o = Math.ceil(v / 1000); return o + '접시 · 떨어뜨림 ' + (o * 1000 - v); }],
    10: ['', function () { return N(T('total')); }, function (v) { return '칼질 ' + num(v) + '번'; }],
    12: ['', function () { return N(T('fBig').replace('+', '')); }, function (v) { return (v > 0 ? '+' : '') + num(v) + '만 원'; }],
    13: ['', function () { var o = J('fish13best'); return o ? o.seen * 10000 + Math.max(1, o.sec) : null; }, function (v) { return '들킴 ' + Math.floor(v / 10000) + '번 · ' + v % 10000 + '초'; }, 1],
    16: ['번 만에', 0, 0, 1], 23: ['마리'], 24: ['별', function (o) { return sum(o.stars); }], 25: ['척'], 26: ['별', function (o) { return sum(o.stars); }], 27: ['점', function (o) { return sum(o.sc); }],
    28: ['', function (o) { return sum(o.stars) * 1000 - sum(o.best); }, function (v) { var s = Math.ceil(v / 1000); return '별 ' + s + ' · 음파 ' + (s * 1000 - v) + '번'; }], 29: ['소리'],
    30: ['', function (o) { return sum(o.stars) * 1000 - sum(o.best); }, function (v) { var s = Math.ceil(v / 1000); return '별 ' + s + ' · 실수 ' + (s * 1000 - v) + '번'; }], 31: ['점', function (o) { return sum(o.sc); }],
    32: ['', function (o) { return sum(o.stars) * 10000 - Math.round(sum(o.best, function (b) { return b.t; }) * 10) / 10; }, function (v) { var s = Math.ceil(v / 10000); return '별 ' + s + ' · ' + num(s * 10000 - v) + '초'; }],
    33: ['판'], 34: ['장'], 35: ['별', function (o) { return sum(o.stars); }], 36: ['m'], 37: ['박수'], 38: ['척', function (o) { return o.far; }], 40: ['m'], 44: ['', function (o) { return Object.keys(o.got || {}).length; }, function (v) { return '결말 ' + v + '개'; }],
    46: ['번'], 47: ['', 0, function (v) { return '깃발 ' + num(v) + '개'; }], 48: ['', 0, function (v) { return '진주 ' + num(v) + '개'; }], 49: ['통'], 50: ['개'], 53: ['마리'], 54: ['', 0, function (v) { return '간판 ' + num(v) + '개'; }], 55: ['건'], 56: ['m'], 57: ['m'], 58: ['m'], 59: ['마리'], 61: ['번'], 62: ['장'], 63: ['곡'], 64: ['m'], 65: ['번'],
    66: ['점'],
    67: ['점'],
    68: ['점'],
    69: ['점'],
    70: ['점']
  }, KEYS = { 33: 'ieum-fish33-two', 64: 'ieum-fish64c' };
  function cfg(n) { return n === 11 ? null : C[n] || ['점']; }
  function fmt(n, v) { var c = cfg(n); return c && c[2] ? c[2](v) : num(v) + (c ? (c[0] === '박수' || c[0] === '별' ? ' ' : '') + c[0] : ''); }
  if (C[37]) C[37][2] = function (v) { return '박수 ' + num(v); };
  [24, 26, 35].forEach(function (n) { C[n][2] = function (v) { return '별 ' + v + '개'; }; });
  function read(n) { var c = cfg(n), v = null; if (!c) return null; try { if (n <= 13) v = c[1](); else { var o = J(KEYS[n] || 'ieum-fish' + n); if (o) v = c[1] ? c[1](o) : o.best; } } catch (e) {} v = v == null ? null : Math.round(+v * 10) / 10; return isFinite(v) && v !== null && (v > 0 || n === 12) ? v : null; }
  function better(n, a, b) { var c = cfg(n); return b == null || (c[3] ? a < b : a > b); }
  function get(q) { return fetch(API + '?' + q).then(function (r) { return r.json(); }); }
  function post(o) { return fetch(API, { method: 'POST', body: JSON.stringify(o) }).then(function (r) { return r.json(); }); }
  window.IeumRank = { on: !!API, fmt: fmt, has: function (n) { return !!cfg(n); }, all: function () { return get('a=all'); }, read: read };

  // ── 여기부터는 게임 안에서만 ──
  var here = ROOT && location.href.indexOf(ROOT) === 0 ? location.href.slice(ROOT.length).split(/[?#]/)[0] : null, gm = here === null ? null : /^(?:(\d+)\/)?(?:index\.html)?$/.exec(here);
  if (!API || !gm) return; var G = +(gm[1] || 1); if (!cfg(G) || /autotest/.test(location.hash)) return;
  var KEY = 'ieum-rank', my = J(KEY); if (!my || !my.id) my = { id: '', name: '', sent: {} };
  if (!my.id) { var a = new Uint32Array(2); try { crypto.getRandomValues(a); } catch (e) { a = [Math.random() * 4e9 >>> 0, Math.random() * 4e9 >>> 0]; } my.id = (a[0].toString(36) + a[1].toString(36) + 'fish0000').slice(0, 12); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(my)); } catch (e) {} }
  var btn = null, was = false, cur = null, R = null, busy = false;
  function best() { var v = cur, s = my.sent[G]; if (v == null) return s == null ? null : s; return better(G, v, s) ? v : s; }
  function el() { return document.getElementById('shareBtn') || document.getElementById('brag'); }
  function put(sb) { btn = document.createElement('button'); btn.type = 'button'; btn.id = 'ieumRankBtn'; var like = document.getElementById('homeBtn') || sb; btn.className = like.className; var p = sb.parentNode, row = /\b(row|row2|btns)\b/.test(p.className) ? p : null; btn.style.cssText = 'width:100%;font-family:"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;font-weight:700'; if (!row || getComputedStyle(row.parentNode).display.indexOf('flex') < 0) btn.style.marginTop = '8px'; (row || sb).insertAdjacentElement('afterend', btn); btn.onclick = function (e) { e.stopPropagation(); open(); }; }
  function label() { if (!btn) return; var s = my.sent[G]; btn.textContent = my.rank && my.rank[G] ? '지금 ' + my.rank[G] + '등 · 순위 보기' : cur != null && better(G, cur, s) ? '순위에 이름 올리기' : '순위 보기'; }
  setInterval(function () { var sb = el(), vis = !!(sb && sb.getClientRects().length); if (vis && !was) setTimeout(seen, 350); was = vis; }, 400);
  function seen() { var sb = el(); if (!sb) return; if (!btn) put(sb); var v = read(G); cur = v != null && better(G, v, G <= 12 ? cur : null) ? v : cur; label(); if (my.name && cur != null && better(G, cur, my.sent[G])) send(my.name).then(function () { label(); }).catch(function () {}); }
  function send(name) { var v = best(); if (v == null) return Promise.reject(0); return post({ g: G, s: v, n: name, i: my.id }).then(function (r) { if (r.e) return r; my.name = name; my.sent[G] = v; my.rank = my.rank || {}; if (r.me) my.rank[G] = r.me[0]; else delete my.rank[G]; save(); return r; }); }
  var CSS = ':host{all:initial}*{box-sizing:border-box}[hidden]{display:none!important}.b{position:fixed;inset:0;z-index:2147483000;background:rgba(10,22,38,.62);display:grid;place-items:center;padding:14px;font:500 16px/1.45 "Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;color:#17365c;word-break:keep-all;user-select:none;-webkit-user-select:none}.c{width:min(100%,360px);max-height:100%;background:#fff;border-radius:14px;display:flex;flex-direction:column;overflow:hidden}.h{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:14px 14px 10px 18px}h2{margin:0;font-size:20px;line-height:1.25}button{font:700 16px/1 inherit;font-family:inherit;border:0;border-radius:9px;cursor:pointer}.x{background:#e8eff6;color:#17365c;padding:10px 13px;font-size:15px}ol{list-style:none;margin:0;padding:0 18px;overflow-y:auto;flex:1;min-height:90px;touch-action:pan-y}li{display:grid;grid-template-columns:32px minmax(0,1fr) auto;gap:6px;padding:8px 0;border-bottom:1px solid #e3ebf3;align-items:baseline}li i{font-style:normal;font-weight:800;color:#5fa3da}li:nth-child(1) i{color:#ff6b57}li span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}li b{font-size:15px;font-variant-numeric:tabular-nums;text-align:right}li.me{background:#fff3cf;margin:0 -18px;padding-left:18px;padding-right:18px}.m{padding:20px 0;color:#5b6d82;text-align:center;display:block;border:0}form{padding:12px 18px 6px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px}form p{grid-column:1/-1;margin:0;font-weight:700}input{font:600 17px/1.2 inherit;font-family:inherit;color:#17365c;border:2px solid #c9d8e6;border-radius:9px;padding:11px 12px;min-width:0;width:100%;user-select:text;-webkit-user-select:text}input:focus{outline:0;border-color:#5fa3da}.s{background:#ff6b57;color:#fff;padding:0 18px}.s:disabled{opacity:.5}.t{margin:0;padding:4px 18px 15px;font-size:13.5px;color:#5b6d82}.t.e{color:#c8361f;font-weight:700}button:focus-visible{outline:3px solid #5fa3da;outline-offset:2px}';
  function open() {
    if (!R) { var h = document.createElement('div'); document.body.appendChild(h); R = h.attachShadow({ mode: 'open' }); R.innerHTML = '<style>' + CSS + '</style><div class="b" role="dialog" aria-modal="true"><div class="c"><div class="h"><h2></h2><button type="button" class="x">닫기</button></div><ol></ol><form><p></p><input maxlength="8" placeholder="이름 (여덟 자까지)" autocomplete="off" aria-label="순위에 올릴 이름"><button class="s">올리기</button></form><p class="t"></p></div></div>';
      var b = R.querySelector('.b'); b.onclick = function (e) { if (e.target === b) shut(); }; R.querySelector('.x').onclick = shut;
      ['pointerdown', 'pointerup', 'touchstart', 'mousedown', 'keydown', 'keyup', 'keypress'].forEach(function (k) { h.addEventListener(k, function (e) { e.stopPropagation(); if (k === 'keydown' && e.key === 'Escape') shut(); }); });
      R.querySelector('form').onsubmit = function (e) { e.preventDefault(); var n = R.querySelector('input').value.trim(); if (!n || busy) return; busy = true; R.querySelector('.s').disabled = true; note('올리는 중이에요'); send(n).then(function (r) { if (r.e) note(r.e, 1); else draw(r); }).catch(function () { note('올리지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.', 1); }).then(function () { busy = false; R.querySelector('.s').disabled = false; label(); }); }; }
    R.host.hidden = false; R.querySelector('.b').hidden = false; var t = document.title.split(/ [·|] /)[0].replace(/^\d+탄 /, ''); R.querySelector('h2').textContent = t + ' 순위'; R.querySelector('ol').innerHTML = '<li class="m">불러오는 중이에요</li>'; form(); note('');
    get('a=top&g=' + G + '&i=' + my.id).then(draw).catch(function () { R.querySelector('ol').innerHTML = '<li class="m">순위를 불러오지 못했어요.</li>'; });
  }
  function shut() { R.querySelector('.b').hidden = true; }
  function note(t, e) { var p = R.querySelector('.t'); p.textContent = t || (best() == null ? '한 판 하고 나면 이름을 올릴 수 있어요.' : '이름은 누구에게나 보여요. 별명으로 적어 주세요.'); p.className = 't' + (e ? ' e' : ''); }
  function form() { var v = best(), f = R.querySelector('form'); f.hidden = v == null; if (v == null) return; f.querySelector('p').textContent = '내 최고 기록 ' + fmt(G, v); f.querySelector('input').value = my.name; f.querySelector('.s').textContent = my.sent[G] === v ? '이름 바꾸기' : '올리기'; }
  function draw(r) { var o = R.querySelector('ol'); o.textContent = ''; if (!r.top || !r.top.length) { o.innerHTML = '<li class="m">아직 아무도 없어요. 첫 번째 이름이 되어 보세요.</li>'; } else { var row = function (k, n, s, m) { var l = document.createElement('li'); if (m) l.className = 'me'; l.innerHTML = '<i></i><span></span><b></b>'; l.children[0].textContent = k; l.children[1].textContent = n; l.children[2].textContent = fmt(G, s); o.appendChild(l); }; r.top.forEach(function (q, k) { row(k + 1, q[0], q[1], r.me && r.me[0] === k + 1); }); if (r.me && r.me[0] > r.top.length) row(r.me[0], r.me[2], r.me[1], 1); }
    if (r.me) { my.rank = my.rank || {}; my.rank[G] = r.me[0]; my.sent[G] = r.me[1]; save(); } form(); note(r.far ? '100등 안에 들면 이름이 보여요.' : r.me ? '지금 ' + r.me[0] + '등이에요.' : ''); label(); }
  window.IeumRank.open = open;
  window.addEventListener('message', function (e) { if (e.data && e.data.ieum === 'rank') open(); });
})();
