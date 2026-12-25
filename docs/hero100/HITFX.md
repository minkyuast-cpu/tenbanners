# 평타 작가 안내서

영웅 390명이 저마다 자기다운 기본 공격을 갖는다. 작가 한 명이 한 병과 39명을 맡아 **`src/hitfx_<병과>.js` 한 파일만** 쓴다.
틀(`src/hitfx.js`)과 `build.js`, 다른 소스는 고치지 않는다. 자리는 `build.js` 에 이미 있다.
본보기 열둘은 `src/hitfx.js` 에 있다: musashi stibu(보병) · zenitsu(기병) · toni(비병) · jinbe(해병) · guanyu(창병) · riza(궁병) · luffy pito(승려) · dokja(신관) · elssa(법사) · doflamingo(사교). 이 열둘은 다시 쓰지 않는다. 두 번 쓰면 검사에 걸린다.

본보기의 그림: `docs/hero100/hitfx_sheet.jpg` (줄마다 한 사람, 1타 · 2타 · 치명타 막타를 시간 차례로).

## 한 줄이 한 사람

```js
// src/hitfx_inf.js
(function () { 'use strict'; var S = DS.HITFX.set;
S('soro', { c: ['#b8f0c0', '#2f7f56', '#ffffff'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [ ['slash', { a: -20 }], ['slash', { a: -20, flip: 1 }], [['cross', {}], ['cut', { a: 0, d: 0.06 }]] ],
  aw: { c: ['#e0c8ff', '#4a2a78', '#ffffff'], add: [['cut', { a: 25, len: 30, d: 0.05 }]] },
  crit: [['claw', { n: 3, a: 10 }]] });      // 세 칼: 막타에 줄이 셋
})();
```

| 칸 | 뜻 |
|---|---|
| `c` | 빛깔 셋 `[몸빛, 그늘, 심]`. 여섯 자리 `#rrggbb`. 하나만 주면 그늘은 저절로 어둡게 |
| `hits` | 번갈아 나오는 동작. 보통 셋(1타 · 2타 · 막타), 다섯까지. 3초 쉬면 처음부터 |
| `hit` | 맞는 자리. 하나 또는 목록. 없으면 `spark`, 없애려면 `[]` |
| `body` | 몸짓 (아래 표) |
| `snd` | 소리 한 겹 (아래 표). 타격 소리는 게임이 낸다. 여기 것은 그 위에 얇게 얹힌다 |
| `strike` | 바탕 타격 소리를 바꿀 때만: `Edge` 날 · `Pike` 찌르기 · `Fist` 주먹 · `Arrow` · `Bolt`. 칼 병과의 주먹 영웅이면 `Fist` |
| `s` | 사람 전체의 크기 배율 (0.9 ~ 1.15 안에서) |
| `aw` | 각성하면 달라지는 몫: `c` `s` `hits` `hit` `body` `snd` `strike` `crit` 을 바꾸거나, `add` 로 모든 동작에 조각을 더한다 |
| `crit` | 치명타의 덤. 이때 본 동작은 저절로 1.2배 커진다. 없으면 고리와 불똥 |

**조각**은 `'이름'` 또는 `['이름', { 값 }]`. **한 동작**은 조각 하나, 조각들의 목록 `[[…], […]]`, 또는 `{ fx: 조각들, hit: …, body: …, snd: …, strike: …, c: … }` (그 동작만 다르게).
동작의 **첫 조각이 주인공**이다. 닿는 때를 정하고, 가벼운 설정이거나 아주 붐비면 첫 조각만 남는다(여럿이 함께 치면 맞는 자리도 첫 것만, 수도 절반 아래로). 그 사람다움은 첫 조각에 담는다.

모든 조각이 받는 값: `d` 늦게 시작(초, 0.16까지) · `dur` 길이(0.06~0.35) · `s` 크기 · `x` 앞으로 · `y` 아래로 비키기(화소, 한 칸이 16) · `flip: 1` 위아래 뒤집기 · `c` 이 조각만의 빛깔 셋 · `n` 개수(8까지).

## 도구: 가까이

