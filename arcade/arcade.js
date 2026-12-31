/* 이음수산 어(魚)락실 — 게임을 한눈에 보여 주는 진열장.
 * 자사몰(아임웹)에서는 어락실 메뉴(/113)의 글 목록 자리에 들어가고, 혼자서도 열린다(arcade/index.html).
 * 새 게임은 아래 G 맨 끝에 한 줄 더하고, t/번호.webp(600×315) 그림을 넣으면 된다.
 * 되돌리려면 dogam/dogam.js 맨 위의 ARCADE 를 false 로 바꾼다. */
(function () {
  'use strict';
  if (window.__ieumArcade) return; window.__ieumArcade = 1;
  var ME = document.currentScript.src, BASE = ME.replace(/[^/]*$/, ''), ROOT = BASE.replace(/arcade\/$/, '');
  var MALL = /(^|\.)ieumfish\.co\.kr$/.test(location.hostname);
  // 갈래: h 손맛 · t 머리 · e 눈과 기억 · s 이야기와 추리 · m 소리와 박자
  var KIND = [['', '모두'], ['h', '손맛'], ['t', '머리 쓰기'], ['e', '눈과 기억'], ['s', '이야기와 추리'], ['m', '소리와 박자']];
  var G = [
    [1, 'e', '생선 짝꿍 찾기', '이음수산 생선 12종의 짝을 찾아요'],
    [2, 'e', '반반 생선 짝맞추기', '반으로 갈라진 생선의 머리와 꼬리를 이어요'],
    [3, 'e', '회접시 짝맞추기', '이 회는 어떤 생선일까요?'],
    [4, 't', '생선 삼총사', '같은 생선 세 마리를 한 줄로 모으면 팡!'],
    [5, 't', '수심 이어달리기', '얕은 바다부터 깊은 바다까지 차례로 이어 달려요'],
    [6, 'h', '이상한 낚시', '내려가고, 걸고, 튀어 오른 생선을 쓱!'],
    [7, 'h', '팔딱팔딱 이음수산', '끌었다 놓으면 생선이 팔딱! 도마까지 가요'],
    [8, 'e', '받침 물고기 낚기', '받침에 물고기가 숨은 글자만 톡!'],
    [9, 't', '가시 바르기', '맨 위 가시부터 하나씩 쏙!'],
    [10, 'h', '속풀이 매운탕', '짜증 나는 말을 산산조각 내서 팔팔 끓여요'],
    [11, 's', '나는 무슨 생선일까', '질문 몇 개로 나와 닮은 생선을 찾아요'],
    [12, 't', '새벽 위판장 경매', '상인 셋의 속을 읽고 가장 많이 남겨요'],
    [13, 'h', '생강 꼬질을 잡아라', '몰래 따라가다 뒤돌아보면 멈춰요'],
    [14, 'h', '피쉬게임', '작살로 대표생선 12종을 잡는 90초'],
    [15, 'h', '전어 굽기', '석쇠를 흔들어 노릇노릇 뒤집어요'],
    [16, 's', '몇 번 만에 홍어가 될까', '밴댕이로 태어나 홍어가 될 때까지'],
    [17, 'h', '회 한 접시', '포를 뜨고 썰어 모둠회 한 접시를 담아요'],
    [18, 't', '손가락 경매', '건너편 손을 읽고 딱 하나 높게!'],
    [19, 't', '택배 상자 채우기', '회 접시로 상자를 빈틈없이 채워요'],
    [20, 'h', '눈대중 저울', '올리고 썰어서 주문 무게를 딱!'],
    [21, 'm', '봉인 딱지', '박에 맞춰 딱지를 탁!'],
    [22, 's', '뻥치는 사람들', '진짜 아는 사람은 하나뿐이에요'],
    [23, 'h', '갯벌 낙지', '밀물이 오기 전에 낙지 구멍만 골라 파요'],
    [24, 't', '물때 뱃길', '밀물과 썰물을 읽고 어장까지 가요'],
    [25, 'h', '등대지기', '등대 빛으로 배를 암초에서 구해요'],
    [26, 't', '그물 깁기', '엉킨 매듭을 옮겨 줄을 펴요'],
    [27, 't', '테트라포드 쌓기', '비탈을 덮어 파도 세 번을 버텨요'],
    [28, 'e', '어군 탐지기', '음파를 쏴 물고기 떼를 찾아요'],
    [29, 'm', '바다 소리 받아쓰기', '바다 소리를 듣고 그대로 눌러요'],
    [30, 't', '그물코 잇기', '먹실 한 가닥으로 모든 줄을 이어요'],
    [31, 'h', '갈매기 쫓기', '내려앉기 직전에 딱!'],
    [32, 'h', '낚싯줄 당기기', '끊어질 듯 팽팽하게 버텨요'],
    [33, 'e', '회전 경매', '자리 바꾸는 상자를 눈으로 쫓아요'],
    [34, 'e', '똑같은 생선 찾기', '점 하나까지 똑같은 두 마리를 찾아요'],
    [35, 't', '물고기 도미노', '먹는 차례를 정해 한 마리만 남겨요'],
    [36, 'h', '외줄 자전거 배달', '넘어지는 반대쪽을 눌러 버텨요'],
    [37, 'h', '문어 다리 여덟 개', '멈추기 직전에 눌러 여덟 다리를 살려요'],
    [38, 'e', '같은 배 두 번 금지', '아직 안 누른 배만 눌러요'],
    [39, 'h', '한 숨 잠수', '하나만 더 딸까, 올라갈까?'],
    [40, 'h', '날치 활공', '누르면 내리꽂고, 떼면 날아요'],
    [41, 's', '말 없는 손님', '끄덕임만 보고 찾는 생선을 알아내요'],
    [42, 'h', '먹물 붓글씨', '먹물로 상어를 한 바퀴 에워싸요'],
    [43, 'e', '보면 멈추는 문어', '불을 끄면 다가와요. 어느 돌이 움직였을까요?'],
    [44, 's', '생선 한 마리의 하루', '갈림길마다 고르는 이야기, 결말은 스무 개'],
    [45, 'h', '비늘 벗기기', '결을 거슬러 밀면 우수수!'],
    [46, 'h', '파도 줄넘기', '작은 파도는 톡, 큰 파도는 꾹!'],
    [47, 't', '밀물 모래성', '둑과 물길로 모래성을 지켜요'],
    [48, 't', '소라 속 미로', '소라를 돌려 속에 든 진주를 꺼내요'],
    [49, 's', '생선 이름 짓기', '이상한 생선에게 이름을 지어 줘요'],
    [50, 'h', '생선가게 잔치', '지난 게임이 몇 초씩 튀어나와요'],
    [51, 'h', '두 마리 몰기', '왼손은 피하고 오른손은 먹어요'],
    [52, 'h', '파도 타는 광어', '누르면 내려가고, 떼면 치솟아요'],
    [53, 'h', '고등어 떼 지휘', '고등어 떼를 뭉치고 흩으며 이끌어요'],
    [54, 't', '간판 불 고치기', '가장 짧은 전선으로 간판을 켜요'],
    [55, 's', '소문난 생선', '바뀐 말을 되짚어 처음 말을 찾아요'],
    [56, 'h', '미끌미끌 뱀장어', '양손으로 번갈아 쥐고 달려요'],
    [57, 'h', '복어 풍선', '부풀렸다 놓으면 휙! 높이 날아요'],
    [58, 'h', '시장 골목 달리기', '“잠깐만요!”는 아껴 외쳐요'],
    [59, 't', '그림자 생선', '그림자를 겹쳐 생선을 불러내요'],
    [60, 'e', '서리 창문', '조금만 닦고 뒤의 생선을 맞혀요'],
    [61, 'h', '거꾸로 그물', '내 버릇을 읽는 어부를 속여요'],
    [62, 't', '접으면 바다', '지도를 접어 먼 섬을 한자리에 모아요'],
    [63, 'm', '숨은 박자', '물결 속 박자를 찾아 노를 저어요'],
    [64, 'h', '닻 던지기', '누르면 돌고, 떼면 날아가요'],
    [65, 'h', '물수제비', '닿는 순간 톡. 몇 번이나 튕길까요?'],
    [66, 'h', '도마 위의 광어', '칼 든 문어에게 살금살금 다가가요'],
    [67, 'h', '얼음 땡', '얼음을 튕겨 상자 칸에 쏙 넣어요'],
    [68, 'e', '랩 한 장', '접시를 눈으로 재고 랩을 당겨 끊어요'],
    [69, 'h', '간장 한 방울', '금까지만. 세워도 몇 방울 더 떨어져요'],
    [70, 't', '점수가 이상해', '무엇이 점수인지 직접 알아내요']
  ];
  var KEY = 'ieum-arcade', st = { seen: {}, last: 0 };
  try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && o.seen) st = o; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function find(n) { for (var i = 0; i < G.length; i++) if (G[i][0] === n) return G[i]; return null; }
  function url(n) { return ROOT + (n === 1 ? '' : n + '/'); }

  var CSS = '@FF@' +
    ':host{all:initial;display:block;--sea:#5fa3da;--deep:#17365c;--red:#ff6b57;--line:#dbe6ef;--dim:#5b6d82;font-family:montserrat,"Noto Sans Korean","Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif;color:var(--deep);-webkit-text-size-adjust:100%}' +
    '*{box-sizing:border-box}[hidden]{display:none!important}button,a{font:inherit;color:inherit;-webkit-tap-highlight-color:transparent}' +
    '.w{max-width:1240px;margin:0 auto;padding:26px 14px 34px;word-break:keep-all}' +
    '.h{display:flex;align-items:flex-end;justify-content:space-between;gap:14px 20px;flex-wrap:wrap}' +
    'h1{margin:0;font:400 58px/1 "ieumGasi",sans-serif;letter-spacing:-.01em}h1 span{font:700 21px/1 serif;color:var(--sea);margin:0 3px;vertical-align:.55em}' +
    '.sub{margin:9px 0 0;font-size:15px;line-height:1.5;color:var(--dim)}.sub b{color:var(--deep);font-weight:700}' +
    '.any{border:0;border-radius:10px;background:var(--red);color:#fff;font-size:17px;font-weight:700;padding:14px 22px;cursor:pointer;white-space:nowrap}.any:hover{background:#ec5744}' +
    '.k{display:flex;gap:7px;margin:20px 0 14px;overflow-x:auto;scrollbar-width:none;padding:3px}.k::-webkit-scrollbar{display:none}' +
    '.k button{flex:none;border:1.5px solid var(--line);background:#fff;border-radius:99px;padding:8px 15px;font-size:15px;font-weight:600;cursor:pointer}.k button[aria-pressed=true]{background:var(--deep);border-color:var(--deep);color:#fff}' +
    '.g{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:14px 11px;grid-auto-flow:dense}' +
    '.c{position:relative;display:block;text-decoration:none;border:0;background:none;padding:0;text-align:left;cursor:pointer;min-width:0}' +
    '.p{position:relative;display:block;aspect-ratio:600/315;border-radius:8px;overflow:hidden;background:#e4edf5;box-shadow:0 0 0 1px rgba(23,54,92,.12);transition:transform .16s ease-out,box-shadow .16s ease-out}.p img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.n{display:flex;gap:6px;align-items:baseline;margin-top:7px;font-size:14px;line-height:1.35;font-weight:600}.n i{flex:none;font-style:normal;font-weight:700;font-size:12.5px;color:var(--sea)}.n span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.d{display:none}.seen .p:after{content:"해 봄";position:absolute;right:6px;top:6px;background:#fff;color:var(--deep);font-size:11.5px;font-weight:700;line-height:1;padding:5px 7px;border-radius:99px;box-shadow:0 0 0 1px rgba(23,54,92,.2)}' +
    '.new .n i{color:var(--red)}' +
    '@media(hover:hover){.c:hover .p{transform:translateY(-3px) scale(1.025);box-shadow:0 0 0 2px var(--sea),0 9px 20px rgba(23,54,92,.22);z-index:1}}' +
    'button:focus-visible,a:focus-visible{outline:3px solid var(--red);outline-offset:3px;border-radius:8px}' +
    '.r{display:block;margin-top:1px;font-size:12.5px;line-height:1.35;color:var(--dim);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.r b{color:var(--red);font-weight:700}.r:empty{display:none}.r.e{color:#c2452f;font-weight:600}' +
    '@media(max-width:1000px){.g{grid-template-columns:repeat(4,minmax(0,1fr))}}' +
    '@media(max-width:640px){.w{padding:18px 12px 26px}h1{font-size:46px}.any{width:100%}.k{margin:14px -12px 12px;padding:3px 12px}.g{grid-template-columns:repeat(2,minmax(0,1fr));gap:13px 9px}.n{font-size:14px}}' +
    '.v{position:fixed;inset:0;z-index:2147483000;background:#0d1b2e;display:flex;flex-direction:column}' +
    '.b{flex:none;display:flex;align-items:center;gap:8px;padding:calc(7px + env(safe-area-inset-top,0px)) max(8px,env(safe-area-inset-right,0px)) 7px max(14px,env(safe-area-inset-left,0px));color:#fff}.b strong{flex:1;min-width:0;font-size:16px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.b button,.b a{flex:none;border:0;border-radius:8px;background:rgba(255,255,255,.14);color:#fff;text-decoration:none;font-size:14.5px;font-weight:600;line-height:1;padding:11px 12px;cursor:pointer}.b .x{background:#fff;color:#0d1b2e}' +
    '.v iframe{flex:1;width:100%;min-height:0;border:0;background:#0d1b2e;display:block}' +
    '@media(max-width:460px){.b{gap:6px}.b a{display:none}.b button{padding:11px 10px;font-size:14px}}@media(prefers-reduced-motion:reduce){.p{transition:none}}';

  function mount(before, old) {
    var host = document.createElement('div'); host.id = 'ieum-arcade'; before.parentNode.insertBefore(host, before);
    // 글꼴은 그림자 안에서 불러오지 못해서 문서에 등록한다
    if (window.FontFace) try { var ff = new FontFace('ieumGasi', 'url(' + BASE + 'gasi.woff2)'); ff.load().then(function (f) { document.fonts.add(f); }).catch(function () {}); } catch (e) {}
    var R = host.attachShadow({ mode: 'open' }), kind = '', open = 0, pushed = false, keep = '';
    R.innerHTML = '<style>' + CSS.replace('@FF@', '') + '</style><div class="w"><div class="h"><div><h1>어<span>魚</span>락실</h1><p class="sub"></p></div><button class="any" type="button">아무거나 한 판</button></div><div class="k" role="group" aria-label="게임 갈래"></div><div class="g"></div></div><div class="v" role="dialog" aria-modal="true" hidden><div class="b"><strong></strong><button type="button" class="rk" hidden>순위</button><button type="button" class="nx">다른 게임</button><a target="_blank" rel="noopener">새 창</a><button type="button" class="x">닫기</button></div></div>';
    var $ = function (s) { return R.querySelector(s); }, view = $('.v');
    KIND.forEach(function (k) { var b = document.createElement('button'); b.type = 'button'; b.textContent = k[1] + ' ' + (k[0] ? G.filter(function (g) { return g[1] === k[0]; }).length : G.length); b.setAttribute('aria-pressed', k[0] === ''); b.onclick = function () { kind = k[0]; [].forEach.call($('.k').children, function (e) { e.setAttribute('aria-pressed', e === b); }); draw(); }; $('.k').appendChild(b); });
    function sub() { var n = G.filter(function (g) { return st.seen[g[0]]; }).length; $('.sub').innerHTML = '이상한 생선가게가 만든 게임 <b>' + G.length + '개</b>. ' + (n ? '그중 <b>' + n + '개</b>를 해 봤어요.' : '설치 없이 눌러서 바로 해요.'); }
    function draw() {
      var L = G.filter(function (g) { return !kind || g[1] === kind; }).reverse(), g = $('.g'); g.textContent = '';
      L.forEach(function (q, i) {
        var a = document.createElement('a'); a.className = 'c' + (i === 0 && !kind ? ' new' : '') + (st.seen[q[0]] ? ' seen' : ''); a.href = url(q[0]); a.title = q[3];
        a.innerHTML = '<span class="p"><img alt="" width="600" height="315" decoding="async"' + (i > 11 ? ' loading="lazy"' : '') + ' src="' + BASE + 't/' + q[0] + '.webp?v=3"></span><span class="n"><i></i><span></span></span><span class="d"></span><span class="r"></span>';
        var tag = a.querySelector('i'); if (a.classList.contains('new')) tag.textContent = '새 게임'; else tag.remove(); a.querySelector('.n span').textContent = q[2]; a.querySelector('.d').textContent = q[3];
        a.onclick = function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); play(q[0]); }; g.appendChild(a); first(a, q[0]);
      }); sub();
    }
    // 순위: rank/rank.js 가 서버와 이어져 있으면 게임마다 1등을 보여 준다
    var TOP = null, RK = null;   // TOP: 순위를 받아 온 뒤에만 채운다. 못 받아 왔을 때 '비었어요'라고 하지 않으려고
    function first(a, n) { var r = a.querySelector('.r'); if (!TOP || !RK) return; var t = TOP[n]; if (!t) { if (RK.has(n)) { r.textContent = '1등 자리가 비었어요'; r.classList.add('e'); } return; } r.innerHTML = '<b>1등</b> <span></span>'; r.lastChild.textContent = t[0] + ' · ' + RK.fmt(n, t[1]); }
    function tops() { if (RK && RK.on) RK.all().then(function (o) { TOP = o || {}; draw(); }).catch(function () {}); }
    (function () { var s = document.createElement('script'); s.src = ROOT + 'rank/rank.js'; s.onload = function () { RK = window.IeumRank; tops(); if (open) $('.rk').hidden = !(RK && RK.on && RK.has(open)); }; document.head.appendChild(s); })();
    $('.rk').onclick = function () { var f = view.querySelector('iframe'); if (f) f.contentWindow.postMessage({ ieum: 'rank' }, '*'); };
    function show(n) { var q = find(n); if (!q) return; var f = view.querySelector('iframe'); if (f) f.remove(); f = document.createElement('iframe'); f.title = q[2]; f.allow = 'autoplay; fullscreen; clipboard-write; web-share; accelerometer; gyroscope'; f.src = url(n); f.onload = function () { try { f.focus(); } catch (e) {} }; view.appendChild(f); view.querySelector('strong').textContent = q[2]; view.querySelector('a').href = url(n); $('.rk').hidden = !(RK && RK.on && RK.has(n)); if (!open) { keep = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden'; } view.hidden = false; open = n; st.seen[n] = 1; st.last = n; save(); }
    function hide() { if (!open) return; var f = view.querySelector('iframe'); if (f) f.remove(); view.hidden = true; document.documentElement.style.overflow = keep; var n = open; open = 0; draw(); tops(); var i = G.filter(function (g) { return !kind || g[1] === kind; }).reverse().map(function (g) { return g[0]; }).indexOf(n), c = $('.g').children[i]; if (c) c.focus({ preventScroll: true }); }
    // 주소 끝에 #탄 번호를 붙인다: 뒤로 가기로 닫히고, 그 주소를 보내면 그 게임이 바로 열린다
    function play(n) { var h = '#game' + n; if (open) history.replaceState(history.state, '', h); else { history.pushState(history.state, '', h); pushed = true; } show(n); }
    function close() { if (pushed) { pushed = false; history.back(); } else { history.replaceState(history.state, '', location.pathname + location.search); hide(); } }
    function sync() { var m = /^#game(\d+)$/.exec(location.hash); if (m && find(+m[1])) { if (open !== +m[1]) show(+m[1]); } else { pushed = false; hide(); } }
    function any() { var L = G.filter(function (g) { return (!kind || g[1] === kind) && g[0] !== open; }), N = L.filter(function (g) { return !st.seen[g[0]]; }); if (N.length) L = N; play(L[Math.floor(Math.random() * L.length)][0]); }
    $('.any').onclick = any; $('.nx').onclick = any; $('.x').onclick = close; window.addEventListener('popstate', sync); window.addEventListener('hashchange', sync); document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) close(); });
    if (old) old.style.display = 'none';
    draw(); sync();
  }
  function go() {
    var at = document.getElementById('ieum-arcade-here'); if (at) return mount(at, null);
    if (!MALL) return;
    // 글 보기·글쓰기 화면은 건드리지 않는다
    if (/bmode=/.test(location.search)) return;
    var a = document.querySelector('main .board, .inside .board, [doz_type=widget] [class*=board]'), w = a && a.closest('[doz_type=widget]'); if (w) mount(w, w);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
