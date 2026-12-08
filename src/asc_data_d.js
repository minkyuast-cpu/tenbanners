// 전민 — 11단 「초월」 내용 (라): 짝 91~120. 틀은 src/asc.js 머리말.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.ascAdd; if (!A) return;
A('fly+mag+mar', { t: '이무기', fl: '천 년을 물속에서 기다려 용이 되려는 큰 뱀.', role: ['mar', 'fly', 'mag'], lean: 'mag',
  sk: '천년 비늘 꼬리', ul: '하늘 오르는 물기둥', ulfl: '여의주는 내 것이다. 오늘 하늘로 간다!', say: '천 년 기다렸다. 이제 올라간다.',
  fx: 'thrust', ufx: 'water', ic: 'skewer', uic: 'wave',
  lk: { k: 'dragon', head: 'knot', body: 'tunic', wpn: 'spear', sh: 0, wing: 0, cape: 0, scarf: 1,
        a: '#2a7a8a', q: '#14424e', m: '#bfe8f0', b: '#7fd4c8', Y: '#4ac0e0', mc: '#2f8f8a', mm: '#a8e6dc', horn: 0 } });
A('fly+mag+mon', { t: '오로라', fl: '추운 북쪽 밤하늘에 초록빛 물결을 거는 이.', role: ['mag', 'fly', 'mon'], lean: 'res',
  sk: '하늘빛 커튼', ul: '오색 하늘불', ulfl: '온 하늘이 춤춘다. 다 같이 타올라라!', say: '밤이 길수록 나는 더 밝다.',
  fx: 'ward', ufx: 'fire', ic: 'ward', uic: 'sun',
  lk: { k: 'peg', head: 'tiara', body: 'robe', wpn: 'wand', sh: 0, wing: 2, cape: 1, scarf: 0,
        a: '#3ad69a', q: '#6a3ac8', m: '#d8fff0', b: '#ff7ae0', Y: '#5affc0', mc: '#e8f4ff', mm: '#7affd0', horn: 0 } });
A('fly+mag+pike', { t: '썬더볼트', fl: '먹구름을 타고 다니며 벼락을 던지는 창잡이.', role: ['fly', 'mag', 'pike'], lean: 'atk',
  sk: '벼락 급강하', ul: '하늘 갈라 창벼락', ulfl: '번쩍! 소리는 그다음에 온다!', say: '구름이 모였다. 이제 친다.',
  fx: 'dive', ufx: 'thunder', ic: 'dive', uic: 'bolt',
  lk: { k: 'hawk', head: 'plume', body: 'armor', wpn: 'spear', sh: 0, wing: 2, cape: 1, scarf: 0,
        a: '#f2d23a', q: '#2a3a7a', m: '#e8f0ff', b: '#ffffff', Y: '#8ab8ff', mc: '#4a5a8a', mm: '#ffe85a', horn: 0 } });
A('fly+mag+sha', { t: '이클립스', fl: '달이 해를 가리는 한낮, 세상이 어두워질 때 온다.', role: ['sha', 'mag', 'fly'], lean: 'mag',
  sk: '해 테두리 불', ul: '달이 삼킨 해', ulfl: '해가 사라졌다. 아무도 나를 못 본다!', say: '대낮인데 별이 보이지? 나 때문이다.',
  fx: 'fire', ufx: 'dark', ic: 'flame', uic: 'drain',
  lk: { k: 'dragon', head: 'darkhood', body: 'robe', wpn: 'orb', sh: 0, wing: 2, cape: 1, scarf: 0,
        a: '#1a1426', q: '#3a1a4a', m: '#ffb83a', b: '#ff7a1a', Y: '#ffcf4a', mc: '#241a30', mm: '#ff9a3a', horn: 1 } });
