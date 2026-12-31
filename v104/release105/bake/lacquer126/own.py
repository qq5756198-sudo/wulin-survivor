# 只有外形的底板：令牌、琴身、鞘、签筒、符纸、玉璧。花样和材料都另外上
import math
def S(w,h,b): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" fill="#fff">{b}</svg>'
def P(d): return f'<path d="{d}"/>'
def dots(n,cx,cy,r,q,a0=0): return ''.join(f'<circle cx="{cx+r*math.cos(a0+i*2*math.pi/n):.1f}" cy="{cy+r*math.sin(a0+i*2*math.pi/n):.1f}" r="{q}"/>' for i in range(n))
SH={
 # 令牌：上圆下方，顶上一个穿绳的孔
 'plaque':S(200,300,P('M100 0C150 0 176 24 182 62L200 84V276L184 300H16L0 276V84L18 62C24 24 50 0 100 0ZM100 24a15 15 0 1 0 .1 0Z')),
 'plaque-rim':S(200,300,'<path fill="none" stroke="#fff" stroke-width="9" d="M30 96H170V268H30Z"/>'),
 # 古琴：琴身、弦、徽位、岳山分开，各上各的材料
 'qin':S(100,300,P('M24 5Q50 -3 76 5L83 62Q85 80 77 92Q73 101 77 111L80 196Q73 208 73 220L70 287Q50 299 30 287L27 220Q27 208 20 196L23 111Q27 101 23 92Q15 80 17 62Z')),
 'qin-strings':S(100,300,''.join(f'<rect x="{33+i*7.6:.1f}" y="34" width="2.7" height="246"/>' for i in range(5))),
 'qin-bridge':S(100,300,'<rect x="24" y="24" width="52" height="8" rx="3"/><rect x="33" y="280" width="34" height="7" rx="3"/>'),
 'qin-hui':S(100,300,''.join(f'<circle cx="26.5" cy="{y}" r="3.1"/>' for y in (56,128,150,172,194,236,258))),
 # 刀鞘：鞘身、两道箍、鞘口和鞘尾
 'sheath':S(80,300,P('M14 34H66L62 268H18Z')),
 'sheath-fit':S(80,300,P('M8 4Q40 -4 72 4V36H8ZM12 92H68V112H12ZM14 168H66V186H14ZM16 252H64L58 284Q40 308 22 284Z')),
 # 签筒
 'cup':S(200,240,P('M8 0H192L178 224Q100 256 22 224Z')),
 'cup-band':S(200,240,P('M6 14H194L192 40H8ZM21 196H179L177 216H23Z')),
 'stick':S(40,300,P('M4 14Q20 -8 36 14V300H4Z')),
 'stick-tip':S(40,300,P('M4 14Q20 -8 36 14V70H4Z')),
 # 符纸
 'fu':S(120,300,P('M0 0H120V286L108 300L96 286L84 300L72 286L60 300L48 286L36 300L24 286L12 300L0 286Z')),
 # 玉璧
 'bi':S(300,300,P('M150 0a150 150 0 1 0 .1 0ZM150 94a56 56 0 1 1 -.1 0Z')),
 'bi-grain':S(300,300,dots(20,150,150,124,8.5)+dots(15,150,150,98,8.5,.2)+dots(10,150,150,74,7,.1)),
 'bi-rim':S(300,300,'<circle cx="150" cy="150" r="146" fill="none" stroke="#fff" stroke-width="8"/><circle cx="150" cy="150" r="58" fill="none" stroke="#fff" stroke-width="8"/>'),
 # 冲击波、裂纹
 'arcs':S(300,300,''.join(f'<path fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" d="M{150+s*r*.62:.0f} {150-r*.78:.0f}A{r} {r} 0 0 {1 if s>0 else 0} {150+s*r*.62:.0f} {150+r*.78:.0f}"/>' for s in (-1,1) for r in (112,146))),
 'strap':S(300,200,'<path fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" d="M52 6C64 120 110 176 150 190C190 176 236 120 248 6"/>'),
 'yang':S(300,300,P('M150 0A150 150 0 0 1 150 300A75 75 0 0 1 150 150A75 75 0 0 0 150 0Z')),
 'yin':S(300,300,P('M150 300A150 150 0 0 1 150 0A75 75 0 0 1 150 150A75 75 0 0 0 150 300Z')),
 'ring':S(300,300,'<circle cx="150" cy="150" r="138" fill="none" stroke="#fff" stroke-width="24"/>'),
 'rays':S(300,300,''.join(P(f'M{150+86*math.cos(a-.10):.1f} {150+86*math.sin(a-.10):.1f}L{150+r*math.cos(a):.1f} {150+r*math.sin(a):.1f}L{150+86*math.cos(a+.10):.1f} {150+86*math.sin(a+.10):.1f}Z') for i in range(16) for a in [i*math.pi/8] for r in [148 if i%2==0 else 122])),
 'disc':S(300,300,'<circle cx="150" cy="150" r="150"/>'),
 'ticks':S(300,300,''.join(f'<path stroke="#fff" stroke-width="{9 if i%2==0 else 6}" d="M{150+(98 if i%2==0 else 112)*math.cos(a):.1f} {150+(98 if i%2==0 else 112)*math.sin(a):.1f}L{150+132*math.cos(a):.1f} {150+132*math.sin(a):.1f}"/>' for i in range(24) for a in [i*math.pi/12])),
 'wedge':S(300,300,P('M150 150L38 232L56 256Z')),
 'ears':S(300,120,P('M30 120V34Q30 0 64 0Q98 0 98 34V120H76V36Q76 22 64 22Q52 22 52 36V120ZM202 120V34Q202 0 236 0Q270 0 270 34V120H248V36Q248 22 236 22Q224 22 224 36V120Z')),
 'sheet':S(220,300,P('M0 0H220V300H0Z')),
 'grid':S(300,300,''.join(f'<path stroke="#fff" stroke-width="5" d="M{24+i*42} 24V276M24 {24+i*42}H276"/>' for i in range(7))),
 'stele-half':S(200,300,P('M14 300V84Q14 12 86 10L132 8L112 62L150 96L116 148L158 190L122 236L146 300Z')),
 'lines':S(240,260,'<path stroke="#fff" stroke-width="13" stroke-linecap="round" d="M66 80V224M112 70V200M158 90V216"/>'),
 'crack':S(100,300,P('M58 0L28 84L52 96L18 178L48 186L30 300L78 164L50 156L80 74L54 66Z')),
}
