"""The 14 destination posters, 600 x 800."""
import math
from kit import Art
W, H = 600, 800
def A(seed): return Art(W, H, seed)

def ooty():
    a = A(3); a.sky("#274b6b", (.3, "#7fa3a8"), (.5, "#f6cf94"), "#f3b26a"); a.sun(430, 250, 30)
    a.cloud(150, 150, 260, o=.75, shade="#e6a779"); a.cloud(470, 120, 170, o=.5, shade="#e6a779")
    a.ridge(320, 60, "#6d8fa0", "#c9b79a"); a.mist(370, 50, "#ffe3ba", .7); a.ridge(385, 45, "#3f6e72", "#8fae8a", light="#ffd98f"); a.mist(425, 36, "#ffe9c6", .6)
    # viaduct and the Nilgiri toy train
    y = 432; a.add(f'<rect x="-10" y="{y}" width="620" height="9" fill="#8d7a63"/>')
    for x in range(10, 620, 46): a.add(f'<path d="M{x} {y+8}h13v70h-13z" fill="#6c5a49"/><path d="M{x+13} {y+30}Q{x+29} {y+2} {x+46} {y+30}V{y+8}H{x+13}Z" fill="#7d6a56"/>')
    a.add('<g>')
    for k in range(4):
        x = 118 + k * 74; a.add(f'<rect x="{x}" y="{y-32}" width="70" height="28" rx="3" fill="{a.lin(["#3f7fc4","#1f4a86"])}"/><rect x="{x}" y="{y-17}" width="70" height="4" fill="#f3e3bd"/><rect x="{x-1}" y="{y-36}" width="72" height="5" rx="2" fill="#efe4cc"/>')
        for j in range(5): a.add(f'<rect x="{x+5+j*13}" y="{y-28}" width="9" height="9" fill="#ffe6a3"/>')
        for j in (12, 24, 48, 60): a.add(f'<circle cx="{x+j}" cy="{y-3}" r="4" fill="#1a1a1f"/>')
    x = 416; a.add(f'<rect x="{x}" y="{y-38}" width="24" height="34" fill="#1f3f6d"/><rect x="{x-2}" y="{y-42}" width="28" height="5" fill="#14243c"/><rect x="{x+24}" y="{y-28}" width="46" height="21" rx="9" fill="{a.lin(["#4b6b94","#16233a"])}"/><path d="M{x+54} {y-28}l-3-17h13l-3 17z" fill="#14202f"/><path d="M{x+68} {y-6}l14 5h-20z" fill="#c4463a"/>')
    for j, r in ((8, 6), (24, 6), (40, 6), (58, 5)): a.add(f'<circle cx="{x+j}" cy="{y-4}" r="{r}" fill="#121218" stroke="#c0a26a"/>')
    a.add('</g>'); f = a.blur(5)
    for k in range(13): a.add(f'<circle cx="{472-k*17}" cy="{380-k*7+a.r.uniform(-6,6):.0f}" r="{9+k*2.3:.0f}" fill="#fff6e6" opacity="{.8-k*.05:.2f}" {f}/>')
    a.tea(-20, 520, 170, 400, 420, 620, "#5d9a45", "#22502c", 15, 8); a.tea(180, 640, 460, 430, 640, 520, "#74ab48", "#1d4a29", 18, 9)
    for x, y, r in ((60, 520, 34), (110, 508, 26), (520, 545, 36), (470, 545, 24)): a.tree(x, y, r, "#1d4a30", "#7da24a")
    a.tea(-20, 660, 260, 560, 640, 760, "#6fa53f", "#143a20", 14, 12); return a

def kotagiri():
    a = A(12); a.sky("#1d2b52", (.28, "#8a5f86"), (.46, "#f0916a"), (.58, "#ffd58c"), "#ffd58c"); a.sun(300, 372, 34, gr=8)
    for k in range(9):
        t = math.radians(-160 + k * 17.5); a.add(f'<path d="M300 372L{300+900*math.cos(t):.0f} {372+900*math.sin(t):.0f}L{300+900*math.cos(t+.07):.0f} {372+900*math.sin(t+.07):.0f}Z" fill="#ffe2a0" opacity=".09"/>')
    a.cloud(120, 170, 300, "#ffc9a0", .5, "#7a4a78"); a.cloud(500, 130, 260, "#ffc9a0", .4, "#7a4a78")
    a.ridge(400, 40, "#b0708a", "#f6b483"); a.mist(440, 60, "#ffdcab", .9, 18)
    a.ridge(430, 130, "#5b4470", "#d58a7c", peaks=[-.3, 0, .1, .9, 1.5, .5, .1, -.1, .2], light="#ffc07a"); a.mist(500, 80, "#ffd9b0", .9, 20)
    a.ridge(500, 90, "#33305c", "#a5677c", peaks=[1.2, .8, .2, -.2, -.3, 0, .5, 1, 1.3], light="#f29a6a"); a.mist(570, 80, "#f7c3a4", .8, 20)
    a.ridge(610, 70, "#1b2242", "#1a1a33", peaks=[.9, .7, .5, .1, -.4, -.6, -.7, -.7, -.8])
    a.add('<g stroke="#0d1024" stroke-width="3" fill="#0d1024">'); 
    for k in range(9): a.add(f'<path d="M{20+k*24} {548+k*5}v-26"/>')
    a.add('<path d="M14 526L216 566M14 536L216 576" fill="none"/><path d="M118 545c-3-22 0-34 6-36c7 2 9 16 6 38z"/><circle cx="124" cy="502" r="6"/><path d="M141 548c-3-20 0-32 6-34c7 2 9 15 6 37z"/><circle cx="147" cy="507" r="5.500"/></g>')
    for x in (470, 505, 545, 580): a.pine(x, 720, a.r.uniform(90, 160), "#0c1226")
    a.birds(400, 260, 7); return a

