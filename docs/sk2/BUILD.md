# sk2 만드는 법

설계(`design-<k>.json`)를 게임으로 옮기는 안내서다. 설계의 뜻은 `README.md`, 본보기는 `src/sk2_a.js`(성진우), 틀은 `src/sk2.js` 에 있다.
그림을 거는 손(`c.fx`, `c.hits`, `c.burst` …)은 `docs/ULTFX.md` 와 `docs/SKILL_FX.md` 그대로다.

주인의 말: 「스킬이 다 별로다. 개별 스킬이 특색 있게, 소환 계열도 있고 다단 히트 계열도 있고, 캐릭터의 특성이 잘 보이게.」
그러니 **쓰임새가 영웅마다 다르고, 한 장면만 봐도 누구인지 아는 것**이 합격선이다. 숫자만 바꾼 것, 옆 사람과 닮은 것은 불합격이다.

## 1. 파일과 차례

- 내 몫 65명을 명단(`roster-<k>.json`) 차례대로 13명씩 다섯 묶음으로 나눈다. 묶음마다 파일 하나: `src/sk2_<k>a.js` … `src/sk2_<k>e.js`. 이름은 `build.js` 에 이미 적혀 있다 (파일이 생기면 저절로 들어간다).
- 고쳐도 되는 것: 내 묶음 파일, 내 영웅만 다루는 옛 시험. **고치지 않는 것**: `src/sk2.js`, `build.js`, 엔진, 남의 파일, `notes.js`. 틀에 없는 것이 꼭 필요하면 4장의 「영웅만의 상태」로 내 파일 안에서 만든다. 엔진 함수(`P.*`)를 감싸지 않는다. 그래도 안 되면 설계를 가까운 것으로 바꾸고 보고에 적는다.
- 한 묶음의 차례
  1. 13명을 만든다.
  2. `node build.js` → `node tools/h_sk2.js` → `node tools/h_sk2kit.js` → `node tools/sk2pow.js <id …>` 모두 PASS.
  3. 영웅마다 기본과 각성을 찍어 **직접 본다**: `ID=<id> AW=both SECS=8 OUT=<폴더> PAGE=../dist/test.html DSF=1 W=390 H=844 node tools/shot.js tools/sk2film.js` → `python3 tools/sk2sheet.py <폴더> w_<id>,w_<id>_x`. 설계의 `sil`(큰 덩어리)이 보이는가, 소환수가 제 그림으로 서 있는가, 옆 영웅과 닮지 않았는가.
  4. 내 영웅 이름이 든 시험을 돌린다: `grep -l "<id>" tools/h_*.js tools/t_*.js`. `h_` 는 모두 통과해야 한다. 옛 장면의 동작을 단정하던 화면 시험(`t_`)은 새 장면에 맞게 고치고, 그 영웅의 옛 동작만 보던 시험이면 지운다 (보고에 이름을 적는다).
  5. `claude/sk2` 위에 커밋해 `claude/sk2-w<k>` 가지로 push 하고 보고한다: 영웅과 갈래, 소환수, sk2pow 표, 설계에서 바꾼 것과 까닭, 손댄 시험.
- 묶음 하나가 끝날 때마다 보고하고 다음 묶음으로 간다. 기다리지 않는다.

## 2. 영웅 하나의 생김새

```js
// ① 소환수가 있으면 먼저
K.pet('jw_spear', { name: '그림자 창병', base: 'm_pike', sprite: 'sk2_jw_spear', c: ['#8f7dff', '#15102e', '#dfe6ff'] });
// ② 기술 두 벌 (기본 · 각성). desc 에 약점 문장은 적지 않는다: 지금 것이 저절로 이어진다
K.hero('jinwoo', { arch: 'legion', c: [빛깔 셋],
  base: { name, tg, area/rng/len/n, side, fx, ic, beats: [초…], eff: [...], desc },
  aw:   { … } });
// ③ 소환수 그림 (K.art) · ④ 제 조각 (X.kind) · ⑤ 그림 걸기
K.reg('jinwoo', big, { motion: '한 줄 동작 이름', cast: function (c) {…}, beat: function (c, i, last) {…} });
```

