"""Vehicle studio shots, the home banner and the service scenes."""
from kit import Art
from cars import car, van

def studio(seed, draw):
    a = Art(900, 560, seed); a.sky("#0d0b09", (.5, "#2b2118"), (.7, "#4a3620"), "#0c0a08"); a.glow(450, 250, 520, "#e2a94c", .5, 300); a.glow(450, 200, 260, "#ffe2a4", .35, 170)
    for k in range(9): x = 90 + k * 90; a.add(f'<rect x="{x-1}" y="0" width="2" height="404" fill="{a.lin([(0,"#ffdf9c",0),(.5,"#ffdf9c",.3),(1,"#ffdf9c",0)])}"/>')
    a.add(f'<rect x="0" y="404" width="900" height="156" fill="{a.lin(["#3a2b1b","#0a0806"])}"/><path d="M0 404H900" stroke="#e9bd6a" stroke-opacity=".6"/>')
    g = a.grab(lambda: draw(a));
    k = len(a.out); a.add(f'<g transform="translate(0 {462*2}) scale(1 -1)" opacity=".28" {a.blur(3)}>{g}</g>', f'<rect x="0" y="462" width="900" height="98" fill="{a.lin([(0,"#0a0806",.1),(1,"#0a0806",.95)])}"/>', g)
    return a
sedan = lambda: studio(1, lambda a: car(a, "sedan", "pearl", 0, 462))
mpv = lambda: studio(2, lambda a: car(a, "mpv", "bronze", 0, 462))
suv = lambda: studio(3, lambda a: car(a, "suv", "pearl", 4, 462))
travellerOrdinary = lambda: studio(4, lambda a: van(a, "pearl", 0, 462))
travellerPremium = lambda: studio(5, lambda a: van(a, "black", 0, 462, premium=True))

def road(a, y, h, lit="#ffd27a"):
    a.add(f'<rect x="0" y="{y}" width="{a.w}" height="{h}" fill="{a.lin(["#3b3230","#121014"])}"/><path d="M0 {y+3}H{a.w}" stroke="{lit}" stroke-opacity=".7" stroke-width="3"/><path d="M0 {y+h*.62:.0f}H{a.w}" stroke="#f3d79a" stroke-width="{h*.045:.1f}" stroke-dasharray="{h*.9:.0f} {h*.6:.0f}" opacity=".85"/>')
def rail(a, y, step=70, c="#d8a95a"):
    a.add(f'<path d="M0 {y}H{a.w}" stroke="{c}" stroke-width="7"/><path d="M0 {y+5}H{a.w}" stroke="#4d3517" stroke-width="3"/>')
    for x in range(20, a.w, step): a.add(f'<path d="M{x} {y-4}v36" stroke="#2a1d14" stroke-width="7"/>')
def beam(a, x, y, L, h): a.add(f'<path d="M{x} {y}L{x+L} {y-h*.35:.0f}V{y+h:.0f}Z" fill="{a.lin([(0,"#fff0c0",.75),(1,"#fff0c0",0)],0,0,1,0)}" {a.blur(6)}/>')

def hero():
    a = Art(1920, 1080, 42); a.sky("#0b1030", (.2, "#2a2250"), (.4, "#8b3f62"), (.56, "#ef8a4e"), (.66, "#ffd48a"), "#ffd48a"); a.stars(90, 260); a.sun(1290, 640, 58, "#fff3d0", "#ffb552", 8)
    for x, y, w, o in ((1580, 250, 620, .5), (820, 330, 560, .45), (260, 210, 500, .35), (1200, 180, 360, .35)): a.cloud(x, y, w, "#ffb083", o, "#5d2c5e")
    a.ridge(690, 130, "#8d5272", "#f7a868"); a.mist(740, 90, "#ffd9a2", .8, 30); a.ridge(760, 170, "#4f3560", "#c96f62", peaks=[1.5, .9, .3, .1, -.3, -.2, .2, .6, 1.1], light="#ffb072"); a.mist(820, 80, "#ffc992", .7, 26)
    for x, w, h in ((800, 80, 165), (892, 128, 275), (984, 80, 165)): a.gopuram(x, 850, w, h, 7, ("#f0b73f", "#c4573f", "#3e8f8a", "#e8d9b5", "#7a4d8c"), "#d9a566")
    a.ridge(860, 100, "#241d42", "#4b2b45", peaks=[1.6, 1.1, .4, .1, 0, -.1, .1, .3, .9], light="#c96a55")
    for x, h, l in ((1700, 420, -.12), (1790, 540, -.08), (1880, 460, -.16)): a.palm(x, 925, h, l, "#150f26", "#4a2a3e")
    a.add(f'<rect x="0" y="905" width="1920" height="40" fill="{a.lin(["#33203a","#1a1224"])}"/>'); rail(a, 905, 96); road(a, 940, 140)
    g = a.grab(lambda: car(a, "suv", "pearl", 930, 1040, .98)); a.add(f'<g transform="translate(0 2080) scale(1 -1)" opacity=".2" {a.blur(4)}>{g}</g>', g); beam(a, 1712, 890, 230, 120); return a