| 이름 | 뜻 | 값 (기본) |
|---|---|---|
| `slash` | 초승달 베기 | `r` 반지름 10 · `w` 두께 3.6 · `arc` 벌림 150 · `a` 기울기(도) · `glow: 1` 빛 · `g` 끝에 드는 그림 |
| `wide` `nick` | 넓은 베기 · 좁고 빠른 베기 | slash 와 같다 |
| `cut` | 곧은 한 줄 | `len` 26 · `w` 2.6 · `a` -38 · `glow` |
| `cross` | 엇갈려 두 줄 | `len` 24 · `w` · `a` 40 |
| `rise` | 올려베기 | `r` 11 · `w` 4 · `g` |
| `stab` | 찌르기 (두 칸도 닿는다) | `len` 20 · `w` 3 · `a` · `g` 창끝 그림 |
| `flurry` | 잇달아 찌르기 | `n` 4 · `len` · `gap` |
| `fist` `jab` `front` | 주먹 · 짧은 주먹 · 앞차기 | `g` 'fist' · `gs` 그림 크기 0.85 · `rch` 뻗는 거리 |
| `rush` | 연타 | `n` 5 · `g` · `gs` · `sp` 흩어짐 |
| `palm` | 손바닥과 밀려가는 기운 | `g` · `n` 고리 수 · `r` |
| `kick` `stomp` | 돌려차기 · 밟기 | swing · smash 와 같다 |
| `claw` | 할퀴기 | `n` 3 · `r` · `w` · `gap` · `a` |
| `swing` `axe` `scythe` | 무엇이든 휘두르기 | `g` 'club' · `gs` 1 · `r` 11 · `w` · `arc` · `a` |
| `smash` | 위에서 내려찍기 | `g` 'hammer' · `gs` · `h` 높이 13 |
| `whip` | 채찍 · 늘어나는 팔 · 혀 | `amp` 휘는 정도 8 · `w` 1.7 · `g` 끝에 다는 것 |
| `chain` | 사슬 | `g` 'ball' · `gs` · `w` · `spin` |
| `saw` | 도는 톱과 불똥 | `g` 'saw' · `gs` · `n` · `spin` |
| `bash` | 방패 밀치기 | `g` 'shield' · `gs` · `rch` |
| `bite` | 물기 | `r` 9 · `n` 이빨 수 |
| `spin` | 제자리에서 돌며 베기 | `r` 15 · `w` · `n` |
| `dash` | 꿰뚫고 지나가는 줄 | `n` 3 · `gap` · `over` 지나치는 길이 · `w` |
| `grip` | 보이지 않는 힘으로 조이기 | `r` 9 · `n` |
| `bind` | 줄로 감기 | `n` 3 · `r` · `w` |
| `blast` | 터지기 | `r` 11 · `n` |
| `pillar` | 빛 · 물 · 불 기둥 | `h` 26 · `w` 7 |
| `spike` | 땅에서 솟는 가시 | `n` 3 · `g` 'thorn' · `gs` · `gap` |
| `drop` | 하늘에서 떨어지기 | `g` 'rock' · `gs` · `h` 30 · `n` · `gap` · `lean` · `rot` 90 · `spin` |
| `glitch` | 끊겨 어긋난 조각 베기 | `n` · `len` · `a` (끊긴 무리의 말투라 영웅에게는 아껴 쓴다) |

## 도구: 날아가는 것

| 이름 | 뜻 | 값 (기본) |
|---|---|---|
| `arrow` | 화살 | `n` · `gap` · `len` 10 · `w` 꼬리 · `wood` 살대 빛깔 · `g` 촉 그림 |
| `bullet` | 총구의 불과 총알 | `n` 발 수 · `len` · `w` · `muz` 불 크기 |
| `throw` | 무엇이든 던지기 | `g` · `gs` · `h` 포물선 · `spin` · `rot` · `tr` 꼬리 · `n` · `gap` |
| `shuriken` `knife` `card` `note` `page` `charm` `ice` `hand` `bomb` `spear` `coin` | throw 에 그림을 넣어 둔 것 | throw 와 같다 |
| `disc` | 갔다가 돌아오는 것 | `g` 'disc' · `gs` · `h` 휘는 정도 · `spin` |
| `beam` `eyebeam` | 곧은 빛 · 두 눈의 빛 | `w` 4 · `n` · `gap` |
| `orb` | 마법알 | `r` 3.2 · `h` 휘기 · `n` · `gap` |
| `fire` | 불덩이 | `gs` |
| `zap` | 번개 | `w` · `jit` 꺾임 · `n` |
| `water` | 물줄기 | `w` 4.6 · `amp` |
| `gust` | 바람 칼날 | `r` 8 · `w` · `n` |
| `pulse` | 소리 · 기운의 고리 | `n` 3 · `r` 7 · `w` |
| `thread` | 여러 가닥의 실 | `n` 5 · `fan` 벌림 · `w` |
| `web` | 날아가 펼쳐지는 거미줄 | `gs` · `w` |
| `swarm` | 작은 것들의 떼 | `g` 'bat' · `n` 5 · `gs` · `amp` |
| `wave` | 땅을 타고 솟아 가는 줄 | `g` 'thorn' · `n` 5 · `gs` |

