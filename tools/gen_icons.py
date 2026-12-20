# Gera assets/js/icons.js. Uso: python tools/gen_icons.py assets/js/icons.js
import math, json, sys
C=24
def f(x): return ("%.1f"%x).rstrip('0').rstrip('.')
def pt(r,a): return (C+r*math.cos(math.radians(a)), C+r*math.sin(math.radians(a)))
def star(n,ro,ri,rot=-90):
    p=[]
    for i in range(2*n):
        r=ro if i%2==0 else ri; x,y=pt(r,rot+i*180/n); p.append(f"{f(x)} {f(y)}")
    return '<path d="M'+" L".join(p)+' Z"/>'
def rays(n,r1,r2,rot=0):
    return "".join(f'<path d="M{f(pt(r1,rot+i*360/n)[0])} {f(pt(r1,rot+i*360/n)[1])} L{f(pt(r2,rot+i*360/n)[0])} {f(pt(r2,rot+i*360/n)[1])}"/>' for i in range(n))
def dots(n,r,rad=1.2,rot=0):
    return "".join(f'<circle cx="{f(pt(r,rot+i*360/n)[0])}" cy="{f(pt(r,rot+i*360/n)[1])}" r="{rad}" fill="currentColor" stroke="none"/>' for i in range(n))
def tri_rays(n,r1,r2,w,rot):
    out=[]
    for i in range(n):
        a=rot+i*360/n
        x1,y1=pt(r1,a-w); x2,y2=pt(r2,a); x3,y3=pt(r1,a+w)
        out.append(f'<path d="M{f(x1)} {f(y1)} L{f(x2)} {f(y2)} L{f(x3)} {f(y3)}"/>')
    return "".join(out)
def wavy(n,r1,r2,rot):
    out=[]
    for i in range(n):
        a=rot+i*360/n; x1,y1=pt(r1,a); x2,y2=pt(r2,a); mx,my=pt((r1+r2)/2,a+6); mx2,my2=pt((r1+r2)/2,a-6)
        out.append(f'<path d="M{f(x1)} {f(y1)} C{f(mx)} {f(my)} {f(mx2)} {f(my2)} {f(x2)} {f(y2)}"/>')
    return "".join(out)
def beads_on_U():
    out=[]
    for i in range(9):
        t=i/8; # cubic bezier M10 12 C10 30 38 30 38 12
        x=(1-t)**3*10+3*(1-t)**2*t*10+3*(1-t)*t**2*38+t**3*38
        y=(1-t)**3*12+3*(1-t)**2*t*30+3*(1-t)*t**2*30+t**3*12
        out.append(f'<circle cx="{f(x)}" cy="{f(y)}" r="1.8"/>')
    return "".join(out)