A('fly+mar+mon', { t: '알바트로스', fl: '쉬지 않고 바다 끝까지 나는 가장 큰 바닷새.', role: ['mar', 'mon', 'fly'], lean: 'hp',
  sk: '등대 날갯짓', ul: '파도 위 구조', ulfl: '악! 한 명도 바다에 두고 안 간다는 것이다!', say: '바람만 있으면 지구 한 바퀴도 간다.',
  fx: 'holy', ufx: 'water', ic: 'gust', uic: 'cover',
  lk: { k: 'hawk', head: 'band', body: 'tunic', wpn: 'staff', sh: 0, wing: 2, cape: 0, scarf: 1,
        a: '#f4f6fa', q: '#2a5a9a', m: '#c8a86a', b: '#3a3a3a', Y: '#a8d8ff', mc: '#f0f2f6', mm: '#2a2a34', horn: 0 } });
A('fly+mar+pike', { t: '펠리컨', fl: '커다란 부리 주머니로 물고기를 통째로 뜨는 새.', role: ['fly', 'pike', 'mar'], lean: 'atk',
  sk: '주머니 부리 낚기', ul: '큰 부리 그물질', ulfl: '악! 한입에 다 들어간다는 것이다!', say: '배고프다. 저기 다 먹이다.',
  fx: 'dive', ufx: 'hook', ic: 'hook', uic: 'pin',
  lk: { k: 'hawk', head: 'bald', body: 'tunic', wpn: 'halberd', sh: 0, wing: 2, cape: 0, scarf: 1,
        a: '#f6efe0', q: '#d88a2a', m: '#9aa8b8', b: '#ffb03a', Y: '#ffd8a0', mc: '#faf6ee', mm: '#f2a03a', horn: 0 } });
A('fly+mar+sha', { t: '플라잉더치맨', fl: '영원히 항구에 닿지 못하고 떠도는 유령선의 선장.', role: ['mar', 'sha', 'fly'], lean: 'hp',
  sk: '유령 돛 바람', ul: '저주받은 뱃머리', ulfl: '악! 이 배는 절대 가라앉지 않는다는 것이다!', say: '항구는 없다. 하늘이 내 바다다.',
  fx: 'dark', ufx: 'dive', ic: 'plague', uic: 'skull',
  lk: { k: 'human', head: 'tricorn', body: 'bones', wpn: 'sword', sh: 0, wing: 1, cape: 1, scarf: 0,
        a: '#5a8a7a', q: '#1e3a34', m: '#a8c8b8', b: '#8affd0', Y: '#4affb0' } });
A('fly+mon+pike', { t: '프로메테우스', fl: '하늘에서 불을 몰래 가져와 사람에게 준 거인.', role: ['mon', 'fly', 'pike'], lean: 'res',
  sk: '훔친 불씨 휘돌기', ul: '첫 불의 선물', ulfl: '이 불은 모두의 것이다. 받아라!', say: '벌은 내가 받는다. 불은 너희가 가져라.',
  fx: 'buffRed', ufx: 'holy', ic: 'brace', uic: 'lamp',
  lk: { k: 'peg', head: 'circlet', body: 'robe', wpn: 'staff', sh: 0, wing: 2, cape: 1, scarf: 0,
        a: '#c87a3a', q: '#7a3a1a', m: '#ffd27a', b: '#ffa83a', Y: '#ff7a2a', mc: '#f2e6d0', mm: '#ff8a3a', horn: 0 } });
A('fly+mon+sha', { t: '폴터가이스트', fl: '아무도 없는 방에서 물건을 던지는 시끄러운 귀신.', role: ['fly', 'sha', 'mon'], lean: 'atk',
  sk: '쾅 문짝 낙하', ul: '온 집이 들썩', ulfl: '쿵쾅쿵쾅! 이 집은 이제 내 놀이터!', say: '불 끄지 마. 재미없잖아.',
  fx: 'dive', ufx: 'curse', ic: 'hex', uic: 'mark',
  lk: { k: 'human', head: 'veil', body: 'robe', wpn: 'wand', sh: 0, wing: 1, cape: 0, scarf: 0,
        a: '#c8d0e8', q: '#7a6aa8', m: '#e8e0ff', b: '#b8a8ff', Y: '#9a8aff' } });
