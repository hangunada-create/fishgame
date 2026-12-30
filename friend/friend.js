/* 이음수산 카카오톡 채널 친구추가
 * 1) 모든 화면: '문의' 버튼 바로 위에 '친구추가' 버튼
 * 2) 상품 상세(구매 버튼 아래)와 주문 완료 화면: 생강이 있는 안내 카드
 * 끄려면 아래 BUTTON / CARD 를 false 로 바꾼다. 문구는 TEXT 에서 고친다. */
(function () {
  'use strict';
  var BUTTON = true, CARD = true;
  var CHANNEL = '_qvhwxb';
  var TEXT = {
    button: '친구추가',
    title: '할인하는 날, 알려 드릴게요',
    body: '카톡 친구에게 소식을 보내 드려요.',
    doneTitle: '주문해 주셔서 고맙습니다',
    doneBody: '할인하는 날, 카톡으로 알려 드려요.',
    cta: '카톡 친구추가'
  };
  var HIDE_DAYS = 30; // 버튼을 누른 사람에게는 이 기간 동안 떠 있는 버튼을 숨긴다 (카드는 그대로)
  var KEY = 'ieum-friend-clicked';

  if (window.__ieumFriend) return;
  window.__ieumFriend = true;
  var BASE = (document.currentScript && document.currentScript.src.replace(/[^/]*$/, '')) || '';

  // 휴대폰은 바로 친구추가 화면으로. PC는 로그인 창부터 뜨므로 QR이 있는 채널 홈으로 보낸다.
  var mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  var URL_ = 'https://pf.kakao.com/' + CHANNEL + (mobile ? '/friend' : '');

  var ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M12 3C6.5 3 2 6.6 2 11c0 2.8 1.800 5.300 4.600 6.700L5.700 21c-.1.300.3.600.6.400l4-2.600c.6.100 1.100.100 1.700.100 5.500 0 10-3.500 10-7.900S17.500 3 12 3zm-1 4.200h2v2.800h2.800v2H13v2.800h-2V12H8.200v-2H11V7.200z"/></svg>';

  function recentlyClicked() {
    try { return Date.now() - Number(localStorage.getItem(KEY) || 0) < HIDE_DAYS * 864e5; } catch (e) { return false; }
  }
  function link(cls, label) {
    var a = document.createElement('a');
    a.className = cls; a.href = URL_; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', '이음수산 카카오톡 채널 친구추가');
    a.innerHTML = ICON + '<span></span>';
    a.lastChild.textContent = label;
    a.addEventListener('click', function () {
      try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
      setTimeout(function () { var f = document.querySelector('.ieum-fr-btn'); if (f) f.remove(); }, 600);
    });
    return a;
  }

  function addCss() {
    var s = document.createElement('style');
    s.textContent =
      'a.ieum-fr-btn,a.ieum-fr-cta{display:inline-flex;align-items:center;justify-content:center;gap:6px;background:#fee500;color:#191919!important;font-weight:700;text-decoration:none!important;white-space:nowrap;box-sizing:border-box}' +
      'a.ieum-fr-btn{position:fixed;right:32px;bottom:90px;z-index:999;height:48px;padding:0 16px;border-radius:24px;font-size:16px;line-height:1;box-shadow:0 2px 8px rgba(0,0,0,.18)}' +
      'a.ieum-fr-btn:focus-visible,a.ieum-fr-cta:focus-visible{outline:3px solid #1c3a63;outline-offset:2px}' +
      '.ieum-fr-card{display:flex;align-items:center;gap:14px;clear:both;margin:16px 0;padding:14px;border-radius:12px;background:#e6f2fc;color:#1c2b3f;box-sizing:border-box;text-align:left}' +
      '.ieum-fr-card img{flex:none;width:76px;height:76px;border-radius:10px;object-fit:cover;margin:0}' +
      '.ieum-fr-card div{flex:1;min-width:0}' +
      '.ieum-fr-card b{display:block;font-size:17px;line-height:1.35;font-weight:700;word-break:keep-all}' +
      '.ieum-fr-card p{margin:3px 0 10px;font-size:14px;line-height:1.5;word-break:keep-all}' +
      'a.ieum-fr-cta{height:40px;padding:0 16px;border-radius:8px;font-size:14px;line-height:1}' +
      '.ieum-fr-card.done{max-width:560px;margin:24px auto}' +
      '@media print{.ieum-fr-btn,.ieum-fr-card{display:none!important}}';
    document.head.appendChild(s);
  }

  // '문의' 버튼은 화면 크기에 따라 자리가 달라지므로, 그 위에 맞춰 따라간다.
  function floating() {
    if (!BUTTON || recentlyClicked()) return;
    var b = link('ieum-fr-btn', TEXT.button);
    document.body.appendChild(b);
    function place() {
      var k = document.getElementById('kakao-talk-channel-chat-button');
      if (!k) return;
      if (!k.offsetHeight) return;
      // 아임웹이 PC 화면을 축소(zoom)해 그리므로 화면 좌표 대신 CSS 값으로 계산한다.
      var c = getComputedStyle(k);
      b.style.right = c.right;
      b.style.bottom = (parseFloat(c.bottom) || 32) + k.offsetHeight + 10 + 'px';
    }
    place();
    window.addEventListener('resize', place);
    [500, 1500, 4000].forEach(function (t) { setTimeout(place, t); });
  }

  function card() {
    if (!CARD) return;
    var done = /^\/shop_payment_complete\/?$/.test(location.pathname);
    var form = document.getElementById('prod_goods_form');
    var spot = done ? document.querySelector('main') : form;
    if (!spot || document.querySelector('.ieum-fr-card')) return;
    var c = document.createElement('div');
    c.className = 'ieum-fr-card' + (done ? ' done' : '');
    var img = document.createElement('img');
    img.src = BASE + 'cat.webp'; img.alt = ''; img.width = 76; img.height = 76;
    img.onerror = function () { img.remove(); };
    var d = document.createElement('div'), t = document.createElement('b'), p = document.createElement('p');
    t.textContent = done ? TEXT.doneTitle : TEXT.title;
    p.textContent = done ? TEXT.doneBody : TEXT.body;
    d.appendChild(t); d.appendChild(p); d.appendChild(link('ieum-fr-cta', TEXT.cta));
    c.appendChild(img); c.appendChild(d);
    // 휴대폰에서는 긴 상세설명이 같은 상자 안에 있으므로 그 앞에 넣는다.
    var long = !done && form.querySelector('._categorize_mobile');
    if (long && long.offsetHeight) long.parentNode.insertBefore(c, long); else spot.appendChild(c);
  }

  function start() { addCss(); floating(); card(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
