import json, html
import os, base64, io
from PIL import Image, ImageChops
IMG="file://"+os.path.abspath(os.path.join(os.path.dirname(__file__),"../../../img"))+"/"
def foto(cod):
    """Foto con fondo blanco: se le quita el margen blanco y va entera (contain). Las demás llenan el cuadro (cover)."""
    im=Image.open(IMG[7:]+cod+".jpg").convert("RGB")
    esq=[im.getpixel(p) for p in((2,2),(im.width-3,2),(2,im.height-3),(im.width-3,im.height-3))]
    if min(min(e) for e in esq)<245: return IMG+cod+".jpg","cover"
    d=ImageChops.difference(im,Image.new("RGB",im.size,"white")).convert("L").point(lambda v:255 if v>14 else 0)
    b=d.getbbox(); m=30
    im=im.crop((max(0,b[0]-m),max(0,b[1]-m),min(im.width,b[2]+m),min(im.height,b[3]+m)))
    o=io.BytesIO(); im.save(o,"PNG")
    return "data:image/png;base64,"+base64.b64encode(o.getvalue()).decode(),"contain"
C={
 "COMBO-N01":("Combo Chispa Barranquillera",[("POL-001","Volcán pequeño","x10"),("POL-010","Chispita Mariposa","x12"),("POL-027","Traqui Traqui","cartilla 4 hojas")]),
 "COMBO-N02":("Combo Familiar",[("POL-001","Volcán pequeño","x10"),("POL-010","Chispita Mariposa","x12"),("POL-014","Rosita","caja x72"),("POL-027","Traqui Traqui","cartilla 4 hojas")]),
 "COMBO-N03":("Combo Fiesta",[("POL-010","Chispita Mariposa","x12"),("POL-014","Rosita","caja x72"),("POL-040","Metralleta","x40"),("POL-046","Torta 25 luces","1 unidad"),("POL-027","Traqui Traqui","cartilla 4 hojas")]),
 "COMBO-N04":("Combo Premium Barranquilla",[("POL-008","Cuco grande","x6"),("POL-007","Cuco pequeño","caja x12"),("POL-014","Rosita","caja x72"),("POL-040","Metralleta","x40"),("POL-062","Torta 36 El Peñol","1 unidad"),(None,"Mini bazuka","1 unidad"),("POL-020","Soplona 30 tiros","docena x12")]),
}
BURST='''<svg viewBox="0 0 100 100" class="burst"><g stroke-linecap="round">'''+"".join(
 f'<line x1="50" y1="50" x2="{50+40*__import__("math").cos(a*0.5236):.1f}" y2="{50+40*__import__("math").sin(a*0.5236):.1f}" stroke="{["#ffd54a","#ff7a1a","#ff3d7f"][a%3]}" stroke-width="5"/>' for a in range(12))+'<circle cx="50" cy="50" r="9" fill="#fff3c4"/></g></svg>'
css='''
*{box-sizing:border-box;margin:0;padding:0}
body{width:800px;height:600px;font-family:Inter,sans-serif;overflow:hidden}
.wrap{width:800px;height:600px;position:relative;background:
 radial-gradient(circle at 85% 8%,rgba(255,196,0,.35),transparent 35%),
 radial-gradient(circle at 8% 95%,rgba(255,61,127,.25),transparent 40%),
 linear-gradient(150deg,#1b1030 0%,#0b0714 60%,#1a0d05 100%);color:#fff;padding:92px 36px 40px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}
.tag{display:inline-block;background:linear-gradient(90deg,#d4af37,#ffd54a);color:#1a1200;font-weight:800;font-size:13px;letter-spacing:2px;padding:5px 12px;border-radius:999px}
h1{font-family:Montserrat,Inter,sans-serif;font-weight:900;font-size:36px;line-height:1.05;letter-spacing:-.5px}
h1 span{color:#ffd54a}
.sub{margin-top:6px;color:#e9dcff;font-size:15px;font-weight:500}.sub b{color:#ffd54a;font-weight:700}
.edad{flex:none;width:64px;height:64px;border-radius:50%;border:3px solid #ff3d3d;color:#fff;font-weight:900;font-size:22px;display:flex;align-items:center;justify-content:center;background:rgba(255,61,61,.15)}
.grid{flex:1;min-height:0;display:grid;gap:12px;align-content:center}
.bot{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;margin-top:16px}
.spark{position:absolute;top:22px;left:50%;transform:translateX(-50%);color:#ffd54a;font-size:13px;letter-spacing:6px;font-weight:800;opacity:.85}
.tile{min-height:0;background:#fff;border-radius:16px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 8px 22px rgba(0,0,0,.45);border:2px solid rgba(255,213,74,.55)}
.ph{flex:1;min-height:0;background:#fff center/cover no-repeat}
.ph.none{background:radial-gradient(circle,#3a1f5c,#140a22);display:flex;align-items:center;justify-content:center}
.burst{width:62%;height:62%}
.lb{background:#140a22;padding:7px 9px 8px;text-align:center}
.lb b{display:block;font-size:15px;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lb i{display:block;font-style:normal;font-size:13px;color:#ffd54a;font-weight:600}
.foot{display:flex;justify-content:space-between;align-items:center;margin-top:16px;font-size:13px;color:#cbbfe0;font-weight:600;letter-spacing:.5px}
.foot strong{color:#ffd54a}
'''
for code,(name,items) in C.items():
    n=len(items); cols={3:3,4:2,5:3,7:4}[n]; rows=(n+cols-1)//cols
    tiles=""
    for img,t,p in items:
        if img: url,modo=foto(img)
        ph=f'<div class="ph" style="background-image:url({url});background-size:{modo}"></div>' if img else f'<div class="ph none">{BURST}</div>'
        tiles+=f'<div class="tile">{ph}<div class="lb"><b>1 {html.escape(t)}</b><i>{html.escape(p)}</i></div></div>'
    words=name.split(" ",1)
    title=f'{words[0]} <span>{html.escape(words[1])}</span>'
    extra=""
    if n==5: extra=".grid{grid-template-columns:repeat(6,1fr)} .grid .tile{grid-column:span 2} .grid .tile:nth-child(4){grid-column:2 / span 2}"
    if n==7: extra=".grid .tile:nth-child(n+5){} .grid{grid-template-columns:repeat(8,1fr)} .grid .tile{grid-column:span 2} .grid .tile:nth-child(5){grid-column:2 / span 2}"
    doc=f'''<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@800;900&display=block" rel="stylesheet">
<style>{css} .grid{{grid-template-columns:repeat({cols},1fr);grid-template-rows:repeat({rows},1fr)}} {extra}</style></head>
<body><div class="wrap">
<div class="grid">{tiles}</div>
<div class="bot"><div><h1>{title}</h1><div class="sub">Incluye {n} productos · <b>pirotecniabarranquilla.com</b> · solo mayores de edad</div></div><div class="edad">+18</div></div>
</div></body></html>'''
    open(f"{code}.html","w").write(doc)
print("ok")