- `K.hero` 는 옛 겨눔(`tg rng len area n side beats fall zone dash …`)을 모두 지우고 적은 것만 남긴다. 겨눔에 필요한 것은 빠짐없이 적는다.
- **`eff[0]` 은 엔진이 아는 효과여야 한다** (보통 `dmg`, 살림은 `heal`). 자동 전투가 첫 효과로 겨눈다. `w…` 효과를 맨 앞에 두지 않는다.
- 여러 박자는 `beats: [0.4, 0.8, 1.3]` 과 효과마다 `b: 박자 번호`. 마지막 박자는 3.2초 안.
- 늦게 떨어지는 것은 `fall: { delay, dz, hold }`, 남는 자리는 `zone: { dur, every, eff, end, k, to }` (`docs/SKILL_FX.md` 7장).
- `motion` 은 도감에 보이는 동작 이름이다. 30자 안.
- 이름은 설계의 것을 쓴다. 설명(`desc`)은 지금 그 영웅의 말투를 잇고(해병은 해병 말투), 초등학생이 읽는 짧은 말로, 약점 문장까지 210자 안 (h_ultfx). 「위력」, 줄표, 「대장」(대장간과 대장장이는 된다)은 쓰지 않는다. 참고한 게임 이름은 어디에도 적지 않는다.

## 3. 효과 낱말

엔진: `dmg { m, type, vs, vx }` `heal` `mend` `aura` `ward` `buff { s, p, dur, to }` `status { s, dur, p }` (중독 poison, 둔화 slow, 화상 burn, 표식 mark, 젖음 wet) `gauge { v }` `knock { n }` `pull` `chain` `blink` `taunt` `cleanse` `hazard` `summon`. 효과에 `to: 'self' | 'ally' | 'foe'`, `r`, `at: 'tgt'` 를 붙이면 그 무리에게만 간다.

이미 있는 위인 효과 (`src/wi2.js`, `src/wi3.js`): `wHold { dur }` 잠깐 멈춤(보스 절반) · `wStasis { dur, k }` 멈추고 모았다 터뜨림 · `wAloft { n, dur }` 아군 띄우기 · `wDeflect { dur, p }` 받아치기 · `wDodge { n, dur, ctr }` 피하고 되치기 · `wEndure { dur }` 한 번 버티기 · `wCover { r, dur, k }` 대신 맞기 · `wPullTo { r }` 한 점으로 끌기 · `wGather` 아군과 함께 뛰기 · `wBehind` 등 뒤로 · `wFlurry { n, m, r }` 옮겨 가며 연타 · `wTop { m }` 가장 큰 적에게 더 · `wMore { m, when }` 조건부 추가타 · `wDmgN { m, per, cap }` 맞은 수만큼 · `wDoom { m, dur }` 늦게 터지는 피해 · `wKillG { v }` 쓰러뜨리면 게이지 · `wHealPct { p }` · `wPurify` · `wMhp { p }` · `wWall { dur }` 벽 한 칸 · `wRaise` 쓰러진 적 일으키기 · `wFour` · `wWish`. 쓰기 전에 그 함수를 읽는다.

## 4. sk2 틀 (`src/sk2.js`)

| 효과 | 하는 일 |
|---|---|
| `wPet { pet, n, dur, at, k, ka, kh, kd, cap }` | 전용 소환수. `at: 'aim'` 겨눈 자리, `'tgt'` 대상 곁, 없으면 내 곁. `ka` 공격, `kh` 체력, `kd` 방어의 몫. `cap` 을 넘으면 오래된 것부터 물러난다 |
| `wReap { pet, dur, max, r, … }` | `dur` 초 동안 `r` 칸 안에서 쓰러진 적의 자리에 소환수가 일어난다 |
| `wOrbit { dur, every, r, eff, k }` | 나를 따라 도는 무기. `every` 초마다 둘레 `r` 칸의 적에게 `eff` |
| `wTrap { n, dur, spread, r, blast, eff, push, k, at }` | 덫 `n` 개. 적이 `r` 칸 안에 들면 `blast` 칸에 `eff`. 적이 선 칸의 덫은 바로 터진다 |
| `wForm { dur, hit, r, k }` | 변신. `dur` 초 동안 평타가 맞을 때마다 그 자리 `r` 칸에 `hit`. 능력치는 `buff` 로 따로 |
| `wState { s, dur, to, … }` | 영웅만의 상태를 건다 (아래) |
| `wCull { th }` | 체력이 `th` 아래인 보통 적은 쓰러진다. 우두머리, 큰 몸, 사람 상대는 아니다. 기본 0.15, 각성 0.2 까지 |
| `wSwap { pet }` | 가장 먼 내 소환수와 자리를 바꾼다 |

