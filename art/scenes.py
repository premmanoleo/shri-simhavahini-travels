"""Vehicle studio shots for the fleet cards."""
from kit import Art
from cars import car, van

def studio(seed, draw):
    a = Art(900, 560, seed); a.sky("#0f2f24", (.45, "#2f6b54"), (.72, "#3a7a61"), "#12372A"); a.glow(450, 190, 420, "#d9efdf", .5, 240)
    a.add(f'<rect x="0" y="404" width="900" height="156" fill="{a.lin(["#1d4a39","#0c271d"])}"/>'); a.glow(450, 470, 430, "#a9d6bd", .3, 70)
    a.add('<path d="M0 404H900" stroke="#C9A45C" stroke-opacity=".55" stroke-width="1.500"/>')
    g = a.grab(lambda: draw(a))
    a.add(f'<g transform="translate(0 {462*2}) scale(1 -1)" opacity=".3" {a.blur(3)}>{g}</g>', f'<rect x="0" y="462" width="900" height="98" fill="{a.lin([(0,"#123528",.1),(1,"#0c271d",1)])}"/>', g)
    return a
sedan = lambda: studio(1, lambda a: car(a, "sedan", "pearl", 0, 462, lights=False))
mpv = lambda: studio(2, lambda a: car(a, "mpv", "silver", 0, 462, lights=False))
suv = lambda: studio(3, lambda a: car(a, "suv", "pearl", 4, 462, lights=False))
travellerOrdinary = lambda: studio(4, lambda a: van(a, "pearl", 0, 462, lights=False))
travellerPremium = lambda: studio(5, lambda a: van(a, "black", 0, 462, premium=True, lights=False))

ALL = dict(sedan=sedan, mpv=mpv, suv=suv, travellerOrdinary=travellerOrdinary, travellerPremium=travellerPremium)