I={}
I["coluna"]='<path d="M9 10h30M11 13h26"/><circle cx="13" cy="16.5" r="3"/><circle cx="35" cy="16.5" r="3"/><path d="M16 20v19M21 20v19M27 20v19M32 20v19M13 41h22M10 44h28"/>'
I["raio"]='<path d="M28 4 L15 26 h9 L20 44 L34 20 h-9 L31 4 Z"/>'
I["coruja"]='<path d="M12 11 l6 5 h12 l6 -5 v17 c0 8 -6 13 -12 13 s-12 -5 -12 -13 Z"/><circle cx="19" cy="23" r="4"/><circle cx="29" cy="23" r="4"/><circle cx="19" cy="23" r="1.3" fill="currentColor" stroke="none"/><circle cx="29" cy="23" r="1.3" fill="currentColor" stroke="none"/><path d="M24 27 l-1.6 3 h3.2 Z M17 34 q7 5 14 0 M20 41 v4 M28 41 v4"/>'
I["tridente"]='<path d="M24 14 V44 M13 7 v8 q0 6 11 6 q11 0 11 -6 v-8 M24 4 v17 M11 10 l2 -4 l2 4 M22 7 l2 -4 l2 4 M33 10 l2 -4 l2 4 M20 38 h8"/>'
I["lira"]='<path d="M15 8 c-5 10 -3 21 5 24 M33 8 c5 10 3 21 -5 24 M12 10 h24 M18 32 h12 v6 h-12 Z M21 11 v21 M24 11 v21 M27 11 v21"/>'
I["caduceu"]='<path d="M24 7 V44"/><circle cx="24" cy="5" r="2"/><path d="M24 11 c-5 -4 -12 -3 -15 1 c5 1 10 1 15 2 M24 11 c5 -4 12 -3 15 1 c-5 1 -10 1 -15 2 M24 16 c7 2 7 8 0 10 c-7 2 -7 8 0 10 c5 1 5 5 2 7 M24 16 c-7 2 -7 8 0 10 c7 2 7 8 0 10 c-5 1 -5 5 -2 7"/>'
I["zigurate"]='<path d="M7 41 h34 M10 41 v-7 h28 v7 M14 34 v-7 h20 v7 M18 27 v-7 h12 v7 M21 20 v-6 h6 v6 M24 41 V27"/>'
I["coroa-chifres"]='<path d="M14 40 h20 l-2 -24 h-16 Z M15 22 q9 -6 18 0 M15 28 q9 -6 18 0 M14.5 34 q9.5 -6 19 0"/><circle cx="24" cy="12" r="3"/>'
I["aguas-peixe"]='<path d="M7 13 c8 0 10 6 17 6 s9 -6 17 -6 M14 20 c-3 7 3 12 0 23 M34 20 c3 7 -3 12 0 23 M18 31 q4 -4 8 0 q-4 4 -8 0 Z M26 31 l3 -2.5 v5 Z"/>'
I["estrela-8"]='<circle cx="24" cy="24" r="20"/>'+star(8,16,6.5,-90)
I["disco-solar"]='<circle cx="24" cy="24" r="7"/>'+rays(4,11,20,-90)+wavy(4,11,20,-45)
I["marru"]='<path d="M24 22 V44 M24 4 C30 9 32 14 32 22 H16 C16 14 18 9 24 4 Z M24 9 v9 M20 40 h8"/>'
I["lanca-runas"]='<path d="M24 19 V44 M24 4 c4 5 4 10 0 15 c-4 -5 -4 -10 0 -15 Z M21 23 h6 M21 28 l6 -3 M21 33 l3 2 l3 -2 M22 38 l4 -3"/>'
I["lanca"]='<path d="M24 21 V44 M24 3 c5 6 5 12 0 18 c-5 -6 -5 -12 0 -18 Z M24 7 v10 M19 23 h10 M17 10 l-3 -2 M31 10 l3 -2 M16 16 h-3 M32 16 h3"/>'
I["mjolnir"]='<path d="M10 9 h28 v10 q0 3 -3 3 h-22 q-3 0 -3 -3 Z M24 22 v15 M15 13 l3 4 l3 -4 l3 4 l3 -4 l3 4 l3 -4"/><circle cx="24" cy="40" r="3"/>'
I["colar"]='<path d="M10 12 C10 30 38 30 38 12"/>'+beads_on_U()+'<path d="M24 28 l4 6 l-4 6 l-4 -6 Z"/>'
I["tiwaz"]='<circle cx="24" cy="24" r="20"/><path d="M24 11 V38 M15 20 L24 11 L33 20"/>'
I["chama"]='<path d="M24 5 c4 8 12 12 12 22 a12 12 0 0 1 -24 0 c0 -6 4 -9 6 -14 c1 4 3 6 5 6 c-1 -6 0 -10 1 -14 Z M24 26 c3 3 4 6 4 8 a4 4 0 0 1 -8 0 c0 -3 2 -5 4 -8 Z"/>'
I["ankh"]='<path d="M24 21 c-6 -2 -8.5 -8 -8.5 -11.5 a8.5 7.5 0 0 1 17 0 c0 3.5 -2.5 9.5 -8.5 11.5 Z M11 23 h26 M24 21 V44"/>'
I["disco-uraeus"]='<circle cx="24" cy="21" r="6.5"/><path d="M17.5 21 C13 16 8 14 3 14 C5 21 11 26 18 25.5 M30.5 21 C35 16 40 14 45 14 C43 21 37 26 30 25.5 M6 17 l4 3 M9 15.5 l3 3.5 M42 17 l-4 3 M39 15.5 l-3 3.5 M20.5 27 q-2 4 1 6 M27.5 27 q2 4 -1 6"/>'
I["cajado-mangual"]='<path d="M13 43 L29 13 c2 -4 8 -4 8 1 c0 3 -3 4 -4 2 M35 43 L19 14 M19 14 l-8 -3 M19 14 l-8 1.5 M19 14 l-6 -6"/><circle cx="10.5" cy="10.5" r="1.3"/><circle cx="10.5" cy="15.8" r="1.3"/><circle cx="12.5" cy="7.5" r="1.3"/>'
I["trono"]='<path d="M14 7 h8 v21 h13 v15 H14 Z M14 12 h8 M19 32 h7 v7 h-7 Z"/>'
I["wedjat"]='<path d="M8 13 q15 -7 32 0 M10 22 q14 -10 28 0 q-14 8 -28 0 Z M20 26 v10 l-3 3 M27 26 l8 8 c3 3 0 7 -3 5 c-2 -1 -1 -4 1 -3"/><circle cx="24" cy="21" r="3.5" fill="currentColor" stroke="none"/>'
I["pena"]='<path d="M30 5 c7 8 7 22 -2 32 l-6 6 c-2 -10 -2 -26 8 -38 Z M29 8 C26 20 23 32 20 44 M27 14 l6 2 M26 19 l7 3 M25 24 l6 3 M24 29 l5 2 M28 12 l-4 4 M27 18 l-4 5"/>'
I["caldeirao"]='<path d="M8 18 h32 M10 18 c0 14 6 20 14 20 s14 -6 14 -20 M16 36 l-2 6 M32 36 l2 6 M19 12 q2 -3 0 -6 M24 12 q2 -3 0 -6 M29 12 q2 -3 0 -6"/><circle cx="7" cy="23" r="3"/><circle cx="41" cy="23" r="3"/>'
I["corvo"]='<path d="M7 27 c7 -1 11 -8 19 -9 c3 -4 7 -6 11 -5 l4 2 l-4 1.5 c-1 4 -2 8 -6 11 l4 10 h-4 l-3 -7 l-2 7 h-3 l2 -7 c-7 1 -13 -1 -18 -3.5 Z"/><circle cx="35" cy="15.5" r="1" fill="currentColor" stroke="none"/>'
I["cruz-brigid"]='<path d="M20 20 h8 v8 h-8 Z M21 20 V6 M27 20 V6 M21 28 V42 M27 28 V42 M20 21 H6 M20 27 H6 M28 21 H42 M28 27 H42 M20 10 h8 M20 38 h8 M10 20 v8 M38 20 v8"/>'
I["ondas"]='<path d="M6 17 q4.5 -5 9 0 t9 0 t9 0 t9 0 M6 25 q4.5 -5 9 0 t9 0 t9 0 t9 0 M6 33 q4.5 -5 9 0 t9 0 t9 0 t9 0"/>'
arm='<path d="M24 24 c0 -7 5 -11 10 -9 c4 2 4 8 0 9 c-3 1 -5 -2 -3 -4"/>'
I["triskele"]='<circle cx="24" cy="24" r="20"/>'+arm+f'<g transform="rotate(120 24 24)">{arm}</g><g transform="rotate(240 24 24)">{arm}</g>'
I["kamandalu"]='<path d="M13 29 c0 -7 5 -11 11 -11 s11 4 11 11 c0 6 -5 10 -11 10 s-11 -4 -11 -10 Z M20 18 v-4 h8 v4 M34 26 l7 -6 M16 19 C16 5 32 5 32 19 M15 30 h18"/>'
I["chakra"]='<circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="4"/>'+rays(8,4,15,0)+tri_rays(12,15,19.5,7,0)
I["trishula"]='<path d="M24 17 V44 M24 5 c3 4 3 9 0 13 c-3 -4 -3 -9 0 -13 Z M13 7 c0 8 4 11 11 11 c7 0 11 -3 11 -11 M20 26 l8 6 M28 26 l-8 6 M20 26 h8 M20 32 h8"/>'
I["lotus"]='<path d="M24 9 c5 6 5 14 0 21 c-5 -7 -5 -15 0 -21 Z M24 30 c-6 -2 -11 -8 -12 -16 c6 2 10 8 12 16 M24 30 c6 -2 11 -8 12 -16 c-6 2 -10 8 -12 16 M24 30 c-8 2 -15 -1 -18 -6 c6 -2 13 0 18 6 M24 30 c8 2 15 -1 18 -6 c-6 -2 -13 0 -18 6 M11 36 q13 4 26 0"/>'
I["flauta"]='<g transform="rotate(-30 24 24)"><rect x="5" y="21" width="38" height="6" rx="3"/><circle cx="15" cy="24" r="1" fill="currentColor" stroke="none"/><circle cx="20" cy="24" r="1" fill="currentColor" stroke="none"/><circle cx="25" cy="24" r="1" fill="currentColor" stroke="none"/><circle cx="30" cy="24" r="1" fill="currentColor" stroke="none"/><path d="M38 27 l-2 9 M38 27 l1 9 M38 27 l4 8"/></g>'
oct=[]
for i in range(8):
    x,y=pt(18,22.5+i*45); oct.append(f"{f(x)} {f(y)}")
