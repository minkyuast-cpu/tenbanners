// 전민 — 11단 「초월」 내용 (다): 짝 61~90. 틀은 src/asc.js 머리말.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.ascAdd; if (!A) return;

A('cav+mar+sha', {
  t: '엘도라도',
  fl: '온 거리가 금으로 덮였다는 전설의 황금 도시.',
  role: ['cav', 'mar', 'sha'],
  lean: 'atk',
  sk: '황금 물결 질주',
  ul: '금빛 벼락 고리',
  ulfl: '악! 반짝이는 건 전부 금이라는 것이다!',
  say: '금빛 길을 따라오너라. 끝에 내가 있다.',
  fx: 'water', ufx: 'thunder', ic: 'wave', uic: 'bolt',
  lk: { k: 'horse', head: 'crown', body: 'armor', wpn: 'trident', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#e8b830', q: '#7a4a10', m: '#fff0a0', b: '#ffd700', Y: '#ffe066', mc: '#c8a040', mm: '#fff2b0', horn: 0 }
});

A('cav+mon+pike', {
  t: '센추리온',
  fl: '병사 백 명을 이끄는 붉은 깃털 투구의 지휘관.',
  role: ['pike', 'mon', 'cav'],
  lean: 'def',
  sk: '백 명 십자창',
  ul: '독수리 깃발 돌격',
  ulfl: '깃발을 따르라! 한 줄로 뚫는다!',
  say: '백 명이 하나처럼. 대열 맞춰!',
  fx: 'holy', ufx: 'charge', ic: 'skewer', uic: 'charge',
  lk: { k: 'horse', head: 'plume', body: 'armor', wpn: 'spear', sh: 1, wing: 0, cape: 1, scarf: 0, a: '#b8302a', q: '#6a1410', m: '#d8d0c0', b: '#e0b040', Y: '#ffcf70', mc: '#8a6040', mm: '#3a2a20', horn: 0 }
});

A('cav+mon+sha', {
  t: '블랙마켓',
  fl: '몰래 사고파는 밤 장터, 없는 물건이 없다.',
  role: ['cav', 'sha', 'mon'],
  lean: 'res',
  sk: '뒷골목 밀수 질주',
  ul: '암시장 떨이 번개',
  ulfl: '오늘만 떨이! 번개는 덤으로 드린다!',
  say: '쉿. 값만 맞으면 뭐든 구해 드리죠.',
  fx: 'dark', ufx: 'thunder', ic: 'drain', uic: 'hex',
  lk: { k: 'horse', head: 'darkhood', body: 'robe', wpn: 'kunai', sh: 0, wing: 0, cape: 1, scarf: 1, a: '#2a2a34', q: '#4a1a4a', m: '#9a9aa8', b: '#c89a30', Y: '#7a3aa0', mc: '#1a1a20', mm: '#5a4a60', horn: 0 }
});

A('cav+pike+sha', {
  t: '미노타우로스',
  fl: '끝없는 미궁 깊은 곳에 사는 황소 머리 괴물.',
  role: ['sha', 'pike', 'cav'],
  lean: 'atk',
  sk: '미궁 뿔찌르기',
  ul: '황소 미궁 돌진',
  ulfl: '음머어! 미궁에서 나갈 길은 없다!',
  say: '길을 잃었나? 여기가 막다른 끝이다.',
  fx: 'thrust', ufx: 'charge', ic: 'horn', uic: 'charge',
  lk: { k: 'human', head: 'horned', body: 'armor', wpn: 'axe', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#6a3a20', q: '#3a1a10', m: '#a0a0a0', b: '#c04020', Y: '#c03020' }
});

A('cle+fly+inf', {
  t: '아틀라스',
  fl: '온 하늘을 두 어깨에 지고 버티는 거인.',
  role: ['inf', 'cle', 'fly'],
  lean: 'def',
  sk: '하늘 기둥 장풍',
  ul: '하늘 내려놓기',
  ulfl: '잠깐 내려놓겠다. 무거우니 비켜라!',
  say: '하늘이 무겁다고? 나한텐 딱 좋다.',
  fx: 'palm', ufx: 'quake', ic: 'brace', uic: 'dive',
  lk: { k: 'human', head: 'band', body: 'gi', wpn: 'fists', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#8a7a5a', q: '#4a5a7a', m: '#c0b090', b: '#6a8ac0', Y: '#9ab8ff' }
});

A('cle+fly+mag', {
  t: '텔레포터',
  fl: '눈 깜짝할 사이에 어디든 나타나는 공간 술사.',
  role: ['cle', 'mag', 'fly'],
  lean: 'atk',
  sk: '순간이동 연타',
  ul: '공간 접기 낙하',
  ulfl: '여기? 아니, 벌써 네 머리 위다!',
  say: '거리는 숫자일 뿐. 바로 갑니다.',
  fx: 'fist', ufx: 'dive', ic: 'haste', uic: 'star',
  lk: { k: 'human', head: 'wizhat', body: 'robe', wpn: 'gaunt', sh: 0, wing: 1, cape: 0, scarf: 0, a: '#5a3ac0', q: '#2a1a6a', m: '#d0d0ff', b: '#40e0ff', Y: '#a070ff' }
});

A('cle+fly+mar', {
  t: '메갈로돈',
  fl: '옛 바다를 휘젓던, 버스보다 큰 상어.',
  role: ['fly', 'cle', 'mar'],
  lean: 'hp',
  sk: '바다 밑 물어뜯기',
  ul: '옛 상어 물보라',
  ulfl: '악! 이 바다는 내 밥상이라는 것이다!',
  say: '피 냄새가 난다. 배고프다.',
  fx: 'dive', ufx: 'water', ic: 'hook', uic: 'wave',
  lk: { k: 'dragon', head: 'bald', body: 'tunic', wpn: 'trident', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#3a5a70', q: '#1a2a40', m: '#e8f0f0', b: '#80a0b0', Y: '#4ab0d0', mc: '#5a7a90', mm: '#dfe8ee', horn: 0 }
});

A('cle+fly+mon', {
  t: '지니',
  fl: '낡은 램프를 문지르면 연기와 함께 나오는 정령.',
  role: ['cle', 'fly', 'mon'],
  lean: 'res',
  sk: '소원 세 주먹',
  ul: '램프 속 회오리',
  ulfl: '소원은 하나! 너희를 날려 버리는 것!',
  say: '주인님, 소원을 말씀하세요. 셋까지만.',
  fx: 'fist', ufx: 'wind', ic: 'lamp', uic: 'gust',
  lk: { k: 'human', head: 'knot', body: 'gi', wpn: 'fists', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#3a80e0', q: '#a02a80', m: '#ffd84a', b: '#ffcc33', Y: '#70c8ff' }
});

A('cle+fly+pike', {
  t: '장승',
  fl: '마을 어귀에서 눈을 부릅뜨고 나쁜 것을 막는 나무 지킴이.',
  role: ['pike', 'cle', 'fly'],
  lean: 'res',
  sk: '장승 눈 부릅뜨기',
  ul: '나무 장승 쿵',
  ulfl: '마을 지킴이가 내려간다. 쿵!',
  say: '여기서부터는 우리 마을이다.',
  fx: 'palm', ufx: 'quake', ic: 'ward', uic: 'dive',
  lk: { k: 'human', head: 'mask', body: 'robe', wpn: 'halberd', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#8a5a2a', q: '#c03a2a', m: '#5a3a1a', b: '#2a2a2a', Y: '#e0a050' }
});

A('cle+fly+sha', {
  t: '콘도르',
  fl: '높은 산 위를 맴도는, 날개가 가장 큰 새.',
  role: ['cle', 'sha', 'fly'],
  lean: 'res',
  sk: '썩은 고기 쪼기',
  ul: '안데스 그림자 낙하',
  ulfl: '빙글빙글 돌다가 한 번에 내려간다!',
  say: '기다리는 건 자신 있다. 아주 오래.',
  fx: 'poison', ufx: 'dive', ic: 'drain', uic: 'dive',
  lk: { k: 'hawk', head: 'bald', body: 'tunic', wpn: 'gaunt', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#2a2a2a', q: '#f0f0f0', m: '#c08060', b: '#e0dcd0', Y: '#8a4a8a', mc: '#222226', mm: '#f2f2f2', horn: 0 }
});

A('cle+inf+mag', {
  t: '바실리스크',
  fl: '눈만 마주쳐도 돌이 된다는 뱀들의 왕.',
  role: ['mag', 'cle', 'inf'],
  lean: 'mag',
  sk: '돌이 되는 눈빛',
  ul: '독불 뱀 숨결',
  ulfl: '내 눈을 봐라. 그리고 타올라라!',
  say: '눈을 감는 게 좋을 거다. 쉬익.',
  fx: 'curse', ufx: 'fire', ic: 'hex', uic: 'flame',
  lk: { k: 'human', head: 'hood', body: 'robe', wpn: 'wand', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#3a8a3a', q: '#1a4a2a', m: '#c0e040', b: '#e0d040', Y: '#a0ff40' }
});

A('cle+inf+mar', {
  t: '커맨더',
  fl: '맨 앞에 서서 모두를 이끄는 해병 지휘관.',
  role: ['mar', 'cle', 'inf'],
  lean: 'hp',
  sk: '전열 호령',
  ul: '전군 물대포',
  ulfl: '악! 전원 돌격하라는 것이다!',
  say: '지금부터 내 말이 곧 작전이다.',
  fx: 'palm', ufx: 'water', ic: 'horn', uic: 'wave',
  lk: { k: 'human', head: 'tricorn', body: 'tunic', wpn: 'sword', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#1a3a7a', q: '#c02a2a', m: '#e0e0e0', b: '#e8c040', Y: '#5a8aff' }
});

A('cle+inf+mon', {
  t: '해치',
  fl: '옳고 그름을 가려 나쁜 이를 뿔로 받는 상상의 짐승.',
  role: ['inf', 'cle', 'mon'],
  lean: 'def',
  sk: '옳고 그름 가르기',
  ul: '정의의 외뿔',
  ulfl: '나쁜 놈은 이리 와라. 뿔 맛 좀 봐라!',
  say: '거짓말은 안 통한다. 냄새로 안다.',
  fx: 'palm', ufx: 'guard', ic: 'sanct', uic: 'horn',
  lk: { k: 'human', head: 'horned', body: 'armor', wpn: 'mace', sh: 1, wing: 0, cape: 0, scarf: 0, a: '#e0b030', q: '#2a8a5a', m: '#f0e0a0', b: '#3ac080', Y: '#80ffb0' }
});

A('cle+inf+pike', {
  t: '센티넬',
  fl: '밤에도 눈을 감지 않는 성문 앞 파수꾼.',
  role: ['inf', 'pike', 'cle'],
  lean: 'hp',
  sk: '보초 창 돌리기',
  ul: '잠 안 자는 연타',
  ulfl: '여기는 못 지나간다. 한 발짝도!',
  say: '보초 이상 없음. 다가오면 찌른다.',
  fx: 'thrust', ufx: 'fist', ic: 'pin', uic: 'shieldbash',
  lk: { k: 'human', head: 'helm', body: 'armor', wpn: 'halberd', sh: 1, wing: 0, cape: 0, scarf: 0, a: '#7a8a9a', q: '#3a4a5a', m: '#e0e8f0', b: '#4ac0e0', Y: '#a0e0ff' }
});

A('cle+inf+sha', {
  t: '언데드',
  fl: '쓰러져도 쓰러져도 다시 일어나는 뼈 전사.',
  role: ['inf', 'cle', 'sha'],
  lean: 'hp',
  sk: '무덤 흙 장풍',
  ul: '죽지 않는 뼈 방패',
  ulfl: '이미 죽었다. 또 죽을 일은 없다!',
  say: '뼈마디가 쑤신다. 싸울 날씨다.',
  fx: 'dark', ufx: 'shield', ic: 'skull', uic: 'bulwark',
  lk: { k: 'human', head: 'skull', body: 'bones', wpn: 'sword', sh: 1, wing: 0, cape: 0, scarf: 0, a: '#d8d0b8', q: '#3a3a2a', m: '#7a7a6a', b: '#5a8a4a', Y: '#70ff90' }
});

A('cle+mag+mar', {
  t: '나이아가라',
  fl: '천둥소리를 내며 쏟아지는 어마어마한 폭포.',
  role: ['mar', 'cle', 'mag'],
  lean: 'mag',
  sk: '폭포 물줄기 장풍',
  ul: '거대 폭포 쏟기',
  ulfl: '악! 물은 위에서 아래로 떨어진다는 것이다!',
  say: '무지개가 떴다. 이제 쏟아진다.',
  fx: 'chi', ufx: 'water', ic: 'gust', uic: 'wave',
  lk: { k: 'human', head: 'veil', body: 'robe', wpn: 'staff', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#4ab0e0', q: '#1a5a8a', m: '#e0f8ff', b: '#f0f8ff', Y: '#a0e8ff' }
});

A('cle+mag+mon', {
  t: '이프리트',
  fl: '사막 모래 속 불길에서 태어난 불의 정령.',
  role: ['cle', 'mag', 'mon'],
  lean: 'atk',
  sk: '불덩이 네 주먹',
  ul: '사막 불폭풍',
  ulfl: '모래도 녹는다. 너도 녹아라!',
  say: '덥다고? 이제 시작이다.',
  fx: 'fist', ufx: 'fire', ic: 'flame', uic: 'sun',
  lk: { k: 'human', head: 'orc', body: 'gi', wpn: 'fists', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#e04a1a', q: '#7a1a0a', m: '#ffb040', b: '#ffe060', Y: '#ff7a20' }
});

A('cle+mag+pike', {
  t: '알카트라즈',
  fl: '아무도 빠져나가지 못한다던 바다 위 감옥섬.',
  role: ['pike', 'cle', 'mag'],
  lean: 'def',
  sk: '쇠창살 솟구치기',
  ul: '탈출 불가 감옥섬',
  ulfl: '여기 들어오면 나가는 문은 없다.',
  say: '점호 시간이다. 한 명도 빠짐없이.',
  fx: 'thrust', ufx: 'ward', ic: 'skewer', uic: 'ward',
  lk: { k: 'human', head: 'band', body: 'tunic', wpn: 'club', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#5a6070', q: '#e8e8e8', m: '#3a3a40', b: '#f0c020', Y: '#6a7a90' }
});

A('cle+mag+sha', {
  t: '판도라',
  fl: '열지 말라던 상자를 끝내 열어 버린 소녀.',
  role: ['mag', 'sha', 'cle'],
  lean: 'mag',
  sk: '상자 틈 검은 연기',
  ul: '상자 뚜껑 활짝',
  ulfl: '그래도 상자 바닥엔 희망이 남았다.',
  say: '딱 한 번만 열어 볼게요. 딱 한 번만.',
  fx: 'dark', ufx: 'fire', ic: 'plague', uic: 'star',
  lk: { k: 'human', head: 'tiara', body: 'robe', wpn: 'orb', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#c04a8a', q: '#4a1a4a', m: '#f0d080', b: '#ffd0f0', Y: '#ff60c0' }
});

A('cle+mar+mon', {
  t: '호라이즌',
  fl: '하늘과 바다가 맞닿는 저 먼 끝줄.',
  role: ['cle', 'mar', 'mon'],
  lean: 'res',
  sk: '수평선 물주먹',
  ul: '저 끝 해돋이',
  ulfl: '하늘과 바다 사이, 다 끌어당긴다!',
  say: '저 끝까지 가 보자. 끝이 있다면.',
  fx: 'water', ufx: 'buffGold', ic: 'wave', uic: 'sun',
  lk: { k: 'human', head: 'circlet', body: 'gi', wpn: 'beads', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#f0a040', q: '#2a6ab0', m: '#fff0c0', b: '#ffe080', Y: '#ffb860' }
});

A('cle+mar+pike', {
  t: '스카우트',
  fl: '누구보다 먼저 가서 길을 살피는 날쌘 척후병.',
  role: ['mar', 'pike', 'cle'],
  lean: 'atk',
  sk: '앞길 정찰 찌르기',
  ul: '물길 열기 연타',
  ulfl: '악! 길은 내가 먼저 뚫는다는 것이다!',
  say: '앞은 안전합니다. 아마도요.',
  fx: 'thrust', ufx: 'kick', ic: 'mark', uic: 'fist',
  lk: { k: 'human', head: 'hood', body: 'tunic', wpn: 'spear', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#5a7a3a', q: '#3a4a2a', m: '#c0c0a0', b: '#a0c060', Y: '#c8f080' }
});

A('cle+mar+sha', {
  t: '셈퍼파이',
  fl: '늘 충성, 죽어서도 전우를 버리지 않는 해병.',
  role: ['cle', 'sha', 'mar'],
  lean: 'hp',
  sk: '언제나 충성 주먹',
  ul: '전우 다시 부르기',
  ulfl: '악! 해병은 죽어도 해병이라는 것이다!',
  say: '전우를 두고 가지 않는다. 절대.',
  fx: 'dark', ufx: 'palm', ic: 'fist', uic: 'skull',
  lk: { k: 'human', head: 'bandage', body: 'gi', wpn: 'fists', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#2a4a2a', q: '#c02020', m: '#d0c080', b: '#ffd040', Y: '#8a3ab0' }
});

A('cle+mon+pike', {
  t: '빅벤',
  fl: '한 시간마다 종을 울려 때를 알리는 큰 시계탑.',
  role: ['cle', 'pike', 'mon'],
  lean: 'res',
  sk: '시곗바늘 연타',
  ul: '정각 종소리',
  ulfl: '뎅! 뎅! 정각이다, 모두 멈춰라!',
  say: '시간 맞춰 왔습니다. 한 치도 늦지 않게.',
  fx: 'fist', ufx: 'chi', ic: 'pin', uic: 'lamp',
  lk: { k: 'human', head: 'mitre', body: 'armor', wpn: 'halberd', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#b89060', q: '#2a3a5a', m: '#e8d8a0', b: '#d4af37', Y: '#f0e0a0' }
});

A('cle+mon+sha', {
  t: '오르페우스',
  fl: '노래로 저승의 문까지 열었다는 수금 악사.',
  role: ['mon', 'cle', 'sha'],
  lean: 'res',
  sk: '저승 수금 가락',
  ul: '돌아보지 않는 노래',
  ulfl: '뒤는 보지 않는다. 노래만 부른다.',
  say: '한 곡 들려 드리죠. 끝까지 들으세요.',
  fx: 'dark', ufx: 'holy', ic: 'skull', uic: 'star',
  lk: { k: 'human', head: 'circlet', body: 'robe', wpn: 'staff', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#f0e8d0', q: '#5a3a8a', m: '#ffd060', b: '#e0c060', Y: '#c8a0ff' }
});

A('cle+pike+sha', {
  t: '체크메이트',
  fl: '체스판 위 마지막 한 수, 왕이 갈 곳이 없다.',
  role: ['sha', 'cle', 'pike'],
  lean: 'mag',
  sk: '포위 장군 부르기',
  ul: '외통수 십자',
  ulfl: '장군이다. 이제 갈 곳은 없다.',
  say: '다음 한 수면 끝납니다. 체크.',
  fx: 'mark', ufx: 'dark', ic: 'mark', uic: 'skewer',
  lk: { k: 'human', head: 'crown', body: 'robe', wpn: 'sstaff', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#1a1a1a', q: '#f4f4f4', m: '#c0c0c0', b: '#e8e8e8', Y: '#9a6ad0' }
});

A('fly+inf+mag', {
  t: '스트라이크',
  fl: '하늘에서 딱 한 곳만 노려 때리는 하늘의 저격수.',
  role: ['inf', 'mag', 'fly'],
  lean: 'atk',
  sk: '폭격 불바다',
  ul: '하늘 정밀 타격',
  ulfl: '목표 확인. 지금 내리꽂는다!',
  say: '좌표 받았다. 바로 날아간다.',
  fx: 'fire', ufx: 'meteor', ic: 'flame', uic: 'meteor',
  lk: { k: 'dragon', head: 'helm', body: 'armor', wpn: 'gsword', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#c03a2a', q: '#3a3a3a', m: '#ff9a40', b: '#ffc040', Y: '#ff5a2a', mc: '#a02a1a', mm: '#ffb070', horn: 1 }
});

A('fly+inf+mar', {
  t: '뱅가드',
  fl: '누구보다 먼저 적진에 뛰어드는 선봉대.',
  role: ['fly', 'inf', 'mar'],
  lean: 'hp',
  sk: '맨 앞 낙하',
  ul: '선봉 깃발 바람',
  ulfl: '악! 선봉은 뒤를 보지 않는다는 것이다!',
  say: '제일 먼저 가겠습니다. 따라오십시오.',
  fx: 'dive', ufx: 'wind', ic: 'shieldbash', uic: 'gust',
  lk: { k: 'peg', head: 'plume', body: 'armor', wpn: 'sword', sh: 1, wing: 0, cape: 0, scarf: 0, a: '#e0e0e8', q: '#2a5ac0', m: '#f8f8ff', b: '#3a8aff', Y: '#9ad0ff', mc: '#f0f0f8', mm: '#a0c8ff', horn: 0 }
});

A('fly+inf+mon', {
  t: '마에스트로',
  fl: '손끝 하나로 모든 소리를 다스리는 지휘자.',
  role: ['inf', 'fly', 'mon'],
  lean: 'res',
  sk: '지휘봉 바람결',
  ul: '마지막 악장',
  ulfl: '모두 숨죽여라. 이제 절정이다!',
  say: '자, 첫 박자부터 갑니다. 하나, 둘.',
  fx: 'wind', ufx: 'cover', ic: 'haste', uic: 'bulwark',
  lk: { k: 'human', head: 'knot', body: 'tunic', wpn: 'wand', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#1a1a2a', q: '#c02a3a', m: '#f0f0f0', b: '#ffd060', Y: '#ffe8a0' }
});

A('fly+inf+pike', {
  t: '시타델',
  fl: '높은 언덕 위 가장 단단한 마지막 요새.',
  role: ['pike', 'fly', 'inf'],
  lean: 'def',
  sk: '성벽 창 숲',
  ul: '끝까지 버티는 요새',
  ulfl: '성문은 열리지 않는다. 절대로.',
  say: '성벽에 올라라. 창을 세워라.',
  fx: 'brace', ufx: 'thrust', ic: 'bulwark', uic: 'brace',
  lk: { k: 'dragon', head: 'plume', body: 'armor', wpn: 'halberd', sh: 1, wing: 0, cape: 0, scarf: 0, a: '#6a6a60', q: '#3a3a5a', m: '#d8d8c8', b: '#b8a070', Y: '#e0d8b0', mc: '#7a7a70', mm: '#a8a090', horn: 1 }
});

A('fly+inf+sha', {
  t: '아리랑',
  fl: '고개를 넘으며 부르는 우리 겨레의 오랜 노래.',
  role: ['inf', 'sha', 'fly'],
  lean: 'hp',
  sk: '고개 넘는 가락',
  ul: '열두 고개 넘기',
  ulfl: '아리랑 아라리요, 같이 넘자!',
  say: '함께 부르면 고개도 낮아진다.',
  fx: 'healDark', ufx: 'dive', ic: 'lamp', uic: 'dive',
  lk: { k: 'hawk', head: 'veil', body: 'robe', wpn: 'beads', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#f4f0e8', q: '#2a6a8a', m: '#c8a060', b: '#d04050', Y: '#ffd0e0', mc: '#f8f8f8', mm: '#202020', horn: 0 }
});

})();