A('fly+pike+sha', { t: '뱀파이어', fl: '밤에만 깨어나는 천 년 된 성의 백작.', role: ['fly', 'sha', 'pike'], lean: 'hp',
  sk: '박쥐 떼 낙하', ul: '핏빛 가시 숲', ulfl: '해가 뜨기 전에 끝내 주지.', say: '어서 오게. 저녁 먹을 시간이군.',
  fx: 'dark', ufx: 'thrust', ic: 'dive', uic: 'skewer',
  lk: { k: 'human', head: 'darkhood', body: 'armor', wpn: 'halberd', sh: 0, wing: 2, cape: 1, scarf: 0,
        a: '#2a0a12', q: '#9a0a1a', m: '#e8e8f0', b: '#ff2a3a', Y: '#c8102a' } });
A('inf+mag+mar', { t: '레비아탄', fl: '바다 밑바닥에 사는, 섬보다 큰 괴물.', role: ['mar', 'mag', 'inf'], lean: 'def',
  sk: '끓는 바다 숨', ul: '바다 뒤집기', ulfl: '악! 바다 전체가 내 몸이라는 것이다!', say: '배들아, 길을 비켜라.',
  fx: 'fire', ufx: 'water', ic: 'flame', uic: 'wave',
  lk: { k: 'human', head: 'horned', body: 'armor', wpn: 'trident', sh: 1, wing: 0, cape: 0, scarf: 0,
        a: '#1a4a6a', q: '#0a2a3a', m: '#7ae0ff', b: '#3affd8', Y: '#1a8aff' } });
A('inf+mag+mon', { t: '지니어스', fl: '무엇이든 한 번 보면 다 아는 똑똑한 머리.', role: ['inf', 'mag', 'mon'], lean: 'mag',
  sk: '번뜩 아이디어', ul: '천재의 시험지', ulfl: '문제 나간다. 다 틀리면 내 쪽으로 와!', say: '답은 벌써 알았다. 너희만 모르지.',
  fx: 'fire', ufx: 'buffGold', ic: 'lamp', uic: 'star',
  lk: { k: 'human', head: 'wizhat', body: 'robe', wpn: 'orb', sh: 0, wing: 0, cape: 1, scarf: 0,
        a: '#3a5ad8', q: '#f2f2f8', m: '#ffe85a', b: '#ffcc33', Y: '#7ac8ff' } });
A('inf+mag+pike', { t: '스핑크스', fl: '사람 얼굴에 사자 몸으로 사막 길을 지키는 수수께끼꾼.', role: ['pike', 'mag', 'inf'], lean: 'def',
  sk: '타는 모래 창', ul: '못 푼 수수께끼', ulfl: '틀렸다. 답은 너희가 진다는 것.', say: '지나가려면 내 질문에 답해라.',
  fx: 'fire', ufx: 'wind', ic: 'sun', uic: 'hex',
  lk: { k: 'human', head: 'crown', body: 'armor', wpn: 'spear', sh: 1, wing: 0, cape: 0, scarf: 0,
        a: '#d8b04a', q: '#2a5aa8', m: '#f2e2a0', b: '#1a3a8a', Y: '#ffd86a' } });
A('inf+mag+sha', { t: '피에로', fl: '웃는 얼굴 뒤에 눈물을 그린 서커스 광대.', role: ['inf', 'sha', 'mag'], lean: 'mag',
  sk: '깔깔 풍선 독', ul: '서커스 대행진', ulfl: '자, 다들 날 봐! 쇼가 시작된다!', say: '웃어. 웃는 얼굴이 제일 무섭거든.',
  fx: 'poison', ufx: 'mark', ic: 'plague', uic: 'horn',
  lk: { k: 'human', head: 'mask', body: 'tunic', wpn: 'club', sh: 0, wing: 0, cape: 0, scarf: 1,
        a: '#f2f2f2', q: '#d82a5a', m: '#ffe23a', b: '#2a2a2a', Y: '#ff5ac8' } });
