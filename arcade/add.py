#!/usr/bin/env python3
"""새 게임을 어락실과 순위에 한 번에 올린다. 저장소 맨 위에서 돌린다.
  python3 arcade/add.py 66 h '게임 이름' '한 줄 설명' 대표그림.png [단위]
    갈래: h 손맛, t 머리, e 눈, s 이야기, m 소리 (arcade.js 의 KIND)
  python3 arcade/add.py --check     빠진 것이 있는지만 본다
작을수록 좋은 기록이면 rank/server.gs 의 LOW 도 고쳐 다시 배포해야 한다."""
import re, sys, os
A, R = 'arcade/arcade.js', 'rank/rank.js'
rd = lambda f: open(f, encoding='utf-8').read()
def wr(f, s): open(f, 'w', encoding='utf-8').write(s)
def games(): return [(int(n), t) for n, t in re.findall(r"^    \[(\d+), '\w', '((?:[^'\\\\]|\\\\.)*)'", rd(A), re.M)]
def page(n): return 'index.html' if n == 1 else '%d/index.html' % n
def check():
    G, bad = games(), []
    have = {n for n, _ in G}
    for d in os.listdir('.'):
        if d.isdigit() and int(d) not in have: bad.append('%s: 어락실 목록에 없음' % d)
    for n, t in G:
        h = rd(page(n)) if os.path.exists(page(n)) else ''
        if not h: bad.append('%d %s: 게임 파일 없음' % (n, t))
        elif n != 11 and 'rank/rank.js' not in h: bad.append('%d %s: 순위가 안 붙음' % (n, t))
        if not os.path.exists('arcade/t/%d.webp' % n): bad.append('%d %s: 대표 그림 없음' % (n, t))
        if re.search(r'<title>[^<]*\d+탄', h): bad.append('%d %s: 제목에 번호' % (n, t))
    print('\n'.join(bad) or '게임 %d개 모두 이상 없음' % len(G)); return not bad
def add(n, kind, name, line, png, unit=None):
    from PIL import Image
    n = int(n); s = rd(A); q = lambda x: x.replace("'", "\\'")
    if n not in {g for g, _ in games()}:
        i = s.index('\n  ];', s.index('    [65, ')); s = s[:i] + ",\n    [%d, '%s', '%s', '%s']" % (n, kind, q(name), q(line)) + s[i:]; wr(A, s)
    Image.open(png).convert('RGB').resize((600, 315), Image.LANCZOS).save('arcade/t/%d.webp' % n, quality=84)
    h = rd(page(n))
    if 'rank/rank.js' not in h: i = h.rindex('</body>') if '</body>' in h else len(h); wr(page(n), h[:i] + '<script src="../rank/rank.js" defer></script>\n' + h[i:])
    r = rd(R)
    if unit and not re.search(r'[\s{]%d: ' % n, r[:r.index('KEYS')]): wr(R, r.replace('\n  }, KEYS', ",\n    %d: ['%s']\n  }, KEYS" % (n, q(unit)), 1))
if __name__ == '__main__':
    if '--check' not in sys.argv: add(*sys.argv[1:])
    sys.exit(0 if check() else 1)