def kodaikanal():
    a = A(8); a.sky("#173a4a", (.25, "#5d97a0"), (.5, "#f2dcb0"), "#f7e2b4"); a.sun(210, 262, 26, g="#ffe0a0"); a.cloud(430, 150, 280, o=.7, shade="#a9c4bf")
    def land():
        a.ridge(335, 70, "#5f939b", "#bcd0bb", bottom=432); a.mist(385, 40, "#fff3d6", .8, 14); a.ridge(385, 40, "#2f6a68", "#7fa88c", bottom=432, light="#ffe39c"); a.mist(415, 22, "#fff3d6", .7, 10)
        for k in range(44): a.pine(k * 14.2 + a.r.uniform(-5, 5), 434, a.r.uniform(38, 84) * (1.25 if k < 9 or k > 34 else .8), a.r.choice(["#123f3c", "#1a4c44", "#0d3230", "#2a5d45"]))
        a.add('<path d="M388 434v-30l26-18l26 18v30z" fill="#8c3b2c"/><path d="M380 406l34-24l34 24z" fill="#54211c"/><path d="M398 414h11v11h-11zM420 414h11v11h-11z" fill="#ffd77e"/>')
    g = a.grab(land); a.water(432, "#7fb0a6", "#0c2f36", "#fff0c0", 210, 130, 40); a.reflect(432, g, .55, .85, 2.4)
    for _ in range(50): a.add(f'<rect x="{a.r.uniform(-20,600):.0f}" y="{a.r.uniform(440,720):.0f}" width="{a.r.uniform(30,130):.0f}" height="1.300" fill="#e9f5e2" opacity=".22"/>')
    a.add('<g transform="translate(300 556)"><path d="M-62 0Q0 30 66-2Q56 24 0 26Q-48 25-62 0Z" fill="#7a2f22"/><path d="M-62 0Q0 30 66-2L62 3Q0 33-58 5Z" fill="#f0c56b"/><path d="M-12 6c-4-28 0-36 7-38c8 2 9 14 7 38z" fill="#17303a"/><circle cx="-5" cy="-37" r="6" fill="#40261c"/><path d="M14 6c-4-24 0-32 6-34c8 2 9 12 7 34z" fill="#c8513a"/><circle cx="21" cy="-33" r="5.500" fill="#40261c"/><path d="M-5-16L-52 26" stroke="#e8cf9c" stroke-width="3"/><path d="M-60 36Q0 48 62 34" stroke="#fff" stroke-opacity=".5" fill="none" stroke-width="2"/></g>')
    for x, h in ((20, 420), (74, 330), (560, 450), (600, 380), (510, 270)): a.pine(x, 800, h, "#08201f")
    return a

def net(a, x, y, k, c="#150d14", o=1):
    P = lambda u, v: f"{x+u*k:.1f} {y+v*k:.1f}"
    a.add(f'<g fill="none" stroke="{c}" stroke-linecap="round" opacity="{o}">')
    cs = [(-190, 150), (150, 138), (-120, 205), (95, 200)]
    for u, v in cs: a.add(f'<path d="M{P(0,0)}Q{P(u*.95,v*.12)} {P(u,v)}" stroke-width="{4.2*k:.1f}"/>')
    # net mesh sagging between the four rib tips
    for i in range(23):
        t = i / 22; l = (cs[0][0] + (cs[2][0]-cs[0][0])*t, cs[0][1] + (cs[2][1]-cs[0][1])*t); r = (cs[1][0] + (cs[3][0]-cs[1][0])*t, cs[1][1] + (cs[3][1]-cs[1][1])*t)
        a.add(f'<path d="M{P(*l)}Q{P((l[0]+r[0])/2,(l[1]+r[1])/2+130)} {P(*r)}" stroke-width="{.8*k:.2f}" stroke-opacity=".75"/>')
    for i in range(31):
        t = i / 30; q = lambda A, B, m: ((1-t)**2*A[0]+2*t*(1-t)*(A[0]+B[0])/2+t*t*B[0], (1-t)**2*A[1]+2*t*(1-t)*((A[1]+B[1])/2+m)+t*t*B[1])
        p, r = q(cs[0], cs[1], 130), q(cs[2], cs[3], 130); a.add(f'<path d="M{P(*p)}L{P(*r)}" stroke-width="{.8*k:.2f}" stroke-opacity=".75"/>')
    a.add(f'<path d="M{P(0,0)}L{P(205,330)}M{P(-4,4)}L{P(160,335)}" stroke-width="{7*k:.1f}"/><path d="M{P(0,0)}L{P(330,215)}M{P(0,0)}L{P(300,260)}M{P(205,330)}L{P(330,215)}" stroke-width="{2.4*k:.1f}"/>')
    for i in range(5): a.add(f'<ellipse cx="{x+(262+i*17)*k:.1f}" cy="{y+(238+i*4)*k:.1f}" rx="{7*k:.1f}" ry="{9*k:.1f}" fill="{c}"/>')
    a.add(f'<path d="M{P(90,335)}H{x+420*k:.1f}M{P(110,350)}H{x+420*k:.1f}" stroke-width="{6*k:.1f}"/>')
    for i in range(8): a.add(f'<path d="M{P(105+i*42,300)}V{y+440*k:.1f}" stroke-width="{4.5*k:.1f}"/>')
    a.add('</g>')