A('inf+mar+mon', { t: '포트리스', fl: '바다 앞에 우뚝 선, 아무도 넘지 못한 성벽.', role: ['inf', 'mar', 'mon'], lean: 'def',
  sk: '성벽 물벼락', ul: '무너지지 않는 성', ulfl: '악! 이 성문은 안 열린다는 것이다!', say: '내 뒤로 와라. 여기는 안전하다.',
  fx: 'water', ufx: 'shield', ic: 'wave', uic: 'bulwark',
  lk: { k: 'human', head: 'helm', body: 'armor', wpn: 'mace', sh: 1, wing: 0, cape: 0, scarf: 0,
        a: '#8a8f9a', q: '#3a5a7a', m: '#c8ccd8', b: '#5a6a7a', Y: '#9ac8e8' } });
A('inf+mar+pike', { t: '코르세어', fl: '깃발을 내걸고 바다를 휘젓는 날쌘 해적.', role: ['inf', 'pike', 'mar'], lean: 'hp',
  sk: '갈고리 밧줄 당기기', ul: '해적선 들이받기', ulfl: '악! 저 배는 이제 우리 거라는 것이다!', say: '돛 올려라. 보물이 기다린다.',
  fx: 'hook', ufx: 'charge', ic: 'hook', uic: 'charge',
  lk: { k: 'human', head: 'tricorn', body: 'tunic', wpn: 'spear', sh: 0, wing: 0, cape: 1, scarf: 1,
        a: '#9a2a2a', q: '#2a2a3a', m: '#d8d0b8', b: '#e8b84a', Y: '#ff8a5a' } });
A('inf+mar+sha', { t: '좀비', fl: '쓰러져도 다시 일어나 느릿느릿 걸어오는 시체.', role: ['inf', 'sha', 'mar'], lean: 'hp',
  sk: '썩은 손 붙잡기', ul: '좀비 떼 몰려오기', ulfl: '으어어... 다 같이 가자...', say: '눈 떴다. 근데 왜 아무도 안 반겨?',
  fx: 'poison', ufx: 'dark', ic: 'drain', uic: 'skull',
  lk: { k: 'human', head: 'skull', body: 'bones', wpn: 'fists', sh: 0, wing: 0, cape: 0, scarf: 0,
        a: '#6a8a4a', q: '#4a3a2a', m: '#9aa88a', b: '#3a4a2a', Y: '#8aff5a' } });
A('inf+mon+pike', { t: '케르베로스', fl: '머리 셋 달린 개, 저승 문을 지키는 문지기.', role: ['pike', 'mon', 'inf'], lean: 'def',
  sk: '저승문 빗장', ul: '세 입 물어뜯기', ulfl: '세 머리가 다 너를 본다!', say: '왈! 왈! 왈! 셋 다 대답했다.',
  fx: 'sanct', ufx: 'slash', ic: 'sanct', uic: 'hunt',
  lk: { k: 'human', head: 'orc', body: 'armor', wpn: 'gaunt', sh: 1, wing: 0, cape: 0, scarf: 0,
        a: '#3a2a2a', q: '#8a1a1a', m: '#c8c8c8', b: '#ff6a2a', Y: '#ff3a1a' } });
A('inf+mon+sha', { t: '오라클', fl: '연기 속에서 내일 일을 먼저 보는 예언자.', role: ['sha', 'inf', 'mon'], lean: 'res',
  sk: '내일의 고리', ul: '피할 수 없는 날', ulfl: '이미 보았다. 너희가 지는 모습을.', say: '네가 올 줄 알고 있었다.',
  fx: 'ward', ufx: 'curse', ic: 'ward', uic: 'hex',
  lk: { k: 'human', head: 'veil', body: 'robe', wpn: 'beads', sh: 0, wing: 0, cape: 1, scarf: 0,
        a: '#e8e0c8', q: '#6a3a8a', m: '#c8a8ff', b: '#ffd86a', Y: '#b88aff' } });
A('inf+pike+sha', { t: '그림리퍼', fl: '검은 옷에 큰 낫을 든 저승의 일꾼.', role: ['inf', 'sha', 'pike'], lean: 'res',
  sk: '목숨 거두기', ul: '큰 낫의 시간', ulfl: '명단에 네 이름이 있다.', say: '시간 다 됐다. 가자.',
  fx: 'dark', ufx: 'slash', ic: 'skull', uic: 'mark',
  lk: { k: 'human', head: 'skull', body: 'bones', wpn: 'halberd', sh: 0, wing: 0, cape: 1, scarf: 0,
        a: '#1a1a1e', q: '#0a0a10', m: '#d8dce8', b: '#5a5a6a', Y: '#6a3aaa' } });
