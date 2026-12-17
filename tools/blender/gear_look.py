# 4.5.0 장비 아이콘의 빛깔 묶음: 재질 단계(iron · steel · gild · star · gold)와 전설의 색 이름(l_<이름>)마다 같은 재질을 쓴다.
#   import gear_look as GL;  L = GL.look('steel')  또는 GL.look('l_ember')
#   L.metal 주 금속 · L.metal_d 어두운 금속 · L.trim 테/장식 · L.cloth 천/가죽의 주색 · L.cloth_d 어두운 쪽 · L.wood 자루/활대 · L.gem 보석(빛남) · L.legend 전설인가
#   LEG[계열] = 그 계열의 전설이 쓰는 색 이름들 (렌더할 l_* 목록)
import bl_lib as B
import bpy

def lin(h):
    h = h.lstrip('#'); r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    f = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (f(r), f(g), f(b), 1)

# 게임의 색 묶음 (view.js 의 C 표: [주색, 어두운 색, 밝은 색])
C = {
    'green': ('#79c267', '#3f8f4c'), 'blue': ('#62b0ee', '#3572b8'), 'gold': ('#f6cf57', '#c08f2c'), 'ember': ('#f09a4a', '#b8642a'),
    'red': ('#e0525e', '#9c2f45'), 'purple': ('#b181e6', '#7446ad'), 'teal': ('#4cc0b0', '#2a7f78'), 'ice': ('#9fe8ec', '#4f9fc0'),
    'steel': ('#cdd5e3', '#8f9ab3'), 'iron': ('#8f9ab3', '#5b6480'), 'stone': ('#a9a394', '#6f6a5c'), 'bone': ('#efe6d0', '#b9ae96'),
    'wood': ('#a8754a', '#6f4a2c'), 'leather': ('#8a5a36', '#5e3a22'), 'grey': ('#7d7a8a', '#4c4858'), 'dark': ('#4c4060', '#2b2440'),
    'bomb': ('#57524a', '#36322d'), 'paper': ('#e9e2d0', '#b9ae96'), 'white': ('#f4efe2', '#b9ae96'), 'shadow': ('#3a3350', '#1b1626'),
}
METALLIC = {'steel', 'iron', 'gold'}                      # 금속으로 빛나는 색
GLOW = {'ember': 1.6, 'ice': 0.8, 'purple': 0.5, 'teal': 0.4, 'blue': 0.4}      # 살짝 스스로 빛나는 색 (전설)

LEG = {
    'sword': ['bone', 'ember', 'gold', 'grey', 'iron', 'red', 'steel', 'wood'], 'lance': ['bone', 'gold', 'ice', 'iron', 'red', 'steel'],
    'bow': ['ember', 'gold', 'shadow', 'teal', 'wood'], 'wand': ['bone', 'gold', 'iron', 'stone', 'white'], 'staff': ['blue', 'dark', 'ember', 'paper', 'purple', 'wood'],
    'fist': ['blue', 'iron', 'leather', 'red', 'steel', 'stone'],
    'heavy': ['blue', 'bomb', 'bone', 'green', 'iron', 'steel', 'stone', 'teal'], 'light': ['dark', 'green', 'grey', 'leather', 'purple', 'red', 'stone', 'wood'],
    'robe': ['blue', 'dark', 'green', 'ice', 'shadow', 'teal', 'white'], 'gi': ['ember', 'grey', 'shadow', 'white'],
}
BANDS = ['iron', 'steel', 'gild', 'star', 'gold']
def variants(cat): return BANDS + ['l_' + p for p in LEG[cat]]

class Look: pass

def _col(name, col, metal, rough, glow=0.0):
    m = B.mat(name, col, 1.0 if metal else 0.0, rough, **({} if metal else {'Coat_Weight': 0.5, 'Coat_Roughness': 0.15}))
    if glow:
        b = m.node_tree.nodes.get('Principled BSDF'); b.inputs['Emission Color'].default_value = col; b.inputs['Emission Strength'].default_value = glow
    return m

