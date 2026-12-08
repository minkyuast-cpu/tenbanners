// 전민 — 11단 「초월」 내용 (가): 짝 1~30. 틀은 src/asc.js 머리말.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.ascAdd; if (!A) return;
A('arc+cav+cle', { t: '트리플크라운', fl: '큰 경마 대회 셋을 모두 이긴 왕관의 기수.', role: ['arc', 'cav', 'cle'], lean: 'atk', sk: '삼관 번개살', ul: '결승선 말발굽', ulfl: '결승선은 내 말발굽 아래다!', say: '왕관 셋, 하나도 안 놓쳤다.', fx: 'thunder', ufx: 'kick', ic: 'bolt', uic: 'hoof',
  lk: { k: 'horse', head: 'crown', body: 'armor', wpn: 'bow', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#2a6ad0', q: '#f0f0f0', m: '#d0d8e0', b: '#ffd040', Y: '#fff2a0', mc: '#8a5a30', mm: '#2a1a10', horn: 0 } });
A('arc+cav+fly', { t: '팔콘', fl: '하늘 높이 맴돌다 번개처럼 내리꽂는 매.', role: ['fly', 'cav', 'arc'], lean: 'atk', sk: '송골매 급강하', ul: '매눈 화살폭풍', ulfl: '매의 눈은 하나도 놓치지 않는다!', say: '날개를 접는다. 이제 떨어진다.', fx: 'dive', ufx: 'arrowRain', ic: 'bolt', uic: 'volley',
  lk: { k: 'hawk', head: 'hood', body: 'tunic', wpn: 'lbow', sh: 0, wing: 2, cape: 0, scarf: 0, a: '#8a6a40', q: '#d8c8a0', m: '#c0c0c0', b: '#3a2a18', Y: '#ffe0a0', mc: '#6a4a2a', mm: '#f0e8d8', horn: 0 } });
A('arc+cav+inf', { t: '레기온', fl: '방패를 맞대고 한 몸처럼 걷는 로마 군단.', role: ['arc', 'inf', 'cav'], lean: 'def', sk: '방패벽 투창', ul: '로마 군단 진군', ulfl: '깃발을 따라라! 한 발도 물러서지 마라!', say: '우리는 하나다. 군단이다.', fx: 'shield', ufx: 'charge', ic: 'bulwark', uic: 'charge',
  lk: { k: 'horse', head: 'helm', body: 'armor', wpn: 'sword', sh: 1, wing: 0, cape: 1, scarf: 0, a: '#b8402a', q: '#8a1a1a', m: '#d0b070', b: '#ffd468', Y: '#ff9060', mc: '#5a3a2a', mm: '#1a1010', horn: 0 } });
A('arc+cav+mag', { t: '드라군', fl: '용의 불을 화살에 담아 달리는 말 탄 사수.', role: ['arc', 'mag', 'cav'], lean: 'atk', sk: '용입김 화살', ul: '불용 기마돌격', ulfl: '말발굽 소리에 불길이 따라온다!', say: '용의 숨, 말의 다리. 다 갖췄다.', fx: 'fire', ufx: 'charge', ic: 'flame', uic: 'hoof',
  lk: { k: 'horse', head: 'tricorn', body: 'armor', wpn: 'bow', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#2a5a3a', q: '#c03020', m: '#a0a0a8', b: '#e0a024', Y: '#ff6424', mc: '#2a2a2a', mm: '#c03020', horn: 0 } });
A('arc+cav+mar', { t: '트레저헌터', fl: '지도 한 장 들고 바다 끝 보물을 찾는 사냥꾼.', role: ['arc', 'cav', 'mar'], lean: 'hp', sk: '보물지도 갈고리', ul: '금화 소나기', ulfl: '엑스 표시 자리다! 다 파내라!', say: '보물은 언제나 다음 섬에 있다.', fx: 'hook', ufx: 'buffGold', ic: 'hook', uic: 'wave',
  lk: { k: 'horse', head: 'band', body: 'tunic', wpn: 'sword', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#c08a3a', q: '#3a6a8a', m: '#e0e0e0', b: '#ffc020', Y: '#ffe060', mc: '#a07040', mm: '#f0e0c0', horn: 0 } });
A('arc+cav+mon', { t: '문라이트', fl: '밤마다 은빛 말을 타고 달빛을 뿌리는 기사.', role: ['mon', 'cav', 'arc'], lean: 'res', sk: '은달 고리치기', ul: '보름달 내림', ulfl: '보름달이 떴다. 어둠은 물러가라.', say: '달이 뜨면 내 차례다.', fx: 'buffBlue', ufx: 'holy', ic: 'lamp', uic: 'star',
  lk: { k: 'horse', head: 'circlet', body: 'robe', wpn: 'staff', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#c8d0f0', q: '#3a3a8a', m: '#f0f0ff', b: '#a0b0ff', Y: '#e0e8ff', mc: '#f0f0f8', mm: '#b0b8e0', horn: 1 } });
A('arc+cav+pike', { t: '잭팟', fl: '한 번 터지면 금화가 쏟아지는 행운의 사냥꾼.', role: ['pike', 'arc', 'cav'], lean: 'atk', sk: '칠칠칠 창끝', ul: '대박 돌진', ulfl: '터졌다! 금화가 비처럼 쏟아진다!', say: '오늘은 운이 좋다. 느낌이 온다.', fx: 'thrust', ufx: 'charge', ic: 'skewer', uic: 'star',
  lk: { k: 'horse', head: 'plume', body: 'tunic', wpn: 'halberd', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#e0b020', q: '#c02060', m: '#f8f8f8', b: '#40e080', Y: '#fff468', mc: '#ffffff', mm: '#e0b020', horn: 0 } });
A('arc+cav+sha', { t: '듀라한', fl: '제 머리를 옆구리에 끼고 밤길을 달리는 기사.', role: ['cav', 'sha', 'arc'], lean: 'atk', sk: '목없는 질주', ul: '검은 마차 행렬', ulfl: '검은 마차가 온다. 이름을 불러 주마.', say: '머리는 없어도 길은 안다.', fx: 'dark', ufx: 'curse', ic: 'drain', uic: 'skull',
  lk: { k: 'horse', head: 'darkhood', body: 'armor', wpn: 'gsword', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#2a2a3a', q: '#4a1a5a', m: '#8090a0', b: '#60ff90', Y: '#30c060', mc: '#151515', mm: '#40ff80', horn: 0 } });
A('arc+cle+fly', { t: '스카이다이버', fl: '구름 위에서 뛰어내려 바람을 타는 하늘 용사.', role: ['fly', 'cle', 'arc'], lean: 'atk', sk: '구름뚫기 낙하권', ul: '낙하산 화살비', ulfl: '낙하산 펴고 쏜다! 피할 곳은 없다!', say: '뛰어내릴 시간이다. 겁은 땅에 두고.', fx: 'dive', ufx: 'wind', ic: 'dive', uic: 'gust',
  lk: { k: 'human', head: 'mask', body: 'gi', wpn: 'fists', sh: 0, wing: 1, cape: 0, scarf: 1, a: '#ff7020', q: '#2050c0', m: '#dcdce4', b: '#ffffff', Y: '#a0e0ff' } });
A('arc+cle+inf', { t: '트롤', fl: '다리 밑에 사는 크고 질긴 털북숭이 괴물.', role: ['cle', 'inf', 'arc'], lean: 'def', sk: '다리밑 몽둥이', ul: '산울림 포효', ulfl: '이 다리 건너려면 나부터 넘어라!', say: '맞아도 금방 낫는다. 또 와라.', fx: 'fist', ufx: 'quake', ic: 'shieldbash', uic: 'brace',
  lk: { k: 'human', head: 'orc', body: 'tunic', wpn: 'club', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#5a8a4a', q: '#6a4a2a', m: '#8a7a6a', b: '#c0b080', Y: '#90c070' } });
A('arc+cle+mag', { t: '어쌔신', fl: '소리 없이 다가와 등 뒤에서 끝내는 자객.', role: ['cle', 'arc', 'mag'], lean: 'atk', sk: '등 뒤 네 비수', ul: '연막 폭탄', ulfl: '연기가 걷히면 나는 없다.', say: '이름은 없다. 그림자만 있다.', fx: 'thrust', ufx: 'dark', ic: 'pin', uic: 'retreat',
  lk: { k: 'human', head: 'hood', body: 'tunic', wpn: 'kunai', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#2a2a30', q: '#601818', m: '#c0c8d0', b: '#a02020', Y: '#602060' } });
A('arc+cle+mar', { t: '버서커', fl: '곰 가죽을 쓰고 아픔도 잊은 채 싸우는 북쪽 전사.', role: ['cle', 'arc', 'mar'], lean: 'hp', sk: '울부짖는 도끼', ul: '곰가죽 포효', ulfl: '악! 아픈 줄 모르는 것이다!', say: '피가 끓는다. 멈출 수 없다.', fx: 'slash', ufx: 'buffRed', ic: 'hook', uic: 'horn',
  lk: { k: 'human', head: 'horned', body: 'tunic', wpn: 'axe', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#7a4a2a', q: '#3a2a1a', m: '#b0b0b0', b: '#d02020', Y: '#ff3020' } });
A('arc+cle+mon', { t: '오리온', fl: '밤하늘에 별 세 개 허리띠를 찬 사냥꾼.', role: ['mon', 'cle', 'arc'], lean: 'mag', sk: '별자리 사냥', ul: '세 별 허리띠', ulfl: '별빛 화살이다. 하늘이 쏜다.', say: '하늘에 내 자리가 있다.', fx: 'chi', ufx: 'holy', ic: 'hunt', uic: 'star',
  lk: { k: 'human', head: 'band', body: 'tunic', wpn: 'lbow', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#1a2a5a', q: '#4a6ad0', m: '#ececfa', b: '#fafafa', Y: '#a0c0ff' } });
A('arc+cle+pike', { t: '비스트마스터', fl: '늑대와 곰을 친구로 둔 숲속 짐승의 왕.', role: ['cle', 'pike', 'arc'], lean: 'atk', sk: '늑대 이빨 물기', ul: '짐승 떼 부르기', ulfl: '얘들아, 나와라! 사냥 시간이다!', say: '혼자가 아니다. 숲이 다 내 편이다.', fx: 'slash', ufx: 'wind', ic: 'hunt', uic: 'horn',
  lk: { k: 'human', head: 'knot', body: 'tunic', wpn: 'spear', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#6a5a3a', q: '#3a5a2a', m: '#c0a080', b: '#e0d0a0', Y: '#a0d060' } });
A('arc+cle+sha', { t: '아수라', fl: '얼굴 셋에 팔 여섯, 싸움을 멈추지 않는 전사.', role: ['arc', 'sha', 'cle'], lean: 'atk', sk: '삼면 노려보기', ul: '여섯 팔 난타', ulfl: '팔이 여섯이다. 막아 볼 테냐!', say: '싸움이 끝나면 또 싸운다.', fx: 'curse', ufx: 'fist', ic: 'drain', uic: 'fist',
  lk: { k: 'human', head: 'crown', body: 'gi', wpn: 'gaunt', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#c02a2a', q: '#e8a828', m: '#ffd85a', b: '#2a1a1a', Y: '#ff4040' } });
A('arc+fly+inf', { t: '부메랑', fl: '던지면 꼭 돌아오는 굽은 나무를 쓰는 사냥꾼.', role: ['fly', 'inf', 'arc'], lean: 'def', sk: '휘돌이 내리꽂기', ul: '되돌이 회오리', ulfl: '던졌다. 이제 돌아온다. 조심해라.', say: '갔다가 꼭 돌아온다. 나도 그렇다.', fx: 'dive', ufx: 'wind', ic: 'retreat', uic: 'gust',
  lk: { k: 'hawk', head: 'bald', body: 'tunic', wpn: 'club', sh: 1, wing: 2, cape: 0, scarf: 0, a: '#c07030', q: '#e0c080', m: '#8a5a2a', b: '#f4f4f4', Y: '#ffd488', mc: '#a06030', mm: '#e0b070', horn: 0 } });
A('arc+fly+mag', { t: '메테오', fl: '하늘에서 불타며 떨어지는 별을 부르는 마법사.', role: ['mag', 'arc', 'fly'], lean: 'mag', sk: '별가루 충격', ul: '꼬리별 낙하', ulfl: '소원 빌 틈도 없다! 떨어진다!', say: '별이 내 편이다. 다 비켜라.', fx: 'quake', ufx: 'meteor', ic: 'star', uic: 'meteor',
  lk: { k: 'dragon', head: 'wizhat', body: 'robe', wpn: 'wand', sh: 0, wing: 2, cape: 1, scarf: 0, a: '#5a2a8a', q: '#ff6020', m: '#ffd080', b: '#ffc040', Y: '#ff8020', mc: '#8a2a1a', mm: '#ffa040', horn: 1 } });
A('arc+fly+mar', { t: '아르마다', fl: '수백 척 배를 거느리고 바다를 덮는 큰 함대.', role: ['arc', 'fly', 'mar'], lean: 'atk', sk: '돛대 갈고리살', ul: '무적 함대 포격', ulfl: '모든 배, 쏴라! 바다를 덮어라!', say: '수평선이 다 내 배다.', fx: 'arrow', ufx: 'water', ic: 'hook', uic: 'wave',
  lk: { k: 'human', head: 'tricorn', body: 'armor', wpn: 'sword', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#1a3a6a', q: '#c0a040', m: '#e8e8e8', b: '#ffd848', Y: '#60a0ff' } });
A('arc+fly+mon', { t: '피닉스', fl: '불타 재가 되어도 다시 살아나는 불사조.', role: ['fly', 'arc', 'mon'], lean: 'res', sk: '불새 내리꽂기', ul: '재에서 날아오름', ulfl: '재가 되어도 나는 다시 난다!', say: '몇 번이라도 다시 태어난다.', fx: 'fire', ufx: 'fire', ic: 'flame', uic: 'sun',
  lk: { k: 'hawk', head: 'plume', body: 'robe', wpn: 'orb', sh: 0, wing: 2, cape: 0, scarf: 0, a: '#e04a2a', q: '#7a1a10', m: '#ffd27a', b: '#ffcc33', Y: '#ff8a2a', mc: '#e04020', mm: '#ffb020', horn: 0 } });
A('arc+fly+pike', { t: '발키리', fl: '날개 달린 말을 타고 용감한 전사를 고르는 여전사.', role: ['fly', 'arc', 'pike'], lean: 'def', sk: '은날개 강림', ul: '고른 자의 창', ulfl: '용감했다. 이제 하늘로 데려간다.', say: '방패를 들어라. 내가 지켜본다.', fx: 'dive', ufx: 'thrust', ic: 'dive', uic: 'skewer',
  lk: { k: 'peg', head: 'tiara', body: 'armor', wpn: 'spear', sh: 1, wing: 2, cape: 1, scarf: 0, a: '#d0d8e8', q: '#4a6ab0', m: '#f0f4ff', b: '#ffd860', Y: '#e0f0ff', mc: '#ffffff', mm: '#e8e8f8', horn: 0 } });
A('arc+fly+sha', { t: '레이븐', fl: '밤하늘을 덮는 검은 깃의 까마귀 우두머리.', role: ['arc', 'sha', 'fly'], lean: 'atk', sk: '까마귀 깃털바람', ul: '검은 깃 떼', ulfl: '까악! 다 내려가라!', say: '까마귀는 다 보고 다 기억한다.', fx: 'dark', ufx: 'dive', ic: 'hex', uic: 'skull',
  lk: { k: 'hawk', head: 'darkhood', body: 'robe', wpn: 'sstaff', sh: 0, wing: 2, cape: 1, scarf: 0, a: '#1a1a2a', q: '#3a2a4a', m: '#8080a0', b: '#a040e0', Y: '#62308e', mc: '#101018', mm: '#2a2a40', horn: 0 } });
A('arc+inf+mag', { t: '이지스', fl: '어떤 창도 뚫지 못한다는 여신의 방패.', role: ['arc', 'mag', 'inf'], lean: 'def', sk: '달군 방패빛', ul: '여신 방패 쾅', ulfl: '이 방패 앞에서는 다 멈춘다!', say: '내 뒤에 서라. 다 막아 준다.', fx: 'fire', ufx: 'shield', ic: 'bulwark', uic: 'shieldbash',
  lk: { k: 'human', head: 'helm', body: 'armor', wpn: 'mace', sh: 1, wing: 0, cape: 1, scarf: 0, a: '#e0c060', q: '#2a5a9a', m: '#f0e8c0', b: '#fffff0', Y: '#ffe080' } });
A('arc+inf+mar', { t: '파이오니어', fl: '아무도 안 간 땅에 처음 길을 내는 개척자.', role: ['arc', 'inf', 'mar'], lean: 'def', sk: '새길 밧줄걸기', ul: '첫 깃발 꽂기', ulfl: '여기다! 깃발 꽂아라!', say: '길이 없으면 만들면 된다.', fx: 'hook', ufx: 'brace', ic: 'hook', uic: 'mark',
  lk: { k: 'human', head: 'band', body: 'tunic', wpn: 'axe', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#8a6a3a', q: '#4a6a3a', m: '#a0a0a0', b: '#e0c070', Y: '#c0e080' } });
A('arc+inf+mon', { t: '선샤인', fl: '구름을 걷고 모두를 따뜻하게 비추는 햇살 수도사.', role: ['mon', 'inf', 'arc'], lean: 'res', sk: '한낮 햇살 고리', ul: '한여름 햇볕', ulfl: '해가 떴다. 다들 일어나라!', say: '오늘은 맑음. 내가 정했다.', fx: 'holy', ufx: 'sanct', ic: 'sun', uic: 'sanct',
  lk: { k: 'human', head: 'bald', body: 'gi', wpn: 'beads', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#ffb020', q: '#ff7828', m: '#ffe488', b: '#fff0a0', Y: '#fff060' } });
A('arc+inf+pike', { t: '팔랑크스', fl: '긴 창과 큰 방패를 빈틈없이 늘어세운 대열.', role: ['inf', 'pike', 'arc'], lean: 'def', sk: '창숲 둘러치기', ul: '고슴도치 대열', ulfl: '대열을 지켜라! 창을 내밀어라!', say: '한 발도 안 들어온다.', fx: 'thrust', ufx: 'guard', ic: 'pin', uic: 'bulwark',
  lk: { k: 'human', head: 'plume', body: 'armor', wpn: 'spear', sh: 1, wing: 0, cape: 0, scarf: 0, a: '#b08040', q: '#3a5a8a', m: '#d8b878', b: '#8a3020', Y: '#e0c090' } });
A('arc+inf+sha', { t: '레퀴엠', fl: '죽은 이를 달래는 노래로 망령을 다루는 자.', role: ['arc', 'inf', 'sha'], lean: 'hp', sk: '잠재우는 종소리', ul: '마지막 장송곡', ulfl: '쉬어라. 이 노래가 마지막이다.', say: '울지 마라. 노래로 보내 준다.', fx: 'curse', ufx: 'dark', ic: 'skull', uic: 'ward',
  lk: { k: 'human', head: 'veil', body: 'robe', wpn: 'staff', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#3a3a4a', q: '#1a1a24', m: '#c0c0d0', b: '#8080c0', Y: '#6060a0' } });
A('arc+mag+mar', { t: '마도로스', fl: '바다 냄새 나는 모자를 쓴 뱃사람 마법사.', role: ['mar', 'mag', 'arc'], lean: 'mag', sk: '뱃고동 불화살', ul: '큰 파도 뱃노래', ulfl: '어기여차! 파도야 밀어라!', say: '닻 올려라. 바다가 부른다.', fx: 'fire', ufx: 'water', ic: 'flame', uic: 'wave',
  lk: { k: 'human', head: 'band', body: 'tunic', wpn: 'trident', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#f4f6fa', q: '#1a3a8a', m: '#c8c8c8', b: '#2060c0', Y: '#80c0ff' } });
A('arc+mag+mon', { t: '프리즘', fl: '빛 한 줄기를 일곱 빛깔로 나누는 유리 수도사.', role: ['mon', 'arc', 'mag'], lean: 'mag', sk: '무지개 꺾기', ul: '일곱 빛 폭발', ulfl: '빨주노초파남보! 다 받아라!', say: '빛은 하나지만 색은 일곱이다.', fx: 'buffBlue', ufx: 'holy', ic: 'star', uic: 'lamp',
  lk: { k: 'human', head: 'circlet', body: 'robe', wpn: 'orb', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#a0e0f0', q: '#e060c0', m: '#fcfcfc', b: '#60f0a0', Y: '#f0a0ff' } });
A('arc+mag+pike', { t: '프로스트', fl: '숨결만 닿아도 모두 얼어붙는 서리 창수.', role: ['pike', 'arc', 'mag'], lean: 'def', sk: '고드름 솟구침', ul: '한겨울 눈보라', ulfl: '꽁꽁 얼어라! 봄은 안 온다!', say: '추운가? 이제 시작이다.', fx: 'frost', ufx: 'frost', ic: 'frost', uic: 'frost',
  lk: { k: 'human', head: 'helm', body: 'armor', wpn: 'halberd', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#a0d0f0', q: '#f0f8ff', m: '#e0f8ff', b: '#60a0e0', Y: '#c0f0ff' } });
A('arc+mag+sha', { t: '데스페라도', fl: '현상금이 붙은 채 사막을 떠도는 무법자.', role: ['arc', 'sha', 'mag'], lean: 'mag', sk: '무법자 독화살', ul: '석양의 결투', ulfl: '해가 지면 결투다. 먼저 쏘는 쪽이 이긴다.', say: '현상금이 또 올랐군. 좋다.', fx: 'poison', ufx: 'dark', ic: 'plague', uic: 'skull',
  lk: { k: 'human', head: 'mask', body: 'tunic', wpn: 'bow', sh: 0, wing: 0, cape: 1, scarf: 1, a: '#a06a3a', q: '#5a2a1a', m: '#b8b8b8', b: '#e0a040', Y: '#ff8040' } });
})();