A('mag+mar+mon', { t: '어드미럴', fl: '바다 위 모든 배를 이끄는 함대의 우두머리.', role: ['mar', 'mag', 'mon'], lean: 'mag',
  sk: '대포 줄줄이 쏘기', ul: '전 함대 출항', ulfl: '악! 전 함대, 앞으로라는 것이다!', say: '모든 배는 내 신호를 기다려라.',
  fx: 'fire', ufx: 'water', ic: 'volley', uic: 'wave',
  lk: { k: 'human', head: 'plume', body: 'armor', wpn: 'sword', sh: 0, wing: 0, cape: 1, scarf: 0,
        a: '#1a2a5a', q: '#f2f2f2', m: '#ffd24a', b: '#e8b830', Y: '#5a9aff' } });
A('mag+mar+pike', { t: '아이스버그', fl: '바다 위엔 조금, 물 밑엔 산만큼 숨은 얼음.', role: ['pike', 'mar', 'mag'], lean: 'atk',
  sk: '빙산 고드름창', ul: '숨은 얼음산', ulfl: '보이는 건 겨우 끝자락이다!', say: '배들은 조심해라. 나는 안 비킨다.',
  fx: 'water', ufx: 'frost', ic: 'skewer', uic: 'frost',
  lk: { k: 'human', head: 'bald', body: 'armor', wpn: 'mace', sh: 1, wing: 0, cape: 0, scarf: 0,
        a: '#d8f0ff', q: '#4a8ac8', m: '#ffffff', b: '#8ad0ff', Y: '#bfeaff' } });
A('mag+mar+sha', { t: '버뮤다', fl: '배도 비행기도 흔적 없이 사라지는 세모난 바다.', role: ['mag', 'sha', 'mar'], lean: 'mag',
  sk: '사라지는 세모', ul: '나침반 불바다', ulfl: '나침반이 돈다. 다들 길을 잃어라!', say: '들어온 건 봤는데 나간 건 못 봤지?',
  fx: 'dark', ufx: 'fire', ic: 'drain', uic: 'flame',
  lk: { k: 'human', head: 'hood', body: 'robe', wpn: 'sstaff', sh: 0, wing: 0, cape: 1, scarf: 0,
        a: '#1a5a5a', q: '#0a2a30', m: '#9affe0', b: '#2affc0', Y: '#3a6aff' } });
A('mag+mon+pike', { t: '살라맨더', fl: '불 속에서 태어나 불 속에서 사는 도마뱀.', role: ['pike', 'mag', 'mon'], lean: 'atk',
  sk: '불도마뱀 꼬리창', ul: '불 속 허물벗기', ulfl: '이 불은 나한테 목욕물이다!', say: '불 좀 더 세게. 아직 춥다.',
  fx: 'fire', ufx: 'quake', ic: 'flame', uic: 'meteor',
  lk: { k: 'human', head: 'goblin', body: 'tunic', wpn: 'spear', sh: 0, wing: 0, cape: 0, scarf: 1,
        a: '#e05a1a', q: '#7a2a0a', m: '#ffd04a', b: '#ff9a2a', Y: '#ff6a1a' } });
A('mag+mon+sha', { t: '크로노스', fl: '흐르는 시간을 손에 쥐고 다스리는 거인.', role: ['sha', 'mag', 'mon'], lean: 'res',
  sk: '시곗바늘 불테', ul: '멈춘 시간', ulfl: '째깍. 너희 시간은 이제 끝났다.', say: '조금 늦었군. 아니, 내가 빨랐나.',
  fx: 'buffGold', ufx: 'dark', ic: 'star', uic: 'hex',
  lk: { k: 'human', head: 'mitre', body: 'robe', wpn: 'orb', sh: 0, wing: 0, cape: 1, scarf: 0,
        a: '#b8962a', q: '#3a2a5a', m: '#f2e8c0', b: '#ffe08a', Y: '#d8c8ff' } });
