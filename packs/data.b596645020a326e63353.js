
var DS = globalThis.DS = globalThis.DS || {}; DS.BLN = ["fx_palmwind","gr_bow_gild","gr_bow_iron","gr_bow_star","gr_bow_steel","gr_fist_gild","gr_fist_iron","gr_fist_star","gr_fist_steel","gr_gi_gild","gr_gi_iron","gr_gi_star","gr_gi_steel","gr_heavy_gild","gr_heavy_iron","gr_heavy_star","gr_heavy_steel","gr_lance_gild","gr_lance_iron","gr_lance_star","gr_lance_steel","gr_light_gild","gr_light_iron","gr_light_star","gr_light_steel","gr_robe_gild","gr_robe_iron","gr_robe_star","gr_robe_steel","gr_staff_gild","gr_staff_iron","gr_staff_star","gr_staff_steel","gr_sword_gild","gr_sword_iron","gr_sword_star","gr_sword_steel","gr_wand_gild","gr_wand_iron","gr_wand_star","gr_wand_steel","ic_bag","ic_church","ic_coin","ic_crown","ic_drop","ic_heart","ic_herb","ic_house","ic_it_camp","ic_it_drum","ic_it_endo","ic_it_firepot","ic_it_flag","ic_it_horn","ic_it_hush","ic_it_lamp","ic_it_mana","ic_it_salve","ic_it_smoke","ic_it_ward","ic_lock","ic_mana","ic_map","ic_party","ic_potion","ic_scroll","ic_shop_item","ic_shop_merc","ic_shop_weapon","ic_skull","ic_stamina","ic_star","ic_star_off","ic_tick","ic_ticket","ic_tw_anvil","ic_tw_book","ic_tw_grave","ic_tw_medal","ic_tw_museum","ic_tw_rings","ic_tw_trophy","jewel_bl","jewel_br","jewel_tl","jewel_tr","quilt","sc_castle","sc_cloud","sc_moon","set_laurel","set_mail","sp_arrow_b","sp_ashpile_b","sp_bone_b","sp_bonepile_b","sp_bush_b","sp_bush_t","sp_cactus_b","sp_cottage0_b","sp_cottage1_b","sp_cottage2_b","sp_crater_b","sp_crater_t","sp_crystal_b","sp_crystal_t","sp_drift_b","sp_drybush_b","sp_embers_b","sp_flagcloth_b","sp_flagcloth_t","sp_flagpole_b","sp_flower0_b","sp_flower1_b","sp_grave_b","sp_heather_b","sp_hedge_b","sp_hedge_t","sp_helm_b","sp_hill0_b","sp_hill0_t","sp_hill1_b","sp_hill1_t","sp_lm_camp_b","sp_lm_camp_t","sp_lm_castle_b","sp_lm_castle_t","sp_lm_cave_b","sp_lm_cave_t","sp_lm_fort_b","sp_lm_icecastle_b","sp_lm_lake_b","sp_lm_lake_t","sp_lm_oasis_b","sp_lm_oasis_t","sp_lm_obelisk_b","sp_lm_obelisk_t","sp_lm_port_b","sp_lm_port_t","sp_lm_portal_b","sp_lm_portal_t","sp_lm_pyramid_b","sp_lm_pyramid_t","sp_lm_ruin_b","sp_lm_ruin_t","sp_lm_statue_b","sp_lm_statue_t","sp_lm_temple_b","sp_lm_tower_b","sp_lm_tower_t","sp_lm_village_b","sp_lm_village_t","sp_lm_volcano_b","sp_lm_volcano_t","sp_mount0_b","sp_mount0_t","sp_mount1_b","sp_mount1_t","sp_mount2_b","sp_mount2_t","sp_mush_b","sp_pebble_b","sp_pebble_t","sp_pillar_b","sp_pillar_t","sp_pole_b","sp_polecloth_b","sp_polecloth_t","sp_poleold_b","sp_polerag_b","sp_pot_b","sp_puddle_b","sp_reed_b","sp_rock0_b","sp_rock0_t","sp_rock1_b","sp_rock1_t","sp_rune_b","sp_shard_b","sp_shell_b","sp_shop_arena_b","sp_shop_church_b","sp_shop_forge_b","sp_shop_house_b","sp_shop_item_b","sp_shop_merc_b","sp_shop_park_b","sp_shop_park_t","sp_shop_parkx_b","sp_shop_parkx_t","sp_skull_b","sp_snowmound_b","sp_star_b","sp_stump_b","sp_tp_banner_b","sp_tp_banner_t","sp_tp_bed_b","sp_tp_bed_t","sp_tp_bench_b","sp_tp_bench_t","sp_tp_boat_b","sp_tp_boat_t","sp_tp_bunting_b","sp_tp_bunting_t","sp_tp_cairn_b","sp_tp_cairn_t","sp_tp_cart_b","sp_tp_cart_t","sp_tp_crate_b","sp_tp_crate_t","sp_tp_fountain_b","sp_tp_fountain_t","sp_tp_hay_b","sp_tp_hay_t","sp_tp_lamp_b","sp_tp_lamp_t","sp_tp_logs_b","sp_tp_logs_t","sp_tp_pond_b","sp_tp_pot_b","sp_tp_pot_t","sp_tp_rack_b","sp_tp_rack_t","sp_tp_sign_b","sp_tp_sign_t","sp_tp_stall_b","sp_tp_stall_t","sp_tp_statue_b","sp_tp_statue_t","sp_tp_well_b","sp_tp_well_t","sp_tree0_b","sp_tree0_t","sp_tree1_b","sp_tree1_t","sp_tree2_b","sp_tree2_t","sp_tree3_b","sp_tree3_t","sp_tree4_b","sp_tree5_b","sp_tree5_t","sp_tree6_b","sp_tree6_t","sp_tree7_b","sp_tuft_b","sp_tuft_t","sp_twig_b","sp_vent_b","tx_cobble","tx_dirt","tx_grass","tx_mud","tx_rock","tx_sand","tx_snow","tx_water","tx_water2","weave","winterbell"];


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

DS.LV_PER_TIER = 10;      // 단마다 레벨 1~10
DS.MAX_TIER = 11;      // 2.28.0: 11단(초월) — 10단 Lv10 셋이 하나로 (asc.js)
DS.MANA_POT = { cd: 60 };      // 3.2.0: 마나초 — 쓰고 나면 부대가 함께 60초 쉰다 (기술이 게이지를 쓰지 않게 된 대신. 사용자 「마나포션 쿨타임을 넉넉히」)
DS.ENDO = { gauge: 50, cd: 15 };      // 2.3.4: 기운초 — 게이지 +50 (예전 100으로 채움), 부대가 함께 15초 쉰다 (예전엔 쉼 없이 거듭 먹어 기술을 끝없이 썼다)
DS.TICK = { regen: 11, attack: 40, item: 25, step: 12, quick: 0.65, rest: 1.5 };   // 틱(행동) 게이지 규칙
DS.PARTY_MAX = 3;         // 2.2.8: 출전은 셋 — 맹주 + 고른 가주 둘 (meta.js DS.sortieFix · s.party 는 저절로 맞춘 목록). 맹주 가문의 가문원은 따로 함께 싸운다


DS.FAMILY = {
  battle:  { name: '강철의 세 집', master: 'bm', members: ['inf', 'cav', 'fly'] },
  tactics: { name: '바람의 세 집', master: 'tm', members: ['mar', 'pike', 'arc'] },
  magic:   { name: '별의 네 집', master: 'mm', members: ['cle', 'mon', 'mag', 'sha'] }
};





DS.CLASSES = {
  inf: { name: '보병', fam: 'battle', start: 1, kind: 'inf', mt: 'foot',
    tiers: ['파이터', '글라디에이터', '히어로', '킹', '카이저', '엠퍼러', '그레이트 엠퍼러'],
    base: { hp: 62, mp: 10, atk: 14, def: 10, mag: 3, res: 5 }, grow: { hp: 5.0, mp: 0.6, atk: 1.25, def: 1.0, mag: 0.3, res: 0.5 },
    spd: 10, mv: 1, rng: [1, 1], atk: 'melee', dtype: 'phys',
    skills: [['cmd_inf', 3], ['inf_bash', 2], ['inf_wall', 4], ['inf_cover', 5]], merc: 'm_sword',
    blurb: '방패를 든 전열. 적을 제게로 끌어 뒤를 지킨다. 4단 킹이 되면 「철벽」, 5단 카이저가 되면 「수호」를 익힌다.' },
  cav: { name: '기병', fam: 'battle', start: 1, kind: 'cav', mt: 'horse',
    tiers: ['나이트', '아크나이트', '실버나이트', '나이트마스터', '골드나이트', '로얄나이트', '로얄가드'],
    base: { hp: 56, mp: 14, atk: 15, def: 8, mag: 7, res: 4 }, grow: { hp: 4.6, mp: 0.9, atk: 1.35, def: 0.85, mag: 0.7, res: 0.45 },
    spd: 11, mv: 0.75, rng: [1, 2], atk: 'thrust', dtype: 'phys',
    skills: [['cmd_cav', 3], ['cav_charge', 3], ['cav_trample', 5], ['cav_hunt', 6]], merc: 'm_lancer',
    blurb: '말을 달려 적진을 꿰뚫는 돌격대. 두 칸 앞까지 닿는 창. 평지에서 빠르지만 숲과 고지에서는 느리다.' },
  fly: { name: '비병', fam: 'battle', start: 2, kind: 'fly', mt: 'fly', tags: ['fly'],
    tiers: ['호크나이트', '페가서스나이트', '유니콘나이트', '드래곤나이트', '드래곤로드', '드래곤마스터'],
    base: { hp: 50, mp: 10, atk: 14, def: 7, mag: 4, res: 6 }, grow: { hp: 4.2, mp: 0.6, atk: 1.3, def: 0.75, mag: 0.4, res: 0.55 },
    spd: 12, mv: 0.7, rng: [1, 2], atk: 'thrust', dtype: 'phys',
    skills: [['cmd_fly', 3], ['fly_dive', 3], ['fly_gale', 5]], merc: 'm_griffin',
    blurb: '내리꽂고 다시 날아오르는 치고 빠지기. 물과 산을 그냥 넘는다. 화살에 약하다.' },
  mar: { name: '해병', fam: 'tactics', start: 2, kind: 'inf', mt: 'swim',
    tiers: ['캡틴', '서펜트나이트', '서펜트로드', '서펜트마스터', '크라켄나이트', '크라켄마스터'],
    base: { hp: 58, mp: 10, atk: 13, def: 9, mag: 5, res: 5 }, grow: { hp: 4.8, mp: 0.6, atk: 1.2, def: 0.95, mag: 0.45, res: 0.55 },
    spd: 10, mv: 1, rng: [1, 1], atk: 'melee', dtype: 'phys', passive: 'marine',
    skills: [['cmd_mar', 3], ['mar_hook', 2], ['mar_surge', 4]], merc: 'm_merman',
    blurb: '작살로 끌어오고 물보라로 밀어낸다. 물 위에서 멀리 움직이고, 물에 서면 강해진다.' },
  pike: { name: '창병', fam: 'tactics', start: 2, kind: 'pike', mt: 'foot',
    tiers: ['로드', '하이로드', '제너럴', '하이랜더', '카운트', '듀크'],
    base: { hp: 54, mp: 16, atk: 14, def: 9, mag: 6, res: 5 }, grow: { hp: 4.5, mp: 1.0, atk: 1.25, def: 0.9, mag: 0.6, res: 0.5 },
    spd: 10, mv: 1, rng: [1, 2], atk: 'thrust', dtype: 'phys',
    skills: [['cmd_pike', 3], ['pike_pin', 2], ['pike_skewer', 3], ['pike_brace', 5]], merc: 'm_pike',
    blurb: '두 칸 창끝으로 발을 묶고, 창벽을 세워 되찌른다. 기병에게 강하다.' },
  arc: { name: '궁병', fam: 'tactics', start: 2, kind: 'arc', mt: 'foot',
    tiers: ['스나이퍼', '레인저', '헌터', '보우로드', '보우마스터', '닌자마스터'],
    base: { hp: 44, mp: 12, atk: 14, def: 5, mag: 4, res: 5 }, grow: { hp: 3.6, mp: 0.7, atk: 1.3, def: 0.55, mag: 0.4, res: 0.5 },
    spd: 11, mv: 1, rng: [2, 4], atk: 'arrow', dtype: 'phys',
    skills: [['charisma', 4], ['arc_mark', 2], ['arc_retreat', 6]], merc: 'm_archer',
    blurb: '표식을 남기고 물러서며 쏜다. 표식이 있는 적은 누구에게나 더 아프게 맞는다. 비병에게 강하다.' },
  cle: { name: '승려', fam: 'magic', start: 1, kind: 'holy', mt: 'foot',
    tiers: ['수련생', '권사', '무승', '철권', '권호', '권성', '무신'],      // 2.2.6: 무투가의 단 이름 (옛 클레릭 … 퀸)
    base: { hp: 54, mp: 24, atk: 13, def: 8, mag: 11, res: 9 }, grow: { hp: 4.6, mp: 1.5, atk: 1.15, def: 0.85, mag: 0.95, res: 0.85 },
    spd: 10, mv: 1, rng: [1, 1], atk: 'melee', dtype: 'phys', martial: true,      // 2.2.5 무투가: 무기의 힘은 공격에도 기공(마공)에도 그대로 (DS.charStats)
    skills: [['cle_combo', 1], ['cmd_cle', 3], ['cle_kick', 3], ['cle_palm', 5]], merc: 'm_sister',
    blurb: '맨손으로 싸우는 무투가. 주먹과 발로 붙어 싸우고, 기공 장풍을 쏘면 곁의 아군이 조금씩 낫는다.' },
  mon: { name: '신관', fam: 'magic', start: 2, kind: 'holy', mt: 'foot',
    tiers: ['몽크', '비숍', '세이지', '패러딘', '세인트', '홀리마스터'],
    base: { hp: 48, mp: 28, atk: 9, def: 6, mag: 12, res: 10 }, grow: { hp: 4.0, mp: 1.9, atk: 0.75, def: 0.65, mag: 1.1, res: 1.0 },
    spd: 11, mv: 1, rng: [1, 1], atk: 'melee', dtype: 'phys',
    skills: [['cmd_mon', 3], ['mon_smite', 2], ['mon_ward', 3], ['mon_sanct', 6], ['mon_haste', 4]], merc: 'm_templar',
    blurb: '등불로 아군을 지키는 서포터. 보호막을 씌우고 상태 이상을 푼다. 4단 세이지가 되면 「신속」을 익힌다. 신성 마법은 잔상에게 아프다.' },
  mag: { name: '법사', fam: 'magic', start: 1, kind: 'mage', mt: 'foot',
    tiers: ['매지션', '위저드', '하이위저드', '메이지', '아크메이지', '소서러', '로열위저드'],
    base: { hp: 38, mp: 34, atk: 5, def: 4, mag: 16, res: 9 }, grow: { hp: 3.2, mp: 2.3, atk: 0.4, def: 0.45, mag: 1.45, res: 0.85 },
    spd: 10, mv: 1, rng: [1, 3], atk: 'bolt', dtype: 'magic', basic: 0.75,
    skills: [['cmd_mag', 3], ['mag_ember', 1], ['mag_frost', 3], ['mag_bolt', 5], ['mag_meteor', 7]], merc: 'm_spirit',
    blurb: '불, 얼음, 번개를 맞물려 쓴다. 불에 탄 적은 얼음에, 얼거나 젖은 적은 번개에 약하다. 몸은 약하다.' },
  sha: { name: '사교', fam: 'magic', start: 2, kind: 'mage', mt: 'foot',
    tiers: ['셔먼', '서머너', '워록', '네크로맨서', '일루저니스트', '다크마스터'],
    base: { hp: 42, mp: 32, atk: 6, def: 5, mag: 15, res: 10 }, grow: { hp: 3.5, mp: 2.2, atk: 0.5, def: 0.5, mag: 1.4, res: 0.9 },
    spd: 10, mv: 1, rng: [1, 3], atk: 'bolt', dtype: 'magic', basic: 0.75,
    skills: [['cmd_sha', 3], ['sha_drain', 2], ['sha_raise', 3], ['sha_hex', 4], ['sha_plague', 5]], merc: 'm_skeleton',
    blurb: '저주와 역병으로 적을 무르게 하고, 빨아들인 생기를 아군에게 나눈다. 망자를 불러낸다.' },

  bm: { name: '배틀마스터', short: '배틀', fam: 'battle', start: 8, kind: 'cav', mt: 'horse', master: true,
    tiers: ['배틀마스터', '그랑나이트', '그랜드나이트'],
    base: { hp: 80, mp: 16, atk: 17, def: 11, mag: 7, res: 6 }, grow: { hp: 5.6, mp: 0.9, atk: 1.5, def: 1.1, mag: 0.7, res: 0.6 },
    spd: 12, mv: 0.75, rng: [1, 2], atk: 'thrust', dtype: 'phys',
    skills: [['cmd_bm', 8], ['bm_tempest', 10], ['bm_drive', 9], ['inf_bash', 8], ['cav_charge', 8], ['inf_wall', 8], ['inf_cover', 8], ['fly_gale', 8]], merc: 'm_lancer', mercs: ['m_sword', 'm_lancer', 'm_griffin'],
    blurb: '보병, 기병, 비병이 하나로 합일한 전장의 주인. 9단에 「강철 돌파」, 10단에 「강철 폭풍」을 익힌다.' },
  tm: { name: '택틱스마스터', short: '택틱스', fam: 'tactics', start: 8, kind: 'arc', mt: 'swim', master: true,
    tiers: ['택틱스마스터', '그랑아처', '그랜드아처'],
    base: { hp: 66, mp: 16, atk: 17, def: 8, mag: 6, res: 6 }, grow: { hp: 4.8, mp: 0.9, atk: 1.5, def: 0.85, mag: 0.6, res: 0.6 },
    spd: 12, mv: 1, rng: [1, 4], atk: 'arrow', dtype: 'phys', passive: 'marine',
    skills: [['charisma', 8], ['tm_squall', 10], ['tm_hunt', 9], ['arc_mark', 8], ['pike_pin', 8], ['mar_surge', 8], ['arc_retreat', 8]], merc: 'm_archer', mercs: ['m_merman', 'm_pike', 'm_archer'],
    blurb: '해병, 창병, 궁병이 하나로 합일한 전술의 달인. 9단에 「바람길 화살」, 10단에 「소나기 화살」을 익힌다.' },
  mm: { name: '매직마스터', short: '매직', fam: 'magic', start: 8, kind: 'mage', mt: 'foot', master: true,
    tiers: ['매직마스터', '그랑메이지', '그랜드메이지'],
    base: { hp: 56, mp: 44, atk: 8, def: 6, mag: 19, res: 12 }, grow: { hp: 4.2, mp: 2.6, atk: 0.6, def: 0.65, mag: 1.65, res: 1.1 },
    spd: 11, mv: 1, rng: [1, 3], atk: 'bolt', dtype: 'magic', basic: 0.75,
    skills: [['mon_ward', 8], ['cmd_mm', 8], ['mm_sun', 10], ['mm_star', 9], ['mon_haste', 8], ['mag_ember', 8], ['mag_bolt', 8], ['cle_palm', 8], ['sha_raise', 8], ['mag_meteor', 8]], merc: 'm_spirit', mercs: ['m_sister', 'm_templar', 'm_spirit', 'm_skeleton'],
    blurb: '승려, 신관, 법사, 사교가 하나로 합일한 마도의 정점. 9단에 「별의 가호」, 10단에 「여명의 빛」을 익힌다.' }
};