def look(v):
    """v: 'iron' | 'steel' | 'gild' | 'star' | 'gold' | 'l_<색 이름>'.  reset() 뒤에 부른다 (재질을 새로 만든다)."""
    L = Look(); L.name = v; L.legend = v.startswith('l_') or v == 'gold'
    L.wood = B.mat('wood', lin('#6f4a2c'), 0.0, 0.6); L.leather = B.leather(lin('#5e3a22'), 0.6)
    L.black = B.lacquer(); L.ivory = B.ivory()
    if v == 'iron':
        L.metal = _col('metal', (0.30, 0.31, 0.35, 1), True, 0.42); L.metal_d = _col('metal_d', (0.13, 0.135, 0.16, 1), True, 0.5); L.trim = _col('trim', (0.2, 0.2, 0.23, 1), True, 0.45)
        L.cloth = _col('cloth', lin('#7d7a8a'), False, 0.75); L.cloth_d = _col('cloth_d', lin('#4c4858'), False, 0.8); L.gem = _col('gem', (0.3, 0.31, 0.35, 1), True, 0.4)
    elif v == 'steel':
        L.metal = B.steel(0.26); L.metal_d = _col('metal_d', (0.3, 0.31, 0.35, 1), True, 0.36); L.trim = B.steel(0.3)
        L.cloth = _col('cloth', lin('#cdd5e3'), False, 0.7); L.cloth_d = _col('cloth_d', lin('#8f9ab3'), False, 0.75); L.gem = B.steel(0.2)
    elif v == 'gild':
        L.metal = _col('metal', (0.82, 0.74, 0.56, 1), True, 0.22); L.metal_d = _col('metal_d', (0.42, 0.36, 0.26, 1), True, 0.34); L.trim = B.gold(0.22, (0.9, 0.62, 0.2, 1))      # 금 테 단계: 강철과 한눈에 갈리게 몸통도 따뜻한 빛
        L.cloth = _col('cloth', lin('#e6e0d0'), False, 0.65); L.cloth_d = _col('cloth_d', lin('#b9ae96'), False, 0.7); L.gem = B.gold(0.2)
    elif v == 'star':
        L.metal = _col('metal', lin('#a584ff'), True, 0.2); L.metal_d = _col('metal_d', lin('#5a2fa8'), True, 0.3); L.trim = B.gold(0.22)      # 별빛 단계: 짙은 보랏빛
        L.cloth = _col('cloth', lin('#b181e6'), False, 0.6); L.cloth_d = _col('cloth_d', lin('#7446ad'), False, 0.65); L.gem = B.emit(lin('#c9a8ff'), 0.9)
    elif v == 'gold':
        L.metal = B.gold(0.2, (0.86, 0.62, 0.24, 1)); L.metal_d = B.gold(0.32, (0.55, 0.36, 0.12, 1)); L.trim = B.gold_hi(0.2)
        L.cloth = _col('cloth', lin('#f6cf57'), False, 0.6); L.cloth_d = _col('cloth_d', lin('#c08f2c'), False, 0.65); L.gem = B.emit(lin('#ffd98a'), 0.8)
    else:
        p = v[2:]; a, d = C[p]; me = p in METALLIC; gl = GLOW.get(p, 0.0)
        L.metal = B.gold(0.2, (0.86, 0.62, 0.24, 1)) if p == 'gold' else _col('metal', lin(a), me, 0.24 if me else 0.32, gl * 0.35)
        L.metal_d = _col('metal_d', lin(d), me, 0.34 if me else 0.4)
        L.trim = B.gold(0.22)                                                  # 전설은 늘 금 테
        L.cloth = _col('cloth', lin(a), False, 0.62, gl * 0.15); L.cloth_d = _col('cloth_d', lin(d), False, 0.7)
        L.gem = B.emit(lin(a), 0.9 + gl * 0.3) if p not in ('shadow', 'dark', 'bomb', 'iron', 'grey', 'stone') else B.emit(lin('#c9a8ff'), 0.8)      # 4.5.0: 보석이 하얗게 날아가지 않게 낮은 빛 (제 빛깔이 보인다)
    return L