가까운 병과도 날아가는 것을 쓸 수 있고, 먼 병과도 가까운 도구를 쓸 수 있다(맞는 이 앞에서 나온다). 근접 병과의 거리는 한 칸이라 `beam` · `thread` 는 짧게 보인다.

## 맞는 자리

`spark` 불똥 · `pow` 별 튐 · `ring` 고리 · `slit` 베인 빛 · `smoke` 연기 · `ink` 먹물 · `crack` 금 가는 땅 · `drop` 물방울 · `frost` 얼음 조각 · `snow` 눈송이 · `petal` 꽃잎 · `leaf` 나뭇잎 · `feather` 깃털 · `star` 별 · `shard` 빛 조각 · `chip` 돌 부스러기 · `flame` 불꽃 · `ember` 불티 · `bubble` 거품 · `note` 음표 · `heart` 하트 · `coin` 동전 · `page` 책장 · `card` 카드 · `bat` 박쥐 · `butterfly` 나비 · `flash` 작은 번개 · `gear` 톱니 · `skull` 해골 · `cube` 네모 조각 · `bone` 뼈 조각

값: `n` 개수 · `sp` 퍼짐 1 · `gs` 낱개 크기 · `c` 빛깔 · `g` 다른 그림. 물방울 · 꽃잎 · 불꽃처럼 제 빛깔이 있는 것은 사람의 `c` 를 따르지 않는다. 바꾸려면 `c` 를 준다.
`hits` 안에 조각으로 넣을 수도 있다: `[['cut', {}], ['petal', { n: 6 }]]`. 피는 그리지 않는다.

## 작은 그림 (`g`)

몸 `fist foot palm paw hand eye fang` · 무기 `sword katana bigsword knife kunai spear halberd trident axe hammer club mace staff scythe hook ball wrench broom pan umbrella shield saw gear` · 던지는 것 `shuri star disc hoop card page charm book coin rock bomb potion bone skull tile cube carrot candy rocket` · 자연과 짐승 `flame shard snow drop petal leaf feather bat bird bug butterfly fish heart moon note bubble cloud thorn flash bell web`

없는 물건은 제 파일에 새로 그린다. 앞이 +x, 위가 -y, 크기는 ±6 안팎(자루 달린 것은 자루가 -x 쪽으로 -12까지). `a` `b` `c` 는 빛깔 셋의 자리, `:굵기` 를 붙이면 긋는다. 어두운 테는 저절로 두른다. 이름 앞에 병과를 붙인다.

```js
DS.HITFX.glyph('inf_flag', ['b:1', 'M-10 0L4 0', 'a', 'M4-5L-3-4L-3 .4L4 .2Z']);
```

도구가 꼭 하나 더 있어야 하면 `DS.HITFX.kind('inf_이름', { dur, hit, fly, fr, o, draw: function (g, p, f, o) {} })` 로 제 파일에 더한다. 한 병과에 셋까지. `p.c0 p.c1 p.c2` 빛깔 · `p.L` 거리 · `f` 0~1. `Math.random` 과 그러데이션, 새 캔버스는 쓰지 않는다. 앞의 도구를 섞어 되는지 먼저 본다.

## 몸짓과 소리

| `body` | |
|---|---|
| `lean` | 앞으로 내딛기 (가까운 것의 기본) |
| `back` | 쏘고 살짝 물러나기 (먼 것의 기본) |
| `dash` `low` `pull` | 크게 파고들기 · 낮게 파고들기 · 당겼다가 내지르기 |
| `hop` `float` `spin` `rapid` `still` | 뛰어오르기 · 떠오르기 · 한 바퀴 · 잘게 연타 · 꼼짝 않기 |

