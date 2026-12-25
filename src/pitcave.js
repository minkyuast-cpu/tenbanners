// 전민 5.1.0 「갱도의 굴」 (pitcave.js): 바닥 없는 갱도를 다섯 층마다 다른 「굴」로 나눈다. 굴 열둘이 차례로 나오고, 예순 층을 지나면 더 깊은 곳에서 다시 돈다.
//   굴마다: 이름 · 땅(빛깔) · 지도 틀 · 몬스터 묶음 · 굴지기(1~4번째 층의 우두머리) · 굴의 주인(5번째 층의 큰 보스).
//   굴의 2 · 3 · 4번째 층에는 「층의 성질」이 하나씩 붙는다 (성난 층 · 독 고인 층 · 금맥 층 …). 어느 층에 무엇이 붙는지는 판마다 다르다 (DS.pitSeed — 판이 없으면 층 번호로 정해진 것).
//   갱도에만 나오는 것: 금빛 슬라임 · 궤짝 흉내쟁이 (성질 「금빛 층」 · 「궤짝 층」). 잡으면 골드가 쏟아진다.
//   세기: 적 레벨 · 층의 세기 · 수문장/밑바닥 배율(DS.PIT)은 그대로다. 굴지기와 주인의 능력치는 갱도지기(골렘 × 2.8 · 1.15 · 1.15 · 3.0)와 같은 값이 되게 종류마다 배율을 셈한다 (mulOf).
//     굴마다 몬스터가 달라 무리의 세기가 출렁이는 몫은 굴의 mk(무리 세기 배율)로 맞춘다 (tools/calib.js pit 로 5.0.1 의 같은 층과 견준 값. 쉬워지지 않게).
//   규칙은 위쪽(머리 없는 봇도 같은 것을 읽는다), 그림과 화면은 「── 화면」 아래.
(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
var EN = DS.ENEMIES, BO = DS.BOSSES, SK = DS.SKILLS; if (!EN || !BO || !SK || !DS.pit) return;

// ───────── 갱도에만 나오는 몬스터 ─────────
SK.e_chomp = SK.e_chomp || { name: '덥석', tick: 40, rng: [1, 1], tg: 'enemy', fx: 'slash', cd: 6, eff: [{ t: 'dmg', m: 1.5 }, { t: 'status', s: 'slow', dur: 3 }] };
EN.goldSlime = { name: '금빛 별똥', kind: 'beast', mt: 'foot', sprite: 'goldSlime', skills: ['e_mirage'],
  base: { hp: 54, atk: 9, def: 12, mag: 0, res: 10 }, grow: { hp: 5.0, atk: 0.9, def: 1.5, mag: 0, res: 1.2 }, spd: 14, mv: 0.7, rng: [1, 1], atk: 'melee', info: '단단하고 잽싸다. 잡으면 골드를 쏟는다.' };
EN.mimic = { name: '빵 상자 도깨비', kind: 'beast', mt: 'foot', sprite: 'mimic', skills: ['e_chomp'],
  base: { hp: 80, atk: 17, def: 9, mag: 0, res: 6 }, grow: { hp: 7.2, atk: 1.5, def: 1.2, mag: 0, res: 0.8 }, spd: 9, mv: 1.2, rng: [1, 1], atk: 'melee', info: '빵 상자인 척한다. 입이 크다. 잡으면 골드가 쏟아진다.' };
DS.PIT_ONLY = { goldSlime: 8, mimic: 14 };      // 갱도 전용 몬스터 → 골드 배율

// ───────── 굴지기와 굴의 주인 ─────────
var REF = EN.golem, RL = 72, R2 = function (v) { return Math.round(v * 100) / 100; };
function stat(e, n) { return e.base[n] + e.grow[n] * (RL - 1); }
// 갱도지기와 같은 값이 되는 배율. p = 그 값에 곱하는 몫 { hp, atk, def, res, spd } (없으면 1). 마력이 있는 종류는 마력도 공격과 같은 값으로
function mulOf(like, p) {
  var e = EN[like], o = {}; p = p || {};
  o.hp = R2((p.hp || 1) * stat(REF, 'hp') * 2.8 / stat(e, 'hp'));
  var at = (p.atk || 1) * stat(REF, 'atk') * 1.15;
  if (stat(e, 'atk') > 40) o.atk = R2(at / stat(e, 'atk'));
  if (stat(e, 'mag') > 20) o.mag = R2(at * (p.mag || 1) / stat(e, 'mag'));
  o.def = R2((p.def || 1) * stat(REF, 'def') * 1.15 / stat(e, 'def'));
  o.res = R2((p.res || 1) * stat(REF, 'res') * 3.0 / stat(e, 'res'));
  o.spd = R2((p.spd || 1) * REF.spd * 1.2 / e.spd);
  return o;
}
var ENR = function (add, say, th) { return { th: th || 0.4, atk: 0.12, spd: 0.15, add: add, say: say || '격노' }; };
function boss(key, o, p) { o.mul = mulOf(o.like, p); if (o.guard == null) o.guard = 4; if (o.sz) { o.sprite = 'bb_' + key; o.pal = ''; } else { o.sprite = o.sprite || 'b_brute'; o.pal = key; } if (!BO[key]) BO[key] = o; }
// 굴지기 (한 칸)
boss('pc_gobK', { name: '꺽다리', title: '그늘 굴지기', like: 'orc', skills: ['b_charge', 'b_howl', 'e_smash'] }, { def: 0.9, res: 0.9, spd: 1.1 });
boss('pc_wetK', { name: '고인 물', title: '물 고인 굴지기', like: 'stormcaller', sprite: 'b_caster', mt: 'swim', passive: 'marine', kind: 'spirit', skills: ['b_tide', 'e_soak', 'e_chain'] }, { hp: 0.95, def: 0.75, res: 1.4, spd: 1.1 });
boss('pc_iceK', { name: '서리지기', title: '얼음 굴지기', like: 'iceGolem', skills: ['b_boulder', 'b_harden', 'bb_stomp'], aura: { s: 'slow', r: 1, dur: 3 } }, { res: 1.1 });
boss('pc_lavaK', { name: '불지기', title: '쇳물 굴지기', like: 'salamander', tags: ['fire'], passive: 'fireborn', skills: ['b_erupt', 'e_firewall', 'e_smash'], aura: { s: 'burn', r: 1, p: 2, dur: 4 } }, { def: 0.85, res: 1.2, mag: 0.8 });
boss('pc_tombK', { name: '관지기', title: '잊힌 무덤의 굴지기', like: 'mummy', tags: ['undead'], skills: ['b_sumSkel', 'b_spikes', 'b_curse', 'e_poison'] }, { hp: 1.05, atk: 0.95, def: 0.9, res: 1.1 });
boss('pc_gemK', { name: '수정지기', title: '수정 굴지기', like: 'golem', skills: ['b_boulder', 'b_harden', 'b_cavein'] }, { hp: 0.95, def: 1.1, res: 1.2 });
boss('pc_sandK', { name: '모래지기', title: '모래 굴지기', like: 'scorpion', sprite: 'b_beast', skills: ['b_spikes', 'b_pounce', 'e_poison'] }, { atk: 1.05, def: 0.9, spd: 1.1 });
boss('pc_rotK', { name: '역병지기', title: '썩은 굴지기', like: 'cultist', sprite: 'b_witch', skills: ['b_cloud', 'b_plague', 'b_curse'] }, { atk: 0.95, def: 0.75, res: 1.4 });
boss('pc_bloodK', { name: '피지기', title: '붉은 굴지기', like: 'demon', sprite: 'b_demon', tags: ['demon'], skills: ['b_cross', 'b_breath', 'e_smash'] }, { atk: 0.92, mag: 0.6 });
boss('pc_duskK', { name: '그림자지기', title: '어스름 굴지기', like: 'shade', sprite: 'b_caster', tags: ['demon'], skills: ['e_shadow', 'b_scythe', 'b_blink'] }, { hp: 0.9, def: 0.85, res: 1.3, spd: 1.1 });
// 굴의 주인 (큰 몸). 돌무쇠 · 바닥 큰지렁이 · 갱도 거신은 2.3.0 의 것 그대로 (bigmon.js)
boss('pc_gobL', { name: '그늘 임금 뚝심', title: '그늘 굴의 주인', like: 'orc', sz: [2, 2], skills: ['b_sumGob', 'bb_rush', 'b_howl', 'bb_stomp', 'e_smash'], enr: ENR(['bu_cataclysm'], '임금이 방망이를 고쳐 쥔다') }, { hp: 1.2, atk: 1.08, def: 0.95, res: 0.9, spd: 1.05 });
boss('pc_wetL', { name: '늪 임금 꾸룩', title: '물 고인 굴의 주인', like: 'toad', sz: [2, 2], mt: 'swim', passive: 'marine', skills: ['bb_pool', 'b_venom', 'bb_slam'], enr: ENR(['bu_plague'], '울음주머니가 부푼다') }, { hp: 0.82, atk: 0.9, def: 0.9, res: 1.1, mag: 0.75 });
boss('pc_iceL', { name: '얼음 구렁이 시리', title: '얼음 굴의 주인', like: 'iceThorn', sz: [4, 2], kind: 'beast', mv: 1.1, skills: ['bb_frostbreath', 'bb_burrow', 'bb_tail', 'b_frost'], enr: ENR(['bu_glacier'], '굴이 통째로 언다', 0.35) }, { hp: 0.95, def: 0.95, res: 0.8, mag: 0.75, spd: 0.95 });
boss('pc_lavaL', { name: '쇳물 거인 부글', title: '쇳물 굴의 주인', like: 'magma', sz: [2, 2], kind: 'giant', tags: ['fire'], passive: 'fireborn', skills: ['b_erupt', 'bb_slam', 'bb_meteor', 'e_smash'], enr: ENR(['bu_inferno'], '쇳물이 넘친다') }, { hp: 0.9, atk: 0.95, res: 0.8, mag: 0.7 });
boss('pc_tombL', { name: '관 임금 잠꼬대', title: '잊힌 무덤의 주인', like: 'boneCaller', sz: [1, 2], kind: 'spirit', tags: ['undead'], dtype: 'magic', rng: [1, 3], atk: 'bolt', skills: ['b_sumSkel', 'b_curse', 'b_dark', 'bb_bonebreath'], enr: ENR(['bu_tomb'], '관 뚜껑이 모두 열린다') }, { def: 0.8, res: 1.3, spd: 1.05 });
boss('pc_gemL', { name: '천 개의 눈', title: '수정 굴의 주인', like: 'spireEye', sz: [2, 2], mt: 'fly', tags: ['fly'], dtype: 'magic', rng: [1, 3], atk: 'bolt', skills: ['b_cross', 'b_meteor', 'b_fire'], enr: ENR(['bu_tomb'], '눈이 모두 뜬다') }, { hp: 0.8, atk: 0.68, def: 0.75, res: 1.3 });
boss('pc_rotL', { name: '파리 어미 윙윙', title: '썩은 굴의 주인', like: 'demon', sz: [2, 2], mt: 'fly', tags: ['demon', 'fly'], skills: ['b_sumImp', 'b_cloud', 'bb_wing', 'b_plague', 'e_smash'], enr: ENR(['bu_plague'], '알이 한꺼번에 깬다', 0.35) }, { hp: 0.95, mag: 0.6, def: 0.9, res: 1.0 });
boss('pc_bloodL', { name: '굴 용 아가리', title: '붉은 굴의 주인', like: 'demon', sz: [4, 2], kind: 'beast', tags: ['demon'], skills: ['bb_firebreath', 'bb_wing', 'bb_tail', 'b_sumImp'], enr: ENR(['bu_inferno'], '아가리가 끝까지 벌어진다', 0.35) }, { hp: 0.85, atk: 0.95, mag: 0.6, res: 0.9 });
boss('pc_duskL', { name: '낫 든 그림자', title: '어스름 굴의 주인', like: 'demon', sz: [2, 2], kind: 'spirit', tags: ['demon'], skills: ['b_scythe', 'b_dark', 'b_sumGhost', 'e_drain'], enr: ENR(['bu_dusk'], '등불이 모두 꺼진다', 0.35) }, { hp: 0.85, atk: 0.92, mag: 0.6, def: 0.9, res: 1.2 });
if (BO.pitGolem) BO.pitGolem.title = '버려진 갱도의 주인'; if (BO.pitWorm) BO.pitWorm.title = '모래 굴의 주인';
if (DS.BIG_BOSSES) DS.BIG_BOSSES = Object.keys(BO).filter(function (k) { return BO[k].sz && (BO[k].sz[0] > 1 || BO[k].sz[1] > 1); });

// 보스 카드의 글 (이름 밑 한 줄 · 첫마디 · 마지막 말)
var LB = {
  pc_gobK: ['그늘 굴지기', '통행세다. 없으면 돌아가라.', '거스름돈은… 없다…'],
  pc_wetK: ['물 고인 굴지기', '(물이 일어선다. 젖은 발자국이 이쪽으로 온다.)', '(물이 도로 눕는다.)'],
  pc_iceK: ['얼음 굴지기', '(얼음 기둥이 고개를 돌린다.)', '(금이 간다. 조용히 무너진다.)'],
  pc_lavaK: ['쇳물 굴지기', '불 꺼뜨리지 마라. 천 년째 내가 본다.', '이제… 네가 봐라…'],
  pc_tombK: ['잊힌 무덤의 굴지기', '조용히 해라. 다들 겨우 잠들었다.', '이제… 나도 좀… 눕자…'],
  pc_gemK: ['수정 굴지기', '(빛나는 돌덩이가 일어선다. 만지지 말라는 뜻이다.)', '(빛이 꺼진다. 그냥 돌이다.)'],
  pc_sandK: ['모래 굴지기', '(모래가 솟는다. 집게가 먼저 나온다.)', '(모래 속으로 꺼진다.)'],
  pc_rotK: ['썩은 굴지기', '기침 한 번만 하고 가라. 금방 옮는다.', '약은… 안 듣는다…'],
  pc_bloodK: ['붉은 굴지기', '여기까지 내려온 놈은 오랜만이군.', '위로… 가져가라…'],
  pc_duskK: ['어스름 굴지기', '(네 그림자가 너보다 먼저 움직인다.)', '(그림자가 제자리로 돌아온다.)'],
  pc_gobL: ['그늘 굴의 주인', '여기 금은 다 내 거다. 네 주머니 것도 포함이다.', '왕관은… 놓고 가라… 빌린 거다…'],
  pc_wetL: ['물 고인 굴의 주인', '(늪이 운다. 한 번 울 때마다 물이 찬다.)', '(큰 물방울 하나가 터진다.)'],
  pc_iceL: ['얼음 굴의 주인', '(얼음 밑에서 긴 것이 돈다. 한 바퀴가 굴 전체다.)', '(얼음이 갈라지고, 다시 언다.)'],
  pc_lavaL: ['쇳물 굴의 주인', '식기 전에 쳐라. 그게 쇳물 굴 법이다.', '잘… 벼렸다…'],
  pc_tombL: ['잊힌 무덤의 주인', '누가 깨웠나. 오 분만 더 잔다고 했다.', '오 분만… 더…'],
  pc_gemL: ['수정 굴의 주인', '(벽의 보석이 한꺼번에 깜빡인다. 모두 눈이다.)', '(눈이 하나씩 감긴다.)'],
  pc_rotL: ['썩은 굴의 주인', '(윙 소리가 굴을 채운다. 숨을 참아도 들린다.)', '(소리가 멎는다. 냄새는 남는다.)'],
  pc_bloodL: ['붉은 굴의 주인', '(굴인 줄 알았던 것이 입을 벌린다.)', '(굴이 다문다.)'],
  pc_duskL: ['어스름 굴의 주인', '등불을 켰구나. 꺼 주마.', '불은… 네가 들고 가라…']
};
if (DS.LORE) { DS.LORE.boss = DS.LORE.boss || {}; if (DS.LORE.boss.pitGolem) DS.LORE.boss.pitGolem.title = '버려진 갱도의 주인'; if (DS.LORE.boss.pitWorm) DS.LORE.boss.pitWorm.title = '모래 굴의 주인'; for (var lk in LB) if (!DS.LORE.boss[lk]) DS.LORE.boss[lk] = { title: LB[lk][0], say: LB[lk][1], last: LB[lk][2] }; }

// ───────── 굴 열둘 ─────────
//   lay: 층마다의 지도 틀 (굴 안의 1~5번째 층) · cav: 틀 'cave' 의 속 (world.js buildMap) · mk: 무리 세기 배율 · tr: 그 굴에서 잘 나오는 성질
var NAT = function (base, f) { return { base: base || '.', wall: 'M', f: f }; };
var CAVES = DS.CAVES = [
  { id: 'mine', n: '버려진 갱도', d: '탑의 뿌리를 따라 판 첫 굴. 곡괭이 소리가 아직 난다.', th: 'ruins', lay: ['hall', 'fort', 'gate', 'hall', 'hall'], mobs: ['skeleton', 'golem', 'darkMage', 'skelArcher', 'ghost'], keep: 'keeper', lord: 'pitGolem', tr: ['hard', 'swarm'], mk: 1, c: '#b9a88a' },
  { id: 'gob', n: '그늘 굴', d: '밑에서 올라온 그늘이 여기서 쉬어 간다. 통행세도 받는다.', th: 'canyon', lay: ['cave'], cav: NAT('.', [['h', 0.62, 3], ['M', 0.82, 3], ['p', 0.9, 2, 5, 14]]), mobs: ['goblin', 'gobArcher', 'gobShaman', 'gobRider', 'rockOrc', 'boomer'], keep: 'pc_gobK', lord: 'pc_gobL', tr: ['swarm', 'fast'], mk: 1.06, c: '#8fc46a' },
  { id: 'wet', n: '물 고인 굴', d: '대청호의 밑바닥이 샌다. 물 밑에서 뭔가 본다.', th: 'swamp', lay: ['cave'], cav: NAT('.', [['s', 0.6, 3], ['w', 0.74, 4, 4, 15]]), mobs: ['lizard', 'toad', 'leech', 'stormcaller', 'crab'], keep: 'pc_wetK', lord: 'pc_wetL', tr: ['venom', 'hard'], mk: 0.95, mkL: 0.9, c: '#6fb6c8' },
  { id: 'ice', n: '얼음 굴', d: '얼어붙은 온천의 지하실이다. 미끄러지면 끝이다.', th: 'snow', lay: ['cave'], cav: NAT('.', [['i', 0.5, 4], ['w', 0.78, 3, 4, 15], ['p', 0.87, 2, 4, 15]]), mobs: ['iceGolem', 'frostWisp', 'iceThorn', 'ghost', 'skelGuard'], keep: 'pc_iceK', lord: 'pc_iceL', tr: ['rime', 'hard'], mk: 1, c: '#a8dcf0' },
  { id: 'lava', n: '쇳물 굴', d: '원동 대장간의 지하실이다. 불이 아직 안 꺼졌다.', th: 'lava', lay: ['cave'], cav: NAT('.', [['L', 0.66, 3, 4, 15], ['h', 0.72, 4], ['M', 0.86, 3]]), mobs: ['salamander', 'magma', 'boomer', 'hellhound', 'emberSeer', 'cultist'], keep: 'pc_lavaK', lord: 'pc_lavaL', tr: ['ember', 'rage'], mk: 1, c: '#ff9a4a' },
  { id: 'tomb', n: '잊힌 무덤', d: '마루네 왕릉과 벽 하나 사이다. 여기는 아무도 안 잔다.', th: 'tomb', lay: ['hall', 'fort', 'hall', 'fort', 'hall'], mobs: ['mummy', 'skelGuard', 'boneCaller', 'banshee', 'scorpion', 'skeleton'], keep: 'pc_tombK', lord: 'pc_tombL', tr: ['swarm', 'elite'], mk: 1, c: '#d8c088' },
  { id: 'gem', n: '수정 굴', d: '별이 박힌 돌이 자란다. 빛나는 것이 다 별은 아니다.', th: 'moon', lay: ['cave'], cav: NAT('.', [['f', 0.68, 3], ['p', 0.86, 2, 4, 15], ['h', 0.74, 4]]), mobs: ['gargoyle', 'spireEye', 'golem', 'mistFake', 'shade', 'frostWisp'], keep: 'pc_gemK', lord: 'pc_gemL', tr: ['gold', 'hard'], mk: 0.95, mkL: 0.88, c: '#c9a0ff' },
  { id: 'sand', n: '모래 굴', d: '할아버지네 모래 대전의 밑이다. 서 있으면 가라앉는다.', th: 'desert', lay: ['cave'], cav: NAT('d', [['h', 0.64, 4], ['p', 0.87, 2, 5, 15], ['M', 0.86, 3]]), mobs: ['sandworm', 'scorpion', 'sandMage', 'mummy', 'gust'], keep: 'pc_sandK', lord: 'pitWorm', tr: ['fast', 'elite'], mk: 1.08, mkL: 1.15, c: '#e8c878' },
  { id: 'rot', n: '썩은 굴', d: '거인네 시장의 하수도다. 냄새가 먼저 온다. 그다음이 파리다.', th: 'plague', lay: ['cave'], cav: NAT('.', [['s', 0.58, 3], ['w', 0.82, 4, 4, 15], ['h', 0.76, 4]]), mobs: ['leech', 'toad', 'ghost', 'cultist', 'imp', 'mummy'], keep: 'pc_rotK', lord: 'pc_rotL', tr: ['venom', 'swarm'], mk: 1.08, c: '#a8c860' },
  { id: 'blood', n: '붉은 굴', d: '이천 년 전에 열 가문이 싸운 자리의 밑이다.', th: 'blood', lay: ['fort', 'hall', 'gate', 'fort', 'hall'], mobs: ['demon', 'hellhound', 'darkPriest', 'imp', 'darkKnight', 'gargoyle'], keep: 'pc_bloodK', lord: 'pc_bloodL', tr: ['rage', 'ember'], mk: 1.03, mkL: 0.9, c: '#e0606a' },
  { id: 'dusk', n: '어스름 굴', d: '어스름이 갇힌 데서 제일 가깝다. 등불이 스스로 꺼진다.', th: 'nether', lay: ['hall', 'fort', 'hall', 'fort', 'hall'], mobs: ['shade', 'banshee', 'ghost', 'darkMage', 'mistFake', 'spireEye'], keep: 'pc_duskK', lord: 'pc_duskL', tr: ['fast', 'rage'], mk: 0.95, mkL: 0.85, c: '#9a8cff' },
  { id: 'deep', n: '밑바닥', d: '여기가 바닥이라고 적혀 있다. 그 밑에 또 적혀 있다.', th: 'palace', lay: ['gate', 'fort', 'hall', 'gate', 'gate'], mobs: ['golem', 'demon', 'gargoyle', 'darkKnight', 'skelGuard', 'emberSeer', 'iceThorn'], keep: 'keeper', lord: 'pitTitan', tr: ['elite', 'hard'], mk: 1, c: '#f0c860' }
];
var LOOPN = ['', '깊은 ', '더 깊은 '];
DS.caveAt = function (f) {      // 층 → { C 굴, i 굴 번호(0부터, 돌아도 이어 센다), k 굴 안의 몇째 층(0~4), loop 몇 바퀴째, f0 · f1 그 굴의 첫 층 · 끝 층, name }
  f = DS.pitFloor(f);
  var i = Math.floor((f - 1) / 5), C = CAVES[i % CAVES.length], loop = Math.floor(i / CAVES.length);
  return { C: C, i: i, k: (f - 1) % 5, loop: loop, f0: i * 5 + 1, f1: i * 5 + 5, name: (loop < LOOPN.length ? LOOPN[loop] : (loop + 1) + '바퀴째 ') + C.n };
};

// ───────── 층의 성질 ─────────
//   e: 적 편 전체의 배율 (엔진 sim.tac.e) · size: 무리마다 더 서는 수 · elite: 무리마다 정예 하나 · env: 바닥이 내는 위험 · goldK: 층 골드 배율 · hp: 적 체력 배율 · add: 섞여 드는 갱도 전용 몬스터
var TR = DS.CAVE_TR = {
  rage:  { n: '성난 층', d: '적의 공격이 15% 세다', e: { atk: 1.15 }, c: '#ff8a6a' },
  fast:  { n: '날랜 층', d: '적이 15% 더 자주 움직인다', e: { spd: 1.15 }, c: '#7fe0b0' },
  hard:  { n: '단단한 층', d: '적의 방어가 25% 높다', e: { def: 1.25 }, c: '#9fb4d8' },
  swarm: { n: '우글대는 층', d: '무리마다 하나씩 더 있다', size: 1, c: '#d0a8ff' },
  elite: { n: '정예의 층', d: '무리마다 정예가 하나 선다. 정예는 골드를 세 배 준다', elite: { hp: 1.7, atk: 1.2, gold: 3 }, c: '#ffb35a' },
  venom: { n: '독 고인 층', d: '바닥에 독웅덩이가 자꾸 생긴다', env: { k: 'poison', s: 'poison' }, c: '#9ccc3c' },
  ember: { n: '불길 이는 층', d: '바닥에서 불길이 자꾸 솟는다', env: { k: 'fire', s: 'burn' }, c: '#ff9a3c' },
  rime:  { n: '살얼음 층', d: '바닥에 서리가 자꾸 낀다. 밟으면 느려진다', env: { k: 'frost', s: 'slow' }, c: '#a8dcf0' },
  gold:  { n: '금맥 층', d: '층 골드가 절반 더. 적의 체력이 15% 많다', goldK: 1.5, hp: 1.15, good: 1, c: '#f6cf57' },
  chest: { n: '빵 상자 층', d: '빵 상자 도깨비가 숨어 있다. 잡으면 골드가 쏟아진다', add: ['mimic'], good: 1, c: '#f6cf57' },
  gslime:{ n: '금빛 층', d: '금빛 별똥 둘이 돌아다닌다. 잡으면 골드가 쏟아진다', add: ['goldSlime', 'goldSlime'], good: 1, c: '#f6cf57' }
};
var TR_ANY = ['rage', 'fast', 'hard', 'swarm', 'elite'], TR_GOOD = ['gold', 'chest', 'gslime'];
DS.CAVE_ENV = { every: 6, n: 5, dur: 7, p: 2, first: 4 };      // 바닥의 위험: every 초마다 n 칸 · dur 초 남는다 · 초마다 체력의 p%
// 굴 i 의 2 · 3 · 4번째 층에 붙는 성질 셋 (seed = 판의 씨앗. 0 이면 굴 번호로 정해진 것)
DS.caveTraits = function (i, seed) {
  var C = CAVES[i % CAVES.length], rnd = DS.rng((Math.imul((seed || 0) + 1, 2654435761) ^ Math.imul(i + 1, 40503) ^ 0x5bd1e995) >>> 0), pick = function (a) { return a[Math.floor(rnd() * a.length)]; };
  rnd(); rnd(); rnd();
  var a = rnd() < 0.7 ? C.tr[0] : C.tr[1], rest = TR_ANY.filter(function (k) { return k !== a; }), b = pick(rest), good = rnd() < 0.62 ? pick(TR_GOOD.filter(function (k) { return k !== a; })) : null;
  var c = good || pick(rest.filter(function (k) { return k !== b; })), out = [a, b, c], j, t, q;
  for (j = 2; j > 0; j--) { q = Math.floor(rnd() * (j + 1)); t = out[j]; out[j] = out[q]; out[q] = t; }
  return out;
};
DS.pitSeed = 0;      // 걷는 판이 없을 때의 씨앗 (0 = 굴 번호로 정해진 것). 걷는 판은 제 씨앗(G.pitRun.seed)을 쓴다

// ───────── 층 만들기 ─────────
var pit1 = DS.pit;
DS.pit = function (f, seed) {
  var s = pit1(f), A = DS.caveAt(s.pit), C = A.C, k = A.k, M = C.mobs.filter(function (m) { return EN[m]; }), mobs = [], j;
  for (j = 0; j < 4 && j < M.length; j++) mobs.push(M[(k + j) % M.length]);
  s.cave = C.id; s.caveN = A.name; s.caveK = k; s.caveI = A.i; s.caveC = C.c;
  s.theme = C.th; s.layout = C.lay[k % C.lay.length]; s.cav = s.layout === 'cave' ? C.cav : null;
  s.mobs = mobs; s.mobK = (k === 4 && C.mkL) || C.mk || 1;      // mkL: 주인 층의 무리 세기 (주인 곁을 지키는 무리까지)
  s.boss = k === 4 ? C.lord : C.keep;
  s.outro = [josa(BO[s.boss] ? BO[s.boss].name : '굴지기') + ' 무너졌다. 아래로 가는 길이 드러났다. 바닥은 아직이다.'];
  var run = DS.G && DS.G.pitRun, sd = seed != null ? seed : run && !run.fin ? run.seed || 0 : DS.pitSeed;      // 걷는 판이 있으면 그 판의 씨앗
  var svp = DS.G && DS.G.save;
  if (seed == null && svp && run && !run.fin && run.seed && s.pit > (+svp.pitBest || 0)) {      // 5.2.0: 아직 못 깬 층의 성질은 저장마다 정해져 있다 (나갔다 다시 들어와 성질을 다시 뽑을 수 없다). 깬 층은 판마다 다르다
    if (!(svp.pitSd > 0)) svp.pitSd = 1 + Math.floor(Math.random() * 1e9);
    sd = 1 + ((Math.imul(svp.pitSd | 0, 2654435761) ^ Math.imul(A.i + 1, 40503)) >>> 0) % 999999937;
  }
  var tk = k >= 1 && k <= 3 ? DS.caveTraits(A.i, sd)[k - 1] : null;
  if (tk && TR[tk] && TR[tk].good && run && !run.fin && seed == null && run.f0 > 1 && s.pit === run.f0) tk = null;      // 5.2.0: 이어서 시작한 첫 층에는 골드 성질이 붙지 않는다 (들어가서 골드만 줍고 나오기를 막는다)
  if (DS.pitForce && k >= 1 && k <= 3) tk = DS.pitForce.trait || null;      // 시험 · 재기: 성질을 하나로 못 박는다 ('' 이면 없음)
  var T = tk && TR[tk];
  if (T) { s.trait = tk; if (T.size) s.sizeAdd = T.size; if (T.goldK) s.goldK = T.goldK; }
  var wl = DS.pitWi(s.pit, sd); if (wl.length) s.wi = wl;      // 5.3.0: 굴의 넷째 층에는 위인이 길을 막는다
  return s;
};
// ───────── 5.3.0 갱도의 위인: 굴마다 넷째 층(주인 바로 앞)에 위인이 선다. 깊을수록 여럿 (9층 하나 · 29층 둘 · 49층 셋 · 69층 넷) ─────────
//   영웅관의 위인과 같은 사람 · 같은 필살기. 여기서는 적이다: 그 병과 가주의 몸에 체력 hp 배 · 공격 atk 배, 그 층의 힘 배율(DS.pitK)을 한 번 더 곱한다.
//   재어 본 값 (tools/calib.js pit · 봇의 끝판 부대 셋을 레벨 100 으로, 아홉 판씩): 28층(위인 없음) 9승 · 29층(위인 둘) 9승에 0.9명 쓰러짐 / 38층(없음) 5승 · 39층(둘) 3승.
//   처음 값(체력 9 · 공격 1.25 · 층 배율 그대로)은 39층에서 8초 만에 전멸이라 내렸다 (PITWI=hp,atk,kp 로 바꿔 가며 잰다)
//   누가 나오는지는 씨앗으로 정한다 (아직 못 깬 층은 저장마다 정해져 있다 — 나갔다 들어와 바꿀 수 없다). 쓰러뜨리면 경험치 · 골드를 크게 준다.
DS.PIT_WI = { from: 9, steps: [[9, 1], [29, 2], [49, 3], [69, 4]], hp: 5, atk: 0.6, kp: 0.5, def: 1.1, exp: 5, gold: 8, uc: 50, sum: { hp: 0.12, atk: 0.5, life: 20 } };      // kp: 공격에 곱하는 층 배율의 지수 (1 = 그대로 · 0.5 = 제곱근)
DS.pitWiN = function (f) { var W = DS.PIT_WI, A = DS.caveAt(f), n = 0; if (A.k !== 3 || f < W.from) return 0; W.steps.forEach(function (st) { if (f >= st[0]) n = st[1]; }); return n; };
DS.pitWi = function (f, seed) {
  var n = DS.pitWiN(f), L = DS.WI_LIST || [], out = []; if (!n || !L.length) return out;
  var rnd = DS.rng((Math.imul((seed || 0) + 7, 2246822519) ^ Math.imul(f + 3, 3266489917)) >>> 0), i, g = 0; rnd(); rnd();
  while (out.length < n && g++ < 60) { var w = L[Math.floor(rnd() * L.length) % L.length]; if (w && DS.CLASSES[w.cls] && out.indexOf(w.id) < 0) out.push(w.id); }
  return out;
};
// 위인 한 사람을 적으로 세운다
function wiFoe(id, s, at, n) {
  var w = DS.WI && DS.WI[id], W = DS.PIT_WI, C = w && DS.CLASSES[w.cls]; if (!w || !C) return null;
  var L = s.L, Lc = Math.min(100, L), ch = { id: 0, cls: w.cls, L: Lc }, st = DS.charStats(ch), K = DS.pitK(s.pit) * ((s.mobK || 1) > 1 ? Math.sqrt(s.mobK) : 1);
  var ref = DS.enemySpec(s.mobs[0], L, { diff: s.diff || 1 });
  var foe = { id: 'pw' + n, side: 'enemy', role: 'cmd', type: 'wi_' + id, name: w.n, title: w.t, L: L, tier: DS.tierOfL(L), cls: w.cls, look: [w.cls, Math.min(10, DS.tierOfL(L))], wiShow: id, wiFoe: id, pitWi: 1, pitElite: 1,
    hp: Math.round(st.hp * W.hp * K), mhp: Math.round(st.hp * W.hp * K), mp: st.mp, mmp: st.mp, atk: Math.round(st.atk * W.atk * Math.pow(K, W.kp)), mag: Math.round(st.mag * W.atk * Math.pow(K, W.kp)), def: Math.round(st.def * W.def), res: Math.round(st.res * W.def),
    spd: st.spd, mv: C.mv, mt: C.mt, rng: st.rng.slice(), atkKind: C.atk, dtype: C.dtype, kind: C.kind, tags: (C.tags || []).slice(), basic: C.basic || 1, passive: C.passive, skills: DS.charSkills(ch).slice(),
    drain: st.drain, crit: st.crit, ult: 'w_' + id, ultP: 1, ultR: 1, uc: W.uc, auto: true, grp: at.grp, x: at.x, y: at.y + 1 + (n >> 1), exp: Math.round((ref.exp || 0) * W.exp), gold: Math.round((ref.gold || 0) * W.gold), info: w.t };
  return DS.wiStatApply ? DS.wiStatApply(foe, id) : foe;      // 위인의 특색 (wi_stats.js): 적으로 서도 같은 사람이다. 곱이 1 이라 층의 세기는 평균해서 그대로
}

function josa(w) { var c = w.charCodeAt(w.length - 1); return w + (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? '이' : '가'); }
var sg0 = DS.scnGold;
if (sg0) DS.scnGold = function (s) { var g = sg0(s); return s && s.pit && s.goldK ? Math.round(g * s.goldK) : g; };
// 싸움터를 지은 뒤: 성질이 유닛에 하는 일 (정예 · 금맥의 체력 · 섞여 드는 몬스터)
var bs1 = DS.buildScenario;
if (bs1) DS.buildScenario = function (s, partyN, heroCls, forceDiff) {
  var r = bs1(s, partyN, heroCls, forceDiff), T = (s && s.pit && s.trait && TR[s.trait]) || null, WL = (s && s.pit && s.wi) || [];
  if ((!T && !WL.length) || !r || !r.units) return r;
  var seen = {}, posts = {};
  r.units.forEach(function (u) {
    if (u.side !== 'enemy') return;
    if (/^g\d/.test(u.grp || '')) { if (!posts[u.grp]) posts[u.grp] = u; }
    if (!T) return;
    if (T.hp) { u.hp = u.mhp = Math.round(u.hp * T.hp); }
    if (T.elite && /^g\d/.test(u.grp || '') && !seen[u.grp]) {
      seen[u.grp] = 1; u.hp = u.mhp = Math.round(u.hp * T.elite.hp); u.atk = Math.round(u.atk * T.elite.atk); u.mag = Math.round(u.mag * T.elite.atk); u.gold = Math.round(u.gold * T.elite.gold); u.name = '정예 ' + u.name; u.pitElite = 1;
    }
  });
  WL.forEach(function (id, n) { var p = posts[['g1', 'g2', 'g0'][n % 3]] || posts.g0 || posts.g1 || posts.g2, u = p ? wiFoe(id, s, p, n) : null; if (u) r.units.push(u); });
  ((T && T.add) || []).forEach(function (type, n) {
    var g = ['g1', 'g0', 'g2'][n % 3], p = posts[g] || posts.g0; if (!p || !EN[type]) return;
    var u = r.mk(type, { x: p.x, y: p.y + 1, grp: g, L: s.L }); u.gold = Math.round(u.gold * (DS.PIT_ONLY[type] || 1)); u.pitRare = 1; r.units.push(u);
  });
  return r;
};
// 싸움에 거는 것: 적 편 배율 (어스름의 거래가 건 sim.tac 위에 곱한다) · 바닥의 위험. game.js startScenario 가 거래 다음에 부른다 (봇 · 시험도 같은 것을)
DS.caveApply = function (sim, s) {
  if (sim && s && s.pit && s.wi && s.wi.length && !sim._wiThink) {
    sim._wiThink = 1; var th0 = sim.think, NOINV = {}, mk0 = sim.mk;
    // 위인이 부르는 것(사람 편의 소환수)은 적 편 표에 없다: 부른 위인의 몸에 견주어 적 편 소환수로 만든다 (연무장의 홍 쪽과 같은 길)
    sim.mk = function (type, q) {
      var M = type && !EN[type] && DS.MERCS && DS.MERCS[type]; if (!M) return mk0.apply(this, arguments);
      var w = null, i, us = this.units, Sm = DS.PIT_WI.sum; q = q || {};
      for (i = 0; i < us.length; i++) if (us[i].wiFoe && !us[i].dead && (!w || (us[i].x === q.x && us[i].y === q.y))) w = us[i];
      if (!w) w = { L: s.L, mhp: 1000, atk: 100, mag: 100, def: 50, res: 50 };
      var a = Math.round(Math.max(w.atk, w.mag) * Sm.atk);
      return { side: 'enemy', role: 'summon', type: type, name: M.name, L: w.L, look: [type, 1], hp: Math.round(w.mhp * Sm.hp), mhp: Math.round(w.mhp * Sm.hp), mp: 0, mmp: 0, atk: a, mag: a, def: Math.round(w.def * 0.9), res: Math.round(w.res * 0.7),
        spd: M.spd, mv: M.mv, mt: M.mt, rng: M.rng.slice(), atkKind: M.atk, dtype: M.dtype, kind: M.kind, tags: (M.tags || []).slice(), life: Sm.life, x: q.x, y: q.y, grp: q.grp };
    };
    sim.think = function (u) {
      if (!u.wiFoe || !u.aggro || u.veil || u.dead) return th0.call(this, u);
      u.idle = false;
      if (u.wiSay) { var q0 = u.wiSay; u.wiSay = ''; this.say(u, q0); }      // 싸움이 붙으면 제 말 한마디
      var al = this.allies(), f = null, fd = 1e9, i, inv0 = this.inv;
      for (i = 0; i < al.length; i++) { var d = Math.abs(al[i].x - u.x) + Math.abs(al[i].y - u.y); if (!al[i].veil && d < fd) { fd = d; f = al[i]; } }
      this.inv = NOINV;
      try { if (f && DS.arenaUltTry && DS.arenaUltTry(this, u, f)) return; return this.aiCmd(u); } finally { this.inv = inv0; }
    };
    sim.units.forEach(function (u) { var w = u.wiFoe && DS.WI[u.wiFoe]; if (w && w.q) u.wiSay = w.q; });
  }
  var T = s && s.pit && s.trait && TR[s.trait]; if (!sim || !T) return null;
  if (T.e) { var tc = sim.tac = sim.tac || {}, e = tc.e = tc.e || {}; for (var k in T.e) e[k] = (e[k] || 1) * T.e[k]; }
  if (T.env) sim.env = { k: T.env.k, s: T.env.s, t: DS.CAVE_ENV.first };
  sim.trait = s.trait;
  return T;
};
// 바닥의 위험: every 초마다, 살아 있는 유닛 둘레의 걸을 수 있는 칸 n 곳에 (셋은 우리 쪽, 나머지는 적 쪽). 누구의 것도 아니어서 그 위에 선 누구든 다친다 (보스는 4분의 1)
var P = DS.Sim && DS.Sim.prototype;
if (P) P.envTick = function (dt) {
  var E = this.env, K = DS.CAVE_ENV; if (!E || this.result || !this.combat) return;
  E.t -= dt; if (E.t > 0) return;
  E.t += K.every;
  var self = this, al = [], en = [], tiles = [], i, u, who = { side: 'env', id: 0 };
  for (i = 0; i < this.units.length; i++) { u = this.units[i]; if (u.dead) continue; if (u.side === 'ally') al.push(u); else if (u.side === 'enemy' && u.awake !== false) en.push(u); }
  if (!al.length) return;
  for (i = 0; i < K.n; i++) {
    var src = i < 3 || !en.length ? al[Math.floor(this.rand() * al.length)] : en[Math.floor(this.rand() * en.length)];
    var x = src.x + Math.floor(this.rand() * 5) - 2, y = src.y + Math.floor(this.rand() * 5) - 2;
    if (x < 0 || y < 0 || x >= this.w || y >= this.h || !this.pass('foot', x, y)) continue;
    this.hazAt(x, y, E.k, K.dur, K.p, E.s, who); tiles.push([x, y]);
  }
  if (tiles.length) { this.emit({ t: 'hazard', id: 0, k: E.k, tiles: tiles, dur: K.dur, env: 1 }); this.reDanger(); }
};

if (typeof document === 'undefined') return;
// ── 화면: 그림 ──
//   굴지기(한 칸)는 옛 보스 몸(art4 의 거인 · 정령 · 전갈 · 골렘)에 굴의 빛깔을 입히고, 굴의 주인(큰 몸)은 큰 그림 표(DS.BIGART)에 새로 올린다. 금빛 슬라임 · 궤짝 흉내쟁이는 새로 그렸다.
var AT = DS.artTools, KT = DS.artKit, B3 = DS.artBeasts, K5 = DS.art5Kit;
if (AT && KT && B3 && K5 && DS.BIGART) (function () {
  var part = AT.part, mute = AT.mute, blob = AT.blob, E = AT.E, RR = AT.RR, poly = AT.poly, line = AT.line, curve = AT.curve, dot = AT.dot, css = AT.css, lt = AT.lt, sh1 = AT.sh1, ink = AT.ink;
  var m = function (c) { return mute(c); }, fit = K5.fit, both = K5.both, crown = K5.crown, embers = K5.embers, M5 = K5.MON5 || {};
  var CLUB = { cat: 'club', kind: 'club', t: 4, m: ['#c8b080', '#8a7050', '#5a4430'], acc: '#6f4a2c', gem: '#ffd24a' }, AXE = { cat: 'axe', kind: 'axe', t: 6, m: ['#d8c8c8', '#8a5a5a', '#4a2a2e'], acc: '#3a2228', gem: '#ff4d6d' };
  function shards(col) { return function (g) { [[18, 26, -1], [44, 22, 1], [30, 12, 0], [47, 40, 1]].forEach(function (q) { part(g, function (g) { poly(g, [q[0] - 3, q[1] + 5, q[0] + q[2] * 2, q[1] - 7, q[0] + 3, q[1] + 5]); }, m(col), { sd: 0.8, hl: 0.8 }); }); }; }
  // 굴지기 (64 단위 상자)
  var KEEP = {
    pc_gobK: function (g, p, s) { KT.brute(g, { a: '#7fae52', A: '#4c7a36', b: '#6a4a2e', x: '#ffd24a' }, { head: 'orc', tusk: 1, weapon: CLUB }, p, s); },
    pc_wetK: function (g, p) { KT.waterSpirit(g, {}, p); dot(g, 32, 30, 15, 'rgba(110,220,170,.16)'); },
    pc_iceK: function (g, p, s) { B3.golem(g, { m: '#bfe6f6', M: '#7fb4d0', x: '#ffffff' }, s, p, null); shards('#e8f8ff')(g); },
    pc_lavaK: function (g, p, s) { KT.brute(g, { a: '#5a3a34', A: '#2e1c1c', b: '#3a2a26', x: '#fff0a0' }, { head: 'lava', lava: 1, glow: 1, cuff: '#2a2024' }, p, s); },
    pc_tombK: function (g, p) { KT.specter(g, { a: '#d8cfa8', A: '#a39a70', x: '#7fe3ff', z: '#2a2418' }, p, {}); for (var i = 0; i < 4; i++) curve(g, 19, 34 + i * 5, 31, 32 + i * 5 + (i & 1) * 2, 44, 35 + i * 5, css(m('#8a8060')), 0.8); },
    pc_gemK: function (g, p, s) { B3.golem(g, { m: '#b48ae6', M: '#7a56b4', x: '#7fe3ff' }, s, p, null); shards('#e6d0ff')(g); },
    pc_sandK: function (g, p) { KT.scorp(g, { a: '#d8b86a', A: '#a08440', x: '#ff4d6d' }, p, {}); },
    pc_rotK: function (g, p) { KT.specter(g, { a: '#7f8f3e', A: '#4a5a24', x: '#e6ff8a', z: '#141a0a' }, p, { mud: 1 }); dot(g, 24, 16, 2, css(m('#b6ff5a'), 0.6)); dot(g, 44, 12, 1.6, css(m('#b6ff5a'), 0.6)); },
    pc_bloodK: function (g, p, s) { KT.brute(g, { a: '#8a2a34', A: '#4a121c', b: '#2a1a20', x: '#ffd24a' }, { head: 'obs', obs: 1, glow: 1, weapon: AXE }, p, s); },
    pc_duskK: function (g, p) { KT.specter(g, { a: '#3a3350', A: '#1e1a30', x: '#b89cff', z: '#07060c' }, p, {}); line(g, [50, 38, 56, 14], css(m('#8a8aa0')), 1.3); part(g, function (g) { g.moveTo(56, 14); g.quadraticCurveTo(46, 8, 40, 15); g.quadraticCurveTo(48, 13, 56, 17); g.closePath(); }, m('#c8c8e0'), { sd: 0.6 }); }
  };
  var sp0 = DS.artSpec2;
  // 새 몬스터 둘
  function goldSlimeP(g, pose, step) {
    var c = m('#f0c040'), sq = step ? 1.06 : pose === 'atk' ? 0.9 : pose === 'hit' ? 1.12 : 1;
    g.save(); g.translate(32, 61.5); g.scale(sq, 2 - sq); g.translate(-32, -61.5);
    part(g, function (g) { g.moveTo(12, 61); g.quadraticCurveTo(10, 44, 22, 36); g.quadraticCurveTo(30, 28, 34, 30); g.quadraticCurveTo(38, 26, 42, 32); g.quadraticCurveTo(54, 40, 52, 61); g.quadraticCurveTo(32, 63.6, 12, 61); g.closePath(); }, c, { sd: 5, hl: 1.6, gl: function (g) { E(g, 22, 42, 4, 2.4, -0.6); } });
    dot(g, 46, 50, 1.8, css(lt(c, 0.5), 0.8));
    KT.eye(g, 30, 47, 2.2, null, false); KT.eye(g, 40, 46.6, 2, null, false);
    curve(g, 33, 53, 35.4, 55, 37.6, 53, css(ink(c)), 0.8);
    part(g, function (g) { poly(g, [26, 31, 25, 23, 29, 27, 33, 20, 37, 27, 41, 23, 40, 31]); }, m('#fff0a0'), { sd: 0.8, hl: 1 });      // 작은 왕관
    [[16, 40], [50, 34], [44, 24]].forEach(function (q, i) { line(g, [q[0] - 2.4, q[1], q[0] + 2.4, q[1]], css(m('#ffffff'), 0.9), 0.8); line(g, [q[0], q[1] - 2.4, q[0], q[1] + 2.4], css(m('#ffffff'), 0.9), 0.8); });      // 반짝임
    g.restore();
  }
  function mimicP(g, pose, step) {
    var w = m('#8a5a30'), d = m('#5a3a1e'), gd = m('#e0b040'), open = pose === 'atk' ? 9 : pose === 'cast' ? 7 : step ? 5 : 3, bob = pose === 'hit' ? 2 : 0;
    part(g, function (g) { RR(g, 13, 40 + bob, 38, 20, 3); }, w, { sd: 3 });      // 몸통
    [[21, 40], [32, 40], [43, 40]].forEach(function (q) { line(g, [q[0], q[1] + bob + 2, q[0], 59 + bob], css(sh1(w)), 0.9); });
    part(g, function (g) { RR(g, 13, 43 + bob, 38, 3, 1); }, gd, { sd: 0.6 }); part(g, function (g) { RR(g, 13, 54 + bob, 38, 3, 1); }, gd, { sd: 0.6 });
    part(g, function (g) { g.moveTo(12, 40 + bob); g.lineTo(52, 40 + bob); g.lineTo(50, 44 + bob); g.lineTo(14, 44 + bob); g.closePath(); }, m('#3a0a14'), { sd: 0, hl: 0 });      // 입 속
    for (var i = 0; i < 6; i++) part(g, function (g) { var x = 15 + i * 6; poly(g, [x, 40 + bob, x + 3, 45.5 + bob, x + 6, 40 + bob]); }, m('#fff6e0'), { sd: 0.3, hl: 0, ln: 0.5 });      // 아랫니
    part(g, function (g) { g.moveTo(26, 42 + bob); g.quadraticCurveTo(34, 50 + bob + open * 0.3, 44, 46 + bob + open * 0.2); g.quadraticCurveTo(36, 44 + bob, 26, 42 + bob); g.closePath(); }, m('#e0525e'), { sd: 0.6 });      // 혀
    g.save(); g.translate(13, 40 + bob); g.rotate(-open * 0.03); g.translate(-13, -(40 + bob));
    part(g, function (g) { g.moveTo(12, 40 + bob - open); g.quadraticCurveTo(13, 22 + bob - open, 32, 21 + bob - open); g.quadraticCurveTo(51, 22 + bob - open, 52, 40 + bob - open); g.closePath(); }, w, { sd: 3, gl: function (g) { E(g, 22, 28 + bob - open, 5, 2, -0.3); } });      // 뚜껑
    part(g, function (g) { RR(g, 12, 35 + bob - open, 40, 3, 1); }, gd, { sd: 0.6 });
    for (i = 0; i < 6; i++) part(g, function (g) { var x = 15 + i * 6; poly(g, [x, 39.4 + bob - open, x + 3, 44 + bob - open, x + 6, 39.4 + bob - open]); }, m('#fff6e0'), { sd: 0.3, hl: 0, ln: 0.5 });      // 윗니
    part(g, function (g) { RR(g, 28.6, 31 + bob - open, 6.8, 7, 1.4); }, gd, { sd: 0.8, hl: 1 }); dot(g, 32, 34.6 + bob - open, 1.2, css(d));      // 자물쇠
    KT.eye(g, 23, 29 + bob - open, 2.2, '#ffd24a', true); KT.eye(g, 41, 29 + bob - open, 2.2, '#ffd24a', true);
    g.restore();
    part(g, AT.E ? function (g) { E(g, 20, 61, 5, 1.8); E(g, 44, 61, 5, 1.8); } : function () {}, d, { sd: 0.5, hl: 0 });      // 발
  }
  var SMALL = { goldSlime: goldSlimeP, mimic: mimicP };
  DS.artSpec2 = function (name, palKey, base) {
    if (SMALL[name]) return { lw: 16, draw: function (g, pose, step, mask) { if (mask) return; SMALL[name](g, pose, step); } };
    if (palKey && KEEP[palKey] && DS.BIG && DS.BIG[name]) return { lw: 24, olw: 1.25, draw: function (g, pose, step, mask) { if (mask) return; g.save(); g.translate(48, 95.5); g.scale(1.42, 1.42); g.translate(-32, -61.5); KEEP[palKey](g, pose, step); g.restore(); } };
    return sp0 ? sp0(name, palKey, base) : null;
  };
  if (DS.SPR) { if (!DS.SPR.goldSlime && DS.SPR.slime) DS.SPR.goldSlime = DS.SPR.slime; if (!DS.SPR.mimic && DS.SPR.golem) DS.SPR.mimic = DS.SPR.golem; }      // 예전 픽셀 그림에서는 닮은 몸으로
  if (DS.BPAL) {      // 예전 픽셀 그림의 굴지기 빛깔
    var PX = { pc_gobK: ['#6aa84f', '#3e7033', '#8a5a36', '#ffd24a'], pc_wetK: ['#4fb6d9', '#2a7fa3', '#d6fbff', '#1a4a66'], pc_iceK: ['#bfe6f6', '#7fb4d0', '#e8f8ff', '#ffffff'], pc_lavaK: ['#d9543a', '#8f2f24', '#ffb347', '#fff0a0'], pc_tombK: ['#d8d0bc', '#a39a84', '#7446ad', '#7fe3ff'],
      pc_gemK: ['#b48ae6', '#7a56b4', '#e6d0ff', '#7fe3ff'], pc_sandK: ['#d8b86a', '#a08440', '#8a5a36', '#ff4d6d'], pc_rotK: ['#7f8f3e', '#4a5a24', '#9ccc3c', '#e6ff8a'], pc_bloodK: ['#b02a3c', '#701627', '#1b1626', '#ffd24a'], pc_duskK: ['#3a3350', '#231d33', '#7fd6d0', '#b89cff'] };
    for (var pk in PX) if (!DS.BPAL[pk]) DS.BPAL[pk] = { a: PX[pk][0], A: PX[pk][1], b: PX[pk][2], B: PX[pk][1], x: PX[pk][3], y: PX[pk][3], z: '#1b1626', k: '#0f0c18' };
  }
  // 굴의 주인 (큰 그림: W × H 단위 상자)
  var brute = function (K, o) { return function (g, p, s) { KT.brute(g, K, o, p, s); }; };
  var BA = DS.BIGART;
  BA.pc_gobL = { draw: both(fit(brute({ a: '#7fae52', A: '#4c7a36', b: '#8a3a4a', x: '#ffd24a' }, { head: 'orc', tusk: 1, lump: 1, weapon: CLUB }), 2.15), function (g, W, H) { crown(W / 2 + 9, H - 8 - 104, 1.5, '#e8c050', '#e0525e')(g); }), side: 6, up: 20 };
  BA.pc_wetL = { draw: both(fit(function (g, p, s) { if (M5.toad) M5.toad.draw16(g, p, s); }, 2.7, 0, 0), function (g, W, H) { crown(W / 2, H - 8 - 92, 1.5, '#e8c050', '#62b0ee')(g); }), side: 6, up: 16 };
  BA.pc_iceL = { draw: K5.longSerpent({ a: '#9fd4ea', A: '#5a94b8', b: '#e8f8ff', x: '#ffffff', fin: '#7fc4e0', breath: '#c9f1ff' }), side: 6, up: 26 };
  BA.pc_lavaL = { draw: both(fit(brute({ a: '#4a4450', A: '#26222c', b: '#3a3036', x: '#fff0a0' }, { head: 'lava', lava: 1, glow: 1, cuff: '#1e1a22' }), 2.15), embers(['#fff0a0', '#ffb347', '#ff6a2a'], 12)), side: 6, up: 20 };
  BA.pc_tombL = { draw: both(fit(function (g, p) { KT.specter(g, { a: '#e0d8b8', A: '#a89c70', x: '#7fe3ff', z: '#1e1a12' }, p, {}); }, 1.9), function (g, W, H) { crown(W / 2, H - 8 - 108, 1.3, '#e8c050', '#7fe3ff')(g); }), side: 9, up: 16 };
  BA.pc_gemL = { draw: both(fit(function (g, p, s) { if (M5.spireEye) M5.spireEye.draw16(g, p, s); }, 2.7, 0, -4), function (g, W, H) { [[0.17, 0.44], [0.84, 0.38], [0.12, 0.68], [0.88, 0.64], [0.5, 0.13], [0.3, 0.22], [0.71, 0.2], [0.24, 0.84], [0.77, 0.84]].forEach(function (q, i) { var r = i < 5 ? 9 : 6.5; dot(g, W * q[0], H * q[1], r + 1.6, css(m('#2a1a40'))); dot(g, W * q[0], H * q[1], r, css(m('#f4ecff'))); dot(g, W * q[0], H * q[1], r * 0.5, css(m(i % 2 ? '#ff4d6d' : '#7a3ad0'))); dot(g, W * q[0], H * q[1], r * 0.2, '#14081e'); dot(g, W * q[0] - r * 0.3, H * q[1] - r * 0.3, r * 0.18, '#ffffff'); }); }), side: 6, up: 22 };
  BA.pc_rotL = { draw: fit(function (g, p) { KT.flyKing(g, { a: '#7a5a8a', A: '#4a3458', b: '#d8ff7a' }, p); }, 2.15, 0, -6), side: 6, up: 22 };
  BA.pc_bloodL = { draw: K5.longWyrm({ a: '#7a1c26', A: '#3e0c14', b: '#c8787a', w: '#2a0a10', x: '#ffd24a', breath: '#ff6a4a', lava: 1 }), side: 6, up: 24 };
  BA.pc_duskL = { draw: both(fit(function (g, p) { KT.specter(g, { a: '#3a3350', A: '#17142a', x: '#b89cff', z: '#050409' }, p, {}); }, 2.15), function (g, W, H, pose) { var a = pose === 'atk' ? 0.5 : 0, x0 = W * 0.8, y0 = H * 0.86, x1 = W * 0.86 - a * 30, y1 = H * 0.18 + a * 30; line(g, [x0, y0, x1, y1], css(m('#6a6a80')), 3); part(g, function (g) { g.moveTo(x1, y1); g.quadraticCurveTo(x1 - 46, y1 - 22, x1 - 74, y1 + 10); g.quadraticCurveTo(x1 - 40, y1 - 4, x1 + 2, y1 + 10); g.closePath(); }, m('#d0d0e8'), { sd: 1.6, hl: 1 }); }), side: 6, up: 20 };
  if (DS.bigFlush) DS.bigFlush();
})();
// ── 화면: 층의 성질 딱지 (싸움 화면 오른쪽 위 · 누르면 무슨 층인지 한 줄) · 굴 목록 (입장 창) ──
if (!DS.ui || !DS.G) return;
var U = DS.ui, G = DS.G, esc = U.esc;
var chipT = 0;
DS.caveChip = function () {
  var host = document.getElementById('s-game'), s = G.scn, on = !!(s && s.pit && s.caveN && G.pitRun && !G.pitRun.fin), T = on && s.trait ? TR[s.trait] : null, el = document.getElementById('cavechip');
  if (!host) return;
  if (!on) { if (el) el.hidden = true; return; }
  var line = function () { var sc = G.scn, t = sc && sc.trait && TR[sc.trait], A = sc && sc.pit ? DS.caveAt(sc.pit) : null, B = sc && BO[sc.boss]; return t ? t.d : A && A.k === 4 && B ? '굴의 주인 ' + B.name : A ? A.C.d : ''; };
  var open = function (ms) { el.querySelector('small').textContent = line(); el.classList.add('open'); clearTimeout(chipT); chipT = setTimeout(function () { el.classList.remove('open'); }, ms); };
  if (!el) { el = document.createElement('button'); el.id = 'cavechip'; el.type = 'button'; host.appendChild(el); el.addEventListener('click', function () { if (!G.scn || !G.scn.pit) return; U.A('tap'); if (el.classList.contains('open')) { el.classList.remove('open'); clearTimeout(chipT); } else open(5200); }); }
  el.hidden = false; el.style.setProperty('--c', (T && T.c) || s.caveC || '#c9a96a'); el.classList.toggle('good', !!(T && T.good));
  el.innerHTML = '<span><i aria-hidden="true"></i><b>' + esc(s.caveN) + (T ? ', ' + esc(T.n) : '') + '</b></span><small></small>';
  el.setAttribute('aria-label', s.caveN + (T ? '. 층의 성질 ' + T.n + '. ' + T.d : '') + '. 누르면 설명을 본다');
  if (T || s.caveK === 0 || s.caveK === 4) open(G.quiet ? 1200 : 6500); else el.classList.remove('open');      // 띠는 금방 지나간다: 성질 · 굴의 첫 층 · 주인 층은 딱지가 몇 초 동안 한 줄을 펴 둔다
};
// 입장 창의 굴 목록: 가 본 굴(최고 층 + 1 이 닿는 굴)까지는 이름과 주인, 그 아래는 물음표
DS.caveStrip = function (best) {
  var n = Math.min(CAVES.length, Math.max(3, Math.floor((best || 0) / 5) + 2)), h = '<ol class="cavestrip" aria-label="갱도의 굴">';
  for (var i = 0; i < n; i++) {
    var C = CAVES[i], seen = (best || 0) + 1 >= i * 5 + 1, lord = seen && (best || 0) >= i * 5 + 4, B = BO[C.lord];
    h += '<li class="' + (seen ? 'on' : 'off') + '" style="--c:' + (seen ? C.c : '#6a6478') + '"><small class="num">' + (i * 5 + 1) + '~' + (i * 5 + 5) + '층</small><b>' + (seen ? esc(C.n) : '???') + '</b><span>' + (lord && B ? '주인 ' + esc(B.name) : seen ? '주인 ???' : '') + '</span></li>';
  }
  return h + '</ol>';
};
})();