def kochi():
    a = A(5); a.sky("#3a1d4e", (.22, "#a23a5b"), (.42, "#f0743f"), (.56, "#ffc35c"), "#ffc35c"); a.sun(205, 395, 46, "#fff0c0", "#ffb03c", 7)
    a.cloud(120, 190, 330, "#ff9a62", .6, "#7c2a58"); a.cloud(480, 130, 280, "#ff8a5c", .45, "#6a2456"); a.cloud(420, 300, 240, "#ffc27a", .5, "#c9505a")
    a.ridge(462, 10, "#7e3a4c", "#a5503f", bottom=470); a.water(466, "#f59a4b", "#3b1638", "#ffe19a", 205, 260, 36)
    net(a, 118, 300, .5, "#4a1c34", .85); net(a, 285, 175, .98)
    a.add('<g fill="#160b14"><path d="M60 592Q130 622 214 588Q200 616 134 618Q82 617 60 592Z"/><path d="M118 602c-3-24 0-34 7-36c7 2 9 14 7 36z"/><circle cx="125" cy="561" r="6"/><path d="M128 580l52-46" stroke="#160b14" stroke-width="3"/></g>'); a.birds(330, 120, 8); return a

def alleppey():
    a = A(21); a.sky("#154a5c", (.25, "#4fa3a0"), (.46, "#ffe0a0"), "#ffd183"); a.sun(330, 300, 30, g="#ffd37a"); a.cloud(140, 130, 280, o=.75, shade="#f0b988"); a.cloud(480, 180, 200, o=.6, shade="#f0b988")
    def land():
        a.ridge(415, 16, "#2f6f58", "#1c4d40", bottom=438)
        for k in range(16): a.palm(k * 41 - 10, 436, a.r.uniform(70, 130), a.r.uniform(-.2, .25), a.r.choice(["#134538", "#1c5744", "#0f3a30"]), "#5f9a4d")
    g = a.grab(land); a.water(436, "#8ec5a8", "#0a3138", "#fff0b8", 330, 170, 40); a.reflect(436, g, .5, .7, 2.2)
    def boat():
        a.add(f'<path d="M66 520Q110 566 160 570H440Q510 566 560 500Q540 540 470 548H170Q110 548 66 520Z" fill="{a.lin(["#6b3a1e","#1f0f0a"])}"/><path d="M66 520Q110 552 170 552H470Q536 544 560 500" fill="none" stroke="#e0a94f" stroke-width="3"/><path d="M560 500q10-16 4-30q-10 12-8 32z" fill="#3a1c10"/>')
        roof = "M138 548V486Q140 440 196 434H398Q452 440 462 486V548Z"; c = a.clip(roof); a.add(f'<path d="{roof}" fill="{a.lin(["#f0c983","#b77a3c","#6d3f1e"])}"/><g {c}>')
        for k in range(48): a.add(f'<path d="M{136+k*7} 430q-7 60 0 120" stroke="#7a4a22" stroke-opacity=".45" fill="none"/>')
        for k in range(12): a.add(f'<path d="M130 {440+k*9}H470" stroke="#fff0c4" stroke-opacity=".22"/>')
        a.add('</g>')
        for x in (166, 226, 286, 346): a.add(f'<path d="M{x} 540v-42q0-16 21-16t21 16v42z" fill="#2a140c"/><path d="M{x+4} 537v-38q0-13 17-13t17 13v38z" fill="#ffd57c"/><path d="M{x+21} 486v51M{x+4} 512h34" stroke="#5c3018" stroke-width="2"/>')
        a.add('<path d="M402 548v-54h52v54z" fill="#2a140c" opacity=".75"/><path d="M394 440q52-10 94 26l-8 6q-36-28-84-20z" fill="#c98f4a"/><path d="M480 470v70M430 470v74" stroke="#4d2a16" stroke-width="4"/><path d="M428 544c-2-22 0-30 6-32c7 2 8 12 6 32z" fill="#efe6d2"/><circle cx="434" cy="506" r="6" fill="#3c2417"/>')
    b = a.grab(boat); a.reflect(568, b, .4, .7, 2.6); a.add('<path d="M80 576Q300 596 530 572" stroke="#fff5cf" stroke-opacity=".6" stroke-width="3" fill="none"/>')
    a.palm(28, 800, 640, .1, "#06201f", "#1f5a3f"); a.palm(596, 800, 560, -.1, "#06201f", "#1f5a3f"); return a