def outstation():
    a = Art(800, 600, 11); a.sky("#1d3f5e", (.3, "#7f9fa0"), (.5, "#ffd694"), "#ffd694"); a.sun(560, 230, 30); a.cloud(180, 130, 300, o=.7, shade="#e2a57c"); a.ridge(290, 80, "#62889a", "#d9bf9a"); a.mist(330, 40, "#fff0cf", .8); a.ridge(350, 90, "#2e6668", "#7fa47c", light="#ffe094", peaks=[1, .6, 0, -.2, .1, .5, 1.2])
    a.tea(-20, 420, 260, 300, 820, 440, "#69a544", "#1f4f2c", 12, 9); [a.tree(x, y, r, "#1b4a30", "#86a94a") for x, y, r in ((60, 415, 44), (720, 425, 50), (640, 415, 32))]; rail(a, 468); road(a, 496, 104); car(a, "suv", "pearl", 120, 574, .62); return a
def oneway():
    a = Art(800, 600, 13); a.sky("#241a4a", (.3, "#a4476a"), (.52, "#ff9d58"), (.62, "#ffdb94"), "#ffdb94"); a.sun(400, 350, 44, gr=8); a.cloud(180, 150, 300, "#ffb083", .5, "#5d2c5e"); a.cloud(640, 200, 260, "#ffb083", .5, "#5d2c5e"); a.ridge(372, 40, "#7e4a68", "#d9805e"); a.add(f'<rect y="378" width="800" height="222" fill="{a.lin(["#8a5a3c","#2a1a24"])}"/><path d="M384 378H416L760 600H40Z" fill="{a.lin(["#5a4448","#1a161c"])}"/><path d="M384 378L40 600M416 378L760 600" stroke="#ffe2a4" stroke-width="4" opacity=".8"/>')
    for k in range(8): t = (k / 8) ** 2; y = 384 + t * 216; w = 1 + t * 12; a.add(f'<path d="M{400-w/2:.1f} {y:.0f}h{w:.1f}l{w*.2:.1f} {6+t*42:.0f}h-{w*1.4:.1f}z" fill="#ffe9b8"/>')
    for k in range(7):
        t = ((k + .7) / 7) ** 1.7
        for sg in (-1, 1): a.palm(400 + sg * (40 + t * 420), 384 + t * 190, 34 + t * 330, sg * -.08, "#1b1022", "#4a2a3e")
    a.add(f'<ellipse cx="478" cy="512" rx="62" ry="8" fill="#000" opacity=".6" {a.blur(4)}/><g transform="translate(478 508)"><path d="M-50 0V-36Q-50-46-40-48L-30-74Q-27-80-20-80H20Q27-80 30-74L40-48Q50-46 50-36V0Z" fill="{a.lin(["#ffffff","#d5cfc4","#6d665c"])}"/><path d="M-31-50L-23-73H23L31-50Z" fill="#17202a"/><path d="M-48-38h20v11h-20zM28-38h20v11h-20z" fill="#ff3b30"/><rect x="-15" y="-32" width="30" height="11" fill="#ffc61a"/><path d="M-46 0h16v7h-16zM30 0h16v7h-16z" fill="#0c0c0f"/><path d="M-50-14H50V-4H-50Z" fill="#26231f"/></g>'); a.glow(440, 476, 26, "#ff5a40", .7); a.glow(516, 476, 26, "#ff5a40", .7); return a
