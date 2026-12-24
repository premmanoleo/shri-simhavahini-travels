"""Drawing helpers for the site's original artwork (SVG strings)."""
import math, random

_id = [0]
def uid(p="g"):
    _id[0] += 1
    return f"{p}{_id[0]}"

class Art:
    def __init__(s, w, h, seed=1):
        s.w, s.h, s.defs, s.out, s.r = w, h, [], [], random.Random(seed)
    def add(s, *x): s.out += x
    def lin(s, stops, x1=0, y1=0, x2=0, y2=1, user=False):
        i = uid(); u = ' gradientUnits="userSpaceOnUse"' if user else ""
        s.defs.append(f'<linearGradient id="{i}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"{u}>' + s._st(stops) + "</linearGradient>")
        return f"url(#{i})"
    def rad(s, stops):
        i = uid(); s.defs.append(f'<radialGradient id="{i}">' + s._st(stops) + "</radialGradient>")
        return f"url(#{i})"
    def _st(s, stops):
        n = len(stops); o = ""
        for k, c in enumerate(stops):
            if isinstance(c, str): c = (k / max(1, n - 1), c)
            op = f' stop-opacity="{c[2]}"' if len(c) > 2 else ""
            o += f'<stop offset="{c[0]}" stop-color="{c[1]}"{op}/>'
        return o
    def blur(s, v):
        i = uid("b"); s.defs.append(f'<filter id="{i}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="{v}"/></filter>')
        return f'filter="url(#{i})"'
    def clip(s, d):
        i = uid("c"); s.defs.append(f'<clipPath id="{i}"><path d="{d}"/></clipPath>')
        return f'clip-path="url(#{i})"'
    def sky(s, *stops): s.add(f'<rect width="{s.w}" height="{s.h}" fill="{s.lin(stops)}"/>')
    def glow(s, x, y, r, c, o=1, ry=None):
        s.add(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{ry or r}" fill="{s.rad([(0,c,o),(.35,c,o*.45),(1,c,0)])}"/>')
    def sun(s, x, y, r, c="#fff3cf", g="#ffc766", gr=6):
        s.glow(x, y, r * gr, g, .8); s.add(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>')
    def stars(s, n, ymax):
        for _ in range(n):
            s.add(f'<circle cx="{s.r.uniform(0,s.w):.0f}" cy="{s.r.uniform(0,ymax):.0f}" r="{s.r.uniform(.5,1.6):.1f}" fill="#fff" opacity="{s.r.uniform(.3,.95):.2f}"/>')
    def mist(s, y, h, c="#fff", o=.6, b=22):
        f = s.blur(b)
        for k in range(5):
            s.add(f'<ellipse cx="{s.r.uniform(0,s.w):.0f}" cy="{y+s.r.uniform(-h/3,h/3):.0f}" rx="{s.w*s.r.uniform(.3,.6):.0f}" ry="{h/2:.0f}" fill="{c}" opacity="{o*s.r.uniform(.5,1):.2f}" {f}/>')
    def cloud(s, x, y, w, c="#fff", o=.8, shade="#d98a5a"):
        f = s.blur(w / 38)
        for k in range(16):
            t = k / 15; px = x - w / 2 + w * t; r = w * .13 * math.sin(math.pi * (t * .86 + .07)) * s.r.uniform(.7, 1.3) + 3
            s.add(f'<ellipse cx="{px:.0f}" cy="{y-r*.45:.0f}" rx="{r*1.35:.0f}" ry="{r:.0f}" fill="{s.lin([(0,c,o),(1,shade,o*.5)])}" {f}/>')
    def pts(s, y, amp, rough=.55, n=7, peaks=None):
        a = [s.r.uniform(-1, 1), s.r.uniform(-1, 1)]; d = 1
        if peaks: a = peaks[:]; d = .35
        for _ in range(n if not peaks else 6):
            b = []
            for i in range(len(a) - 1): b += [a[i], (a[i] + a[i+1]) / 2 + s.r.uniform(-d, d)]
            a = b + [a[-1]]; d *= rough
        return [(-20 + (s.w + 40) * i / (len(a) - 1), y - v * amp) for i, v in enumerate(a)]
    def ridge(s, y, amp, top, bot, rough=.5, peaks=None, light=None, bottom=None):
        p = s.pts(y, amp, rough, 7, peaks); yb = bottom or s.h
        d = "M" + "L".join(f"{x:.1f} {q:.1f}" for x, q in p); full = f"{d}L{s.w+20} {yb}L-20 {yb}Z"
        t = min(q for _, q in p)
        s.add(f'<path d="{full}" fill="{s.lin([top,bot],0,t,0,min(yb,t+amp*2.6+90),True)}"/>')
        if light:   # sunlit facets on slopes that face the light
            o = ""
            for (x1, y1), (x2, y2) in zip(p, p[1:]):
                if y2 > y1: o += f"M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}L{x2-(y2-y1)*.5:.1f} {y2+amp*.5:.1f}L{x1-6:.1f} {y1+amp*.35:.1f}Z"
            s.add(f'<path d="{o}" fill="{light}" opacity=".3" {s.blur(1.2)}/>')
        return p
    def hill(s, x0, y0, cx, cy, x1, y1): return f"M{x0} {y0}Q{cx} {cy} {x1} {y1}"
    def tea(s, x0, y0, cx, cy, x1, y1, c1, c2, rows=16, gap=9):
        d = s.hill(x0, y0, cx, cy, x1, y1); full = f"{d}L{x1} {s.h}L{x0} {s.h}Z"; c = s.clip(full)
        s.add(f'<path d="{full}" fill="{s.lin([c1,c2])}"/><g {c}>')
        yy = 0
        for k in range(rows):
            g = gap * (1 + k * .13); yy += g; j = s.r.uniform(-14, 14)
            p = s.hill(x0, y0 + yy, cx + j, cy + yy * 1.12, x1, y1 + yy)
            s.add(f'<path d="{p}" fill="none" stroke="#0d2413" stroke-opacity=".55" stroke-width="{g*.5:.1f}" transform="translate(0 {g*.32:.1f})"/>',
                  f'<path d="{p}" fill="none" stroke="{c1}" stroke-width="{g*.55:.1f}" stroke-linecap="round" stroke-dasharray="{g*.5:.1f} {g*.62:.1f}" stroke-dashoffset="{s.r.uniform(0,9):.0f}"/>',
                  f'<path d="{p}" fill="none" stroke="#e8ef9a" stroke-opacity=".34" stroke-width="{g*.2:.1f}" stroke-linecap="round" stroke-dasharray="{g*.35:.1f} {g*.77:.1f}" transform="translate(0 {-g*.16:.1f})"/>')
        s.add("</g>")
    def pine(s, x, y, h, c="#0e2a26", o=1):
        w = h * .3; d = f"M{x} {y-h}"; n = 8; L = []; R = []
        for k in range(1, n + 1):
            yy = y - h + h * .94 * k / n; ww = w * (k / n) ** .85 * s.r.uniform(.85, 1.12)
            L.append(f"L{x-ww:.1f} {yy:.1f}L{x-ww*.5:.1f} {yy-h*.02:.1f}"); R.append(f"L{x+ww*.5:.1f} {yy-h*.02:.1f}L{x+ww:.1f} {yy:.1f}")
        s.add(f'<path d="{d}{"".join(L)}L{x} {y}{"".join(reversed(R))}Z" fill="{c}" opacity="{o}"/>')
    def tree(s, x, y, r, c, hi, n=26):
        s.add(f'<path d="M{x-r*.07} {y}L{x-r*.04} {y-r}L{x+r*.04} {y-r}L{x+r*.07} {y}Z" fill="#1c130c"/>')
        for k in range(n):
            a = s.r.uniform(0, 6.28); q = r * math.sqrt(s.r.random()) * .75
            px, py = x + q * math.cos(a), y - r * 1.35 + q * math.sin(a) * .72
            s.add(f'<circle cx="{px:.1f}" cy="{py:.1f}" r="{r*s.r.uniform(.16,.3):.1f}" fill="{hi if (px-x)*.6-(py-(y-r*1.35))>r*.25 else c}"/>')
    def palm(s, x, y, h, lean=.15, c="#0c1a16", hi=None):
        tx, ty = x + h * lean, y - h; w = h * .022
        s.add(f'<path d="M{x-w*1.5:.1f} {y}Q{x+h*lean*.2:.1f} {y-h*.55:.1f} {tx-w*.6:.1f} {ty:.1f}L{tx+w*.6:.1f} {ty:.1f}Q{x+h*lean*.2+w*2.4:.1f} {y-h*.5:.1f} {x+w*1.7:.1f} {y}Z" fill="{c}"/>')
        for k in range(13):
            a = math.radians(-200 + 220 * k / 12 + s.r.uniform(-7, 7)); L = h * s.r.uniform(.3, .4)
            ex, ey = tx + math.cos(a) * L, ty + math.sin(a) * L * .62 + L * .42; mx, my = tx + math.cos(a) * L * .6, ty + math.sin(a) * L * .85
            col = hi if hi and k % 3 == 0 else c; o = ""
            for j in range(1, 20):
                t = j / 19; bx = (1-t)**2*tx + 2*t*(1-t)*mx + t*t*ex; by = (1-t)**2*ty + 2*t*(1-t)*my + t*t*ey
                dx, dy = 2*(1-t)*(mx-tx)+2*t*(ex-mx), 2*(1-t)*(my-ty)+2*t*(ey-my); m = math.hypot(dx, dy) or 1; q = L * .2 * math.sin(math.pi * min(1, t*.8+.12))
                for sg in (1, -1): o += f"M{bx:.1f} {by:.1f}l{(dx/m*.7 - sg*dy/m*.6)*q:.1f} {(dy/m*.7 + sg*dx/m*.6)*q + q*.45:.1f}"
            s.add(f'<path d="M{tx:.1f} {ty:.1f}Q{mx:.1f} {my:.1f} {ex:.1f} {ey:.1f}{o}" fill="none" stroke="{col}" stroke-width="{max(.9,h*.006):.1f}" stroke-linecap="round"/>')
    def water(s, y, top, bot, glint="#ffe2a0", gx=None, n=150, spread=60):
        s.add(f'<rect x="0" y="{y}" width="{s.w}" height="{s.h-y}" fill="{s.lin([top,bot])}"/>')
        for _ in range(n):
            t = s.r.random() ** 1.5; yy = y + 3 + (s.h - y) * t; ww = 8 + 55 * t
            x = s.r.gauss(gx, spread * (.4 + t * 1.6)) if gx is not None and s.r.random() < .72 else s.r.uniform(0, s.w)
            s.add(f'<ellipse cx="{x:.0f}" cy="{yy:.1f}" rx="{ww*s.r.uniform(.3,.9):.0f}" ry="{.7+1.8*t:.1f}" fill="{glint}" opacity="{s.r.uniform(.12,.6):.2f}"/>')
    def reflect(s, y, body, o=.4, squash=.8, b=1.6):
        s.add(f'<g transform="translate(0 {y*(1+squash):.1f}) scale(1 {-squash})" opacity="{o}" {s.blur(b)}>{body}</g>')
    def grab(s, fn):
        k = len(s.out); fn(); g = "".join(s.out[k:]); return g
    def gopuram(s, cx, base, w, h, tiers=7, pal=("#e2b35a","#c4573f","#3e8f8a","#e8d9b5","#7a4d8c"), stone="#cda66a", dark="#3a2417", light="#ffe9b8", lit=True):
        bh = h * .17; r = s.r; top = .46
        s.add(f'<rect x="{cx-w/2:.1f}" y="{base-bh:.1f}" width="{w:.1f}" height="{bh:.1f}" fill="{s.lin([stone,dark])}"/>')
        n = 9
        for k in range(n):
            x = cx - w/2 + w*(k+.5)/n
            if abs(k - n//2) > 0: s.add(f'<rect x="{x-w*.016:.1f}" y="{base-bh*.86:.1f}" width="{w*.032:.1f}" height="{bh*.86:.1f}" fill="{light}" opacity=".4"/>', f'<rect x="{x+w*.02:.1f}" y="{base-bh*.7:.1f}" width="{w*.03:.1f}" height="{bh*.55:.1f}" fill="{dark}" opacity=".7"/>')
        dw = w * .15; s.add(f'<path d="M{cx-dw/2:.1f} {base}V{base-bh*.78:.1f}H{cx+dw/2:.1f}V{base}Z" fill="{"#ffcf6b" if lit else dark}"/>', f'<path d="M{cx-dw*.32:.1f} {base}V{base-bh*.62:.1f}H{cx+dw*.32:.1f}V{base}Z" fill="{dark}" opacity=".55"/>')
        y = base - bh; hs = [1 - .055 * k for k in range(tiers)]; tot = sum(hs); body = h * .67
        for k in range(tiers):
            f0 = 1 - (1 - top) * (k / tiers) ** .9; tw = w * f0 * .95; th = body * hs[k] / tot; yt = y - th
            w2 = w * (1 - (1 - top) * ((k + 1) / tiers) ** .9) * .95
            s.add(f'<path d="M{cx-tw/2:.1f} {y:.1f}L{cx-w2/2:.1f} {yt:.1f}H{cx+w2/2:.1f}L{cx+tw/2:.1f} {y:.1f}Z" fill="{s.lin([stone,dark])}"/>')
            m = max(7, int(17 - k)) | 1; iw = w2 * .98 / m
            for j in range(m):
                x = cx - w2 * .49 + iw * j; c = pal[(j * 2 + k + r.randrange(2)) % len(pal)]; mid = j == m // 2; hh = th * (.62 if j % 2 else .74)
                if mid: s.add(f'<rect x="{x-iw*.1:.1f}" y="{y-th*.72:.1f}" width="{iw*1.2:.1f}" height="{th*.72:.1f}" fill="{"#ffd47a" if lit else dark}"/>', f'<rect x="{x+iw*.25:.1f}" y="{y-th*.55:.1f}" width="{iw*.5:.1f}" height="{th*.55:.1f}" fill="{dark}" opacity=".6"/>'); continue
                s.add(f'<path d="M{x+iw*.1:.1f} {y-th*.08:.1f}V{y-hh*.8:.1f}Q{x+iw*.5:.1f} {y-hh*1.25:.1f} {x+iw*.9:.1f} {y-hh*.8:.1f}V{y-th*.08:.1f}Z" fill="{c}"/>',
                      f'<circle cx="{x+iw*.5:.1f}" cy="{y-hh*.68:.1f}" r="{iw*.15:.1f}" fill="{light}"/>', f'<path d="M{x+iw*.28:.1f} {y-th*.12:.1f}L{x+iw*.5:.1f} {y-hh*.6:.1f}L{x+iw*.72:.1f} {y-th*.12:.1f}Z" fill="{pal[(j+k*3)%len(pal)]}" stroke="{dark}" stroke-width=".4"/>')
            s.add(f'<rect x="{cx-w2*.53:.1f}" y="{yt-th*.03:.1f}" width="{w2*1.06:.1f}" height="{th*.15:.1f}" rx="1" fill="{light}"/>', f'<rect x="{cx-w2*.52:.1f}" y="{yt+th*.12:.1f}" width="{w2*1.04:.1f}" height="{th*.07:.1f}" fill="{dark}" opacity=".65"/>')
            y = yt
        rw = w * top; rh = h * .1
        s.add(f'<path d="M{cx-rw*.47:.1f} {y:.1f}C{cx-rw*.62:.1f} {y-rh*.5:.1f} {cx-rw*.5:.1f} {y-rh:.1f} {cx-rw*.36:.1f} {y-rh:.1f}H{cx+rw*.36:.1f}C{cx+rw*.5:.1f} {y-rh:.1f} {cx+rw*.62:.1f} {y-rh*.5:.1f} {cx+rw*.47:.1f} {y:.1f}Z" fill="{s.lin([light,pal[0],dark])}"/>')
        for k in range(7):
            x = cx - rw*.34 + rw*.68*k/6; s.add(f'<path d="M{x-rw*.05:.1f} {y-rh*.05:.1f}Q{x:.1f} {y-rh*1.0:.1f} {x+rw*.05:.1f} {y-rh*.05:.1f}Z" fill="{pal[k%len(pal)]}" opacity=".75"/>')
            q = h * .013; s.add(f'<path d="M{x-q*.5:.1f} {y-rh:.1f}Q{x-q*1.5:.1f} {y-rh-q*1.7:.1f} {x-q*.3:.1f} {y-rh-q*2.3:.1f}L{x:.1f} {y-rh-q*4.4:.1f}L{x+q*.3:.1f} {y-rh-q*2.3:.1f}Q{x+q*1.5:.1f} {y-rh-q*1.7:.1f} {x+q*.5:.1f} {y-rh:.1f}Z" fill="#ffd873"/>')
        s.add(f'<path d="M{cx-w/2:.1f} {base}V{base-bh:.1f}L{cx-rw*.5:.1f} {y-rh:.1f}H{cx+rw*.5:.1f}L{cx+w/2:.1f} {base-bh:.1f}V{base}Z" fill="{s.lin([(0,"#180b1c",.6),(.45,"#180b1c",.05),(.75,"#ffdf9a",.12),(1,"#ffcf80",.3)],0,0,1,0)}"/>')
    def birds(s, x, y, n=6, c="#1b1420"):
        for _ in range(n):
            a, b, z = x + s.r.uniform(-60, 60), y + s.r.uniform(-26, 26), s.r.uniform(4, 8)
            s.add(f'<path d="M{a-z:.0f} {b-z*.4:.0f}Q{a-z*.4:.0f} {b-z*.7:.0f} {a:.0f} {b:.0f}Q{a+z*.4:.0f} {b-z*.7:.0f} {a+z:.0f} {b-z*.4:.0f}" fill="none" stroke="{c}" stroke-width="1.5"/>')
    def svg(s, vig=.45):
        g, n = uid("v"), uid("n")
        s.defs.append(f'<radialGradient id="{g}" cx=".5" cy=".42" r=".78"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#07040a" stop-opacity="{vig}"/></radialGradient>')
        s.defs.append(f'<filter id="{n}"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .9 -.25"/></filter>')
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s.w} {s.h}" width="{s.w}" height="{s.h}"><defs>{"".join(s.defs)}</defs>{"".join(s.out)}'
                f'<rect width="{s.w}" height="{s.h}" fill="url(#{g})"/><rect width="{s.w}" height="{s.h}" filter="url(#{n})" opacity=".13" style="mix-blend-mode:overlay"/></svg>')