def varkala():
    a = A(9); a.sky("#2b2f6b", (.25, "#a45284"), (.45, "#ff8f63"), (.56, "#ffd58a"), "#ffd58a"); a.sun(170, 392, 36, gr=7); a.cloud(180, 210, 340, "#ffab7d", .55, "#7a3a7c"); a.cloud(420, 130, 240, "#ff9a7d", .4, "#5d3278")
    a.water(436, "#f7a56c", "#1d3a63", "#ffe6a8", 170, 200, 40)
    for k in range(6):
        y = 560 + k * 24; a.add(f'<path d="M-20 {y}Q{90+k*12} {y-20} {200+k*8} {y+4}T{430-k*26} {y+20}" fill="none" stroke="#fff4e2" stroke-width="{3+k*1.300:.1f}" stroke-opacity="{.45+k*.07:.2f}" stroke-linecap="round"/>')
    a.add(f'<path d="M-20 720Q160 660 330 640L620 600V820H-20Z" fill="{a.lin(["#e6b078","#7c4a3a"])}"/><path d="M-20 712Q160 652 330 634" stroke="#fff8ea" stroke-width="7" fill="none" opacity=".8"/>')
    cl = "M620 250Q520 262 452 282Q404 296 392 312Q404 350 384 392Q392 440 356 486Q362 540 316 588Q310 620 296 646L620 660Z"; c = a.clip(cl)
    a.add(f'<path d="{cl}" fill="{a.lin(["#e8743f","#a83e2c","#5a1f25"])}"/><g {c}>')
    for k in range(46):
        x = 300 + a.r.uniform(0, 310); a.add(f'<path d="M{x:.0f} {a.r.uniform(280,420):.0f}q{a.r.uniform(-14,10):.0f} 80 {a.r.uniform(-26,6):.0f} {a.r.uniform(120,260):.0f}" stroke="{a.r.choice(["#ffb070","#5e1f22","#5e1f22","#f58a50"])}" stroke-opacity=".5" stroke-width="{a.r.uniform(1.5,7):.1f}" fill="none"/>')
    for k in range(5): a.add(f'<path d="M280 {360+k*56}Q450 {340+k*52} 620 {356+k*54}" stroke="#ffd09a" stroke-opacity=".22" stroke-width="5" fill="none"/>')
    a.add('</g>')
    for k in range(60): a.add(f'<ellipse cx="{392+k*3.9:.0f}" cy="{310-k*1.02+a.r.uniform(-5,7):.0f}" rx="{a.r.uniform(7,15):.0f}" ry="{a.r.uniform(6,12):.0f}" fill="{a.r.choice(["#245236","#17402d","#4d7a3b"])}"/>')
    for x, y, h, l in ((430, 300, 130, -.16), (470, 290, 170, -.1), (516, 278, 140, .12), (560, 268, 190, -.08)): a.palm(x, y, h, l, "#0e2a24", "#3f7346")
    for x, y in ((486, 268), (530, 256), (574, 248)): a.add(f'<path d="M{x-18} {y+14}v-16h36v16z" fill="#ffdf94"/><path d="M{x-24} {y}l24-15l24 15z" fill="#6d2f22"/>'); a.glow(x, y + 6, 30, "#ffcf70", .5)
    a.add('<g fill="#2a1626"><path d="M150 676c-3-20 0-28 6-30c6 2 7 10 5 30z"/><circle cx="156" cy="641" r="5"/><path d="M170 674c-3-18 0-26 5-28c6 2 7 10 5 28z"/><circle cx="175" cy="641" r="4.500"/></g>'); return a

def madikeri():
    a = A(14); a.sky("#8fb7a6", (.3, "#eadfae"), "#f7e3ae"); a.sun(440, 110, 24, g="#ffe9a8"); a.ridge(190, 60, "#5d9484", "#b9cda0"); a.mist(240, 50, "#fff7da", .8); a.ridge(235, 40, "#2f6b56", "#5f8d5e", light="#ffe89a")
    for k in range(70): a.tree(a.r.uniform(-10, 610), a.r.uniform(270, 330), a.r.uniform(16, 32), a.r.choice(["#17472f", "#1f5a36", "#123a2a"]), a.r.choice(["#5f9440", "#8db24c"]), 9)
    a.add(f'<path d="M-20 300Q80 290 170 312L420 306Q520 290 620 300V660H-20Z" fill="{a.lin(["#3b4038","#14201d"])}"/>')
    for _ in range(170):
        x, y = a.r.uniform(-10, 600), a.r.uniform(306, 610); w = a.r.uniform(18, 58); a.add(f'<path d="M{x:.0f} {y:.0f}l{w:.0f} {a.r.uniform(-8,4):.0f}l{a.r.uniform(4,14):.0f} {a.r.uniform(12,34):.0f}l{-w*.9:.0f} {a.r.uniform(2,10):.0f}z" fill="{a.r.choice(["#59604f","#262e29","#1a2320","#757a5f","#30493a"])}" opacity=".75"/>')
    f = a.blur(1.3); f2 = a.blur(9); a.add(f'<path d="M176 306Q290 296 410 306Q440 440 476 610H120Q150 440 176 306Z" fill="#eaf6f1" opacity=".55" {f2}/><g {f} fill="none" stroke-linecap="round">')
    for _ in range(210):
        t = a.r.random(); x0 = 182 + t * 222; x1 = 130 + t * 336 + a.r.uniform(-10, 10); y0 = a.r.uniform(302, 480); q = (y0 - 302) / 306; xs = x0 + (x1 - x0) * q
        a.add(f'<path d="M{xs:.0f} {y0:.0f}Q{xs+(x1-xs)*.3+a.r.uniform(-9,9):.0f} {y0+(608-y0)*.5:.0f} {xs+(x1-xs)*a.r.uniform(.6,1):.0f} {min(612,y0+a.r.uniform(90,300)):.0f}" stroke="{a.r.choice(["#ffffff","#ffffff","#d5ebe6","#fff3cf"])}" stroke-opacity="{a.r.uniform(.45,.95):.2f}" stroke-width="{a.r.uniform(1.5,6.500):.1f}"/>')
    a.add('</g>'); a.water(606, "#7cb5a3", "#0b2a28", "#f4fff4", 300, 120, 110); a.mist(600, 60, "#ffffff", .8, 16)
    for sg, bx in ((1, -10), (-1, 610)):
        for k in range(18):
            y = 420 + k * 24; L = a.r.uniform(80, 190); a.add(f'<path d="M{bx} {y+70}Q{bx+sg*L*.5:.0f} {y-20} {bx+sg*L:.0f} {y+a.r.uniform(10,60):.0f}Q{bx+sg*L*.5:.0f} {y+24} {bx} {y+70}Z" fill="{a.r.choice(["#0f3323","#1a5130","#2f7038","#0a2419"])}"/>')
    return a