def local():
    a = Art(800, 600, 29); a.sky("#0c1238", (.4, "#4b2f72"), (.65, "#e07a63"), "#ffb56e"); a.stars(60, 220); a.glow(600, 400, 340, "#ffb566", .5)
    for lay, c, lo, hi in ((0, "#4a3568", 150, 260), (1, "#241c44", 90, 210)):
        x = -10
        while x < 810:
            w, h = a.r.randint(44, 88), a.r.randint(lo, hi); a.add(f'<rect x="{x}" y="{470-h}" width="{w}" height="{h}" fill="{c}"/>')
            for i in range(int(w // 14)):
                for j in range(int(h // 20)):
                    if a.r.random() < (.35 + lay * .2): a.add(f'<rect x="{x+6+i*14}" y="{470-h+10+j*20}" width="7" height="10" fill="{a.r.choice(["#ffd98a","#ffefc0","#ffb95e"])}" opacity="{.5+lay*.4}"/>')
            x += w + a.r.randint(0, 8)
    # clock tower
    a.add(f'<path d="M352 470V240h76v230z" fill="{a.lin(["#f0cf95","#8f5a3a"])}"/><path d="M344 240h92v-10h-92zM344 330h92v-8h-92z" fill="#fff0cc"/><path d="M360 230L390 168L420 230Z" fill="#a8432f"/><path d="M388 170l2-24l2 24z" fill="#ffd873"/><circle cx="390" cy="280" r="27" fill="#fff8e2" stroke="#5a3320" stroke-width="5"/><path d="M390 280V262M390 280L403 286" stroke="#2a1810" stroke-width="4" stroke-linecap="round"/><path d="M374 470v-90q0-16 16-16t16 16v90z" fill="#4c2a20"/>'); a.glow(390, 280, 70, "#ffe2a0", .5)
    for x in (110, 640): a.add(f'<path d="M{x} 500V330q0-20 30-20" fill="none" stroke="#120d20" stroke-width="6"/>'); a.glow(x + 34, 314, 60, "#ffd98a", .9)
    a.add('<rect y="466" width="800" height="32" fill="#2b1f3c"/>'); road(a, 496, 104); car(a, "sedan", "pearl", 150, 574, .62); return a
def airport():
    a = Art(800, 600, 37); a.sky("#10305c", (.35, "#4f93b5"), (.6, "#ffdca4"), "#ffcf90"); a.sun(150, 330, 32); a.cloud(200, 190, 300, o=.7, shade="#f0b48c"); a.cloud(620, 250, 260, o=.6, shade="#f0b48c")
    a.add('<g transform="translate(520 130) rotate(-14) scale(1.050)"><path d="M-150 8Q-120-14 100-14Q150-12 168 2Q150 16 100 18H-110Q-140 18-150 8Z" fill="#fdfbf6"/><path d="M-150 8Q-100 14 168 2Q150 16 100 18H-110Q-140 18-150 8Z" fill="#b9b2a8"/><path d="M-146 4L-176-52H-148L-104-10Z" fill="#d9a441"/><path d="M-134 8L-172 30H-152L-100 14Z" fill="#8b857c"/><path d="M10 10L-66 74H-34L64 12Z" fill="#8b857c"/><path d="M20-12L-20-52H-2L56-13Z" fill="#cfc8bd"/><path d="M138-8q14 2 20 8h-26z" fill="#1c2a38"/><g fill="#1c2a38">' + "".join(f'<rect x="{-96+k*15}" y="-6" width="7" height="8" rx="2"/>' for k in range(15)) + '</g><ellipse cx="4" cy="34" rx="22" ry="9" fill="#5d5850"/></g>')
    a.add(f'<path d="M-10 470V372Q200 300 420 350T810 330V470Z" fill="{a.lin(["#6fa5b5","#1f4358"])}"/>'); [a.add(f'<path d="M{x} 300V470" stroke="#dcebee" stroke-width="2" opacity=".5"/>') for x in range(20, 800, 44)]
    a.add(f'<path d="M-10 380Q200 304 420 354T810 334V318Q640 300 420 334T-10 356Z" fill="{a.lin(["#ffffff","#d6cabb"])}"/>'); [a.glow(x, 430, 40, "#ffe0a0", .6) for x in range(60, 800, 120)]
    [a.add(f'<path d="M{x-6} 470V350L{x-34} 334H{x+34}L{x+6} 350V470Z" fill="#efe6d8"/>') for x in range(90, 800, 210)]
    a.add('<rect y="466" width="800" height="32" fill="#8d7a68"/>'); road(a, 496, 104); car(a, "mpv", "bronze", 130, 574, .62); return a
def touch():
    a = Art(1600, 700, 51); a.sky("#0b1030", (.3, "#40295f"), (.52, "#d9675a"), (.66, "#ffcf86"), "#ffcf86"); a.stars(60, 200); a.sun(1080, 420, 42, gr=8); a.cloud(500, 200, 500, "#ffb083", .4, "#5d2c5e"); a.cloud(1300, 170, 460, "#ffb083", .45, "#5d2c5e"); a.ridge(450, 110, "#8a4c6c", "#f0986a"); a.mist(490, 60, "#ffd9a2", .8); a.ridge(520, 100, "#2b2148", "#6b3a50", light="#d9735a", peaks=[1.5, 1, .4, 0, -.2, 0, .3, .8, 1.3]); [a.palm(x, 590, h, l, "#140e24", "#4a2a3e") for x, h, l in ((700, 190, .1), (1480, 330, -.1), (1560, 260, -.14))]
    a.add('<rect y="572" width="1600" height="30" fill="#1d1428"/>'); rail(a, 572, 90); road(a, 598, 102); van(a, "black", 830, 676, .66, True); beam(a, 1358, 556, 220, 80); return a

ALL = dict(sedan=sedan, mpv=mpv, suv=suv, travellerOrdinary=travellerOrdinary, travellerPremium=travellerPremium, hero=hero, road=outstation, oneway=oneway, local=local, airport=airport, touch=touch)