소환수 `K.pet(열쇠, { … })`
- `name` · `base`(걸음과 치는 법을 빌릴 종류: `m_sword` 근접, `m_pike` 두 칸 창, `m_archer` 활, `m2_ballista` 먼 활, `m_griffin` 비행 근접, `m_lancer` 기병, `m_merman` 물길, `m_sister` · `m2_abbess` 신성, `m_spirit` · `m2_ogre` 큰 몸) · `over { rng, mv, mt, atk, dtype, tags, kite }` 로 덮어쓰기 · `sprite` 제 그림 · `c` 빛깔 셋 · `hp`, `at` 배수.
- 구실: `still` 제자리 · `idle` 스스로 치지 않는다 · `pulse { every, r, eff, aid, push, k }` 박자마다 둘레의 적에게 `eff`, 우리 편에게 `aid` · `end { r, eff, aid, push }` 사라질 때 · `on [상태, 초, 세기]` 평타에 상태 · `leech 0.5` 준 피해의 절반만큼 주인을 고친다 · `taunt { r, dur, every }` 눈길을 끈다 · `clone` 부른 이의 모습 · `size 1.5` 그려지는 크기 (큰 짐승, 배, 탑. 칸은 그대로 한 칸) · `rise` 등장 조각 · `bare` 발밑 테 없음.
- 소환수의 덧효과는 모두 **부른 이의 세기**로 잰다. 소환수의 평타만 소환수의 것이다.
- **지나가기만 하는 것**(달려 지나가는 기병, 솟구쳤다 가는 고래, 줄을 따라 나는 용)은 소환수가 아니다. 박자 타격으로 만들고 그림으로 보인다.

영웅만의 상태
```js
K.state('ben_store', { every: 1, k: '따라다닐 조각',
  pre:  function (sim, v, dmg, src, o, st) { return dmg; },   // 이 상태인 이가 맞기 전. 받을 피해를 돌려준다
  took: function (sim, v, dmg, src, o, st) {},                // 맞은 뒤
  hit:  function (sim, u, v, dmg, o, st) {},                  // 이 상태인 이가 피해를 준 뒤 (o.skill 이 없으면 평타)
  tick: function (sim, u, st) {},                             // every 초마다
  end:  function (sim, u, st, why) {} });                     // why: 'time' | 'dead' | 'off'
```
`st = { until, by, sid, e, n, v }` (`n`, `v` 는 마음대로 쓰는 셈). 손: `K.sub(sim, 부른 이, st.sid, 자리, { r, eff, aid, push })` 로 덧효과를 풀고, `K.deal(sim, 준 이, 맞는 이, 피해, 종류)` 로 날피해를 주고, `K.put` `K.has` `K.off` `K.near(sim, 자리, r, 기준, 적인가)` `K.away(sim, 자리, 유닛, 칸)` 를 쓴다. 시간은 `sim.t`, 난수는 `sim.rand()` 만 쓴다 (실시간 결투의 두 기기가 같아야 한다). `Math.random`, `Date` 는 쓰지 않는다.

화면: 틀이 `sk2Pet sk2Pulse sk2End sk2Orbit sk2OrbitHit sk2Trap sk2TrapGo sk2Form sk2FormHit sk2State sk2Cull sk2Swap` 을 알리고 공용 조각으로 보인다. 효과의 `k` 에 내 조각 이름을 주면 그것으로 바뀐다 (`wTrap` 은 `k + '_go'` 가 터지는 조각). 조각에 `end` 라는 칸은 쓰지 않는다 (엔진의 것).

## 5. 세기

- `node tools/sk2pow.js <id …>`: 움직이지 않는 적 여섯에게 쓰고 24초 동안 **나 + 소환수 + 남는 것**의 피해 합을 고치기 전과 견준다. 세 레벨 모두 **0.88 ~ 1.15**. 회복과 보호막도 함께 나온다.
- 소환수와 남는 것의 몫은 지금 합계에서 뗀다. 직접 피해를 줄이고 `ka` 로 맞춘다. 적이 맞서지 않는 판이라 소환수의 몫이 가장 크게 잡히니, 소환이 주인공인 기술은 1.05 ~ 1.12 쯤으로 둔다.
- 여러 번 나눠 치면 방어에 더 깎인다. `m` 의 합이 아니라 표의 값으로 맞춘다.
- 설명의 %: 지금 설명의 % × (새 직접 피해 ÷ 옛 직접 피해), 5 단위로.
- 지금 없던 덤(쓰러뜨리기, 멈춤, 대신 맞기, 게이지)을 더하면 그만큼 피해나 시간을 줄인다. 난이도를 낮추지 않는다.