I["espelho"]='<path d="M'+" L".join(oct)+' Z"/><circle cx="24" cy="24" r="12"/><circle cx="24" cy="24" r="2"/><path d="M17 19 q2 -4 6 -5"/>'
I["espada"]='<path d="M24 4 l3 4 v23 h-6 v-23 Z M24 9 v21 M16 31 h16 M24 31 v8"/><circle cx="24" cy="42" r="2.5"/>'
I["lua-crescente"]='<path d="M30 7 a17 17 0 1 0 0 34 a13 13 0 1 1 0 -34 Z"/>'
I["lanca-joias"]='<path d="M9 39 L35 13 M35 13 l5 -7 l-7 3 M16 32 l2 2 M21 27 l2 2 M26 22 l2 2 M37 22 c-2 3 -2 5 0 5 s2 -2 0 -5 M31 28 c-2 3 -2 5 0 5 s2 -2 0 -5 M27 42 q7 -6 14 0"/>'
I["magatama"]='<path d="M26 7 a12 12 0 0 1 0 24 a6 6 0 0 0 -6 6 v3 c-7 -3 -11 -10 -11 -17 a16 16 0 0 1 17 -16 Z"/><circle cx="26" cy="19" r="3.2"/>'
I["torii"]='<path d="M6 12 q18 -6 36 0 M9 16.5 h30 M15 15 V43 M33 15 V43 M11 23 h26 M24 16.5 v6.5"/>'
I["machado"]='<path d="M19 8 V44 M19 10 h5 c9 0 14 6 14 13 c-7 0 -11 -2 -14 -5 h-5"/>'
I["compasso"]='<circle cx="24" cy="9" r="3"/><path d="M22.5 11.5 L12 42 M25.5 11.5 L36 42 M15 33 q9 5 18 0"/>'
I["trigramas"]='<g stroke-width="3.4"><path d="M10 13 h28 M10 24 h11 M27 24 h11 M10 35 h28"/></g>'
I["disco-bi"]='<circle cx="24" cy="24" r="18"/><circle cx="24" cy="24" r="6"/>'+dots(12,12,1.3)
I["arco"]='<path d="M15 5 c15 7 15 31 0 38 M15 5 V43 M7 24 H40 M40 24 l-5 -3 M40 24 l-5 3 M8 24 l-3 -3 M8 24 l-3 3 M11 24 l-3 -3 M11 24 l-3 3"/>'
I["encruzilhada"]='<circle cx="24" cy="24" r="20"/><path d="M10 10 L38 38 M38 10 L10 38"/><circle cx="24" cy="24" r="4.5" fill="currentColor" stroke="none"/>'+dots(4,13,1.4,0)
I["facao"]='<path d="M11 33 L33 10 c4 -3 8 1 5 5 L16 38 Z M16 38 l-7 7 M12 36 l4 4"/>'
I["oxe"]='<path d="M24 14 V44 M24 9 c-3 -5 -12 -5 -15 1 c4 6 11 8 15 6 Z M24 9 c3 -5 12 -5 15 1 c-4 6 -11 8 -15 6 Z M24 9 V5 M21 30 h6"/>'
I["abebe"]='<circle cx="24" cy="18" r="13"/><circle cx="24" cy="18" r="6.5"/>'.replace('r="13"','r="13"')+'<path d="M24 31 V45 M21 41 h6"/>'+"".join(f'<circle cx="{f(24+13*math.cos(math.radians(a)))}" cy="{f(18+13*math.sin(math.radians(a)))}" r="1.3" fill="currentColor" stroke="none"/>' for a in range(-90,270,30))
I["ofa"]='<path d="M9 27 q15 -15 30 0 M9 27 h30 M24 43 V7 M20 11 L24 7 L28 11 M22 42 l2 -3 l2 3"/>'
I["serpente-emplumada"]='<path d="M24 40 c-9 0 -14 -6 -14 -12 c0 -7 6 -11 12 -11 c5 0 9 4 9 8 c0 4 -3 6 -6 6 c-3 0 -4 -2 -4 -4 M24 40 h7 c3 0 6 -2 8 -5 l-4 4 l5 1 c-2 2 -5 3 -9 3 M10 28 l-4 -1 M11 21 l-3.5 -2.5 M16 15.5 l-2 -3.5 M23 13.5 l0 -4 M30 16 l3 -3 M34 22 l4 -1"/><circle cx="35" cy="38" r="0.9" fill="currentColor" stroke="none"/>'
I["espelho-fumegante"]='<circle cx="24" cy="30" r="11"/><circle cx="24" cy="30" r="6" fill="currentColor" fill-opacity=".25"/><path d="M18 17 c-4 -4 2 -6 0 -11 M24 17 c-4 -4 2 -6 0 -11 M30 17 c-4 -4 2 -6 0 -11"/>'
I["escudo-flechas"]='<path d="M7 9 L41 43 M41 9 L7 43 M7 9 l1 4 M7 9 l4 1 M41 9 l-1 4 M41 9 l-4 1"/><circle cx="24" cy="24" r="12" fill="var(--bg-950,#0c0908)"/>'+'<circle cx="24" cy="24" r="1.6" fill="currentColor" stroke="none"/><circle cx="18.5" cy="18.5" r="1.6" fill="currentColor" stroke="none"/><circle cx="29.5" cy="18.5" r="1.6" fill="currentColor" stroke="none"/><circle cx="18.5" cy="29.5" r="1.6" fill="currentColor" stroke="none"/><circle cx="29.5" cy="29.5" r="1.6" fill="currentColor" stroke="none"/><path d="M19 36 l-1 5 M24 36 v6 M29 36 l1 5"/>'
I["chuva"]='<path d="M13 25 a6 6 0 0 1 2 -11 a9 9 0 0 1 17 -2 a6.5 6.5 0 0 1 3 13 Z M16 30 l-2 6 M24 30 l-2 6 M32 30 l-2 6 M20 38 l-2 6 M28 38 l-2 6"/>'
I["bola"]='<path d="M14 15 a10 6 0 1 0 20 0 a10 6 0 1 0 -20 0 M19 15 a5 3 0 1 0 10 0 a5 3 0 1 0 -10 0 M24 9 V4"/><circle cx="24" cy="34" r="9"/><path d="M17 29 q7 4 14 0"/>'
I["pedra-do-sol"]='<circle cx="24" cy="24" r="20"/><circle cx="24" cy="24" r="13"/><circle cx="24" cy="24" r="5"/>'+tri_rays(8,13,19.5,8,-90)+dots(16,9,0.9)
I["yinyang"]='<circle cx="24" cy="24" r="19"/><path d="M24 5 a19 19 0 0 1 0 38 a9.5 9.5 0 0 1 0 -19 a9.5 9.5 0 0 0 0 -19 Z" fill="currentColor" fill-opacity=".3"/><circle cx="24" cy="14.5" r="2.4"/><circle cx="24" cy="33.5" r="2.4" fill="currentColor" stroke="none"/>'
I["buzio"]='<ellipse cx="24" cy="24" rx="12" ry="17"/><path d="M24 11 c-2.5 8 -2.5 18 0 26 M21.5 15 h-3 M21 19 h-3.5 M21 23 h-3.5 M21 27 h-3.5 M21.5 31 h-3 M26.5 15 h3 M27 19 h3.5 M27 23 h3.5 M27 27 h3.5 M26.5 31 h3"/>'
I["yggdrasil"]='<circle cx="24" cy="24" r="20"/><path d="M24 34 V20 M24 20 L14 11 M24 20 L34 11 M24 20 V7 M24 25 L13 19 M24 25 L35 19 M19 15.5 l-5 1 M29 15.5 l5 1 M24 34 L14 41 M24 34 L34 41 M24 34 V44"/>'
sys.stdout.reconfigure(encoding="utf-8")
js="/* Emblemas em traço (SVG, viewBox 0 0 48 48) das divindades e tradições do MYTHOS. Gerado por tools/gen_icons.py — edite lá, não aqui. */\nwindow.MYTHOS_ICONS = "+json.dumps(I,ensure_ascii=False,indent=1)+";\n\nwindow.mythosIcon = function (key, cls) {\n  const body = window.MYTHOS_ICONS[key];\n  if (!body) return \"\";\n  return `<svg class=\"${cls || \"icon\"}\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">${body}</svg>`;\n};\n"
open(sys.argv[1],"w",encoding="utf-8").write(js)
print(len(I),"icons")