A('mag+pike+sha', { t: '타란툴라', fl: '털북숭이 다리 여덟 개, 사막의 큰 독거미.', role: ['pike', 'sha', 'mag'], lean: 'atk',
  sk: '여덟 다리 독침', ul: '거미줄 덫', ulfl: '걸렸다. 이제 못 움직인다!', say: '사각사각. 거미줄 다 쳤다.',
  fx: 'poison', ufx: 'curse', ic: 'pin', uic: 'plague',
  lk: { k: 'human', head: 'mask', body: 'robe', wpn: 'kunai', sh: 0, wing: 0, cape: 0, scarf: 0,
        a: '#3a2a1a', q: '#8a3a1a', m: '#c8a87a', b: '#ff6a1a', Y: '#9a3aff' } });
A('mar+mon+pike', { t: '드레드노트', fl: '바다를 누비는 가장 크고 단단한 강철 전함.', role: ['mon', 'mar', 'pike'], lean: 'def',
  sk: '쇠배 물결 밀기', ul: '큰 대포 십자 쏘기', ulfl: '악! 대포 발사라는 것이다!', say: '철판 두께 보여 줄까?',
  fx: 'water', ufx: 'holy', ic: 'shieldbash', uic: 'sanct',
  lk: { k: 'human', head: 'helm', body: 'armor', wpn: 'gsword', sh: 1, wing: 0, cape: 0, scarf: 0,
        a: '#5a6a7a', q: '#2a3440', m: '#b8c4d0', b: '#d82a2a', Y: '#8aa8c8' } });
A('mar+mon+sha', { t: '세이렌', fl: '바위 위에서 노래해 뱃사람을 홀리는 바다 요정.', role: ['mar', 'sha', 'mon'], lean: 'mag',
  sk: '홀리는 노랫말', ul: '바다 밑 합창', ulfl: '내 노래 들었지? 이제 이리 와.', say: '귀 막아도 소용없다. 들릴 테니까.',
  fx: 'curse', ufx: 'water', ic: 'hex', uic: 'wave',
  lk: { k: 'human', head: 'tiara', body: 'robe', wpn: 'trident', sh: 0, wing: 0, cape: 0, scarf: 1,
        a: '#2ac8b8', q: '#1a5a7a', m: '#f0e0ff', b: '#ff8ad8', Y: '#5affe8' } });
A('mar+pike+sha', { t: '카론', fl: '죽은 사람을 태우고 저승 강을 건너는 뱃사공.', role: ['pike', 'sha', 'mar'], lean: 'hp',
  sk: '저승 노 젓기', ul: '망자의 나룻배', ulfl: '악! 뱃삯은 미리 낸다는 것이다!', say: '동전 하나. 그것뿐이면 된다.',
  fx: 'dark', ufx: 'frost', ic: 'skewer', uic: 'skull',
  lk: { k: 'human', head: 'hood', body: 'robe', wpn: 'staff', sh: 0, wing: 0, cape: 1, scarf: 0,
        a: '#3a3a4a', q: '#1a1a26', m: '#8a9a8a', b: '#5aff9a', Y: '#4a8a7a' } });
A('mon+pike+sha', { t: '미드나잇', fl: '시계가 열두 번 울리면 깨어나는 한밤의 기사.', role: ['sha', 'pike', 'mon'], lean: 'res',
  sk: '열두 시 종소리', ul: '자정의 장막', ulfl: '열두 번째 종이다. 불을 꺼라.', say: '해는 졌다. 지금부터 내 시간이다.',
  fx: 'guard', ufx: 'dark', ic: 'ward', uic: 'drain',
  lk: { k: 'human', head: 'helm', body: 'armor', wpn: 'sword', sh: 1, wing: 0, cape: 1, scarf: 0,
        a: '#1a1e3a', q: '#0a0c1e', m: '#c8d0f0', b: '#8a9aff', Y: '#4a4aaa' } });
})();
