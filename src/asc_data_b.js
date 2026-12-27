// 전민 — 11단 「초월」 내용 (나): 짝 31~60. 틀은 src/asc.js 머리말.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.ascAdd; if (!A) return;
A('arc+mar+mon', {
  t: '북극성의사도',
  fl: '별 하나 없는 밤에도 배들을 고향으로 이끄는 길잡이.',
  role: ['mon', 'arc', 'mar'],
  lean: 'res',
  sk: '별빛 닻줄',
  ul: '붙박이별 빛살',
  ulfl: '내가 북쪽이다. 길 잃지 마라!',
  say: '어디서든 나를 보면 집에 갈 수 있어.',
  fx: 'hook', ufx: 'holy', ic: 'hook', uic: 'star',
  lk: { k: 'human', head: 'circlet', body: 'robe', wpn: 'lbow', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#dfe8ff', q: '#1c2a5a', m: '#cfd8e8', b: '#fff4a8', Y: '#bcd6ff' }
});
A('arc+mar+pike', {
  t: '삼지창해황',
  fl: '세 갈래 창을 들어 바다와 강과 비를 다스리는 황제.',
  role: ['pike', 'arc', 'mar'],
  lean: 'atk',
  sk: '세 갈래 물기둥',
  ul: '삼지창 해일',
  ulfl: '세 갈래가 바다를 가른다!',
  say: '창끝이 셋이면 빠져나갈 틈도 없다.',
  fx: 'thrust', ufx: 'water', ic: 'skewer', uic: 'wave',
  lk: { k: 'human', head: 'crown', body: 'armor', wpn: 'trident', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#2a8a9a', q: '#0f3d55', m: '#d9c27a', b: '#7ff0e0', Y: '#3ac0d8' }
});
A('arc+mar+sha', {
  t: '망령선장',
  fl: '물속에 가라앉은 함대를 거느리고 육지를 지나는 선장.',
  role: ['mar', 'sha', 'arc'],
  lean: 'mag',
  sk: '유령의 걸음',
  ul: '망자들의 함대',
  ulfl: '뒤를 봐. 아니, 거기 말고.',
  say: '나를 잡으려면 먼저 나를 봐야지.',
  fx: 'dark', ufx: 'water', ic: 'drain', uic: 'skull',
  lk: { k: 'human', head: 'mask', body: 'robe', wpn: 'bow', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#e8ecf2', q: '#2a2f3a', m: '#9aa4b8', b: '#b0c8ff', Y: '#8a7cff' }
});
A('arc+mon+pike', {
  t: '만월신궁',
  fl: '초승달로 활을 깎아 보름달을 쏘아 올리는 명궁.',
  role: ['mon', 'pike', 'arc'],
  lean: 'res',
  sk: '달무리 둘러치기',
  ul: '은빛 보름 화살',
  ulfl: '보름달이 떴다. 숨을 데는 없다!',
  say: '오늘은 보름이야. 내가 가장 밝은 날.',
  fx: 'mark', ufx: 'holy', ic: 'mark', uic: 'volley',
  lk: { k: 'human', head: 'tiara', body: 'robe', wpn: 'spear', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#c8d0e8', q: '#3a3f78', m: '#e8eaf5', b: '#fff2c0', Y: '#d8e0ff' }
});
A('arc+mon+sha', {
  t: '천등귀왕',
  fl: '길 잃은 넋이 하나 돌아올 때마다 호박등을 켜는 귀왕.',
  role: ['arc', 'sha', 'mon'],
  lean: 'mag',
  sk: '호박등 넋불',
  ul: '천 개의 혼불',
  ulfl: '불을 밝혀라! 오늘은 모두 집에 간다!',
  say: '딱 한 등만 더 켜면 다 돌아와.',
  fx: 'dark', ufx: 'arrowRain', ic: 'lamp', uic: 'flame',
  lk: { k: 'human', head: 'goblin', body: 'tunic', wpn: 'bow', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#ff8a1e', q: '#2a5a1a', m: '#5a3a1a', b: '#ffd23a', Y: '#ffa040' }
});
A('arc+pike+sha', {
  t: '흉조의군주',
  fl: '밤마다 까마귀 떼를 풀어 황금 들판을 검게 물들이는 허수아비.',
  role: ['pike', 'arc', 'sha'],
  lean: 'hp',
  sk: '일어선 짚단',
  ul: '까마귀의 들판',
  ulfl: '까악! 이 밭에 들어온 건 너희다!',
  say: '낮엔 서 있고, 밤엔 걷는다.',
  fx: 'curse', ufx: 'mark', ic: 'hex', uic: 'ward',
  lk: { k: 'human', head: 'bandage', body: 'tunic', wpn: 'trident', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#d8b04a', q: '#6a4a2a', m: '#8a8a8a', b: '#3a2a1a', Y: '#7a5ac0' }
});
A('cav+cle+fly', {
  t: '폭풍의화신',
  fl: '들판을 휩쓸며 모든 것을 하늘로 감아올리는 바람.',
  role: ['cle', 'fly', 'cav'],
  lean: 'atk',
  sk: '회오리 네 바퀴',
  ul: '깔때기 돌풍',
  ulfl: '빨려 들어가면 못 나온다!',
  say: '바람 분다. 날아가기 싫으면 엎드려.',
  fx: 'wind', ufx: 'charge', ic: 'gust', uic: 'haste',
  lk: { k: 'hawk', head: 'band', body: 'gi', wpn: 'fists', sh: 0, wing: 2, cape: 0, scarf: 1, a: '#a8c8d0', q: '#4a6a78', m: '#e0e8ee', b: '#ffffff', Y: '#b8f0ff', mc: '#6a7a88', mm: '#d0e0ea', horn: 0 }
});
A('cav+cle+inf', {
  t: '금강수호신',
  fl: '등 뒤에 한 사람이라도 남아 있으면 무릎을 굽히지 않는 수호신.',
  role: ['inf', 'cle', 'cav'],
  lean: 'def',
  sk: '금강장',
  ul: '모두 내 뒤로',
  ulfl: '내 뒤에 있으면 아무도 못 다친다!',
  say: '걱정 마. 내가 앞에 선다.',
  fx: 'palm', ufx: 'cover', ic: 'bulwark', uic: 'cover',
  lk: { k: 'horse', head: 'helm', body: 'armor', wpn: 'sword', sh: 1, wing: 0, cape: 1, scarf: 0, a: '#4a7ac8', q: '#1a2a5a', m: '#d8dde8', b: '#ffd54a', Y: '#8ab8ff', mc: '#f0ece0', mm: '#c8b890', horn: 0 }
});
A('cav+cle+mag', {
  t: '황금연금왕',
  fl: '황금을 만드는 비법으로 적의 갑옷을 녹이는 연금술의 달인.',
  role: ['cle', 'mag', 'cav'],
  lean: 'mag',
  sk: '현자의 네 방울',
  ul: '황금의 용광로',
  ulfl: '이 물약 한 방울이면 갑옷도 녹는다!',
  say: '조금만 섞으면 돼. 펑 하고 터지기 전에.',
  fx: 'fire', ufx: 'poison', ic: 'flame', uic: 'plague',
  lk: { k: 'horse', head: 'wizhat', body: 'robe', wpn: 'orb', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#3aa060', q: '#5a2a7a', m: '#c8a050', b: '#ffdc60', Y: '#7aff9a', mc: '#8a5a3a', mm: '#3a2a1a', horn: 0 }
});
A('cav+cle+mar', {
  t: '황금사자왕',
  fl: '맨손으로 열두 시련을 이겨 내고 사자 가죽을 두른 왕.',
  role: ['cle', 'mar', 'cav'],
  lean: 'hp',
  sk: '열두 시련',
  ul: '사자왕의 돌격',
  ulfl: '악! 힘이면 다 된다는 것이다!',
  say: '무거운 거 있으면 다 가져와.',
  fx: 'fist', ufx: 'charge', ic: 'fist', uic: 'charge',
  lk: { k: 'human', head: 'circlet', body: 'tunic', wpn: 'club', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#c88a4a', q: '#8a5a20', m: '#7a5a3a', b: '#ffcc66', Y: '#ffb040' }
});
A('cav+cle+mon', {
  t: '천뢰무신',
  fl: '다친 전우 앞에 뛰어들어 여섯 번의 발차기로 벼락을 부른다.',
  role: ['cav', 'mon', 'cle'],
  lean: 'res',
  sk: '성광돌파',
  ul: '천뢰육연각',
  ulfl: '발끝에서 천둥이 여섯 번 울린다!',
  say: '다친 사람은 내 뒤로. 길은 내가 연다.',
  fx: 'holy', ufx: 'kick', ic: 'hoof', uic: 'bolt',
  lk: { k: 'horse', head: 'knot', body: 'tunic', wpn: 'bow', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#b07a4a', q: '#3a6a3a', m: '#c0b090', b: '#e8d8a0', Y: '#a0ffb0', mc: '#8a5a30', mm: '#3a2410', horn: 0 }
});
A('cav+cle+pike', {
  t: '천문수호장',
  fl: '하늘과 땅 사이에 놓인 마지막 문을 지키는 무장.',
  role: ['pike', 'cle', 'cav'],
  lean: 'def',
  sk: '천문 호령',
  ul: '닫히는 하늘문',
  ulfl: '이 문을 넘을 자, 앞으로 나와라!',
  say: '하늘로 가는 길? 내 등 뒤에 있지.',
  fx: 'palm', ufx: 'guard', ic: 'ward', uic: 'brace',
  lk: { k: 'horse', head: 'plume', body: 'armor', wpn: 'halberd', sh: 1, wing: 0, cape: 1, scarf: 0, a: '#6a6a78', q: '#7a1a1a', m: '#c8ccd8', b: '#d8a83a', Y: '#ffe08a', mc: '#3a3a40', mm: '#1a1a1a', horn: 0 }
});
A('cav+cle+sha', {
  t: '망자의검성',
  fl: '죽어서도 칼을 놓지 않은 검은 기사.',
  role: ['cav', 'sha', 'cle'],
  lean: 'atk',
  sk: '해골말 돌진',
  ul: '사령육참',
  ulfl: '살아 있는 것은 모두 멈춰라!',
  say: '나는 이미 죽었다. 그래서 겁도 없다.',
  fx: 'dark', ufx: 'slash', ic: 'drain', uic: 'skull',
  lk: { k: 'horse', head: 'skull', body: 'armor', wpn: 'gsword', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#2a2a34', q: '#3a0a2a', m: '#9ab0b8', b: '#6aff9a', Y: '#4aff8a', mc: '#1a1a1a', mm: '#6aff9a', horn: 0 }
});
A('cav+fly+inf', {
  t: '천하대원수',
  fl: '하늘과 땅의 모든 군대를 한 손으로 지휘하는 장수.',
  role: ['inf', 'fly', 'cav'],
  lean: 'def',
  sk: '군기 휘두르기',
  ul: '전군 돌격 명령',
  ulfl: '전군, 내 깃발을 따라라!',
  say: '오늘부터 이 땅은 내 깃발 아래다.',
  fx: 'buffRed', ufx: 'charge', ic: 'horn', uic: 'shieldbash',
  lk: { k: 'horse', head: 'orc', body: 'armor', wpn: 'axe', sh: 1, wing: 0, cape: 1, scarf: 0, a: '#8a2a1a', q: '#3a1a10', m: '#a8a8a8', b: '#e8b040', Y: '#ff5a3a', mc: '#2a1a14', mm: '#8a2a1a', horn: 0 }
});
A('cav+fly+mag', {
  t: '혜성의기사',
  fl: '말꼬리에 붙은 불꽃으로 밤하늘을 가르는 기사.',
  role: ['fly', 'mag', 'cav'],
  lean: 'mag',
  sk: '꼬리불 낙하',
  ul: '하늘 긴 꼬리',
  ulfl: '소원 빌 틈도 없을 거야!',
  say: '다음에 언제 올지는 나도 몰라.',
  fx: 'meteor', ufx: 'charge', ic: 'meteor', uic: 'star',
  lk: { k: 'peg', head: 'hood', body: 'robe', wpn: 'wand', sh: 0, wing: 2, cape: 1, scarf: 0, a: '#3a4ab8', q: '#1a1a4a', m: '#e0e8ff', b: '#ffe27a', Y: '#7ad8ff', mc: '#e8f0ff', mm: '#8ad0ff', horn: 1 }
});
A('cav+fly+mar', {
  t: '야천의암살자',
  fl: '달이 구름 뒤에 숨는 순간 적진을 가로지르는 하늘의 자객.',
  role: ['fly', 'mar', 'cav'],
  lean: 'atk',
  sk: '검은 날개 기습',
  ul: '달 없는 밤',
  ulfl: '악! 들킨 적은 한 번도 없다는 것이다!',
  say: '조용히 들어가서 조용히 끝낸다.',
  fx: 'dive', ufx: 'thrust', ic: 'dive', uic: 'pin',
  lk: { k: 'hawk', head: 'band', body: 'tunic', wpn: 'kunai', sh: 0, wing: 2, cape: 0, scarf: 1, a: '#4a5a3a', q: '#2a3020', m: '#5a5a5a', b: '#c8b060', Y: '#9aff6a', mc: '#5a4a3a', mm: '#3a3020', horn: 0 }
});
A('cav+fly+mon', {
  t: '태양신기사',
  fl: '태양이 내뿜는 불꽃을 타고 적진을 달리는 빛의 기사.',
  role: ['cav', 'mon', 'fly'],
  lean: 'mag',
  sk: '번쩍 햇불 질주',
  ul: '눈부신 섬광탄',
  ulfl: '눈 감아! 늦었으면 어쩔 수 없고!',
  say: '너무 밝아서 미안. 원래 이래.',
  fx: 'holy', ufx: 'thunder', ic: 'sun', uic: 'lamp',
  lk: { k: 'peg', head: 'crown', body: 'robe', wpn: 'staff', sh: 0, wing: 2, cape: 1, scarf: 0, a: '#ffb020', q: '#c84a10', m: '#fff0b0', b: '#ffffff', Y: '#ffe040', mc: '#fff4d0', mm: '#ffb040', horn: 0 }
});
A('cav+fly+pike', {
  t: '금익창황',
  fl: '금빛 날개를 접고 먹구름을 뚫어 적진에 창을 꽂는 기사.',
  role: ['cav', 'fly', 'pike'],
  lean: 'atk',
  sk: '금빛 돌풍',
  ul: '낙뢰십자창',
  ulfl: '창끝에 벼락을 싣는다!',
  say: '내 그림자가 보이면 벌써 늦었다.',
  fx: 'wind', ufx: 'thunder', ic: 'hunt', uic: 'skewer',
  lk: { k: 'hawk', head: 'helm', body: 'armor', wpn: 'spear', sh: 0, wing: 2, cape: 0, scarf: 0, a: '#b07838', q: '#5a3a1a', m: '#d0d0d8', b: '#f0f0f0', Y: '#ffd27a', mc: '#8a5a2a', mm: '#f4f0e8', horn: 0 }
});
A('cav+fly+sha', {
  t: '악몽의지배자',
  fl: '잠든 사람의 꿈속을 달리는 검은 불꽃 말.',
  role: ['fly', 'cav', 'sha'],
  lean: 'hp',
  sk: '잠결 말발굽',
  ul: '깨지 않는 밤',
  ulfl: '깨어나도 꿈이다. 소리쳐 봐!',
  say: '눈 감아. 이제부터 내 시간이다.',
  fx: 'curse', ufx: 'dark', ic: 'hoof', uic: 'hex',
  lk: { k: 'peg', head: 'darkhood', body: 'robe', wpn: 'sstaff', sh: 0, wing: 2, cape: 1, scarf: 0, a: '#1a1a2a', q: '#3a0a4a', m: '#6a6a8a', b: '#ff3a8a', Y: '#a03aff', mc: '#120a18', mm: '#ff4a2a', horn: 1 }
});
A('cav+inf+mag', {
  t: '강철파괴신',
  fl: '성벽을 마주치면 한층 더 속도를 내는 강철의 화신.',
  role: ['cav', 'inf', 'mag'],
  lean: 'def',
  sk: '강철 들이받기',
  ul: '대폭주',
  ulfl: '비켜! 브레이크는 없다!',
  say: '나는 안 멈춘다. 비키는 건 너희다.',
  fx: 'charge', ufx: 'quake', ic: 'charge', uic: 'bolt',
  lk: { k: 'horse', head: 'mask', body: 'armor', wpn: 'mace', sh: 1, wing: 0, cape: 0, scarf: 0, a: '#5a5a62', q: '#3a3a42', m: '#e07a2a', b: '#ffb030', Y: '#ff7a20', mc: '#4a4a52', mm: '#2a2a30', horn: 1 }
});
A('cav+inf+mar', {
  t: '태산거신',
  fl: '산보다 크고 바위보다 단단한 옛 거인.',
  role: ['inf', 'mar', 'cav'],
  lean: 'hp',
  sk: '태산진각',
  ul: '천지개벽',
  ulfl: '악! 하늘도 내가 들고 있다는 것이다!',
  say: '작아서 안 보였다. 미안하다.',
  fx: 'quake', ufx: 'brace', ic: 'wave', uic: 'bulwark',
  lk: { k: 'human', head: 'bald', body: 'armor', wpn: 'gaunt', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#8a7a6a', q: '#4a3a2a', m: '#b8a890', b: '#e0c890', Y: '#c0a070' }
});
A('cav+inf+mon', {
  t: '승전의성기사',
  fl: '패색이 짙을수록 가장 먼저 승리의 잔을 드는 기사.',
  role: ['mon', 'inf', 'cav'],
  lean: 'hp',
  sk: '황금 잔의 섬광',
  ul: '승리의 축배',
  ulfl: '약속했지? 오늘은 다 같이 건배다!',
  say: '잔은 셋 다 채워 놔. 내가 데려올 테니.',
  fx: 'buffGold', ufx: 'heal', ic: 'star', uic: 'sanct',
  lk: { k: 'horse', head: 'plume', body: 'armor', wpn: 'orb', sh: 1, wing: 0, cape: 1, scarf: 0, a: '#f0d870', q: '#7a1a3a', m: '#fff6d0', b: '#ffffff', Y: '#ffe890', mc: '#f8f4e8', mm: '#e8c860', horn: 0 }
});
A('cav+inf+pike', {
  t: '대지분쇄왕',
  fl: '말을 달려 성벽을 허물고 도끼창을 내려쳐 땅을 가르는 왕.',
  role: ['cav', 'pike', 'inf'],
  lean: 'atk',
  sk: '성벽 가르기',
  ul: '대지 붕괴',
  ulfl: '성벽 아래 땅부터 뒤집는다!',
  say: '이 성, 문이 어디였지? 아, 이제 여기네.',
  fx: 'thrust', ufx: 'quake', ic: 'shieldbash', uic: 'brace',
  lk: { k: 'horse', head: 'knot', body: 'armor', wpn: 'halberd', sh: 1, wing: 0, cape: 0, scarf: 0, a: '#f0b020', q: '#3a3a3a', m: '#9a9aa0', b: '#2a2a2a', Y: '#ffcc30', mc: '#6a5030', mm: '#2a1a10', horn: 0 }
});
A('cav+inf+sha', {
  t: '함락의마왕',
  fl: '목마 한 필에 군세를 감춰 철옹성을 무너뜨린 책략가.',
  role: ['sha', 'cav', 'inf'],
  lean: 'hp',
  sk: '목마의 복병',
  ul: '성문이 열린 밤',
  ulfl: '선물 고마웠지? 이제 열어 볼까!',
  say: '쉿. 다들 숨 참아. 곧 문이 열린다.',
  fx: 'thunder', ufx: 'poison', ic: 'cover', uic: 'drain',
  lk: { k: 'horse', head: 'darkhood', body: 'tunic', wpn: 'kunai', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#8a5a2a', q: '#5a3a1a', m: '#b0b0b0', b: '#d8b878', Y: '#7a4aa0', mc: '#a0703a', mm: '#5a3a1a', horn: 0 }
});
A('cav+mag+mar', {
  t: '사막폭풍왕',
  fl: '모래폭풍을 휘파람으로 불러 모으는 유목민의 왕.',
  role: ['cav', 'mar', 'mag'],
  lean: 'mag',
  sk: '초원 바람 질주',
  ul: '모래폭풍 몰이',
  ulfl: '바람이 부는 쪽이 우리 집이다!',
  say: '오늘 밤은 어디서 잘까? 저쪽 진영 어때?',
  fx: 'wind', ufx: 'thunder', ic: 'haste', uic: 'gust',
  lk: { k: 'horse', head: 'band', body: 'tunic', wpn: 'lbow', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#c8783a', q: '#2a6a8a', m: '#a08060', b: '#e8d0a0', Y: '#ffd090', mc: '#9a6a3a', mm: '#2a1a10', horn: 0 }
});
A('cav+mag+mon', {
  t: '신검의창조자',
  fl: '신들의 무기를 벼리고 부러진 전설의 검을 다시 잇는 장인.',
  role: ['mon', 'mag', 'cav'],
  lean: 'mag',
  sk: '불꽃의 망치',
  ul: '신검의 탄생',
  ulfl: '검이 운다. 이제 꺼낼 때다!',
  say: '대충은 없다. 다시 두드린다.',
  fx: 'fire', ufx: 'buffGold', ic: 'flame', uic: 'star',
  lk: { k: 'horse', head: 'knot', body: 'tunic', wpn: 'mace', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#8a4a2a', q: '#3a2a20', m: '#d0d0d0', b: '#ffb040', Y: '#ff8030', mc: '#5a4030', mm: '#1a1410', horn: 0 }
});
A('cav+mag+pike', {
  t: '지축의파괴신',
  fl: '성벽보다 높은 어깨로 산맥을 밀어내는 거대한 짐승.',
  role: ['pike', 'mag', 'cav'],
  lean: 'atk',
  sk: '땅울림 엄니',
  ul: '대지진군',
  ulfl: '쿵! 쿵! 땅이 내 발에 운다!',
  say: '작은 것들은 밟히기 전에 비켜라.',
  fx: 'quake', ufx: 'charge', ic: 'horn', uic: 'hoof',
  lk: { k: 'horse', head: 'orc', body: 'armor', wpn: 'spear', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#6a5a3a', q: '#3a2a1a', m: '#e8e0c8', b: '#a08050', Y: '#c06a2a', mc: '#5a4a3a', mm: '#2a2018', horn: 1 }
});
A('cav+mag+sha', {
  t: '환영마황',
  fl: '사막 한복판에 유령 도시를 통째로 불러내는 환술사.',
  role: ['mag', 'cav', 'sha'],
  lean: 'mag',
  sk: '사막의 신기루',
  ul: '타오르는 아지랑이',
  ulfl: '가까이 와 봐. 아무것도 없을걸?',
  say: '내가 보여? 그건 내가 아니야.',
  fx: 'buffBlue', ufx: 'fire', ic: 'retreat', uic: 'sun',
  lk: { k: 'horse', head: 'veil', body: 'robe', wpn: 'wand', sh: 0, wing: 0, cape: 1, scarf: 1, a: '#e8c890', q: '#c8608a', m: '#f0e0b0', b: '#8ae8ff', Y: '#ffb0e0', mc: '#e0c090', mm: '#c89060', horn: 0 }
});
A('cav+mar+mon', {
  t: '북해의패왕',
  fl: '뿔 투구 쓰고 큰 배로 바다를 건너온 뱃사람.',
  role: ['mon', 'mar', 'cav'],
  lean: 'hp',
  sk: '뱃머리 박치기',
  ul: '용머리배 상륙',
  ulfl: '악! 노를 저어라! 해변이 보인다는 것이다!',
  say: '배 대라! 오늘은 육지 구경이다!',
  fx: 'water', ufx: 'holy', ic: 'shieldbash', uic: 'horn',
  lk: { k: 'human', head: 'horned', body: 'armor', wpn: 'axe', sh: 1, wing: 0, cape: 1, scarf: 0, a: '#7a5a3a', q: '#2a5a8a', m: '#c0c4cc', b: '#e8c050', Y: '#8ad0ff' }
});
A('cav+mar+pike', {
  t: '초원의창왕',
  fl: '강을 건너는 동안 창끝의 이슬 한 방울도 놓치지 않는 기마 무사.',
  role: ['mar', 'pike', 'cav'],
  lean: 'def',
  sk: '휘파람 창끝',
  ul: '강물 건너 돌격',
  ulfl: '말아, 달려라! 강물쯤이야!',
  say: '말 위가 내 집이다. 내려올 일 없다.',
  fx: 'thrust', ufx: 'water', ic: 'pin', uic: 'charge',
  lk: { k: 'horse', head: 'hood', body: 'tunic', wpn: 'sword', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#8a1a2a', q: '#2a2a3a', m: '#d8d8e0', b: '#e8c060', Y: '#ff7a6a', mc: '#3a2418', mm: '#120c08', horn: 0 }
});
})();