DS.SKILLS = {
  bash:      { name: '강타', mp: 4, tick: 50, rng: [1, 1], tg: 'enemy', fx: 'slash', eff: [{ t: 'dmg', m: 1.7 }], desc: '170% 피해.' },
  attackUp:  { name: '강화', mp: 8, tick: 45, rng: [0, 3], tg: 'ally', fx: 'buffRed', eff: [{ t: 'buff', s: 'atk', p: 30, dur: 25 }], desc: '아군 하나의 공격력 +30% (25초).' },
  protect:   { name: '수호', mp: 8, tick: 45, rng: [0, 3], tg: 'ally', fx: 'buffBlue', eff: [{ t: 'buff', s: 'def', p: 30, dur: 25 }], desc: '아군 하나의 방어력 +30% (25초).' },
  thunder:   { name: '번개', mp: 7, tick: 55, rng: [1, 3], tg: 'enemy', fx: 'thunder', eff: [{ t: 'dmg', m: 1.5, type: 'magic', stat: 'mix' }], desc: '뇌격 마법. 방어 대신 마법 저항으로 막는다.' },
  dive:      { name: '급강하', mp: 5, tick: 50, rng: [2, 4], tg: 'enemy', leap: true, fx: 'slash', eff: [{ t: 'dmg', m: 1.5 }], desc: '2~4칸 떨어진 적에게 날아들어 150% 피해.' },
  whirl:     { name: '선풍', mp: 8, tick: 55, tg: 'self', area: 'adj', side: 'enemy', fx: 'wind', eff: [{ t: 'dmg', m: 1.15 }, { t: 'knock', n: 1 }], desc: '인접한 모든 적에게 115% 피해, 1칸 밀어낸다.' },
  harpoon:   { name: '작살', mp: 4, tick: 45, rng: [2, 3], tg: 'enemy', fx: 'arrow', eff: [{ t: 'dmg', m: 1.3 }, { t: 'status', s: 'slow', dur: 10 }], desc: '2~3칸 거리에 130% 피해와 둔화.' },
  tidal:     { name: '해일', mp: 8, tick: 55, tg: 'dir', len: 3, fx: 'water', eff: [{ t: 'dmg', m: 1.4, type: 'magic', stat: 'atk' }, { t: 'knock', n: 1 }], desc: '직선 3칸에 물보라 140%, 1칸 밀어낸다.' },
  slow:      { name: '둔화', mp: 6, tick: 40, rng: [1, 4], tg: 'enemy', fx: 'dark', eff: [{ t: 'status', s: 'slow', dur: 15 }], desc: '보조 마법. 적 하나의 게이지 회복을 15초 동안 늦춘다.' },
  pierce:    { name: '관통', mp: 5, tick: 50, tg: 'dir', len: 3, fx: 'thrust', eff: [{ t: 'dmg', m: 1.3 }], desc: '직선 3칸을 꿰뚫어 130% 피해.' },
  aimed:     { name: '조준 사격', mp: 4, tick: 50, rng: [2, 5], tg: 'enemy', fx: 'arrow', eff: [{ t: 'dmg', m: 1.8 }], desc: '최대 5칸. 180% 피해.' },
  charisma:  { name: '통솔', mp: 10, tick: 50, tg: 'self', area: 'all', side: 'ally', fx: 'buffGold',
               eff: [{ t: 'buff', s: 'atk', p: 20, dur: 30 }, { t: 'buff', s: 'def', p: 20, dur: 30 }, { t: 'gauge', v: 25 }], desc: '호령: 모든 아군의 공격, 방어 +20% (30초), 게이지 +25.' },
  arrowRain: { name: '화살비', mp: 10, tick: 60, rng: [2, 4], tg: 'tile', area: 'r1', fx: 'arrowRain', eff: [{ t: 'dmg', m: 1.25 }], desc: '십자 범위에 125% 피해.' },
  heal:      { name: '치유', mp: 6, tick: 40, rng: [0, 3], tg: 'ally', fx: 'heal', eff: [{ t: 'heal', m: 2.4 }], desc: '아군 하나의 HP를 회복.' },
  cure:      { name: '정화', mp: 5, tick: 35, rng: [0, 3], tg: 'ally', fx: 'heal', eff: [{ t: 'cleanse' }, { t: 'heal', m: 1.0 }], desc: '상태 이상을 풀고 조금 회복.' },
  healAll:   { name: '모두 치유', mp: 16, tick: 60, tg: 'self', area: 'r2', side: 'ally', fx: 'heal', eff: [{ t: 'heal', m: 1.7 }], desc: '주변 2칸의 아군을 모두 회복.' },
  holy:      { name: '빛의 창', mp: 6, tick: 50, rng: [1, 3], tg: 'enemy', fx: 'holy', eff: [{ t: 'dmg', m: 1.5, type: 'holy' }], desc: '신성 마법. 잔상, 짙은 그늘에게 1.5배.' },
  quick:     { name: '신속', mp: 10, tick: 45, rng: [0, 3], tg: 'ally', fx: 'buffGold', eff: [{ t: 'buff', s: 'quick', p: 35, dur: 30 }], desc: '아군 하나의 행동 소모를 30초 동안 35% 줄인다.' },
  bless:     { name: '큰 축복', mp: 16, tick: 60, tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', eff: [{ t: 'buff', s: 'def', p: 25, dur: 30 }, { t: 'heal', m: 0.8 }], desc: '모든 아군의 방어 +25% (30초), 조금 회복.' },
  fire:      { name: '화염', mp: 7, tick: 55, rng: [1, 4], tg: 'tile', area: 'r1', fx: 'fire', eff: [{ t: 'dmg', m: 1.15, type: 'magic' }], desc: '십자 범위에 불 115%.' },
  ice:       { name: '얼음창', mp: 7, tick: 50, rng: [1, 4], tg: 'enemy', fx: 'water', eff: [{ t: 'dmg', m: 1.7, type: 'magic' }, { t: 'status', s: 'slow', dur: 10 }], desc: '얼음 170% 피해와 둔화.' },
  blizzard:  { name: '눈보라', mp: 14, tick: 65, rng: [1, 4], tg: 'tile', area: 'r2', fx: 'water', eff: [{ t: 'dmg', m: 1.3, type: 'magic' }, { t: 'status', s: 'slow', dur: 8 }], desc: '2칸 반경에 눈보라 130%와 둔화.' },
  meteor:    { name: '별똥별', mp: 22, tick: 80, rng: [2, 5], tg: 'tile', area: 'r2', fx: 'meteor', eff: [{ t: 'dmg', m: 2.0, type: 'magic' }], desc: '2칸 반경에 운석 200%.' },
  drain:     { name: '생기 흡수', mp: 6, tick: 50, rng: [1, 3], tg: 'enemy', fx: 'dark', eff: [{ t: 'dmg', m: 1.3, type: 'magic', drain: 0.6 }], desc: '흑마법 130%. 준 피해의 60%만큼 회복.' },
  summon:    { name: '망자 부름', mp: 14, tick: 60, tg: 'self', fx: 'dark', ai: 'summon', cap: 2, eff: [{ t: 'summon', type: 'm_skeleton', n: 1, dur: 45 }], desc: '45초 동안 싸워 줄 해골 병사를 부른다 (최대 2).' },
  curse:     { name: '저주', mp: 8, tick: 45, rng: [1, 4], tg: 'enemy', fx: 'dark', eff: [{ t: 'buff', s: 'atk', p: -25, dur: 20 }, { t: 'buff', s: 'def', p: -25, dur: 20 }], desc: '적 하나의 공격, 방어 -25% (20초).' },
  deathCloud:{ name: '독안개', mp: 14, tick: 60, rng: [1, 4], tg: 'tile', area: 'r1', fx: 'poison', eff: [{ t: 'dmg', m: 1.1, type: 'magic' }, { t: 'status', s: 'poison', dur: 12, p: 4 }], desc: '십자 범위에 독안개. 피해와 중독.' },


  cmd_inf:  { name: '방패 올려!', mp: 8, tick: 40, tg: 'self', area: 'all', side: 'ally', fx: 'buffBlue', eff: [{ t: 'buff', s: 'def', p: 15, dur: 25 }, { t: 'taunt', to: 'foe', r: 2, dur: 6 }], desc: '호령: 모든 아군의 방어 +15% (25초). 둘레 2칸 적은 6초 동안 나를 노린다.' },      // 2.2.6 보병: 방패 전열은 호령에도 도발이 붙는다
  cmd_cav:  { name: '돌격!', mp: 8, tick: 40, tg: 'self', area: 'all', side: 'ally', fx: 'buffRed', eff: [{ t: 'buff', s: 'atk', p: 12, dur: 12 }, { t: 'gauge', v: 40 }], desc: '호령: 모든 아군의 공격 +12% (12초), 게이지 +40.' },
  cmd_fly:  { name: '강습 신호', mp: 8, tick: 40, tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', eff: [{ t: 'buff', s: 'quick', p: 15, dur: 25 }, { t: 'gauge', v: 15 }], desc: '호령: 모든 아군의 행동 소모 −15% (25초), 게이지 +15.' },
  cmd_mar:  { name: '버텨라!', mp: 8, tick: 40, tg: 'self', area: 'all', side: 'ally', fx: 'buffBlue', eff: [{ t: 'buff', s: 'def', p: 12, dur: 20 }, { t: 'gauge', v: 25 }], desc: '호령: 모든 아군의 방어 +12% (20초), 게이지 +25.' },
  cmd_pike: { name: '창벽 세워!', mp: 8, tick: 40, tg: 'self', area: 'all', side: 'ally', fx: 'buffBlue', eff: [{ t: 'buff', s: 'def', p: 15, dur: 25 }, { t: 'buff', s: 'atk', p: 5, dur: 25 }], desc: '호령: 모든 아군의 방어 +15%, 공격 +5% (25초).' },
  cmd_cle:  { name: '호흡을 맞춰라', mp: 10, tick: 40, tg: 'self', area: 'all', side: 'ally', fx: 'chi', eff: [{ t: 'buff', s: 'def', p: 15, dur: 20 }, { t: 'heal', m: 0.7 }], desc: '호령: 모든 아군의 방어 +15% (20초), 기를 고르게 돌려 모두 조금 회복.' },      // 2.2.5: 무투가가 맡던 치유 몫 일부
  cmd_mon:  { name: '축복의 구령', mp: 10, tick: 40, tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', eff: [{ t: 'buff', s: 'quick', p: 12, dur: 20 }, { t: 'buff', s: 'def', p: 8, dur: 20 }], desc: '호령: 모든 아군의 행동 소모 −12%, 방어 +8% (20초).' },
  cmd_mag:  { name: '마력을 받아라', mp: 10, tick: 40, tg: 'self', area: 'all', side: 'ally', fx: 'buffRed', eff: [{ t: 'buff', s: 'atk', p: 15, dur: 25 }], desc: '호령: 모든 아군의 공격 +15% (25초).' },
  cmd_sha:  { name: '피의 계약', mp: 10, tick: 40, tg: 'self', area: 'all', side: 'ally', fx: 'buffRed', eff: [{ t: 'buff', s: 'atk', p: 22, dur: 20 }, { t: 'buff', s: 'def', p: -8, dur: 20 }], desc: '호령: 모든 아군의 공격 +22%, 대신 방어 −8% (20초).' },
  cmd_bm:   { name: '전군 돌격', mp: 12, tick: 45, tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', eff: [{ t: 'buff', s: 'quick', p: 15, dur: 20 }, { t: 'gauge', v: 40 }], desc: '호령: 모든 아군의 행동 소모 −15% (20초), 게이지 +40.' },
  cmd_mm:   { name: '별빛 가호', mp: 14, tick: 45, tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', eff: [{ t: 'buff', s: 'atk', p: 15, dur: 20 }, { t: 'buff', s: 'quick', p: 15, dur: 20 }], desc: '호령: 모든 아군의 공격 +15%, 행동 소모 −15% (20초).' },

  cle_combo: { name: '연환권', mp: 4, tick: 45, rng: [1, 1], tg: 'enemy', fx: 'fist', fist: true, eff: [{ t: 'dmg', m: 0.6 }, { t: 'dmg', m: 0.6 }, { t: 'dmg', m: 0.7 }, { t: 'mend', r: 4, m: 1.3 }], desc: '붙은 적을 주먹, 주먹, 발로 세 번 친다. 모두 190%. 기를 돌려 4칸 안에서 가장 다친 아군 하나(자신 포함)를 조금 회복.' },
  cle_kick:  { name: '비연각', mp: 5, tick: 50, rng: [2, 3], tg: 'enemy', leap: true, fx: 'kick', fist: true, eff: [{ t: 'dmg', m: 1.6 }, { t: 'gauge', v: -25 }], desc: '2~3칸 밖의 적에게 날아차기 160%, 게이지를 깎는다.' },
  cle_palm:  { name: '기공장', mp: 10, tick: 55, rng: [1, 2], tg: 'enemy', fx: 'palm', fist: true, eff: [{ t: 'dmg', m: 1.8, type: 'magic', stat: 'mix' }, { t: 'knock', n: 1 }, { t: 'aura', r: 2, m: 1.2 }, { t: 'mend', r: 4, m: 1.0 }], desc: '2칸 안의 적 하나에 기공 180%(마법 저항으로 막는다), 1칸 밀어낸다. 둘레 2칸 아군을 회복하고, 4칸 안에서 가장 다친 아군은 더 회복.' },






  inf_bash:   { name: '방패 치기', mp: 3, tick: 45, rng: [1, 1], tg: 'enemy', fx: 'shield', ic: 'shieldbash', eff: [{ t: 'dmg', m: 2.6 }, { t: 'gauge', v: -30 }, { t: 'taunt', dur: 6 }], desc: '붙은 적을 방패로 쳐 260%, 게이지를 깎고 6초 동안 나를 노리게 한다.' },
  inf_wall:   { name: '철벽', mp: 8, tick: 45, tg: 'self', side: 'ally', fx: 'guard', ic: 'bulwark', eff: [{ t: 'buff', s: 'def', p: 40, dur: 12 }, { t: 'buff', s: 'ctr', p: 100, dur: 12 }, { t: 'taunt', to: 'foe', r: 2, dur: 8 }], desc: '12초 동안 방어 +40%, 붙어 때린 적을 100%로 되친다. 둘레 2칸 적은 나를 노린다.' },
  inf_cover:  { name: '수호', mp: 8, tick: 40, rng: [1, 3], tg: 'ally', fx: 'cover', ic: 'cover', eff: [{ t: 'buff', s: 'shd', m: 1.8, stat: 'atk', dur: 15 }, { t: 'taunt', to: 'foe', at: 'tgt', r: 1, dur: 6 }], desc: '3칸 안 아군 하나에게 방패를 대 준다. 보호막(공격의 180%, 15초), 그 곁의 적은 나를 노린다.' },

  cav_charge: { name: '돌파', mp: 6, tick: 50, tg: 'dir', len: 4, dash: true, fx: 'charge', ic: 'charge', eff: [{ t: 'dmg', m: 1.5 }, { t: 'gauge', v: -20 }], desc: '직선 4칸을 꿰뚫고 달려 나간다. 길 위의 적에게 150%, 게이지를 깎는다.' },
  cav_trample:{ name: '말발굽', mp: 7, tick: 50, tg: 'self', area: 'r1', side: 'enemy', fx: 'quake', ic: 'hoof', eff: [{ t: 'dmg', m: 1.35 }, { t: 'status', s: 'slow', dur: 6 }], desc: '말을 세워 둘레 1칸 적을 짓밟는다. 135%와 둔화.' },
  cav_hunt:   { name: '추격', mp: 5, tick: 45, rng: [2, 4], tg: 'enemy', leap: true, fx: 'thrust', ic: 'hunt', eff: [{ t: 'dmg', m: 1.5, vs: 'low', vx: 1.5 }], desc: '2~4칸 밖의 적에게 달려들어 150%. 체력이 절반 아래인 적에게 1.5배.' },

  fly_dive:   { name: '급강하', mp: 5, tick: 45, rng: [2, 4], tg: 'enemy', leap: true, back: 2, fx: 'dive', ic: 'dive', eff: [{ t: 'dmg', m: 1.4, vs: 'mark', vx: 1.5 }], desc: '2~4칸 밖의 적에게 내리꽂아 140%(표식이 있으면 1.5배), 두 칸 날아오른다.' },
  fly_gale:   { name: '날개 바람', mp: 7, tick: 50, tg: 'self', area: 'adj', side: 'enemy', back: 2, fx: 'wind', ic: 'gust', eff: [{ t: 'dmg', m: 1.1 }, { t: 'knock', n: 1 }, { t: 'gauge', v: -25 }, { t: 'status', s: 'mark', dur: 6, p: 10 }], desc: '둘레 적에게 110%, 밀어내고 게이지를 깎는다. 맞은 적에게 표식(받는 피해 +10%, 6초)을 남기고 두 칸 날아오른다.' },

  mar_hook:   { name: '갈고리 작살', mp: 4, tick: 45, rng: [2, 4], tg: 'enemy', fx: 'hook', ic: 'hook', eff: [{ t: 'dmg', m: 1.0, vs: 'wet', vx: 1.4 }, { t: 'pull', n: 2 }, { t: 'status', s: 'slow', dur: 6 }], desc: '2~4칸 밖의 적에게 작살 100%, 두 칸 끌어오고 둔화. 젖은 적에게는 1.4배.' },
  mar_surge:  { name: '파도 밀기', mp: 7, tick: 50, tg: 'dir', len: 3, fx: 'water', ic: 'wave', eff: [{ t: 'dmg', m: 1.5, type: 'magic', stat: 'atk' }, { t: 'knock', n: 1 }, { t: 'status', s: 'wet', dur: 12 }], desc: '직선 3칸에 물보라 150%, 밀어내고 젖게 한다. 젖은 적은 번개와 작살에 더 아프게 맞는다.' },

  pike_pin:   { name: '발 묶기', mp: 4, tick: 45, rng: [1, 2], tg: 'enemy', fx: 'thrust', ic: 'pin', eff: [{ t: 'dmg', m: 1.6 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'gauge', v: -20 }], desc: '두 칸 창끝으로 160%, 10초 둔화, 게이지를 깎는다.' },
  pike_skewer:{ name: '꿰뚫기', mp: 6, tick: 50, tg: 'dir', len: 3, fx: 'thrust', ic: 'skewer', eff: [{ t: 'dmg', m: 1.8, vs: 'slow', vx: 1.4 }], desc: '직선 3칸을 꿰뚫어 180%. 둔화된 적에게 1.4배.' },
  pike_brace: { name: '창벽', mp: 8, tick: 45, tg: 'self', area: 'r1', side: 'ally', fx: 'brace', ic: 'brace', eff: [{ t: 'buff', s: 'def', p: 20, dur: 12 }, { t: 'buff', s: 'ctr', p: 50, dur: 12 }], desc: '나와 곁의 아군이 창을 세운다. 방어 +20%, 붙어 때린 적을 50%로 되찌른다 (12초).' },

  arc_mark:   { name: '표식 사격', mp: 4, tick: 45, rng: [2, 5], tg: 'enemy', fx: 'mark', ic: 'mark', eff: [{ t: 'dmg', m: 1.2 }, { t: 'status', s: 'mark', dur: 12, p: 20 }], desc: '최대 5칸. 120%, 표식을 남긴다. 표식이 있는 적은 누구에게나 20% 더 아프게 맞는다 (12초).' },
  arc_retreat:{ name: '뒷걸음 사격', mp: 5, tick: 45, rng: [1, 5], tg: 'enemy', back: 2, fx: 'arrow', ic: 'retreat', eff: [{ t: 'dmg', m: 1.7, vs: 'mark', vx: 1.3 }], desc: '쏘고 두 칸 물러선다. 170%, 표식이 있으면 1.3배.' },

  mon_smite:  { name: '등불 치기', mp: 5, tick: 45, rng: [1, 3], tg: 'enemy', fx: 'holy', ic: 'lamp', eff: [{ t: 'dmg', m: 2.4, type: 'holy' }, { t: 'ward', r: 4, m: 0.9 }], desc: '신성 240% (잔상, 짙은 그늘에게 1.5배). 그 빛이 4칸 안 가장 다친 아군에게 작은 보호막이 된다.' },
  mon_ward:   { name: '등불 가호', mp: 7, tick: 40, rng: [0, 3], tg: 'ally', fx: 'ward', ic: 'ward', eff: [{ t: 'buff', s: 'shd', m: 2.2, dur: 15 }, { t: 'cleanse' }], desc: '아군 하나에게 보호막(마공의 220%, 15초)을 씌우고 상태 이상을 푼다.' },
  mon_haste:  { name: '신속', mp: 10, tick: 40, rng: [0, 3], tg: 'ally', ai: 'boss', fx: 'buffGold', ic: 'haste', eff: [{ t: 'buff', s: 'quick', p: 35, dur: 20 }, { t: 'gauge', v: 30 }], desc: '아군 하나의 행동 소모 −35% (20초), 게이지 +30.' },
  mon_sanct:  { name: '성역', mp: 14, tick: 55, tg: 'self', area: 'r2', side: 'ally', fx: 'sanct', ic: 'sanct', eff: [{ t: 'buff', s: 'shd', m: 1.2, dur: 15 }, { t: 'buff', s: 'def', p: 20, dur: 20 }, { t: 'heal', m: 0.5 }], desc: '둘레 2칸 아군에게 보호막(마공의 120%)과 방어 +20% (20초), 조금 회복.' },

  mag_ember:  { name: '불씨', mp: 7, tick: 50, rng: [1, 4], tg: 'tile', area: 'r1', fx: 'fire', ic: 'flame', eff: [{ t: 'dmg', m: 0.8, type: 'magic' }, { t: 'status', s: 'burn', dur: 8, p: 2 }], desc: '십자 범위에 불 80%, 8초 화상.' },
  mag_frost:  { name: '얼음창', mp: 6, tick: 50, rng: [1, 4], tg: 'enemy', fx: 'frost', ic: 'frost', eff: [{ t: 'dmg', m: 1.5, type: 'magic', vs: 'burn', vx: 1.4 }, { t: 'status', s: 'slow', dur: 10 }], desc: '얼음 150%, 10초 둔화. 화상을 입은 적에게 1.4배.' },
  mag_bolt:   { name: '연쇄 번개', mp: 12, tick: 55, rng: [1, 4], tg: 'enemy', fx: 'thunder', ic: 'bolt', eff: [{ t: 'dmg', m: 1.3, type: 'magic', stat: 'mix', vs: 'wet|slow', vx: 1.5 }, { t: 'chain', n: 2, r: 2, m: 0.7, type: 'magic', stat: 'mix', vs: 'wet|slow', vx: 1.5 }], desc: '번개 130%, 2칸 안의 두 적에게 옮겨 간다(70%). 얼거나(둔화) 젖은 적에게 1.5배.' },
  mag_meteor: { name: '별똥별', mp: 20, tick: 70, rng: [2, 5], tg: 'tile', area: 'r1', fx: 'meteor', ic: 'meteor', eff: [{ t: 'dmg', m: 1.2, type: 'magic', vs: 'burn', vx: 1.3 }, { t: 'status', s: 'burn', dur: 6, p: 1.5 }], desc: '십자 범위에 운석 120%, 화상. 이미 화상을 입은 적에게 1.3배.' },

  sha_drain:  { name: '생기 나눔', mp: 5, tick: 45, rng: [1, 3], tg: 'enemy', fx: 'dark', ic: 'drain', eff: [{ t: 'dmg', m: 1.5, type: 'magic', share: 0.6, vs: 'poison', vx: 1.25 }], desc: '흑마법 150%, 중독된 적에게는 1.25배. 준 피해의 60%로 4칸 안 가장 다친 아군(자신 포함)을 고친다.' },
  sha_raise:  { name: '망자 부름', mp: 12, tick: 55, cd: 14, tg: 'self', fx: 'dark', ic: 'skull', ai: 'summon', cap: 2, eff: [{ t: 'summon', type: 'm_skeleton', n: 1, dur: 40, k: 0.85, ka: 1.2, kh: 1.3, kd: 1.5 }], desc: '40초 동안 싸울 해골 병사를 부른다 (둘까지).' },
  sha_hex:    { name: '저주', mp: 7, tick: 45, rng: [1, 4], tg: 'tile', area: 'r1', fx: 'curse', ic: 'hex', eff: [{ t: 'dmg', m: 1.2, type: 'magic' }, { t: 'buff', s: 'def', p: -20, dur: 12 }, { t: 'buff', s: 'atk', p: -15, dur: 12 }], desc: '십자 범위에 120%, 방어 −20%, 공격 −15% (12초).' },
  sha_plague: { name: '역병 안개', mp: 12, tick: 55, rng: [1, 4], tg: 'tile', area: 'r1', fx: 'poison', ic: 'plague', eff: [{ t: 'dmg', m: 1.4, type: 'magic', vs: 'curse', vx: 1.4 }, { t: 'status', s: 'poison', dur: 12, p: 3 }], desc: '십자 범위에 독안개 140%, 12초 중독. 저주받은 적에게 1.4배.' },

  bm_charge: { name: '강철 돌격', mp: 12, tick: 55, tg: 'dir', len: 4, fx: 'thrust', eff: [{ t: 'dmg', m: 1.6 }, { t: 'knock', n: 1 }], desc: '직선 4칸을 꿰뚫어 160%, 1칸 밀어낸다.' },
  bm_storm:  { name: '강철 폭풍', mp: 18, tick: 65, tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', eff: [{ t: 'dmg', m: 1.7 }, { t: 'gauge', v: -30 }], desc: '둘레 2칸의 모든 적에게 170%, 게이지를 깎는다.' },
  tm_gale:   { name: '바람길 화살', mp: 10, tick: 50, rng: [2, 6], tg: 'enemy', fx: 'arrow', eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'slow', dur: 8 }], desc: '최대 6칸. 220% 피해와 둔화.' },
  tm_rain:   { name: '소나기 화살', mp: 18, tick: 65, rng: [2, 5], tg: 'tile', area: 'r2', fx: 'arrowRain', eff: [{ t: 'dmg', m: 1.5 }], desc: '2칸 반경에 화살 소나기 150%.' },
  mm_grace:  { name: '별의 가호', mp: 22, tick: 60, tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', eff: [{ t: 'buff', s: 'atk', p: 20, dur: 25 }, { t: 'heal', m: 1.0 }], desc: '모든 아군의 공격 +20% (25초), 조금 회복.' },
  mm_dawn:   { name: '여명의 빛', mp: 26, tick: 75, rng: [1, 5], tg: 'tile', area: 'r2', fx: 'holy', eff: [{ t: 'dmg', m: 1.8, type: 'holy' }], desc: '2칸 반경에 신성 180%. 잔상, 짙은 그늘에게 1.5배.' },

  bm_drive:   { name: '강철 돌파', mp: 12, tick: 55, tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'charge', eff: [{ t: 'dmg', m: 1.8 }, { t: 'gauge', v: -30 }], desc: '직선 5칸을 꿰뚫고 달려 나간다. 길 위의 적에게 180%, 게이지를 깎는다.' },
  bm_tempest: { name: '강철 폭풍', mp: 16, tick: 60, tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'bulwark', eff: [{ t: 'dmg', m: 1.7 }, { t: 'gauge', v: -30 }, { t: 'taunt', dur: 6 }], desc: '둘레 2칸의 모든 적에게 170%, 게이지를 깎고 나를 노리게 한다.' },
  tm_hunt:    { name: '바람길 화살', mp: 10, tick: 50, rng: [2, 6], tg: 'enemy', fx: 'mark', ic: 'mark', eff: [{ t: 'dmg', m: 2.0, vs: 'mark', vx: 1.3 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'status', s: 'mark', dur: 10, p: 20 }], desc: '최대 6칸. 200%(표식이 있으면 1.3배), 둔화와 표식.' },
  tm_squall:  { name: '소나기 화살', mp: 16, tick: 60, rng: [2, 5], tg: 'tile', area: 'r2', fx: 'arrowRain', ic: 'volley', eff: [{ t: 'dmg', m: 1.4, vs: 'mark', vx: 1.4 }], desc: '2칸 반경에 화살 소나기 140%. 표식이 있는 적에게 1.4배.' },
  mm_star:    { name: '별의 가호', mp: 20, tick: 55, tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'star', eff: [{ t: 'buff', s: 'atk', p: 20, dur: 25 }, { t: 'heal', m: 1.0 }], desc: '모든 아군의 공격 +20% (25초), 조금 회복.' },
  mm_sun:     { name: '여명의 빛', mp: 22, tick: 65, rng: [1, 5], tg: 'tile', area: 'r2', fx: 'holy', ic: 'sun', eff: [{ t: 'dmg', m: 1.7, type: 'holy' }, { t: 'ward', r: 4, m: 1.2 }], desc: '2칸 반경에 신성 170% (잔상, 짙은 그늘에게 1.5배). 가장 다친 아군에게 보호막.' },

  ms_cleave: { name: '휩쓸기', mp: 0, tick: 50, cd: 9, tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', eff: [{ t: 'dmg', m: 1.2 }], desc: '둘레의 적을 모두 벤다 (120%).' },
  ms_rush:   { name: '몸통 박치기', mp: 0, tick: 45, cd: 10, rng: [2, 4], tg: 'enemy', leap: true, fx: 'slash', eff: [{ t: 'dmg', m: 1.4 }, { t: 'gauge', v: -30 }], desc: '2~4칸 밖의 적에게 뛰어들어 140%, 게이지를 깎는다.' },
  ms_dive:   { name: '내리꽂기', mp: 0, tick: 45, cd: 9, rng: [2, 4], tg: 'enemy', leap: true, fx: 'wind', eff: [{ t: 'dmg', m: 1.5 }], desc: '2~4칸 밖의 적에게 내리꽂아 150%.' },
  ms_tide:   { name: '물보라', mp: 0, tick: 50, cd: 10, tg: 'dir', len: 3, fx: 'water', eff: [{ t: 'dmg', m: 1.3 }, { t: 'knock', n: 1 }], desc: '직선 3칸에 130%, 1칸 밀어낸다.' },
  ms_brace:  { name: '꿰기', mp: 0, tick: 50, cd: 8, tg: 'dir', len: 3, fx: 'thrust', eff: [{ t: 'dmg', m: 1.35 }], desc: '직선 3칸을 꿰뚫어 135%.' },
  ms_guard:  { name: '버티기', mp: 0, tick: 40, cd: 16, tg: 'self', side: 'ally', fx: 'buffBlue', eff: [{ t: 'buff', s: 'def', p: 40, dur: 8 }], desc: '8초 동안 자기 방어 +40%.' },
  ms_cheer:  { name: '함성', mp: 0, tick: 45, cd: 20, tg: 'self', area: 'r2', side: 'ally', fx: 'buffRed', eff: [{ t: 'buff', s: 'atk', p: 20, dur: 10 }], desc: '둘레 2칸 아군의 공격 +20% (10초).' },
  ms_snipe:  { name: '꿰뚫는 한 발', mp: 0, tick: 50, cd: 8, rng: [2, 5], tg: 'enemy', fx: 'arrow', eff: [{ t: 'dmg', m: 1.8 }], desc: '최대 5칸. 180% 피해.' },
  ms_volley: { name: '연달아 쏘기', mp: 0, tick: 55, cd: 10, rng: [2, 4], tg: 'tile', area: 'r1', fx: 'arrowRain', eff: [{ t: 'dmg', m: 1.1 }], desc: '십자 범위에 110%.' },
  ms_pin:    { name: '발 묶기', mp: 0, tick: 40, cd: 12, rng: [1, 4], tg: 'enemy', fx: 'arrow', eff: [{ t: 'status', s: 'slow', dur: 10 }], desc: '적 하나를 10초 동안 둔하게 한다.' },
  ms_mend:   { name: '급한 손길', mp: 0, tick: 40, cd: 10, rng: [0, 3], tg: 'ally', fx: 'heal', eff: [{ t: 'heal', m: 1.6 }], desc: '아군 하나를 크게 고친다.' },
  ms_smite:  { name: '심판의 빛', mp: 0, tick: 50, cd: 9, rng: [1, 3], tg: 'enemy', fx: 'holy', eff: [{ t: 'dmg', m: 1.5, type: 'holy' }], desc: '신성 150%. 잔상, 짙은 그늘에게 1.5배.' },
  ms_quake:  { name: '땅 구르기', mp: 0, tick: 55, cd: 12, tg: 'self', area: 'r1', side: 'enemy', fx: 'quake', eff: [{ t: 'dmg', m: 1.2 }, { t: 'gauge', v: -30 }], desc: '둘레 1칸의 적에게 120%, 게이지를 깎는다.' },
  ms_leech:  { name: '기운 훔치기', mp: 0, tick: 50, cd: 8, rng: [1, 2], tg: 'enemy', fx: 'dark', eff: [{ t: 'dmg', m: 1.2, type: 'magic', drain: 0.5 }], desc: '흑마법 120%. 준 피해의 절반만큼 회복.' },



  e_smash:  { name: '내려찍기', mp: 0, tick: 50, rng: [1, 1], tg: 'enemy', fx: 'slash', cd: 8, mcd: 12, eff: [{ t: 'dmg', m: 1.5 }] },
  e_fire:   { name: '화염구', mp: 0, tick: 55, rng: [1, 3], tg: 'tile', area: 'r1', fx: 'fire', cd: 9, mcd: 13, eff: [{ t: 'dmg', m: 0.95, type: 'magic' }] },
  e_heal:   { name: '암흑 치유', mp: 0, tick: 45, rng: [0, 3], tg: 'ally', fx: 'healDark', cd: 6, mcd: 11, eff: [{ t: 'heal', m: 2.0 }] },
  e_drain:  { name: '기운 빨기', mp: 0, tick: 50, rng: [1, 2], tg: 'enemy', fx: 'dark', cd: 7, mcd: 10, eff: [{ t: 'dmg', m: 1.15, type: 'magic', drain: 0.5 }] },
  e_poison: { name: '독침', mp: 0, tick: 45, rng: [1, 1], tg: 'enemy', fx: 'slash', cd: 8, mcd: 14, eff: [{ t: 'dmg', m: 1.0 }, { t: 'status', s: 'poison', dur: 10, p: 3 }] },

  b_charge: { name: '짓밟는 돌격', tick: 50, tg: 'dir', len: 4, cast: 1.8, fx: 'thrust', cd: 10, eff: [{ t: 'dmg', m: 1.4 }, { t: 'knock', n: 1 }] },
  b_boulder:{ name: '바위 던지기', tick: 50, tg: 'unit', area: 'r1', cast: 2.2, fx: 'quake', cd: 10, eff: [{ t: 'dmg', m: 1.3 }, { t: 'status', s: 'slow', dur: 6 }] },
  b_harden: { name: '돌 살갗', tick: 40, tg: 'self', side: 'ally', fx: 'buffBlue', cd: 20, ai: 'buff', eff: [{ t: 'buff', s: 'def', p: 30, dur: 8 }] },
  b_cavein: { name: '낙반', tick: 50, tg: 'multi', n: 4, area: 'single', cast: 2.0, fx: 'quake', cd: 11, eff: [{ t: 'dmg', m: 1.5 }, { t: 'gauge', v: -30 }] },
  b_gloom:  { name: '갱도의 어둠', tick: 50, tg: 'self', area: 'r2', side: 'enemy', cast: 2.4, fx: 'dark', cd: 13, eff: [{ t: 'dmg', m: 1.3, type: 'magic', stat: 'atk' }, { t: 'buff', s: 'atk', p: -20, dur: 10 }] },
  b_howl:   { name: '포효', tick: 40, tg: 'self', area: 'all', side: 'ally', fx: 'buffRed', cd: 16, ai: 'buff', eff: [{ t: 'buff', s: 'atk', p: 25, dur: 12 }, { t: 'gauge', v: 30 }] },
  b_pounce: { name: '도약 습격', tick: 50, rng: [2, 4], tg: 'enemy', leap: true, fx: 'slash', cd: 9, eff: [{ t: 'dmg', m: 1.4 }] },
  b_quake:  { name: '대지 분쇄', tick: 50, tg: 'self', area: 'r2', side: 'enemy', cast: 2.6, fx: 'quake', cd: 13, eff: [{ t: 'dmg', m: 1.6 }, { t: 'gauge', v: -40 }] },
  b_erupt:  { name: '용암 분출', tick: 50, tg: 'multi', n: 3, area: 'r1', cast: 2.4, fx: 'fire', cd: 11, eff: [{ t: 'dmg', m: 1.2, type: 'magic', stat: 'atk' }] },
  b_fire:   { name: '폭염구', tick: 55, rng: [1, 4], tg: 'tile', area: 'r1', fx: 'fire', cd: 8, eff: [{ t: 'dmg', m: 1.2, type: 'magic' }] },
  b_blink:  { name: '점멸', tick: 30, tg: 'self', fx: 'dark', ai: 'blink', cd: 12, eff: [{ t: 'blink' }] },
  b_tide:   { name: '밀물', tick: 55, tg: 'row', cast: 2.6, fx: 'water', cd: 13, eff: [{ t: 'dmg', m: 1.35, type: 'magic' }, { t: 'knock', n: 1, dir: 'down' }] },
  b_venom:  { name: '맹독 숨결', tick: 50, tg: 'unit', area: 'r1', cast: 2.2, fx: 'poison', cd: 10, eff: [{ t: 'dmg', m: 1.0, type: 'magic', stat: 'atk' }, { t: 'status', s: 'poison', dur: 12, p: 4 }] },
  b_sumSkel:  { name: '불러 세우기', tick: 50, tg: 'self', fx: 'dark', ai: 'summon', cap: 4, cd: 15, eff: [{ t: 'summon', type: 'skeleton', n: 2 }] },
  b_sumGhost: { name: '따라 일어서기', tick: 50, tg: 'self', fx: 'dark', ai: 'summon', cap: 4, cd: 15, eff: [{ t: 'summon', type: 'ghost', n: 2 }] },
  b_sumImp:   { name: '떼 부르기', tick: 50, tg: 'self', fx: 'dark', ai: 'summon', cap: 5, cd: 13, eff: [{ t: 'summon', type: 'imp', n: 2 }] },
  b_sumGob:   { name: '졸개 부르기', tick: 50, tg: 'self', fx: 'dark', ai: 'summon', cap: 4, cd: 15, eff: [{ t: 'summon', type: 'goblin', n: 2 }] },
  b_scythe: { name: '사신의 낫', tick: 50, tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', cd: 9, eff: [{ t: 'dmg', m: 1.3, drain: 0.5 }] },
  b_spikes: { name: '독침 난사', tick: 50, tg: 'multi', n: 4, area: 'single', cast: 1.8, fx: 'poison', cd: 10, eff: [{ t: 'dmg', m: 1.3 }, { t: 'status', s: 'poison', dur: 8, p: 4 }] },
  b_volley: { name: '화살 장막', tick: 50, tg: 'multi', n: 3, area: 'r1', cast: 2.2, fx: 'arrowRain', cd: 10, eff: [{ t: 'dmg', m: 1.2 }] },
  b_cross:  { name: '지옥의 십자', tick: 55, tg: 'unit', area: 'cross', cast: 2.6, fx: 'dark', cd: 13, eff: [{ t: 'dmg', m: 1.7, type: 'magic', vs: 'poison', vx: 1.3 }] },
  b_curse:  { name: '계약의 저주', tick: 45, rng: [1, 4], tg: 'enemy', fx: 'dark', cd: 12, eff: [{ t: 'buff', s: 'atk', p: -25, dur: 15 }, { t: 'status', s: 'poison', dur: 10, p: 3 }] },
  b_plague: { name: '역병', tick: 50, tg: 'self', area: 'all', side: 'enemy', fx: 'poison', ai: 'plague', cd: 18, eff: [{ t: 'status', s: 'poison', dur: 10, p: 3 }] },
  b_cloud:  { name: '부패의 구름', tick: 55, tg: 'unit', area: 'r2', cast: 2.6, fx: 'poison', cd: 13, eff: [{ t: 'dmg', m: 1.2, type: 'magic' }, { t: 'status', s: 'poison', dur: 12, p: 4 }] },
  b_breath: { name: '지옥불', tick: 55, tg: 'dir', len: 4, fx: 'fire', cd: 9, eff: [{ t: 'dmg', m: 1.4, type: 'magic' }] },
  b_judge:  { name: '멸망의 낙인', tick: 60, tg: 'multi', n: 12, area: 'single', cast: 3.0, fx: 'dark', cd: 16, eff: [{ t: 'dmg', m: 1.8, type: 'magic' }] },
  b_meteor: { name: '흑요석 유성', tick: 60, tg: 'unit', area: 'r2', cast: 3.0, fx: 'meteor', cd: 15, eff: [{ t: 'dmg', m: 1.9, type: 'magic' }] },
  b_dark:   { name: '암흑 파동', tick: 55, tg: 'self', area: 'r2', side: 'enemy', cast: 2.4, fx: 'dark', cd: 12, eff: [{ t: 'dmg', m: 1.5, type: 'magic', vs: 'poison', vx: 1.3 }] },
  b_charm:  { name: '유혹', tick: 45, rng: [1, 4], tg: 'enemy', fx: 'dark', cd: 12, eff: [{ t: 'gauge', v: -100 }, { t: 'status', s: 'slow', dur: 8 }] },
  b_sluice: { name: '갑천 역류', tick: 50, tg: 'unit', area: 'r2', cast: 2.6, fx: 'water', cd: 13, eff: [{ t: 'dmg', m: 1.25 }, { t: 'pull', n: 2 }] },
  b_chime:  { name: '네 갈래 반향', tick: 55, tg: 'unit', area: 'cross', cast: 2.6, fx: 'holy', cd: 12, eff: [{ t: 'dmg', m: 1.5, type: 'magic' }, { t: 'gauge', v: -30 }] },
  b_frost:  { name: '빙결의 숨결', tick: 55, tg: 'unit', area: 'r2', cast: 2.6, fx: 'water', cd: 13, eff: [{ t: 'dmg', m: 1.4, type: 'magic' }, { t: 'status', s: 'slow', dur: 10 }] }
};





DS.SK_R8 = {
  aimed: { tick: 45, desc: '최대 5칸. 180% 피해. 가볍게 자주 쏘는 견제 사격.' }      // 2.2.6: 호령의 늘린 지속은 기술 표에 바로 적었다 (도발 · 게이지 같은 덧효과의 시간은 따로)
};
DS.skTune = function (on) {
  var R = DS.SK_R8, id, S, T, k, d0;
  for (id in R) {
    S = DS.SKILLS[id]; T = R[id]; if (!S) continue;
    if (!S._r8) { S._r8 = { tick: S.tick, desc: S.desc, dur: null }; for (k = 0; k < S.eff.length; k++) if (S.eff[k].dur != null && S._r8.dur == null) S._r8.dur = S.eff[k].dur; }
    d0 = S._r8.dur;
    S.tick = on && T.tick ? T.tick : S._r8.tick;
    if (T.dur) for (k = 0; k < S.eff.length; k++) if (S.eff[k].dur != null) S.eff[k].dur = on ? T.dur : d0;
    S.desc = !on ? S._r8.desc : T.desc ? T.desc : T.dur ? S._r8.desc.replace('(' + d0 + '초)', '(' + T.dur + '초)') : S._r8.desc;
  }
  if (DS.BAL) DS.BAL.skTune = !!on;
};



DS.MERCS = {
  m_sword:    { name: '소드맨', kind: 'inf', mt: 'foot', rng: [1, 1], atk: 'melee', dtype: 'phys', hp: 0.8, at: 0.56, df: 0.8, spd: 10, mv: 1, taunt: 1 },
  m_lancer:   { name: '랜서', kind: 'cav', mt: 'horse', rng: [1, 1], atk: 'thrust', dtype: 'phys', hp: 0.75, at: 0.6, df: 0.7, spd: 11, mv: 0.75 },
  m_griffin:  { name: '그리폰', kind: 'fly', mt: 'fly', tags: ['fly'], rng: [1, 1], atk: 'melee', dtype: 'phys', hp: 0.68, at: 0.58, df: 0.65, spd: 12, mv: 0.7 },
  m_merman:   { name: '머맨', kind: 'inf', mt: 'swim', passive: 'marine', rng: [1, 1], atk: 'thrust', dtype: 'phys', hp: 0.78, at: 0.56, df: 0.75, spd: 10, mv: 1 },
  m_pike:     { name: '파이크맨', kind: 'pike', mt: 'foot', rng: [1, 2], atk: 'thrust', dtype: 'phys', hp: 0.75, at: 0.54, df: 0.75, spd: 10, mv: 1 },
  m_archer:   { name: '아처', kind: 'arc', mt: 'foot', rng: [2, 3], atk: 'arrow', dtype: 'phys', hp: 0.6, at: 0.54, df: 0.6, spd: 11, mv: 1, kite: 2 },
  m_sister:   { name: '시스터', kind: 'holy', mt: 'foot', rng: [1, 1], atk: 'melee', dtype: 'phys', hp: 0.68, at: 0.45, df: 0.7, spd: 10, mv: 1, heal: 1.2, useMag: true },      // 2.8: 승려의 용병인데 공격(물리)을 물려받아 치유·공격이 템플러의 2/3 였다 → 마공을 물려받는다
  m_templar:  { name: '템플러', kind: 'holy', mt: 'foot', rng: [1, 1], atk: 'melee', dtype: 'holy', hp: 0.85, at: 0.54, df: 0.82, spd: 10, mv: 1, useMag: true },
  m_spirit:   { name: '돌 정령', kind: 'giant', mt: 'foot', rng: [1, 1], atk: 'melee', dtype: 'phys', hp: 0.95, at: 0.5, df: 1.5, spd: 9, mv: 1.1, useMag: true, taunt: 2 },
  m_skeleton: { name: '해골 병사', kind: 'inf', mt: 'foot', tags: ['undead'], rng: [1, 1], atk: 'melee', dtype: 'phys', hp: 0.7, at: 0.5, df: 0.7, spd: 10, mv: 1, useMag: true },


  m2_ogre:    { name: '오우거', pop: 2, big: true, sprite: 'b_brute', pal: 'ogre', kind: 'giant', mt: 'foot', rng: [1, 1], atk: 'melee', dtype: 'phys', hp: 1.35, at: 0.66, df: 0.75, spd: 8, mv: 1.2, taunt: 2 },
  m2_wyvern:  { name: '와이번', pop: 2, big: true, sprite: 'b_dragon', pal: 'wyv', kind: 'fly', mt: 'fly', tags: ['fly'], rng: [1, 1], atk: 'melee', dtype: 'phys', hp: 0.85, at: 0.85, df: 0.55, spd: 12, mv: 0.7 },
  m2_ballista:{ name: '발리스타', pop: 2, big: true, sprite: 'b_ballista', pal: 'wood', kind: 'arc', mt: 'foot', rng: [2, 5], atk: 'arrow', dtype: 'phys', hp: 0.65, at: 0.85, df: 0.45, spd: 8, mv: 1.5, kite: 3 },
  m2_abbess:  { name: '대수녀', pop: 2, big: true, sprite: 'b_caster', pal: 'abbess', kind: 'holy', mt: 'foot', rng: [1, 2], atk: 'bolt', dtype: 'holy', hp: 0.95, at: 0.4, df: 0.7, spd: 10, mv: 1, heal: 1.5, useMag: true }
};



DS.BIG_MATCH = { inf: ['m2_ogre'], cav: ['m2_ogre'], fly: ['m2_wyvern'], mar: ['m2_ballista'], pike: ['m2_ballista'], arc: ['m2_ballista'], cle: ['m2_abbess'], mon: ['m2_abbess'], mag: ['m2_abbess'], sha: ['m2_abbess'],
                 bm: ['m2_ogre', 'm2_wyvern'], tm: ['m2_ballista'], mm: ['m2_abbess'] };


DS.MERC_NAMES = ['가람', '나래', '한결', '다솜', '다온', '라온', '바론', '새론', '아라', '이든', '하람', '미르', '보람', '솔', '아름', '은솔', '재하', '초롱', '해솔', '단비',
  '로운', '마리', '산', '여울', '율', '찬', '태양', '푸름', '하늘', '겨레', '노을', '모아', '봄', '온', '이룸', '잔디', '참', '큰별', '한솔', '휘',
  '강', '늘봄', '우리', '가을', '겨울', '여름', '고운', '고요', '그루', '기쁨', '꽃님', '나리', '나봄', '나비', '나무', '난새', '너른', '노루', '눈꽃', '느루',
  '늘솔', '늘찬', '다래', '다슬', '담비', '도란', '도래', '동이', '두나', '두루', '두리', '둥지', '들꽃', '들샘', '라미', '루리', '마음', '마중', '맑음', '머루',
  '모람', '모루', '물결', '미리내', '민들레', '바다', '반디', '방울', '버들', '벼리', '보늬', '보라', '보미', '보슬', '봄비', '부루', '불꽃', '비나', '빛나', '사랑',
  '산들', '새길', '새나', '새솔', '새암', '새얀', '샛별', '세찬', '소담', '소리', '솔잎', '송이', '수리', '수풀', '슬아', '시내', '싸리', '아람', '아롱', '아리',
  '아미', '아침', '알찬', '예솔', '오름', '온새', '올찬', '옹달', '우람', '우솔', '윤슬', '으뜸', '은비', '이랑', '이레', '이슬', '잎새', '자람', '잔별', '조은',
  '종달', '진솔', '차돌', '찬솔', '참솔', '채움', '채운', '초아', '큰솔', '타래', '토리', '파란', '파랑', '풀잎', '하나', '하늬', '하루', '하얀', '한길', '한별',
  '한울', '해나', '해님', '해찬', '햇살'];

DS.TRAITS = {
  tough:    { name: '강인함', desc: 'HP +15%', hp: 1.15 },
  keen:     { name: '날카로움', desc: '공격 +10%', at: 1.1 },
  guard:    { name: '굳건함', desc: '방어 +15%', def: 1.15 },
  swift:    { name: '날렵함', desc: '행동 회복 +10%', spd: 1.1 },
  ward:     { name: '마법 저항', desc: '마방 +25%', res: 1.25 },
  deadeye:  { name: '급소 찌르기', desc: '치명타 +10%', crit: 0.1 },
  brave:    { name: '투지', desc: 'HP가 절반 아래면 공격 +20%' },
  medic:    { name: '응급 처치', desc: '물러나 있을 때 스스로 HP를 회복한다' },
  survivor: { name: '구사일생', desc: '쓰러질 피해를 전투마다 한 번 버틴다' }
};


DS.QUIRKS = {
  leech:    { name: '피맛을 안다', desc: '준 피해의 12%만큼 HP를 회복', drain: 0.12 },
  twin:     { name: '쌍수잡이', desc: '기본 공격을 두 번 나눠 친다 (65% × 2)', passive: 'twin' },
  reach:    { name: '긴 팔', desc: '사거리 +1, 공격 −8%', rng: 1, at: 0.92 },
  holy:     { name: '성수 바른 칼날', desc: '공격이 신성 속성이다. 잔상, 짙은 그늘에게 1.5배, 마방으로 막는다', dtype: 'holy' },
  ember:    { name: '불가마 출신', desc: '용암 위에서도 화상을 입지 않는다', passive: 'fireborn' },
  fleet:    { name: '잰걸음', desc: '이동에 드는 게이지 −20%', mv: 0.8 },
  nurse:    { name: '틈틈이 간호', desc: '싸우다 말고 곁의 다친 아군을 돌본다', heal: 0.5 },
  heavy:    { name: '묵직한 한 방', desc: '기본 공격 +15%, 행동 회복 −6%', basic: 1.15, spd: 0.94 },
  reckless: { name: '앞뒤 안 가림', desc: '공격 +15%, 방어 −15%', at: 1.15, def: 0.85 },
  careful:  { name: '몸을 사림', desc: '방어 +20%, 공격 −10%', def: 1.2, at: 0.9 },
  gambler:  { name: '한탕주의', desc: '치명타 +15%, 공격 −8%', crit: 0.15, at: 0.92 },
  glutton:  { name: '먹보', desc: 'HP +18%, 행동 회복 −6%', hp: 1.18, spd: 0.94 },
  loud:     { name: '목청 큰', desc: '고함을 질러 곁의 적을 제게로 끈다 (도발), 방어 +5%', taunt: 1, def: 1.05, melee: true }
};
DS.QUIRK_P = 0.4;       // 새로 뽑는 용병이 버릇을 지닐 확률

DS.quirkFits = function (type, q) {
  var M = DS.MERCS[type], Q = DS.QUIRKS[q]; if (!M || !Q) return false;
  if (Q.passive && M.passive) return false;
  if (Q.dtype && M.dtype !== 'phys') return false;
  if (Q.heal && M.heal) return false;
  if (Q.melee && (M.rng[1] > 1 || M.heal || M.taunt)) return false;      // 도발 버릇은 이미 도발하는 종류·활·치유 종류에는 붙지 않는다
  return true;
};

DS.VET = [{ name: '신참', at: 0, mul: 1 }, { name: '숙련', at: 25, mul: 1.06 }, { name: '고참', at: 70, mul: 1.12 }, { name: '정예', at: 150, mul: 1.18 }, { name: '용사', at: 280, mul: 1.25 }, { name: '불멸', at: 450, mul: 1.33 }];
DS.vetRank = function (x) { var r = 0; for (var i = 0; i < DS.VET.length; i++) if ((x || 0) >= DS.VET[i].at) r = i; return r; };




DS.PERSONAS = [
  { key: 'plain', name: '무던함', desc: '할 일은 한다. 퇴근 시간도 안다.', say: {
    start: ['출근했습니다', '오늘도 무사히 퇴근하자', '또 시작이군', '칼퇴가 목표다'],
    kill: ['하나 처리', '다음 안건', '밥값 했다', '결재 끝, 다음'],
    low: ['좀 맞았군', '아직은 선다', '이건 산재다', '연차 쓰고 싶다'],
    mourn: ['…먼저 퇴근했군', '이름은 불러 주마', '빈자리는 내가 선다', '수고했다'],
    rank: ['근속 수당은 없나', '하던 대로 한 거다', '직함만 늘었다', '달라질 건 없다'],
    boss: ['큰 건 하나 끝', '회식은 사양한다', '보고는 내일 한다', '일 하나 마쳤다'],
    join: ['시키는 대로 하지', '잘 부탁한다', '야근은 사양이다'],
    last: ['…여기까지군', '할 만큼은… 했다', '…먼저 퇴근한다', '나머진… 맡긴다', '하던 대로… 가라', '…생각보다 춥군', '인수인계는… 됐지'] } },
  { key: 'chatty', name: '수다', desc: '입이 쉬지 않는다. 조용해지면 큰일이 난 것이다.', say: {
    start: ['오늘 몇 마리게? 맞혀 봐', '어제 꿈이 말이야', '끝나고 한잔하지', '맹주, 내 말 듣고 있지?'],
    kill: ['봤어? 방금 봤어?', '이건 꼭 적어 둬', '아 맞다, 아까 그 얘기', '단톡방에 올려야지'],
    low: ['아야, 이건 좀', '약초! 누구 약초!', '말할 힘은 있어', '농담이 안 나온다'],
    mourn: ['…할 말이 없다', '어제도 웃었는데', '네 얘기 계속 할게', '오늘은 조용히 하지'],
    rank: ['들었어? 나 올랐어', '이제 고참 소리 듣나', '한턱은 못 낸다', '나 때는 말이야'],
    boss: ['평생 얘깃거리다', '막타는 내 거지?', '손주한테 들려준다', '봤지? 다들 봤지?'],
    join: ['여기 밥은 어때?', '오는 길에 봤는데 말이야', '소문 듣고 왔지'],
    last: ['…할 말이 많았는데', '이번엔… 농담 아냐', '내 얘기… 해 줘', '조용하네… 이상하다', '술은… 네가 사', '…끝까지 못 했네'] } },
  { key: 'timid', name: '겁 많음', desc: '무서워하면서도 끝까지 따라온다.', say: {
    start: ['많다, 너무 많아', '집에 가고 싶다', '오늘 운세 대흉이던데', '저, 저 뒤에 설게요'],
    kill: ['쓰, 쓰러졌다…', '내가 한 거야?', '제발 일어나지 마', '휴, 하나 줄었다'],
    low: ['피, 피가…', '이제 물러날래', '한 번도 죽기 싫어', '맹주, 나 여기!'],
    mourn: ['안 돼, 일어나', '거짓말이지…', '눈을 못 떼겠다', '같이 가자 했잖아'],
    rank: ['사, 살아남았다', '운이 좋았을 뿐', '도망 안 친 상인가', '아직 손이 떨려'],
    boss: ['끝… 끝난 거지?', '다리가 풀린다', '오늘 꿈에 나오겠다', '살았다, 정말로'],
    join: ['위, 위험한 일은…', '뒷줄이면 좋겠다', '살려서 써 줘'],
    last: ['무서워…', '…이제 안 떨려', '도망 안 쳤지…?', '살고… 싶었는데', '…혼자 두지 마', '끝까지… 따라왔어'] } },
  { key: 'brag', name: '허세', desc: '큰소리를 친 만큼은 싸운다.', say: {
    start: ['나 하나면 된다', '눈 감고도 이긴다', '주인공은 나다', '잘 봐 둬라'],
    kill: ['시시하군', '다음은 누구냐', '벌써 끝이야?', '서명은 나중에 해 주지'],
    low: ['긁힌 거다', '이 정도쯤이야', '일부러 맞아 줬다', '…아프다. 비밀이다'],
    mourn: ['…큰소리가 안 나온다', '네 몫까지 벤다', '웃을 수가 없군', '먼저 가라고는 안 했다'],
    rank: ['당연한 결과다', '이제야 알아보나', '불멸까지 간다', '내 이름 크게 새겨라'],
    boss: ['방금 건 몸풀기다', '내 이름 기억해라', '다음엔 더 큰 놈', '한 수 가르쳤다'],
    join: ['운이 좋군, 맹주', '보는 눈이 있군', '소문의 그 사람이다. 나다'],
    last: ['…계산에 없던 일이다', '내 이름… 크게 불러', '아직… 안 졌다', '웃지 마… 다 봤다', '…좀 아프군, 이건', '노래로… 남겨 줘'] } },
  { key: 'quiet', name: '과묵', desc: '말 대신 고개를 끄덕인다. 단톡방에서도 읽기만 한다.', say: {
    start: ['간다', '…', '맡겨', '(끄덕)'],
    kill: ['하나.', '됐다.', '…다음.'],
    low: ['…깊다.', '아직.', '(아프다)'],
    mourn: ['…잘 가라.', '기억한다.', '…이름, 안 잊는다.'],
    rank: ['…그런가.', '고맙다.', '(뿌듯)'],
    boss: ['끝.', '…해냈다.', '쉰다.'],
    join: ['…왔다.', '쓰면 된다.', '(끄덕)'],
    last: ['…됐다.', '…간다.', '고마웠다.', '…기억해라.', '뒤는… 부탁한다.', '…조용하군.'] } },
  { key: 'kind', name: '다정', desc: '제 몸보다 옆 사람을 먼저 본다. 밥은 먹었는지부터 묻는다.', say: {
    start: ['다치지들 마', '곁에 있을게', '같이 돌아가자', '밥은 먹고 왔지?'],
    kill: ['미안하게 됐다', '뒤는 괜찮아?', '이쪽은 정리됐어', '다음 생엔 싸우지 말자'],
    low: ['난 됐어, 저쪽 먼저', '걱정 끼쳐 미안', '조금만 쉴게', '아직 지킬 수 있어'],
    mourn: ['편히 쉬어', '이름 불러 줄게', '춥지 않게 덮어 줘', '집에는 내가 전할게'],
    rank: ['다들 덕분이야', '같이 오른 거지', '오래 함께하자', '한턱은 내가 낼게'],
    boss: ['다들 무사해?', '다친 사람부터', '밥 먹으러 가자, 다들', '잘 버텼어, 모두'],
    join: ['잘 지내 봅시다', '다들 반가워요', '짐은 내가 들게'],
    last: ['다들… 무사해?', '울지 마… 괜찮아', '…다친 사람 먼저', '같이 못 가서… 미안', '내 몫까지… 살아', '…따뜻하다'] } }
];


DS.LAST_WORDS = {
  lead: ['깃발을… 내리지 마라', '…다들, 살아서 가라', '내 자리는… 누가 잇겠지', '다 못 했다… 뒤를 부탁한다', '비밀번호는… 내 생일이다', '열 가문을… 부탁한다'],
  kidN: ['…{k}{을를}… 부탁해', '{k}에게… 미안하다고', '…{k}, 밥은 먹었니'],
  kid: ['…아이를… 부탁해', '우리 애한테… 전해 줘', '…아이가 기다리는데'],
  spN: ['…{sp}에게… 미안하다고', '{sp}… 먼저 가서 미안해', '…{sp}{을를} 혼자 두네'],
  sp: ['…집에 가야 하는데', '기다리는 사람이… 있어', '…약속을 못 지키네'],
  house: ['…{h} 가문을… 지켜', '{h}의 이름을… 이어 줘', '…{h} 깃발을 들어'],
  elder: ['…오래도 살았다', '이만하면… 됐다', '…단톡방이 부르네'],
  young: ['…무서워', '집에… 가고 싶어', '…엄마']
};



DS.MERC_TITLES = [
  { id: 'gate', name: '문 닫은', when: '32번 「어스름의 문」을 함께 깸' },
  { id: 'pit10', name: '밑바닥 본', when: '바닥 없는 갱도 10층을 함께 깸' },
  { id: 'k400', name: '일당사백', when: '쓰러뜨린 적 400', need: { k: 400 } },
  { id: 'lord', name: '성주잡이', when: '꺼진 세계의 여섯 주인(21~26번 보스) 가운데 하나에게 마지막 일격' },
  { id: 'left', name: '남은 사람', when: '곁에서 동료 다섯이 쓰러지는 것을 보고도 살아 있음' },
  { id: 'alone', name: '끝까지 선', when: '같은 편이 모두 쓰러지거나 물러난 뒤에도 남아 승리' },
  { id: 'weed', name: '잡초', when: '일반 등급으로 공훈 「용사」 이상에 오름', need: { weed: 1 } },
  { id: 'k150', name: '일당백', when: '쓰러뜨린 적 150', need: { k: 150 } },
  { id: 'b100', name: '개근상', when: '함께한 전투 100', need: { b: 100 } },
  { id: 'spree', name: '칼바람', when: '한 전투에서 5명 이상 쓰러뜨림' },
  { id: 'surv', name: '명줄 긴', when: '구사일생이 터진 전투에서 살아 돌아옴', need: { sv: 1 } },
  { id: 'boss1', name: '큰놈잡이', when: '보스에게 마지막 일격', need: { bk: 1 } },
  { id: 'nopay', name: '보수 안 받은', when: '10번 「달못」을 함께 깸 (보수 없이 달을 건진 날)' },
  { id: 'k50', name: '손 매운', when: '쓰러뜨린 적 50', need: { k: 50 } },
  { id: 'b30', name: '한솥밥', when: '함께한 전투 30', need: { b: 30 } }
];


DS.ORIGIN = {
  haemil: { name: '전민동' },
  dawn:   { name: '갑천 둔치' },
  windy:  { name: '엑스포공원' },
  stone:  { name: '계족산' },
  dodam:  { name: '원동 철공소' },
  coast:  { name: '대청호' },
  isle:   { name: '가래울 섬' },
  gaon:   { name: '전민동 성당' },
  desert: { name: '미호동 모래톱' },
  mire:   { name: '저쪽 전민동' },
  spire:  { name: '대전역 시계탑' },
  ash:    { name: '꺼진 세계들' },
  temple: { name: '계족산 사당' },
  tomb:   { name: '모래톱 왕릉' },
  forge:  { name: '거인네 시장' }
};
DS.MERC_FROM = {
  m_sword: ['haemil', 'dodam', 'windy'], m_lancer: ['windy', 'dawn', 'dodam'], m_griffin: ['windy', 'stone'], m_merman: ['coast', 'isle'], m_pike: ['dodam', 'stone', 'spire'],
  m_archer: ['dawn', 'windy', 'desert'], m_sister: ['temple', 'haemil', 'gaon'], m_templar: ['temple', 'mire', 'spire'], m_spirit: ['stone', 'forge'], m_skeleton: ['tomb', 'mire'],
  m2_ogre: ['forge', 'stone', 'ash'], m2_wyvern: ['ash', 'spire'], m2_ballista: ['gaon', 'dodam'], m2_abbess: ['temple', 'gaon', 'mire']
};
DS.SAY_P = { start: 0.3, kill: 0.22, low: 1, mourn: 0.7, rank: 1, boss: 1, join: 1 };      // 상황마다 입을 여는 확률 (화면이 조용하도록)

DS.MERC_SK = {
  m_sword: ['ms_cleave', 'ms_guard', 'ms_cheer'], m_lancer: ['ms_rush', 'ms_cleave', 'ms_cheer'], m_griffin: ['ms_dive', 'ms_cleave'], m_merman: ['ms_tide', 'ms_guard'],
  m_pike: ['ms_brace', 'ms_guard', 'ms_pin'], m_archer: ['ms_snipe', 'ms_volley', 'ms_pin'], m_sister: ['ms_mend', 'ms_smite', 'ms_cheer'], m_templar: ['ms_smite', 'ms_guard', 'ms_mend'],
  m_spirit: ['ms_quake', 'ms_guard'], m_skeleton: ['ms_leech', 'ms_cleave'],
  m2_ogre: ['ms_quake', 'ms_cleave'], m2_wyvern: ['ms_dive', 'ms_cleave'], m2_ballista: ['ms_snipe', 'ms_volley'], m2_abbess: ['ms_mend', 'ms_smite', 'ms_cheer']
};




DS.ULT = { at: 280, charge: 60, hitGain: 0.4, hurtGain: 15, stars: [1000, 1500, 2000], starP: 0.08, starR: 0.12, gradeP: [0, 0, 0, 0, 0.08, 0.15] };
DS.ULTS = {


  u_bastion: { cls: 'inf', name: '불락 성벽', tick: 40, tg: 'self', area: 'r2', side: 'ally', fx: 'guard', ic: 'bulwark', eff: [{ t: 'buff', s: 'def', p: 50, dur: 14 }, { t: 'buff', s: 'shd', m: 1.5, stat: 'atk', dur: 14 }, { t: 'taunt', to: 'foe', r: 3, dur: 8 }], fl: '이 뒤로는 한 걸음도 못 간다.', desc: '둘레 2칸 아군의 방어 +50%, 보호막(공격의 150%, 14초). 둘레 3칸 적은 나를 노린다.' },
  u_ram:     { cls: 'inf', name: '성문 부수기', tick: 40, rng: [1, 1], tg: 'enemy', fx: 'shield', ic: 'shieldbash', eff: [{ t: 'dmg', m: 3.2 }, { t: 'gauge', v: -60 }, { t: 'knock', n: 2 }], fl: '문짝째 부수는 한 번의 내려침.', desc: '붙은 적 하나에 320%, 게이지를 크게 깎고 2칸 밀어낸다.' },
  u_riposte: { cls: 'inf', name: '반격의 회오리', tick: 40, tg: 'self', area: 'adj', side: 'enemy', fx: 'wind', ic: 'gust', eff: [{ t: 'dmg', m: 1.9 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'ctr', p: 100, dur: 10, to: 'self' }], fl: '둘러싸였을 때 쓰라고 배운 칼.', desc: '둘레 모든 적에게 190%, 밀어낸다. 10초 동안 붙어 때린 적을 100%로 되친다.' },

  u_goldrush:{ cls: 'cav', name: '황금 돌격', tick: 40, tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'charge', eff: [{ t: 'dmg', m: 2.6 }, { t: 'gauge', v: -40 }], fl: '금빛 말굽이 여섯 칸을 꿰뚫는다.', desc: '직선 6칸을 꿰뚫고 달려 나간다. 길 위의 적에게 260%, 게이지를 깎는다.' },
  u_stampede:{ cls: 'cav', name: '말발굽 폭풍', tick: 40, tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'hoof', eff: [{ t: 'dmg', m: 1.8 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'buff', s: 'quick', p: 30, dur: 10, to: 'self' }], fl: '말을 세우고 한 바퀴 돈다.', desc: '둘레 2칸 적에게 180%와 둔화. 10초 동안 내 행동 소모 −30%.' },
  u_debt:    { cls: 'cav', name: '빚은 갚는다', tick: 40, rng: [1, 4], tg: 'enemy', leap: true, fx: 'thrust', ic: 'hunt', eff: [{ t: 'dmg', m: 2.7, drain: 0.5, vs: 'low', vx: 1.5 }], fl: '기병은 빚을 갚는다. 셈은 정확하다.', desc: '4칸 안의 적에게 달려들어 270%, 체력이 절반 아래면 1.5배. 준 피해의 절반만큼 회복.' },

  u_stoop:   { cls: 'fly', name: '하늘 낙하', tick: 40, rng: [2, 6], tg: 'enemy', leap: true, back: 3, fx: 'dive', ic: 'dive', eff: [{ t: 'dmg', m: 3.0, vs: 'mark', vx: 1.5 }], fl: '구름 위에서 한 점을 고른다.', desc: '2~6칸 밖의 적에게 내리꽂아 300%(표식이 있으면 1.5배), 세 칸 날아오른다.' },
  u_gale:    { cls: 'fly', name: '돌개바람', tick: 40, rng: [1, 4], tg: 'tile', area: 'r1', fx: 'wind', ic: 'gust', eff: [{ t: 'dmg', m: 1.8 }, { t: 'knock', n: 1 }, { t: 'status', s: 'mark', dur: 10, p: 20 }], fl: '날개를 한 번 접었다 편다.', desc: '십자 범위에 180%, 밀어내고 표식을 남긴다.' },
  u_canopy:  { cls: 'fly', name: '날개 그늘', tick: 40, tg: 'self', area: 'r2', side: 'ally', fx: 'buffGold', ic: 'haste', eff: [{ t: 'buff', s: 'quick', p: 40, dur: 15 }, { t: 'gauge', v: 40 }, { t: 'buff', s: 'shd', m: 1.0, stat: 'atk', dur: 12 }], fl: '그늘 아래 선 이는 발이 가볍다.', desc: '둘레 2칸 아군의 행동 소모 −40% (15초), 게이지 +40, 보호막(공격의 100%).' },

  u_landing: { cls: 'mar', name: '해일 상륙', tick: 40, tg: 'dir', len: 5, dash: true, fx: 'water', ic: 'wave', eff: [{ t: 'dmg', m: 2.2, type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 12 }, { t: 'gauge', v: -30 }], fl: '파도와 함께 뭍에 오른다.', desc: '파도를 타고 직선 5칸을 달려 나간다. 물보라 220%, 젖게 하고 게이지를 깎는다.' },
  u_warcry:  { cls: 'mar', name: '기합!', tick: 40, tg: 'self', area: 'all', side: 'ally', fx: 'buffRed', ic: 'horn', eff: [{ t: 'buff', s: 'atk', p: 25, dur: 15 }, { t: 'gauge', v: 40 }, { t: 'cleanse' }], fl: '악! 한 사람의 기합이 부대를 돈다.', desc: '모든 아군의 공격 +25% (15초), 게이지 +40, 상태 이상을 털어 낸다.' },
  u_moor:    { cls: 'mar', name: '닻 끌기', tick: 40, rng: [1, 4], tg: 'tile', area: 'r1', fx: 'hook', ic: 'hook', eff: [{ t: 'dmg', m: 2.0 }, { t: 'pull', n: 1 }, { t: 'status', s: 'slow', dur: 10 }], fl: '쇠닻을 던져 땅을 묶는다.', desc: '십자 범위에 200%, 한 칸 끌어오고 묶는다(둔화).' },

  u_crossbar:{ cls: 'pike', name: '빗장 꿰기', tick: 40, tg: 'dir', len: 4, fx: 'thrust', ic: 'skewer', eff: [{ t: 'dmg', m: 2.5, vs: 'slow', vx: 1.3 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -30 }], fl: '문을 걸듯 한 줄을 꿴다.', desc: '직선 4칸을 꿰뚫어 250%(둔화된 적에게 1.3배), 둔화와 게이지 깎기.' },
  u_feast:   { cls: 'pike', name: '연회의 끝', tick: 40, tg: 'self', area: 'r2', side: 'enemy', fx: 'thrust', ic: 'pin', eff: [{ t: 'dmg', m: 1.6 }, { t: 'buff', s: 'atk', p: -30, dur: 12 }, { t: 'status', s: 'slow', dur: 8 }], fl: '잔치는 끝났다. 문은 이미 닫혔다.', desc: '둘레 2칸 적에게 160%, 공격 −30% (12초)와 둔화.' },
  u_gatekeep:{ cls: 'pike', name: '문지기', tick: 40, tg: 'self', area: 'r2', side: 'ally', fx: 'brace', ic: 'brace', eff: [{ t: 'buff', s: 'def', p: 40, dur: 15 }, { t: 'buff', s: 'atk', p: 20, dur: 15 }, { t: 'buff', s: 'ctr', p: 60, dur: 15 }], fl: '빗장 앞에 선 사람은 물러서지 않는다.', desc: '둘레 2칸 아군의 방어 +40%, 공격 +20%, 붙어 때린 적을 60%로 되찌른다 (15초).' },

  u_oneshot: { cls: 'arc', name: '한 대면 된다', tick: 40, rng: [2, 7], tg: 'enemy', fx: 'mark', ic: 'mark', eff: [{ t: 'dmg', m: 3.4, vs: 'mark', vx: 1.4 }], fl: '숨을 멈추고, 한 대.', desc: '최대 7칸. 적 하나에 340%, 표식이 있으면 1.4배.' },
  u_deluge:  { cls: 'arc', name: '화살 폭우', tick: 40, rng: [2, 5], tg: 'tile', area: 'r2', fx: 'arrowRain', ic: 'volley', eff: [{ t: 'dmg', m: 1.5 }, { t: 'status', s: 'mark', dur: 10, p: 20 }], fl: '하늘이 잠깐 어두워진다.', desc: '2칸 반경에 화살 150%, 맞은 적 모두에게 표식.' },
  u_three:   { cls: 'arc', name: '세 갈래 화살', tick: 40, tg: 'multi', n: 3, area: 'single', fx: 'arrow', ic: 'retreat', eff: [{ t: 'dmg', m: 1.8 }, { t: 'status', s: 'mark', dur: 8, p: 20 }, { t: 'status', s: 'slow', dur: 6 }], fl: '시위 하나에 화살 셋.', desc: '적 셋에게 180%, 표식과 둔화.' },

  u_flurry:  { cls: 'cle', name: '백렬권', tick: 40, rng: [1, 1], tg: 'enemy', fx: 'fist', fist: true, eff: [{ t: 'dmg', m: 0.55 }, { t: 'dmg', m: 0.55 }, { t: 'dmg', m: 0.55 }, { t: 'dmg', m: 0.55 }, { t: 'dmg', m: 0.55 }, { t: 'dmg', m: 0.6, drain: 0.3 }, { t: 'gauge', v: -40 }], fl: '셀 수 없으면 막을 수도 없다.', desc: '붙은 적 하나에 여섯 번 몰아쳐 모두 335%, 게이지를 깎는다. 마지막 한 방의 피해 일부만큼 회복.' },
  u_stance:  { cls: 'cle', name: '부동심', tick: 40, tg: 'self', side: 'ally', fx: 'chi', fist: true, eff: [{ t: 'buff', s: 'def', p: 50, dur: 15 }, { t: 'buff', s: 'ctr', p: 90, dur: 15 }, { t: 'aura', r: 2, m: 1.6 }], fl: '산은 비켜서지 않는다.', desc: '15초 동안 자기 방어 +50%, 붙어서 때린 적을 90%로 되친다. 둘레 2칸 아군을 회복.' },
  u_palm:    { cls: 'cle', name: '파산장', tick: 40, tg: 'dir', len: 4, fx: 'palm', fist: true, eff: [{ t: 'dmg', m: 2.3, type: 'magic', stat: 'mix' }, { t: 'knock', n: 1 }, { t: 'aura', r: 2, m: 0.8 }], fl: '손바닥 하나로 산길을 연다.', desc: '직선 4칸에 기공 230%, 1칸 밀어낸다. 둘레 2칸 아군을 조금 회복.' },

  u_lampdance:{ cls: 'mon', name: '등잔불 춤', tick: 40, tg: 'dir', len: 4, fx: 'fire', ic: 'lamp', eff: [{ t: 'dmg', m: 2.3, type: 'holy' }, { t: 'status', s: 'burn', dur: 8, p: 2 }, { t: 'ward', r: 4, m: 1.5 }], fl: '불씨를 들고 추는 집안의 춤.', desc: '직선 4칸에 신성 230%와 화상 (잔상, 짙은 그늘에게 1.5배). 가장 다친 아군에게 보호막.' },
  u_lantern: { cls: 'mon', name: '감빛 등잔', tick: 40, tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'haste', eff: [{ t: 'buff', s: 'quick', p: 35, dur: 18 }, { t: 'buff', s: 'shd', m: 0.9, dur: 15 }], fl: '등잔 하나로 밤길을 다 건넜다.', desc: '모든 아군의 행동 소모 −35% (18초), 보호막(마공의 90%).' },
  u_sunrise: { cls: 'mon', name: '해 뜨는 쪽', tick: 40, tg: 'self', area: 'r2', side: 'enemy', fx: 'holy', ic: 'sun', eff: [{ t: 'dmg', m: 1.9, type: 'holy' }, { t: 'cleanse', to: 'ally', r: 2 }, { t: 'buff', s: 'shd', m: 0.8, dur: 12, to: 'ally', r: 2 }], fl: '어둠은 늘 해 뜨는 쪽에서 물러난다.', desc: '둘레 2칸 적에게 신성 190%. 둘레 2칸 아군의 상태 이상을 풀고 보호막.' },

  u_skyfire: { cls: 'mag', name: '밤하늘 낙하', tick: 40, rng: [2, 5], tg: 'tile', area: 'r2', fx: 'meteor', ic: 'meteor', eff: [{ t: 'dmg', m: 2.0, type: 'magic' }, { t: 'status', s: 'burn', dur: 10, p: 3 }], fl: '책 끝에 적어 둔 별 하나.', desc: '2칸 반경에 운석 200%, 긴 화상.' },
  u_spellbook:{ cls: 'mag', name: '적어 둔 주문', tick: 40, rng: [1, 5], tg: 'enemy', fx: 'thunder', ic: 'bolt', eff: [{ t: 'dmg', m: 2.8, type: 'magic', stat: 'mix', vs: 'wet|slow', vx: 1.4 }, { t: 'chain', n: 3, r: 2, m: 0.6, type: 'magic', stat: 'mix', vs: 'wet|slow', vx: 1.4 }], fl: '밤새 외운 주문을 한 번에.', desc: '적 하나에 뇌격 280%, 곁의 셋에게 옮겨 간다(60%). 얼거나 젖은 적에게 1.4배.' },
  u_icejail: { cls: 'mag', name: '서리 감옥', tick: 40, rng: [1, 4], tg: 'tile', area: 'r2', fx: 'frost', ic: 'frost', eff: [{ t: 'dmg', m: 1.3, type: 'magic', vs: 'burn', vx: 1.4 }, { t: 'status', s: 'slow', dur: 12 }, { t: 'gauge', v: -40 }], fl: '숨까지 얼리는 겨울 한 장.', desc: '2칸 반경에 140%(화상 입은 적에게 1.4배), 긴 둔화, 게이지를 깎는다.' },

  u_newmoon: { cls: 'sha', name: '그믐 군단', tick: 40, tg: 'self', fx: 'dark', ic: 'skull', ai: 'summon', cap: 3, eff: [{ t: 'summon', type: 'm_skeleton', n: 3, dur: 30, k: 0.9, ka: 1.25, kh: 1.3, kd: 1.5 }], fl: '그믐밤에는 집안 어른들이 일어난다.', desc: '30초 동안 싸울 해골 병사 셋을 부른다.' },
  u_violet:  { cls: 'sha', name: '자줏빛 장막', tick: 40, rng: [1, 4], tg: 'tile', area: 'r2', fx: 'poison', ic: 'plague', eff: [{ t: 'dmg', m: 1.2, type: 'magic' }, { t: 'status', s: 'poison', dur: 12, p: 5 }, { t: 'buff', s: 'def', p: -20, dur: 12 }], fl: '장막 안에서는 숨이 무겁다.', desc: '2칸 반경에 피해와 강한 중독, 방어 −20% (12초).' },
  u_supper:  { cls: 'sha', name: '망자의 저녁', tick: 40, tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'drain', eff: [{ t: 'dmg', m: 1.6, type: 'magic', share: 0.6 }], fl: '식탁에 빈자리는 없다.', desc: '둘레 2칸 적에게 흑마법 160%. 준 피해의 60%로 가장 다친 아군들을 고친다.' },

  u_steady:  { pk: 'plain', name: '늘 하던 대로', tick: 40, tg: 'self', side: 'ally', fx: 'buffRed', eff: [{ t: 'buff', s: 'atk', p: 40, dur: 15 }, { t: 'buff', s: 'def', p: 30, dur: 15 }, { t: 'gauge', v: 50 }, { t: 'cleanse' }], fl: '특별한 건 없다. 그게 비결이다.', desc: '자기 공격 +40%, 방어 +30% (15초), 게이지 +50. 상태 이상을 털어 낸다.' },
  u_rally:   { pk: 'chatty', name: '끝나고 한잔', tick: 40, tg: 'self', area: 'r2', side: 'ally', fx: 'buffRed', eff: [{ t: 'buff', s: 'atk', p: 30, dur: 15 }, { t: 'buff', s: 'quick', p: 15, dur: 15 }, { t: 'gauge', v: 30 }], fl: '술값은 이긴 쪽이 낸다.', desc: '둘레 2칸 아군의 공격 +30%, 행동 소모 −15% (15초), 게이지 +30.' },
  u_live:    { pk: 'timid', name: '살고 싶다', tick: 40, tg: 'self', side: 'ally', fx: 'heal', eff: [{ t: 'heal', m: 2.6 }, { t: 'buff', s: 'def', p: 60, dur: 10 }], fl: '무서워서 끝까지 살아남았다.', desc: '자기 체력을 크게 회복, 방어 +60% (10초).' },
  u_show:    { pk: 'brag', name: '잘 봐 둬라', tick: 40, tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', eff: [{ t: 'dmg', m: 2.4 }, { t: 'taunt', to: 'foe', r: 2, dur: 6 }], fl: '큰소리친 만큼은 보여 준다.', desc: '둘레 모든 적에게 240%. 둘레 2칸 적은 6초 동안 나를 노린다.' },
  u_silent:  { pk: 'quiet', name: '말없이 한 번', tick: 40, rng: [1, 2], tg: 'enemy', fx: 'slash', eff: [{ t: 'dmg', m: 3.2 }, { t: 'status', s: 'mark', dur: 10, p: 25 }], fl: '…', desc: '적 하나에 320%. 표식을 남긴다 (받는 피해 +25%, 10초).' },
  u_cover:   { pk: 'kind', name: '곁을 지킨다', tick: 40, tg: 'self', area: 'r2', side: 'ally', fx: 'heal', eff: [{ t: 'heal', m: 1.4 }, { t: 'buff', s: 'def', p: 30, dur: 12 }, { t: 'cleanse' }], fl: '옆 사람이 먼저다.', desc: '둘레 2칸 아군을 회복, 방어 +30% (12초). 상태 이상을 풀어 준다.' }
};
(function () { for (var k in DS.ULTS) { var U = DS.ULTS[k]; U.mp = 0; U.ult = true; DS.SKILLS[k] = U; } })();

DS.SK_ALIAS = { u_prayer: 'u_flurry', u_mercy: 'u_stance', u_grove: 'u_palm',

  u_wall: 'u_bastion', u_breach: 'u_ram', u_cyclone: 'u_riposte', u_lance: 'u_goldrush', u_trample: 'u_stampede', u_skyfall: 'u_stoop', u_wings: 'u_canopy',
  u_gihap: 'u_warcry', u_anchor: 'u_moor', u_bolt: 'u_crossbar', u_keeper: 'u_gatekeep', u_onearrow: 'u_oneshot', u_downpour: 'u_deluge',
  u_ember: 'u_lantern', u_dawn: 'u_sunrise', u_starfall: 'u_skyfire', u_notes: 'u_spellbook', u_frost: 'u_icejail', u_legion: 'u_newmoon', u_veil: 'u_violet' };


DS.SK_OLD = {
  inf: { bash: 'inf_bash', attackUp: 'inf_wall', protect: 'inf_cover' },
  cav: { thunder: 'cav_charge', protect: 'cav_trample', attackUp: 'cav_hunt' },
  fly: { dive: 'fly_dive', whirl: 'fly_gale' },
  mar: { harpoon: 'mar_hook', tidal: 'mar_surge' },
  pike: { slow: 'pike_pin', pierce: 'pike_skewer', protect: 'pike_brace' },
  arc: { aimed: 'arc_mark', arrowRain: 'arc_retreat' },
  cle: { heal: 'cle_combo', cure: 'cle_kick', healAll: 'cle_palm' },
  mon: { holy: 'mon_smite', protect: 'mon_ward', quick: 'mon_haste', bless: 'mon_sanct' },
  mag: { fire: 'mag_ember', ice: 'mag_frost', blizzard: 'mag_bolt', meteor: 'mag_meteor' },
  sha: { drain: 'sha_drain', summon: 'sha_raise', curse: 'sha_hex', deathCloud: 'sha_plague' },
  bm: { bash: 'inf_bash', thunder: 'cav_charge', attackUp: 'inf_wall', protect: 'inf_cover', whirl: 'fly_gale', bm_charge: 'bm_drive', bm_storm: 'bm_tempest' },
  tm: { aimed: 'arc_mark', slow: 'pike_pin', tidal: 'mar_surge', arrowRain: 'arc_retreat', tm_gale: 'tm_hunt', tm_rain: 'tm_squall' },
  mm: { heal: 'mon_ward', quick: 'mon_haste', fire: 'mag_ember', blizzard: 'mag_bolt', healAll: 'cle_palm', summon: 'sha_raise', meteor: 'mag_meteor', mm_grace: 'mm_star', mm_dawn: 'mm_sun' }
};
(function () {      // 병과를 모를 때: 그 옛 기술을 가장 먼저(병과 표 차례로) 지녔던 병과의 새 기술
  var A = DS.SK_OLD._ = {}; for (var c in DS.SK_OLD) { if (c === '_') continue; var M = DS.SK_OLD[c]; for (var k in M) if (!Object.prototype.hasOwnProperty.call(A, k)) A[k] = M[k]; }

  ['inf', 'cav', 'fly'].forEach(function (c) { DS.SK_OLD[c].bm_charge = 'bm_drive'; DS.SK_OLD[c].bm_storm = 'bm_tempest'; });
  ['mar', 'pike', 'arc'].forEach(function (c) { DS.SK_OLD[c].tm_gale = 'tm_hunt'; DS.SK_OLD[c].tm_rain = 'tm_squall'; });
  ['cle', 'mon', 'mag', 'sha'].forEach(function (c) { DS.SK_OLD[c].mm_grace = 'mm_star'; DS.SK_OLD[c].mm_dawn = 'mm_sun'; });
})();
DS.skOld = function (id, cls) {      // 옛 기술 id → 새 id (필살기는 DS.skAlias). 모르는 것 · 새것은 그대로
  if (typeof id !== 'string') return id;
  var own = Object.prototype.hasOwnProperty, M = cls && own.call(DS.SK_OLD, cls) ? DS.SK_OLD[cls] : null;
  if (M && own.call(M, id)) return M[id];
  if (own.call(DS.SK_OLD._, id)) return DS.SK_OLD._[id];
  return DS.skAlias(id);
};
DS.skAlias = function (id) { return typeof id === 'string' && Object.prototype.hasOwnProperty.call(DS.SK_ALIAS, id) ? DS.SK_ALIAS[id] : id; };

DS.GRADES = [null,
  { name: '일반', mul: 0.85, p: 30, col: '#a9a59b' },      // 2.21.0 (사용자 결정): 모집에서 희귀는 나오지 않는다 · 일반 30 · 고급 30 · 영웅 20 · 전설 20 (전설 가운데 1/4 은 위인 = 모두의 5%, wi.js DS.WI_P.rate). 예전 r35: 10 · 30 · 30 · 20 · 10
  { name: '고급', mul: 1.0, p: 30, col: '#7fcf6a' },
  { name: '희귀', mul: 1.15, p: 0, col: '#5fc4d6' },      // 모집에는 없다 (태어나는 아이 · 아홉 집 · 1세 맹주의 등급으로는 그대로 있다)
  { name: '영웅', mul: 1.32, p: 20, col: '#b181e6' },
  { name: '전설', mul: 1.52, p: 20, col: '#f0b64a' }];      // r44: 1.5 → 1.52 (전설 가솔은 종류가 달라도 희귀 평균 밑으로 내려가지 않는다 · 전설/일반 1.79배). 가주·맹주의 등급 배율은 banner.js DS.BN.gmul



DS.gradeNum = function (g) { g = Math.round(+g || 0); return g >= 1 && g <= 5 ? g : 0; };
DS.gradeCol = function (g) { var G0 = DS.GRADES[DS.gradeNum(g)]; return G0 ? G0.col : '#8a867d'; };
DS.gfrCls = function (g, o) { o = o || {}; return 'gfr g' + DS.gradeNum(g) + (o.lord ? ' lord' : '') + (o.dead ? ' dead' : '') + (o.cls ? ' ' + o.cls : ''); };

DS.gfr = function (g, inner, o) { o = o || {}; return '<span class="' + DS.gfrCls(g, o) + '"' + (o.who ? ' data-gp="' + String(o.who).replace(/[^\w:-]/g, '') + '"' : '') + '>' + (inner || '') + '</span>'; };

DS.gradeOfCh = function (save, ch) {
  if (!save || !ch) return 0;
  if (ch.id === +save.hero) return ch.vac ? 0 : DS.gradeNum((ch.ps && ch.ps.g) || DS.CAST_G || 3);
  var b = DS.bearer ? DS.bearer(save, ch) : null; return b ? DS.gradeNum(b.g || 3) : 0;
};
DS.gradeVars = function () {      // CSS 변수 --g1…--g5 (밝은 색) · --g1d…--g5d (어두운 짝) 를 DS.GRADES 에서
  if (typeof document === 'undefined' || !document.documentElement) return;
  var st = document.documentElement.style, dk = function (h) { var n = parseInt(h.slice(1), 16); return '#' + [n >> 16 & 255, n >> 8 & 255, n & 255].map(function (v) { return ('0' + Math.round(v * 0.42).toString(16)).slice(-2); }).join(''); };
  for (var g = 1; g <= 5; g++) { st.setProperty('--g' + g, DS.GRADES[g].col); st.setProperty('--g' + g + 'd', dk(DS.GRADES[g].col)); }
  st.setProperty('--g0', '#8a867d');
};
DS.gradeVars();


DS.ORDER = { inf: 'cmd_inf', cav: 'cmd_cav', fly: 'cmd_fly', mar: 'cmd_mar', pike: 'cmd_pike', arc: 'charisma', cle: 'cmd_cle', mon: 'cmd_mon', mag: 'cmd_mag', sha: 'cmd_sha', bm: 'cmd_bm', tm: 'charisma', mm: 'cmd_mm' };

DS.FLAG = { inf: '#5b8fd6', cav: '#e8bb45', fly: '#62b0ee', mar: '#2f86a6', pike: '#4c9a8a', arc: '#5fae5a', cle: '#f4efe2', mon: '#f09a4a', mag: '#8d6be0', sha: '#9a6ad0', bm: '#e0525e', tm: '#3fa88a', mm: '#f6cf57' };
DS.MERC_SLOTS = 2;      // (2.2.0: 가솔이 없어졌다 — 옛 저장을 옮길 때만 읽는다)
DS.MERC_MAX = 50;       // 2.2.0: 막사 정원 (넉넉히 — 모집값이 오르는 것이 진짜 한계다)
DS.PITY = 20;           // r35: 이 횟수 안에 전설이 한 번은 나온다 (예전: 40회 안에 영웅 이상)
DS.PITY_G = 5;
DS.PULL5_G = 4;         // (읽는 곳 없음 · 옛 5회 모집) 희귀가 모집에서 빠져 영웅 이상
DS.mercCost = function (tier) { return [300, 300, 450, 650, 900, 1200, 1600, 2000, 2500, 3000, 3600][Math.max(1, Math.min(10, tier))]; };      // 기본값 (열기가 0일 때)

DS.RECRUIT = { step: 0.5, ease: 0.5, max: 40, k: 8, emp: 4, cap: 10000 };      // 2.17.0: cap = 영웅 한 명 모집 값의 끝 (골드, 사용자 결정: 아무리 올라도 1만 골드를 넘지 않는다)      // 2.2.0: k = 영웅 모집 값 배율 (기본값 × 8) · 2.2.9: emp = 빈 가문 배율 (값 × emp ÷ 열 수 있는 닫힌 가문 수 — meta.js DS.recruitEmp)
DS.TICKET_EVERY = 10;  // 2.2.0: 영웅 모집권은 열 번째 시나리오마다 한 장 (r35: 다섯 번째마다)



DS.ENEMIES = {
  slime:     { name: '그늘 방울', kind: 'beast', mt: 'foot', sprite: 'slime',
               base: { hp: 26, atk: 9, def: 2, mag: 0, res: 2 }, grow: { hp: 3.2, atk: 1.0, def: 0.5, mag: 0, res: 0.4 }, spd: 8, mv: 1.2, rng: [1, 1], atk: 'melee', info: '노란 불씨 하나를 삼킨 까만 물방울. 만만한 첫 사냥감.' },
  goblin:    { name: '그늘 병사', kind: 'inf', mt: 'foot', sprite: 'goblin',
               base: { hp: 30, atk: 11, def: 3, mag: 0, res: 2 }, grow: { hp: 3.4, atk: 1.1, def: 0.6, mag: 0, res: 0.4 }, spd: 10, mv: 1, rng: [1, 1], atk: 'melee', info: '빛을 삼킨 그림자 병사. 떼로 몰려온다.' },
  gobArcher: { name: '그늘 활잡이', kind: 'arc', mt: 'foot', sprite: 'gobArcher',
               base: { hp: 24, atk: 10, def: 2, mag: 0, res: 2 }, grow: { hp: 2.8, atk: 1.05, def: 0.45, mag: 0, res: 0.4 }, spd: 10, mv: 1, rng: [2, 3], atk: 'arrow', info: '멀리서 쏜다. 붙으면 약하다.' },
  wolf:      { name: '그늘 늑대', kind: 'beast', mt: 'foot', sprite: 'wolf',
               base: { hp: 26, atk: 11, def: 2, mag: 0, res: 2 }, grow: { hp: 3.0, atk: 1.1, def: 0.45, mag: 0, res: 0.4 }, spd: 13, mv: 0.8, rng: [1, 1], atk: 'melee', info: '빠르게 달려든다. 몸은 약하다.' },
  orc:       { name: '밀대 기사', kind: 'inf', mt: 'foot', sprite: 'orc', skills: ['e_smash'],
               base: { hp: 48, atk: 13, def: 6, mag: 0, res: 2 }, grow: { hp: 4.8, atk: 1.2, def: 0.9, mag: 0, res: 0.4 }, spd: 8, mv: 1.2, rng: [1, 1], atk: 'melee', info: '제 키만 한 밀대로 크게 내려찍는다. 느리지만 단단하다. 마법에 약하다.' },
  skeleton:  { name: '끊긴 병사', kind: 'inf', mt: 'foot', sprite: 'skeleton', tags: ['undead'],
               base: { hp: 34, atk: 12, def: 5, mag: 0, res: 2 }, grow: { hp: 3.6, atk: 1.15, def: 0.85, mag: 0, res: 0.35 }, spd: 10, mv: 1, rng: [1, 1], atk: 'melee', info: '멈춘 세계의 잔상. 같은 칼질을 되풀이한다. 신성 공격에 약하다.' },
  skelArcher:{ name: '끊긴 활잡이', kind: 'arc', mt: 'foot', sprite: 'skelArcher', tags: ['undead'],
               base: { hp: 26, atk: 12, def: 3, mag: 0, res: 2 }, grow: { hp: 3.0, atk: 1.15, def: 0.55, mag: 0, res: 0.35 }, spd: 10, mv: 1, rng: [2, 4], atk: 'arrow', info: '멈춘 세계의 잔상. 화살이 한 박자 늦게 나간다. 신성 공격에 약하다.' },
  darkMage:  { name: '그늘 술사', kind: 'mage', mt: 'foot', sprite: 'darkMage', skills: ['e_fire'],
               base: { hp: 26, atk: 4, def: 2, mag: 14, res: 7 }, grow: { hp: 2.9, atk: 0.3, def: 0.4, mag: 1.3, res: 0.9 }, spd: 10, mv: 1, rng: [1, 3], atk: 'bolt', dtype: 'magic', info: '훔친 불을 되던진다. 범위 화염이다. 뭉치지 말 것.' },
  harpy:     { name: '별 연', kind: 'fly', mt: 'fly', sprite: 'harpy', tags: ['fly'],
               base: { hp: 28, atk: 11, def: 3, mag: 0, res: 4 }, grow: { hp: 3.1, atk: 1.1, def: 0.55, mag: 0, res: 0.55 }, spd: 13, mv: 0.7, rng: [1, 1], atk: 'melee', info: '별지기가 띄운 연. 날아서 덮친다. 화살에 약하다.' },
  lizard:    { name: '흙인형 창병', kind: 'pike', mt: 'swim', sprite: 'lizard', passive: 'marine',
               base: { hp: 40, atk: 12, def: 5, mag: 0, res: 4 }, grow: { hp: 4.2, atk: 1.15, def: 0.85, mag: 0, res: 0.55 }, spd: 11, mv: 1, rng: [1, 1], atk: 'thrust', info: '옛 왕릉에서 떨어진 흙인형. 물속에서 강해진다.' },
  golem:     { name: '왕릉 돌사람', kind: 'giant', mt: 'foot', sprite: 'golem', skills: ['e_smash'],
               base: { hp: 72, atk: 14, def: 11, mag: 0, res: 2 }, grow: { hp: 6.6, atk: 1.25, def: 1.5, mag: 0, res: 0.3 }, spd: 7, mv: 1.4, rng: [1, 1], atk: 'melee', info: '두 손을 모으고 있다가 내려친다. 돌 몸이니 마법으로 부숴라.' },
  imp:       { name: '그늘 박쥐', kind: 'fly', mt: 'fly', sprite: 'imp', tags: ['fly', 'demon'],
               base: { hp: 22, atk: 3, def: 2, mag: 12, res: 6 }, grow: { hp: 2.6, atk: 0.2, def: 0.4, mag: 1.2, res: 0.75 }, spd: 13, mv: 0.8, rng: [1, 2], atk: 'bolt', dtype: 'magic', info: '날아다니며 보랏빛 불을 뱉는 짙은 그늘. 신성 공격에 약하다.' },
  ghost:     { name: '끊긴 손님', kind: 'spirit', mt: 'fly', sprite: 'ghost', tags: ['undead', 'ethereal'], skills: ['e_drain'],
               base: { hp: 28, atk: 3, def: 2, mag: 12, res: 8 }, grow: { hp: 3.2, atk: 0.2, def: 0.4, mag: 1.15, res: 0.9 }, spd: 11, mv: 0.9, rng: [1, 1], atk: 'bolt', dtype: 'magic', info: '우산을 쓴 잔상. 몸이 반쯤 비어 물리 공격은 절반만 통한다.' },
  darkKnight:{ name: '하얀 말기사', kind: 'cav', mt: 'horse', sprite: 'darkKnight',
               base: { hp: 50, atk: 15, def: 8, mag: 0, res: 4 }, grow: { hp: 4.8, atk: 1.35, def: 1.05, mag: 0, res: 0.55 }, spd: 11, mv: 0.75, rng: [1, 2], atk: 'thrust', info: '성심기사단의 기병. 창병으로 막아라.' },
  darkPriest:{ name: '꿀물 사제', kind: 'holy', mt: 'foot', sprite: 'darkPriest', skills: ['e_heal'],
               base: { hp: 28, atk: 3, def: 3, mag: 12, res: 8 }, grow: { hp: 3.0, atk: 0.2, def: 0.45, mag: 1.15, res: 1.0 }, spd: 11, mv: 1, rng: [1, 2], atk: 'bolt', dtype: 'magic', info: '꿀물로 적을 치료한다. 먼저 쓰러뜨려라.' },
  demon:     { name: '그늘 투사', kind: 'inf', mt: 'foot', sprite: 'demon', tags: ['demon'], skills: ['e_smash'],
               base: { hp: 54, atk: 16, def: 7, mag: 8, res: 8 }, grow: { hp: 5.1, atk: 1.4, def: 1.0, mag: 0.7, res: 0.9 }, spd: 11, mv: 1, rng: [1, 1], atk: 'melee', info: '뿔 투구를 쓴 짙은 그늘. 크게 내려찍는다. 신성 공격에 약하다.' },
  gargoyle:  { name: '그늘 날개', kind: 'fly', mt: 'fly', sprite: 'gargoyle', tags: ['fly', 'demon'],
               base: { hp: 42, atk: 13, def: 9, mag: 0, res: 5 }, grow: { hp: 4.2, atk: 1.2, def: 1.15, mag: 0, res: 0.6 }, spd: 10, mv: 0.85, rng: [1, 1], atk: 'melee', info: '돌처럼 굳은 날개로 몸을 감싼 짙은 그늘. 날아다닌다. 화살에 약하다.' },
  salamander:{ name: '석탄 도마뱀', kind: 'beast', mt: 'foot', sprite: 'salamander', tags: ['fire'], passive: 'fireborn',
               base: { hp: 36, atk: 13, def: 4, mag: 6, res: 6 }, grow: { hp: 3.8, atk: 1.2, def: 0.7, mag: 0.5, res: 0.7 }, spd: 11, mv: 1, rng: [1, 1], atk: 'melee', info: '석탄 몸에 불씨 금이 갔다. 용암 위를 걸어 다닌다.' },
  soldier:   { name: '하얀 기사', kind: 'inf', mt: 'foot', sprite: 'soldier',
               base: { hp: 46, atk: 13, def: 8, mag: 0, res: 4 }, grow: { hp: 4.7, atk: 1.2, def: 1.05, mag: 0, res: 0.55 }, spd: 10, mv: 1, rng: [1, 1], atk: 'melee', info: '성심기사단의 병사. 갑옷이 단단하다.' },
  archer:    { name: '하얀 쇠뇌병', kind: 'arc', mt: 'foot', sprite: 'archer',
               base: { hp: 32, atk: 13, def: 4, mag: 0, res: 4 }, grow: { hp: 3.3, atk: 1.2, def: 0.6, mag: 0, res: 0.55 }, spd: 11, mv: 1, rng: [2, 4], atk: 'arrow', info: '성심기사단의 쇠뇌병. 비병은 조심.' },
  mummy:     { name: '끊긴 왕릉지기', kind: 'inf', mt: 'foot', sprite: 'mummy', tags: ['undead'], skills: ['e_poison'],
               base: { hp: 44, atk: 13, def: 6, mag: 0, res: 3 }, grow: { hp: 4.5, atk: 1.2, def: 0.9, mag: 0, res: 0.4 }, spd: 9, mv: 1.1, rng: [1, 1], atk: 'melee', info: '글자가 지워진 필름을 감은 잔상. 독을 옮긴다. 신성 공격에 약하다.' },
  scorpion:  { name: '태엽 전갈', kind: 'beast', mt: 'foot', sprite: 'scorpion', skills: ['e_poison'],
               base: { hp: 34, atk: 13, def: 7, mag: 0, res: 3 }, grow: { hp: 3.6, atk: 1.2, def: 1.0, mag: 0, res: 0.4 }, spd: 11, mv: 0.9, rng: [1, 1], atk: 'melee', info: '등에 태엽이 꽂힌 구리 전갈. 단단한 껍질과 독침. 독이 오래 간다.' },
  iceGolem:  { name: '눈삽 로봇', kind: 'giant', mt: 'foot', sprite: 'iceGolem', skills: ['e_smash'],
               base: { hp: 70, atk: 14, def: 10, mag: 0, res: 6 }, grow: { hp: 6.4, atk: 1.25, def: 1.4, mag: 0, res: 0.6 }, spd: 7, mv: 1.4, rng: [1, 1], atk: 'melee', info: '두 팔이 눈삽인 앞날의 기계. 단단하지만 느리다. 마법으로 부숴라.' }
};


DS.BOSSES = {
  grok:     { name: '방앗간 만석', like: 'orc', sprite: 'b_brute', pal: 'orc', mul: { hp: 2.6, atk: 1.15, def: 1.1, res: 1.5 }, skills: ['e_smash'], guard: 4 },
  shewolf:  { name: '늑대골 어미늑대', like: 'wolf', sprite: 'b_beast', pal: 'wolf', mul: { hp: 3.4, atk: 1.2, def: 1.6, res: 1.6, spd: 0.85 }, skills: ['b_howl', 'b_pounce'], guard: 4 },
  bargan:   { name: '지게 거인 억쇠', like: 'salamander', sprite: 'b_brute', pal: 'lava', tags: ['fire'], passive: 'fireborn', mul: { hp: 4.0, atk: 1.2, def: 1.7, res: 1.4, spd: 0.8 }, skills: ['b_erupt', 'e_smash'], guard: 4 },
  heron:    { name: '하늘 배달부 삿갓', like: 'darkKnight', sprite: 'b_beast', pal: 'manti', mul: { hp: 3.0, atk: 1.15, def: 1.2, res: 1.5 }, skills: ['b_charge', 'b_pounce'], guard: 5 },
  tormak:   { name: '황토뿔 우렁', like: 'orc', sprite: 'b_brute', pal: 'mino', mul: { hp: 3.4, atk: 1.25, def: 1.2, res: 1.6, spd: 1.1 }, skills: ['b_quake', 'e_smash'], guard: 4 },
  pippin:   { name: '열쇠지기 까치', like: 'darkMage', sprite: 'b_caster', pal: 'trick', mul: { hp: 4.6, def: 1.9, res: 1.3, mag: 1.15 }, skills: ['b_fire', 'b_blink', 'b_sumGob'], guard: 5 },
  twinsnake:{ name: '두 머리 구렁이', like: 'lizard', sprite: 'b_serpent', pal: 'venom', passive: 'twin', mul: { hp: 4.0, atk: 0.95, def: 1.3, res: 1.4 }, skills: ['b_venom'], guard: 3 },      // 2.8: 호위 5→3 — 2단 끝(L19~20)으로 오는 부대가 벽에 막히지 않게 (L20 승률 30%→60%, L23 은 그대로)
  volko:    { name: '통통배 선장', like: 'lizard', sprite: 'b_brute', pal: 'pirate', mt: 'swim', passive: 'marine', mul: { hp: 3.6, atk: 1.2, def: 1.25, res: 1.5 }, skills: ['e_smash', 'b_tide'], guard: 5 },
  warden:   { name: '가래울 돌장승', like: 'golem', sprite: 'b_brute', pal: 'stone', mul: { hp: 3.0, atk: 1.15, def: 1.15, res: 3.0, spd: 1.2 }, skills: ['b_boulder', 'b_harden', 'e_smash'], guard: 4 },
  nuri:     { name: '달못 아씨', like: 'lizard', sprite: 'b_caster', pal: 'aqua', mt: 'swim', passive: 'marine', dtype: 'magic', rng: [1, 3], atk: 'bolt', mul: { hp: 3.6, def: 1.2, res: 1.8, mag: 1.1 }, skills: ['b_tide', 'e_drain'], guard: 5 },
  shara:    { name: '마른샘 여왕전갈', like: 'scorpion', sprite: 'b_beast', pal: 'manti', mul: { hp: 4.2, atk: 1.2, def: 1.5, res: 2.4, spd: 0.9 }, skills: ['b_spikes', 'b_pounce'], guard: 5 },
  tombbeast:{ name: '대청댐 돌사자', like: 'wolf', sprite: 'b_beast', pal: 'stone', mul: { hp: 4.6, atk: 1.3, def: 2.4, res: 2.2, spd: 0.8 }, skills: ['b_quake', 'b_pounce'], guard: 5 },
  king:     { name: '잠 못 드는 왕 마루', like: 'mummy', sprite: 'b_caster', pal: 'pharaoh', tags: ['undead'], mul: { hp: 4.2, atk: 1.2, def: 1.5, res: 2.4 }, dtype: 'magic', rng: [1, 3], atk: 'bolt', skills: ['b_sumSkel', 'b_curse', 'b_dark'], guard: 5 },
  mire:     { name: '자리 맡은 진흙이', like: 'ghost', sprite: 'b_brute', pal: 'specter', tags: ['undead'], mul: { hp: 5.0, def: 3.4, res: 1.3, mag: 1.2 }, skills: ['b_scythe', 'e_drain', 'b_sumGhost'], guard: 5 },
  orbel:    { name: '별지기 꿈돌이', like: 'darkMage', sprite: 'b_caster', pal: 'illusion', mul: { hp: 5.0, def: 2.2, res: 1.4, mag: 1.2 }, skills: ['b_meteor', 'b_fire', 'b_blink'], guard: 5 },
  hagen:    { name: '사냥꾼 보라매', like: 'demon', sprite: 'b_demon', pal: 'hunter', tags: ['demon'], rng: [1, 4], atk: 'arrow', mul: { hp: 3.6, atk: 1.05, def: 1.2, res: 1.3 }, skills: ['b_volley', 'e_smash'], guard: 6 },
  gatekeeper:{ name: '소제동 도깨비', like: 'golem', sprite: 'b_brute', pal: 'obsidian', mul: { hp: 3.2, atk: 1.2, def: 1.15, res: 3.0, spd: 1.2 }, skills: ['b_quake', 'b_sumImp', 'e_smash'], guard: 5 },
  basil:    { name: '막차 구렁이 살살이', like: 'lizard', sprite: 'b_serpent', pal: 'cobra', passive: 'twin', mul: { hp: 4.4, atk: 1.0, def: 1.4, res: 1.6 }, skills: ['b_venom', 'b_spikes'], guard: 5 },
  belmar:   { name: '시계탑 종지기 저물', like: 'darkMage', sprite: 'b_caster', pal: 'mephisto', tags: ['demon'], mul: { hp: 5.8, def: 2.6, res: 1.4, mag: 1.2, spd: 1.1 }, skills: ['b_cross', 'b_curse', 'b_blink'], guard: 6 },
  ilva:     { name: '학날개 아씨', like: 'imp', sprite: 'b_witch', pal: 'frost', tags: ['demon', 'fly'], mt: 'fly', dtype: 'magic', rng: [1, 3], atk: 'bolt', mul: { hp: 7.0, def: 3.0, res: 1.5, mag: 1.15 }, skills: ['b_charm', 'b_frost', 'b_sumImp'], guard: 6 },
  kardan:   { name: '원동 풀무쟁이', like: 'demon', sprite: 'b_lord', pal: 'lava', tags: ['fire', 'demon'], passive: 'fireborn', mul: { hp: 4.2, atk: 1.15, def: 1.3, res: 1.4 }, skills: ['b_erupt', 'b_breath', 'e_smash'], guard: 6 },
  swarm:    { name: '시장통 왕파리', like: 'demon', sprite: 'b_swarm', pal: 'fly', tags: ['demon', 'fly'], mt: 'fly', mul: { hp: 3.8, atk: 1.05, def: 1.2, res: 1.3 }, skills: ['b_sumImp', 'b_cloud', 'e_smash'], guard: 6 },
  roen:     { name: '으능정이 맏형', like: 'demon', sprite: 'b_lord', pal: 'duke', tags: ['demon'], mul: { hp: 4.2, atk: 1.12, def: 1.3, res: 1.4 }, skills: ['b_cross', 'b_breath', 'e_smash'], guard: 6 },
  morga:    { name: '장태산 약손', like: 'demon', sprite: 'b_witch', pal: 'plague', tags: ['demon'], mul: { hp: 4.6, atk: 1.15, def: 1.3, res: 1.4 }, skills: ['b_plague', 'b_quake', 'b_sumSkel', 'e_smash'], guard: 6 },
  bonewyrm: { name: '목척교 뼈용', like: 'demon', sprite: 'b_dragon', pal: 'bone', tags: ['undead'], mul: { hp: 5.0, atk: 1.2, def: 1.4, res: 1.3 }, skills: ['b_breath', 'b_sumSkel', 'b_dark'], guard: 6 },
  apostle:  { name: '잿불 화덕지기', like: 'demon', sprite: 'b_demon', pal: 'avatar', tags: ['demon'], mul: { hp: 4.8, atk: 1.15, def: 1.3, res: 1.4 }, skills: ['b_cross', 'b_erupt', 'e_smash'], guard: 6 },
  glacia:   { name: '서리용 고드름', like: 'demon', sprite: 'b_dragon', pal: 'ice', mul: { hp: 5.2, atk: 1.2, def: 1.4, res: 1.5 }, skills: ['b_frost', 'b_breath', 'e_smash'], guard: 6 },
  ignar:    { name: '불꽃용 아궁이', like: 'demon', sprite: 'b_dragon', pal: 'lava', tags: ['fire'], passive: 'fireborn', mul: { hp: 5.6, atk: 1.25, def: 1.4, res: 1.5 }, skills: ['b_erupt', 'b_breath', 'b_quake'], guard: 6 },
  sluice:   { name: '갑천 수문지기', like: 'golem', sprite: 'b_brute', pal: 'ice', mul: { hp: 5.4, atk: 1.18, def: 1.35, res: 1.4 }, skills: ['b_sluice', 'b_quake', 'e_smash'], guard: 5 },
  chime:    { name: '한빛탑의 큰 종', like: 'darkMage', sprite: 'b_caster', pal: 'jade', mul: { hp: 6, mag: 1.15, def: 1.9, res: 1.5, spd: 1.05 }, skills: ['b_chime', 'b_blink', 'b_frost'], guard: 5 },
  herald:   { name: '어스름에 묶인 김철수', like: 'darkMage', sprite: 'b_caster', pal: 'jade', mul: { hp: 6.5, def: 3.0, res: 1.5, mag: 1.2, spd: 1.1 }, skills: ['b_cross', 'b_meteor', 'b_blink', 'b_curse'], guard: 0, phase2: 'duskking' },
  duskking: { name: '어스름의 왕', like: 'demon', sprite: 'b_dusk', pal: 'jade2', tags: ['demon'], mul: { hp: 5.6, atk: 1.22, def: 1.35, res: 1.5, spd: 1.1 }, skills: ['b_judge', 'b_cross', 'b_breath', 'b_dark', 'e_smash'], guard: 0 },
  keeper:   { name: '갱도지기', like: 'golem', sprite: 'b_brute', pal: 'obsidian', mul: { hp: 2.8, atk: 1.15, def: 1.15, res: 3.0, spd: 1.2 }, skills: ['b_cavein', 'b_quake', 'e_smash'], guard: 4,
              sets: [['b_cavein', 'b_quake', 'e_smash'], ['b_gloom', 'b_cavein', 'b_harden'], ['b_cavein', 'b_gloom', 'b_sumImp', 'e_smash']] }      // 갱도 1~3층 / 4~6층 / 7~10층의 구성 (meta.js enemySpec 이 레벨로 고른다)
};


DS.TILE_CH = { '.': 'plain', r: 'road', f: 'forest', h: 'hill', M: 'mount', w: 'water', '~': 'ford', '=': 'bridge',
               '#': 'wall', _: 'floor', L: 'lava', s: 'swamp', p: 'pillar', i: 'ice', d: 'sand', H: 'house', F: 'fence', v: 'void' };

DS.COST = {
  plain: [1, 1, 1, 1], road: [1, 1, 1, 1], bridge: [1, 1, 1, 1], floor: [1, 1, 1, 1], ice: [1, 1, 1, 1], sand: [1.2, 1.5, 1, 1.2],
  forest: [1.6, 2.4, 1, 1.6], hill: [1.6, 2.4, 1, 1.6], ford: [1.6, 1.6, 1, 0.7], water: [0, 0, 1, 0.7], swamp: [1.8, 2.6, 1, 1],
  lava: [1.6, 2.4, 1, 1.6], mount: [0, 0, 1.6, 0], wall: [0, 0, 0, 0], pillar: [0, 0, 0, 0], house: [0, 0, 0, 0], fence: [0, 0, 0, 0], void: [0, 0, 1, 0]
};
DS.MT = { foot: 0, horse: 1, fly: 2, swim: 3 };
DS.TERRAIN = {
  plain: { name: '평지', note: '효과 없음' }, road: { name: '길', note: '효과 없음' }, bridge: { name: '다리', note: '효과 없음' },
  floor: { name: '석판', note: '효과 없음' }, ice: { name: '얼음', note: '효과 없음' }, sand: { name: '모래', note: '이동이 조금 느림' },
  forest: { name: '숲', note: '받는 피해 -20%, 이동 느림' }, hill: { name: '고지', note: '받는 피해 -10%, 궁병 사거리 +1' },
  ford: { name: '여울', note: '얕은 물, 해병 유리' }, water: { name: '물', note: '해병, 비병만 진입' }, swamp: { name: '늪', note: '받는 피해 +10%, 이동 느림' },
  lava: { name: '용암', note: '서 있으면 화상' }, mount: { name: '산', note: '비병만 통과' }, wall: { name: '벽', note: '통과 불가' },
  pillar: { name: '기둥', note: '통과 불가' }, house: { name: '건물', note: '' }, fence: { name: '울타리', note: '통과 불가' }, void: { name: '허공', note: '비병만 통과' }
};


DS.ITEMS = {
  herb:  { name: '약초', price: 30, desc: '쓰는 사람의 HP +40%' },
  mana:  { name: '마나초', price: 50, desc: '쓰는 사람의 마나 +50%. 쓰고 나면 부대 모두 60초 동안 못 쓴다' },
  endo:  { name: '기운초', price: 80, desc: '쓰는 사람의 게이지 +50. 쓰고 나면 부대 모두 15초 동안 못 쓴다' }
};
DS.gearPrice = function (tier) { return Math.round(10 * Math.pow(tier, 1.9)) * 10; };      // 정가의 바탕 — 2.1.0: 장비에 단이 없어 「단」 자리에 지금 부대 레벨의 눈금(DS.gearTe)을 넣는다. 되팔 값에만 쓴다


DS.GEAR_CAT = {
  sword: { name: '검', slot: 'w', A: { n: '롱소드', pow: 1 }, B: { n: '레이피어', pow: 0.85, crit: 0.1, note: '치명타 +10%' } },
  lance: { name: '창', slot: 'w', A: { n: '랜스', pow: 1 }, B: { n: '할버드', pow: 0.9, def: 0.25, note: '방어도 함께 오른다' } },
  bow:   { name: '활', slot: 'w', A: { n: '롱보우', pow: 1 }, B: { n: '크로스보우', pow: 0.85, crit: 0.1, note: '치명타 +10%' } },
  wand:  { name: '성구', slot: 'w', A: { n: '메이스', pow: 1 }, B: { n: '홀리 완드', pow: 0.85, mp: 0.25, note: '마나 +25%' } },
  staff: { name: '지팡이', slot: 'w', A: { n: '스태프', pow: 1 }, B: { n: '룬 스태프', pow: 0.85, mp: 0.25, note: '마나 +25%' } },
  heavy: { name: '중갑', slot: 'a', A: { n: '플레이트', def: 1, res: 0.5 }, B: { n: '체인메일', def: 0.8, res: 0.95, note: '마법에 강하다' } },
  light: { name: '경갑', slot: 'a', A: { n: '레더 아머', def: 1, res: 0.5 }, B: { n: '윙 가드', def: 0.8, res: 0.5, spd: 0.06, note: '행동 회복 +6%' } },
  robe:  { name: '로브', slot: 'a', A: { n: '로브', def: 1, res: 0.5 }, B: { n: '실크 로브', def: 0.7, res: 1.0, mp: 0.15, note: '마방 중심, 마나 +15%' } },

  fist:  { name: '권갑', slot: 'w', A: { n: '너클', pow: 1 }, B: { n: '수투', pow: 0.85, spd: 0.06, note: '행동 회복 +6%' } },
  gi:    { name: '도복', slot: 'a', A: { n: '도복', def: 1, res: 0.5 }, B: { n: '띠 도복', def: 0.8, res: 0.75, spd: 0.04, note: '행동 회복 +4%' } }
};



DS.CLS_GEAR = {
  inf: { w: ['sword', 'lance'], a: ['heavy', 'light'] }, cav: { w: ['lance', 'sword'], a: ['heavy', 'light'] }, fly: { w: ['lance', 'bow'], a: ['light', 'heavy'] },
  mar: { w: ['lance', 'sword'], a: ['heavy', 'light'] }, pike: { w: ['lance', 'sword'], a: ['heavy', 'light'] }, arc: { w: ['bow', 'lance'], a: ['light', 'heavy'] },
  cle: { w: ['fist', 'wand'], a: ['gi', 'robe'] }, mon: { w: ['wand', 'staff'], a: ['robe', 'light'] }, mag: { w: ['staff', 'wand'], a: ['robe', 'light'] }, sha: { w: ['staff', 'wand'], a: ['robe', 'light'] },
  bm: { w: ['sword', 'lance', 'bow'], a: ['heavy', 'light'] }, tm: { w: ['bow', 'lance', 'sword'], a: ['light', 'heavy'] }, mm: { w: ['staff', 'wand', 'fist'], a: ['robe', 'light', 'gi'] }
};

DS.GEAR_ALSO = {};
DS.GEAR_OFF = 0.5;      // 2.6.0: 병과에 맞지 않는 장비는 그 장비가 주는 덤(위력·방어·마방·HP·치명타·행동 회복·마나·강화 몫·옵션 수치)을 절반만 낸다 (2.1.0 ~ 2.5.0 은 0.9, 위력·방어·마방·HP 만). 깎는 값(대가)은 그대로, 기술·특성 같은 효과는 그대로 — meta.js DS.gearAt · loot.js fxOff





DS.ENH = { max: 20, rate: [0, 90, 80, 70, 60, 50, 50, 50, 50, 50, 50, 45, 40, 35, 30, 25, 20, 15, 10, 10, 10],



  rateN: [0, 90, 80, 70, 60, 40, 30, 20, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
  big: { from: 20, top: 30, p: 40 },
  amp: 0.06, crit: 0.01, ad: 0.06, safe: 0,
  cost: { base: 250, pow: 2.2, grade: [1, 1, 1, 1, 1.5, 2] } };
DS.enhMax = function (g) { return g ? DS.enhTable(g).length - 1 : DS.ENH.max; };      // 이 장비의 끝 (보통 +20 · 부서지지 않는 장비 +30)
DS.enhBig = function (g) { return g && g.nobrk && !g.pouch && g.enh >= DS.ENH.big.from && g.enh < DS.enhMax(g) ? DS.ENH.big.p : 0; };      // 이번 굴림의 대실패 확률(%): 한 단계 내려간다
DS.enhTable = function (g) { return g && g.pouch ? DS.bellNotice.chance : g && g.nobrk ? DS.ENH.rateN : DS.ENH.rate; };      // 이 장비의 확률표
DS.enhCost = function (g) {
  if (!g || !(g.slot === 'w' || g.slot === 'a') || !DS.enhTable(g)[g.enh + 1]) return 0;
  if (g.pouch) return DS.bellNotice.cost(g.enh + 1);
  var C = DS.ENH.cost, k = C.grade[Math.max(1, Math.min(5, g.grade || 1))] || 1;
  return Math.max(10, Math.round(C.base * Math.pow(g.enh + 1, C.pow) * k / 10) * 10);
};
DS.protFieldChance = .5;      // 깃술 조각을 모은 보상과 두 번째부터 붉은 달 완주
DS.protMax = 15;      // +15까지 보호. +15 → +16부터 부적을 바를 수 없다.
DS.enhSafe = function (g) { return !!g && !g.pouch && (g.enh + 1 <= (DS.ENH.safe || 0) || !!g.nobrk); };      // 이번 굴림이 실패해도 부서지지 않는가 (nobrk: 「닳지 않는」 전설)

DS.enhTier = function (n) { return n >= 16 ? 4 : n >= 10 ? 3 : n >= 5 ? 2 : n >= 1 ? 1 : 0; };      // 이펙트 단계: 1~4 / 5~9 / 10~15 / 16~30
DS.ENH_COL = ['', '#dff0ff', '#5fc4ff', '#c58cff', '#ffd75e'];
DS.STATUS = { poison: { name: '중독' }, slow: { name: '둔화' }, burn: { name: '화상' }, mark: { name: '표식' }, wet: { name: '젖음' } };      // 2.2.6: 화상(법사) · 표식(궁병) · 젖음(해병)
DS.PASSIVES = {
  marine:   { name: '수전', desc: '물 위에서 공격 +25%, 받는 피해 -25%.' },
  fireborn: { name: '화염의 몸', desc: '용암에서 화상을 입지 않는다.' },
  twin:     { name: '쌍두', desc: '기본 공격을 두 번 한다.' }
};

DS.COUNTER = { inf: 'pike', pike: 'cav', cav: 'inf' };
























DS.REC = {
  scn: { 1: [1, 1, 1], 2: [1, 1, 1], 3: [1, 1, 3], 4: [5, 4, 7], 5: [11, 9, 13], 6: [17, 15, 21], 7: [17, 15, 21], 8: [24, 20, 28], 9: [27, 23, 29], 10: [28, 23, 34], 11: [35, 31, 42], 12: [35, 31, 42], 13: [36, 33, 42], 14: [41, 34, 45], 15: [45, 38, 49],
         16: [45, 41, 49], 17: [45, 41, 56], 18: [48, 42, 59], 19: [51, 45, 62], 20: [61, 48, 62], 21: [70, 66, 77], 22: [70, 68, 77], 23: [71, 68, 77], 24: [71, 69, 77], 25: [78, 69, 82], 26: [78, 69, 82], 27: [78, 76, 82], 28: [78, 76, 82], 29: [78, 76, 82], 30: [78, 76, 82], 31: [78, 76, 87], 32: [84, 78, 92] },
  zone: { dawn: [1, 9, 1], windy: [5, 14, 1], stone: [9, 26, 1], coast: [28, 36, 16], isle: [19, 42, 9], desert: [25, 47, 13], mire: [36, 58, 26], spire: [36, 70, 25], ash: [71, 81, 29], end: [81, 100, 25], beyond: [100, 100, 97], starfall: [106, 110, 103] },      // 2.2.9: 셋이 나가면 무리도 그만큼 작다 (DS.packOf) — 센 무리 둘을 함께 끌어도 스물에 열아홉은 아무도 안 쓰러지는 레벨 (잿빛 · 끝의 땅은 단 문턱)
  pit: { a: 29, b: 0.52, b5: 5, b10: 12, over: 0.35, half: 6 },      // 2.2.9: 1 ~ 50층을 출전 셋으로 다시 싸워 맞춘 직선 (깊은 층은 합일한 이가 앞장서면 예전 식보다 훨씬 낮다) · 2.3.0: 큰 수문장(돌무쇠 · 큰지렁이 · 거신)만큼 b5 2 → 5 · b10 5 → 12 (재어 보니 5층 묶음 +1.5 · 10층 묶음 +3 ~ 4 레벨)
  easy: 12,
  farm: 10      // 갱도에서 되풀이해 다질 층: 권장보다 이만큼 높은 부대 (DS.pitFarm — 길 안내 · 봇)
};






DS.BTY = {
  mul: 1,            // 0 = 끈다 (게시판이 비고, 정예·출몰도 나오지 않는다)
  from: 2,           // 이 시나리오를 깬 뒤부터 (2.14.0: 20 → 2. 깃대를 얻기 전에는 정예 보상이 옵션 둘 유니크이고 깃술 조각이 없다 — meta.js)
  slots: 3,
  merit: 6,          // 달성할 때 출전 중인 용병 모두의 공훈 +
  hunt:  { n: [14, 22], gold: 14, grade: 3 },                      // gold: 적 레벨 × 이 값 · grade: 보상 장비 굴림(loot.js rollGear — 3 옵션 둘 · 4 높은 굴림)
  sweep: { n: [28, 40], gold: 10, drop: 1.6 },                     // drop: 출몰한 지역에서의 드랍 배율
  elite: { gold: 30, grade: 4, ticket: 0, merit: 20,      // r35: 정예 현상금의 모집권은 뺐다 (가솔은 귀하다)
    boss: { hp: 2.6, atk: 1.15, def: 1.15, res: 1.15, gold: 4 }, crew: { hp: 1.4, atk: 1.05, gold: 1.5 } },
  shard: { need: 6, elite: 2 }      // 깃술 조각: 현상금마다 1(정예 2), need 개가 모이면 전설 장비 하나(아직 없는 것, 그 지역 것 먼저) + 절반 확률로 강화 보호 부적 2 (2.1.0 — 옛 깃술 유물 자리)
};
DS.BTY_TXT = {      // 게시판의 글(사냥 · 정예 · 출몰의 제목과 한 줄, 정예 우두머리의 칭호)은 lore.js 의 DS.LORE.bounty 에 있다. 여기는 달성 · 깃술 조각 알림
  done:  '「{title}」 해결',
  shard: '깃술 조각 {n}/{need}',
  flag:  '깃술 조각이 다 모였다. 전설 「{name}」'
};
})();







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var KEY = 'tb_lux';
function rd() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
function wr(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
DS.LUX = rd() !== '0';
function cls() { try { document.documentElement.classList.toggle('lux', !!DS.LUX); } catch (e) {} }
cls();
DS.setLux = function (on) {
  on = !!on; if (on === !!DS.LUX) { cls(); return; }
  DS.LUX = on; wr(on ? '1' : '0'); cls();
  try { if (DS.artLuxFlush) DS.artLuxFlush(); if (DS.spriteFlush) DS.spriteFlush(); } catch (e) {}
  try { if (DS.luxViewFlush) DS.luxViewFlush(); } catch (e2) {}
  try { if (DS.hudRepaint) DS.hudRepaint(); } catch (e3) {}
};


var starC = {};
DS.luxStar = function (k) {
  k = k ? 1 : 0; if (starC[k]) return starC[k];
  var S = 3, W = 64, cv = document.createElement('canvas'); cv.width = W * S; cv.height = W * S;
  var g = cv.getContext('2d'), c = W / 2, gr;
  g.scale(S, S);
  gr = g.createRadialGradient(c, c, 0, c, c, c); gr.addColorStop(0, 'rgba(244,236,214,.6)'); gr.addColorStop(0.35, 'rgba(214,196,150,.2)'); gr.addColorStop(1, 'rgba(214,196,150,0)');
  g.fillStyle = gr; g.fillRect(0, 0, W, W);
  function star(R, r, rot, fill) { g.beginPath(); for (var i = 0; i < 8; i++) { var a = i * 0.7854 + rot, q = i % 2 ? r : R; if (i) g.lineTo(c + Math.cos(a) * q, c + Math.sin(a) * q); else g.moveTo(c + Math.cos(a) * q, c + Math.sin(a) * q); } g.closePath(); g.fillStyle = fill; g.fill(); }
  if (k) star(18, 2.3, 0.7854, 'rgba(214,196,150,.9)');      // 우두머리: 빗긴 금빛 갈래를 한 겹 더
  star(29, 2.6, 0, '#d8c69a'); star(28, 1.8, 0, '#fffaf0');
  g.beginPath(); g.arc(c, c, 2.6, 0, 6.2832); g.fillStyle = '#ffffff'; g.fill();
  cv.lw = W; return (starC[k] = cv);
};
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var HAS = {}, IMG = {}, URL_ = {};
(DS.BLN || []).forEach(function (n) { HAS[String(n).replace(/_/g, '-')] = 1; });
DS.blHas = function (name) { return !!HAS[name]; };
DS.blOn = function () { return !!DS.LUX && DS.ART !== 'pixel'; };
DS.blUrl = function (name) {
  if (!HAS[name] || typeof document === 'undefined') return '';
  if (URL_[name] != null) return URL_[name];
  var v = '';
  try { v = String(getComputedStyle(document.documentElement).getPropertyValue('--bl-' + name) || '').trim(); } catch (e) { v = ''; }
  var m = /^url\(\s*["']?([^"')]+)["']?\s*\)$/.exec(v);
  return (URL_[name] = m ? m[1] : '');
};
function load(name) {
  if (IMG[name]) return IMG[name];
  var u = DS.blUrl(name), o = { img: null, ok: false, bad: !u, cbs: [] };
  IMG[name] = o; if (!u || typeof Image === 'undefined') { o.bad = true; return o; }
  var im = new Image();
  im.onload = function () { o.ok = im.naturalWidth > 0; o.bad = !o.ok; var c = o.cbs; o.cbs = []; c.forEach(function (f) { try { f(); } catch (e) {} }); };
  im.onerror = function () { o.bad = true; var c = o.cbs; o.cbs = []; c.forEach(function (f) { try { f(); } catch (e) {} }); };
  o.img = im; try { im.src = u; } catch (e) { o.bad = true; }
  return o;
}

DS.blImg = function (name) { var o = load(name); return o.ok ? o.img : null; };

DS.blWhen = function (names, cb) {
  var wait = names.map(load).filter(function (o) { return !o.ok && !o.bad; }), left = wait.length;
  if (!left) return true;
  wait.forEach(function (o) { o.cbs.push(function () { if (--left === 0 && cb) cb(); }); });
  return false;
};
if (typeof document !== 'undefined') setTimeout(function () { try { ['sc-moon', 'sc-castle', 'sc-cloud', 'fx-palmwind'].forEach(load); } catch (e) {} }, 0);      // 첫 화면 것은 미리 읽어 둔다
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

var SUR_W = [['김', 10], ['이', 8], ['박', 5], ['최', 3], ['정', 3], ['강', 2], ['조', 2], ['윤', 2], ['장', 2], ['임', 2], ['한', 1], ['오', 1], ['서', 1], ['신', 1], ['권', 1], ['황', 1], ['안', 1], ['송', 1], ['류', 1], ['전', 1],
  ['홍', 1], ['고', 1], ['문', 1], ['양', 1], ['손', 1], ['배', 1], ['백', 1], ['허', 1], ['유', 1], ['남', 1], ['심', 1], ['노', 1], ['하', 1], ['곽', 1], ['성', 1], ['차', 1], ['주', 1], ['우', 1], ['구', 1], ['민', 1],
  ['진', 1], ['나', 1], ['지', 1], ['엄', 1], ['채', 1], ['원', 1], ['천', 1], ['방', 1], ['공', 1], ['현', 1], ['함', 1], ['변', 1], ['염', 1], ['여', 1], ['도', 1], ['석', 1], ['설', 1], ['마', 1], ['길', 1], ['연', 1]];
var SUR2_GEN = ['남궁', '제갈', '선우', '독고', '황보', '사공', '서문'];

var SUR1 = SUR_W.map(function (x) { return x[0]; }).concat(['위', '표', '명', '기', '반', '왕', '금', '옥', '육', '인', '맹', '제', '모', '탁', '국', '어', '은', '편', '용', '예', '경', '봉', '사', '부', '가', '간', '감', '갈', '견', '계', '곡', '교', '궁', '근', '단', '당', '대', '돈', '동', '두', '라', '란', '랑', '려', '로', '뢰', '리', '림', '묵', '미', '범', '복', '빈', '빙', '상', '선', '소', '순', '승', '시', '아', '애', '야', '양', '옹', '요', '운', '음', '이', '자', '잠', '저', '점', '종', '좌', '즙', '창', '초', '추', '춘', '태', '판', '팽', '평', '포', '풍', '피', '필', '학', '해', '형', '호', '화', '환', '후', '흥']);
var SUR2 = SUR2_GEN.concat(['동방', '을지', '망절', '어금', '소봉', '장곡']);
var S1 = {}, S2 = {}; SUR1.forEach(function (x) { S1[x] = 1; }); SUR2.forEach(function (x) { S2[x] = 1; });
var GIVEN = {
  m: ['민준', '서준', '도윤', '예준', '시우', '하준', '주원', '지호', '지후', '준우', '준서', '건우', '현우', '도현', '우진', '선우', '유준', '정우', '승우', '승현', '시윤', '준혁', '은우', '지환', '승민', '유찬', '윤우', '민성',
    '준영', '시후', '진우', '지훈', '민재', '현준', '은찬', '수호', '태윤', '재윤', '한결', '이안', '태오', '로운', '성민', '동현', '재민', '영호', '상철', '동수', '철수', '명수', '기현', '태준', '현수', '성훈', '재현', '종민', '상우',
    '경민', '형준', '범수', '광수', '대현', '무진', '강산', '한울', '바다', '태양', '우람', '든솔', '가온', '용수', '덕배', '만석', '두식', '봉구', '칠성'],
  f: ['서연', '서윤', '지우', '서현', '민서', '하은', '하윤', '윤서', '지민', '지유', '채원', '지윤', '은서', '수아', '다은', '예은', '수빈', '소율', '예린', '지아', '하린', '시은', '유나', '예원', '아린', '서아', '연우', '소윤',
    '유진', '채은', '가은', '다인', '하율', '수연', '지현', '은지', '혜진', '미영', '수진', '정희', '영희', '경희', '미숙', '지혜', '보람', '다솜', '나래', '슬기', '아름', '새봄', '하늘', '가을', '초롱', '은솔', '단비', '여름',
    '봄결', '고운', '꽃님', '나리', '다래', '말순', '복순', '옥분', '금례', '점순'],
  m1: ['준', '혁', '훈', '진', '산', '강', '율', '찬', '휘', '건', '원', '석', '호', '범', '결'],
  f1: ['솔', '별', '린', '설', '은', '연', '담', '봄', '아', '단', '샘', '윤', '희']
};
DS.KN = { sur: SUR_W, sur2: SUR2_GEN, given: GIVEN, one: 0.15, two: 0.03 };
function hangul(t) { return /^[가-힣]+$/.test(t); }

DS.knValid = function (v) {
  var t = String(v == null ? '' : v).trim();
  if (!t) return { ok: false, why: '이름을 써 주세요.' };
  if (!hangul(t)) return { ok: false, why: '이름은 한글로만 써요. 띄어쓰기, 숫자, 영어는 안 돼요.' };
  var a = Array.from(t), n = a.length;
  if (n < 2 || n > 4) return { ok: false, why: '성과 이름을 합쳐 두 글자에서 네 글자로 써요. 예: 김한울, 남궁서연, 이솔' };
  var s2 = a.slice(0, 2).join('');
  if (n === 4) return S2[s2] ? { ok: true, why: '', sur: s2, given: a.slice(2).join('') } : { ok: false, why: '네 글자 이름은 두 글자 성(남궁, 제갈, 선우, 독고, 황보 …)만 돼요.' };
  if (S1[a[0]]) return { ok: true, why: '', sur: a[0], given: a.slice(1).join('') };
  if (n === 3 && S2[s2]) return { ok: true, why: '', sur: s2, given: a[2] };
  return { ok: false, why: '맨 앞 글자가 성이어야 해요 (김, 이, 박, 최 …).' };
};
DS.knOK = function (v) { return DS.knValid(v).ok; };
DS.knSur = function (v) { var r = DS.knValid(v); return r.ok ? r.sur : ''; };
function pickW(rnd) { var sum = 0, i; for (i = 0; i < SUR_W.length; i++) sum += SUR_W[i][1]; var x = rnd() * sum; for (i = 0; i < SUR_W.length; i++) { x -= SUR_W[i][1]; if (x < 0) return SUR_W[i][0]; } return '김'; }
DS.knRandSur = function (rnd) { rnd = rnd || Math.random; return rnd() < DS.KN.two ? SUR2_GEN[Math.floor(rnd() * SUR2_GEN.length) % SUR2_GEN.length] : pickW(rnd); };

DS.knMake = function (sur, sx, rnd, used) {
  rnd = rnd || Math.random; sur = sur && (S1[sur] || S2[sur]) ? sur : DS.knRandSur(rnd); var f = sx === 'f', nm = '';
  for (var k = 0; k < 12; k++) {
    var one = Array.from(sur).length === 1 && rnd() < DS.KN.one, L = one ? (f ? GIVEN.f1 : GIVEN.m1) : (f ? GIVEN.f : GIVEN.m);
    nm = sur + L[Math.floor(rnd() * L.length) % L.length];
    if (!used || !used[nm]) return nm;
  }
  return nm;
};
DS.knUsed = function (s) {
  var u = {}; if (!s) return u;
  (s.mercs || []).forEach(function (m) { if (m && m.n) u[m.n] = 1; });
  var P = s.lin && s.lin.P; if (P) for (var k in P) if (P[k] && P[k].n && P[k].st !== 'gone') u[P[k].n] = 1;
  return u;
};

DS.knLordSur = function (s) {
  var h = s && s.chars && s.chars[s.hero], nm = h ? String(h.name || s.name || '') : String((s && s.name) || '');
  var r = DS.knSur(nm.replace(/\s*\d+세$/, '')); if (r) return r;
  if (s && s.lin) {      // 정해 둔 집안의 성 — 공용 난수를 쓰지 않는다 (싸움 · 해마다의 결과가 이 한 번에 흔들리지 않게)
    if (!s.lin.ks || !(S1[s.lin.ks] || S2[s.lin.ks])) { var hs = 7; Array.from(String(s.name || '') + ':' + (s.hero || 0)).forEach(function (ch) { hs = (hs * 31 + ch.charCodeAt(0)) % 1000003; }); var i = 0; s.lin.ks = pickW(function () { i++; return ((hs * (i * 7919 + 1)) % 1000003) / 1000003; }); }
    return s.lin.ks;
  }
  return '김';
};
DS.knSurOfP = function (s, p) {
  if (!p) return '';
  var r = DS.knSur(p.n); if (r) return r;
  if (p.c && s && s.chars && +p.c === +s.hero) return DS.knLordSur(s);
  return DS.knSur(String(p.ttl || '').replace(/\s*\d+세$/, ''));
};

DS.knKid = function (s, hp, sp, sx, rnd) {
  var fa = hp && hp.sx === 'm' ? hp : sp && sp.sx === 'm' ? sp : null, mo = fa === hp ? sp : hp;
  var sur = DS.knSurOfP(s, fa) || DS.knSurOfP(s, mo) || DS.knSurOfP(s, hp) || DS.knRandSur(rnd);
  return DS.knMake(sur, sx, rnd, DS.knUsed(s));
};

DS.knFixed = function (x) { return !!(x && (x.wi || x.cast)); };
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.RISE_K = { hp: 1.3, mp: 1.2, atk: 1.3, def: 1.3, mag: 1.3, res: 1.3 };
DS.RISE_G = 1.22;

var LINE = {
  inf:  { k: 'xinf',  t: ['성벽기사', '철옹공', '불괴왕'], short: '성벽', aura: '#8fc8ff', blurb: '무너지지 않는 성채가 된 방패. 9단에 「불괴의 방진」, 10단에 「성벽 붕괴」를 익힌다.' },
  cav:  { k: 'xcav',  t: ['뇌전기사', '천둥군주', '뇌제'], short: '뇌전', aura: '#ffe27a', blurb: '번개를 끌고 달리는 기병의 왕. 9단에 「천둥 창」, 10단에 「뇌운 질주」를 익힌다.' },
  fly:  { k: 'xfly',  t: ['폭풍기수', '창공군주', '용황'], short: '폭풍', aura: '#9fe8ec', blurb: '폭풍을 타는 용의 기수. 9단에 「용의 포효」, 10단에 「용황의 숨결」을 익힌다.' },
  mar:  { k: 'xmar',  t: ['해일장군', '파도군주', '해신'], short: '해일', aura: '#62d0ee', blurb: '바다를 부리는 장수. 9단에 「소용돌이」, 10단에 「대해일」을 익힌다.' },
  pike: { k: 'xpike', t: ['창벽장군', '만창공', '창성'], short: '창벽', aura: '#b6f0a0', blurb: '창의 숲을 세우는 수문장. 9단에 「창의 숲」, 10단에 「천 갈래 창」을 익힌다.' },
  arc:  { k: 'xarc',  t: ['매눈사수', '신궁', '천궁성'], short: '매눈', aura: '#d8ff9a', blurb: '한 번 본 것은 놓치지 않는 명사수. 9단에 「꿰뚫는 매눈」, 10단에 「천궁 소나기」를 익힌다.' },
  cle:  { k: 'xcle',  t: ['금강권', '무성', '천무신'], short: '금강', aura: '#ffd27a', blurb: '맨손으로 산을 여는 무의 성인. 9단에 「천수권」, 10단에 「천지개벽장」을 익힌다.' },
  mon:  { k: 'xmon',  t: ['성등사', '대성관', '광명성자'], short: '성등', aura: '#fff0a0', blurb: '꺼지지 않는 등불의 성자. 9단에 「빛의 고리」, 10단에 「태양 강림」을 익힌다.' },
  mag:  { k: 'xmag',  t: ['대마도사', '원소왕', '천원현자'], short: '마도', aura: '#c9a8ff', blurb: '세 원소를 한 손에 쥔 대마도사. 9단에 「원소 폭주」, 10단에 「천원 운석」을 익힌다.' },
  sha:  { k: 'xsha',  t: ['사령군주', '명계왕', '불사왕'], short: '사령', aura: '#b6ff5a', blurb: '죽음을 다스리는 불사의 군주. 9단에 「망령 군단」, 10단에 「죽음의 장막」을 익힌다.' }
};
DS.RISE_LINE = LINE;
DS.RISE_OF = {}; for (var c0 in LINE) DS.RISE_OF[c0] = LINE[c0].k;
DS.RISE_BASE = {}; for (var c1 in LINE) DS.RISE_BASE[LINE[c1].k] = c1;

var G = 1;      // 모든 윗길 기술은 화려한 빛(grand)이 덧붙는다 (view.js V.fx)
var SK = {

  xinf_bash:  { name: '성벽 강타', mp: 4, tick: 45, rng: [1, 1], tg: 'enemy', fx: 'shield', ic: 'shieldbash', eff: [{ t: 'dmg', m: 3.0 }, { t: 'gauge', v: -40 }, { t: 'taunt', dur: 8 }, { t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 10, to: 'self' }], desc: '붙은 적을 성벽처럼 쳐 300%, 게이지를 깎고 8초 동안 나를 노리게 한다. 내게 보호막(공격의 80%).' },
  xinf_aegis: { name: '불괴의 방진', mp: 12, tick: 50, tg: 'self', area: 'r2', side: 'ally', fx: 'guard', ic: 'bulwark', eff: [{ t: 'buff', s: 'shd', m: 1.4, stat: 'atk', dur: 15 }, { t: 'buff', s: 'def', p: 30, dur: 15 }, { t: 'taunt', to: 'foe', r: 3, dur: 8 }], desc: '둘레 2칸 아군에게 보호막(공격의 140%)과 방어 +30% (15초). 둘레 3칸 적은 나를 노린다.' },
  xinf_quake: { name: '성벽 붕괴', mp: 16, tick: 60, tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'shieldbash', eff: [{ t: 'dmg', m: 2.2 }, { t: 'knock', n: 1 }, { t: 'gauge', v: -40 }, { t: 'status', s: 'slow', dur: 8 }], desc: '방패로 땅을 내리쳐 둘레 2칸 적에게 220%, 밀어내고 게이지를 깎고 둔화.' },

  xcav_charge:{ name: '뇌전 돌파', mp: 7, tick: 50, tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'charge', eff: [{ t: 'dmg', m: 1.9 }, { t: 'gauge', v: -30 }, { t: 'chain', n: 2, r: 2, m: 0.5 }], desc: '번개를 끌고 직선 5칸을 꿰뚫어 달린다. 190%, 게이지를 깎고 곁의 둘에게 번개(50%).' },
  xcav_bolt:  { name: '천둥 창', mp: 10, tick: 50, rng: [2, 5], tg: 'enemy', leap: true, fx: 'thunder', ic: 'bolt', eff: [{ t: 'dmg', m: 2.4, vs: 'low', vx: 1.4 }, { t: 'chain', n: 3, r: 2, m: 0.6 }], desc: '2~5칸 밖의 적에게 벼락처럼 뛰어들어 240% (체력이 절반 아래면 1.4배), 곁의 셋에게 번개(60%).' },
  xcav_storm: { name: '뇌운 질주', mp: 16, tick: 60, tg: 'dir', len: 7, dash: true, fx: 'thunder', ic: 'charge', eff: [{ t: 'dmg', m: 2.4 }, { t: 'gauge', v: -40 }, { t: 'chain', n: 4, r: 2, m: 0.5 }], desc: '먹구름을 끌고 직선 7칸을 달린다. 길 위의 적에게 240%, 게이지를 깎고 곁의 넷에게 번개(50%).' },

  xfly_dive:  { name: '용의 급강하', mp: 6, tick: 45, rng: [2, 5], tg: 'enemy', leap: true, back: 3, fx: 'dive', ic: 'dive', eff: [{ t: 'dmg', m: 1.9, vs: 'mark', vx: 1.5 }, { t: 'status', s: 'mark', dur: 8, p: 20 }], desc: '2~5칸 밖의 적에게 내리꽂아 190%(표식이 있으면 1.5배), 표식을 남기고 세 칸 날아오른다.' },
  xfly_roar:  { name: '용의 포효', mp: 11, tick: 50, tg: 'self', area: 'r2', side: 'enemy', back: 2, fx: 'wind', ic: 'gust', eff: [{ t: 'dmg', m: 1.8 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'atk', p: -20, dur: 10 }, { t: 'gauge', v: -30 }], desc: '둘레 2칸 적에게 180%, 밀어내고 공격 −20% (10초), 게이지를 깎은 뒤 날아오른다.' },
  xfly_breath:{ name: '용황의 숨결', mp: 16, tick: 60, tg: 'dir', len: 5, fx: 'fire', ic: 'flame', eff: [{ t: 'dmg', m: 2.2, type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 8, p: 3 }, { t: 'status', s: 'mark', dur: 8, p: 20 }], desc: '용이 직선 5칸을 불로 태운다. 220%, 화상과 표식.' },

  xmar_surge: { name: '해일 밀기', mp: 8, tick: 50, tg: 'dir', len: 4, fx: 'water', ic: 'wave', eff: [{ t: 'dmg', m: 1.9, type: 'magic', stat: 'atk' }, { t: 'knock', n: 2 }, { t: 'status', s: 'wet', dur: 14 }], desc: '직선 4칸에 해일 190%, 두 칸 밀어내고 젖게 한다.' },
  xmar_whirl: { name: '소용돌이', mp: 11, tick: 50, rng: [1, 4], tg: 'tile', area: 'r2', fx: 'water', ic: 'hook', eff: [{ t: 'dmg', m: 1.6, type: 'magic', stat: 'atk' }, { t: 'pull', n: 1 }, { t: 'status', s: 'wet', dur: 12 }, { t: 'status', s: 'slow', dur: 8 }], desc: '2칸 반경에 소용돌이 160%, 한 칸 끌어오고 젖게 하며 둔화.' },
  xmar_tsunami:{ name: '대해일', mp: 16, tick: 60, tg: 'dir', len: 6, fx: 'water', ic: 'wave', eff: [{ t: 'dmg', m: 2.4, type: 'magic', stat: 'atk' }, { t: 'knock', n: 2 }, { t: 'status', s: 'wet', dur: 14 }, { t: 'gauge', v: -40 }], desc: '직선 6칸을 덮는 해일 240%, 두 칸 밀어내고 젖게 하며 게이지를 깎는다.' },

  xpike_skewer:{ name: '관통창', mp: 7, tick: 50, tg: 'dir', len: 4, fx: 'thrust', ic: 'skewer', eff: [{ t: 'dmg', m: 2.3, vs: 'slow', vx: 1.4 }, { t: 'status', s: 'slow', dur: 8 }], desc: '직선 4칸을 꿰뚫어 230% (둔화된 적에게 1.4배), 둔화.' },
  xpike_forest:{ name: '창의 숲', mp: 11, tick: 50, tg: 'self', area: 'r2', side: 'enemy', fx: 'brace', ic: 'brace', eff: [{ t: 'dmg', m: 1.9 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'buff', s: 'ctr', p: 80, dur: 12, to: 'self' }], desc: '둘레 2칸에 창을 세운다. 적에게 190%와 둔화, 12초 동안 붙어 때린 적을 80%로 되찌른다.' },
  xpike_lance:{ name: '천 갈래 창', mp: 16, tick: 60, rng: [1, 3], tg: 'tile', area: 'r2', fx: 'thrust', ic: 'pin', eff: [{ t: 'dmg', m: 2.2, vs: 'slow', vx: 1.3 }, { t: 'gauge', v: -30 }, { t: 'status', s: 'slow', dur: 8 }], desc: '2칸 반경에 창끝이 쏟아진다. 220% (둔화된 적에게 1.3배), 게이지를 깎고 둔화.' },

  xarc_mark:  { name: '매눈 표식', mp: 5, tick: 45, rng: [2, 6], tg: 'enemy', fx: 'mark', ic: 'mark', eff: [{ t: 'dmg', m: 1.6 }, { t: 'status', s: 'mark', dur: 14, p: 25 }], desc: '최대 6칸. 160%, 표식(받는 피해 +25%, 14초).' },
  xarc_pierce:{ name: '꿰뚫는 매눈', mp: 10, tick: 50, tg: 'dir', len: 6, fx: 'arrow', ic: 'mark', eff: [{ t: 'dmg', m: 2.4, vs: 'mark', vx: 1.4 }, { t: 'status', s: 'mark', dur: 10, p: 20 }], desc: '직선 6칸을 꿰뚫는 한 발. 240% (표식이 있으면 1.4배), 표식.' },
  xarc_storm: { name: '천궁 소나기', mp: 16, tick: 60, rng: [2, 6], tg: 'tile', area: 'r2', fx: 'arrowRain', ic: 'volley', eff: [{ t: 'dmg', m: 1.9, vs: 'mark', vx: 1.4 }, { t: 'status', s: 'mark', dur: 10, p: 20 }], desc: '2칸 반경에 화살비 190% (표식이 있으면 1.4배), 표식.' },

  xcle_combo: { name: '금강 연환권', mp: 5, tick: 45, rng: [1, 1], tg: 'enemy', fx: 'fist', fist: true, eff: [{ t: 'dmg', m: 0.8 }, { t: 'dmg', m: 0.8 }, { t: 'dmg', m: 0.9 }, { t: 'mend', r: 4, m: 1.6 }], desc: '붙은 적을 세 번 친다. 모두 250%. 4칸 안에서 가장 다친 아군 하나를 회복.' },
  xcle_hands: { name: '천수권', mp: 10, tick: 50, rng: [1, 1], tg: 'enemy', fx: 'fist', fist: true, eff: [{ t: 'dmg', m: 0.5 }, { t: 'dmg', m: 0.5 }, { t: 'dmg', m: 0.5 }, { t: 'dmg', m: 0.5 }, { t: 'dmg', m: 0.5 }, { t: 'dmg', m: 0.6 }, { t: 'gauge', v: -40 }, { t: 'mend', r: 4, m: 1.2 }], desc: '천 개의 손처럼 여섯 번 몰아친다. 모두 310%, 게이지를 깎고 가장 다친 아군을 회복.' },
  xcle_heaven:{ name: '천지개벽장', mp: 16, tick: 60, tg: 'dir', len: 5, fx: 'palm', fist: true, eff: [{ t: 'dmg', m: 2.6, type: 'magic', stat: 'mix' }, { t: 'knock', n: 2 }, { t: 'aura', r: 2, m: 1.2 }], desc: '직선 5칸에 기공 260%, 두 칸 밀어낸다. 둘레 2칸 아군을 회복.' },

  xmon_smite: { name: '성등 치기', mp: 6, tick: 45, rng: [1, 3], tg: 'enemy', fx: 'holy', ic: 'lamp', eff: [{ t: 'dmg', m: 3.0, type: 'holy' }, { t: 'ward', r: 4, m: 1.3 }], desc: '신성 300% (잔상, 짙은 그늘에게 1.5배). 4칸 안 가장 다친 아군에게 보호막.' },
  xmon_halo:  { name: '빛의 고리', mp: 13, tick: 50, tg: 'self', area: 'r2', side: 'ally', fx: 'sanct', ic: 'sanct', eff: [{ t: 'buff', s: 'shd', m: 1.6, dur: 15 }, { t: 'cleanse' }, { t: 'heal', m: 0.8 }], desc: '둘레 2칸 아군에게 빛의 고리. 보호막(마공의 160%, 15초), 상태 이상을 풀고 회복.' },
  xmon_sun:   { name: '태양 강림', mp: 18, tick: 60, rng: [1, 5], tg: 'tile', area: 'r2', fx: 'holy', ic: 'sun', eff: [{ t: 'dmg', m: 2.2, type: 'holy' }, { t: 'ward', r: 4, m: 1.5 }], desc: '2칸 반경에 해가 내려앉는다. 신성 220% (잔상, 짙은 그늘에게 1.5배), 가장 다친 아군에게 보호막.' },

  xmag_bolt:  { name: '연쇄 뇌우', mp: 13, tick: 55, rng: [1, 4], tg: 'enemy', fx: 'thunder', ic: 'bolt', eff: [{ t: 'dmg', m: 1.6, type: 'magic', stat: 'mix', vs: 'wet|slow', vx: 1.5 }, { t: 'chain', n: 3, r: 2, m: 0.8, type: 'magic', stat: 'mix', vs: 'wet|slow', vx: 1.5 }], desc: '번개 160%, 2칸 안의 셋에게 옮겨 간다(80%). 얼거나 젖은 적에게 1.5배.' },
  xmag_prism: { name: '원소 폭주', mp: 14, tick: 55, rng: [1, 4], tg: 'tile', area: 'r2', fx: 'fire', ic: 'flame', eff: [{ t: 'dmg', m: 1.5, type: 'magic', vs: 'burn', vx: 1.3 }, { t: 'status', s: 'burn', dur: 8, p: 2 }, { t: 'status', s: 'slow', dur: 8 }], desc: '불과 얼음이 2칸 반경에 함께 터진다. 150% (화상 입은 적에게 1.3배), 화상과 둔화.' },
  xmag_nova:  { name: '천원 운석', mp: 20, tick: 65, rng: [2, 6], tg: 'tile', area: 'r2', fx: 'meteor', ic: 'meteor', eff: [{ t: 'dmg', m: 2.3, type: 'magic', vs: 'burn', vx: 1.3 }, { t: 'status', s: 'burn', dur: 8, p: 3 }, { t: 'gauge', v: -30 }], desc: '2칸 반경에 큰 운석 230% (화상 입은 적에게 1.3배), 화상과 게이지 깎기.' },

  xsha_drain: { name: '영혼 흡수', mp: 6, tick: 45, rng: [1, 3], tg: 'enemy', fx: 'dark', ic: 'drain', eff: [{ t: 'dmg', m: 2.0, type: 'magic', share: 0.8 }], desc: '흑마법 200%. 준 피해의 80%로 가장 다친 아군을 고친다.' },
  xsha_legion:{ name: '망령 군단', mp: 14, tick: 55, cd: 16, tg: 'self', fx: 'dark', ic: 'skull', ai: 'summon', cap: 4, eff: [{ t: 'summon', type: 'm_skeleton', n: 2, dur: 40, k: 0.95, ka: 1.25, kh: 1.3, kd: 1.5 }], desc: '40초 동안 싸울 망령 병사 둘을 부른다 (넷까지).' },
  xsha_doom:  { name: '죽음의 장막', mp: 18, tick: 60, rng: [1, 5], tg: 'tile', area: 'r2', fx: 'poison', ic: 'plague', eff: [{ t: 'dmg', m: 1.8, type: 'magic', vs: 'curse', vx: 1.4 }, { t: 'status', s: 'poison', dur: 12, p: 4 }, { t: 'buff', s: 'def', p: -25, dur: 12 }], desc: '2칸 반경에 죽음의 장막 180% (저주받은 적에게 1.4배), 강한 중독, 방어 −25%.' }
};
var KIT = { inf: ['inf_bash', 'xinf_bash'], cav: ['cav_charge', 'xcav_charge'], fly: ['fly_dive', 'xfly_dive'], mar: ['mar_surge', 'xmar_surge'], pike: ['pike_skewer', 'xpike_skewer'],
  arc: ['arc_mark', 'xarc_mark'], cle: ['cle_combo', 'xcle_combo'], mon: ['mon_smite', 'xmon_smite'], mag: ['mag_bolt', 'xmag_bolt'], sha: ['sha_drain', 'xsha_drain'] };
var SIG = { inf: ['xinf_aegis', 'xinf_quake'], cav: ['xcav_bolt', 'xcav_storm'], fly: ['xfly_roar', 'xfly_breath'], mar: ['xmar_whirl', 'xmar_tsunami'], pike: ['xpike_forest', 'xpike_lance'],
  arc: ['xarc_pierce', 'xarc_storm'], cle: ['xcle_hands', 'xcle_heaven'], mon: ['xmon_halo', 'xmon_sun'], mag: ['xmag_prism', 'xmag_nova'], sha: ['xsha_legion', 'xsha_doom'] };
DS.RISE_SIG = SIG; DS.RISE_KIT = KIT;
for (var sk in SK) { SK[sk].grand = G; SK[sk].rise = 1; DS.SKILLS[sk] = SK[sk]; }

var UX = {
  u_bastion: { name: '천년 성벽', tick: 40, tg: 'self', area: 'r2', side: 'ally', fx: 'guard', ic: 'bulwark', eff: [{ t: 'buff', s: 'def', p: 70, dur: 16 }, { t: 'buff', s: 'shd', m: 2.2, stat: 'atk', dur: 16 }, { t: 'taunt', to: 'foe', r: 4, dur: 10 }], fl: '해 뜰 때까지는 선다. 천 년째 서 있다.', desc: '둘레 2칸 아군의 방어 +70%, 보호막(공격의 220%, 16초). 둘레 4칸 적은 나를 노린다.' },
  u_ram:     { name: '성문 파쇄', tick: 40, rng: [1, 1], tg: 'enemy', fx: 'shield', ic: 'shieldbash', eff: [{ t: 'dmg', m: 4.4 }, { t: 'gauge', v: -80 }, { t: 'knock', n: 3 }], fl: '문은 두 번 안 두드린다.', desc: '붙은 적 하나에 440%, 게이지를 크게 깎고 3칸 밀어낸다.' },
  u_riposte: { name: '강철 회오리', tick: 40, tg: 'self', area: 'r2', side: 'enemy', fx: 'wind', ic: 'gust', eff: [{ t: 'dmg', m: 2.5 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'ctr', p: 120, dur: 12, to: 'self' }], fl: '둘러싸였나. 잘됐다. 한 번에 돈다.', desc: '둘레 2칸 모든 적에게 250%, 밀어낸다. 12초 동안 붙어 때린 적을 120%로 되친다.' },
  u_goldrush:{ name: '뇌광 돌격', tick: 40, tg: 'dir', len: 8, dash: true, fx: 'thunder', ic: 'charge', eff: [{ t: 'dmg', m: 3.4 }, { t: 'gauge', v: -60 }, { t: 'chain', n: 3, r: 2, m: 0.6 }], fl: '길이 없으면 낸다. 통행료는 안 받는다.', desc: '직선 8칸을 번개처럼 꿰뚫는다. 340%, 게이지를 깎고 곁의 셋에게 번개.' },
  u_stampede:{ name: '천둥 말발굽', tick: 40, tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'hoof', eff: [{ t: 'dmg', m: 2.4 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'buff', s: 'quick', p: 40, dur: 12, to: 'self' }], fl: '말굽마다 천둥이 친다. 수리비는 저쪽이 낸다.', desc: '둘레 2칸 적에게 240%와 둔화. 12초 동안 내 행동 소모 −40%.' },
  u_debt:    { name: '벼락 빚잔치', tick: 40, rng: [1, 5], tg: 'enemy', leap: true, fx: 'thunder', ic: 'hunt', eff: [{ t: 'dmg', m: 3.6, drain: 0.5, vs: 'low', vx: 1.6 }], fl: '빚은 벼락으로 갚는다. 이자까지.', desc: '5칸 안의 적에게 벼락처럼 달려들어 360%, 체력이 절반 아래면 1.6배. 준 피해의 절반만큼 회복.' },
  u_stoop:   { name: '천공 낙하', tick: 40, rng: [2, 7], tg: 'enemy', leap: true, back: 4, fx: 'dive', ic: 'dive', eff: [{ t: 'dmg', m: 4.0, vs: 'mark', vx: 1.6 }], fl: '내가 더 높은 데 있어. 지금은 훨씬.', desc: '2~7칸 밖의 적에게 내리꽂아 400%(표식이 있으면 1.6배), 네 칸 날아오른다.' },
  u_gale:    { name: '태풍의 눈', tick: 40, rng: [1, 5], tg: 'tile', area: 'r2', fx: 'wind', ic: 'gust', eff: [{ t: 'dmg', m: 2.3 }, { t: 'knock', n: 1 }, { t: 'status', s: 'mark', dur: 12, p: 25 }], fl: '느낌이 좋아. 너희한테는 안 좋고.', desc: '2칸 반경에 230%, 밀어내고 표식(+25%)을 남긴다.' },
  u_canopy:  { name: '용익의 그늘', tick: 40, tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'haste', eff: [{ t: 'buff', s: 'quick', p: 45, dur: 16 }, { t: 'gauge', v: 50 }, { t: 'buff', s: 'shd', m: 1.3, stat: 'atk', dur: 12 }], fl: '날개 밑으로 모여. 발이 가벼워질 거야.', desc: '모든 아군의 행동 소모 −45% (16초), 게이지 +50, 보호막(공격의 130%).' },
  u_landing: { name: '거대 해일', tick: 40, tg: 'dir', len: 7, dash: true, fx: 'water', ic: 'wave', eff: [{ t: 'dmg', m: 3.0, type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 14 }, { t: 'gauge', v: -50 }], fl: '악! 바다째 상륙한다는 것이다!', desc: '해일을 타고 직선 7칸을 달린다. 300%, 젖게 하고 게이지를 깎는다.' },
  u_warcry:  { name: '바다의 함성', tick: 40, tg: 'self', area: 'all', side: 'ally', fx: 'buffRed', ic: 'horn', eff: [{ t: 'buff', s: 'atk', p: 35, dur: 16 }, { t: 'gauge', v: 50 }, { t: 'cleanse' }, { t: 'buff', s: 'shd', m: 0.6, stat: 'atk', dur: 12 }], fl: '악! 기합이 파도를 이긴다는 것이다!', desc: '모든 아군의 공격 +35% (16초), 게이지 +50, 상태 이상을 털고 보호막.' },
  u_moor:    { name: '심해의 닻', tick: 40, rng: [1, 4], tg: 'tile', area: 'r2', fx: 'hook', ic: 'hook', eff: [{ t: 'dmg', m: 2.6 }, { t: 'pull', n: 1 }, { t: 'status', s: 'slow', dur: 12 }], fl: '닻이 물면 안 놓는다. 이게 짜세다!', desc: '2칸 반경에 260%, 한 칸 끌어오고 오래 묶는다.' },
  u_crossbar:{ name: '빗장 관통', tick: 40, tg: 'dir', len: 6, fx: 'thrust', ic: 'skewer', eff: [{ t: 'dmg', m: 3.2, vs: 'slow', vx: 1.4 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'gauge', v: -50 }], fl: '한 줄에 꿰어 문을 건다.', desc: '직선 6칸을 꿰뚫어 320%(둔화된 적에게 1.4배), 둔화와 게이지 깎기.' },
  u_feast:   { name: '잔치의 끝장', tick: 40, tg: 'self', area: 'r2', side: 'enemy', fx: 'thrust', ic: 'pin', eff: [{ t: 'dmg', m: 2.1 }, { t: 'buff', s: 'atk', p: -40, dur: 14 }, { t: 'status', s: 'slow', dur: 10 }], fl: '잔치는 끝났다. 창이 대답한다.', desc: '둘레 2칸 적에게 210%, 공격 −40% (14초)와 둔화.' },
  u_gatekeep:{ name: '철문 수문장', tick: 40, tg: 'self', area: 'r2', side: 'ally', fx: 'brace', ic: 'brace', eff: [{ t: 'buff', s: 'def', p: 55, dur: 18 }, { t: 'buff', s: 'atk', p: 30, dur: 18 }, { t: 'buff', s: 'ctr', p: 90, dur: 18 }], fl: '교대는 없다. 그래서 안 비킨다.', desc: '둘레 2칸 아군의 방어 +55%, 공격 +30%, 붙어 때린 적을 90%로 되찌른다 (18초).' },
  u_oneshot: { name: '일격필살', tick: 40, rng: [2, 9], tg: 'enemy', fx: 'mark', ic: 'mark', eff: [{ t: 'dmg', m: 4.6, vs: 'mark', vx: 1.5 }], fl: '한 대면 된다고 했지.', desc: '최대 9칸. 적 하나에 460%, 표식이 있으면 1.5배.' },
  u_deluge:  { name: '하늘 가르는 비', tick: 40, rng: [2, 6], tg: 'tile', area: 'r2', fx: 'arrowRain', ic: 'volley', eff: [{ t: 'dmg', m: 2.1 }, { t: 'status', s: 'mark', dur: 12, p: 25 }], fl: '하늘이 화살로 갈라진다. 우산은 소용없어.', desc: '2칸 반경에 화살 210%, 맞은 적 모두에게 표식(+25%).' },
  u_three:   { name: '다섯 갈래 화살', tick: 40, tg: 'multi', n: 5, area: 'single', fx: 'arrow', ic: 'retreat', eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'mark', dur: 10, p: 20 }, { t: 'status', s: 'slow', dur: 6 }], fl: '시위 하나에 화살 다섯. 실망도 다섯 배.', desc: '적 다섯에게 220%, 표식과 둔화.' },
  u_flurry:  { name: '백만권', tick: 40, rng: [1, 1], tg: 'enemy', fx: 'fist', fist: true, eff: [{ t: 'dmg', m: 0.7 }, { t: 'dmg', m: 0.7 }, { t: 'dmg', m: 0.7 }, { t: 'dmg', m: 0.7 }, { t: 'dmg', m: 0.7 }, { t: 'dmg', m: 0.8, drain: 0.3 }, { t: 'gauge', v: -60 }], fl: '진료가 좀 길어져요. 백만 번쯤이요.', desc: '붙은 적 하나에 여섯 번 몰아쳐 모두 430%, 게이지를 크게 깎는다. 마지막 한 방의 피해 일부만큼 회복.' },
  u_stance:  { name: '금강부동', tick: 40, tg: 'self', side: 'ally', fx: 'chi', fist: true, eff: [{ t: 'buff', s: 'def', p: 70, dur: 16 }, { t: 'buff', s: 'ctr', p: 120, dur: 16 }, { t: 'aura', r: 2, m: 2.2 }], fl: '금강은 안 깨져요. 깨는 쪽이에요.', desc: '16초 동안 자기 방어 +70%, 붙어서 때린 적을 120%로 되친다. 둘레 2칸 아군을 크게 회복.' },
  u_palm:    { name: '파천장', tick: 40, tg: 'dir', len: 6, fx: 'palm', fist: true, eff: [{ t: 'dmg', m: 3.2, type: 'magic', stat: 'mix' }, { t: 'knock', n: 2 }, { t: 'aura', r: 2, m: 1.2 }], fl: '손바닥 하나로 하늘을 열어요. 조금 따끔해요.', desc: '직선 6칸에 기공 320%, 2칸 밀어낸다. 둘레 2칸 아군을 회복.' },
  u_lampdance:{ name: '성화의 춤', tick: 40, tg: 'dir', len: 6, fx: 'fire', ic: 'lamp', eff: [{ t: 'dmg', m: 3.0, type: 'holy' }, { t: 'status', s: 'burn', dur: 10, p: 3 }, { t: 'ward', r: 4, m: 2.2 }], fl: '성화를 들고 춥니다. 장남의 춤입니다.', desc: '직선 6칸에 신성 300%와 화상 (잔상, 짙은 그늘에게 1.5배). 가장 다친 아군에게 큰 보호막.' },
  u_lantern: { name: '천 개의 등불', tick: 40, tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'haste', eff: [{ t: 'buff', s: 'quick', p: 45, dur: 20 }, { t: 'buff', s: 'shd', m: 1.4, dur: 16 }], fl: '등불 천 개. 하나도 꺼뜨리지 않았습니다.', desc: '모든 아군의 행동 소모 −45% (20초), 보호막(마공의 140%).' },
  u_sunrise: { name: '해돋이', tick: 40, tg: 'self', area: 'r2', side: 'enemy', fx: 'holy', ic: 'sun', eff: [{ t: 'dmg', m: 2.5, type: 'holy' }, { t: 'cleanse', to: 'ally', r: 3 }, { t: 'buff', s: 'shd', m: 1.2, dur: 14, to: 'ally', r: 3 }], fl: '어둠이 걷히고 해가 뜹니다. 마음을 불태우십시오.', desc: '둘레 2칸 적에게 신성 250%. 둘레 3칸 아군의 상태 이상을 풀고 보호막.' },
  u_skyfire: { name: '유성우', tick: 40, rng: [2, 6], tg: 'tile', area: 'r2', fx: 'meteor', ic: 'meteor', eff: [{ t: 'dmg', m: 2.8, type: 'magic' }, { t: 'status', s: 'burn', dur: 12, p: 4 }], fl: '별이 다 떨어져요. 이것도 책에 나와요.', desc: '2칸 반경에 유성 280%, 긴 화상.' },
  u_spellbook:{ name: '금단의 주문', tick: 40, rng: [1, 6], tg: 'enemy', fx: 'thunder', ic: 'bolt', eff: [{ t: 'dmg', m: 3.6, type: 'magic', stat: 'mix', vs: 'wet|slow', vx: 1.4 }, { t: 'chain', n: 5, r: 2, m: 0.7, type: 'magic', stat: 'mix', vs: 'wet|slow', vx: 1.4 }], fl: '책 맨 끝장의 주문. 읽지 말라고 적혀 있었어요.', desc: '적 하나에 뇌격 360%, 곁의 다섯에게 옮겨 간다(70%). 얼거나 젖은 적에게 1.4배.' },
  u_icejail: { name: '영겁의 서리', tick: 40, rng: [1, 5], tg: 'tile', area: 'r2', fx: 'frost', ic: 'frost', eff: [{ t: 'dmg', m: 1.9, type: 'magic', vs: 'burn', vx: 1.4 }, { t: 'status', s: 'slow', dur: 14 }, { t: 'gauge', v: -60 }], fl: '시간도 얼려요. 반납 기한은 못 얼렸어요.', desc: '2칸 반경에 190%(화상 입은 적에게 1.4배), 긴 둔화, 게이지를 크게 깎는다.' },
  u_newmoon: { name: '불사의 군단', tick: 40, tg: 'self', fx: 'dark', ic: 'skull', ai: 'summon', cap: 5, eff: [{ t: 'summon', type: 'm_skeleton', n: 5, dur: 35, k: 1.0, ka: 1.3, kh: 1.35, kd: 1.5 }], fl: '집안 어른들이 다 오셨다. 명절이군.', desc: '35초 동안 싸울 불사 병사 다섯을 부른다.' },
  u_violet:  { name: '명계의 장막', tick: 40, rng: [1, 5], tg: 'tile', area: 'r2', fx: 'poison', ic: 'plague', eff: [{ t: 'dmg', m: 1.7, type: 'magic' }, { t: 'status', s: 'poison', dur: 14, p: 6 }, { t: 'buff', s: 'def', p: -30, dur: 14 }], fl: '장막 너머는 명계다. 아늑하지.', desc: '2칸 반경에 피해와 아주 강한 중독, 방어 −30% (14초).' },
  u_supper:  { name: '망자의 만찬', tick: 40, tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'drain', eff: [{ t: 'dmg', m: 2.1, type: 'magic', share: 0.8 }], fl: '산 자의 생기로 차린 만찬. 식구는 많을수록 좋다.', desc: '둘레 2칸 적에게 흑마법 210%. 준 피해의 80%로 가장 다친 아군들을 고친다.' },

  u_steady:  { name: '한결같이', tick: 40, tg: 'self', side: 'ally', fx: 'buffRed', eff: [{ t: 'buff', s: 'atk', p: 55, dur: 16 }, { t: 'buff', s: 'def', p: 40, dur: 16 }, { t: 'gauge', v: 60 }, { t: 'cleanse' }], fl: '어제처럼 했다. 내일도 그럴 것이다.', desc: '자기 공격 +55%, 방어 +40% (16초), 게이지 +60. 상태 이상을 털어 낸다.' },
  u_rally:   { name: '내가 사는 날', tick: 40, tg: 'self', area: 'r2', side: 'ally', fx: 'buffRed', eff: [{ t: 'buff', s: 'atk', p: 40, dur: 16 }, { t: 'buff', s: 'quick', p: 20, dur: 16 }, { t: 'gauge', v: 40 }], fl: '이기면 내가 산다. 그러니 이기자.', desc: '둘레 2칸 아군의 공격 +40%, 행동 소모 −20% (16초), 게이지 +40.' },
  u_live:    { name: '꼭 살아서 간다', tick: 40, tg: 'self', side: 'ally', fx: 'heal', eff: [{ t: 'heal', m: 3.4 }, { t: 'buff', s: 'def', p: 80, dur: 12 }, { t: 'cleanse' }], fl: '무서운 건 그대로다. 그래도 살아서 간다.', desc: '자기 체력을 크게 회복, 방어 +80% (12초). 상태 이상을 털어 낸다.' },
  u_show:    { name: '똑똑히 봐 둬라', tick: 40, tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', eff: [{ t: 'dmg', m: 3.1 }, { t: 'taunt', to: 'foe', r: 3, dur: 8 }], fl: '이번엔 큰소리가 아니다.', desc: '둘레 모든 적에게 310%. 둘레 3칸 적은 8초 동안 나를 노린다.' },
  u_silent:  { name: '말없이 깊게', tick: 40, rng: [1, 2], tg: 'enemy', fx: 'slash', eff: [{ t: 'dmg', m: 4.2 }, { t: 'status', s: 'mark', dur: 12, p: 30 }], fl: '……', desc: '적 하나에 420%. 표식을 남긴다 (받는 피해 +30%, 12초).' },
  u_cover:   { name: '끝까지 곁에', tick: 40, tg: 'self', area: 'r2', side: 'ally', fx: 'heal', eff: [{ t: 'heal', m: 1.9 }, { t: 'buff', s: 'def', p: 40, dur: 14 }, { t: 'cleanse' }], fl: '끝까지 옆에 있겠다.', desc: '둘레 2칸 아군을 크게 회복, 방어 +40% (14초). 상태 이상을 풀어 준다.' }
};
DS.ULT_UP = {}; DS.ULT_BASE = {}; DS.ULTX = {};
for (var u0 in UX) { var id = 'ux_' + u0.slice(2), X = UX[u0], B = DS.ULTS[u0]; if (!B) continue; X.mp = 0; X.ult = true; X.grand = 1; X.rise = 1; X.of = u0; X.up = B.cls; if (B.pk) X.pk = B.pk; DS.SKILLS[id] = X; DS.ULTX[id] = X; DS.ULT_UP[u0] = id; DS.ULT_BASE[id] = u0; }
DS.ultUp = function (id, L) { return id && L > 70 && DS.ULT_UP[id] ? DS.ULT_UP[id] : id; };      // 8단(L71)부터 윗길 필살기
DS.ultBaseOf = function (id) { return id && DS.ULT_BASE[id] ? DS.ULT_BASE[id] : id; };

function r1(v) { return Math.round(v * 100) / 100; }
for (var cls in LINE) {
  var C = DS.CLASSES[cls], Ln = LINE[cls]; if (!C) continue;
  var base = {}, grow = {};
  for (var st in C.base) { var g = C.grow[st] * DS.RISE_G, v70 = C.base[st] + C.grow[st] * 69; grow[st] = r1(g); base[st] = r1(v70 * (DS.RISE_K[st] || 1.3) - grow[st] * 70); }
  var X2 = { name: Ln.t[0], short: Ln.short, rise: cls, start: 8, kind: C.kind, mt: C.mt, master: true, tiers: Ln.t.slice(), base: base, grow: grow, spd: C.spd + 1, mv: C.mv, rng: C.rng.slice(), atk: C.atk, dtype: C.dtype,
    skills: [[SIG[cls][1], 10], [SIG[cls][0], 9], [KIT[cls][1], 8]], merc: C.merc, aura: Ln.aura, kit: {}, blurb: Ln.blurb };
  X2.kit[KIT[cls][0]] = KIT[cls][1];
  ['passive', 'basic', 'martial', 'tags'].forEach(function (k) { if (C[k] != null) X2[k] = C[k] instanceof Array ? C[k].slice() : C[k]; });
  DS.CLASSES[Ln.k] = X2;
  DS.CLS_GEAR[Ln.k] = DS.CLS_GEAR[cls];
  if (DS.GEAR_ALSO && DS.GEAR_ALSO[cls]) DS.GEAR_ALSO[Ln.k] = DS.GEAR_ALSO[cls];
  DS.FLAG[Ln.k] = DS.FLAG[cls];
  if (DS.ORDER && DS.ORDER[cls]) DS.ORDER[Ln.k] = DS.ORDER[cls];
}

DS.OLD_MASTER = { bm: 'inf', tm: 'mar', mm: 'cle' };
DS.oldMasterBase = function (cls, hs) { var F = DS.CLASSES[cls] && DS.FAMILY[DS.CLASSES[cls].fam]; if (!DS.OLD_MASTER[cls]) return cls; return F && hs && F.members.indexOf(hs) >= 0 ? hs : DS.OLD_MASTER[cls]; };

var OLD9 = ['bm_drive', 'bm_charge', 'tm_hunt', 'tm_gale', 'mm_star', 'mm_grace'], OLD10 = ['bm_tempest', 'bm_storm', 'tm_squall', 'tm_rain', 'mm_sun', 'mm_dawn'];
for (var c2 in SIG) { var M = DS.SK_OLD[c2] = DS.SK_OLD[c2] || {}; OLD9.forEach(function (k) { M[k] = SIG[c2][0]; }); OLD10.forEach(function (k) { M[k] = SIG[c2][1]; }); }
['bm', 'tm', 'mm'].forEach(function (m) { var b = DS.OLD_MASTER[m], M2 = DS.SK_OLD[m] = DS.SK_OLD[m] || {}; OLD9.forEach(function (k) { M2[k] = SIG[b][0]; }); OLD10.forEach(function (k) { M2[k] = SIG[b][1]; }); });
OLD9.forEach(function (k) { DS.SK_OLD._[k] = SIG.inf[0]; }); OLD10.forEach(function (k) { DS.SK_OLD._[k] = SIG.inf[1]; });

for (var ux in DS.ULT_BASE) DS.SK_ALIAS[ux] = DS.ULT_BASE[ux];
})();

;document.getElementById('firstLight').parts++;