GOLD = ("#ffd978", "#e9a93c", "#fff0b8", "#c98422", "#f7c454")
def tirupati():
    a = A(4); a.sky("#16224c", (.25, "#6b4b7c"), (.45, "#f09a5f"), (.6, "#ffdb95"), "#ffdb95"); a.sun(300, 320, 60, "#fff4d2", "#ffc55f", 6); a.cloud(110, 170, 260, "#ffc190", .5, "#6b4480"); a.cloud(500, 190, 260, "#ffc190", .5, "#6b4480")
    a.ridge(380, 70, "#96607c", "#f0a977"); a.mist(430, 50, "#ffdcab", .8); a.ridge(440, 70, "#4c4468", "#b87666", light="#ffb870"); a.mist(490, 50, "#ffd7a5", .7); a.ridge(505, 45, "#28355a", "#4d3b56", light="#e89a62")
    a.gopuram(300, 610, 250, 400, 5, ("#fff6e0", "#f0dcb4", "#ffd978", "#fffaf0", "#e2bf7c"), "#f7e6c4", "#6a4526", "#fffaf0")
    a.glow(120, 560, 90, "#ffc65c", .5); a.glow(490, 560, 90, "#ffc65c", .5)
    for x in (104, 496): a.gopuram(x, 612, 104, 175, 3, GOLD, "#f3cf86", "#7c4c1e", "#fff2c4")
    a.add(f'<path d="M-10 610H610V820H-10Z" fill="{a.lin(["#8c5f4a","#1c1426"])}"/>')
    for k in range(9): y = 612 + k * k * 2.6; a.add(f'<path d="M{225-k*24} {y:.0f}H{375+k*24}V{y+3+k:.0f}H{225-k*24}Z" fill="#ffe0a5" opacity=".6"/>')
    for k in range(9):
        for sg in (-1, 1): x, y = 300 + sg * (86 + k * 25), 612 + k * k * 2.6; a.glow(x, y - 8, 15 + k * 2, "#ffc04a", .8); a.add(f'<path d="M{x-2} {y-4:.0f}q2-11 2-13q3 6 2 13z" fill="#fff6cf"/>')
    a.birds(420, 200, 6); return a

