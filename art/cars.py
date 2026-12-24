"""Side-view vehicles, facing right. Ground is y=0, units are about 1 cm x 1.7."""
import math
PAINT = {
    "pearl": ("#ffffff", "#f1eee8", "#c9c3b8", "#8a8278", "#4b443d"),
    "silver": ("#f7f9fb", "#c9ced4", "#8f969e", "#5d646c", "#2f343a"),
    "bronze": ("#f3d6a4", "#b98546", "#7d5226", "#4a2d14", "#1f1209"),
    "black": ("#9a9ca3", "#3c3e46", "#1b1c22", "#0e0f13", "#050507"),
    "wine": ("#f0a9a4", "#a5323a", "#6e1722", "#3f0b14", "#1a0408"),
}
def arch(cx, cy, r, yb):
    d = math.sqrt(r * r - (yb - cy) ** 2); return f"L{cx+d:.1f} {yb}A{r} {r} 0 1 0 {cx-d:.1f} {yb}"

SPECS = {
 # body: top line from rear-bottom, over the roof, to front-bottom. y is negative upward.
 "sedan": dict(w=(212, 676), r=54, yb=-32, front=800, rear=98,
    top="M104-40C92-62 92-120 100-150C104-168 118-176 142-178L186-182C236-222 286-252 352-259C420-265 476-260 520-243C562-224 596-196 628-172C694-166 750-150 780-128C798-112 804-80 800-46Q798-34 784-32",
    glass="M214-184C254-216 298-240 356-246C416-251 468-247 508-232C544-216 574-196 600-174L596-170L222-176Z",
    pill=[(300, 292), (424, 420)], quarter=512, doors=[(424, -176, 418, -44), (300, -178, 268, -84)], belt=-172, handles=[330, 452], mirror=(560, -178),
    lamp="M724-150C752-146 776-136 788-122C780-112 752-116 730-126C718-134 716-144 724-150Z", tail="M96-150C98-166 112-174 140-174C146-162 138-148 118-142Z", grille=(780, -100)),
 "mpv": dict(w=(222, 688), r=56, yb=-34, front=806, rear=96,
    top="M104-42C92-70 92-140 100-184C106-226 122-262 152-276C196-290 330-294 420-290C480-287 520-276 552-254C588-230 618-206 640-186C704-180 760-162 788-138C804-120 810-84 806-48Q804-36 788-34",
    glass="M132-198C138-234 152-262 176-268C250-280 350-281 420-277C474-274 508-264 538-244C568-224 594-204 612-186L606-182L136-188Z",
    pill=[(262, 262), (424, 424)], quarter=532, doors=[(424, -188, 420, -46), (262, -192, 262, -108)], belt=-184, handles=[298, 452], mirror=(572, -190),
    lamp="M734-160C762-154 784-144 794-128C784-118 756-122 736-134C724-144 724-154 734-160Z", tail="M96-190C98-216 104-238 116-252C126-240 128-206 120-180Z", grille=(786, -104)),
 "suv": dict(w=(218, 690), r=68, yb=-46, front=822, rear=86,
    top="M94-54C84-86 84-160 91-206C95-258 104-296 126-307C190-319 330-323 430-319C484-315 520-302 552-280L634-229C704-226 772-217 800-201C817-189 822-166 822-132L820-62Q818-50 802-46",
    glass="M130-232C130-264 138-287 158-293C240-304 350-307 430-303C478-299 508-288 536-270L600-230L594-226H134Z",
    pill=[(252, 252), (416, 416)], quarter=530, doors=[(416, -228, 414, -58), (252, -230, 262, -138)], belt=-224, handles=[284, 446], mirror=(566, -228),
    lamp="M738-203C770-202 798-196 812-182C814-172 806-168 792-168L752-174C738-178 730-200 738-203Z", tail="M88-222C89-252 94-278 102-290C116-284 120-240 114-206L90-204Z", grille=(792, -156)),
}
def wheel(a, x, r, rim="#e9e6df"):
    y = -r; a.add(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#0b0b0d"/><circle cx="{x}" cy="{y}" r="{r*.95:.1f}" fill="none" stroke="#2c2c31" stroke-width="2"/><circle cx="{x}" cy="{y}" r="{r*.72:.1f}" fill="#1a1a1d"/><circle cx="{x}" cy="{y}" r="{r*.46:.1f}" fill="#4a4a50"/>')
    g = a.lin(["#ffffff", rim, "#77736b"]); o = ""
    for k in range(5):
        t = k * 2 * math.pi / 5 - math.pi / 2
        for d in (-.17, .17):
            p = lambda q, e: f"{x+math.cos(t+e)*q*r:.1f} {y+math.sin(t+e)*q*r:.1f}"
            o += f"M{p(.12,d-.5)}L{p(.70,d-.075)}L{p(.70,d+.075)}L{p(.12,d+.5)}Z"
    a.add(f'<path d="{o}" fill="{g}"/><circle cx="{x}" cy="{y}" r="{r*.71:.1f}" fill="none" stroke="{g}" stroke-width="{r*.07:.1f}"/><circle cx="{x}" cy="{y}" r="{r*.13:.1f}" fill="#d9b25f" stroke="#33302b"/>')
def shade(a, d, P, top, bot):
    a.add(f'<path d="{d}" fill="{a.lin([(0,P[0]),(.3,P[1]),(.52,P[1]),(.6,P[2]),(.8,P[3]),(1,P[4])],0,top,0,bot,True)}"/>')
def glassfill(a, top, bot): return a.lin([(0, "#2c3a48"), (.45, "#0f161e"), (1, "#1f2b36")], 0, top, 0, bot, True)

def car(a, kind, paint, x=0, y=0, s=1, lights=True, shadow=True):
    c = SPECS[kind]; P = PAINT[paint]; r = c["r"]; ra = r + 9; yb = c["yb"]; f, b = c["w"][1], c["w"][0]
    a.add(f'<g transform="translate({x} {y}) scale({s})">')
    if shadow: a.add(f'<ellipse cx="450" cy="4" rx="400" ry="15" fill="#000" opacity=".75" {a.blur(9)}/>')
    a.add(f'<path d="M150-30H760V-95H150Z" fill="#070709"/><circle cx="{b}" cy="{-r}" r="{ra+1}" fill="#070709"/><circle cx="{f}" cy="{-r}" r="{ra+1}" fill="#070709"/>')
    body = c["top"] + arch(f, -r, ra, yb) + arch(b, -r, ra, yb) + f"L118 {yb}Q106 {yb} 104 {yb-8}Z"; tp = -330 if kind == "suv" else -296 if kind == "mpv" else -265
    shade(a, body, P, tp, yb); cl = a.clip(body); a.add(f"<g {cl}>")
    bl = c["belt"]; a.add(f'<path d="M80 {bl+34}Q420 {bl+18} 830 {bl+48}L830 {bl+62}Q420 {bl+34} 80 {bl+50}Z" fill="{P[0]}" opacity=".75" {a.blur(4)}/>', f'<path d="M80 {bl+62}Q430 {bl+46} 830 {bl+74}L830 {bl+100}Q430 {bl+80} 80 {bl+92}Z" fill="{P[4]}" opacity=".32" {a.blur(7)}/>',
          f'<path d="M80 {yb-34}Q430 {yb-24} 830 {yb-36}V{yb-22}H80Z" fill="{P[1]}" opacity=".5" {a.blur(4)}/>', f'<path d="M80 {yb-12}H830V0H80Z" fill="#0d0d10"/>',
          f'<path d="M84-300L84 {yb}" stroke="#ffcf7a" stroke-width="10" opacity=".35" {a.blur(6)}/>')
    a.add("</g>")
    a.add(f'<path d="{c["glass"]}" fill="{glassfill(a,tp,bl)}" stroke="#d9d4c8" stroke-width="3"/>'); g = a.clip(c["glass"])
    a.add(f'<g {g}><path d="M330 {tp}L250 {bl}H330L412 {tp}ZM520 {tp}L446 {bl}H470L546 {tp}Z" fill="#fff" opacity=".13"/><path d="M330 {bl}v-26q2-18 20-18t20 18v26zM500 {bl}v-24q2-18 18-18t18 18v24z" fill="#4a3a28" opacity=".85"/><rect x="336" y="{bl-62}" width="28" height="15" rx="6" fill="#6b5338" opacity=".9"/><rect x="506" y="{bl-59}" width="25" height="14" rx="6" fill="#6b5338" opacity=".9"/></g>')
    for x1, x2 in c["pill"]: a.add(f'<path d="M{x1-6} {bl-1}L{x2-6} {tp+10}H{x2+7}L{x1+7} {bl-1}Z" fill="#0b0d10" {g}/>')
    a.add(f'<path d="M{c["quarter"]} {bl-1}L{c["quarter"]-8} {tp+8}" stroke="#0b0d10" stroke-width="6" {g}/>')
    for x1, y1, x2, y2 in c["doors"]: a.add(f'<path d="M{x1} {y1}L{x1} {(y1+y2)/2}L{x2} {y2}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="2"/>')
    q = c["quarter"] + 62; a.add(f'<path d="M{q} {bl}Q{q+4} {bl+60} {q-14} {yb-14}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="2"/><path d="M{q-14} {yb-14}H{b+ra+6}" stroke="#000" stroke-opacity=".4" stroke-width="2"/>')
    for h in c["handles"]: a.add(f'<rect x="{h}" y="{bl+18}" width="38" height="8" rx="4" fill="{P[0]}" stroke="#000" stroke-opacity=".35"/>')
    mx, my = c["mirror"]; a.add(f'<path d="M{mx} {my}q-4-22 16-24q22 0 24 16q0 10-12 11z" fill="{a.lin([P[0],P[2],P[4]])}" stroke="#000" stroke-opacity=".4"/>')
    a.add(f'<path d="{c["lamp"]}" fill="{a.lin(["#ffffff","#cfe3ef","#7d8c98"])}" stroke="#1b1b1f" stroke-width="2"/><path d="{c["tail"]}" fill="{a.lin(["#ff6a55","#b3121c"])}" stroke="#3a0508"/>')
    gx, gy = c["grille"]; a.add(f'<path d="M{gx} {gy}q16 2 {c["front"]-gx+2} 6v30q-10 6-{c["front"]-gx+6} 4z" fill="#0c0c0f"/><path d="M{gx-60} {yb-22}q40 8 {c["front"]-gx+58} 0v10h-{c["front"]-gx+50}z" fill="#101014"/><ellipse cx="{gx-36}" cy="{gy+26}" rx="12" ry="7" fill="#f4ead0" stroke="#222"/>')
    if kind != "sedan": a.add(f'<path d="M170 {tp+6 if kind=="mpv" else tp+7}Q330 {tp-7} 500 {tp+12}" fill="none" stroke="#c9c5bc" stroke-width="6" stroke-linecap="round"/>')
    if kind == "suv":
        for q in (b, f): a.add(f'<path d="M{q-ra-3} {yb}A{ra+3} {ra+3} 0 0 1 {q+ra+3} {yb}" transform="translate(0 {-r-yb+20})" fill="none" stroke="#1a1a1e" stroke-width="11"/>')
        a.add(f'<path d="M790-150h30M789-138h32M789-126h33" stroke="#d9d4c8" stroke-width="3"/><path d="M{b+ra} -62H{f-ra}" stroke="#d9d4c8" stroke-width="4"/>')
    wheel(a, b, r); wheel(a, f, r)
    if lights: a.glow(c["front"] - 32, float(c["lamp"].split("C")[0].split("-")[1]) * -1 + 18, 60, "#fff1c4", .9)
    a.add("</g>")

def van(a, paint, x=0, y=0, s=1, premium=False, lights=True):
    P = PAINT[paint]; r = 56; yb = -36; b, f = 214, 700; T = -372
    a.add(f'<g transform="translate({x} {y}) scale({s})"><ellipse cx="450" cy="4" rx="410" ry="16" fill="#000" opacity=".75" {a.blur(9)}/><path d="M140-30H770V-100H140Z" fill="#070709"/><circle cx="{b}" cy="{-r}" r="67" fill="#070709"/><circle cx="{f}" cy="{-r}" r="67" fill="#070709"/>')
    nose = "C662-352 700-300 730-232C772-222 802-204 812-176C820-140 820-84 816-52Q814-38 800-36" if premium else "C640-356 672-300 704-238C756-232 796-216 808-184C816-150 818-90 814-52Q812-38 798-36"
    body = f"M84-46C76-120 76-280 84-336Q88-368 122-{-T}H560{nose}" + arch(f, -r, 66, yb) + arch(b, -r, 66, yb) + f"L98 {yb}Q86 {yb} 84-46Z"
    shade(a, body, P, T, yb); cl = a.clip(body); a.add(f'<g {cl}><path d="M70-186H830V-172H70Z" fill="{P[0]}" opacity=".7" {a.blur(5)}/><path d="M70-160H830V-120H70Z" fill="{P[4]}" opacity=".25" {a.blur(8)}/><path d="M70-48H830V0H70Z" fill="#0d0d10"/><path d="M70-96Q420-86 640-110T830-120V-108Q700-104 640-98T70-84Z" fill="#d9a441"/><path d="M70-78Q420-70 640-88T830-98" fill="none" stroke="#d9a441" stroke-width="3" opacity=".8"/></g>')
    ws = "M588-338C628-318 662-276 692-232L686-226H600Z" if not premium else "M592-344C644-322 684-274 716-226L708-220H606Z"
    side = f"M104-326Q106-342 122-342H574V-222H104Z"; gf = glassfill(a, -342, -222)
    a.add(f'<path d="{side}" fill="{gf}" stroke="#d9d4c8" stroke-width="{2 if premium else 3}"/><path d="{ws}" fill="{gf}" stroke="#d9d4c8" stroke-width="3"/>'); g = a.clip(side)
    a.add(f'<g {g}>' + "".join(f'<path d="M{k}-342L{k-80}-222H{k-34}L{k+46}-342Z" fill="#fff" opacity=".1"/>' for k in (220, 380, 540)))
    for k in range(6): q = 128 + k * 76; a.add(f'<path d="M{q}-222v-46q2-22 20-22t20 22v46z" fill="{"#7a4a22" if premium else "#30343c"}" opacity=".8"/><rect x="{q+6}" y="-302" width="28" height="18" rx="7" fill="{"#c08a4a" if premium else "#4a4f59"}" opacity=".8"/>')
    a.add("</g>")
    for q in ((258, 416) if premium else (182, 266, 350, 434, 506)): a.add(f'<path d="M{q}-343V-221" stroke="{"#0b0d10" if premium else P[1]}" stroke-width="{5 if premium else 11}"/>')
    a.add(f'<path d="M430-222V-60H512V-222" fill="none" stroke="#000" stroke-opacity=".45" stroke-width="2"/><path d="M584-342V-80Q584-60 610-60" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="2"/><rect x="444" y="-206" width="32" height="8" rx="4" fill="{P[0]}" stroke="#000" stroke-opacity=".3"/><rect x="598" y="-204" width="32" height="8" rx="4" fill="{P[0]}" stroke="#000" stroke-opacity=".3"/>',
          f'<path d="M640-236h10v-54q0-14 16-14t16 14v46q0 12-14 12z" fill="{a.lin([P[2],P[4]])}" stroke="#000" stroke-opacity=".4"/><path d="M752-206C784-200 802-188 806-168C796-156 764-160 748-174C738-190 740-204 752-206Z" fill="{a.lin(["#fff","#cfe3ef","#7d8c98"])}" stroke="#1b1b1f" stroke-width="2"/><path d="M80-250h12v70h-14z" fill="#c21c22"/><path d="M784-136h32v40h-30z" fill="#0c0c0f"/><path d="M130-{-T}Q340-{-T+14} 548-{-T}V-{-T-9}H130Z" fill="{P[2]}"/>')
    if not premium: a.add(f'<path d="M160-{-T+2}V-{-T+24}M250-{-T+2}V-{-T+24}M340-{-T+2}V-{-T+24}M430-{-T+2}V-{-T+24}M520-{-T+2}V-{-T+24}M150-{-T+24}H530" stroke="#a9a498" stroke-width="5" stroke-linecap="round" fill="none"/>')
    wheel(a, b, r); wheel(a, f, r)
    if lights: a.glow(782, -182, 62, "#fff1c4", .9)
    a.add("</g>")