## 6. 그림

- `sk2paint.js` 의 `K.paint` 가 전용 조각의 단색 면과 굵은 선에 명암을 얹는다. 재질을 직접 그린 붓은 `X.kind` 에 `ink: true` 를 둔다. 화면 고정 겹, 공통 `sk2_` 조각과 간소화 상태는 원래 붓을 쓴다. 한 프레임에 캔버스마다 최대 40번만 덧칠한다.
- 연쇄의 두 번째 적부터는 `beat.ids` 에 들어오지 않는다. `K.reg` 의 `chain(c, a, b)` 에서 그 박자에 만든 조각에 실제 도착점을 추가한다. `tools/t_sk2prism.js` 로 왕복 경로와 착지, 포탄, 결정타, 명암 한도를 확인한다.
- 소환수 그림은 `K.art` 로 그린다 (64×64, 발밑이 y 60, 가운데가 x 32, 자세 `''` `atk` `hit` `cast` `die`, 걸음 0 · 1 · 2). 무리 열쇠는 `g: 'pet'`. 그린 뒤 꼭 눈으로 본다. 얼굴이 유명한 인물은 그리지 않는다: 그림자, 짐승, 물건, 이름 없는 병사. 가슴의 무늬, 글자, 상표를 그리지 않는다.
- 장면은 설계의 `scene` 을 따른다. 큰 덩어리(`sil`) 하나가 화면에서 읽혀야 한다. 유명한 인물의 큰 얼굴이나 몸은 그리지 않는다: 물건, 그림자, 동작으로.
- `draw` 안에서 `Math.random` 을 쓰지 않는다 (`X.hs(i, 씨앗)`). 조용한 화면(`c.calm`, `V.calmN`)과 가벼운 화면(`c.lite`)을 지킨다.
- 영웅 하나에 소스 6KB 쯤, 소환수 그림 하나에 2.5KB 쯤까지.
- `c.fx` 에 넘기는 칸 이름은 틀이 먼저 읽는다. 겹치면 그림이 사라지거나 엉뚱한 데 간다 (만들면서 실제로 겪은 것):
  - `x` · `y` 는 칸 좌표다 (화면 좌표를 넘기면 조각이 버려진다). `ox` · `oy` 는 틀이 그 위에 더하는 픽셀이라, `draw` 에서 또 더하면 두 번 밀린다.
  - `L` 은 겹 번호다 (kind 의 `L: 2` 는 화면에 붙는 겹). `x0` · `y0` · `x1` · `y1` 은 줄 조각, `k` · `end` 도 틀의 것이다. 제 뜻으로 쓸 값은 `ln` `qx` `fin` 처럼 다른 이름으로.
  - 한 기술의 조각 수와 바닥 자국에는 상한이 있다. 넘으면 뒤의 조각이 버려진다 (`c.fx` 가 null). 작은 조각 여럿은 한 조각이 그리게 한다.
  - 붓을 겹쳐 쓸 때 안쪽이 `globalAlpha` 를 1 로 되돌리면 바깥에서 정한 옅기가 사라진다.
  - 그려지지 않는 조각은 `tools/sk2draw.js` 로 센다 (`K=1..6` 이나 `ID=`). 작거나 가린 것은 못 잡으니 `tools/sk2film.js` 로 찍어 눈으로 본다.

## 7. 정해 둔 것

- **쓰러진 아군을 되살리지 않는다** (죽음의 대가). 그 설계는 큰 회복이나 체력 되감기(살아 있는 이만)로 바꾼다. 한 번 버티기는 `wEndure` 로, 한 기술에 한 번만.
- 멈춤은 `wHold` · `wStasis` 로만: 여럿은 1.5초, 한 명은 2.5초까지.
- 적을 내 편으로 돌리지 않는다. 「적이 적을 친다」는 그 적의 공격만큼 옆 적에게 `K.deal` 한 번으로.
- 길을 막는 벽은 `wWall` 한 칸까지. 넓은 선은 둔화나 밀기로.
- 셋 중 하나를 뽑는 것은 `sim.rand()` 로, 셋의 값어치를 같게.
- 설계의 `risk` 에 적힌 가르는 법을 지킨다. 같은 갈래의 이웃과 장면이 닮으면 내 쪽을 고친다.
