/* 이음수산 어락실 순위 — 구글 앱스 스크립트에 통째로 붙여 넣는 코드.
 * 게임마다 100등까지 이 스크립트 안에 저장한다. 시트도, 다른 권한도 쓰지 않는다.
 * 이름을 지울 때는 맨 아래 '이름지우기'의 두 줄을 고치고 위쪽 실행 단추를 누른다. */
var LOW = { 1: 1, 2: 1, 3: 1, 5: 1, 13: 1, 16: 1 };   // 작을수록 좋은 게임
var NO = { 11: 1 };                                   // 순위가 없는 게임
var CAP = { 25: 30, 44: 20 };                          // 넘을 수 없는 값
var KEEP = 100, SHOW = 20;
var BAD = /(시발|씨발|씨바|ㅅㅂ|병신|ㅂㅅ|개새|새끼|지랄|좆|존나|섹스|보지|자지|창녀|느금|fuck|shit|sex)/i;

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.a === 'all') return out(all());
  var g = +p.g; if (!ok(g)) return out({ e: '없는 게임' });
  return out(view(g, load(g), String(p.i || '')));
}
function doPost(e) {
  var d; try { d = JSON.parse(e.postData.contents); } catch (x) { return out({ e: '읽지 못했어요' }); }
  var g = +d.g, s = Math.round(+d.s * 10) / 10, n = clean(d.n), i = String(d.i || '');
  if (!ok(g) || !isFinite(s) || Math.abs(s) > 1e8 || (CAP[g] && s > CAP[g]) || (s <= 0 && g !== 12) || !/^[a-z0-9]{8,16}$/.test(i)) return out({ e: '기록이 이상해요' });
  if (!n) return out({ e: '이름을 적어 주세요' });
  if (BAD.test(n.replace(/\s/g, ''))) return out({ e: '다른 이름으로 적어 주세요' });
  var lock = LockService.getScriptLock(); try { lock.waitLock(8000); } catch (x) { return out({ e: '잠시 뒤에 다시 올려 주세요' }); }
  try {
    var L = load(g), k = -1; for (var j = 0; j < L.length; j++) if (L[j][2] === i) k = j;
    if (k >= 0) { L[k][0] = n; if (better(g, s, L[k][1])) { L[k][1] = s; L[k][3] = now(); } } else L.push([n, s, i, now()]);
    L.sort(function (a, b) { return a[1] === b[1] ? a[3] - b[3] : better(g, a[1], b[1]) ? -1 : 1; });
    L = L.slice(0, KEEP); store().setProperty('g' + g, JSON.stringify(L)); CacheService.getScriptCache().remove('all');
    var v = view(g, L, i); if (!v.me) v.far = 1; return out(v);
  } finally { lock.releaseLock(); }
}
function store() { return PropertiesService.getScriptProperties(); }
function load(g) { try { return JSON.parse(store().getProperty('g' + g) || '[]'); } catch (x) { return []; } }
function ok(g) { return g >= 1 && g <= 999 && g % 1 === 0 && !NO[g]; }
function now() { return Math.floor(new Date().getTime() / 1000); }
function better(g, a, b) { return LOW[g] ? a < b : a > b; }
function clean(n) { return String(n || '').replace(/[<>&"'`\\\u0000-\u001f\u200b-\u200f\u2028-\u202e]/g, '').replace(/\s+/g, ' ').trim().slice(0, 8); }
function view(g, L, i) { var me = null; for (var j = 0; j < L.length; j++) if (i && L[j][2] === i) me = [j + 1, L[j][1], L[j][0]]; return { g: g, n: L.length, top: L.slice(0, SHOW).map(function (r) { return [r[0], r[1]]; }), me: me }; }
function all() { var c = CacheService.getScriptCache(), h = c.get('all'); if (h) return JSON.parse(h); var P = store().getProperties(), o = {}; for (var k in P) if (/^g\d+$/.test(k)) { try { var L = JSON.parse(P[k]); if (L[0]) o[k.slice(1)] = [L[0][0], L[0][1]]; } catch (x) {} } c.put('all', JSON.stringify(o), 300); return o; }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* 이름을 순위에서 지울 때 */
function 이름지우기() {
  var 게임 = 64;            // 몇 탄
  var 이름 = '지울이름';     // 순위에 보이는 그대로
  var L = load(게임).filter(function (r) { return r[0] !== 이름; });
  store().setProperty('g' + 게임, JSON.stringify(L)); CacheService.getScriptCache().remove('all');
}