def tiruvannamalai():
    a = A(17); a.sky("#070b2a", (.35, "#1d2f6b"), (.62, "#6b4a86"), "#c9695f"); a.stars(130, 380); a.glow(455, 130, 150, "#dfe6ff", .5); a.add('<circle cx="455" cy="130" r="42" fill="#f6f1dc"/><circle cx="443" cy="120" r="8" fill="#ddd6bd" opacity=".6"/><circle cx="466" cy="142" r="11" fill="#ddd6bd" opacity=".5"/>')
    a.ridge(470, 230, "#2b2a5c", "#5b3a66", rough=.45, peaks=[-.5, -.2, .1, .55, 1.0, .6, .2, -.15, -.5], light="#8f7cc0")
    a.glow(300, 232, 150, "#ff9a2e", .95); a.glow(300, 226, 60, "#fff0b0", 1); a.add('<path d="M284 246Q276 218 297 188Q298 206 310 212Q322 224 316 246Z" fill="#ffd257"/><path d="M292 246Q290 228 300 212Q309 228 307 246Z" fill="#fff8dc"/>')
    a.mist(500, 60, "#b06a86", .5)
    a.gopuram(300, 610, 118, 190, 6, stone="#c09158"); a.gopuram(108, 625, 150, 262, 8); a.gopuram(492, 625, 150, 262, 8)
    a.add(f'<rect x="-10" y="606" width="620" height="34" fill="{a.lin(["#a8754a","#3d2136"])}"/>'); [a.add(f'<rect x="{k*20-6}" y="612" width="9" height="22" fill="#2a1430" opacity=".5"/>') for k in range(31)]
    a.add(f'<rect x="-10" y="638" width="620" height="170" fill="{a.lin(["#3a2342","#0b0a1e"])}"/>')
    for _ in range(120):
        x, y = a.r.uniform(0, 600), 646 + 150 * a.r.random() ** 1.3; s = 1 + (y - 640) / 70; a.add(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{s*3.5:.1f}" fill="#ffae3b" opacity=".28"/><circle cx="{x:.0f}" cy="{y:.0f}" r="{s:.1f}" fill="#ffe9a8"/>')
    return a

def pondicherry():
    a = A(23); a.sky("#3f8fc0", "#bfe3e6", "#ffe9c0"); a.cloud(470, 90, 200, o=.8, shade="#e6d2c0")
    a.add(f'<path d="M430 300h180v340H430z" fill="{a.lin(["#e9e2d4","#b9a995"])}"/><path d="M420 288h190v14H420z" fill="#fff"/>')
    for x in (460, 530): a.add(f'<path d="M{x} 470v-90q0-24 23-24t23 24v90z" fill="#4c86a0"/><path d="M{x+23} 356v114M{x} 400h46M{x} 435h46" stroke="#dbeef0" stroke-width="2.500"/>')
    a.add(f'<path d="M-10 150H430V648H-10Z" fill="{a.lin(["#ffc94f","#eda12e"])}"/><path d="M-10 138H442V158H-10ZM-10 392H438V406H-10Z" fill="#fffaf0"/><path d="M-10 158H430V170H-10ZM-10 406H430V414H-10Z" fill="#a9651d" opacity=".4"/><path d="M398 158h22v490h-22z" fill="#fff6e2"/><path d="M-10 118H432V138H-10Z" fill="#fff3d6"/>')
    for k in range(14): a.add(f'<path d="M{k*32-4} 138v-14q8-10 16 0v14z" fill="#e3a63c"/>')
    for x in (40, 164, 288):
        a.add(f'<path d="M{x-10} 376V232q0-44 46-44t46 44v144z" fill="#fffaf0"/><path d="M{x} 376V234q0-36 36-36t36 36v142z" fill="#234b5c"/>')
        for sg in (0, 36):
            a.add(f'<path d="M{x+sg+2} 374V240h32v134z" fill="#2e7f92"/>'); [a.add(f'<path d="M{x+sg+6} {250+j*10}h24" stroke="#8fd0d2" stroke-width="2.500" opacity=".75"/>') for j in range(12)]
        a.add(f'<path d="M{x-16} 340h104v5h-104zM{x-16} 380h104v7h-104z" fill="#1b2730"/>'); [a.add(f'<path d="M{x-13+j*9} 344v38" stroke="#1b2730" stroke-width="2.500"/>') for j in range(12)]
    a.add('<path d="M150 648V488q0-60 62-60t62 60v160z" fill="#fffaf0"/><path d="M162 648V490q0-48 50-48t50 48v158z" fill="#7b3420"/><path d="M212 442v206M170 500h84" stroke="#4d1c12" stroke-width="4"/><path d="M174 512h30v50h-30zM220 512h30v50h-30zM174 574h30v60h-30zM220 574h30v60h-30z" fill="#93452b" stroke="#4d1c12"/><circle cx="220" cy="568" r="4" fill="#ffd873"/>')
    for x in (44, 310): a.add(f'<path d="M{x-8} 600V484q0-32 38-32t38 32v116z" fill="#fffaf0"/><path d="M{x} 594V486q0-26 30-26t30 26v108z" fill="#2e7f92"/><path d="M{x+30} 460v134M{x} 520h60" stroke="#fffaf0" stroke-width="3"/>')
    a.add(f'<path d="M-10 648H610V820H-10Z" fill="{a.lin(["#c39a76","#4b2d2c"])}"/><path d="M-10 644H610V656H-10Z" fill="#efe0c4"/>')
    for k in range(9): a.add(f'<path d="M-10 {664+k*k*2.200:.0f}H610" stroke="#5c3a30" stroke-opacity=".35" stroke-width="2"/>')
    for _ in range(330):   # bougainvillea over the wall
        t = a.r.random(); x = 440 - 170 * t + a.r.gauss(0, 24); y = 175 + 150 * (1 - t) ** 2 + a.r.gauss(0, 34); a.add(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{a.r.uniform(4,10):.1f}" fill="{a.r.choice(["#e0286f","#f2559a","#b81a5c","#ff86b6","#2f6a3a","#e0286f"])}"/>')
    for _ in range(150): a.add(f'<circle cx="{436+a.r.gauss(0,20):.0f}" cy="{a.r.uniform(200,560):.0f}" r="{a.r.uniform(3,8):.1f}" fill="{a.r.choice(["#e0286f","#f2559a","#2f6a3a","#4d8a45"])}"/>')
    a.add('<g fill="none" stroke="#16181d" stroke-width="4" transform="translate(40 0)"><circle cx="318" cy="650" r="30"/><circle cx="412" cy="650" r="30"/><path d="M318 650L346 604H392L364 650ZM346 604L364 650L412 650L388 592H402M338 594h18M346 604l-4-10" stroke="#c23a2c"/></g>')
    a.add('<path d="M560 640V360" stroke="#1b2730" stroke-width="6"/><path d="M548 360h24l-5-34h-14z" fill="#ffe6a0" stroke="#1b2730" stroke-width="3"/>'); a.glow(560, 343, 46, "#ffdf90", .6); return a

def rameswaram():
    a = A(6); a.sky("#123c6e", (.25, "#3c8fb0"), (.45, "#ffd9a0"), "#ffcb86"); a.sun(140, 318, 34, gr=7); a.cloud(400, 130, 330, o=.8, shade="#f0a878"); a.cloud(120, 190, 200, o=.5, shade="#f0a878")
    a.water(396, "#7fd0c4", "#063a5a", "#fff2c4", 140, 230, 40)
    a.add('<path d="M-10 330Q300 292 610 336V346Q300 302-10 342Z" fill="#7f8f98"/>'); [a.add(f'<path d="M{x} {318-(1-((x-300)/310)**2)*8:.0f}h7V404h-7z" fill="#6d7f8a"/>') for x in range(12, 600, 58)]
    def rail():
        for x in range(-6, 620, 58):
            if 215 < x < 385: continue
            a.add(f'<path d="M{x} 470h24l5 62h-34z" fill="{a.lin(["#c9b08a","#4d4238"],0,0,1,0)}"/>')
        for x in (206, 372): a.add(f'<path d="M{x-6} 466h34l8 72h-50z" fill="{a.lin(["#d9c199","#4d4238"],0,0,1,0)}"/>')
        a.add('<path d="M-10 460H610V471H-10Z" fill="#4c3b33"/><path d="M-10 458H610" stroke="#e7b36a" stroke-width="2"/>')
        a.add('<g fill="none" stroke="#e9ecea" stroke-width="5"><path d="M196 460L222 366L302 452M410 460L384 366L304 452M222 366V460M384 366V460"/><g stroke-width="2.500"><path d="M222 392L250 460M236 382L222 430M250 396V460M250 396L276 460M276 424V460M384 392L356 460M370 382L384 430M356 396V460M356 396L330 460M330 424V460M209 413L222 440M397 413L384 440"/></g></g>')
    g = a.grab(rail)
    for k in range(6): x = 8 + k * 92; a.add(f'<rect x="{x}" y="428" width="87" height="30" rx="4" fill="{a.lin(["#3f74c0","#1b3a78"])}"/><rect x="{x}" y="444" width="87" height="4" fill="#f4dca4"/>'); [a.add(f'<rect x="{x+6+j*13}" y="433" width="9" height="8" fill="#ffeab0"/>') for j in range(6)]
    a.add('<path d="M560 424h40q10 4 12 34h-52z" fill="#c23f2e"/><path d="M584 430h14l4 10h-18z" fill="#ffeab0"/><g fill="none" stroke="#f6f7f4" stroke-width="4" opacity=".95"><path d="M196 460L222 366L302 452M410 460L384 366L304 452"/></g>')
    a.reflect(534, g, .3, .7, 2.5)
    for k in range(7): y = 566 + k * 30; a.add(f'<path d="M{-40+k*13} {y}q70-22 140 0t140 0t140 0t140 0t140 0" fill="none" stroke="#dff7ee" stroke-width="{1.5+k*.6:.1f}" stroke-opacity=".4"/>')
    a.birds(430, 250, 8, "#f8f4e6"); return a

def srirangam():
    a = A(31); a.sky("#0d2b52", (.3, "#2f7390"), (.55, "#ffcf8c"), "#ffbe78"); a.cloud(110, 200, 240, o=.6, shade="#e09a74"); a.cloud(500, 140, 240, o=.6, shade="#e09a74"); a.glow(300, 360, 340, "#ffd488", .6)
    for x, h, l in ((40, 230, .12), (86, 180, -.1), (520, 200, .1), (566, 250, -.12)): a.palm(x, 588, h, l, "#123a38", "#3d7a50")
    def t():
        a.gopuram(300, 590, 300, 500, 11, ("#f0b73f", "#d5493a", "#2f9c95", "#f6e2b8", "#4a6fb5", "#e67a9a"), "#d9b478"); a.add(f'<path d="M-10 548H150V592H-10ZM450 548H610V592H450Z" fill="{a.lin(["#d8a874","#6a4030"])}"/>')
        for k in range(8): x = k * 20 if k < 8 else 0; a.add(f'<path d="M{x-6} 548v-9h12v9zM{x+454} 548v-9h12v9z" fill="#ffe3b0"/><rect x="{x}" y="556" width="9" height="34" fill="#55302a" opacity=".6"/><rect x="{x+458}" y="556" width="9" height="34" fill="#55302a" opacity=".6"/>')
    g = a.grab(t); a.water(592, "#d99b66", "#0b2745", "#ffe9b0", 300, 90, 60); a.reflect(592, g, .5, .55, 2.2)
    for k in range(8): x = 30 + k * 78; a.glow(x, 640 + (k % 3) * 34, 20, "#ffbe4a", .9); a.add(f'<path d="M{x-10} {642+(k%3)*34}q10 8 20 0z" fill="#7a3a1c"/><path d="M{x-2} {641+(k%3)*34}q2-12 2-13q3 7 2 13z" fill="#fff6cf"/>')
    a.birds(470, 260, 6); return a

def madurai():
    a = A(27); a.sky("#1a1046", (.3, "#59307a"), (.55, "#e0705f"), "#ffb970"); a.stars(60, 230); a.glow(300, 420, 330, "#ffb45e", .5)
    P = ("#f2bd45", "#e04a3f", "#28a39a", "#f8e4bd", "#5a58b8", "#ea6fa0", "#5fae4e"); a.gopuram(84, 520, 120, 215, 8, P); a.gopuram(516, 520, 120, 215, 8, P); 
    def m():
        a.gopuram(300, 540, 236, 430, 9, P, "#d8a765")
        a.add(f'<path d="M-10 506H610V566H-10Z" fill="{a.lin(["#5b2c30","#2a1226"])}"/><path d="M-10 494H610V508H-10Z" fill="#ffd894"/><path d="M-10 486H610V494H-10Z" fill="#b5593a"/>')
        for k in range(16): x = k * 40 - 2; a.glow(x + 20, 540, 18, "#ffb84d", .8); a.add(f'<path d="M{x-5} 508h12v58h-12z" fill="{a.lin(["#ffe6b4","#9c5f3c"],0,0,1,0)}"/><path d="M{x-10} 508h22l-5 8h-12z" fill="#ffe6b4"/>')
        for k in range(4): a.add(f'<path d="M-10 {566+k*9}H610V{575+k*9}H-10Z" fill="{["#e0a063","#b86f4c","#8f4f42","#663638"][k]}"/>')
    g = a.grab(m); a.water(602, "#a85c5a", "#130c30", "#ffdf98", 300, 110, 90); a.reflect(602, g, .5, .5, 2.2)
    a.add('<path d="M294 668V600h12v68z" fill="#ffd873"/><path d="M288 604h24l-4-9h-16zM284 668h32v9h-32z" fill="#fff0b8"/><path d="M297 595l3-20l3 20z" fill="#fff0b8"/>'); a.glow(300, 630, 90, "#ffc860", .5)
    for x, y, z in ((90, 700, 1.1), (180, 664, .8), (430, 672, .8), (520, 716, 1.2)): a.add(f'<g transform="translate({x} {y}) scale({z})"><ellipse cx="0" cy="8" rx="34" ry="8" fill="#1f5a48"/>' + "".join(f'<path d="M0 6Q{q-7} -14 {q*1.5} -22Q{q+9} -8 0 6Z" fill="{c}"/>' for q, c in ((-20, "#e0568e"), (20, "#e0568e"), (-10, "#f585b0"), (10, "#f585b0"), (0, "#ffc0d6"))) + '</g>')
    return a

def wayanad():
    a = A(19); a.sky("#2f6f93", (.22, "#9cc9c4"), (.38, "#ffe9b8"), "#ffe9b8"); a.sun(450, 170, 28, g="#ffe6a0"); a.cloud(160, 110, 300, o=.85, shade="#cfd6c4"); a.cloud(500, 80, 180, o=.6, shade="#cfd6c4")
    a.ridge(265, 60, "#6f9ea6", "#c9d3b8"); a.mist(300, 46, "#fffbe6", .9); a.ridge(320, 60, "#3b7a70", "#8fb482", light="#fff0a8"); a.mist(365, 40, "#fffbe6", .8)
    a.ridge(385, 70, "#3f8a4e", "#2c6a3c", rough=.4, peaks=[.9, .5, .1, -.2, -.3, -.1, .3, .8, 1.1], light="#e6f08c")
    a.tea(-20, 470, 300, 380, 620, 450, "#6fae4c", "#245a31", 9, 9)
    a.add(f'<path d="M-20 520Q150 440 320 470T620 500V820H-20Z" fill="{a.lin(["#8cc04f","#3a7a38","#143f24"])}"/>')
    for _ in range(420): x, y = a.r.uniform(0, 600), a.r.uniform(500, 790); L = 4 + (y - 480) / 22; a.add(f'<path d="M{x:.0f} {y:.0f}q{a.r.uniform(-3,3):.0f} {-L*.6:.0f} {a.r.uniform(-5,5):.0f} {-L:.0f}" stroke="{a.r.choice(["#b9dc6a","#2c6a32","#5f9f42","#e8f09a"])}" stroke-width="1.400" fill="none" opacity=".7"/>')
    h = "M300 642C250 612 178 588 176 548C176 516 222 502 262 510C284 514 296 524 300 534C306 524 320 514 342 510C384 503 428 518 426 550C424 590 350 614 300 642Z"
    c = a.clip(h); a.add(f'<path d="{h}" fill="#1d4d2c" transform="translate(0 6)"/><path d="{h}" fill="{a.lin(["#e8f3ea","#7fc2cc","#1f6f8d"])}" stroke="#d8eb9a" stroke-width="4"/><g {c}>')
    a.cloud(250, 560, 130, o=.9, shade="#a7d5d8"); a.cloud(380, 550, 90, o=.8, shade="#a7d5d8"); [a.add(f'<path d="M{a.r.uniform(180,360):.0f} {a.r.uniform(520,630):.0f}h{a.r.uniform(20,60):.0f}" stroke="#fff" stroke-opacity=".6" stroke-width="1.500"/>') for _ in range(24)]
    a.add('</g><path d="M430 800Q470 700 452 640T500 540" fill="none" stroke="#e2c98c" stroke-width="7" opacity=".75"/><g fill="#1d2b2a"><path d="M462 606c-2-16 0-22 5-24c5 2 6 8 5 24z" fill="#d1452f"/><circle cx="467" cy="578" r="4.500"/><path d="M478 602c-2-14 0-20 4-22c5 2 6 8 5 22z" fill="#f0c04c"/><circle cx="483" cy="576" r="4"/></g>')
    for x, y, r in ((40, 560, 44), (92, 540, 30), (556, 560, 46), (510, 528, 26)): a.tree(x, y, r, "#1d5230", "#8fb84c")
    a.birds(300, 210, 6, "#28444a"); return a

ALL = dict(ooty=ooty, kotagiri=kotagiri, kodaikanal=kodaikanal, kochi=kochi, alleppey=alleppey, varkala=varkala, madikeri=madikeri, tirupati=tirupati, tiruvannamalai=tiruvannamalai, pondicherry=pondicherry, rameswaram=rameswaram, srirangam=srirangam, madurai=madurai, wayanad=wayanad)