`snd`: `gun` 총 · `laser` 광선 · `blade` 맑은 칼 · `heavy` 무거운 날 · `rubber` 튕김 · `whip` 채찍 · `chain` 사슬 · `saw` 톱 · `fire` · `ice` · `zap` 번개 · `water` · `wind` · `dark` · `holy` 종 · `note` 악기 · `paper` 종이 · `coin` 작은 쇠 · `mind` 보이지 않는 힘 · `boom` 폭발 · `roar` 짐승 · `wood` 봉 · `pop` 가벼운 것. 어울리는 것이 없으면 비운다.

## 좋은 평타의 기준

1. **이름표를 가려도 누구인지 안다.** 그 사람이 드는 것, 싸우는 버릇, 대표 빛깔 가운데 둘 이상이 첫 조각에 있다. 먼저 `src/h1_data.js` `src/wi_*data*.js` 의 필살기 글과 모습(손에 든 것), `docs/hero100/<병과>.md` 를 읽는다.
2. **평타는 필살기의 줄임말이다.** 필살기를 그대로 되풀이하지 않는다. 큰 것(기둥 · 폭발 · 하늘에서 떨어지기)은 막타나 치명타에만.
3. **세 동작의 결이 다르다.** 1타와 2타는 가볍고 막타는 조금 무겁다. 방향이나 도구가 바뀐다. 같은 도구 셋에 숫자만 바꾸지 않는다.
4. **같은 병과 39명끼리 겹치지 않는다.** 첫 조각의 도구 · 그림 · 빛깔이 둘 다 같은 사람이 없게. 칼잡이가 여럿이면 `nick` `cut` `slash` `wide` `rise` `cross` 와 기울기, 두께, 맞는 자리로 가른다.
5. **짧고 작다.** 한 동작은 0.12~0.35초. 조각은 한 동작에 둘까지(막타 셋). `r` 은 14, `gs` 는 1.2 를 넘기지 않는다. 맞는 이의 얼굴이 0.1초 넘게 덮이지 않는다. 피해 숫자는 저절로 위에 그려진다.
6. **밝은 풀밭과 어두운 굴 둘 다에서 보인다.** 몸빛과 그늘의 밝기 차이를 크게 준다. 하얀 빛만으로 된 사람은 그늘 빛깔로 가른다. `THEME=nether` 로도 찍어 본다.
7. 각성은 빛깔과 덧조각 하나로 충분하다. 다른 사람이 되지 않는다.
8. 상표, 글자, 숫자, 가슴 문양은 그리지 않는다. 방패와 원반에도 별이나 표식을 넣지 않는다.

## 눈으로 확인

```
node build.js
CLS=inf OUT=<폴더> DSF=2 PAGE=../dist/test.html node tools/shot.js tools/hitsheet.js            # 39명: hit_inf_1..4.png (열 명씩), hit_inf.png (모두)
IDS=soro,mihawk TILE=48 OUT=… node tools/shot.js tools/hitsheet.js                              # 고른 사람만 크게
AW=1 … · DIR=l|u|d … · THEME=nether … · MODE=lite|calm …                                        # 각성 · 다른 방향 · 어두운 땅 · 가벼운 설정
IDS=tool:slash,whip … · IDS=tool:marks … · IDS=basic:inf … · IDS=mob:goblin,duskking …          # 도구 보기 · 맞는 자리 · 무기마다의 기본 · 몬스터
CLS=inf W=390 H=844 DSF=2 OUT=… PAGE=../dist/test.html node tools/shot.js tools/t_hitfx.js      # 39명이 다 찼는가 · 어긴 값 · 싸움의 셈 · 비용
```

- 끝에 「표 없음」 「어긴 것」 「쌍둥이」(세 동작의 도구와 그림이 모두 같은 사람들)가 찍힌다. 셋 다 비어야 한다.
- 그림표는 막타를 치명타로 찍는다. 막타의 본모습은 `CRIT=0`.
- 0.03초 칸에서 맞는 이가 하얀 것은 게임의 피격 번쩍임이다.
- 그림을 직접 열어 보고 두 번 넘게 고친다. 왼쪽(`DIR=l`)과 아래(`DIR=d`)도 한 번은 본다.
- 여러 작가가 한 폴더에서 함께 빌드하면 서로의 `dist` 를 덮는다. 제 작업 폴더(worktree)에서 빌드하고, 시험은 한 번에 하나만 돌린다.
- 난수, 엔진, 저장은 건드리지 않는다. 파일은 30KB 안.
