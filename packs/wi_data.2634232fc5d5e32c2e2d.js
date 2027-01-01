

















var DS = globalThis.DS = globalThis.DS || {};
DS.WI_LIST = [

  { id: 'kimyusin', n: '김유신', t: '삼국을 이은 장군', at: '흥무대왕', cls: 'inf', era: { rg: '한국', age: '삼국', set: ['신라', '삼국 통일'] },
    look: { hat: 'shelm', beard: 'short', hair: '#2a2228', pal: { a: '#3a3f52', A: '#262a38', b: '#d8b450', q: '#a8303a', Q: '#6e1e26', m: '#8a8f9e' }, back: 'cape', px: '#3a3f52' },
    sk: { name: '삼국을 가르는 칼', tg: 'dir', len: 4, dash: true, fx: 'charge', ic: 'charge', vfx: 'kim',
      eff: [{ t: 'dmg', m: 2.5 }, { t: 'gauge', v: -40 }, { t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 2 }],
      desc: '직선 4칸을 달려 베어 250%, 게이지를 깎는다. 다 달린 뒤 둘레 2칸 아군의 공격 +20% (12초).', fl: '말의 목을 벤 날부터 칼은 한 길만 갔다.',
      aw: { name: '삼국을 잇는 칼', len: 5, eff: [{ t: 'dmg', m: 3.1 }, { t: 'gauge', v: -50 }, { t: 'buff', s: 'atk', p: 30, dur: 14, to: 'ally', r: 3 }], desc: '직선 5칸을 달려 베어 310%, 게이지를 크게 깎는다. 둘레 3칸 아군의 공격 +30% (14초).' } },
    con: { k: 'hpHigh', d: '다치지 않았을 때 세고, 체력이 절반 아래면 약하다' },
    q: '삼국을 하나로 잇겠다.', lw: '나라를 부탁한다.', ep: '세 나라를 한 집으로 만들고 여기 쉰다',
    an: ['김유신이 졸다가 말에 탔다. 말이 늘 가던 집으로 갔다. 그날 말이 크게 혼났다.', '김유신이 칼을 닦으며 {맹주}에게 말했다. 「칼은 닦는 만큼 운다.」', '김유신은 집 앞을 지나가면서도 들르지 않았다. 물 한 바가지만 마셨다.'] },
  { id: 'jeanne', n: '잔 다르크', t: '오를레앙의 소녀', at: '빛의 성녀', cls: 'inf', era: { rg: '서양', age: '중세', set: ['프랑스', '백년 전쟁'] },
    look: { hat: 'bob', hair: '#8a5a32', pal: { a: '#cfd6e0', A: '#8f99ab', b: '#f0d070', q: '#3a5fae', Q: '#243e7a', m: '#e2e8f0' }, back: 'flag', px: '#cfd6e0', sx: 'f' },
    sk: { name: '오를레앙의 깃발', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'horn', vfx: 'jeanne',
      eff: [{ t: 'buff', s: 'atk', p: 25, dur: 15 }, { t: 'buff', s: 'shd', m: 1.0, stat: 'atk', dur: 12 }, { t: 'cleanse' }, { t: 'taunt', to: 'foe', r: 3, dur: 6 }],
      desc: '모든 아군의 공격 +25% (15초), 보호막(공격의 100%), 상태 이상을 푼다. 둘레 3칸 적은 6초 동안 나를 노린다.', fl: '깃발을 든 손은 칼을 든 손보다 앞에 섰다.',
      aw: { name: '빛의 깃발', eff: [{ t: 'buff', s: 'atk', p: 35, dur: 16 }, { t: 'buff', s: 'shd', m: 1.4, stat: 'atk', dur: 14 }, { t: 'cleanse' }, { t: 'taunt', to: 'foe', r: 4, dur: 8 }], desc: '모든 아군의 공격 +35% (16초), 보호막(공격의 140%), 상태 이상을 푼다. 둘레 4칸 적은 8초 동안 나를 노린다.' } },
    con: { k: 'hpLow', d: '다쳤을 때 빛나고, 다치지 않았으면 약하다' },
    q: '나는 두렵지 않다. 이 일을 하려고 태어났다.', lw: '깃발을 높이 들어라.', ep: '깃발은 내려도 불은 꺼지지 않았다',
    an: ['잔 다르크가 깃발을 빨아 널었다. 마른 깃발을 들고 나가자 마을 개들이 줄지어 따라왔다.', '잔 다르크가 {맹주}에게 물었다. 「오늘은 어느 쪽으로 가요?」 대답을 듣기도 전에 이미 가고 있었다.', '잔 다르크는 칼을 뽑은 적이 거의 없다. 깃발이 먼저 나갔다.'] },
  { id: 'musashi', n: '미야모토 무사시', t: '두 칼의 검객', at: '검성', cls: 'inf', era: { rg: '일본', age: '근세', set: ['일본', '검객'] },
    look: { head: 'knot', hat: 'hband', beard: 'stubble', hair: '#1e1a22', pal: { a: '#4a4a5a', A: '#30303e', b: '#8a6a4a', r: '#e8e2d0', m: '#c8ccd6' }, prop: 'sword2', px: '#1e1a22' },
    sk: { name: '이도류 오륜', tg: 'enemy', rng: [1, 2], fx: 'slash', ic: 'mark', vfx: 'musashi', beats: [0.18, 0.42],
      eff: [{ t: 'dmg', m: 1.9 }, { t: 'dmg', m: 2.0, b: 1 }, { t: 'status', s: 'mark', dur: 10, p: 25, b: 1 }],
      desc: '두 칼로 두 번 베어 모두 390%, 표식을 남긴다 (받는 피해 +25%, 10초).', fl: '왼손에도 칼을 쥐니 길이 두 배로 넓어졌다.',
      aw: { name: '이천일류 공의 칼', eff: [{ t: 'dmg', m: 2.3 }, { t: 'dmg', m: 2.4, b: 1 }, { t: 'status', s: 'mark', dur: 12, p: 30, b: 1 }, { t: 'buff', s: 'ctr', p: 100, dur: 10, to: 'self', b: 1 }], desc: '두 칼로 두 번 베어 모두 470%, 표식(+30%). 10초 동안 붙어 때린 적을 100%로 되친다.' } },
    con: { k: 'alone', d: '둘레에 아군이 없으면 세고, 아군이 붙을수록 약하다' },
    q: '천 날 익히고 만 날 갈고닦는다.', lw: '나는 혼자 길을 갔다.', ep: '예순 번 싸워 한 번도 지지 않았다',
    an: ['무사시가 약속 시간에 두 시간 늦게 왔다. 기다리던 사람이 먼저 지쳐 있었다.', '무사시가 노 하나를 깎아 칼로 썼다. 배 주인이 {맹주}에게 노값을 받으러 왔다.', '무사시는 목욕을 싫어했다. 칼은 매일 닦았다.'] },

  { id: 'gwanggaeto', n: '광개토대왕', t: '땅을 넓힌 왕', at: '영락대왕', cls: 'cav', era: { rg: '한국', age: '삼국', set: ['고구려', '삼국 통일'] },
    look: { hat: 'gcrown', beard: 'mustache', hair: '#2a2228', pal: { a: '#8a2e2e', A: '#5a1a1e', b: '#e8c050', q: '#d8b450', Q: '#9c7a3a', m: '#e8c050' }, back: 'cape', px: '#e8c050' },
    sk: { name: '사방을 넓히다', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'hoof', vfx: 'gwang',
      eff: [{ t: 'dmg', m: 2.1 }, { t: 'knock', n: 1 }, { t: 'gauge', v: 30, to: 'ally', r: 3 }],
      desc: '둘레 2칸 적에게 210%, 1칸 밀어낸다. 둘레 3칸 아군의 게이지 +30.', fl: '말을 세운 자리마다 국경이 한 걸음씩 물러났다.',
      aw: { name: '광개토 영락', eff: [{ t: 'dmg', m: 2.7 }, { t: 'knock', n: 2 }, { t: 'gauge', v: 45, to: 'ally', r: 4 }], desc: '둘레 2칸 적에게 270%, 2칸 밀어낸다. 둘레 4칸 아군의 게이지 +45.' } },
    con: { k: 'foes', d: '둘레에 적이 많을수록 세고, 적이 하나뿐이면 약하다' },
    q: '땅은 넓게, 마음은 더 넓게.', lw: '말을 멈추지 마라.', ep: '서른아홉 해에 땅을 다 그리고 갔다',
    an: ['광개토대왕이 지도를 펼쳤다. 탁자가 모자라 마당에 펼쳤다.', '광개토대왕이 {맹주}의 말을 빌려 탔다. 돌아온 말이 한 뼘 더 커져 있었다.', '광개토대왕은 비석에 제 이야기를 길게 적으라고 했다. 석수가 팔이 아프다고 울었다.'] },
  { id: 'napoleon', n: '나폴레옹', t: '포병 장교 황제', at: '프랑스 황제', cls: 'cav', era: { rg: '서양', age: '근대', set: ['프랑스', '황제'] },
    look: { hat: 'bicorne', hair: '#3a2a22', pal: { a: '#2f4f8a', A: '#1e3460', b: '#e8c050', q: '#9aa0aa', Q: '#6a707a', m: '#e8e2d0' }, back: 'cape', px: '#1e1a22' },
    sk: { name: '아우스터리츠의 해', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'meteor', vfx: 'napoleon', fall: { delay: 0.8 },
      eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -30 }],
      desc: '2칸 반경에 대포를 쏜다. 잠깐 뒤 떨어져 220%, 둔화와 게이지 깎기.', fl: '포병 장교는 먼저 땅을 보고 그다음 하늘을 본다.',
      aw: { name: '황제의 대포', eff: [{ t: 'dmg', m: 2.8 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'gauge', v: -50 }], desc: '2칸 반경에 큰 대포. 잠깐 뒤 떨어져 280%, 긴 둔화와 게이지 크게 깎기.' } },
    con: { k: 'cav', d: '곁에 기병, 비병이 많을수록 세고, 혼자면 약하다' },
    q: '내 사전에 불가능은 없다.', lw: '프랑스, 군대, 조제핀…', ep: '키는 작았고 그림자는 길었다',
    an: ['나폴레옹이 말 위에서 잠깐 졸았다. 말이 대신 작전을 짰다는 소문이 돌았다.', '나폴레옹이 {맹주}의 키를 재 보자고 했다. 모자를 벗지 않았다.', '나폴레옹은 하루에 네 시간만 잤다. 남은 시간에는 편지를 썼다.'] },
  { id: 'alexander', n: '알렉산드로스', t: '매듭을 벤 왕', at: '정복왕', cls: 'cav', era: { rg: '서양', age: '고대', set: ['그리스', '정복자'] },
    look: { hat: 'gcrest', hair: '#c8a050', pal: { a: '#c8a040', A: '#8a6a24', b: '#f0e0b0', q: '#7a2a5a', Q: '#4e1a3a', m: '#e8c050', r: '#f4f0e8', R: '#c8c0b0' }, back: 'cape', px: '#e8c050' },
    sk: { name: '고르디우스 매듭', tg: 'enemy', rng: [1, 5], leap: true, fx: 'thrust', ic: 'hunt', vfx: 'alex',
      eff: [{ t: 'dmg', m: 3.4 }, { t: 'buff', s: 'def', p: -30, dur: 12 }],
      desc: '5칸 안의 적에게 달려들어 340%, 방어를 30% 깎는다 (12초).', fl: '풀 수 없는 매듭은 베면 된다.',
      aw: { name: '세계의 끝까지', eff: [{ t: 'dmg', m: 4.3 }, { t: 'buff', s: 'def', p: -40, dur: 14 }, { t: 'gauge', v: -60 }], desc: '5칸 안의 적에게 달려들어 430%, 방어 −40% (14초), 게이지를 크게 깎는다.' } },
    con: { k: 'boss', d: '강적과 큰 몸에게 세고, 보통 적에게는 약하다' },
    q: '해 보는 사람에게 못 할 일은 없다.', lw: '가장 강한 이에게…', ep: '서른셋에 세상 끝을 보고 돌아섰다',
    an: ['알렉산드로스가 매듭을 칼로 베었다. 신발 끈도 그렇게 풀었다.', '알렉산드로스가 {맹주}에게 말 이름을 지어 달라고 했다. 이미 정해 둔 이름을 세 번 말했다.', '알렉산드로스는 잘 때 베개 밑에 책을 넣었다. 꿈에서도 읽었다고 했다.'] },

  { id: 'davinci', n: '다 빈치', t: '날틀을 그린 사람', at: '만능의 손', cls: 'fly', era: { rg: '서양', age: '르네상스', set: ['이탈리아', '발명가'] },
    look: { hat: 'beret', beard: 'white', hair: '#e6e2da', pal: { a: '#7a4a3a', A: '#4e2e24', b: '#d8b450', m: '#c8a070' }, back: 'glider', px: '#5a3a4a' },
    sk: { name: '날틀 폭격', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'dive', vfx: 'davinci',
      eff: [{ t: 'dmg', m: 1.6, type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 6, p: 2 }, { t: 'buff', s: 'shd', m: 1.0, stat: 'atk', dur: 12, to: 'self' }],
      desc: '날틀로 날아올라 2칸 반경에 폭탄 160%와 화상. 내려와서 보호막(공격의 100%).', fl: '새를 오래 보면 날개가 그려진다.',
      aw: { name: '하늘을 나는 공방', eff: [{ t: 'dmg', m: 2.1, type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 8, p: 3 }, { t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 14, to: 'ally', r: 2 }], desc: '2칸 반경에 폭탄 210%와 긴 화상. 둘레 2칸 아군에게 보호막(공격의 120%).' } },
    con: { k: 'luck', d: '발명품은 가끔 고장 난다. 셋에 하나는 절반만 나간다' },
    q: '배움은 마음을 지치게 하지 않는다.', lw: '다 그리지 못했다.', ep: '그리다 만 그림이 아직 웃고 있다',
    an: ['다 빈치가 글을 거꾸로 썼다. 거울을 들고 읽어야 했다.', '다 빈치가 {맹주}의 얼굴을 그리기 시작했다. 몇 해째 미소만 고치고 있다.', '다 빈치는 장 보러 가서 새장에 든 새를 모두 사서 날려 보냈다.'] },
  { id: 'icarus', n: '바쿠고 카츠키', t: '폭발하는 소년', at: '대폭살신', cls: 'fly', era: { rg: '만화', age: '히어로 아카데미아', set: ['만화', '히어로 아카데미아'] },
    look: { head: 'bald', hat: 'rficarus', back: 'rficarus', front: 'rficarus', face: 'rficarus', prop: 'rficarus', hair: '#e8dca0', pal: { eye: '#c8302e', a: '#26242c', A: '#16141a', b: '#e8802a', m: '#4a8a4a' }, px: '#e8802a' },
    sk: { name: '하우저 임팩트', tg: 'enemy', rng: [2, 7], leap: true, back: 4, fx: 'dive', ic: 'dive', vfx: 'icarus', wx: [{ k: 'self', hp: 0.15 }],
      eff: [{ t: 'dmg', m: 3.8, vs: 'mark', vx: 1.5 }],
      desc: '폭발로 높이 솟았다가 2~7칸 밖의 적에게 돌며 떨어져 380% (표식이 있으면 1.5배). 손이 터질 듯 아파 내 체력 15%를 잃는다.', fl: '이기는 것이 영웅이다.',
      aw: { name: '클러스터 임팩트', eff: [{ t: 'dmg', m: 4.7, vs: 'mark', vx: 1.5 }, { t: 'status', s: 'burn', dur: 8, p: 3 }], desc: '2~7칸 밖의 적에게 떨어져 470% (표식이면 1.5배)와 화상. 내 체력 15%를 잃는다.' } },
    con: { k: 'sun', d: '언제나 세게 나가지만, 쓸 때마다 손이 터질 듯 아파 다친다' },
    q: '반드시 이겨서 일등이 된다!', lw: '나는 지지 않았다.', ep: '끝까지 일등을 노린 소년',
    an: ['바쿠고가 마을 아이와 달리기를 했다. 이기고도 한 번 더 하자고 했다.', '바쿠고가 {맹주}의 부엌에서 불을 붙였다. 솥뚜껑이 지붕까지 날아갔다.', '바쿠고는 매운 것을 잘 먹는다. 땀이 많이 나야 좋다고 했다.'] },
  { id: 'honggildong', n: '홍길동', t: '구름 같은 의적', at: '율도국 왕', cls: 'fly', era: { rg: '한국', age: '조선', set: ['조선', '이야기'] },
    look: { hat: 'gat', hair: '#1e1a22', pal: { a: '#3a4a5a', A: '#26323e', b: '#c8c0b0', q: '#2a2a36', Q: '#1a1a24', m: '#aab2c2' }, px: '#1e1a22' },
    sk: { name: '동에 번쩍 서에 번쩍', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'retreat', vfx: 'hong',
      eff: [{ t: 'dmg', m: 1.8 }, { t: 'status', s: 'mark', dur: 8, p: 20 }, { t: 'blink' }],
      desc: '적 넷을 차례로 번쩍 베어 180%, 표식. 다 벤 뒤 다른 자리로 사라진다.', fl: '아버지를 아버지라 부르지 못해 바람을 아버지라 불렀다.',
      aw: { name: '분신 여덟', n: 6, eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'blink' }], desc: '적 여섯을 차례로 번쩍 베어 220%, 표식(+25%). 다 벤 뒤 사라진다.' } },
    con: { k: 'mobs', d: '보통 적에게 세고, 강적에게는 약하다' },
    q: '아버지를 아버지라 부르지 못했다.', lw: '율도국에서 만나세.', ep: '동에도 서에도 없고 바람에 있다',
    an: ['홍길동이 동쪽 장터에 나타났다. 같은 시각 서쪽 장터에서도 봤다는 사람이 있었다.', '홍길동이 {맹주}의 곳간을 털려다 말았다. 털 것이 없었다.', '홍길동은 짚으로 사람을 여덟 만들었다. 다 홍길동이라고 우겼다.'] },

  { id: 'yisunsin', n: '이순신', t: '바다를 지킨 장군', at: '성웅', cls: 'mar', era: { rg: '한국', age: '조선', set: ['조선', '임진왜란'] },
    look: { hat: 'jgun', beard: 'mustache', hair: '#1e1a22', pal: { a: '#7a2e24', A: '#4e1c18', b: '#d8b450', q: '#2a3a5a', Q: '#1a2438', m: '#5a606e' }, back: 'cape', px: '#4a4e5a' },
    sk: { name: '학익진', tg: 'dir', len: 6, fx: 'water', ic: 'wave', vfx: 'yi', beats: [0.15, 0.6],
      eff: [{ t: 'dmg', m: 1.3, type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 12 }, { t: 'dmg', m: 1.3, type: 'magic', stat: 'atk', b: 1 }, { t: 'gauge', v: -40, b: 1 }],
      desc: '학의 날개처럼 펼친 배들이 직선 6칸에 두 번 쏜다. 모두 260%, 젖게 하고 게이지를 깎는다.', fl: '악! 신에게는 아직 열두 척이 있다는 것이다!',
      aw: { name: '열두 척의 바다', len: 7, eff: [{ t: 'dmg', m: 1.6, type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 14 }, { t: 'dmg', m: 1.7, type: 'magic', stat: 'atk', b: 1 }, { t: 'gauge', v: -50, b: 1 }, { t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', b: 1 }], desc: '직선 7칸에 두 번 쏜다. 모두 330%, 젖게 하고 게이지를 크게 깎는다. 모든 아군의 공격 +20% (12초).' } },
    con: { k: 'water', d: '물가에서 세고, 모래땅에서 약하다' },
    q: '악! 신에게는 아직 열두 척의 배가 있다는 것이다!', lw: '내 죽음을 알리지 말라는 것이다.', ep: '스물세 번 싸워 스물세 번 이겼다',
    an: ['이순신이 일기를 하루도 빼먹지 않았다. 오늘은 맑았다는 것이다, 라고만 쓴 날도 있었다.', '이순신이 {맹주}에게 거북 한 마리를 선물했다. 등이 유난히 뾰족했다.', '이순신은 밤마다 바다를 보며 피리를 불었다. 악! 소리가 조금 섞였다.'] },
  { id: 'nelson', n: '후지토라', t: '눈먼 검객', at: '해군 본부의 호랑이', cls: 'mar', era: { rg: '만화', age: '원피스', set: ['만화', '원피스', '바다'] },
    look: { head: 'bald', hat: 'rfnelson', back: 'cape', front: 'rfnelson', face: 'rfnelson', prop: 'rfnelson', hair: '#22222c', pal: { a: '#6a4a8a', A: '#46305e', b: '#e8c050', q: '#f0ece4', Q: '#c0bcb0', m: '#e8e2d0' }, px: '#6a4a8a' },
    sk: { name: '운석 떨구기', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'volley', vfx: 'nelson', beats: [0, 0.25, 0.5],
      eff: [{ t: 'dmg', m: 0.75 }, { t: 'dmg', m: 0.75, b: 1 }, { t: 'dmg', m: 0.8, b: 2 }, { t: 'status', s: 'slow', dur: 8, b: 2 }],
      desc: '2칸 반경에 운석을 세 번 떨군다. 모두 230%, 마지막에 몸이 무거워져 둔화.', fl: '악! 보이지 않아 다행인 것도 있다는 것이다!',
      aw: { name: '중력의 칼', eff: [{ t: 'dmg', m: 0.95 }, { t: 'dmg', m: 0.95, b: 1 }, { t: 'dmg', m: 1.0, b: 2 }, { t: 'status', s: 'slow', dur: 10, b: 2 }, { t: 'status', s: 'mark', dur: 10, p: 20, b: 2 }], desc: '2칸 반경에 운석을 세 번 떨군다. 모두 290%, 마지막에 둔화와 표식.' } },
    con: { k: 'allies', d: '곁에 아군이 많을수록 세고, 혼자면 약하다' },
    q: '악! 보이지 않아 다행인 것도 있다는 것이다!', lw: '악! 세상이 참 궁금했다는 것이다.', ep: '눈을 감고 세상을 다 보았다',
    an: ['악! 후지토라 해병이 주사위 놀이에서 또 졌다는 것이다! 눈이 안 보여도 계속했다는 것이다!', '악! 후지토라 해병이 국수를 먹다 하늘에서 돌을 불렀다는 것이다! 국물은 한 방울도 안 흘렸다는 것이다!', '악! 후지토라 해병이 {맹주}의 마당 돌을 띄워 놓고 갔다는 것이다! 아직도 떠 있다는 것이다!'] },
  { id: 'jangbogo', n: '장보고', t: '바다의 왕', at: '해상왕', cls: 'mar', era: { rg: '한국', age: '남북국', set: ['신라', '바다'] },
    look: { hat: 'hbandB', beard: 'short', hair: '#1e1a22', pal: { a: '#2f5a7a', A: '#1e3c52', b: '#d8b450', q: '#c8c0b0', Q: '#8a8478', m: '#aab2c2' }, px: '#2f5a7a' },
    sk: { name: '청해진 바닷길', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'haste', vfx: 'jang',
      eff: [{ t: 'buff', s: 'quick', p: 35, dur: 15 }, { t: 'gauge', v: 40 }, { t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 12 }],
      desc: '모든 아군의 행동 소모 −35% (15초), 게이지 +40, 보호막(공격의 80%).', fl: '악! 바다에 길을 내면 세상이 이어진다는 것이다!',
      aw: { name: '세 나라의 바닷길', eff: [{ t: 'buff', s: 'quick', p: 45, dur: 16 }, { t: 'gauge', v: 55 }, { t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 14 }], desc: '모든 아군의 행동 소모 −45% (16초), 게이지 +55, 보호막(공격의 120%).' } },
    con: { k: 'home', d: '싸움을 시작한 자리 곁에서 세고, 멀리 나가면 약하다' },
    q: '악! 바다에 길을 내면 세상이 이어진다는 것이다!', lw: '바닷길은 끊기지 않는다는 것이다.', ep: '세 나라의 배가 이 사람 앞에서 돛을 내렸다',
    an: ['장보고가 바다 건너 장사꾼에게 김치를 팔았다. 배 한 척이 통째로 매웠다는 것이다.', '장보고가 {맹주}에게 배를 한 척 주겠다고 했다. 마을에는 물이 없었다.', '장보고는 해적을 잡으면 노를 젓게 했다. 해적들이 노 젓기 대회에서 일등을 했다. 악!'] },

  { id: 'guanyu', n: '관우', t: '수염이 멋진 장수', at: '무신', cls: 'pike', era: { rg: '중국', age: '삼국', set: ['삼국지', '촉'] },
    look: { hat: 'gwan', beard: 'long', hair: '#1e1a22', pal: { a: '#2e6a3e', A: '#1c4428', b: '#d8b450', q: '#2e6a3e', Q: '#1c4428', m: '#c8ccd6', s: '#d88a6a', S: '#a85a44' }, back: 'cape', px: '#2e6a3e' },
    sk: { name: '청룡 언월도', tg: 'dir', len: 4, fx: 'thrust', ic: 'skewer', vfx: 'guan',
      eff: [{ t: 'dmg', m: 2.7, vs: 'slow', vx: 1.3 }, { t: 'knock', n: 1 }, { t: 'gauge', v: -40 }],
      desc: '큰 칼을 휘둘러 직선 4칸에 270% (둔화된 적에게 1.3배), 밀어내고 게이지를 깎는다.', fl: '술이 식기 전에 돌아왔다.',
      aw: { name: '오관을 지나며', len: 5, eff: [{ t: 'dmg', m: 3.5, vs: 'slow', vx: 1.3 }, { t: 'knock', n: 1 }, { t: 'gauge', v: -50 }, { t: 'status', s: 'mark', dur: 10, p: 25 }], desc: '직선 5칸에 350% (둔화된 적에게 1.3배), 밀어내고 게이지를 깎고 표식(+25%).' } },
    con: { k: 'duel', d: '맞선 적이 하나면 세고, 적이 몰려 있으면 약하다' },
    q: '의리는 칼보다 무겁다.', lw: '형님, 먼저 갑니다.', ep: '의리 하나로 천 리를 걸었다',
    an: ['관우가 수염을 주머니에 넣고 다녔다. 비 오는 날에는 두 겹으로 넣었다.', '관우가 {맹주}와 술을 마셨다. 술이 식기 전에 다 마셨다.', '관우는 책을 읽을 때 한 손으로 수염을 쓰다듬었다. 책장은 다른 사람이 넘겼다.'] },
  { id: 'zhaoyun', n: '조자룡', t: '혼자 달린 장수', at: '상산의 용', cls: 'pike', era: { rg: '중국', age: '삼국', set: ['삼국지', '촉'] },
    look: { hat: 'whelm', hair: '#1e1a22', pal: { a: '#e8eaf0', A: '#a8aec0', b: '#5a8ad0', q: '#f0f2f6', Q: '#b8bec8', m: '#e8eaf0', r: '#f4f6fa', R: '#c8ccd6' }, back: 'cape', px: '#f0f2f6' },
    sk: { name: '장판파 단기', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'charge', vfx: 'zhao',
      eff: [{ t: 'dmg', m: 2.2 }, { t: 'buff', s: 'def', p: 40, dur: 10, to: 'self' }, { t: 'taunt', to: 'foe', r: 2, dur: 5 }],
      desc: '직선 6칸을 홀로 뚫고 달린다. 길 위의 적에게 220%, 내 방어 +40% (10초). 둘레 2칸 적은 나를 노린다.', fl: '온몸이 다 담력이었다.',
      aw: { name: '일신시담', len: 8, eff: [{ t: 'dmg', m: 2.8 }, { t: 'buff', s: 'def', p: 60, dur: 12, to: 'self' }, { t: 'taunt', to: 'foe', r: 3, dur: 6 }], desc: '직선 8칸을 홀로 뚫고 달린다. 280%, 내 방어 +60% (12초). 둘레 3칸 적은 나를 노린다.' } },
    con: { k: 'outnum', d: '적에게 둘러싸이면 세고, 아군이 넉넉하면 약하다' },
    q: '나는 상산의 조자룡이다!', lw: '아이는 무사합니다.', ep: '백만 군 사이를 아이를 품고 지났다',
    an: ['조자룡이 아이를 품에 안고 적진을 지났다. 아이는 내내 잤다.', '조자룡이 {맹주}의 아이를 업어 주었다. 아이가 창을 잡고 놓지 않았다.', '조자룡은 늙어서도 흰 갑옷을 닦았다. 하루에 두 번 닦았다.'] },
  { id: 'leonidas', n: '레오니다스', t: '삼백의 왕', at: '불멸의 왕', cls: 'pike', era: { rg: '서양', age: '고대', set: ['그리스', '스파르타'] },
    look: { hat: 'screst', beard: 'full', hair: '#3a2a22', pal: { a: '#b8803a', A: '#7a5224', b: '#e8c050', q: '#a8202a', Q: '#6a141c', m: '#c8903a' }, back: 'cape', px: '#c8903a' },
    sk: { name: '테르모필레', tg: 'self', area: 'r2', side: 'ally', fx: 'brace', ic: 'brace', vfx: 'leo',
      eff: [{ t: 'buff', s: 'def', p: 50, dur: 15 }, { t: 'buff', s: 'ctr', p: 80, dur: 15 }, { t: 'taunt', to: 'foe', r: 3, dur: 8 }],
      desc: '둘레 2칸 아군의 방어 +50%, 붙어 때린 적을 80%로 되찌른다 (15초). 둘레 3칸 적은 8초 동안 나를 노린다.', fl: '좁은 길에서는 삼백이 삼십만이다.',
      aw: { name: '와서 가져가라', eff: [{ t: 'buff', s: 'def', p: 65, dur: 16 }, { t: 'buff', s: 'ctr', p: 110, dur: 16 }, { t: 'taunt', to: 'foe', r: 4, dur: 10 }, { t: 'buff', s: 'atk', p: 25, dur: 16 }], desc: '둘레 2칸 아군의 방어 +65%, 공격 +25%, 되찌르기 110% (16초). 둘레 4칸 적은 10초 동안 나를 노린다.' } },
    con: { k: 'narrow', d: '벽과 바위로 좁은 길에서 세고, 넓은 들에서는 약하다' },
    q: '와서 가져가 봐라.', lw: '삼백이면 충분했다.', ep: '나그네여, 우리가 여기 누웠다고 전해 다오',
    an: ['레오니다스가 아침마다 찬물에 들어갔다. 겨울에도 들어갔다. 얼음을 깨고 들어갔다.', '레오니다스가 {맹주}에게 방패를 빌려주었다. 「들고 오거나, 위에 누워 오거라.」', '레오니다스는 말을 짧게 했다. 편지에 「만약」 한 마디만 써서 보냈다.'] },

  { id: 'genghis', n: '칭기즈 칸', t: '초원의 바람', at: '푸른 늑대', cls: 'arc', era: { rg: '몽골', age: '중세', set: ['몽골', '정복자'] },
    look: { hat: 'mongol', beard: 'mustache', hair: '#1e1a22', pal: { a: '#6a4a2e', A: '#46301e', b: '#c8a050', q: '#3a5a8a', Q: '#24385a', m: '#aab2c2' }, px: '#8a6a4a' },
    sk: { name: '초원의 바람', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'retreat', vfx: 'genghis',
      eff: [{ t: 'dmg', m: 2.0 }, { t: 'status', s: 'slow', dur: 6 }, { t: 'buff', s: 'quick', p: 30, dur: 10, to: 'self' }],
      desc: '말 위에서 적 넷에게 화살 200%와 둔화. 10초 동안 내 행동 소모 −30%.', fl: '초원에서는 바람보다 빠른 것이 이긴다.',
      aw: { name: '푸른 늑대의 사냥', n: 6, eff: [{ t: 'dmg', m: 2.4 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'buff', s: 'quick', p: 40, dur: 12, to: 'self' }], desc: '적 여섯에게 화살 240%와 둔화. 12초 동안 내 행동 소모 −40%.' } },
    con: { k: 'open', d: '막힌 데 없는 들에서 세고, 숲과 벽 곁에서는 약하다' },
    q: '두려우면 하지 마라. 했으면 두려워 마라.', lw: '초원으로 돌아간다.', ep: '무덤은 초원 어딘가에 있다. 말들만 안다',
    an: ['칭기즈 칸이 말 위에서 밥을 먹고 말 위에서 잤다. 내릴 때가 오히려 어색했다.', '칭기즈 칸이 {맹주}에게 활을 하나 주었다. 당기려면 셋이 필요했다.', '칭기즈 칸은 편지를 말 탄 사람에게 맡겼다. 편지보다 말이 먼저 지쳤다.'] },
  { id: 'robinhood', n: '로빈 후드', t: '셔우드 숲의 의적', at: '숲의 왕', cls: 'arc', era: { rg: '서양', age: '중세', set: ['영국', '이야기'] },
    look: { hat: 'feather', beard: 'goatee', hair: '#8a5a32', pal: { a: '#3a7a3a', A: '#245224', b: '#8a5a36', B: '#5e3a22', q: '#2e5e2e', Q: '#1c3c1c' }, px: '#3a7a3a' },
    sk: { name: '셔우드의 화살', tg: 'enemy', rng: [2, 8], fx: 'mark', ic: 'mark', vfx: 'robin',
      eff: [{ t: 'dmg', m: 3.6, vs: 'mark', vx: 1.4 }, { t: 'chain', n: 1, r: 3, m: 0.6 }, { t: 'gauge', v: 20, to: 'ally', r: 2 }],
      desc: '최대 8칸. 적 하나에 360% (표식이 있으면 1.4배), 갈라진 화살이 곁의 적에게 60%. 둘레 2칸 아군의 게이지 +20.', fl: '화살은 부자에게, 몫은 가난한 이에게.',
      aw: { name: '화살을 가르는 화살', eff: [{ t: 'dmg', m: 4.5, vs: 'mark', vx: 1.4 }, { t: 'chain', n: 2, r: 3, m: 0.7 }, { t: 'gauge', v: 30, to: 'ally', r: 3 }], desc: '최대 8칸. 적 하나에 450% (표식이면 1.4배), 곁의 둘에게 70%. 둘레 3칸 아군의 게이지 +30.' } },
    con: { k: 'forest', d: '숲 곁에서 세고, 숲이 없으면 약하다' },
    q: '부자에게서 빼앗아 가난한 이에게!', lw: '화살이 떨어진 곳에 묻어 다오.', ep: '마지막 화살이 떨어진 곳',
    an: ['로빈 후드가 활쏘기 대회에 몰래 나갔다. 일등을 하고 상은 받지 않았다.', '로빈 후드가 {맹주}의 지갑을 들고 갔다. 다음 날 더 무거워져서 돌아왔다.', '로빈 후드는 모자 깃털을 날마다 바꿨다. 숲의 새들이 바빴다.'] },
  { id: 'jangyeongsil', n: '장영실', t: '하늘을 잰 장인', at: '조선의 손', cls: 'arc', era: { rg: '한국', age: '조선', set: ['조선', '발명가'] },
    look: { hat: 'tang', beard: 'short', hair: '#1e1a22', pal: { a: '#3a5a7a', A: '#243c52', b: '#c8a050', q: '#6a4a2e', Q: '#46301e' }, px: '#1e1a22' },
    sk: { name: '신기전', tg: 'tile', rng: [3, 7], area: 'r2', fx: 'arrowRain', ic: 'volley', vfx: 'jangy', fall: { delay: 0.9 }, beats: [0, 0.15, 0.3, 0.45],
      eff: [{ t: 'dmg', m: 0.5 }, { t: 'dmg', m: 0.5, b: 1 }, { t: 'dmg', m: 0.5, b: 2 }, { t: 'dmg', m: 0.5, b: 3 }, { t: 'status', s: 'burn', dur: 8, p: 2, b: 3 }],
      desc: '불화살 수레를 쏘아 올린다. 잠깐 뒤 2칸 반경에 네 번 떨어져 모두 200%, 화상.', fl: '하늘의 시간을 땅으로 옮겨 놓았다.',
      aw: { name: '대신기전', eff: [{ t: 'dmg', m: 0.62 }, { t: 'dmg', m: 0.62, b: 1 }, { t: 'dmg', m: 0.62, b: 2 }, { t: 'dmg', m: 0.64, b: 3 }, { t: 'status', s: 'burn', dur: 10, p: 3, b: 3 }, { t: 'gauge', v: -30, b: 3 }], desc: '잠깐 뒤 2칸 반경에 큰 불화살이 네 번 떨어져 모두 250%, 긴 화상과 게이지 깎기.' } },
    con: { k: 'far', d: '적이 멀리 있을 때 세고, 적이 붙어 있으면 약하다' },
    q: '하늘의 시간을 땅에 옮기겠습니다.', lw: '가마는 다시 만들면 됩니다.', ep: '해와 별과 비를 재던 손',
    an: ['장영실이 물시계를 만들었다. 종이 제때 울리자 마을 닭들이 일을 잃었다.', '장영실이 {맹주}의 집에 비 재는 그릇을 두고 갔다. 그날부터 비가 오면 다들 그릇부터 보았다.', '장영실은 왕의 가마를 만들다 혼났다. 다음 가마는 바퀴가 여섯 개였다.'] },

  { id: 'sunwukong', n: '손오공', t: '하늘과 맞선 원숭이', at: '제천대성', cls: 'cle', era: { rg: '중국', age: '이야기', set: ['서유기', '이야기'] },
    look: { hat: 'gband', monkey: 1, hair: '#c8803a', pal: { a: '#c8402a', A: '#8a2a1c', b: '#e8c050', s: '#e8b888', S: '#c08860', p: '#e8c050' }, prop: 'staff', px: '#e8c050' },
    sk: { name: '분신술 여의봉', tg: 'self', area: 'adj', side: 'enemy', fx: 'fist', fist: true, vfx: 'wukong', wx: [{ k: 'clone' }],
      eff: [{ t: 'dmg', m: 2.0, type: 'magic', stat: 'mix' }, { t: 'knock', n: 1 }, { t: 'summon', type: 'm_sword', n: 2, dur: 20, k: 0.75, ka: 1.1, kh: 1.0, kd: 1.2 }],
      desc: '여의봉을 크게 휘둘러 둘레 모든 적에게 기공 200%, 밀어낸다. 털을 불어 20초 동안 싸울 분신 둘을 부른다.', fl: '털 한 올이 원숭이 한 마리.',
      aw: { name: '칠십이 변화', eff: [{ t: 'dmg', m: 2.6, type: 'magic', stat: 'mix' }, { t: 'knock', n: 2 }, { t: 'summon', type: 'm_sword', n: 3, dur: 24, k: 0.85, ka: 1.2, kh: 1.1, kd: 1.3 }], desc: '둘레 모든 적에게 기공 260%, 2칸 밀어낸다. 24초 동안 싸울 분신 셋을 부른다.' } },
    con: { k: 'healer', d: '신관이 곁에 있으면 머리띠가 조여 약하고, 없으면 세다' },
    q: '나는 제천대성 손오공이다!', lw: '근두운아, 가자.', ep: '하늘에 맞섰고 끝내 제 길을 갔다',
    an: ['손오공이 구름을 타고 마을을 한 바퀴 돌았다. 빨래가 다 말랐다.', '손오공이 {맹주}의 복숭아를 하나 먹었다. 씨는 곱게 심어 두었다.', '손오공은 머리띠 이야기만 나오면 귀를 막았다.'] },
  { id: 'seosan', n: '서산대사', t: '칼을 든 스님', at: '팔도도총섭', cls: 'cle', era: { rg: '한국', age: '조선', set: ['조선', '임진왜란'] },
    look: { head: 'bald', beard: 'white', hair: '#e6e2da', pal: { a: '#8a7a6a', A: '#5e5246', b: '#a8302a', q: '#a8302a', Q: '#6e1e1a', l: '#e8e0d0' }, prop: 'beads', px: '#e8c8a8' },
    sk: { name: '승병의 바람', tg: 'self', area: 'r2', side: 'ally', fx: 'chi', fist: true, ic: 'brace', vfx: 'seosan',
      eff: [{ t: 'aura', r: 2, m: 1.8 }, { t: 'buff', s: 'def', p: 35, dur: 15 }, { t: 'buff', s: 'ctr', p: 60, dur: 15 }],
      desc: '둘레 2칸 아군을 회복하고, 방어 +35%, 붙어 때린 적을 60%로 되친다 (15초).', fl: '눈 덮인 들판은 함부로 걷지 않는다.',
      aw: { name: '오천 승병', eff: [{ t: 'aura', r: 3, m: 2.3 }, { t: 'buff', s: 'def', p: 45, dur: 16 }, { t: 'buff', s: 'ctr', p: 90, dur: 16 }], desc: '둘레 3칸 아군을 크게 회복하고, 둘레 2칸 아군의 방어 +45%, 되치기 90% (16초).' } },
    con: { k: 'elder', d: '나이가 들수록 세고, 젊을 때는 약하다' },
    q: '오늘 내 발자국이 뒤에 오는 이의 길이 된다.', lw: '팔십 년 전엔 저게 나였구나.', ep: '눈 위에 곧은 발자국 하나',
    an: ['서산대사가 일흔셋에 칼을 들었다. 젊은 스님들이 먼저 지쳤다.', '서산대사가 {맹주}에게 차를 따라 주었다. 찻잔이 비면 또 따랐다. 열두 잔을 마셨다.', '서산대사는 눈길을 걸을 때 앞사람 발자국을 꼭 밟았다.'] },
  { id: 'wusong', n: '곤 프릭스', t: '낚싯대를 든 헌터', at: '약속을 지킨 소년', cls: 'cle', era: { rg: '만화', age: '헌터헌터', set: ['만화', '헌터헌터'] },
    look: { head: 'bald', hat: 'rfwusong', back: 'rfwusong', front: 'rfwusong', face: 'rfwusong', prop: 'rfwusong', hair: '#1e2a22', pal: { eye: '#7a4a2c', a: '#3a8a4a', A: '#245e30', b: '#e8802a', r: '#e8802a', R: '#a8561a', l: '#3a8a4a', p: '#3a8a4a' }, px: '#3a8a4a' },
    sk: { name: '쟈쟈켄', tg: 'enemy', rng: [1, 1], fx: 'fist', fist: true, vfx: 'wusong', beats: [0.15, 0.35, 0.6],
      eff: [{ t: 'dmg', m: 1.1 }, { t: 'dmg', m: 1.1, b: 1 }, { t: 'dmg', m: 1.6, b: 2 }, { t: 'gauge', v: -40, b: 2 }],
      desc: '붙은 적 하나를 가위, 보, 바위로 세 번 때려 모두 380%, 마지막 바위가 게이지를 깎는다.', fl: '처음은 주먹! 가위, 바위, 보!',
      aw: { name: '쟈쟈켄 바위', eff: [{ t: 'dmg', m: 1.4 }, { t: 'dmg', m: 1.4, b: 1 }, { t: 'dmg', m: 2.0, b: 2 }, { t: 'gauge', v: -50, b: 2 }, { t: 'knock', n: 2, b: 2 }], desc: '붙은 적을 양쪽에서 네 번 친 뒤 금빛 바위로 밀어 모두 480%. 게이지를 깎고 최대 2칸 날려 보낸다.' } },
    con: { k: 'beast', d: '짐승과 거인을 잘 아는 헌터라 그들에게 세고, 다른 적에게는 조금 약하다' },
    q: '처음은 주먹! 가위, 바위, 보!', lw: '아빠, 드디어 찾았어.', ep: '아빠를 찾아 세상을 다 돌았다',
    an: ['곤이 낚싯대로 늪의 큰 물고기를 낚았다. 마을 사람 모두가 사흘을 먹었다.', '곤이 {맹주}의 개와 금세 친해졌다. 개가 그 뒤로 곤만 따라다녔다.', '곤은 냄새로 비가 올 줄 알았다. 우산은 한 번도 안 챙겼다.'] },

  { id: 'heojun', n: '허준', t: '동의보감을 쓴 의원', at: '어의', cls: 'mon', era: { rg: '한국', age: '조선', set: ['조선', '의원'] },
    look: { hat: 'tang', beard: 'short', hair: '#1e1a22', pal: { a: '#3a6a5a', A: '#244638', b: '#e8e0d0', q: '#e8e0d0', Q: '#b8b0a0' }, prop: 'needle', px: '#1e1a22' },
    sk: { name: '동의보감', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', vfx: 'heojun',
      eff: [{ t: 'heal', m: 1.6 }, { t: 'cleanse' }, { t: 'buff', s: 'def', p: 20, dur: 12 }],
      desc: '모든 아군을 회복하고 상태 이상을 푼다. 방어 +20% (12초).', fl: '병은 약보다 먼저 사람을 본다.',
      aw: { name: '스물다섯 권의 책', eff: [{ t: 'heal', m: 2.1 }, { t: 'cleanse' }, { t: 'buff', s: 'def', p: 30, dur: 14 }, { t: 'buff', s: 'shd', m: 0.6, dur: 12 }], desc: '모든 아군을 크게 회복하고 상태 이상을 푼다. 방어 +30% (14초), 보호막(마공의 60%).' } },
    con: { k: 'time', d: '싸움이 길어질수록 세고, 막 시작했을 때는 약하다' },
    q: '병은 약보다 먼저 마음에서 고친다.', lw: '책은 다 썼다. 됐다.', ep: '아픈 이의 손을 가장 오래 잡은 사람',
    an: ['허준이 약초를 캐러 산에 갔다. 사흘 만에 바구니 셋을 지고 왔다.', '허준이 {맹주}의 맥을 짚었다. 「밥을 거르셨군요.」 맞았다.', '허준은 책을 쓰다 잠들면 붓을 쥔 채로 잤다.'] },
  { id: 'nightingale', n: '나이팅게일', t: '등불을 든 여인', at: '크림의 천사', cls: 'mon', era: { rg: '서양', age: '근대', set: ['영국', '의원'] },
    look: { head: 'veil', hair: '#5a3a2a', pal: { a: '#f0f0f4', A: '#b8bcc8', b: '#3a4a6a', h: '#5a3a2a' }, prop: 'lamp', px: '#f0f0f4', sx: 'f' },
    sk: { name: '등불을 든 여인', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp', vfx: 'night',
      eff: [{ t: 'mend', r: 6, m: 3.0 }, { t: 'heal', m: 0.8 }, { t: 'buff', s: 'quick', p: 20, dur: 12 }],
      desc: '가장 다친 아군 하나를 크게 고치고, 모든 아군을 조금 회복한다. 행동 소모 −20% (12초).', fl: '밤에도 등불은 병실을 돌았다.',
      aw: { name: '꺼지지 않는 등불', eff: [{ t: 'mend', r: 7, m: 4.0 }, { t: 'heal', m: 1.1 }, { t: 'buff', s: 'quick', p: 30, dur: 14 }, { t: 'cleanse' }], desc: '가장 다친 아군을 아주 크게 고치고, 모두 회복, 상태 이상을 푼다. 행동 소모 −30% (14초).' } },
    con: { k: 'hurtAllies', d: '다친 아군이 많을수록 세고, 모두 멀쩡하면 약하다' },
    q: '나는 핑계를 대지도, 받지도 않았다.', lw: '등불을 꺼뜨리지 마세요.', ep: '밤마다 등불 하나가 병실을 돌았다',
    an: ['나이팅게일이 병실 숫자를 그림으로 그렸다. 그림을 본 장군들이 조용해졌다.', '나이팅게일이 {맹주}에게 손부터 씻으라고 했다. 세 번 씻었다.', '나이팅게일은 밤에 등불을 들고 다녔다. 아픈 이들이 그림자에 대고 인사했다.'] },
  { id: 'huatuo', n: '코쵸 시노부', t: '벌레 기둥', at: '나비 저택의 주인', cls: 'mon', era: { rg: '만화', age: '귀멸의 칼날', set: ['만화', '귀멸의 칼날', '의원'] },
    look: { head: 'bald', hat: 'rfhuatuo', back: 'rfhuatuo', front: 'rfhuatuo', face: 'rfhuatuo', prop: 'rfhuatuo', hair: '#2a2038', sx: 'f', pal: { eye: '#8a5ac0', a: '#2a2430', A: '#1a1620', b: '#c8a050', q: '#f0f0f0', Q: '#8ad0c8' }, px: '#8ad0c8' },
    sk: { name: '나비의 춤', tg: 'self', area: 'r2', side: 'enemy', fx: 'holy', ic: 'sun', vfx: 'huatuo',
      eff: [{ t: 'gauge', v: -60 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'heal', m: 1.5, to: 'ally', r: 2 }, { t: 'gauge', v: -20, to: 'ally', r: 2 }],
      desc: '등꽃 독으로 둘레 2칸 적을 잠재운다 (게이지 −60, 둔화). 둘레 2칸 아군을 약으로 회복하지만 약 기운에 아군 게이지도 −20.', fl: '사이좋게 지내면 좋을 텐데요.',
      aw: { name: '나비 저택의 약', eff: [{ t: 'gauge', v: -80 }, { t: 'status', s: 'slow', dur: 12 }, { t: 'heal', m: 2.0, to: 'ally', r: 3 }, { t: 'buff', s: 'def', p: 25, dur: 12, to: 'ally', r: 3 }], desc: '둘레 2칸 적을 깊이 잠재운다 (게이지 −80, 둔화). 둘레 3칸 아군을 크게 회복, 방어 +25% (12초).' } },
    con: { k: 'none', d: '약 기운이 아군에게도 번져 게이지를 깎는다 (각성하면 사라진다)' },
    q: '도깨비와도 사이좋게 지내면 좋을 텐데요.', lw: '언니, 나 잘했지?', ep: '웃는 얼굴로 끝까지 싸웠다',
    an: ['시노부가 웃으며 쓴 약을 내밀었다. 웃고 있어서 더 무서웠다.', '시노부는 걸을 때 소리가 나지 않았다. 나비가 먼저 날아와 알려 주었다.', '시노부가 {맹주}의 팔을 보고 「주사 한 대 맞을까요?」 했다. {맹주}는 그날 일찍 잤다.'] },

  { id: 'sejong', n: '세종대왕', t: '글자를 만든 왕', at: '성군', cls: 'mag', era: { rg: '한국', age: '조선', set: ['조선', '임금'] },
    look: { hat: 'ikseon', beard: 'short', hair: '#1e1a22', pal: { a: '#c0303a', A: '#8a1e26', b: '#e8c050', B: '#b08a2a', q: '#c0303a', Q: '#8a1e26', c: '#e8c050' }, prop: 'book', px: '#1e1a22' },
    sk: { name: '훈민정음', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'thunder', ic: 'bolt', vfx: 'sejong', wx: [{ k: 'uc', v: 15 }],
      eff: [{ t: 'dmg', m: 2.0, type: 'magic' }, { t: 'status', s: 'mark', dur: 10, p: 20 }],
      desc: '스물여덟 글자가 2칸 반경에 쏟아져 마법 200%, 표식. 다른 모든 아군의 필살 게이지 +15.', fl: '백성이 쉽게 익혀 날마다 편히 쓰게 하고자 한다.',
      aw: { name: '집현전의 밤', wx: [{ k: 'uc', v: 25 }], eff: [{ t: 'dmg', m: 2.6, type: 'magic' }, { t: 'status', s: 'mark', dur: 12, p: 25 }, { t: 'buff', s: 'atk', p: 15, dur: 12, to: 'ally' }], desc: '2칸 반경에 글자가 쏟아져 마법 260%, 표식(+25%). 다른 모든 아군의 필살 게이지 +25, 공격 +15% (12초).' } },
    con: { k: 'classes', d: '부대에 병과가 고루 있을수록 세고, 한 병과뿐이면 약하다' },
    q: '백성이 쉽게 익혀 날마다 편히 쓰게 하고자 한다.', lw: '백성을 부탁한다.', ep: '스물여덟 글자를 남기고 갔다',
    an: ['세종대왕이 밤새 글자를 만들었다. 아침에 신하가 「ㅇ」 하나를 보고 한참 웃었다.', '세종대왕이 {맹주}에게 편지를 썼다. 받침이 하나도 틀리지 않았다.', '세종대왕은 고기를 좋아했다. 의원이 채소를 권하자 채소에 고기를 싸 먹었다.'] },
  { id: 'zhugeliang', n: '제갈량', t: '바람을 부른 군사', at: '와룡', cls: 'mag', era: { rg: '중국', age: '삼국', set: ['삼국지', '촉'] },
    look: { hat: 'ryungeon', beard: 'long', hair: '#1e1a22', pal: { a: '#e8e8f0', A: '#a8acb8', b: '#3a4a6a', q: '#3a4a6a', Q: '#242e44', c: '#9fd8e0' }, prop: 'fan', px: '#3a4a6a' },
    sk: { name: '동남풍', tg: 'dir', len: 6, fx: 'fire', ic: 'gust', vfx: 'zhuge',
      eff: [{ t: 'dmg', m: 2.3, type: 'magic' }, { t: 'status', s: 'burn', dur: 10, p: 3 }, { t: 'knock', n: 1 }],
      desc: '부채로 동남풍을 불러 직선 6칸에 불바람 230%, 화상을 남기고 밀어낸다.', fl: '바람은 사흘 뒤 동남쪽에서 분다.',
      aw: { name: '적벽의 불바람', len: 8, eff: [{ t: 'dmg', m: 3.0, type: 'magic' }, { t: 'status', s: 'burn', dur: 12, p: 4 }, { t: 'knock', n: 1 }, { t: 'gauge', v: -30 }], desc: '직선 8칸에 불바람 300%, 긴 화상, 밀어내고 게이지를 깎는다.' } },
    con: { k: 'first', d: '한 싸움의 첫 계책이 가장 세다. 두 번째부터는 약하다' },
    q: '몸을 굽혀 힘을 다하고, 죽은 뒤에야 그친다.', lw: '북쪽 하늘의 별이 진다.', ep: '부채 하나로 바람을 빌렸다',
    an: ['제갈량이 화살 십만 개를 빌려 왔다. 갚지는 않았다.', '제갈량이 {맹주}의 집에 세 번 찾아오면 나가겠다고 했다. 두 번째에 나왔다.', '제갈량은 부채를 겨울에도 들고 다녔다. 부채질은 하지 않았다.'] },
  { id: 'merlin', n: '고죠 사토루', t: '눈가리개 선생님', at: '가장 센 주술사', cls: 'mag', era: { rg: '만화', age: '주술회전', set: ['만화', '주술회전'] },
    look: { head: 'bald', hat: 'rfmerlin', back: 'rfmerlin', front: 'rfmerlin', face: 'rfmerlin', prop: 'rfmerlin', hair: '#f0f4f8', pal: { a: '#22263a', A: '#141726', b: '#3a4060', c: '#8ad8ff', q: '#22263a', Q: '#141726' }, px: '#22263a' },
    sk: { name: '허식 자', tg: 'enemy', rng: [1, 6], fx: 'thunder', ic: 'bolt', vfx: 'merlin', fall: { delay: 0.8 },
      eff: [{ t: 'dmg', m: 3.6, type: 'magic', stat: 'mix' }, { t: 'gauge', v: -40 }],
      desc: '푸른 힘과 붉은 힘을 합친 보랏빛 구슬을 쏜다. 잠깐 뒤 적 하나에 마법 360%, 게이지를 깎는다.', fl: '괜찮아, 나는 가장 세니까.',
      aw: { name: '무량공처', eff: [{ t: 'dmg', m: 4.5, type: 'magic', stat: 'mix' }, { t: 'gauge', v: -50 }, { t: 'chain', n: 2, r: 2, m: 0.6, type: 'magic', stat: 'mix' }], desc: '잠깐 뒤 적 하나에 마법 450%, 게이지를 깎고 곁의 둘에게 빛이 옮겨 간다 (60%).' } },
    con: { k: 'young', d: '한창때일수록 세다. 젊을수록 세고, 늙으면 약하다' },
    q: '괜찮아, 나는 가장 세니까.', lw: '참 재미있었어.', ep: '가장 센 사람도 제자를 믿고 떠났다',
    an: ['고죠가 달콤한 떡을 한 상자 사 왔다. 나눠 주기 전에 혼자 반을 먹었다.', '고죠는 눈을 가리고도 앞사람 표정을 맞혔다. 그러고는 꼭 놀렸다.', '고죠가 {맹주}에게 손을 내밀었다. 아무리 가까이 가도 닿지 않았다.'] },

  { id: 'dracula', n: '드라큘라', t: '밤의 백작', at: '어둠의 왕', cls: 'sha', era: { rg: '서양', age: '전설', set: ['이야기', '밤'] },
    look: { hat: 'slick', hair: '#141018', pal: { a: '#1e1a26', A: '#100c16', b: '#c0303a', q: '#1e1a26', Q: '#a8202a', s: '#e8dcd8', S: '#bcaaa8' }, back: 'collar', px: '#141018' },
    sk: { name: '피의 밤', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'drain', vfx: 'dracula',
      eff: [{ t: 'dmg', m: 1.6, type: 'magic', drain: 0.5 }, { t: 'buff', s: 'def', p: -20, dur: 10 }],
      desc: '박쥐 떼가 둘레 2칸 적을 물어 흑마법 160%, 준 피해의 절반만큼 내가 회복. 방어 −20% (10초).', fl: '나는 포도주는 마시지 않소.',
      aw: { name: '영원한 밤', eff: [{ t: 'dmg', m: 2.1, type: 'magic', drain: 0.7 }, { t: 'buff', s: 'def', p: -30, dur: 12 }, { t: 'status', s: 'slow', dur: 8 }], desc: '둘레 2칸 적에게 흑마법 210%, 준 피해의 70%만큼 회복. 방어 −30% (12초)와 둔화.' } },
    con: { k: 'nowater', d: '흐르는 물을 건너지 못한다. 물가에서 약하고, 마른 땅에서 세다' },
    q: '나는… 포도주는 마시지 않소.', lw: '해가… 뜨는군.', ep: '해 뜨기 전에 다시 오겠소',
    an: ['드라큘라가 거울 앞에 섰다. 거울에는 망토만 보였다.', '드라큘라가 {맹주}의 집에 들어오려면 초대가 필요했다. 문 앞에서 사흘을 기다렸다.', '드라큘라는 마늘 이야기가 나오면 자리를 피했다.'] },
  { id: 'faust', n: '쿠라피카', t: '붉은 눈의 생존자', at: '사슬잡이', cls: 'sha', era: { rg: '만화', age: '헌터헌터', set: ['만화', '헌터헌터'] },
    look: { head: 'bald', hat: 'rffaust', back: 'rffaust', front: 'rffaust', face: 'rffaust', prop: 'rffaust', hair: '#e8d070', pal: { eye: '#6a5a3a', a: '#2a4a9a', A: '#1a3068', b: '#e8c050', q: '#f0ece4', Q: '#c0bcb0' }, px: '#2a4a9a' },
    sk: { name: '절대 시간', tg: 'tile', rng: [1, 5], area: 'r2', fx: 'poison', ic: 'plague', vfx: 'faust', wx: [{ k: 'self', cur: 0.2 }],
      eff: [{ t: 'dmg', m: 1.9, type: 'magic' }, { t: 'status', s: 'poison', dur: 10, p: 5 }, { t: 'buff', s: 'atk', p: 30, dur: 12, to: 'self' }],
      desc: '붉은 눈을 뜨고 사슬을 펼친다. 2칸 반경에 마법 190%와 강한 중독. 내 공격 +30% (12초). 값으로 지금 체력의 20%를 낸다.', fl: '두려운 것은 이 분노가 식는 것이다.',
      aw: { name: '심판의 사슬', eff: [{ t: 'dmg', m: 2.4, type: 'magic' }, { t: 'status', s: 'poison', dur: 12, p: 6 }, { t: 'buff', s: 'atk', p: 40, dur: 14, to: 'self' }, { t: 'gauge', v: -30 }], desc: '2칸 반경에 마법 240%와 아주 강한 중독, 게이지 깎기. 내 공격 +40% (14초). 지금 체력의 20%를 낸다.' } },
    con: { k: 'deal', d: '늘 세게 나가지만, 쓸 때마다 서약의 값으로 지금 체력의 20%를 낸다' },
    q: '두려운 것은 이 분노가 식는 것이다.', lw: '친구들 눈을 다 찾았다.', ep: '붉은 눈들을 고향에 돌려보냈다',
    an: ['쿠라피카가 책을 읽다 밤을 새웠다. 아침에도 같은 자세였다.', '쿠라피카는 거미를 보면 말이 없어졌다. 마을 아이들이 거미를 치워 주었다.', '쿠라피카가 {맹주}와 약속을 했다. 새끼손가락에 사슬이 감겨 있었다.'] },
  { id: 'nostradamus', n: '아이젠 소스케', t: '안경을 벗은 배신자', at: '하늘에 서려는 자', cls: 'sha', era: { rg: '만화', age: '블리치', set: ['만화', '블리치'] },
    look: { head: 'bald', hat: 'rfnostradamus', back: 'rfnostradamus', front: 'rfnostradamus', face: 'rfnostradamus', prop: 'rfnostradamus', hair: '#5a3a26', pal: { eye: '#5a3a26', a: '#f0ece4', A: '#c0bcb0', b: '#6a4a9a', q: '#f0ece4', Q: '#c0bcb0', c: '#c8b8ff' }, px: '#f0ece4' },
    sk: { name: '흑관', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'meteor', vfx: 'nostra', fall: { delay: 1.0 },
      eff: [{ t: 'dmg', m: 2.0, type: 'magic' }, { t: 'status', s: 'mark', dur: 12, p: 25 }, { t: 'gauge', v: -30 }],
      desc: '주문을 외워 떨어질 자리를 미리 알린다. 잠깐 뒤 2칸 반경에 검은 관이 닫혀 200%, 표식과 게이지 깎기.', fl: '동경은 이해에서 가장 먼 마음이다.',
      aw: { name: '경화수월', eff: [{ t: 'dmg', m: 2.6, type: 'magic' }, { t: 'status', s: 'mark', dur: 14, p: 30 }, { t: 'gauge', v: -40 }, { t: 'buff', s: 'def', p: -25, dur: 12 }], desc: '잠깐 뒤 2칸 반경에 검은 관이 닫혀 260%, 표식(+30%), 게이지 깎기, 방어 −25% (12초).' } },
    con: { k: 'prophecy', d: '경화수월은 진짜일 때도, 헛것일 때도 있다. 진짜면 크게 세다' },
    q: '동경은 이해에서 가장 먼 마음이다.', lw: '하늘의 자리는 비어 있었다.', ep: '아무도 그의 진짜 얼굴을 보지 못했다',
    an: ['아이젠이 차를 끓여 주었다. 다 마시고 보니 잔이 처음부터 비어 있었다.', '아이젠이 안경을 벗고 머리를 넘겼다. 마을 사람들이 다른 사람인 줄 알았다.', '아이젠이 {맹주}에게 물었다. 「언제부터 내가 여기 있었다고 생각했지?」'] }
];
DS.WI = {};
DS.WI_LIST.forEach(function (w) { DS.WI[w.id] = w; });






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var L2 = [

  { id: 'gyebaek', n: '계백', t: '황산벌의 장군', at: '황산벌의 혼', cls: 'inf', era: { rg: '한국', age: '삼국', set: ['백제', '삼국'] },
    look: { hat: 'bjhelm', beard: 'short', hair: '#1e1a22', pal: { a: '#6e2a2a', A: '#4a1a1c', b: '#c8a050', q: '#5a1e20', Q: '#3a1214', m: '#7a7468' }, back: 'cape', px: '#6e2a2a' },
    sk: { name: '오천 결사대', tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', ic: 'brace', vfx: 'gyebaek',
      eff: [{ t: 'dmg', m: 2.2 }, { t: 'buff', s: 'atk', p: 25, dur: 12, to: 'self' }, { t: 'wMore', when: 'alone', m: 1.6, say: '혼자 남았다' }],
      desc: '둘레 모든 적을 베어 220%, 내 공격 +25% (12초). 둘레 2칸에 아군이 없으면 한 번 더 베어 160%.', fl: '다섯 번을 막았다. 여섯 번째도 막을 것이다.',
      aw: { name: '황산벌의 마지막 칼', eff: [{ t: 'dmg', m: 2.8 }, { t: 'buff', s: 'atk', p: 35, dur: 14, to: 'self' }, { t: 'wMore', when: 'alone', m: 2.0, say: '혼자 남았다' }], desc: '둘레 모든 적을 베어 280%, 내 공격 +35% (14초). 둘레 2칸에 아군이 없으면 한 번 더 베어 200%.' } },
    con: { k: 'fewAllies', d: '싸움터에 남은 아군이 적을수록 세다. 아군이 많으면 오르는 몫이 거의 없다' },
    q: '살아서 욕을 보느니 죽어서 이름을 남기겠다.', lw: '백제의 땅은 내가 지켰다.', ep: '다섯 번을 막고 여섯 번째에 쓰러졌다',
    an: ['계백이 아이들에게 칼 대신 나무 막대를 쥐여 주었다. 다음 날 마을 울타리가 다 부러져 있었다.', '계백은 밥을 남기는 법이 없었다. 남기면 싸움에서 진다고 믿었다.', '김유신 이야기가 나오면 계백은 말없이 칼을 닦았다.'] },
  { id: 'liubei', n: '유비', t: '덕으로 모은 장수', at: '소열황제', cls: 'inf', era: { rg: '중국', age: '삼국', set: ['삼국지', '촉'] },
    look: { hat: 'lbcap', beard: 'goatee', hair: '#1e1a22', face: 'ears', pal: { a: '#3a7a4a', A: '#245234', b: '#d8b450', q: '#2e6a3e', Q: '#1e4a2a', m: '#aab2c2' }, prop: 'sword2', px: '#3a7a4a' },
    sk: { name: '인덕의 깃발', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'horn', vfx: 'liubei',
      eff: [{ t: 'heal', m: 0.6 }, { t: 'wHealPct', p: 12 }, { t: 'wEndure', dur: 12 }, { t: 'buff', s: 'def', p: 15, dur: 12 }],
      desc: '모든 아군의 체력을 12% 채우고 방어 +15% (12초). 12초 안에 쓰러질 아군은 한 번 체력 1로 버틴다.', fl: '사람이 근본이다.',
      aw: { name: '삼고초려의 깃발', eff: [{ t: 'heal', m: 0.8 }, { t: 'wHealPct', p: 18 }, { t: 'wEndure', dur: 15 }, { t: 'buff', s: 'def', p: 25, dur: 14 }], desc: '모든 아군의 체력을 18% 채우고 방어 +25% (14초). 15초 안에 쓰러질 아군은 한 번 체력 1로 버틴다.' } },
    con: { k: 'company', d: '유비 자신의 공격은 15% 약하다. 둘레에 아군이 없으면 깃발이 반만 선다', u: { dealK: 0.85 } },
    q: '사람이 근본이다.', lw: '아이를 부탁하오. 못나거든 맡으시오.', ep: '짚신을 삼던 손으로 나라를 세웠다',
    an: ['유비가 짚신을 삼아 장에 내다 팔았다. 다 팔고 와서는 도로 다 나눠 주었다.', '유비가 울자 마을 사람 셋이 따라 울었다. 왜 우는지는 아무도 몰랐다.', '유비가 세 번 찾아간 집이 있었다. 네 번째에 그 집 사람이 먼저 나왔다.'] },
  { id: 'caesar', n: '율리우스 카이사르', t: '루비콘을 건넌 자', at: '로마의 독재관', cls: 'inf', era: { rg: '서양', age: '고대', set: ['로마', '고대'] },
    look: { hat: 'laurel', hair: '#5a4a3a', pal: { a: '#c8b88a', A: '#9a8a62', b: '#d8b450', q: '#a8202a', Q: '#6e141c', m: '#c8c0a8' }, back: 'cape', px: '#a8202a' },
    sk: { name: '왔노라 보았노라', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'charge', vfx: 'caesar',
      eff: [{ t: 'dmg', m: 2.4 }, { t: 'wKillG', v: 30 }, { t: 'buff', s: 'def', p: -40, dur: 6, to: 'self' }],
      desc: '직선 5칸을 달려 닿은 적 모두에게 240%. 쓰러뜨린 적 하나마다 내 게이지 +30.', fl: '왔노라, 보았노라, 이겼노라.',
      aw: { name: '이겼노라', len: 6, eff: [{ t: 'dmg', m: 3.0 }, { t: 'wKillG', v: 40 }, { t: 'buff', s: 'def', p: -40, dur: 5, to: 'self' }], desc: '직선 6칸을 달려 닿은 적 모두에게 300%. 쓰러뜨린 적 하나마다 내 게이지 +40.' } },
    con: { k: 'none', d: '돌진한 뒤 잠깐(6초) 내 방어가 40% 떨어진다' },
    q: '왔노라, 보았노라, 이겼노라.', lw: '너마저냐.', ep: '강을 건너고 돌아오지 않았다',
    an: ['카이사르가 시냇물 앞에서 한참 서 있었다. 그러고는 결국 신발을 벗고 건넜다.', '카이사르가 편지를 셋 받아 셋 다 동시에 읽었다. 답장은 하나도 쓰지 않았다.', '카이사르가 생일 잔치에서 자기 이야기를 세 시간 했다. 손님들이 박수를 쳤다.'] },
  { id: 'tanjiro', n: '카마도 탄지로', t: '물의 호흡', at: '해의 호흡', cls: 'inf', era: { rg: '이야기', age: '만화', set: ['이야기', '만화'] },
    look: { face: 'scarF', front: 'check', hair: '#5a2422', pal: { a: '#2a2a30', A: '#18181e', b: '#e8e2d0', q: '#3a8a5a', Q: '#1e1e24', m: '#3a3a44' }, px: '#3a8a5a' },
    sk: { name: '물의 호흡', tg: 'enemy', rng: [1, 2], fx: 'water', ic: 'wave', vfx: 'tanjiro', beats: [0.15, 0.35, 0.55],
      eff: [{ t: 'dmg', m: 0.9 }, { t: 'dmg', m: 0.9, b: 1 }, { t: 'dmg', m: 1.0, b: 2 }, { t: 'wMore', when: 'water', m: 0.9, b: 2, say: '물가의 칼' }, { t: 'gauge', v: -35, to: 'self', b: 2 }],
      desc: '물결 같은 베기로 앞의 적을 세 번 쳐 모두 280%. 물가에 서 있으면 한 번 더 쳐 90%.', fl: '마음을 불태워라.',
      aw: { name: '해의 호흡', eff: [{ t: 'dmg', m: 1.1 }, { t: 'dmg', m: 1.1, b: 1 }, { t: 'dmg', m: 1.3, b: 2 }, { t: 'wMore', when: 'water', m: 1.1, b: 2, say: '물가의 칼' }, { t: 'gauge', v: -25, to: 'self', b: 2 }, { t: 'status', s: 'burn', dur: 6, p: 3, b: 2 }], desc: '앞의 적을 세 번 쳐 모두 350%, 불태운다. 물가에 서 있으면 한 번 더 쳐 110%.' } },
    con: { k: 'none', d: '쓸 때마다 숨을 골라 내 게이지가 35 준다 (각성하면 25)' },
    q: '마음을 불태워라.', lw: '동생을 부탁해.', ep: '끝까지 냄새로 길을 찾았다',
    an: ['탄지로가 먼 곳의 국 냄새를 맡고 길을 찾아왔다. 국은 이미 식어 있었다.', '탄지로가 박치기로 문을 열었다. 문이 아니라 벽이었다.', '탄지로는 숯을 팔던 시절 이야기를 하며 늘 웃었다.'] },
  { id: 'jonsnow', n: '존 스노우', t: '장벽의 경비대장', at: '북쪽의 왕', cls: 'inf', era: { rg: '이야기', age: '드라마', set: ['이야기', '드라마'] },
    look: { hat: 'curls', beard: 'stubble', hair: '#1a1618', front: 'furcol', pal: { a: '#26222a', A: '#16141a', b: '#5a5458', q: '#1e1a20', Q: '#121014', m: '#9aa2b0' }, back: 'cape', px: '#26222a' },
    sk: { name: '겨울이 온다', tg: 'self', area: 'r2', side: 'enemy', fx: 'frost', ic: 'gust', vfx: 'jonsnow', beats: [0.1, 0.6],
      eff: [{ t: 'status', s: 'slow', dur: 10 }, { t: 'dmg', m: 1.0, type: 'magic', stat: 'atk' }, { t: 'dmg', m: 1.2, type: 'magic', stat: 'atk', vs: 'slow', vx: 1.5, b: 1 }],
      desc: '둘레 2칸에 눈보라를 일으켜 적을 느리게 하고 100%. 이어 얼어붙은 적에게 크게 120% (느린 적에게 1.5배).', fl: '겨울이 오고 있다.',
      aw: { name: '긴 밤', eff: [{ t: 'status', s: 'slow', dur: 12 }, { t: 'dmg', m: 1.3, type: 'magic', stat: 'atk' }, { t: 'dmg', m: 1.5, type: 'magic', stat: 'atk', vs: 'slow', vx: 1.5, b: 1 }, { t: 'buff', s: 'def', p: 20, dur: 12, to: 'self', b: 1 }], desc: '둘레 2칸 적을 느리게 하고 130%, 이어 얼어붙은 적에게 150% (느린 적에게 1.5배). 내 방어 +20% (12초).' } },
    con: { k: 'cold', d: '사막과 용암 곁에서는 눈보라가 약하다. 얼음 땅에서는 세다' },
    q: '겨울이 오고 있다.', lw: '몰랐지만 끝까지 지켰다.', ep: '아무것도 모르던 사람이 여기 쉰다',
    an: ['존 스노우가 마을 사람에게 무엇을 아느냐고 물었다. 모두 아무것도 모른다고 답했다.', '존 스노우가 북쪽 성벽에 혼자 서서 밤을 새웠다. 성벽은 마을에 하나도 없었다.', '존 스노우가 흰 늑대를 닮은 개를 데려왔다. 개는 {맹주}를 더 좋아했다.'] },

  { id: 'gwakjaeu', n: '곽재우', t: '붉은 옷의 장군', at: '천강홍의장군', cls: 'cav', era: { rg: '한국', age: '조선', set: ['조선', '임진왜란'] },
    look: { hat: 'gatR', beard: 'short', hair: '#1e1a22', pal: { a: '#b8282e', A: '#7e1a1e', b: '#e8d8a0', q: '#b8282e', Q: '#7e1a1e', m: '#aab2c2' }, back: 'cape', px: '#b8282e' },
    sk: { name: '홍의장군', tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', ic: 'retreat', vfx: 'gwakjaeu',
      eff: [{ t: 'dmg', m: 1.6 }, { t: 'wDodge', n: 3, ctr: 0.8, dur: 12, expose: 0.15, to: 'self' }],
      desc: '둘레 적을 베어 160%. 12초 동안 붉은 옷이 여럿으로 보여 공격을 세 번 피하고, 피할 때마다 80%로 되친다.', fl: '나라가 위태로우니 선비도 칼을 든다.',
      aw: { name: '천강홍의', eff: [{ t: 'dmg', m: 2.0 }, { t: 'wDodge', n: 4, ctr: 1.0, dur: 14, expose: 0.15, to: 'self' }], desc: '둘레 적을 베어 200%. 14초 동안 공격을 네 번 피하고, 피할 때마다 100%로 되친다.' } },
    con: { k: 'none', d: '피하는 동안에는 남을 지키지 못해, 둘레 2칸 아군이 받는 피해가 15% 늘어난다' },
    q: '나라가 위태로우니 선비도 칼을 든다.', lw: '붉은 옷을 벗겨 주게. 쉬어야겠네.', ep: '붉은 옷 한 벌로 고을을 지켰다',
    an: ['곽재우가 붉은 옷을 빨아 널었다. 그날 밤 적이 붉은 옷만 보고 달아났다.', '곽재우가 벼슬을 받고도 사흘 만에 고향으로 돌아왔다. 밭이 걱정이라 했다.', '아이들이 붉은 천을 두르고 홍의장군 놀이를 했다. 곽재우가 적 역을 맡았다.'] },
  { id: 'lubu', n: '여포', t: '적토마의 주인', at: '천하제일 장수', cls: 'cav', era: { rg: '중국', age: '삼국', set: ['삼국지'] },
    look: { hat: 'pheas', hair: '#1e1a22', pal: { a: '#8a2a2a', A: '#5a1a1a', b: '#e2b848', q: '#c8302e', Q: '#8a1e1e', m: '#c8c0b0' }, back: 'cape', px: '#8a2a2a' },
    sk: { name: '천하무쌍', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'charge', vfx: 'lubu',
      eff: [{ t: 'dmg', m: 2.2 }, { t: 'wTop', m: 1.2 }, { t: 'gauge', v: -30 }],
      desc: '적토마로 직선 6칸을 지나가며 닿은 적 모두에게 220%, 게이지를 깎는다. 그 가운데 가장 센 적에게 120% 더.', fl: '사람 가운데 여포, 말 가운데 적토.',
      wx: [{ k: 'sour', v: 25, p: -10, dur: 8 }],
      aw: { name: '방천화극', len: 7, eff: [{ t: 'dmg', m: 2.7 }, { t: 'wTop', m: 1.5 }, { t: 'gauge', v: -40 }], desc: '직선 7칸을 지나가며 닿은 적 모두에게 270%, 게이지를 깎는다. 가장 센 적에게 150% 더.' } },
    con: { k: 'none', d: '믿기 어려운 장수다. 쓸 때마다 가장 가까운 아군 하나의 게이지가 25 줄고 공격이 10% 준다 (8초)' },
    q: '사람 가운데 여포, 말 가운데 적토.', lw: '적토야, 너는 살아라.', ep: '아무도 이기지 못했으나 아무도 믿지 않았다',
    an: ['여포가 주인을 세 번 바꿨다는 소문이 돌았다. 여포는 네 번이라고 고쳐 주었다.', '여포가 적토마에게 먼저 밥을 주고 자기는 나중에 먹었다.', '여포가 활로 먼 창끝을 맞혀 싸움을 말렸다. 그리고 그 둘에게 돈을 받았다.'] },
  { id: 'hannibal', n: '키르아', t: '번개 암살자', at: '신속의 소년', cls: 'cav', era: { rg: '만화', age: '헌터헌터', set: ['만화', '헌터헌터'] },
    look: { head: 'bald', hat: 'rfhannibal', back: 'rfhannibal', front: 'rfhannibal', face: 'rfhannibal', prop: 'rfhannibal', hair: '#e8ecf4', pal: { eye: '#3a6ad0', a: '#e8ecf4', A: '#b0b6c6', b: '#2a3a8a', q: '#2a3a8a', Q: '#1a2458', m: '#b8c0d0' }, px: '#2a3a8a' },
    sk: { name: '신속', tg: 'enemy', rng: [1, 6], leap: true, fx: 'thrust', ic: 'hunt', vfx: 'hannibal',
      eff: [{ t: 'dmg', m: 2.8 }, { t: 'wBehind' }, { t: 'wHold', dur: 2.5 }],
      desc: '번개처럼 적의 뒤로 돌아가 크게 친다 (280%). 뒤를 맞은 적은 찌릿해서 2.5초 동안 움직이지 못한다.', fl: '발소리는 내지 않는다.',
      aw: { name: '질풍신뢰', eff: [{ t: 'dmg', m: 3.4 }, { t: 'wBehind' }, { t: 'wHold', dur: 3.5 }, { t: 'buff', s: 'atk', p: 20, dur: 12, to: 'self' }], desc: '적의 뒤로 돌아가 크게 친다 (340%). 뒤를 맞은 적은 3.5초 동안 움직이지 못한다. 내 공격 +20% (12초).' } },
    con: { k: 'elephant', d: '물가에서는 전기가 새어 약하다. 마른 땅에서는 세다' },
    q: '곤, 너는 빛이야.', lw: '초코 로봇, 하나만 더.', ep: '어둠에서 나와 친구 곁에 섰다',
    an: ['키르아가 과자 가게의 초코 로봇을 몽땅 샀다. 가게 주인이 일찍 문을 닫았다.', '키르아가 아이들에게 소리 없이 걷는 법을 가르쳤다. 그 뒤로 숨바꼭질이 끝나지 않았다.', '키르아가 {맹주}의 등 뒤에 서 있었다. 언제부터였는지 아무도 몰랐다.'] },
  { id: 'gangkamchan', n: '강감찬', t: '귀주의 별', at: '귀주의 큰 별', cls: 'cav', era: { rg: '한국', age: '고려', set: ['고려'] },
    look: { hat: 'starhelm', beard: 'short', hair: '#1e1a22', pal: { a: '#3a4a6a', A: '#26324a', b: '#e2c058', q: '#2a3450', Q: '#1a2236', m: '#8a92a2' }, back: 'cape', px: '#3a4a6a' },
    sk: { name: '귀주대첩', tg: 'dir', len: 6, fx: 'water', ic: 'wave', vfx: 'gangkamchan', beats: [0.2, 0.7],
      eff: [{ t: 'dmg', m: 1.2, type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 10 }, { t: 'dmg', m: 1.4, type: 'magic', stat: 'atk', b: 1 }, { t: 'knock', n: 1, b: 1 }],
      desc: '물길을 막았다 터뜨려 직선 6칸의 적을 두 번 쓸어 모두 260%, 젖게 하고 밀어낸다.', fl: '작은 몸에도 큰 뜻은 들어간다.',
      aw: { name: '귀주의 물길', len: 7, eff: [{ t: 'dmg', m: 1.5, type: 'magic', stat: 'atk' }, { t: 'status', s: 'wet', dur: 12 }, { t: 'dmg', m: 1.7, type: 'magic', stat: 'atk', b: 1 }, { t: 'knock', n: 1, b: 1 }, { t: 'gauge', v: -40, b: 1 }], desc: '직선 7칸의 적을 두 번 쓸어 모두 320%, 젖게 하고 밀어내며 게이지를 깎는다.' } },
    con: { k: 'river', d: '물 곁에서 물길이 크게 열리고, 물이 없는 곳에서는 물길이 작다' },
    q: '작은 몸에도 큰 뜻은 들어간다.', lw: '별이 떨어진 곳에 나를 묻게.', ep: '별이 떨어진 날 태어나 별처럼 지켰다',
    an: ['강감찬이 키 큰 장수 옷을 빌려 입었다. 소매를 세 번 접었다.', '강감찬이 개울을 막아 물고기를 잡았다. 마을 사람들이 귀주대첩이라 불렀다.', '밤하늘에 별이 떨어지자 아이들이 강감찬에게 달려갔다.'] },

  { id: 'daenerys', n: '대너리스', t: '용의 어머니', at: '사슬을 끊는 여왕', cls: 'fly', era: { rg: '이야기', age: '드라마', set: ['이야기', '드라마'] },
    look: { hat: 'silver', hair: '#ece8f0', pal: { a: '#8ab8d8', A: '#5a88a8', b: '#e8e2d0', q: '#6a98b8', Q: '#3a6888', m: '#c8d0dc' }, back: 'dragon', px: '#ece8f0', sx: 'f' },
    sk: { name: '드라카리스', tg: 'dir', len: 5, fx: 'fire', ic: 'gust', vfx: 'daenerys', beats: [0.15, 0.5],
      eff: [{ t: 'dmg', m: 1.2, type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 8, p: 3 }, { t: 'dmg', m: 1.2, type: 'magic', stat: 'atk', b: 1 }, { t: 'hazard', k: 'fire', dur: 5, p: 3, b: 1 }, { t: 'buff', s: 'def', p: -35, dur: 10, to: 'self', b: 1 }],
      desc: '용이 날아올라 직선 5칸에 두 번 불을 뿜어 모두 240%, 불태운다. 불탄 땅이 5초 남아 적을 태운다.', fl: '나는 불에 타지 않는다.',
      aw: { name: '세 마리 용', len: 6, eff: [{ t: 'dmg', m: 1.5, type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 10, p: 4 }, { t: 'dmg', m: 1.5, type: 'magic', stat: 'atk', b: 1 }, { t: 'hazard', k: 'fire', dur: 6, p: 3, b: 1 }, { t: 'buff', s: 'def', p: -25, dur: 10, to: 'self', b: 1 }], desc: '직선 6칸에 두 번 불을 뿜어 모두 300%, 크게 불태운다. 불탄 땅이 6초 남는다.' } },
    con: { k: 'none', d: '용이 쉬는 동안(10초) 대너리스의 방어가 35% 낮다 (각성하면 25%)' },
    q: '나는 불에 타지 않는다.', lw: '용들아, 집으로 가라.', ep: '불 속에서 태어나 불처럼 갔다',
    an: ['대너리스의 용이 대장간 불을 대신 붙여 주었다. 대장장이가 일자리를 잃을까 걱정했다.', '대너리스가 이름을 말하는 데 한참 걸렸다. 칭호가 열 개쯤 되었다.', '대너리스가 아이들에게 용 알을 보여 주었다. 다음 날 아이들이 달걀을 모두 불에 넣었다.'] },
  { id: 'peterpan', n: '피터 팬', t: '자라지 않는 아이', at: '네버랜드의 바람', cls: 'fly', era: { rg: '이야기', age: '옛이야기', set: ['이야기', '옛이야기'] },
    look: { hat: 'pphat', hair: '#a86a3a', pal: { a: '#4a9a4a', A: '#2e6a2e', b: '#8a6a3a', q: '#4a9a4a', Q: '#2e6a2e', m: '#c8c0b0' }, prop: 'fairy', px: '#4a9a4a' },
    sk: { name: '요정 가루', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'haste', vfx: 'peterpan',
      eff: [{ t: 'buff', s: 'quick', p: 20, dur: 10 }, { t: 'wAloft', n: 3, dur: 10 }],
      desc: '모든 아군의 행동 소모 −20% (10초). 가까운 아군 셋이 10초 동안 하늘을 날아 땅의 위험과 붙어 때리는 공격을 피한다.', fl: '두 번째 별에서 오른쪽으로.',
      aw: { name: '네버랜드로', eff: [{ t: 'buff', s: 'quick', p: 30, dur: 14 }, { t: 'wAloft', n: 5, dur: 14 }], desc: '모든 아군의 행동 소모 −30% (14초). 가까운 아군 다섯이 14초 동안 하늘을 난다.' } },
    con: { k: 'none', d: '나이를 먹지 않는 아이라서 아이를 낳지 못한다 (가계에 아이가 없다)', noKid: 1 },
    q: '죽는 것도 아주 큰 모험일 거야.', lw: '두 번째 별에서 오른쪽으로.', ep: '끝내 어른이 되지 않았다',
    an: ['피터 팬이 그림자를 잃어버렸다. {맹주}가 바느질로 붙여 주었다.', '피터 팬이 아이들을 데리고 지붕 위를 날았다. 어른들이 사다리를 모두 꺼냈다.', '피터 팬은 해적 이야기만 나오면 시계 소리를 흉내 냈다.'] },
  { id: 'thor', n: '토르', t: '천둥의 신', at: '아스가르드의 왕자', cls: 'fly', era: { rg: '이야기', age: '북유럽 신화', set: ['신화', '이야기'] },
    look: { hat: 'winghelm', beard: 'full', hair: '#c8582a', pal: { a: '#5a6a8a', A: '#3a4660', b: '#e2c058', q: '#b8282e', Q: '#7e1a1e', m: '#aab2c2' }, back: 'cape', prop: 'hammer', px: '#c8582a' },
    sk: { name: '묠니르', tg: 'enemy', rng: [1, 6], fx: 'thunder', ic: 'bolt', vfx: 'thor',
      eff: [{ t: 'dmg', m: 1.8, type: 'magic', stat: 'atk' }, { t: 'chain', n: 4, r: 3, m: 1.0, type: 'magic', stat: 'atk' }, { t: 'gauge', v: 30, to: 'self' }, { t: 'wWetZap', m: 0.3 }],
      desc: '망치를 던져 180%, 적 사이를 넷까지 튕기며 번개로 100%. 돌아온 망치가 내 게이지를 30 채운다.', fl: '천둥이 나를 부른다.',
      aw: { name: '천둥의 신', eff: [{ t: 'dmg', m: 2.2, type: 'magic', stat: 'atk' }, { t: 'chain', n: 6, r: 3, m: 1.2, type: 'magic', stat: 'atk' }, { t: 'gauge', v: 40, to: 'self' }, { t: 'wWetZap', m: 0.3 }], desc: '망치를 던져 220%, 적 사이를 여섯까지 튕기며 120%. 내 게이지 +40.' } },
    con: { k: 'none', d: '물 위에 서 있거나 젖은 적을 치면 번개가 튀어 그 곁의 아군도 조금 다친다' },
    q: '천둥이 나를 부른다.', lw: '아홉 걸음만 더 갔어야 했는데.', ep: '하늘이 울 때마다 그를 떠올린다',
    an: ['토르가 망치로 호두를 깼다. 탁자도 같이 깨졌다.', '토르가 술잔을 비우자 바닷물이 조금 줄었다는 소문이 돌았다.', '토르의 망치를 들어 보려고 마을 장정들이 줄을 섰다. 아무도 들지 못했다.'] },

  { id: 'wanggeon', n: '왕건', t: '바다에서 온 왕', at: '태조', cls: 'mar', era: { rg: '한국', age: '고려', set: ['고려', '바다'] },
    look: { hat: 'wgcrown', beard: 'full', hair: '#1e1a22', pal: { a: '#3a5a7a', A: '#243c52', b: '#e2b848', q: '#7a2a2a', Q: '#4e1a1a', m: '#aab2c2' }, back: 'shipflag', px: '#3a5a7a' },
    sk: { name: '나주 상륙', tg: 'tile', rng: [2, 6], area: 'r1', fx: 'water', ic: 'wave', vfx: 'wanggeon',
      eff: [{ t: 'dmg', m: 2.0, stat: 'atk' }, { t: 'wGather', n: 3, far: 1, p: 30, dur: 12 }, { t: 'gauge', v: -30 }],
      desc: '아군 셋을 이끌고 적 한가운데로 뛰어들어 둘레 1칸에 200%, 게이지를 깎는다. 함께 뛴 아군의 방어 +30% (12초).', fl: '악! 바다를 쥔 자가 땅을 쥐는 것이다!',
      aw: { name: '삼한을 묶다', eff: [{ t: 'dmg', m: 2.6, stat: 'atk' }, { t: 'wGather', n: 4, far: 2, p: 40, dur: 14 }, { t: 'gauge', v: -40 }], desc: '아군 넷을 이끌고 뛰어들어 둘레 1칸에 260%, 게이지를 깎는다. 함께 뛴 아군의 방어 +40% (14초).' } },
    con: { k: 'none', d: '물에서 먼 곳(2칸 밖)에서는 함께 뛰는 아군이 하나뿐이다 (각성하면 둘)' },
    q: '악! 바다를 쥔 자가 땅을 쥐는 것이다!', lw: '악! 열 가지 가르침을 잊지 말라!', ep: '바다에서 올라와 나라를 묶었다',
    an: ['악! 왕건 해병이 혼인을 스물아홉 번 했다는 소문을 들었다는 것이다! 본인은 웃기만 했다는 것이다!', '악! 왕건 해병이 배를 저어 시장에 갔다는 것이다! 시장은 언덕 위였다는 것이다!', '악! 왕건 해병이 아이들에게 열 가지 가르침을 외우게 했다는 것이다! 셋째부터 막혔다는 것이다!'] },
  { id: 'blackbeard', n: '검은 수염', t: '바다의 악당', at: '바다의 악마', cls: 'mar', era: { rg: '서양', age: '근세', set: ['해적', '바다'] },
    look: { hat: 'tricornB', beard: 'long', hair: '#141216', face: 'fuse', pal: { a: '#3a2a2a', A: '#241a1a', b: '#c8a050', q: '#5a1e1e', Q: '#3a1212', m: '#8a8478' }, prop: 'pistols', px: '#141216' },
    sk: { name: '연기 나는 수염', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'volley', vfx: 'blackbeard', beats: [0.1, 0.55],
      eff: [{ t: 'buff', s: 'atk', p: -25, dur: 10 }, { t: 'dmg', m: 1.6, stat: 'atk', vs: 'curse', vx: 1.5, b: 1 }, { t: 'buff', s: 'atk', p: -15, dur: 6, to: 'ally', r: 2 }],
      desc: '수염의 연기로 둘레 2칸 적을 겁먹게 해 공격 −25% (10초). 이어 총을 쏘아 160% (겁먹은 적에게 1.5배).', fl: '악! 내 보물은 내 수염 속에 있다는 것이다!',
      aw: { name: '앤 여왕의 복수', eff: [{ t: 'buff', s: 'atk', p: -35, dur: 12 }, { t: 'dmg', m: 2.0, stat: 'atk', vs: 'curse', vx: 1.5, b: 1 }, { t: 'buff', s: 'atk', p: -10, dur: 5, to: 'ally', r: 2 }], desc: '둘레 2칸 적의 공격 −35% (12초). 이어 총을 쏘아 200% (겁먹은 적에게 1.5배).' } },
    con: { k: 'none', d: '연기 때문에 둘레 2칸 아군도 앞이 잘 안 보여 공격이 15% 준다 (6초)' },
    q: '악! 내 보물은 내 수염 속에 있다는 것이다!', lw: '악! 보물 묻은 곳은 끝까지 비밀이다!', ep: '보물은 끝내 나오지 않았다',
    an: ['악! 검은 수염 해병이 수염을 땋다가 불이 붙었다는 것이다! 그래도 땋기를 마쳤다는 것이다!', '악! 검은 수염 해병이 마을 앞마당에 보물을 묻었다는 것이다! 다음 날 아이들이 다 파냈다는 것이다!', '악! 검은 수염 해병이 앵무새에게 경례를 가르쳤다는 것이다!'] },
  { id: 'zhenghe', n: '나미', t: '날씨를 읽는 항해사', at: '세계 지도를 그릴 사람', cls: 'mar', era: { rg: '만화', age: '원피스', set: ['만화', '원피스', '바다'] },
    look: { head: 'bald', hat: 'rfzhenghe', back: 'rfzhenghe', front: 'rfzhenghe', face: 'rfzhenghe', prop: 'rfzhenghe', hair: '#f08a2a', sx: 'f', pal: { eye: '#8a5a2a', a: '#f4f0e8', A: '#c4c0b8', b: '#3a6ab0', q: '#3a6ab0', Q: '#244a80', m: '#aab2c2' }, px: '#f08a2a' },
    sk: { name: '써니호 나가신다', tg: 'dir', len: 6, fx: 'water', ic: 'wave', vfx: 'zhenghe',
      eff: [{ t: 'dmg', m: 1.8, type: 'magic', stat: 'atk' }, { t: 'knock', n: 2 }, { t: 'wGold', v: 6 }, { t: 'buff', s: 'atk', p: 15, dur: 10, to: 'ally', r: 1 }],
      desc: '파도가 직선 6칸의 적에게 180%, 최대 2칸 밀어낸다. 내 주위 1칸의 아군은 공격 +15% (10초). 들판과 이야기에서는 길 위의 아군 수만큼 골드를 얻는다 (최대 3명).', fl: '악! 돈과 귤은 양보 못 한다는 것이다!',
      aw: { name: '쿠 드 버스트', len: 7, eff: [{ t: 'dmg', m: 2.3, type: 'magic', stat: 'atk' }, { t: 'knock', n: 3 }, { t: 'wGold', v: 10 }, { t: 'buff', s: 'atk', p: 25, dur: 12, to: 'ally', r: 1 }], desc: '비와 물기둥이 직선 7칸의 적에게 230%, 최대 3칸 밀어낸다. 내 주위 1칸의 아군은 공격 +25% (12초). 들판과 이야기에서는 길 위의 아군 수만큼 골드를 더 얻는다 (최대 3명).' } },
    con: { k: 'none', d: '밀려난 적이 아군 뒤쪽으로 갈 수 있다' },
    q: '악! 세계 지도를 내 손으로 그린다는 것이다!', lw: '악! 귤나무를 부탁한다는 것이다!', ep: '온 바다의 지도를 그리고 여기 쉰다',
    an: ['악! 나미 해병이 내일 비가 온다고 했다는 것이다! 정말 왔다는 것이다! 빨래는 미리 걷었다는 것이다!', '악! 나미 해병이 {맹주}에게 빌려준 돈의 이자를 세고 있다는 것이다! 세 배라는 것이다!', '악! 나미 해병의 귤을 몰래 먹은 해병이 있었다는 것이다! 지금은 반성하고 있다는 것이다!'] },

  { id: 'zhangfei', n: '장비', t: '장판교의 호령', at: '만인지적', cls: 'pike', era: { rg: '중국', age: '삼국', set: ['삼국지', '촉'] },
    look: { hat: 'hbandK', beard: 'full', hair: '#141216', face: 'glare', pal: { a: '#2a2a32', A: '#18181e', b: '#c8a050', q: '#3a3a44', Q: '#22222a', m: '#8a8a96' }, px: '#2a2a32' },
    sk: { name: '장판교의 호령', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn', vfx: 'zhangfei',
      eff: [{ t: 'gauge', v: -50 }, { t: 'wHold', dur: 2, narrow: 3.5 }, { t: 'dmg', m: 1.4 }],
      desc: '크게 소리쳐 둘레 2칸 적의 게이지를 깎고 2초 동안 얼어붙게 한다 (다리나 좁은 길이면 3.5초). 140%.', fl: '나는 연나라 사람 장익덕이다!',
      wx: [{ k: 'hoarse', k2: 0.5, dur: 20 }],
      aw: { name: '만인을 막는 호령', eff: [{ t: 'gauge', v: -70 }, { t: 'wHold', dur: 2.5, narrow: 4.5 }, { t: 'dmg', m: 1.8 }], desc: '둘레 2칸 적의 게이지를 크게 깎고 2.5초 동안 얼어붙게 한다 (좁은 길이면 4.5초). 180%.' } },
    con: { k: 'none', d: '호령 뒤 목이 쉬어 20초 동안 필살 게이지가 절반 빠르기로 찬다' },
    q: '나는 연나라 사람 장익덕이다!', lw: '형님들, 술 한 잔 남겨 두시오.', ep: '한 번 소리치면 강물이 거꾸로 흘렀다',
    an: ['장비가 술을 마시고 노래를 불렀다. 옆 마을 개들이 모두 짖었다.', '장비가 글씨를 쓰면 의외로 반듯했다. 아무도 믿지 않았다.', '장비가 다리 위에 혼자 서 있자 장사꾼들이 다른 길로 돌아갔다.'] },
  { id: 'xiangyu', n: '항우', t: '서초의 패왕', at: '패왕', cls: 'pike', era: { rg: '중국', age: '초한', set: ['초한'] },
    look: { hat: 'bkhelm', hair: '#141216', pal: { a: '#26242c', A: '#16141a', b: '#a8302a', q: '#2a2a3a', Q: '#18181e', m: '#5a5a66' }, back: 'cape', px: '#26242c' },
    sk: { name: '역발산', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'hoof', vfx: 'xiangyu',
      eff: [{ t: 'dmg', m: 2.4 }, { t: 'knock', n: 1 }],
      desc: '땅을 들어 올리듯 창을 내리쳐 둘레 2칸에 240%, 밀어낸다. 남은 체력이 적을수록 세다.', fl: '힘은 산을 뽑고 기운은 세상을 덮는다.',
      wx: [{ k: 'healcut', k2: 0.5, dur: 15 }],
      aw: { name: '기개세', eff: [{ t: 'dmg', m: 3.0 }, { t: 'knock', n: 2 }, { t: 'gauge', v: -30 }], desc: '둘레 2칸에 300%, 2칸 밀어내고 게이지를 깎는다. 남은 체력이 적을수록 세다.' } },
    con: { k: 'hpLow', d: '쓰고 나면 15초 동안 받는 회복이 절반이다. 다치지 않았을 때는 약하다' },
    q: '힘은 산을 뽑고 기운은 세상을 덮는다.', lw: '하늘이 나를 버렸지, 내가 진 게 아니다.', ep: '강을 건너지 않았다',
    an: ['항우가 쇠솥을 들어 올렸다. 내려놓을 곳이 없어 한참 들고 있었다.', '항우가 노래를 부르자 사방에서 같은 노래가 들렸다. 마을 아이들 장난이었다.', '항우는 글을 배우다 이름만 쓸 줄 알면 된다고 했다.'] },
  { id: 'achilles', n: '아킬레우스', t: '발뒤꿈치의 영웅', at: '불사의 영웅', cls: 'pike', era: { rg: '서양', age: '그리스 신화', set: ['신화', '그리스'] },
    look: { hat: 'acrest', hair: '#c8a050', pal: { a: '#c8a050', A: '#8a6a2a', b: '#f0d070', q: '#a8282e', Q: '#6e1a1e', m: '#d8c890' }, prop: 'rshield', px: '#c8a050' },
    sk: { name: '분노의 창', tg: 'enemy', rng: [1, 2], fx: 'thrust', ic: 'skewer', vfx: 'achilles',
      eff: [{ t: 'dmg', m: 0.7 }, { t: 'wFlurry', n: 4, m: 0.6, r: 2 }],
      desc: '한 적에게 창을 다섯 번 꽂아 모두 310%. 그 적이 쓰러지면 둘레 2칸의 다음 적에게 이어 꽂는다.', fl: '짧고 빛나는 삶을 고르겠다.',
      aw: { name: '트로이의 분노', eff: [{ t: 'dmg', m: 0.9 }, { t: 'wFlurry', n: 5, m: 0.7, r: 2 }], desc: '한 적에게 창을 여섯 번 꽂아 모두 440%. 쓰러지면 다음 적에게 이어 꽂는다.' } },
    con: { k: 'none', d: '발뒤꿈치가 약하다. 뒤에서 맞으면 피해가 1.5배다', u: { heel: 1.5 } },
    q: '짧고 빛나는 삶을 고르겠다.', lw: '하필 거기였나.', ep: '어디를 맞아도 괜찮았으나 한 곳만은 아니었다',
    an: ['아킬레우스가 신발을 새로 맞췄다. 뒤꿈치에만 쇠를 세 겹 댔다.', '아킬레우스가 화가 나서 막사에 틀어박혔다. 사흘 뒤 배가 고파서 나왔다.', '아킬레우스는 달리기에서 거북이에게 졌다는 말을 가장 싫어했다.'] },

  { id: 'jumong', n: '주몽', t: '활 잘 쏘는 아이', at: '동명성왕', cls: 'arc', era: { rg: '한국', age: '삼국', set: ['고구려', '삼국'] },
    look: { hat: 'jowoo', hair: '#1e1a22', pal: { a: '#c8a050', A: '#8a6a2a', b: '#a8302a', q: '#5a7a4a', Q: '#3a5230', m: '#aab2c2' }, px: '#c8a050' },
    sk: { name: '신궁', tg: 'dir', len: 10, fx: 'arrow', ic: 'mark', vfx: 'jumong',
      eff: [{ t: 'dmg', m: 2.4 }, { t: 'wFF', m: 0.3, say: '피해!' }],
      desc: '화살 하나가 직선 10칸을 꿰뚫고 지나가며 줄에 선 적 모두에게 240%.', fl: '하늘의 아들이 여기 있다.',
      aw: { name: '하늘의 활', eff: [{ t: 'dmg', m: 3.0 }, { t: 'status', s: 'mark', dur: 10, p: 20 }, { t: 'wFF', m: 0.3, say: '피해!' }], desc: '직선 10칸을 꿰뚫어 줄에 선 적 모두에게 300%, 표식.' } },
    con: { k: 'none', d: '화살이 꿰뚫는 길 위의 아군도 조금 다친다 (30%, 쓰러지지는 않는다)' },
    q: '하늘의 아들이 여기 있다.', lw: '활을 아들에게 주어라.', ep: '알에서 나와 나라를 세웠다',
    an: ['주몽이 파리를 쏘아 떨어뜨렸다. 파리는 놀라 도망갔고 화살만 떨어졌다.', '주몽이 강가에 서자 물고기와 자라가 다리를 놓았다는 이야기를 아이들이 믿었다.', '주몽은 달걀 요리를 먹지 않았다.'] },
  { id: 'williamtell', n: '이시다 우류', t: '마지막 퀸시', at: '퀸시의 긍지', cls: 'arc', era: { rg: '만화', age: '블리치', set: ['만화', '블리치'] },
    look: { head: 'bald', hat: 'rfwilliamtell', back: 'cape', front: 'rfwilliamtell', face: 'rfwilliamtell', prop: 'rfwilliamtell', hair: '#1e1e2a', pal: { eye: '#3a5a9a', a: '#f4f2ec', A: '#c4c2bc', b: '#3a6ad0', q: '#f4f2ec', Q: '#c4c2bc', m: '#8ac8ff' }, px: '#f4f2ec' },
    sk: { name: '빛의 화살', tg: 'enemy', rng: [2, 8], fx: 'mark', ic: 'mark', vfx: 'williamtell',
      eff: [{ t: 'dmg', m: 3.2 }, { t: 'wMore', when: 'byAlly', m: 1.0, say: '정확히' }],
      desc: '가장 센 적의 약한 곳을 빛의 화살로 정확히 맞혀 320%. 아군 곁에 선 적이면 100% 더.', fl: '퀸시의 긍지를 걸고 쏜다.',
      aw: { name: '은령호작', eff: [{ t: 'dmg', m: 4.0 }, { t: 'wMore', when: 'byAlly', m: 1.2, say: '정확히' }, { t: 'status', s: 'mark', dur: 10, p: 25 }], desc: '가장 센 적을 맞혀 400%, 표식. 아군 곁에 선 적이면 120% 더.' } },
    con: { k: 'fewFoes', d: '화살 하나에 힘을 다 모으므로 적이 많으면 거의 소용이 없다. 적이 적을수록 세다' },
    q: '퀸시의 긍지를 걸고 너를 쏜다.', lw: '바느질은 다 끝냈다.', ep: '긍지 하나로 활을 당긴 사람',
    an: ['이시다가 찢어진 인형을 꿰매 주었다. 원래보다 예뻐졌다. 망토도 달려 있었다.', '이시다는 시험을 보면 늘 일등이었다. 그래도 달리기만은 꼭 이기고 싶어 했다.', '이시다가 {맹주}의 옷에 푸른 십자 무늬를 수놓았다. 부탁한 적은 없었다.'] },
  { id: 'choemuseon', n: '최무선', t: '화약을 만든 사람', at: '화포의 아버지', cls: 'arc', era: { rg: '한국', age: '고려', set: ['고려'] },
    look: { hat: 'bokdu', beard: 'short', hair: '#1e1a22', pal: { a: '#26242c', A: '#16141a', b: '#c8a050', q: '#3a3a44', Q: '#22222a', m: '#8a8a96' }, back: 'hwatong', prop: 'ember', px: '#26242c' },
    sk: { name: '화통', tg: 'tile', rng: [2, 7], area: 'r2', fx: 'arrowRain', ic: 'volley', vfx: 'choemuseon', fall: { delay: 0.8 }, beats: [0, 0.2, 0.4],
      eff: [{ t: 'dmg', m: 0.7, type: 'fire' }, { t: 'dmg', m: 0.7, type: 'fire', b: 1 }, { t: 'dmg', m: 0.8, type: 'fire', b: 2 }, { t: 'wMore', when: 'vWater', m: 0.6, b: 2 }, { t: 'status', s: 'burn', dur: 8, p: 3, b: 2 }],
      desc: '불화살을 한꺼번에 쏘아 2칸 반경을 세 번 터뜨려 모두 220%, 불태운다. 배와 물가의 적에게는 60% 더.', fl: '왜구를 막을 길은 화약에 있다.',
      aw: { name: '진포의 화포', eff: [{ t: 'dmg', m: 0.9, type: 'fire' }, { t: 'dmg', m: 0.9, type: 'fire', b: 1 }, { t: 'dmg', m: 1.0, type: 'fire', b: 2 }, { t: 'wMore', when: 'vWater', m: 0.8, b: 2 }, { t: 'status', s: 'burn', dur: 10, p: 4, b: 2 }], desc: '2칸 반경을 세 번 터뜨려 모두 280%, 크게 불태운다. 물가의 적에게 80% 더.' } },
    con: { k: 'damp', d: '늪과 물가에 서 있으면 화약이 젖어 반만 터진다' },
    q: '왜구를 막을 길은 화약에 있다.', lw: '화약 만드는 법은 아들에게 적었다.', ep: '불을 다루었으나 집은 한 번도 태우지 않았다',
    an: ['최무선이 새해 불꽃을 쏘아 올렸다. 닭들이 사흘 동안 알을 낳지 않았다.', '최무선이 화약 냄새를 지우려고 꽃을 달고 다녔다. 냄새가 더 이상해졌다.', '최무선의 방에는 불조심이라는 글이 열두 장 붙어 있었다.'] },
  { id: 'link', n: '링크', t: '초록 옷의 용사', at: '시간의 용사', cls: 'arc', era: { rg: '이야기', age: '게임', set: ['이야기', '게임'] },
    look: { hat: 'lcap', hair: '#e2c058', face: 'pointy', pal: { a: '#3a8a3a', A: '#246024', b: '#c8a050', q: '#3a8a3a', Q: '#246024', m: '#aab2c2' }, back: 'hshield', px: '#3a8a3a' },
    sk: { name: '시간 멈춤 화살', tg: 'enemy', rng: [2, 7], fx: 'mark', ic: 'mark', vfx: 'link',
      eff: [{ t: 'dmg', m: 1.6 }, { t: 'wStasis', dur: 3, k: 0.3 }],
      desc: '맞은 적이 3초 동안 멈춘다 (160%). 멈춘 동안 받은 피해는 쌓였다가 풀릴 때 30% 더해 한꺼번에 터진다.', fl: '……',
      aw: { name: '시간의 화살', eff: [{ t: 'dmg', m: 2.0 }, { t: 'wStasis', dur: 4, k: 0.5 }], desc: '맞은 적이 4초 동안 멈춘다 (200%). 쌓인 피해가 풀릴 때 50% 더해 터진다.' } },
    con: { k: 'none', d: '말이 없다. 아군에게 거는 외침(좋은 효과 · 게이지)이 들지 않는다', u: { noShout: 1 } },
    q: '……', lw: '(고개를 끄덕였다)', ep: '한마디도 하지 않고 모든 것을 지켰다',
    an: ['링크가 마을 항아리를 모두 깼다. 안에서 동전이 나왔다며 웃었다.', '링크가 닭을 쫓다가 닭 떼에게 쫓겨 왔다.', '링크는 말을 하지 않았지만 모두 그가 무슨 뜻인지 알았다.'] },

  { id: 'samyeong', n: '사명대사', t: '승병의 장수', at: '나라를 구한 스님', cls: 'cle', era: { rg: '한국', age: '조선', set: ['조선', '임진왜란'] },
    look: { head: 'bald', beard: 'long', hair: '#3a3438', pal: { a: '#7a7a80', A: '#525258', b: '#a8302a', q: '#a8302a', Q: '#6e1e1a', l: '#e8e0d0' }, prop: 'beads', px: '#7a7a80' },
    sk: { name: '승병의 주먹', tg: 'self', area: 'adj', side: 'enemy', fx: 'fist', fist: true, ic: 'brace', vfx: 'samyeong', beats: [0.15, 0.35, 0.55],
      eff: [{ t: 'dmg', m: 0.8 }, { t: 'wCover', dur: 10, k: 1.3, r: 3 }, { t: 'dmg', m: 0.8, b: 1 }, { t: 'dmg', m: 1.0, b: 2 }],
      desc: '둘레 적을 주먹으로 세 번 쳐 모두 260%. 10초 동안 3칸 안의 가장 다친 아군 하나가 받는 피해를 대신 받는다.', fl: '칼을 든 것은 사람을 살리기 위해서다.',
      aw: { name: '송운의 주먹', eff: [{ t: 'dmg', m: 1.0 }, { t: 'wCover', dur: 12, k: 1.3, r: 3 }, { t: 'dmg', m: 1.0, b: 1 }, { t: 'dmg', m: 1.3, b: 2 }, { t: 'buff', s: 'def', p: 25, dur: 12, to: 'self' }], desc: '둘레 적을 세 번 쳐 모두 330%. 12초 동안 가장 다친 아군의 피해를 대신 받고, 내 방어 +25%.' } },
    con: { k: 'none', d: '대신 받는 피해는 1.3배로 들어와 사명대사의 체력이 빠르게 준다' },
    q: '칼을 든 것은 사람을 살리기 위해서다.', lw: '이제 산으로 돌아간다.', ep: '산에서 내려와 나라를 구하고 산으로 돌아갔다',
    an: ['사명대사가 맨발로 눈길을 걸었다. 따라 하던 아이들이 감기에 걸렸다.', '사명대사가 먼 나라에 가서 포로들을 데려왔다. 오는 길에 배 위에서 내내 염불을 했다.', '사명대사는 고기를 먹지 않았지만 남이 먹는 것은 웃으며 보았다.'] },
  { id: 'luffy', n: '몽키 D. 루피', t: '고무 주먹', at: '해적왕', cls: 'cle', era: { rg: '이야기', age: '만화', set: ['이야기', '만화'] },
    look: { hat: 'straw', hair: '#141216', face: 'scarL', pal: { a: '#c8282e', A: '#8a1a1e', b: '#e8c050', s: '#e8b888', S: '#c08860', p: '#3a5a8a', l: '#3a5a8a' }, px: '#c8282e' },
    sk: { name: '고무고무 총난타', tg: 'enemy', rng: [1, 4], fx: 'fist', fist: true, vfx: 'luffy', beats: [0.1, 0.25, 0.4, 0.55, 0.7],
      eff: [{ t: 'dmg', m: 0.6 }, { t: 'dmg', m: 0.6, b: 1 }, { t: 'dmg', m: 0.6, b: 2 }, { t: 'dmg', m: 0.6, b: 3 }, { t: 'dmg', m: 0.6, b: 4 }, { t: 'knock', n: 1, b: 4 }],
      desc: '팔을 늘려 4칸 안의 적에게 주먹을 퍼부어 다섯 번 모두 300%, 마지막에 밀어낸다.', fl: '나는 해적왕이 될 거야!',
      aw: { name: '고무고무 화식권', eff: [{ t: 'dmg', m: 0.75 }, { t: 'dmg', m: 0.75, b: 1 }, { t: 'dmg', m: 0.75, b: 2 }, { t: 'dmg', m: 0.75, b: 3 }, { t: 'dmg', m: 0.75, b: 4 }, { t: 'knock', n: 2, b: 4 }, { t: 'status', s: 'burn', dur: 6, p: 3, b: 4 }], desc: '4칸 안의 적에게 다섯 번 모두 375%, 불태우고 2칸 밀어낸다.' } },
    con: { k: 'nowater', d: '물에 들어가면 힘이 빠진다. 물 타일 위에서는 필살기를 쓰지 못하고, 물가에서는 약하다', u: { dryCast: 1 } },
    q: '나는 해적왕이 될 거야!', lw: '고기, 남겨 둬.', ep: '밀짚모자 하나를 남기고 갔다',
    an: ['루피가 잔치 고기를 혼자 다 먹었다. 그래도 아무도 화내지 않았다.', '루피가 팔을 늘려 지붕 위 연을 내려 주었다. 아이들이 줄을 섰다.', '루피는 바다를 좋아했지만 헤엄은 못 쳤다. 해병들이 날마다 건져 냈다.'] },
  { id: 'naruto', n: '우즈마키 나루토', t: '그림자 분신', at: '불의 그림자', cls: 'cle', era: { rg: '이야기', age: '만화', set: ['이야기', '만화'] },
    look: { hat: 'hitai', hair: '#f0c840', face: 'whisk', pal: { a: '#e8802a', A: '#a8561a', b: '#2a2a3a', s: '#f0c8a0', S: '#c8a080', l: '#2a2a3a', p: '#2a2a3a' }, px: '#e8802a' },
    sk: { name: '그림자 분신', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', fist: true, vfx: 'naruto', beats: [0.1, 1.0], wx: [{ k: 'clone', pop: 10 }],
      eff: [{ t: 'dmg', m: 1.0, type: 'magic', stat: 'mix' }, { t: 'summon', type: 'm_sword', n: 4, dur: 10, k: 0.45, ka: 0.8, kh: 0.5 }, { t: 'dmg', m: 1.6, type: 'magic', stat: 'mix', b: 1 }, { t: 'knock', n: 1, b: 1 }],
      desc: '분신 넷이 나타나 둘레 2칸 적에게 달려들어 100%, 마지막에 큰 회오리 주먹으로 터뜨려 160%. 분신은 10초 동안 싸운다.', fl: '포기하지 않는 것, 그게 내 길이다!',
      aw: { name: '다중 그림자 분신', eff: [{ t: 'dmg', m: 1.2, type: 'magic', stat: 'mix' }, { t: 'summon', type: 'm_sword', n: 5, dur: 12, k: 0.55, ka: 0.9, kh: 0.6 }, { t: 'dmg', m: 2.0, type: 'magic', stat: 'mix', b: 1 }, { t: 'knock', n: 2, b: 1 }], desc: '분신 다섯이 달려들어 120%, 회오리 주먹으로 200%. 분신은 12초 동안 싸운다.' } },
    con: { k: 'none', d: '분신이 맞으면 사라지며 나루토의 게이지를 10 깎는다' },
    q: '포기하지 않는 것, 그게 내 닌자의 길이다!', lw: '라면 한 그릇만 더.', ep: '끝까지 포기하지 않았다',
    an: ['나루토가 라면 가게 앞에서 하루 종일 기다렸다. 마을에는 라면 가게가 없었다.', '나루토가 분신을 열 명 만들어 밭을 갈았다. 밥도 열 그릇이 필요했다.', '나루토가 센주 가문 깃발 앞에서 오래 서 있었다. 왜인지는 말하지 않았다.'] },

  { id: 'janggeum', n: '장금', t: '임금의 의녀', at: '대장금', cls: 'mon', era: { rg: '한국', age: '조선', set: ['조선', '의원'] },
    look: { hat: 'garma', hair: '#1e1a22', pal: { a: '#e8dcc8', A: '#b8ac98', b: '#3a6a8a', q: '#4a7a9a', Q: '#2e5470', h: '#1e1a22' }, prop: 'basket', px: '#e8dcc8', sx: 'f' },
    sk: { name: '수라간의 손', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', vfx: 'janggeum', wx: [{ k: 'busy', v: 3 }],
      eff: [{ t: 'heal', m: 1.4 }, { t: 'wMhp', p: 8 }, { t: 'cleanse' }],
      desc: '따뜻한 밥상을 차려 모든 아군을 채우고 상태 이상을 푼다. 다음 싸움까지 최대 체력 +8%.', fl: '약은 맛있어야 먹지요.',
      aw: { name: '대장금의 밥상', wx: [{ k: 'busy', v: 2 }], eff: [{ t: 'heal', m: 1.9 }, { t: 'wMhp', p: 12 }, { t: 'cleanse' }, { t: 'buff', s: 'def', p: 15, dur: 12 }], desc: '모든 아군을 크게 채우고 상태 이상을 푼다. 다음 싸움까지 최대 체력 +12%, 방어 +15% (12초).' } },
    con: { k: 'none', d: '밥상을 차리는 동안(3초) 장금은 움직이지 못한다 (각성하면 2초)' },
    q: '홍시 맛이 나서 홍시라 하였습니다.', lw: '약은 맛있어야 먹지요.', ep: '밥으로 사람을 살렸다',
    an: ['장금이 마을 아이들에게 나물 이름을 가르쳤다. 다음 날 아이들이 들판의 풀을 다 뜯어 왔다.', '장금이 해병의 국을 맛보고 한마디만 했다. 그 해병은 사흘 동안 국을 다시 끓였다.', '장금은 맛을 보면 누가 끓였는지 맞혔다.'] },
  { id: 'hippocrates', n: '오리히메', t: '거부하는 소녀', at: '여섯 꽃의 방패', cls: 'mon', era: { rg: '만화', age: '블리치', set: ['만화', '블리치', '의원'] },
    look: { head: 'bald', hat: 'rfhippocrates', back: 'rfhippocrates', front: 'rfhippocrates', face: 'rfhippocrates', prop: 'rfhippocrates', hair: '#e8843a', sx: 'f', pal: { eye: '#7a5a3a', a: '#f0ece2', A: '#c0bcb0', b: '#c8302e', q: '#8a8e9a', Q: '#5e626e' }, px: '#e8843a' },
    sk: { name: '쌍천귀순', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', vfx: 'hippocrates',
      eff: [{ t: 'cleanse' }, { t: 'wPurify', b0: 3, per: 8 }, { t: 'heal', m: 0.4 }],
      desc: '모든 아군의 나쁜 상태를 없던 일로 돌리고, 걷은 수마다 체력을 8%씩 채운다.', fl: '나는 거부한다.',
      aw: { name: '순순육화', eff: [{ t: 'cleanse' }, { t: 'wPurify', b0: 4, per: 11 }, { t: 'heal', m: 0.6 }, { t: 'buff', s: 'def', p: 20, dur: 12 }], desc: '모든 아군의 나쁜 상태를 걷고, 걷은 수마다 체력을 11%씩 채운다. 방어 +20% (12초).' } },
    con: { k: 'none', d: '걷을 나쁜 상태가 없으면 채우는 양이 아주 적다' },
    q: '다섯 번 태어나도 같은 사람을 좋아할래.', lw: '모두 다치지 말아 줘.', ep: '다친 것을 없던 일로 돌려놓던 손',
    an: ['오리히메가 팥과 파와 꿀을 넣어 빵을 구웠다. 본인만 맛있게 먹었다.', '오리히메가 다친 강아지를 고쳐 주었다. 강아지는 다친 적이 없는 것처럼 뛰었다.', '오리히메가 {맹주}의 깨진 찻잔을 돌려놓았다. 금 간 자리도 없었다.'] },
  { id: 'seondeok', n: '선덕여왕', t: '별을 보는 왕', at: '첫 여왕', cls: 'mon', era: { rg: '한국', age: '삼국', set: ['신라', '임금'] },
    look: { hat: 'sgcrown', hair: '#1e1a22', pal: { a: '#b8282e', A: '#7e1a1e', b: '#e2b848', q: '#b8282e', Q: '#7e1a1e', h: '#1e1a22' }, prop: 'fan', px: '#b8282e', sx: 'f' },
    sk: { name: '첨성대', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'sun', vfx: 'seondeok',
      eff: [{ t: 'heal', m: 1.3 }, { t: 'wDodge', n: 1, ctr: 0, dur: 15, to: 'ally' }],
      desc: '별빛이 내려 모든 아군을 채운다. 15초 안에 오는 적의 공격 하나를 미리 알려 막게 한다.', fl: '하늘을 보면 내일이 보인다.',
      aw: { name: '하늘 가운데', eff: [{ t: 'heal', m: 1.7 }, { t: 'wDodge', n: 2, ctr: 0, dur: 18, to: 'ally' }, { t: 'cleanse' }], desc: '모든 아군을 크게 채우고 상태 이상을 푼다. 18초 안에 오는 적의 공격 둘을 막게 한다.' } },
    con: { k: 'night', d: '밤이 아닐 때(낮의 들판)는 별빛이 반만 내린다. 어두운 땅에서는 세다' },
    q: '꽃에 향기가 없음을 그림만 보고 알았다.', lw: '하늘 가운데에 나를 묻으라.', ep: '별을 보며 나라를 지켰다',
    an: ['선덕여왕이 그림 속 꽃에 나비가 없다며 향기가 없을 거라 했다. 꽃집 주인이 감탄했다.', '선덕여왕이 밤마다 지붕에 올라 별을 셌다. 아침이면 숫자를 잊었다.', '선덕여왕이 개구리 우는 소리를 듣고 숨은 적을 찾아냈다는 이야기를 아이들이 좋아했다.'] },

  { id: 'euljimundeok', n: '을지문덕', t: '살수의 지략가', at: '살수의 영웅', cls: 'mag', era: { rg: '한국', age: '삼국', set: ['고구려', '삼국'] },
    look: { hat: 'gocap', beard: 'long', hair: '#1e1a22', pal: { a: '#3a5a9a', A: '#243c6e', b: '#e2c058', q: '#3a5a9a', Q: '#243c6e', c: '#e2c058' }, prop: 'scroll', px: '#3a5a9a' },
    sk: { name: '살수대첩', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'water', ic: 'wave', vfx: 'euljimundeok', beats: [0, 1.0],
      eff: [{ t: 'status', s: 'wet', dur: 10 }, { t: 'wPullTo', n: 2, r: 4, g: 30 }, { t: 'wDmgN', m: 1.6, per: 0.15, cap: 6, type: 'magic', b: 1 }, { t: 'knock', n: 1, b: 1 }],
      desc: '적을 일부러 끌어들였다가 1초 뒤 물이 터져 2칸 반경을 쓸어 간다 (160%). 휩쓸린 적이 많을수록 하나마다 15%씩 세다.', fl: '싸워서 이긴 공이 높으니 그만 돌아가라.',
      aw: { name: '살수의 물길', eff: [{ t: 'status', s: 'wet', dur: 12 }, { t: 'wPullTo', n: 3, r: 4, g: 30 }, { t: 'wDmgN', m: 2.0, per: 0.2, cap: 6, type: 'magic', b: 1 }, { t: 'knock', n: 1, b: 1 }, { t: 'gauge', v: -40, b: 1 }], desc: '적을 크게 끌어들였다가 물로 쓸어 200%, 게이지를 깎는다. 휩쓸린 적 하나마다 20%씩 세다.' } },
    con: { k: 'none', d: '물이 터지기 전까지 끌려 온 적은 게이지가 30 차 아군을 친다' },
    q: '싸워서 이긴 공이 이미 높으니 그만 돌아가라.', lw: '시 한 수 남기고 간다.', ep: '시 한 수로 대군을 물리쳤다',
    an: ['을지문덕이 적장에게 시를 보냈다. 적장은 칭찬인 줄 알고 기뻐했다.', '을지문덕이 일부러 일곱 번 졌다. 여덟 번째에 다 이겼다.', '아이들이 을지문덕에게 싸움 대신 시를 배웠다. 다 장난 편지였다.'] },
  { id: 'jeongyakyong', n: '정약용', t: '거중기를 만든 선비', at: '다산', cls: 'mag', era: { rg: '한국', age: '조선', set: ['조선', '실학'] },
    look: { hat: 'gat', beard: 'short', hair: '#1e1a22', pal: { a: '#ece6d6', A: '#bcb6a6', b: '#3a3a44', q: '#d8d0c0', Q: '#a8a090' }, back: 'pulley', prop: 'brush', px: '#ece6d6' },
    sk: { name: '거중기', tg: 'tile', rng: [2, 6], area: 'r1', fx: 'meteor', ic: 'meteor', vfx: 'jeongyakyong', fall: { delay: 0.9 },
      eff: [{ t: 'dmg', m: 2.2, type: 'magic' }, { t: 'gauge', v: -30 }, { t: 'wWall', dur: 4 }],
      desc: '도르래로 큰 바위를 들어 적 한가운데에 떨어뜨려 둘레 1칸에 220%, 게이지를 깎는다. 바위는 4초 동안 벽이 된다.', fl: '백성을 위하지 않는 글은 글이 아니다.',
      aw: { name: '수원 화성', eff: [{ t: 'dmg', m: 2.8, type: 'magic' }, { t: 'gauge', v: -40 }, { t: 'wWall', dur: 5 }, { t: 'status', s: 'slow', dur: 8 }], desc: '큰 바위를 떨어뜨려 둘레 1칸에 280%, 게이지를 깎고 둔화. 바위는 5초 동안 벽이 된다.' } },
    con: { k: 'none', d: '바위 벽은 아군의 길도 막는다' },
    q: '백성을 위하지 않는 글은 글이 아니다.', lw: '쓰다 만 책을 마저 써 다오.', ep: '귀양 간 곳에서 오백 권을 썼다',
    an: ['정약용이 성을 쌓는 데 열 해 걸릴 일을 두 해에 끝냈다. 남은 여덟 해는 책을 썼다.', '정약용이 아이들에게 도르래로 우물 물 긷는 법을 알려 주었다. 그 뒤로 우물 앞에 줄이 사라졌다.', '정약용은 편지를 쓰면 열 장이 넘었다.'] },
  { id: 'newton', n: '아이작 뉴턴', t: '사과와 중력', at: '자연의 법칙', cls: 'mag', era: { rg: '서양', age: '근세', set: ['영국', '학자'] },
    look: { hat: 'wig', hair: '#e8e2d0', pal: { a: '#26242c', A: '#16141a', b: '#e8e2d0', q: '#2a2a3a', Q: '#18181e' }, prop: 'apple', px: '#26242c' },
    sk: { name: '만유인력', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'meteor', vfx: 'newton', beats: [0, 0.8],
      eff: [{ t: 'dmg', m: 0.8, type: 'magic' }, { t: 'wPullTo', n: 2, r: 3 }, { t: 'dmg', m: 1.6, type: 'magic', b: 1 }, { t: 'gauge', v: -20, b: 1 }],
      desc: '2칸 반경의 적을 한가운데로 끌어당겨 부딪히게 해 80%, 마지막에 큰 사과가 떨어져 160%.', fl: '거인의 어깨 위에 서 있었다.',
      aw: { name: '프린키피아', eff: [{ t: 'dmg', m: 1.0, type: 'magic' }, { t: 'wPullTo', n: 3, r: 4 }, { t: 'dmg', m: 2.0, type: 'magic', b: 1 }, { t: 'gauge', v: -35, b: 1 }], desc: '3칸 안의 적까지 끌어당겨 100%, 큰 사과가 떨어져 200%, 게이지를 깎는다.' } },
    con: { k: 'heavy', d: '무거운 적(우두머리)은 거의 끌려오지 않는다. 강적 곁에서는 약하다' },
    q: '내가 더 멀리 보았다면 거인의 어깨 위에 서 있었기 때문이다.', lw: '조개를 줍던 아이였을 뿐이다.', ep: '사과 하나에서 하늘의 법칙을 보았다',
    an: ['뉴턴이 사과나무 아래에서 낮잠을 잤다. 일어나서 사과를 셋 먹었다.', '뉴턴이 고양이 문을 만들었다. 새끼 고양이 문도 따로 만들었다.', '뉴턴은 계산에 빠져 밥 먹은 것을 잊고 또 먹었다.'] },
  { id: 'yoda', n: '요다', t: '늪지의 스승', at: '대스승', cls: 'mag', era: { rg: '이야기', age: '영화', set: ['이야기', '영화'] },
    look: { hair: '#c8c8b8', face: 'bigears', pal: { a: '#8a6a4a', A: '#5e4630', b: '#c8b890', q: '#7a5a3a', Q: '#4e3a26', s: '#9ab86a', S: '#6a8a4a' }, prop: 'lsG', px: '#9ab86a' },
    sk: { name: '포스', tg: 'self', area: 'r2', side: 'enemy', fx: 'holy', ic: 'gust', vfx: 'yoda',
      eff: [{ t: 'dmg', m: 1.6, type: 'magic' }, { t: 'wHold', dur: 1 }, { t: 'knock', n: 2 }, { t: 'wDeflect', dur: 6, p: 0.5 }],
      desc: '둘레 2칸 적을 들어 올렸다가 내던져 160%, 2칸 밀어낸다. 6초 동안 날아오는 화살과 마법의 절반을 되돌린다.', fl: '하거나 하지 않거나다.',
      aw: { name: '포스와 함께하길', eff: [{ t: 'dmg', m: 2.0, type: 'magic' }, { t: 'wHold', dur: 1.5 }, { t: 'knock', n: 3 }, { t: 'wDeflect', dur: 8, p: 0.7 }], desc: '둘레 2칸 적을 내던져 200%, 3칸 밀어낸다. 8초 동안 화살과 마법의 70%를 되돌린다.' } },
    con: { k: 'none', d: '몸이 작아 붙어 때리는 공격에 30% 더 아프다', u: { meleeK: 1.3 } },
    q: '하거나 하지 않거나다. 해 본다는 없다.', lw: '빛이 되리라, 나는.', ep: '구백 해를 살았다. 그만큼 보기 좋지는 않았다',
    an: ['요다가 말을 거꾸로 했다. 아이들이 따라 하다가 국어 시험을 망쳤다.', '요다가 늪에서 끓인 국을 내밀었다. {맹주}가 웃으며 다 먹었다.', '요다가 스카이워커 가문 아이를 오래 바라보았다. 큰 힘이 느껴진다고 했다.'] },

  { id: 'darthvader', n: '다스 베이더', t: '어둠의 기사', at: '선택받은 자', cls: 'sha', era: { rg: '이야기', age: '영화', set: ['이야기', '영화'] },
    look: { hat: 'vader', hair: '#141216', pal: { a: '#1a1820', A: '#0e0c12', b: '#5a5a66', q: '#121016', Q: '#08060a', m: '#3a3a44' }, back: 'cape', prop: 'lsR', px: '#1a1820' },
    sk: { name: '어둠의 손', tg: 'enemy', rng: [2, 6], fx: 'dark', ic: 'drain', vfx: 'darthvader', beats: [0.2, 0.8, 1.4],
      eff: [{ t: 'dmg', m: 0.8, type: 'magic' }, { t: 'wHold', dur: 1.6 }, { t: 'buff', s: 'atk', p: -25, dur: 10, to: 'foe', r: 2, at: 'tgt' }, { t: 'dmg', m: 0.8, type: 'magic', b: 1 }, { t: 'dmg', m: 1.0, type: 'magic', b: 2 }],
      desc: '멀리 있는 적 하나의 목을 조여 들어 올려 세 번 모두 260%. 그 둘레 2칸 적의 공격 −25% (10초).', fl: '내가 네 아버지다.',
      aw: { name: '제국의 손', eff: [{ t: 'dmg', m: 1.0, type: 'magic' }, { t: 'wHold', dur: 2 }, { t: 'buff', s: 'atk', p: -35, dur: 12, to: 'foe', r: 2, at: 'tgt' }, { t: 'dmg', m: 1.0, type: 'magic', b: 1 }, { t: 'dmg', m: 1.3, type: 'magic', b: 2 }], desc: '적 하나의 목을 조여 세 번 모두 330%. 그 둘레 2칸 적의 공격 −35% (12초).' } },
    con: { k: 'none', d: '몸의 절반이 기계라서 받는 회복이 절반이다', u: { healK: 0.5 } },
    q: '내가 네 아버지다.', lw: '네 말이 맞았다. 누나에게 전해라.', ep: '끝에서 빛으로 돌아왔다',
    an: ['다스 베이더의 숨소리 때문에 마을 사람들이 밤에 잠을 못 잤다.', '다스 베이더가 스카이워커 가문 아이에게 아버지냐고 물었다. 아이는 고개를 저었다.', '다스 베이더가 생일 초를 끄려다 빛칼로 케이크를 잘랐다.'] },
  { id: 'frankenstein', n: '게토 스구루', t: '저주를 삼키는 사람', at: '저주령 조종사', cls: 'sha', era: { rg: '만화', age: '주술회전', set: ['만화', '주술회전'] },
    look: { head: 'bald', hat: 'rffrankenstein', back: 'rffrankenstein', front: 'rffrankenstein', face: 'rffrankenstein', prop: 'rffrankenstein', hair: '#1a1a22', pal: { eye: '#3a2a22', a: '#1e1e26', A: '#101016', b: '#c8a050', q: '#5a6a3a', Q: '#3a4624' }, px: '#1e1e26' },
    sk: { name: '저주령 조종', tg: 'tile', rng: [1, 6], area: 'r1', fx: 'thunder', ic: 'bolt', vfx: 'frankenstein',
      eff: [{ t: 'dmg', m: 1.8, type: 'magic' }, { t: 'wRaise', life: 8, k: 0.6, r: 5 }],
      desc: '저주령을 내리꽂아 둘레 1칸에 180%. 쓰러진 적 하나를 거두어 잠깐 아군으로 싸우게 한다 (큰 적일수록 오래 버틴다). 쓰러진 적이 없으면 부리던 저주령을 부른다.', fl: '우리는 가장 센 둘이었다.',
      aw: { name: '우즈마키', eff: [{ t: 'dmg', m: 2.3, type: 'magic' }, { t: 'wRaise', life: 12, k: 0.8, r: 6 }], desc: '저주령을 내리꽂아 둘레 1칸에 230%. 쓰러진 적 하나를 더 오래, 더 튼튼하게 부린다.' } },
    con: { k: 'none', d: '부리던 것이 사라질 때 둘레 1칸 아군도 조금 다친다' },
    q: '약한 이를 지키는 것이 센 이의 일이다.', lw: '마지막은 네 손이라 다행이다.', ep: '가장 센 둘 가운데 하나가 여기 쉰다',
    an: ['게토가 저주를 삼키고 얼굴을 찡그렸다. 걸레 맛이 난다고 했다.', '게토는 앞머리 한 가닥을 꼭 내렸다. 까닭을 물으면 웃기만 했다.', '게토가 {맹주}에게 물었다. 「너는 누구를 지키고 싶어?」 {맹주}는 한참 생각했다.'] },
  { id: 'wednesday', n: '웬즈데이 아담스', t: '웃지 않는 아이', at: '아담스 가문의 딸', cls: 'sha', era: { rg: '이야기', age: '드라마', set: ['이야기', '드라마'] },
    look: { hat: 'braids', hair: '#141216', front: 'wcollar', pal: { a: '#1e1a22', A: '#121014', b: '#ece8e0', q: '#1e1a22', Q: '#121014', s: '#ece0d8', S: '#c8bcb4' }, prop: 'hand', px: '#1e1a22', sx: 'f' },
    sk: { name: '손의 장난', tg: 'multi', n: 3, area: 'single', fx: 'poison', ic: 'plague', vfx: 'wednesday', beats: [0.1, 0.7],
      eff: [{ t: 'dmg', m: 1.0, type: 'magic' }, { t: 'wHold', dur: 1.5 }, { t: 'status', s: 'poison', dur: 10, p: 4, b: 1 }, { t: 'dmg', m: 0.8, type: 'magic', b: 1 }],
      desc: '걸어다니는 손이 적 셋 사이를 다니며 하나씩 묶어 100%, 1.5초 동안 멈춘다. 이어 무표정하게 독을 뿌려 80%, 중독.', fl: '나는 웃지 않는다.',
      aw: { name: '네버모어', n: 4, eff: [{ t: 'dmg', m: 1.2, type: 'magic' }, { t: 'wHold', dur: 2 }, { t: 'status', s: 'poison', dur: 12, p: 5, b: 1 }, { t: 'dmg', m: 1.0, type: 'magic', b: 1 }], desc: '적 넷을 묶어 120%, 2초 동안 멈춘다. 이어 독을 뿌려 100%, 크게 중독.' } },
    con: { k: 'none', d: '칭찬을 싫어한다. 아군이 거는 좋은 효과(가호 · 보호막)를 받지 않는다', u: { noBuff: 1 } },
    q: '나는 웃지 않는다. 그건 약한 사람이나 한다.', lw: '장례식은 비 오는 날로 해 줘.', ep: '한 번도 웃지 않았다. 아마도',
    an: ['웬즈데이가 마을 잔치에 검은 옷을 입고 왔다. 그날은 혼인 잔치였다.', '웬즈데이의 걸어다니는 손이 {맹주}의 열쇠를 숨겼다. 사흘 뒤 베개 밑에서 나왔다.', '웬즈데이가 아담스 가문 깃발 앞에서 처음으로 입꼬리를 올렸다는 소문이 돌았다.'] }
];
DS.WI_LIST = (DS.WI_LIST || []).concat(L2);
DS.WI2_IDS = L2.map(function (w) { return w.id; });
DS.WI = {}; DS.WI_LIST.forEach(function (w) { DS.WI[w.id] = w; });
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var L3 = [

  { id: 'arthur', n: '아서 왕', t: '돌에서 칼을 뽑은 왕', at: '카멜롯의 왕', cls: 'inf', era: { rg: '서양', age: '중세 전설', set: ['영국', '전설'] },
    look: { hat: 'acrown', beard: 'short', hair: '#a87a3a', front: 'dragonT', pal: { a: '#2f4f9a', A: '#1e346a', b: '#e2c058', q: '#a8202a', Q: '#6e141c', m: '#c8ccd6' }, back: 'cape', px: '#2f4f9a' },
    sk: { name: '엑스칼리버', tg: 'dir', len: 5, fx: 'holy', ic: 'charge', vfx: 'arthur', beats: [0.2, 0.6],
      eff: [{ t: 'dmg', m: 1.2, type: 'magic', stat: 'atk' }, { t: 'dmg', m: 1.2, type: 'magic', stat: 'atk', b: 1 }, { t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 2, b: 1 }],
      desc: '칼에서 빛이 뻗어 직선 5칸의 적을 두 번 베어 모두 240%. 둘레 2칸 아군의 방어 +20% (12초).', fl: '칼을 뽑은 사람이 나라를 지킨다.',
      aw: { name: '원탁의 맹세', len: 6, eff: [{ t: 'dmg', m: 1.5, type: 'magic', stat: 'atk' }, { t: 'dmg', m: 1.5, type: 'magic', stat: 'atk', b: 1 }, { t: 'gauge', v: -30, b: 1 }, { t: 'buff', s: 'def', p: 30, dur: 14, to: 'ally', r: 3, b: 1 }], desc: '직선 6칸의 적을 두 번 베어 모두 300%, 게이지를 깎는다. 둘레 3칸 아군의 방어 +30% (14초).' } },
    con: { k: 'allies', d: '곁에 아군이 있어야 세다. 둘레 3칸에 아군이 없으면 약하다' },
    q: '칼을 뽑은 사람이 나라를 지킨다.', lw: '칼을 호수에 돌려주어라.', ep: '언젠가 다시 온다는 왕이 여기 잠든다',
    an: ['아서 왕이 둥근 탁자를 마을에 들여왔다. 누가 윗자리에 앉을지 다툼이 사라졌다.', '아서 왕은 바위에 꽂힌 칼을 보면 늘 한 번씩 당겨 보았다.', '아서 왕이 {맹주}에게 칼을 빌려주었다. {맹주}는 무거워서 이틀 만에 돌려주었다.'] },
  { id: 'cheokjungyeong', n: '척준경', t: '홀로 성문을 연 장수', at: '고려의 전신', cls: 'inf', era: { rg: '한국', age: '고려', set: ['고려'] },
    look: { hat: 'grhelm', beard: 'full', hair: '#1e1a22', pal: { a: '#3a3a44', A: '#22222a', b: '#b8282e', q: '#2a2a32', Q: '#18181e', m: '#8a8a96' }, px: '#3a3a44' },
    sk: { name: '홀로 적진으로', tg: 'enemy', rng: [1, 4], leap: true, fx: 'slash', ic: 'charge', vfx: 'cheok',
      eff: [{ t: 'dmg', m: 1.6 }, { t: 'wDmgN', m: 1.0, per: 0.2, cap: 6, to: 'foe', r: 1, at: 'tgt' }, { t: 'buff', s: 'def', p: 25, dur: 10, to: 'self' }],
      desc: '적 하나에게 뛰어들어 160%, 이어 그 둘레 1칸의 적 모두를 베어 100% (벤 적이 많을수록 하나마다 20%씩 세다). 내 방어 +25% (10초).', fl: '적이 많으면 벨 것이 많을 뿐이다.',
      aw: { name: '고려의 전신', eff: [{ t: 'dmg', m: 2.0 }, { t: 'wDmgN', m: 1.3, per: 0.25, cap: 6, to: 'foe', r: 1, at: 'tgt' }, { t: 'buff', s: 'def', p: 35, dur: 12, to: 'self' }], desc: '적 하나에게 뛰어들어 200%, 그 둘레 1칸의 적 모두를 베어 130% (하나마다 25%씩 세다). 내 방어 +35% (12초).' } },
    con: { k: 'outnum', d: '적이 아군보다 많을수록 세고, 아군이 넉넉하면 약하다' },
    q: '적이 많으면 벨 것이 많을 뿐이다.', lw: '칼은 녹슬어도 이름은 남는다.', ep: '홀로 성문을 열고 들어간 사람',
    an: ['척준경이 장작을 패러 갔다. 산 하나가 장작이 되어 돌아왔다.', '척준경은 혼자 가겠다는 말을 자주 했다. 말리는 사람이 늘 지쳤다.', '아이들이 척준경 놀이를 하면 늘 한 명이 열 명을 이겼다.'] },

  { id: 'ondal', n: '온달', t: '바보라 불린 장수', at: '고구려의 장군', cls: 'cav', era: { rg: '한국', age: '삼국', set: ['고구려', '삼국'] },
    look: { head: 'knot', hat: 'ondal', beard: 'stubble', hair: '#1e1a22', pal: { a: '#8a6a44', A: '#5e4630', b: '#c8a050', q: '#6a5034', Q: '#4a3622', m: '#aab2c2' }, px: '#8a6a44' },
    sk: { name: '평강의 가르침', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'charge', vfx: 'ondal',
      eff: [{ t: 'dmg', m: 2.2, vs: 'low', vx: 1.5 }, { t: 'gauge', v: -30 }, { t: 'buff', s: 'atk', p: 25, dur: 12, to: 'self' }],
      desc: '말을 달려 직선 5칸의 적 모두에게 220% (체력이 절반 아래인 적에게 1.5배), 게이지를 깎는다. 내 공격 +25% (12초).', fl: '바보라 불려도 마음은 곧다.',
      aw: { name: '아차산의 돌진', len: 6, eff: [{ t: 'dmg', m: 2.8, vs: 'low', vx: 1.5 }, { t: 'gauge', v: -40 }, { t: 'buff', s: 'atk', p: 35, dur: 14, to: 'self' }], desc: '직선 6칸의 적 모두에게 280% (절반 아래인 적에게 1.5배), 게이지를 깎는다. 내 공격 +35% (14초).' } },
    con: { k: 'learn', d: '처음에는 서툴다. 한 싸움에서 필살기를 쓸수록 세지고, 첫 번째는 약하다' },
    q: '바보라 불려도 마음은 곧다.', lw: '이제 돌아가자. 공주가 기다린다.', ep: '관이 움직이지 않다가 공주의 말에 움직였다',
    an: ['온달이 장에 가면 아이들이 바보 온달 노래를 불렀다. 온달은 함께 불렀다.', '온달이 말 고르는 법을 배웠다. 가장 마른 말을 골라 가장 빠른 말로 키웠다.', '온달이 {맹주}에게 글을 배웠다. 사흘 만에 {맹주}보다 글씨가 반듯해졌다.'] },
  { id: 'donquixote', n: '자라키 켄파치', t: '11번대의 싸움꾼', at: '이름을 찾은 칼', cls: 'cav', era: { rg: '만화', age: '블리치', set: ['만화', '블리치'] },
    look: { head: 'bald', hat: 'rfdonquixote', back: 'cape', front: 'rfdonquixote', face: 'rfdonquixote', prop: 'rfdonquixote', hair: '#1a1a22', patch: 1, pal: { a: '#1e1e26', A: '#101016', b: '#f0ece4', q: '#f0ece4', Q: '#c0bcb0', m: '#c8ccd6' }, px: '#1e1e26' },
    sk: { name: '그냥 벤다', tg: 'dir', len: 7, dash: true, fx: 'charge', ic: 'charge', vfx: 'donquixote', wx: [{ k: 'busy', v: 2 }],
      eff: [{ t: 'dmg', m: 2.4 }, { t: 'wTop', m: 1.2 }, { t: 'knock', n: 1 }],
      desc: '칼을 들고 직선 7칸을 달려 닿은 적 모두에게 240%, 밀어낸다. 그 가운데 가장 큰 적에게 120% 더.', fl: '싸움은 즐기는 거다.',
      aw: { name: '노자라시', len: 8, eff: [{ t: 'dmg', m: 3.0 }, { t: 'wTop', m: 1.5 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'atk', p: 20, dur: 12, to: 'self' }], desc: '직선 8칸을 달려 닿은 적 모두에게 300%, 밀어낸다. 가장 큰 적에게 150% 더. 내 공격 +20% (12초).' } },
    con: { k: 'boss', d: '강적 앞에서는 신이 나 세지만 시시한 적에게는 약하다. 달린 뒤 길을 잃어 2초 동안 두리번거린다' },
    q: '싸움은 즐기는 거다. 안 그래?', lw: '실컷 놀았다.', ep: '가장 센 적만 찾아다닌 사람',
    an: ['켄파치가 장터에 가다 길을 잃었다. 사흘 뒤 옆 마을에서 돌아왔다.', '켄파치는 머리끝에 방울을 달았다. 적이 제 자리를 알아야 재미있다고 했다.', '켄파치가 {맹주}에게 길을 물었다. 가르쳐 준 반대쪽으로 갔다.'] },
  { id: 'mulan', n: '뮬란', t: '아버지 대신 간 딸', at: '목란 장군', cls: 'cav', era: { rg: '중국', age: '옛이야기', set: ['중국', '옛이야기'] },
    look: { hat: 'mulan', hair: '#141216', pal: { a: '#a8282e', A: '#6e1a1e', b: '#2a2a32', q: '#a8282e', Q: '#6e1a1e', m: '#aab2c2' }, prop: 'sword2', px: '#a8282e', sx: 'f' },
    sk: { name: '눈사태', tg: 'dir', len: 6, fx: 'frost', ic: 'gust', vfx: 'mulan', beats: [0.15, 0.7],
      eff: [{ t: 'dmg', m: 1.0, type: 'magic', stat: 'atk' }, { t: 'status', s: 'slow', dur: 10, b: 1 }, { t: 'dmg', m: 1.5, type: 'magic', stat: 'atk', b: 1 }, { t: 'knock', n: 2, b: 1 }],
      desc: '불화살로 산의 눈을 무너뜨려 직선 6칸의 적을 덮는다. 두 번 모두 250%, 2칸 밀어내고 둔화.', fl: '아버지 대신 내가 가겠습니다.',
      aw: { name: '목란의 귀향', len: 7, eff: [{ t: 'dmg', m: 1.2, type: 'magic', stat: 'atk' }, { t: 'status', s: 'slow', dur: 12, b: 1 }, { t: 'dmg', m: 1.9, type: 'magic', stat: 'atk', b: 1 }, { t: 'knock', n: 2, b: 1 }, { t: 'gauge', v: -30, b: 1 }], desc: '직선 7칸의 적을 눈으로 덮는다. 두 번 모두 310%, 2칸 밀어내고 둔화, 게이지를 깎는다.' } },
    con: { k: 'hpHigh', d: '다치면 정체가 들킬까 몸을 사린다. 체력이 절반 아래면 약하다' },
    q: '아버지 대신 내가 가겠습니다.', lw: '이제 내 옷을 입고 집에 간다.', ep: '열두 해를 싸우고 베틀 앞으로 돌아갔다',
    an: ['뮬란이 베틀 앞에서 한숨을 쉬었다. 그날 밤 아버지의 갑옷이 사라졌다.', '뮬란과 열두 해를 함께 싸운 이들이 뮬란이 여자인 것을 끝까지 몰랐다.', '뮬란이 {맹주}에게 말 타는 법을 가르쳤다. {맹주}는 세 번 떨어졌다.'] },

  { id: 'jeongpyeonggu', n: '정평구', t: '하늘을 난 수레', at: '비거의 아버지', cls: 'fly', era: { rg: '한국', age: '조선', set: ['조선', '임진왜란'] },
    look: { hat: 'manggeon', beard: 'short', hair: '#1e1a22', pal: { a: '#d8cfb8', A: '#a89f88', b: '#6a4a2a', q: '#8a6a44', Q: '#5e4630', m: '#aab2c2' }, back: 'bigeo', px: '#d8cfb8' },
    sk: { name: '비거', tg: 'dir', len: 6, fx: 'quake', ic: 'gust', vfx: 'jeongpyeonggu',
      eff: [{ t: 'dmg', m: 1.8, type: 'magic', stat: 'atk' }, { t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 10, to: 'ally', r: 2 }, { t: 'gauge', v: 20, to: 'ally', r: 2 }],
      desc: '비거를 타고 직선 6칸 위를 날며 돌을 떨어뜨려 180%. 둘레 2칸 아군에게 보호막(공격의 80%)을 씌우고 게이지 +20.', fl: '사람이 새처럼 날지 못할 까닭이 없다.',
      aw: { name: '진주성의 하늘', len: 7, eff: [{ t: 'dmg', m: 2.3, type: 'magic', stat: 'atk' }, { t: 'buff', s: 'shd', m: 1.1, stat: 'atk', dur: 12, to: 'ally', r: 3 }, { t: 'gauge', v: 30, to: 'ally', r: 3 }], desc: '직선 7칸 위를 날며 돌을 떨어뜨려 230%. 둘레 3칸 아군에게 보호막(공격의 110%), 게이지 +30.' } },
    con: { k: 'luck', d: '나무로 만든 비거라 셋에 한 번은 고장 나서 반만 듣는다' },
    q: '사람이 새처럼 날지 못할 까닭이 없다.', lw: '비거를 더 크게 만들어 다오.', ep: '하늘을 날아 성에 갇힌 이를 구했다',
    an: ['정평구가 비거를 띄웠다. 닭들이 놀라 지붕 위로 올라갔다.', '정평구가 연을 날리면 늘 가장 높이 올랐다. 아이들이 줄을 섰다.', '정평구가 {맹주}를 비거에 태워 주겠다고 했다. {맹주}는 다음에 타겠다고 했다.'] },
  { id: 'seonnyeo', n: '선녀', t: '날개옷의 선녀', at: '하늘의 선녀', cls: 'fly', era: { rg: '한국', age: '옛이야기', set: ['한국', '옛이야기'] },
    look: { hat: 'seonhair', hair: '#1e1a22', pal: { a: '#f0b8c8', A: '#c88a9a', b: '#8ac8e8', q: '#f0b8c8', Q: '#c88a9a', m: '#e8e2d0' }, back: 'hagoromo', px: '#f0b8c8', sx: 'f' },
    sk: { name: '하늘 춤', tg: 'self', area: 'r2', side: 'enemy', fx: 'holy', ic: 'gust', vfx: 'seonnyeo',
      eff: [{ t: 'dmg', m: 1.6, type: 'magic' }, { t: 'buff', s: 'atk', p: -25, dur: 10 }, { t: 'heal', m: 0.8, to: 'ally', r: 2 }],
      desc: '하늘 춤을 추어 둘레 2칸 적에게 160%, 넋을 잃은 적의 공격 −25% (10초). 둘레 2칸 아군을 채운다.', fl: '날개옷만 있으면 하늘로 돌아갈 수 있어요.',
      aw: { name: '날개옷', eff: [{ t: 'dmg', m: 2.0, type: 'magic' }, { t: 'buff', s: 'atk', p: -35, dur: 12 }, { t: 'heal', m: 1.1, to: 'ally', r: 3 }, { t: 'wAloft', n: 3, dur: 8 }], desc: '둘레 2칸 적에게 200%, 공격 −35% (12초). 둘레 3칸 아군을 더 채우고, 가까운 아군 셋이 8초 동안 하늘을 난다.' } },
    con: { k: 'none', d: '하늘 사람이라 몸이 여려 받는 피해가 15% 많다', u: { hurtK: 1.15 } },
    q: '날개옷만 있으면 하늘로 돌아갈 수 있어요.', lw: '아이들아, 하늘에서 보고 있으마.', ep: '날개옷을 입고 구름 위로 돌아갔다',
    an: ['선녀가 마을 우물에서 물을 길었다. 그날 우물물이 꿀처럼 달았다는 소문이 돌았다.', '선녀는 나무꾼 이야기만 나오면 웃으며 말을 돌렸다.', '선녀가 {맹주}의 옷을 기워 주었다. 그 옷은 비를 맞아도 젖지 않았다.'] },
  { id: 'aladdin', n: '알라딘', t: '요술 램프의 주인', at: '소원을 이룬 왕자', cls: 'fly', era: { rg: '이야기', age: '천일야화', set: ['이야기', '천일야화'] },
    look: { hat: 'aladhair', hair: '#141216', front: 'vest', pal: { a: '#ece6d6', A: '#bcb6a6', b: '#c8302e', q: '#6a3a8a', Q: '#46245e', m: '#e2c058' }, back: 'carpet', prop: 'glamp', px: '#6a3a8a' },
    sk: { name: '양탄자와 지니', tg: 'dir', len: 6, fx: 'holy', ic: 'gust', vfx: 'aladdin',
      eff: [{ t: 'dmg', m: 1.8, type: 'magic', stat: 'atk' }, { t: 'wWish', n: 1, hp: 15, atk: 25, m: 1.2 }, { t: 'buff', s: 'def', p: -30, dur: 6, to: 'self' }],
      desc: '양탄자를 타고 직선 6칸을 날며 적에게 180%. 이어 지니가 소원 하나를 들어준다 (아군 모두 체력 15% · 아군 모두 공격 +25% · 맞은 적에게 120% 더 가운데 하나).', fl: '날 믿어 봐.',
      aw: { name: '세 가지 소원', eff: [{ t: 'dmg', m: 2.2, type: 'magic', stat: 'atk' }, { t: 'wWish', n: 2, hp: 15, atk: 25, m: 1.2 }, { t: 'buff', s: 'def', p: -30, dur: 6, to: 'self' }], desc: '직선 6칸을 날며 적에게 220%. 지니가 소원 둘을 들어준다.' } },
    con: { k: 'none', d: '소원은 고를 수 없고 지니 마음대로다. 양탄자에서 내린 뒤 6초 동안 내 방어가 30% 낮다' },
    q: '날 믿어 봐.', lw: '지니야, 이제 너도 자유야.', ep: '도둑으로 태어나 왕자로 떠났다',
    an: ['알라딘이 시장에서 빵을 하나 훔쳤다. 그리고 배고픈 아이 둘에게 나눠 주었다.', '알라딘이 낡은 등잔을 문질렀다. 아무 일도 없어서 그냥 불을 켰다.', '알라딘이 {맹주}를 양탄자에 태웠다. {맹주}는 내려서 한참 땅을 밟고 서 있었다.'] },
  { id: 'earhart', n: '호크스', t: '가장 빠른 영웅', at: '날개 영웅', cls: 'fly', era: { rg: '만화', age: '히어로 아카데미아', set: ['만화', '히어로 아카데미아'] },
    look: { head: 'bald', hat: 'rfearhart', back: 'wings', front: 'rfearhart', face: 'rfearhart', prop: 'rfearhart', hair: '#d8b860', wingc: '#c8302e', pal: { eye: '#c8a030', a: '#b89a5a', A: '#7a643a', b: '#2a2a30', q: '#2a2a30', Q: '#18181e', m: '#e8c050' }, px: '#c8302e' },
    sk: { name: '강익', tg: 'dir', len: 8, fx: 'arrow', ic: 'volley', vfx: 'earhart', beats: [0.1, 0.35, 0.6],
      eff: [{ t: 'dmg', m: 0.8 }, { t: 'dmg', m: 0.8, b: 1 }, { t: 'dmg', m: 0.9, b: 2 }, { t: 'gauge', v: 20, to: 'self', b: 2 }],
      desc: '붉은 날개로 직선 8칸을 낮게 날며 깃털을 세 번 쏘아 모두 250%. 다 날면 내 게이지 +20.', fl: '영웅이 한가한 세상이 좋다.',
      aw: { name: '깃털 칼날', len: 9, eff: [{ t: 'dmg', m: 1.0 }, { t: 'dmg', m: 1.0, b: 1 }, { t: 'dmg', m: 1.1, b: 2 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 2 }, { t: 'gauge', v: 30, to: 'self', b: 2 }], desc: '직선 9칸을 낮게 날며 깃털을 세 번 쏘아 모두 310%, 표식. 다 날면 내 게이지 +30.' } },
    con: { k: 'open', d: '날개를 펼 탁 트인 하늘이 필요해 막힌 곳에서는 약하다' },
    q: '영웅이 한가한 세상을 만들고 싶어.', lw: '이제 좀 느긋하게 쉴게.', ep: '가장 빨리 날아 가장 먼저 닿았다',
    an: ['호크스가 깃털 하나로 지붕 위 고양이를 내려 주었다. 본인은 닭꼬치를 먹고 있었다.', '호크스는 걸어도 될 길을 꼭 날아서 갔다. 그래서 늘 먼저 와 있었다.', '호크스가 {맹주}에게 깃털 하나를 맡겼다. 부르면 바로 온다고 했다. 정말 바로 왔다.'] },

  { id: 'hook', n: '스모커', t: '연기 인간', at: '흰 사냥꾼', cls: 'mar', era: { rg: '만화', age: '원피스', set: ['만화', '원피스', '바다'] },
    look: { head: 'bald', hat: 'rfhook', back: 'rfhook', front: 'rfhook', face: 'rfhook', prop: 'rfhook', hair: '#dcdcd6', pal: { a: '#f0ece4', A: '#c0bcb0', b: '#5a8a5a', q: '#3a4a6a', Q: '#24304a', m: '#c8c0b0' }, px: '#f0ece4' },
    sk: { name: '화이트 스네이크', tg: 'enemy', rng: [2, 5], fx: 'thrust', ic: 'skewer', vfx: 'hook', beats: [0.15, 0.55],
      eff: [{ t: 'dmg', m: 1.6 }, { t: 'pull', n: 3 }, { t: 'dmg', m: 1.2, b: 1 }, { t: 'status', s: 'mark', dur: 10, p: 20, b: 1 }],
      desc: '연기 뱀으로 5칸 안의 적 하나를 끌어와 160%, 이어 쇠몽둥이로 내리쳐 120%, 표식을 남긴다 (받는 피해 +20%).', fl: '악! 밀짚모자는 내가 잡는다는 것이다!',
      aw: { name: '화이트 아웃', rng: [2, 6], eff: [{ t: 'dmg', m: 1.9 }, { t: 'pull', n: 4 }, { t: 'dmg', m: 1.5, b: 1 }, { t: 'status', s: 'mark', dur: 12, p: 25, b: 1 }], desc: '6칸 안의 적 하나를 끌어와 190%, 이어 내리쳐 150%, 표식 (+25%).' } },
    con: { k: 'tick', d: '싸움이 길어지면 시가가 다 타서 점점 약해진다. 싸움을 막 시작했을 때는 세다' },
    q: '악! 밀짚모자, 이번에는 안 놓친다는 것이다!', lw: '악! 불 좀 빌려 달라는 것이다.', ep: '연기처럼 쫓고 연기처럼 떠났다',
    an: ['악! 스모커 해병의 바지에 아이가 아이스크림을 묻혔다는 것이다! 돈을 주며 다섯 개 사 먹으라 했다는 것이다!', '악! 스모커 해병은 시가를 늘 두 개씩 문다는 것이다! 하나는 예비라는 것이다!', '악! 스모커 해병이 {맹주}의 굴뚝에서 나왔다는 것이다! 지름길이었다는 것이다!'] },
  { id: 'sindbad', n: '아오키지', t: '게으른 얼음 사나이', at: '얼음 인간', cls: 'mar', era: { rg: '만화', age: '원피스', set: ['만화', '원피스', '바다'] },
    look: { head: 'bald', hat: 'rfsindbad', back: 'rfsindbad', front: 'rfsindbad', face: 'rfsindbad', prop: 'rfsindbad', hair: '#22222c', pal: { a: '#f0ece4', A: '#c0bcb0', b: '#3a5a9a', q: '#3a5a9a', Q: '#243c6a', m: '#c8c0b0' }, px: '#3a5a9a' },
    sk: { name: '아이스 블록', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'meteor', vfx: 'sindbad', fall: { delay: 0.9 }, wx: [{ k: 'hoarse', k2: 0.5, dur: 20 }],
      eff: [{ t: 'dmg', m: 2.2, type: 'magic', stat: 'atk' }, { t: 'gauge', v: -30 }],
      desc: '하늘에서 큰 얼음덩이를 떨어뜨린다. 2칸 반경에 220%, 게이지를 깎는다.', fl: '악! 적당히 하는 것이 정의라는 것이다!',
      aw: { name: '아이스 에이지', eff: [{ t: 'dmg', m: 2.8, type: 'magic', stat: 'atk' }, { t: 'gauge', v: -40 }, { t: 'status', s: 'wet', dur: 12 }, { t: 'knock', n: 1 }], desc: '얼음덩이를 떨어뜨려 2칸 반경에 280%, 게이지를 깎고 녹은 물에 젖게 하며 1칸 밀어낸다.' } },
    con: { k: 'none', d: '기술을 쓰고 나면 졸려서 20초 동안 필살 게이지가 절반 빠르기로 찬다' },
    q: '악! 적당히 하는 것이 정의라는 것이다!', lw: '악! 이제 좀 눕겠다는 것이다.', ep: '자전거로 바다를 건너던 사람',
    an: ['악! 아오키지 해병이 선 채로 잠들었다는 것이다! 안대까지 썼다는 것이다!', '악! 아오키지 해병이 자전거로 바다를 건넜다는 것이다! 바퀴 밑만 얼렸다는 것이다!', '악! 아오키지 해병이 {맹주}의 수박을 얼려 주었다는 것이다! 너무 얼어 못 먹었다는 것이다!'] },
  { id: 'popeye', n: '프랑키', t: '콜라로 움직이는 사나이', at: '강철의 배 목수', cls: 'mar', era: { rg: '만화', age: '원피스', set: ['만화', '원피스', '바다'] },
    look: { head: 'bald', hat: 'rfpopeye', back: 'rfpopeye', front: 'rfpopeye', face: 'rfpopeye', prop: 'rfpopeye', hair: '#5ac8f0', pal: { a: '#c8302e', A: '#8a1e1c', b: '#f0d060', q: '#2a3a6a', Q: '#1a2448', m: '#aab2c2' }, px: '#5ac8f0' },
    sk: { name: '스트롱 라이트', tg: 'enemy', rng: [1, 2], fx: 'fist', fist: true, ic: 'brace', vfx: 'popeye', beats: [0.1, 0.6],
      eff: [{ t: 'wHealPct', p: 15, to: 'self' }, { t: 'buff', s: 'atk', p: 50, dur: 12, to: 'self' }, { t: 'dmg', m: 2.6, b: 1 }, { t: 'knock', n: 3, b: 1 }],
      desc: '콜라를 마시고 체력을 15% 채우며 공격 +50% (12초). 이어 쇠주먹을 날려 붙은 적을 쳐 260%, 3칸 날려 보낸다.', fl: '악! 이번 주의 나는 슈퍼라는 것이다!',
      aw: { name: '콜라 세 병', eff: [{ t: 'wHealPct', p: 22, to: 'self' }, { t: 'buff', s: 'atk', p: 70, dur: 14, to: 'self' }, { t: 'dmg', m: 3.2, b: 1 }, { t: 'knock', n: 4, b: 1 }], desc: '콜라 세 병을 마시고 체력 22%, 공격 +70% (14초). 이어 쇠주먹으로 320%, 4칸 날려 보낸다.' } },
    con: { k: 'none', d: '콜라를 마시기 전에는 힘이 약해 주는 피해가 15% 적다', u: { dealK: 0.85 } },
    q: '악! 이번 주의 나는 슈퍼라는 것이다!', lw: '악! 콜라 한 병만 더!', ep: '꿈의 배를 짓고 그 배를 타고 갔다',
    an: ['악! 프랑키 해병이 콜라가 떨어지자 머리가 축 처졌다는 것이다! 한 병 넣으니 다시 섰다는 것이다!', '악! 프랑키 해병이 두 팔을 머리 위로 붙이고 슈퍼라고 외쳤다는 것이다! 마을 아이들이 다 따라 했다는 것이다!', '악! 프랑키 해병이 {맹주}의 문짝을 하룻밤에 고쳤다는 것이다! 이제 문에서 바람도 나온다는 것이다!'] },
  { id: 'anyongbok', n: '안용복', t: '바다를 지킨 어부', at: '울릉의 수호자', cls: 'mar', era: { rg: '한국', age: '조선', set: ['조선', '바다'] },
    look: { hat: 'paeraengi', beard: 'short', hair: '#1e1a22', pal: { a: '#d8cfb8', A: '#a89f88', b: '#3a5a7a', q: '#3a5a7a', Q: '#243c52', m: '#aab2c2' }, back: 'shipflag', px: '#d8cfb8' },
    sk: { name: '우리 바다다', tg: 'dir', len: 5, fx: 'water', ic: 'wave', vfx: 'anyongbok',
      eff: [{ t: 'dmg', m: 1.8, type: 'magic', stat: 'atk' }, { t: 'knock', n: 2 }, { t: 'status', s: 'wet', dur: 10 }],
      desc: '「여기는 우리 바다다!」 직선 5칸의 적에게 180%, 2칸 밀어내고 젖게 한다.', fl: '악! 이 섬은 우리 땅이라는 것이다!',
      aw: { name: '독도의 파도', len: 6, eff: [{ t: 'dmg', m: 2.4, type: 'magic', stat: 'atk' }, { t: 'knock', n: 3 }, { t: 'status', s: 'wet', dur: 12 }, { t: 'gauge', v: -40 }], desc: '직선 6칸의 적에게 240%, 3칸 밀어내고 젖게 하며 게이지를 깎는다.' } },
    con: { k: 'water', d: '배를 타던 어부라 물가에서 세고, 물이 멀거나 모래땅이면 약하다' },
    q: '악! 어부도 바다를 지킬 수 있다는 것이다!', lw: '악! 섬을 잘 지켜 달라는 것이다!', ep: '어부의 몸으로 바다 건너까지 가서 섬을 지켰다',
    an: ['악! 안용복 해병이 고기를 잡으러 나갔다가 섬 지도를 그려 왔다는 것이다!', '악! 안용복 해병은 바다 건너 말도 할 줄 알았다는 것이다! 장사꾼에게 배웠다는 것이다!', '악! 안용복 해병이 {맹주}에게 오징어를 말려 주었다는 것이다!'] },

  { id: 'gwonyul', n: '권율', t: '행주산성의 장군', at: '행주대첩의 영웅', cls: 'pike', era: { rg: '한국', age: '조선', set: ['조선', '임진왜란'] },
    look: { hat: 'jgun', beard: 'white', hair: '#e6e2da', pal: { a: '#2f4f8a', A: '#1e3460', b: '#c8302e', q: '#2f4f8a', Q: '#1e3460', m: '#aab2c2' }, back: 'flag', px: '#2f4f8a' },
    sk: { name: '행주치마', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'quake', ic: 'meteor', vfx: 'gwonyul', fall: { delay: 0.6 }, beats: [0, 0.25, 0.5],
      eff: [{ t: 'dmg', m: 0.8, stat: 'atk' }, { t: 'dmg', m: 0.8, stat: 'atk', b: 1 }, { t: 'dmg', m: 0.9, stat: 'atk', b: 2 }, { t: 'status', s: 'slow', dur: 8, b: 2 }, { t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 2, b: 2 }],
      desc: '행주치마에 담아 온 돌을 2칸 반경에 세 번 쏟아부어 모두 250%, 둔화. 둘레 2칸 아군의 방어 +20% (12초).', fl: '산성이 높으면 적이 낮아진다.',
      aw: { name: '행주대첩', eff: [{ t: 'dmg', m: 1.0, stat: 'atk' }, { t: 'dmg', m: 1.0, stat: 'atk', b: 1 }, { t: 'dmg', m: 1.1, stat: 'atk', b: 2 }, { t: 'status', s: 'slow', dur: 10, b: 2 }, { t: 'gauge', v: -30, b: 2 }, { t: 'buff', s: 'def', p: 30, dur: 14, to: 'ally', r: 2, b: 2 }], desc: '돌을 2칸 반경에 세 번 쏟아부어 모두 310%, 둔화시키고 게이지를 깎는다. 둘레 2칸 아군의 방어 +30% (14초).' } },
    con: { k: 'narrow', d: '산성처럼 막힌 곳에서 세고, 넓은 들에서는 약하다' },
    q: '산성이 높으면 적이 낮아진다.', lw: '행주의 돌을 잊지 마라.', ep: '치마에 돌을 담아 성을 지킨 이들과 함께 쉰다',
    an: ['권율이 돌을 나르는 사람들에게 하나하나 고맙다고 했다. 해가 질 때까지 말했다.', '권율은 마흔이 넘어 처음 벼슬을 했다. 늦게 시작해도 된다고 했다.', '권율이 {맹주}에게 산에 오르면 길이 보인다고 했다. {맹주}는 산에 오르다 길을 잃었다.'] },
  { id: 'hector', n: '흰 수염', t: '바다에서 가장 센 사나이', at: '모두의 아버지', cls: 'pike', era: { rg: '만화', age: '원피스', set: ['만화', '원피스', '바다'] },
    look: { head: 'bald', hat: 'rfhector', back: 'cape', front: 'rfhector', face: 'rfhector', prop: 'rfhector', hair: '#e8dca0', pal: { eye: '#c8a030', a: '#e8c8a0', A: '#b89870', b: '#e2c058', q: '#f0ece4', Q: '#c0bcb0', m: '#d8b878' }, px: '#f0ece4' },
    sk: { name: '바다를 흔드는 주먹', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', vfx: 'hector',
      eff: [{ t: 'dmg', m: 1.4 }, { t: 'taunt', to: 'foe', r: 3, dur: 6 }, { t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 12, to: 'ally', r: 2 }, { t: 'buff', s: 'ctr', p: 80, dur: 10, to: 'self' }],
      desc: '둘레 2칸 적을 쳐 140%, 둘레 3칸 적은 6초 동안 나를 노린다. 둘레 2칸 아군에게 보호막(공격의 120%), 10초 동안 붙어 때린 적을 80%로 되친다.', fl: '내 아들들에게 손대지 마라.',
      aw: { name: '등에는 상처가 없다', eff: [{ t: 'dmg', m: 1.8 }, { t: 'taunt', to: 'foe', r: 4, dur: 8 }, { t: 'buff', s: 'shd', m: 1.6, stat: 'atk', dur: 14, to: 'ally', r: 2 }, { t: 'buff', s: 'ctr', p: 100, dur: 12, to: 'self' }], desc: '둘레 2칸 적을 쳐 180%, 둘레 4칸 적은 8초 동안 나를 노린다. 둘레 2칸 아군에게 보호막(공격의 160%), 12초 동안 붙어 때린 적을 100%로 되친다.' } },
    con: { k: 'foes', d: '적이 몰려올수록 세지고, 적이 한둘뿐이면 약하다' },
    q: '나는 흰 수염이다!', lw: '고맙다, 아들들아.', ep: '등에는 상처 하나 없었다',
    an: ['흰 수염이 한 번 웃자 마을 그릇이 다 흔들렸다. 그라라라 하고 웃었다.', '흰 수염은 보물보다 식구가 좋다고 했다. 그래서 밥상이 아주 길었다.', '흰 수염이 {맹주}를 아들이라 불렀다. {맹주}는 그날 밥을 세 그릇 먹었다.'] },
  { id: 'lancelot', n: '젠인 마키', t: '주력 없는 주술사', at: '하늘이 준 몸', cls: 'pike', era: { rg: '만화', age: '주술회전', set: ['만화', '주술회전'] },
    look: { head: 'bald', hat: 'rflancelot', back: 'rflancelot', front: 'rflancelot', face: 'rflancelot', prop: 'rflancelot', hair: '#2e4a3a', sx: 'f', pal: { eye: '#8a6a2a', a: '#22263a', A: '#141726', b: '#c8a050', q: '#22263a', Q: '#141726', m: '#c8ccd6' }, px: '#22263a' },
    sk: { name: '꿰뚫는 창', tg: 'dir', len: 6, dash: true, fx: 'thrust', ic: 'skewer', vfx: 'lancelot',
      eff: [{ t: 'dmg', m: 2.5 }, { t: 'wHold', dur: 1.5 }, { t: 'buff', s: 'atk', p: 20, dur: 12, to: 'self' }],
      desc: '저주 깃든 창을 꼬나 들고 직선 6칸을 달려 닿은 적 모두에게 250%, 1.5초 동안 움직이지 못하게 한다. 내 공격 +20% (12초).', fl: '주력이 없어도 내가 이긴다.',
      aw: { name: '천여주박', len: 7, eff: [{ t: 'dmg', m: 3.1 }, { t: 'wHold', dur: 2 }, { t: 'buff', s: 'atk', p: 30, dur: 14, to: 'self' }], desc: '직선 7칸을 달려 닿은 적 모두에게 310%, 2초 동안 묶는다. 내 공격 +30% (14초).' } },
    con: { k: 'cav', d: '함께 달리는 기병, 비병이 많을수록 세다. 하나도 없으면 약하다' },
    q: '주력이 없어도 내가 이긴다.', lw: '안경은 이제 필요 없다.', ep: '주력 없이 가장 세진 사람',
    an: ['마키가 안경을 벗고도 날아오는 파리를 젓가락으로 잡았다. 안경은 저주를 보려고 쓰는 것이었다.', '마키는 무기 창고 열쇠를 늘 갖고 다녔다. 창고보다 마키의 등이 더 무거웠다.', '마키가 {맹주}에게 창 잡는 법을 가르쳤다. 첫날은 빗자루로 했다.'] },
  { id: 'spartacus', n: '에렌 예거', t: '자유를 찾는 소년', at: '진격의 거인', cls: 'pike', era: { rg: '만화', age: '진격의 거인', set: ['만화', '진격의 거인'] },
    look: { head: 'bald', hat: 'rfspartacus', back: 'cape', front: 'rfspartacus', face: 'rfspartacus', prop: 'rfspartacus', hair: '#4a3426', pal: { eye: '#3a9a8a', a: '#b89868', A: '#7a6440', b: '#f0ece4', q: '#3a6a4a', Q: '#244a30', m: '#c8ccd6' }, px: '#3a6a4a' },
    sk: { name: '싸워라', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn', vfx: 'spartacus',
      eff: [{ t: 'dmg', m: 1.8 }, { t: 'knock', n: 1 }, { t: 'cleanse', to: 'ally', r: 3 }, { t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 3 }],
      desc: '칼날을 크게 휘둘러 둘레 2칸 적에게 180%, 밀어낸다. 둘레 3칸 아군의 상태 이상을 풀고 공격 +20% (12초).', fl: '싸우지 않으면 이길 수 없다.',
      aw: { name: '자유의 날개', eff: [{ t: 'dmg', m: 2.3 }, { t: 'knock', n: 2 }, { t: 'cleanse', to: 'ally', r: 4 }, { t: 'buff', s: 'atk', p: 30, dur: 14, to: 'ally', r: 4 }, { t: 'buff', s: 'def', p: 15, dur: 14, to: 'ally', r: 4 }], desc: '둘레 2칸 적에게 230%, 2칸 밀어낸다. 둘레 4칸 아군의 상태 이상을 풀고 공격 +30%, 방어 +15% (14초).' } },
    con: { k: 'none', d: '거인의 힘을 쓴 값으로 받는 회복이 30% 적다', u: { healK: 0.7 } },
    q: '싸워라. 싸우지 않으면 이길 수 없다.', lw: '나는 자유다.', ep: '벽 너머 바다를 끝내 보았다',
    an: ['에렌이 마을 담장을 한참 올려다보았다. 담 너머가 궁금하다고 했다.', '에렌은 묶인 새를 보면 꼭 풀어 주었다. 새 주인이 화를 냈다.', '에렌이 {맹주}에게 바다를 본 적 있느냐고 물었다. 대답도 듣기 전에 달려갔다.'] },

  { id: 'yangmanchun', n: '양만춘', t: '안시성의 성주', at: '안시성의 별', cls: 'arc', era: { rg: '한국', age: '삼국', set: ['고구려', '삼국'] },
    look: { hat: 'gohelm', beard: 'mustache', hair: '#1e1a22', pal: { a: '#9a2a2a', A: '#6a1a1a', b: '#e2c058', q: '#2a2a32', Q: '#18181e', m: '#aab2c2' }, px: '#9a2a2a' },
    sk: { name: '안시성의 화살', tg: 'enemy', rng: [2, 9], fx: 'mark', ic: 'mark', vfx: 'yangmanchun',
      eff: [{ t: 'dmg', m: 2.6 }, { t: 'status', s: 'mark', dur: 12, p: 25 }, { t: 'buff', s: 'atk', p: -30, dur: 10 }, { t: 'gauge', v: -40 }],
      desc: '성 위에서 멀리 있는 적의 눈을 맞힌다. 260%, 표식(받는 피해 +25%), 공격 −30% (10초), 게이지를 깎는다.', fl: '성은 돌이 아니라 사람이 지킨다.',
      aw: { name: '여든여드레의 성', eff: [{ t: 'dmg', m: 3.2 }, { t: 'status', s: 'mark', dur: 12, p: 30 }, { t: 'buff', s: 'atk', p: -40, dur: 12 }, { t: 'gauge', v: -50 }, { t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 2 }], desc: '적의 눈을 맞혀 320%, 표식(+30%), 공격 −40% (12초), 게이지를 깎는다. 둘레 2칸 아군의 방어 +20%.' } },
    con: { k: 'far', d: '성 위에서 쏘듯 멀리서 세다. 적이 붙으면 약하다' },
    q: '성은 돌이 아니라 사람이 지킨다.', lw: '안시성 문을 닫아라.', ep: '한 성으로 큰 나라의 군대를 돌려보냈다',
    an: ['양만춘이 성벽 위에서 졸았다. 그래도 화살은 다 맞혔다는 소문이 돌았다.', '양만춘은 자기 이름보다 성의 이름으로 불리기를 좋아했다.', '양만춘이 {맹주}에게 활을 쏘아 보라 했다. 화살이 {맹주}의 발 앞에 떨어졌다.'] },
  { id: 'legolas', n: '레골라스', t: '숲의 요정 궁수', at: '어둠숲의 왕자', cls: 'arc', era: { rg: '이야기', age: '소설', set: ['이야기', '소설'] },
    look: { hat: 'elfhair', hair: '#f0dc90', face: 'pointy', pal: { a: '#5a7a4a', A: '#3a5230', b: '#c8b890', q: '#7a8a6a', Q: '#52604a', m: '#c8ccd6' }, back: 'quiver', px: '#5a7a4a' },
    sk: { name: '쉬지 않는 화살', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'volley', vfx: 'legolas', beats: [0.1, 0.4],
      eff: [{ t: 'dmg', m: 1.1 }, { t: 'dmg', m: 1.1, b: 1 }, { t: 'status', s: 'slow', dur: 6, b: 1 }],
      desc: '네 적에게 화살을 두 번씩 쏘아 모두 220%. 쉴 새 없이 쏘아 둔화시킨다.', fl: '내 눈은 멀리 본다.',
      aw: { name: '방패를 타고', n: 5, eff: [{ t: 'dmg', m: 1.3 }, { t: 'dmg', m: 1.3, b: 1 }, { t: 'status', s: 'slow', dur: 8, b: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 1 }], desc: '다섯 적에게 화살을 두 번씩 쏘아 모두 260%, 둔화와 표식.' } },
    con: { k: 'forest', d: '숲의 요정이라 숲 곁에서 세고, 숲이 없으면 약하다' },
    q: '내 눈은 멀리 본다.', lw: '이제 바다 건너 서쪽으로 간다.', ep: '바다 건너 서쪽으로 배를 타고 떠났다',
    an: ['레골라스가 눈길을 걸었다. 발자국이 하나도 남지 않았다.', '레골라스가 난쟁이 친구와 누가 더 많이 잡나 내기를 했다. 하나 차이로 졌다.', '레골라스가 {맹주}보다 먼저 손님이 오는 것을 알았다. 저 멀리 고개 너머였다.'] },
  { id: 'odysseus', n: '아르민', t: '꾀 많은 조사병', at: '바다를 본 소년', cls: 'arc', era: { rg: '만화', age: '진격의 거인', set: ['만화', '진격의 거인'] },
    look: { head: 'bald', hat: 'rfodysseus', back: 'cape', front: 'rfodysseus', face: 'rfodysseus', prop: 'rfodysseus', hair: '#e8d070', pal: { eye: '#3a7ad0', a: '#b89868', A: '#7a6440', b: '#f0ece4', q: '#3a6a4a', Q: '#244a30', m: '#c8c0b0' }, px: '#3a6a4a' },
    sk: { name: '신호탄 작전', tg: 'tile', rng: [2, 6], area: 'r1', fx: 'quake', ic: 'hunt', vfx: 'odysseus', beats: [0, 0.9],
      eff: [{ t: 'dmg', m: 0.8, stat: 'atk' }, { t: 'wSummonAt', type: 'm_sword', n: 3, dur: 10, k: 0.45, ka: 0.8, kh: 0.5 }, { t: 'dmg', m: 1.4, stat: 'atk', b: 1 }, { t: 'status', s: 'mark', dur: 10, p: 20, b: 1 }],
      desc: '적 한가운데에 신호탄을 쏜다. 1칸 반경에 80%, 숨어 있던 병사 셋이 뛰어나와 10초 동안 싸운다. 이어 병사들이 덮쳐 140%, 표식.', fl: '버리지 못하면 바꾸지 못한다.',
      aw: { name: '벽 밖의 꿈', eff: [{ t: 'dmg', m: 1.0, stat: 'atk' }, { t: 'wSummonAt', type: 'm_sword', n: 4, dur: 12, k: 0.55, ka: 0.9, kh: 0.6 }, { t: 'dmg', m: 1.8, stat: 'atk', b: 1 }, { t: 'status', s: 'mark', dur: 12, p: 25, b: 1 }], desc: '신호탄을 쏘아 100%, 병사 넷이 12초 동안 싸운다. 이어 덮쳐 180%, 표식 (+25%).' } },
    con: { k: 'first', d: '작전은 한 번 통하면 읽힌다. 한 싸움에서 첫 번째는 세고 그 뒤로는 약하다' },
    q: '아무것도 버리지 못하면 아무것도 바꾸지 못한다.', lw: '바다는 정말 넓었어.', ep: '책에서 본 바다에 끝내 닿았다',
    an: ['아르민이 낡은 책 한 권을 늘 품고 다녔다. 불타는 물과 얼음 땅 이야기였다.', '아르민은 달리기가 늘 꼴찌였다. 길 찾기는 늘 일등이었다.', '아르민이 {맹주}에게 조개껍데기를 주었다. 바다에서 주운 첫 물건이라 했다.'] },

  { id: 'brucelee', n: '이소룡', t: '물처럼 싸운 사람', at: '용의 주먹', cls: 'cle', era: { rg: '중국', age: '근대', set: ['무술', '영화'] },
    look: { hat: 'bowl', hair: '#141216', front: 'stripe', pal: { a: '#f0c830', A: '#b8961e', b: '#141216', l: '#f0c830', p: '#f0c830' }, prop: 'nunchaku', px: '#f0c830' },
    sk: { name: '물이 되어라', tg: 'enemy', rng: [1, 2], fx: 'fist', fist: true, ic: 'brace', vfx: 'brucelee', beats: [0.1, 0.2, 0.3, 0.4, 0.75],
      eff: [{ t: 'wDodge', n: 2, ctr: 0.6, dur: 8, to: 'self' }, { t: 'dmg', m: 0.5 }, { t: 'dmg', m: 0.5, b: 1 }, { t: 'dmg', m: 0.5, b: 2 }, { t: 'dmg', m: 0.5, b: 3 }, { t: 'dmg', m: 1.4, b: 4 }, { t: 'knock', n: 2, b: 4 }],
      desc: '번개 같은 발차기 넷으로 모두 200%, 마지막에 1인치 주먹으로 140%, 2칸 날려 보낸다. 8초 동안 공격 둘을 물처럼 흘려 60%로 되친다.', fl: '물이 되어라, 친구여.',
      aw: { name: '용쟁호투', eff: [{ t: 'wDodge', n: 3, ctr: 0.8, dur: 10, to: 'self' }, { t: 'dmg', m: 0.6 }, { t: 'dmg', m: 0.6, b: 1 }, { t: 'dmg', m: 0.6, b: 2 }, { t: 'dmg', m: 0.6, b: 3 }, { t: 'dmg', m: 1.8, b: 4 }, { t: 'knock', n: 3, b: 4 }], desc: '발차기 넷으로 모두 240%, 1인치 주먹으로 180%, 3칸 날려 보낸다. 10초 동안 공격 셋을 흘려 80%로 되친다.' } },
    con: { k: 'duel', d: '한 사람과 맞설 때 가장 세고, 적이 몰리면 약하다' },
    q: '물이 되어라, 친구여.', lw: '물은 흘러갈 뿐이다.', ep: '물처럼 흘러 왔다가 물처럼 흘러갔다',
    an: ['이소룡이 마을 앞마당에서 쌍절곤을 돌렸다. 따라 하던 아이가 이마를 찧었다.', '이소룡은 팔굽혀펴기를 손가락 두 개로 했다. 다른 손가락은 쉬었다.', '이소룡이 {맹주}에게 생각하지 말고 느끼라고 했다. {맹주}는 한참 생각했다.'] },
  { id: 'choibaedal', n: '미도리야 이즈쿠', t: '힘을 물려받은 소년', at: '가장 훌륭한 영웅', cls: 'cle', era: { rg: '만화', age: '히어로 아카데미아', set: ['만화', '히어로 아카데미아'] },
    look: { head: 'bald', hat: 'rfchoibaedal', back: 'rfchoibaedal', front: 'rfchoibaedal', face: 'rfchoibaedal', prop: 'rfchoibaedal', hair: '#2e5a3a', pal: { eye: '#2e7a4a', a: '#3a9a7a', A: '#246a52', b: '#c8302e', l: '#3a9a7a', p: '#3a9a7a' }, px: '#3a9a7a' },
    sk: { name: '디트로이트 스매시', tg: 'enemy', rng: [1, 1], fx: 'fist', fist: true, ic: 'brace', vfx: 'choibaedal', wx: [{ k: 'self', hp: 0.1 }],
      eff: [{ t: 'dmg', m: 3.0 }, { t: 'buff', s: 'def', p: -30, dur: 10 }, { t: 'knock', n: 1 }],
      desc: '한 주먹에 모든 힘을 실어 붙은 적을 친다. 300%, 방어를 깨뜨려 −30% (10초), 밀어낸다.', fl: '몸이 먼저 움직였다.',
      aw: { name: '원 포 올 100%', wx: [{ k: 'self', hp: 0.1 }], eff: [{ t: 'dmg', m: 3.8 }, { t: 'buff', s: 'def', p: -40, dur: 12 }, { t: 'knock', n: 2 }], desc: '붙은 적을 한 주먹에 380%, 방어 −40% (12초), 2칸 밀어낸다.' } },
    con: { k: 'none', d: '몸이 못 버티는 힘이라 쓸 때마다 내 체력이 최대 체력의 10% 준다' },
    q: '웃는 얼굴로 사람을 구하는 영웅이 될 거야.', lw: '나도 영웅이 될 수 있었어.', ep: '몸이 먼저 움직이던 소년',
    an: ['미도리야가 공책에 마을 사람들의 장기를 다 적었다. 공책이 열세 권이 되었다.', '미도리야는 혼잣말이 길었다. 중얼거리는 동안 밥이 식었다.', '미도리야가 {맹주}를 보고 울었다. 기뻐도 울고 고마워도 울었다.'] },
  { id: 'ali', n: '네테로', t: '헌터 협회 회장', at: '백식관음', cls: 'cle', era: { rg: '만화', age: '헌터헌터', set: ['만화', '헌터헌터'] },
    look: { head: 'bald', hat: 'rfali', back: 'rfali', front: 'rfali', face: 'rfali', prop: 'rfali', hair: '#e8e4dc', beard: 'white', pal: { a: '#f0ece2', A: '#c0bcb0', b: '#2a2a32', s: '#e8c8a0', S: '#c0a078', l: '#f0ece2', p: '#f0ece2' }, px: '#f0ece2' },
    sk: { name: '감사의 주먹', tg: 'enemy', rng: [1, 2], fx: 'fist', fist: true, ic: 'brace', vfx: 'ali', beats: [0.05, 0.6, 0.75, 0.95],
      eff: [{ t: 'buff', s: 'def', p: 45, dur: 8, to: 'self' }, { t: 'buff', s: 'ctr', p: 60, dur: 8, to: 'self' }, { t: 'dmg', m: 0.8, b: 1 }, { t: 'dmg', m: 0.8, b: 2 }, { t: 'dmg', m: 1.4, b: 3 }, { t: 'gauge', v: -40, b: 3 }],
      desc: '두 손을 모아 방어 +45%, 붙어 때린 적을 60%로 되친다 (8초). 이어 손바닥 둘과 큰 주먹으로 모두 300%, 게이지를 깎는다.', fl: '하루 만 번, 감사의 주먹.',
      aw: { name: '백식관음', eff: [{ t: 'buff', s: 'def', p: 60, dur: 10, to: 'self' }, { t: 'buff', s: 'ctr', p: 80, dur: 10, to: 'self' }, { t: 'dmg', m: 1.0, b: 1 }, { t: 'dmg', m: 1.0, b: 2 }, { t: 'dmg', m: 1.8, b: 3 }, { t: 'gauge', v: -50, b: 3 }], desc: '방어 +60%, 붙어 때린 적을 80%로 되친다 (10초). 이어 손바닥 둘과 큰 주먹으로 모두 380%, 게이지를 크게 깎는다.' } },
    con: { k: 'alone', d: '홀로 설 때 세고, 곁에 아군이 붐비면 약하다' },
    q: '하루 만 번, 감사의 주먹을 지른다.', lw: '고맙구나, 참 즐거웠다.', ep: '기도보다 빠른 주먹은 없었다',
    an: ['네테로가 산에서 하루에 주먹을 만 번 질렀다. 다 하고도 해가 남았다.', '네테로가 아이들과 공 뺏기를 했다. 한 손과 한 발만 썼다. 아무도 못 뺏었다.', '네테로가 {맹주}에게 두 손을 모아 인사했다. 눈 한 번 깜빡이는 사이였다.'] },
  { id: 'kenshiro', n: '이타도리 유지', t: '스쿠나의 그릇', at: '흑섬의 주먹', cls: 'cle', era: { rg: '만화', age: '주술회전', set: ['만화', '주술회전'] },
    look: { head: 'bald', hat: 'rfkenshiro', back: 'rfkenshiro', front: 'rfkenshiro', face: 'rfkenshiro', prop: 'rfkenshiro', hair: '#f0a0a8', pal: { eye: '#7a4a2c', a: '#22263a', A: '#141726', b: '#c8302e', l: '#22263a', p: '#22263a' }, px: '#c8302e' },
    sk: { name: '경정권', tg: 'enemy', rng: [1, 2], fx: 'fist', fist: true, ic: 'brace', vfx: 'kenshiro', beats: [0.1, 0.22, 0.34, 0.5],
      eff: [{ t: 'dmg', m: 0.4 }, { t: 'dmg', m: 0.4, b: 1 }, { t: 'dmg', m: 0.4, b: 2 }, { t: 'dmg', m: 0.4, b: 3 }, { t: 'wDoom', dur: 3, m: 1.8, b: 3 }],
      desc: '주먹을 퍼부어 네 번 모두 160%. 3초 뒤 늦게 닿은 주력이 맞은 적의 몸 안에서 터져 180% 더.', fl: '사람을 도와라. 할아버지의 말이다.',
      aw: { name: '흑섬', eff: [{ t: 'dmg', m: 0.5 }, { t: 'dmg', m: 0.5, b: 1 }, { t: 'dmg', m: 0.5, b: 2 }, { t: 'dmg', m: 0.5, b: 3 }, { t: 'wDoom', dur: 2.5, m: 2.4, b: 3 }], desc: '주먹을 퍼부어 네 번 모두 200%. 2.5초 뒤 몸 안에서 검게 터져 240% 더.' } },
    con: { k: 'hurtAllies', d: '다친 동료를 보면 세지고, 모두 멀쩡하면 약하다' },
    q: '나는 센 편이니까, 사람을 돕는다.', lw: '사람들 곁에서 가서 다행이다.', ep: '사람들 곁에서 바르게 살다 갔다',
    an: ['이타도리가 쇠공을 던졌다. 운동장 끝 골대가 휘었다.', '이타도리는 처음 본 사람과도 금세 밥을 같이 먹었다.', '이타도리가 {맹주}의 짐을 다 들어 주었다. 수레도 같이 들었다.'] },

  { id: 'leejema', n: '이제마', t: '사상의학의 의원', at: '동무 선생', cls: 'mon', era: { rg: '한국', age: '조선', set: ['조선', '의원'] },
    look: { hat: 'gat', beard: 'long', hair: '#1e1a22', pal: { a: '#ece6d6', A: '#bcb6a6', b: '#2a3a6a', q: '#2a3a6a', Q: '#1a2448' }, prop: 'needle', px: '#ece6d6' },
    sk: { name: '사상체질', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', vfx: 'leejema',
      eff: [{ t: 'heal', m: 1.1 }, { t: 'wFour', p: 20, dur: 12 }],
      desc: '체질을 보고 약을 달리 쓴다. 모든 아군을 채우고, 사람마다 체질(병과)에 맞춰 공격 · 방어 · 빠르기 · 회복 가운데 하나를 더한다 (20%, 12초).', fl: '사람마다 몸이 다르니 약도 달라야 한다.',
      aw: { name: '동의수세보원', eff: [{ t: 'heal', m: 1.5 }, { t: 'cleanse' }, { t: 'wFour', p: 30, dur: 14 }], desc: '모든 아군을 크게 채우고 상태 이상을 푼다. 사람마다 체질에 맞춰 하나를 더한다 (30%, 14초).' } },
    con: { k: 'classes', d: '여러 체질(병과)이 고루 있어야 세고, 한두 병과뿐이면 약하다' },
    q: '사람마다 몸이 다르니 약도 달라야 한다.', lw: '네 체질을 잊지 마라.', ep: '사람을 넷으로 보고 하나하나 살렸다',
    an: ['이제마가 마을 사람들을 보더니 넷으로 나누었다. 밥상도 넷으로 차리게 했다.', '이제마는 무예를 먼저 익히고 나중에 의술을 익혔다. 침을 놓는 손이 아주 빨랐다.', '이제마가 {맹주}에게 무를 먹지 말라고 했다. 까닭은 말해 주지 않았다.'] },
  { id: 'simcheong', n: '심청', t: '효녀 심청', at: '연꽃에서 온 왕비', cls: 'mon', era: { rg: '한국', age: '옛이야기', set: ['한국', '옛이야기'] },
    look: { hat: 'daenggi', hair: '#141216', pal: { a: '#f4f0e6', A: '#c4c0b6', b: '#c8302e', q: '#c8302e', Q: '#8a1e1e', h: '#141216' }, prop: 'lotus', px: '#f4f0e6', sx: 'f' },
    sk: { name: '공양미 삼백 석', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', vfx: 'simcheong', wx: [{ k: 'self', hp: 0.2 }],
      eff: [{ t: 'heal', m: 1.7 }, { t: 'cleanse' }, { t: 'buff', s: 'quick', p: 15, dur: 10 }],
      desc: '인당수에 몸을 던지듯 모든 아군을 크게 채우고 상태 이상을 풀며, 행동 소모 −15% (10초).', fl: '아버지 눈만 뜨신다면 무엇이든 하겠어요.',
      aw: { name: '연꽃으로 돌아오다', wx: [{ k: 'self', hp: 0.12 }], eff: [{ t: 'heal', m: 2.2 }, { t: 'cleanse' }, { t: 'buff', s: 'quick', p: 25, dur: 12 }], desc: '모든 아군을 더 크게 채우고 상태 이상을 풀며, 행동 소모 −25% (12초).' } },
    con: { k: 'none', d: '제 몸을 바쳐 아군을 살린다. 쓸 때마다 내 체력이 최대 체력의 20% 준다 (각성하면 12%)' },
    q: '아버지 눈만 뜨신다면 무엇이든 하겠어요.', lw: '아버지, 눈을 뜨세요.', ep: '인당수에 몸을 던지고 연꽃으로 돌아왔다',
    an: ['심청이 동냥젖을 얻어 먹던 이야기를 하면 마을 아주머니들이 울었다.', '심청은 뱃사람들을 보면 꼭 고개를 숙였다. 해병들도 따라 숙였다.', '심청이 {맹주}의 눈이 피곤해 보인다며 연꽃잎 차를 끓여 주었다.'] },
  { id: 'schweitzer', n: '윈리 록벨', t: '기계 팔다리 정비사', at: '리젠풀의 고치는 손', cls: 'mon', era: { rg: '만화', age: '강철의 연금술사', set: ['만화', '강철의 연금술사', '의원'] },
    look: { head: 'bald', hat: 'rfschweitzer', back: 'rfschweitzer', front: 'rfschweitzer', face: 'rfschweitzer', prop: 'rfschweitzer', hair: '#f0d060', sx: 'f', pal: { eye: '#3a7ad0', a: '#f0ece2', A: '#c0bcb0', b: '#8a6a44', q: '#8a7a9a', Q: '#5e5270' }, px: '#f0d060' },
    sk: { name: '기계 팔다리 정비', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', vfx: 'schweitzer',
      eff: [{ t: 'heal', m: 1.4 }, { t: 'wMhp', p: 6 }, { t: 'heal', m: 0.3, to: 'foe' }],
      desc: '모든 아군의 상처를 크게 돌보고 몸을 손봐, 그 싸움 동안 최대 체력 +6%.', fl: '내 손은 사람을 살리는 손이다.',
      aw: { name: '록벨 집안의 손', eff: [{ t: 'heal', m: 1.9 }, { t: 'wMhp', p: 10 }, { t: 'cleanse' }, { t: 'heal', m: 0.3, to: 'foe' }], desc: '모든 아군을 더 크게 돌보고 상태 이상을 푼다. 그 싸움 동안 최대 체력 +10%.' } },
    con: { k: 'none', d: '의사 집안에서 자라 적의 상처도 조금 고쳐 준다' },
    q: '내 손은 사람을 살리는 손이야.', lw: '다음에는 기뻐서 울게 해 줘.', ep: '고치는 손으로 끝까지 고쳤다',
    an: ['윈리가 고장 난 물레방아를 보고 눈을 반짝였다. 다음 날 물레방아가 두 배로 빨리 돌았다.', '윈리는 화가 나면 스패너를 던졌다. 한 번도 빗나가지 않았다.', '윈리가 {맹주}의 삐걱대는 문을 고쳤다. 고친 값으로 사과 파이를 받았다.'] },
  { id: 'chopper', n: '토니토니 쵸파', t: '파란 코의 순록 의사', at: '해적단의 의사', cls: 'mon', era: { rg: '이야기', age: '만화', set: ['이야기', '만화'] },
    look: { hat: 'chopper', hair: '#7a4a2a', face: 'bluenose', pal: { a: '#c8302e', A: '#8a1e1e', b: '#e8c050', q: '#3a5a8a', Q: '#243c5e', s: '#c8925a', S: '#a0703e' }, px: '#c8302e' },
    sk: { name: '럼블볼', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', vfx: 'chopper',
      eff: [{ t: 'heal', m: 0.7 }, { t: 'mend', r: 6, m: 1.8 }, { t: 'buff', s: 'atk', p: 30, dur: 10, to: 'self' }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self' }],
      desc: '럼블볼을 먹고 모든 아군을 채운 뒤, 가장 다친 아군 하나를 크게 고친다. 10초 동안 몸이 커져 내 공격 · 방어 +30%.', fl: '의사는 포기하지 않아.',
      aw: { name: '몬스터 포인트', eff: [{ t: 'heal', m: 0.9 }, { t: 'mend', r: 6, m: 2.4 }, { t: 'buff', s: 'atk', p: 50, dur: 12, to: 'self' }, { t: 'buff', s: 'def', p: 40, dur: 12, to: 'self' }], desc: '모든 아군을 채우고 가장 다친 아군을 더 크게 고친다. 12초 동안 몸이 아주 커져 내 공격 +50%, 방어 +40%.' } },
    con: { k: 'none', d: '악마의 열매를 먹어 물 위에서는 필살기를 쓰지 못한다', u: { dryCast: 1 } },
    q: '칭찬해도 하나도 안 기쁘거든!', lw: '의사는 포기하지 않아.', ep: '파란 코의 의사가 여기 쉰다',
    an: ['쵸파가 칭찬을 받고 하나도 안 기쁘다며 춤을 추었다.', '쵸파는 숨을 때 늘 몸을 반만 숨겼다. 모두 못 본 척했다.', '쵸파가 {맹주}에게 솜사탕을 사 달라고 졸랐다. {맹주}는 두 개 사 주었다.'] },

  { id: 'jeonwoochi', n: '전우치', t: '도술을 부린 선비', at: '구름 타는 도사', cls: 'mag', era: { rg: '한국', age: '조선', set: ['조선', '옛이야기'] },
    look: { hat: 'dogwan', beard: 'goatee', hair: '#1e1a22', pal: { a: '#3a6a9a', A: '#244a6e', b: '#e2c058', q: '#3a6a9a', Q: '#244a6e', c: '#e2c058' }, prop: 'talisman', px: '#3a6a9a' },
    sk: { name: '부적 비', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'holy', ic: 'gust', vfx: 'jeonwoochi', beats: [0, 0.8], wx: [{ k: 'sour', v: 15 }],
      eff: [{ t: 'status', s: 'slow', dur: 8 }, { t: 'dmg', m: 1.0, type: 'magic' }, { t: 'dmg', m: 1.4, type: 'magic', b: 1 }, { t: 'blink', b: 1 }],
      desc: '부적 비를 2칸 반경에 뿌려 둔화시키고 100%, 이어 부적이 터져 140%. 다 쓰면 구름을 타고 가까운 곳으로 옮겨 간다.', fl: '하늘 아래 못 할 일은 없다.',
      aw: { name: '전우치전', eff: [{ t: 'status', s: 'slow', dur: 10 }, { t: 'dmg', m: 1.3, type: 'magic' }, { t: 'dmg', m: 1.8, type: 'magic', b: 1 }, { t: 'buff', s: 'atk', p: -20, dur: 8, b: 1 }, { t: 'blink', b: 1 }], desc: '부적 비로 둔화시키고 130%, 이어 부적이 터져 180%, 공격 −20% (8초). 다 쓰면 구름을 타고 옮겨 간다.' } },
    con: { k: 'none', d: '장난이 심해 쓸 때마다 가장 가까운 아군의 게이지를 15 깎는다' },
    q: '하늘 아래 못 할 일은 없다.', lw: '그림 속으로 들어간다.', ep: '그림 속 당나귀를 타고 사라졌다',
    an: ['전우치가 그림 속 당나귀를 불러내 탔다. 그림에는 빈 마구간만 남았다.', '전우치가 욕심 많은 벼슬아치의 곳간 쌀을 마을에 나눠 주었다. 곳간 문은 잠겨 있었다.', '전우치가 {맹주}에게 부적 한 장을 주었다. 붙였더니 방이 조금 넓어 보였다.'] },
  { id: 'curie', n: '마리 퀴리', t: '빛나는 돌을 찾은 학자', at: '라듐의 어머니', cls: 'mag', era: { rg: '서양', age: '근대', set: ['유럽', '학자'] },
    look: { hat: 'bun', hair: '#3a2a22', pal: { a: '#26242c', A: '#16141a', b: '#ece6d6', q: '#2a2a3a', Q: '#18181e' }, prop: 'vial', px: '#26242c', sx: 'f' },
    sk: { name: '라듐', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'poison', ic: 'plague', vfx: 'curie', wx: [{ k: 'self', hp: 0.08 }],
      eff: [{ t: 'dmg', m: 1.8, type: 'magic' }, { t: 'status', s: 'poison', dur: 8, p: 3 }, { t: 'hazard', k: 'poison', dur: 5, p: 3 }],
      desc: '빛나는 돌의 힘을 2칸 반경에 터뜨려 180%, 중독시킨다. 빛이 5초 동안 땅에 남아 적을 다치게 한다.', fl: '두려워할 것은 없다. 알아야 할 것만 있다.',
      aw: { name: '폴로늄', wx: [{ k: 'self', hp: 0.08 }], eff: [{ t: 'dmg', m: 2.3, type: 'magic' }, { t: 'status', s: 'poison', dur: 10, p: 4 }, { t: 'hazard', k: 'poison', dur: 6, p: 3 }, { t: 'gauge', v: -30 }], desc: '2칸 반경에 230%, 크게 중독시키고 게이지를 깎는다. 빛이 6초 동안 땅에 남는다.' } },
    con: { k: 'none', d: '빛나는 돌을 맨손으로 다뤄 쓸 때마다 내 체력이 최대 체력의 8% 준다' },
    q: '두려워할 것은 없다. 알아야 할 것만 있다.', lw: '빛이 참 곱구나.', ep: '빛나는 돌과 함께 일하다가 빛 속에 잠들었다',
    an: ['퀴리가 밤에 실험실에 들르면 병들이 은은하게 빛났다. 등잔이 필요 없었다.', '퀴리는 상금으로 실험 기구를 샀다. 옷은 한 벌을 오래 입었다.', '퀴리가 {맹주}에게 궁금한 것을 무서워하지 말라고 했다.'] },
  { id: 'gandalf', n: '간달프', t: '회색의 마법사', at: '백색의 마법사', cls: 'mag', era: { rg: '이야기', age: '소설', set: ['이야기', '소설'] },
    look: { hat: 'wizhat', beard: 'white', hair: '#d8d4cc', pal: { a: '#8a8a90', A: '#5e5e66', b: '#c8c0b0', q: '#7a7a80', Q: '#525258' }, prop: 'wstaff', px: '#8a8a90' },
    sk: { name: '너는 지나갈 수 없다', tg: 'self', area: 'r2', side: 'enemy', fx: 'holy', ic: 'gust', vfx: 'gandalf',
      eff: [{ t: 'dmg', m: 1.8, type: 'magic' }, { t: 'knock', n: 2 }, { t: 'wHold', dur: 2 }, { t: 'buff', s: 'shd', m: 1.0, dur: 12, to: 'ally', r: 2 }],
      desc: '지팡이로 땅을 내리쳐 둘레 2칸 적에게 180%, 2칸 밀어내고 2초 동안 묶는다. 둘레 2칸 아군에게 보호막(마공의 100%).', fl: '마법사는 늦지 않는다.',
      aw: { name: '백색의 마법사', eff: [{ t: 'dmg', m: 2.3, type: 'magic' }, { t: 'knock', n: 3 }, { t: 'wHold', dur: 2.5 }, { t: 'buff', s: 'shd', m: 1.4, dur: 14, to: 'ally', r: 2 }, { t: 'cleanse', to: 'ally', r: 2 }], desc: '둘레 2칸 적에게 230%, 3칸 밀어내고 2.5초 동안 묶는다. 둘레 2칸 아군에게 보호막(마공의 140%), 상태 이상을 푼다.' } },
    con: { k: 'late', d: '싸움 초반에는 아직 오는 중이라 약하고, 싸움이 길어지면 세진다' },
    q: '마법사는 늦지 않는다. 오려던 때에 온다.', lw: '달아나라, 이 바보들아!', ep: '회색으로 떨어져 흰색으로 돌아왔다',
    an: ['간달프가 마을 잔치에서 불꽃놀이를 했다. 용 모양 불꽃에 아이들이 숨었다.', '간달프는 약속에 늘 늦게 왔다. 그래도 꼭 필요한 때에 왔다.', '간달프가 {맹주}에게 작은 사람도 큰일을 한다고 했다.'] },

  { id: 'gumiho', n: '구미호', t: '꼬리 아홉 여우', at: '천 년 여우', cls: 'sha', era: { rg: '한국', age: '옛이야기', set: ['한국', '옛이야기'] },
    look: { hat: 'foxears', hair: '#141216', pal: { a: '#f4f0e6', A: '#c4c0b6', b: '#c8302e', q: '#c8302e', Q: '#8a1e1e' }, back: 'tails9', px: '#f4f0e6', sx: 'f' },
    sk: { name: '여우 구슬', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'drain', vfx: 'gumiho',
      eff: [{ t: 'dmg', m: 1.7, type: 'magic', drain: 0.35 }, { t: 'buff', s: 'atk', p: -25, dur: 10 }, { t: 'status', s: 'slow', dur: 10 }],
      desc: '여우 구슬로 둘레 2칸 적의 기운을 빨아 170%, 준 피해의 35%만큼 내 체력을 채운다. 홀린 적은 공격 −25%, 둔화 (10초).', fl: '사람이 되고 싶었을 뿐이야.',
      aw: { name: '천 년의 여우 구슬', eff: [{ t: 'dmg', m: 2.2, type: 'magic', drain: 0.45 }, { t: 'buff', s: 'atk', p: -35, dur: 12 }, { t: 'status', s: 'slow', dur: 12 }, { t: 'gauge', v: -30 }], desc: '둘레 2칸 적의 기운을 빨아 220%, 준 피해의 45%만큼 채운다. 공격 −35%, 둔화 (12초), 게이지를 깎는다.' } },
    con: { k: 'none', d: '사람의 약이 잘 듣지 않아 받는 회복이 40% 적다', u: { healK: 0.6 } },
    q: '사람이 되고 싶었을 뿐이야.', lw: '백 일만 더 참았으면.', ep: '사람이 되기 하루 전에 여우로 돌아갔다',
    an: ['구미호가 마을 잔치에서 꼬리를 숨기느라 한 번도 앉지 않았다.', '구미호는 닭고기를 먹지 않았다. 먹고 싶은 것을 참는다고 했다.', '구미호가 {맹주}에게 백 일 동안 자기 얼굴을 보지 말라고 했다. {맹주}는 사흘 만에 보았다.'] },
  { id: 'medusa', n: '보아 핸콕', t: '뱀 공주', at: '해적 여제', cls: 'sha', era: { rg: '만화', age: '원피스', set: ['만화', '원피스'] },
    look: { head: 'bald', hat: 'rfmedusa', back: 'rfmedusa', front: 'rfmedusa', face: 'rfmedusa', prop: 'rfmedusa', hair: '#1a1a24', sx: 'f', pal: { eye: '#3a5a9a', a: '#a8284a', A: '#701a30', b: '#e8c050', q: '#f0ece4', Q: '#c0bcb0', s: '#f2d6b0', S: '#c8a888' }, px: '#a8284a' },
    sk: { name: '메로메로 감로', tg: 'dir', len: 6, fx: 'dark', ic: 'mark', vfx: 'medusa', wx: [{ k: 'busy', v: 1.5 }],
      eff: [{ t: 'dmg', m: 1.2, type: 'magic' }, { t: 'wHold', dur: 3 }, { t: 'status', s: 'mark', dur: 10, p: 30 }],
      desc: '사랑의 빛을 쏘아 직선 6칸의 적을 3초 동안 돌로 만들어 120%. 돌이 된 적은 금이 가서 받는 피해 +30% (10초).', fl: '나는 예쁘니까 용서받는다.',
      aw: { name: '포로의 화살', len: 7, eff: [{ t: 'dmg', m: 1.6, type: 'magic' }, { t: 'wHold', dur: 4 }, { t: 'status', s: 'mark', dur: 12, p: 40 }], desc: '직선 7칸의 적을 4초 동안 돌로 만들어 160%. 받는 피해 +40% (12초).' } },
    con: { k: 'none', d: '힘을 쓰고 나면 1.5초 동안 턱을 들고 내려다보며 서 있다' },
    q: '무슨 짓을 해도 용서받는다. 나는 예쁘니까.', lw: '루피, 밥은 먹었느냐.', ep: '온 세상이 반했고 한 사람에게 반했다',
    an: ['핸콕이 남을 내려다보려고 고개를 젖혔다. 너무 젖혀서 하늘을 보았다.', '핸콕이 지나가자 마을 사람들이 돌처럼 굳었다. 그냥 넋이 나간 것이었다.', '핸콕이 {맹주}에게 도시락을 싸 주었다. 루피에게 줄 것을 연습한 것이라 했다.'] },
  { id: 'jekyll', n: '료멘스쿠나', t: '저주의 왕', at: '네 팔의 왕', cls: 'sha', era: { rg: '만화', age: '주술회전', set: ['만화', '주술회전'] },
    look: { head: 'bald', hat: 'rfjekyll', back: 'rfjekyll', front: 'rfjekyll', face: 'rfjekyll', prop: 'rfjekyll', hair: '#f0a0a8', pal: { eye: '#c8202a', a: '#f0ece4', A: '#c0bcb0', b: '#1e1e26', q: '#1e1e26', Q: '#101016' }, px: '#f0ece4' },
    sk: { name: '손가락을 삼킨다', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'drain', vfx: 'jekyll', beats: [0.1, 0.7], wx: [{ k: 'healcut', k2: 0.5, dur: 12 }],
      eff: [{ t: 'buff', s: 'atk', p: 60, dur: 12, to: 'self' }, { t: 'buff', s: 'def', p: -30, dur: 12, to: 'self' }, { t: 'dmg', m: 2.2, b: 1 }, { t: 'knock', n: 1, b: 1 }],
      desc: '손가락을 삼켜 힘이 돌아온다. 12초 동안 내 공격 +60%, 방어 −30%. 이어 둘레 적을 거칠게 베어 220%, 밀어낸다.', fl: '분수를 알아라, 못난 것.',
      aw: { name: '복마어주자', wx: [{ k: 'healcut', k2: 0.5, dur: 14 }], eff: [{ t: 'buff', s: 'atk', p: 80, dur: 14, to: 'self' }, { t: 'buff', s: 'def', p: -30, dur: 14, to: 'self' }, { t: 'dmg', m: 2.8, b: 1 }, { t: 'knock', n: 2, b: 1 }], desc: '14초 동안 내 공격 +80%, 방어 −30%. 이어 둘레 적을 베어 280%, 2칸 밀어낸다.' } },
    con: { k: 'none', d: '힘이 돌아온 동안 방어가 30% 낮고 받는 회복이 절반이다' },
    q: '분수를 알아라, 못난 것.', lw: '다음에는 다르게 살아 볼까.', ep: '천 년을 무섭게 산 저주의 왕',
    an: ['스쿠나가 마을 밥상을 보고 맛을 하나하나 따졌다. 밥 짓는 사람이 진땀을 뺐다.', '스쿠나는 누가 올려다보는 것을 좋아했다. 그래서 늘 높은 데 앉았다.', '스쿠나가 {맹주}에게 말했다. 「재미있구나. 조금 더 보여 봐라.」'] },
  { id: 'phantom', n: '키부츠지 무잔', t: '첫 번째 도깨비', at: '도깨비의 왕', cls: 'sha', era: { rg: '만화', age: '귀멸의 칼날', set: ['만화', '귀멸의 칼날'] },
    look: { head: 'bald', hat: 'rfphantom', back: 'rfphantom', front: 'rfphantom', face: 'rfphantom', prop: 'rfphantom', hair: '#141216', pal: { eye: '#c8204a', a: '#1a1820', A: '#0e0c12', b: '#ece6d6', q: '#121016', Q: '#08060a', m: '#3a3a44' }, px: '#1a1820' },
    sk: { name: '검은 피의 가시', tg: 'self', area: 'r3', side: 'enemy', fx: 'dark', ic: 'plague', vfx: 'phantom', beats: [0.1, 1.0],
      eff: [{ t: 'status', s: 'slow', dur: 10 }, { t: 'gauge', v: -30 }, { t: 'dmg', m: 0.8, type: 'magic' }, { t: 'dmg', m: 1.4, type: 'magic', b: 1 }, { t: 'buff', s: 'def', p: -20, dur: 8, b: 1 }],
      desc: '검은 채찍으로 둘레 3칸 적을 휘감아 둔화시키고 게이지를 깎으며 80%. 이어 천장이 떨어져 140%, 방어 −20% (8초).', fl: '나를 하늘의 재앙이라 여겨라.',
      aw: { name: '무한성', eff: [{ t: 'status', s: 'slow', dur: 12 }, { t: 'gauge', v: -40 }, { t: 'dmg', m: 1.0, type: 'magic' }, { t: 'dmg', m: 1.8, type: 'magic', b: 1 }, { t: 'buff', s: 'def', p: -25, dur: 10, b: 1 }], desc: '둘레 3칸 적을 휘감아 둔화시키고 게이지를 크게 깎으며 100%. 이어 천장이 떨어져 180%, 방어 −25% (10초).' } },
    con: { k: 'night', d: '어두운 곳에서 세고, 밝은 낮의 들판에서는 햇빛 때문에 약하다' },
    q: '나를 하늘의 재앙이라 여겨라.', lw: '내 뜻을 이어 다오.', ep: '천 년 동안 해를 보지 못했다',
    an: ['무잔은 낮에 절대 밖에 나오지 않았다. 마을 사람들은 늦잠꾸러기라 불렀다.', '무잔이 얼굴이 창백하다는 말을 들었다. 그 말을 한 사람은 그날 밤 이사를 갔다.', '무잔이 {맹주}에게 푸른 피안화를 본 적 있느냐고 물었다. 아주 여러 번 물었다.'] }
];
DS.WI_LIST = (DS.WI_LIST || []).concat(L3);
DS.WI3_IDS = L3.map(function (w) { return w.id; });
DS.WI = {}; DS.WI_LIST.forEach(function (w) { DS.WI[w.id] = w; });
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var list = [];
function hero(id, cls, n, t, at, sex, hair, a, A, b, sk, weakness, d, q, lw, ep, an) {
  var key = 'dawn' + id, group = { fly: '달그늘 문파', mon: '달그늘 문파', sha: '달그늘 문파', mar: '붉은돛 해적단', pike: '붉은돛 해적단', arc: '붉은돛 해적단' };
  sk.vfx = id; sk.fl = q;
  list.push({ id: id, cls: cls, n: n, t: t, at: at, era: { rg: '전민동', age: '첫 새벽', set: [group[cls] || '새벽 수호대'] },
    look: { hat: key, back: key, prop: key, front: key, sx: sex, hair: hair, px: a,
      pal: { a: a, A: A, b: b, q: a, Q: A, m: '#c7d4ef' } },
    sk: sk, con: { k: weakness, d: d }, q: q, lw: lw, ep: ep, an: an });
}
hero('seongdol','inf','성돌','전민동의 문지기','사람으로 세운 성','m','#553323','#cb9134','#754227','#42557b',
  { name:'돌문 닫기', tg:'self', area:'r2', side:'enemy', fx:'quake', ic:'brace',
    eff:[{t:'dmg',m:1.8},{t:'taunt',dur:5},{t:'buff',s:'shd',m:1,stat:'atk',dur:10,to:'ally',r:2}],
    desc:'둘레 2칸 적에게 180%. 5초 동안 나를 노리게 하고 둘레 2칸 아군에게 공격의 100%만큼 보호막을 준다.',
    aw:{name:'사람이 성이다',eff:[{t:'dmg',m:2.3},{t:'taunt',dur:6},{t:'buff',s:'shd',m:1.4,stat:'atk',dur:12,to:'ally',r:3}],
      desc:'둘레 2칸 적에게 230%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 140%만큼 보호막을 준다.'}},
  'narrow','길이 좁으면 든든하지만 사방이 트이면 약하다',
  '내 등 뒤로 와. 다 들어간다.','문은 열어 둬라.','마지막 한 사람이 들어올 때까지 버텼다',
  ['성돌이 새 문에 작은 문을 하나 더 냈다. 고양이도 성 안에 살아야 한단다.','성돌은 전민동 아이들 키를 문에 새긴다. 가장 높은 줄엔 자기 이름이 있다.','성돌의 방패에 빗물이 고였다. 참새들이 목욕을 했다.']);
hero('dalma','cav','달마루','달을 따르는 기수','달빛 길잡이','m','#a2cefb','#477cce','#253b88','#dedffd',
  {name:'반달 길',tg:'dir',len:6,dash:true,fx:'charge',ic:'hoof',
    eff:[{t:'dmg',m:2.5},{t:'status',s:'mark',dur:8,p:20},{t:'gauge',v:25,to:'ally',r:2}],
    desc:'직선 6칸을 달려 250%. 표식으로 적이 8초 동안 피해를 20% 더 받는다. 출발한 곳 둘레 2칸 아군의 게이지 +25.',
    aw:{name:'보름달 길',eff:[{t:'dmg',m:3.1},{t:'status',s:'mark',dur:10,p:25},{t:'gauge',v:40,to:'ally',r:3}],
      desc:'직선 6칸을 달려 310%. 표식으로 적이 10초 동안 피해를 25% 더 받는다. 출발한 곳 둘레 3칸 아군의 게이지 +40.'}},
  'open','탁 트인 들에서는 세고 숲이나 벽에 막히면 약하다',
  '내 말이 길을 기억해.','이번엔 걸어서 갈게.','말발굽이 닿은 곳마다 길이 되었다',
  ['달마루가 연못을 한 바퀴 돌았다. 물속의 달도 함께 달렸다.','달마루는 말과 나란히 걸어왔다. 말이 오늘 생일이라고 했다.','달마루가 길을 잃었다. 말을 앞세우자 집으로 돌아왔다.']);
hero('narae','fly','나래','그림자 심부름꾼','하늘을 잇는 날개','f','#ef9cbd','#da567e','#813866','#fff2d4',
  {name:'그림자 깃털',tg:'multi',n:4,area:'single',fx:'arrow',ic:'gust',
    eff:[{t:'dmg',m:1.8},{t:'buff',s:'atk',p:-20,dur:9},{t:'blink'}],
    desc:'적 넷에게 깃털을 날려 180%. 공격을 9초 동안 20% 낮추고 나는 다른 자리로 옮긴다.',
    aw:{name:'달그늘 편지',eff:[{t:'dmg',m:2.3},{t:'buff',s:'atk',p:-25,dur:10},{t:'gauge',v:-30},{t:'blink'}],
      desc:'적 넷에게 230%. 공격을 10초 동안 25% 낮추고 게이지도 30 깎는다. 나는 다른 자리로 옮긴다.'}},
  'alone','혼자 날 때 세고 둘레 2칸에 아군이 둘 이상이면 약하다',
  '답장은 바람에 띄워 줘.','마지막 편지는 네 거야.','주소가 지워진 편지도 주인을 찾았다',
  ['달그늘 문파의 나래는 비 오는 날 편지를 품에 넣고 난다. 등만 온통 젖는다.','나래가 자기 앞으로 편지를 보냈다. 다음 날 아침 열어 보니 휴가였다.','나래가 지붕 위에 앉아 편지를 읽어 주었다. 눈이 어두운 할머니가 활짝 웃었다.']);
hero('haesol','mar','해솔','바다의 등불','파도를 돌리는 손','m','#dca969','#13968e','#164562','#f1ac49',
  {name:'밀물 한 번',tg:'self',area:'r3',side:'enemy',fx:'water',ic:'wave',
    eff:[{t:'dmg',m:1.9,type:'magic',stat:'atk'},{t:'status',s:'wet',dur:10},{t:'knock',n:1}],
    desc:'둘레 3칸 적에게 공격의 190%만큼 마법 피해. 10초 동안 젖게 하고 한 칸 밀어낸다.',
    aw:{name:'바다를 돌려라',eff:[{t:'dmg',m:2.4,type:'magic',stat:'atk'},{t:'status',s:'wet',dur:14},{t:'gauge',v:-30},{t:'knock',n:2}],
      desc:'둘레 3칸 적에게 공격의 240%만큼 마법 피해. 14초 동안 젖게 하고 게이지를 30 깎고 두 칸 밀어낸다.'}},
  'water','물가에서 세고 모래 위에서 가장 약하다',
  '악! 파도도 줄을 서는 것이다!','악! 불을 꺼선 안 된다!','바다가 잠든 밤에도 불을 지켰다',
  ['붉은돛 해적단의 해솔이 등대 불을 켜자 길 잃은 배가 돌아왔다. 배에 탄 건 개 한 마리였다.','해솔이 포구에 줄을 그었다. 파도가 지울 때마다 다시 그었다.','해솔이 조개에 귀를 댔다. 악! 바다가 부르는 것이다!']);
hero('baram','pike','바람결','풀잎 창잡이','숲을 깨우는 창','f','#ced4ce','#8baa4a','#315345','#ffd590',
  {name:'풀잎 가르기',tg:'dir',len:5,fx:'slash',ic:'skewer',
    eff:[{t:'dmg',m:2.6},{t:'buff',s:'def',p:-25,dur:9},{t:'status',s:'slow',dur:6}],
    desc:'직선 5칸에 260%. 방어를 9초 동안 25% 낮추고 6초 동안 느리게 한다.',
    aw:{name:'돛을 가르는 창',eff:[{t:'dmg',m:3.2},{t:'buff',s:'def',p:-30,dur:12},{t:'status',s:'slow',dur:9},{t:'knock',n:1}],
      desc:'직선 5칸에 320%. 방어를 12초 동안 30% 낮추고 9초 동안 느리게 한다. 한 칸 밀어낸다.'}},
  'forest','둘레 2칸에 숲이 없으면 약하다',
  '풀잎이 먼저 알려 줘.','바람이 멎었네.','창을 꽂은 자리에 숲이 자랐다',
  ['붉은돛 해적단의 바람결이 풀잎 하나로 노래를 불었다. 다람쥐 셋이 모였다.','바람결은 창 끝에 잎을 달았다. 바람이 어디서 오는지 알기 위해서다.','바람결이 창을 나무에 기대 놓았다. 덩굴이 타고 올라 꽃을 피웠다.']);
hero('nol','arc','노을','붉은돛의 불씨','저녁 바다의 활','f','#ef7b3e','#dc5130','#6b2437','#edc460',
  {name:'불화살 신호',tg:'tile',rng:[2,6],area:'r2',fx:'fire',ic:'volley',fall:{delay:0.5},
    eff:[{t:'dmg',m:2.1},{t:'status',s:'burn',dur:6,p:2}],
    desc:'2~6칸 밖에 불화살을 쏜다. 떨어진 곳 둘레 2칸에 210%와 화상 6초.',
    aw:{name:'수평선에 불을',eff:[{t:'dmg',m:2.7},{t:'status',s:'burn',dur:8,p:3},{t:'status',s:'mark',dur:8,p:20}],
      desc:'2~6칸 밖, 둘레 2칸에 270%와 화상 8초. 표식으로 적이 8초 동안 피해를 20% 더 받는다.'}},
  'far','멀리서 쏘면 세고 적이 붙으면 약하다',
  '첫 화살은 길을 밝히는 거야.','돛을 내려 줘.','사람을 살리는 불을 쏘았다',
  ['노을은 붉은돛 해적단에서 제일 먼저 일어난다. 해가 뜨는 쪽으로 활을 당긴다.','노을이 불화살로 모닥불을 피웠다. 해솔이 물 한 통을 들고 달려왔다.','노을은 보물 지도를 보고 웃었다. 표시가 된 곳은 자기 배의 식당이었다.']);
hero('bitna','cle','빛나','새벽 종지기','아침을 여는 소리','f','#221c37','#d49b37','#9a432e','#fff1bb',
  {name:'첫 종소리',tg:'self',area:'r3',side:'enemy',fx:'chi',ic:'horn',
    eff:[{t:'dmg',m:1.8,type:'magic',stat:'mix'},{t:'gauge',v:-35},{t:'cleanse',to:'ally',r:3}],
    desc:'둘레 3칸 적에게 기공 180%, 게이지를 35 깎는다. 같은 범위 아군의 상태 이상을 푼다.',
    aw:{name:'온 마을이 깬다',eff:[{t:'dmg',m:2.3,type:'magic',stat:'mix'},{t:'gauge',v:-45},{t:'cleanse',to:'ally',r:3},{t:'gauge',v:25,to:'ally',r:3}],
      desc:'둘레 3칸 적에게 기공 230%, 게이지를 45 깎는다. 같은 범위 아군의 상태 이상을 풀고 게이지 +25.'}},
  'foes','둘레 3칸에 적이 많으면 세고 하나뿐이면 약하다',
  '우리 마을은 종이 두 개야. 다른 하나는 내 주먹이지.','다음 종은 네가 쳐 줘.','모두가 들을 수 있게 두 번씩 울렸다',
  ['빛나가 새벽 종을 쳤다. 성돌은 그 소리를 듣고 문을 열었다.','빛나가 빈 그릇을 두드렸다. 아침밥을 기다리던 아이들이 줄을 섰다.','빛나가 종 밑에서 낮잠을 잤다. 모두 발소리를 죽였다.']);
hero('onyu','mon','온유','그늘의 약손','밤에 피는 꽃','f','#93e0be','#3da991','#20354a','#fadba0',
  {name:'그늘 꽃비',tg:'self',area:'all',side:'ally',fx:'heal',ic:'lamp',
    eff:[{t:'heal',m:1.6},{t:'gauge',v:25},{t:'cleanse'}],
    desc:'꽃잎을 뿌려 모든 아군을 마공의 160%만큼 회복하고 상태 이상을 푼다. 게이지 +25.',
    aw:{name:'그림자 꽃밭',eff:[{t:'heal',m:2.1},{t:'gauge',v:40},{t:'cleanse'},{t:'buff',s:'shd',m:0.6,dur:10}],
      desc:'모든 아군을 마공의 210%만큼 회복하고 상태 이상을 푼다. 게이지 +40, 마공의 60%만큼 보호막.'}},
  'hurtAllies','체력이 60%보다 낮은 아군이 없으면 약하다',
  '발소리 없이 다가가야 덜 아프지.','씨앗은 네게 줄게.','어둠에서도 자라는 꽃을 남겼다',
  ['온유가 달그늘 문파의 비밀 길을 알려 줬다. 길 끝에는 작은 약초밭이 있었다.','온유는 무영의 빈자리에도 매일 약을 놓는다. 아침이면 사라진다.','온유가 나래의 그림자에 꽃 한 송이를 숨겼다. 나래는 향기를 따라 세 번 돌았다.']);
hero('byeol','mag','별하','별을 세는 아이','하늘을 수놓는 손','m','#203055','#3e5ed4','#282655','#83deff',
  {name:'쌍둥이 별',tg:'tile',rng:[1,6],area:'r2',fx:'meteor',ic:'meteor',beats:[0.1,0.7],
    eff:[{t:'dmg',m:1,type:'magic'},{t:'status',s:'slow',dur:7},{t:'dmg',m:1.4,type:'magic',b:1}],
    desc:'6칸 안에 별 두 개가 떨어진다. 둘레 2칸에 마법 100%, 7초 동안 둔화. 이어 140%.',
    aw:{name:'새벽 별자리',eff:[{t:'dmg',m:1.3,type:'magic'},{t:'status',s:'slow',dur:10},{t:'dmg',m:1.7,type:'magic',b:1},{t:'gauge',v:-30,b:1}],
      desc:'6칸 안, 둘레 2칸에 마법 130%, 10초 동안 둔화. 이어 170%, 게이지를 30 깎는다.'}},
  'hpHigh','체력이 90% 이상이면 세고 절반 아래면 약하다',
  '저기, 두 번째 별도 온다!','하나 더 세고 잘래.','새벽에도 보이는 별이 되었다',
  ['별하가 수호대의 별자리를 그렸다. 별 넷이 커다란 문을 만들었다.','별하가 연못에 별을 담았다. 물고기가 꼬리를 치자 별이 백 개가 됐다.','별하가 달마루에게 길을 알려 주었다. 낮에는 쓰기 어려운 지도였다.']);
hero('muyeong','sha','무영','새벽을 훔친 자','그림자의 주인','m','#55377d','#8039bd','#221534','#ee6aad',
  {name:'그림자 바늘',tg:'enemy',rng:[1,5],fx:'dark',ic:'drain',
    eff:[{t:'dmg',m:3.6,type:'magic',drain:0.4},{t:'gauge',v:-50},{t:'buff',s:'atk',p:-20,dur:8}],
    desc:'5칸 안의 적 하나에게 마법 360%. 준 피해의 40%를 회복한다. 적 게이지를 50 깎고 공격을 8초 동안 20% 낮춘다.',
    aw:{name:'해를 가린 손',eff:[{t:'dmg',m:4.4,type:'magic',drain:0.5},{t:'gauge',v:-70},{t:'buff',s:'atk',p:-30,dur:10}],
      desc:'5칸 안의 적 하나에게 마법 440%. 준 피해의 절반을 회복한다. 적 게이지를 70 깎고 공격을 10초 동안 30% 낮춘다.'}},
  'duel','둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다',
  '내가 해를 숨겼다. 이제 누가 너희를 찾지?','왜 아직도 밝지?','자기 그림자 하나만은 베지 못했다',
  ['무영이 달그늘 문파의 첫 가르침을 지웠다. 그림자로 사람을 지키라는 말이었다.','무영이 전민동의 등불을 모두 껐다. 창마다 촛불이 켜졌다.','무영이 새벽 종을 훔쳐 갔다. 빛나가 맨손으로 성문을 두드렸다.']);
DS.WI_DAWN_IDS = list.map(function (w) { return w.id; });
DS.WI_LIST = DS.WI_LIST.concat(list);
list.forEach(function (w) { DS.WI[w.id] = w; });
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var list = [], CON = DS.WI_PARODY_CON = {};      // 이 파일은 위인 규칙(wi.js)보다 먼저 읽힌다. 약점 규칙은 wi_parody_art.js 가 DS.WI_CON 에 얹는다

function mood(base, up, down, flip) {
  return function (sim, u, t) {
    var C = DS.WI_CON || {}, f = C[base] || C.none, r = (f ? f(sim, u, t) : null) || [1, ''], k = r[0];
    if (flip) k = k > 1 ? 0.75 : k < 1 ? 1.3 : 1;
    return [k, k > 1 ? up : k < 1 ? down : ''];
  };
}
CON.pSwim = mood('elder', '할아버지의 주먹', '아직 젊다');
CON.pLost = mood('time', '드디어 도착했다', '아직 길을 헤맨다');
CON.pCook = mood('allies', '먹일 입이 많다', '손님이 없다');
CON.pGrit = mood('duel', '눈이 마주쳤다', '눈이 너무 많다');
CON.pClean = mood('duel', '한 놈씩 깨끗하게', '먼지가 너무 많다');
CON.pRoad = mood('open', '탁 트인 고갯길', '길이 막혔다');
CON.pWave = mood('forest', '산이 가깝다', '산이 그립다');
CON.pWatch = mood('far', '멀리서 지켜본다', '술래가 잡혔다');
CON.pLonely = mood('hurtAllies', '지킬 사람이 많다', '쓸쓸하다');
CON.pCrowd = mood('foes', '조용한 법정', '사람이 너무 많다', true);
function hero(id, cls, n, t, at, set, sex, hair, a, A, b, sk, weakness, d, q, lw, ep, an) {
  var key = 'par' + id;
  sk.fl = q;
  list.push({ id: id, cls: cls, n: n, t: t, at: at, era: { rg: '어느 채널', age: '주말 저녁', set: [set] },
    look: { hat: key, back: key, prop: key, front: key, sx: sex, hair: hair, px: a,
      pal: { a: a, A: A, b: b, q: a, Q: A, m: '#d8d2c4' } },
    sk: sk, con: { k: weakness, d: d }, q: q, lw: lw, ep: ep, an: an });
}
hero('nupi', 'mar', '몽키 D. 가프', '해군의 영웅', '사랑의 주먹', '해군 본부', 'm', '#c8c8cc', '#f4f4ee', '#2f4fa8', '#d8342c',
  { name: '사랑의 주먹', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', ic: 'gust',
    eff: [{ t: 'dmg', m: 2.1 }, { t: 'knock', n: 2 }],
    desc: '손자를 키우던 주먹으로 둘레 2칸 적에게 210%. 두 칸 밀어낸다. 맞으면 정신이 번쩍 든다.',
    aw: { name: '갤럭시 임팩트', eff: [{ t: 'dmg', m: 2.7 }, { t: 'knock', n: 2 }, { t: 'status', s: 'slow', dur: 6 }],
      desc: '둘레 2칸 적에게 270%. 두 칸 밀어내고 6초 동안 느리게 한다. 땅이 한 번 접혔다 펴진다.' } },
  'pSwim', '쉰 살부터 세고 서른 살 아래면 약하다',
  '악! 손자 놈은 해군이 되었어야 하는 것이다!', '도넛... 남았나.', '싸우다 잠들고, 자다가 싸웠다',
  ['가프는 회의 중에 잔다. 코 고는 소리가 보고서보다 크다.', '가프는 대포알을 손으로 던진다. 대포보다 멀리 간다.', '가프가 손자 자랑을 시작했다. 손자가 해적이라는 건 끝에 가서야 말했다.']);
hero('soro', 'inf', '조로', '길치 검사', '세 자루의 귀신', '밀짚 해적단', 'm', '#5fae58', '#3b8f55', '#1f4a36', '#e8e0c8',
  { name: '삼도류 오니기리', tg: 'dir', len: 4, dash: true, fx: 'slash', ic: 'skewer',
    eff: [{ t: 'dmg', m: 2.7 }, { t: 'buff', s: 'def', p: -20, dur: 8 }],
    desc: '칼 세 자루로 직선 4칸을 달려 270%. 방어를 8초 동안 20% 낮춘다. 입에 문 칼이 제일 아프다.',
    aw: { name: '삼천세계', eff: [{ t: 'dmg', m: 3.4 }, { t: 'buff', s: 'def', p: -25, dur: 10 }, { t: 'knock', n: 1 }],
      desc: '직선 4칸을 달려 340%. 방어를 10초 동안 25% 낮추고 한 칸 밀어낸다. 이번에는 길을 맞게 들었다.' } },
  'pLost', '싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다',
  '적은 어느 쪽이지? 아니, 그쪽 말고.', '이쪽이... 북쪽인가.', '무덤도 제자리를 못 찾아 두 번 옮겼다',
  ['조로가 화장실에 다녀오겠다고 했다. 이틀 뒤 옆 나라에서 편지가 왔다.', '조로는 낮잠을 자다가도 칼 세 자루의 자리는 안다. 자기 자리는 모른다.', '조로가 길을 안내했다. 부대는 출발한 마을에 다시 도착했다.']);
hero('sanji', 'cle', '상디', '발차기 요리사', '불꽃 다리', '밀짚 해적단', 'm', '#f2d25c', '#2b2b3a', '#14141f', '#f2d25c',
  { name: '디아블 잠브', tg: 'self', area: 'r2', side: 'enemy', fx: 'fire', ic: 'brace',
    eff: [{ t: 'dmg', m: 1.9, type: 'magic', stat: 'mix' }, { t: 'status', s: 'burn', dur: 6, p: 2 }, { t: 'gauge', v: 25, to: 'ally', r: 3 }],
    desc: '둘레 2칸 적에게 기공 190%와 화상 6초. 둘레 3칸 아군은 든든히 먹고 게이지 +25. 손은 요리에만 쓴다.',
    aw: { name: '해적 정식 풀코스', eff: [{ t: 'dmg', m: 2.4, type: 'magic', stat: 'mix' }, { t: 'status', s: 'burn', dur: 8, p: 3 }, { t: 'gauge', v: 40, to: 'ally', r: 3 }],
      desc: '둘레 2칸 적에게 기공 240%와 화상 8초. 둘레 3칸 아군의 게이지 +40. 후식까지 나온다.' } },
  'pCook', '둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '배고픈 놈은 적이라도 먹인다. 먹고 나서 찬다.', '불 조절... 잊지 마.', '마지막 접시는 설거지까지 해 놓고 떠났다',
  ['상디가 밤참을 차렸다. 보초까지 다 내려와서 성문이 비었다.', '상디는 눈썹이 한쪽만 말려 있다. 물어본 사람은 저녁을 굶었다.', '상디가 조로의 도시락에 지도를 넣었다. 조로는 그것도 거꾸로 들었다.']);
hero('narutto', 'sha', '우치하 이타치', '동생 바보', '붉은 구름의 까마귀', '나뭇잎 마을', 'm', '#22222c', '#22222c', '#101018', '#c8322c',
  { name: '아마테라스', tg: 'enemy', rng: [1, 5], fx: 'dark', ic: 'drain',
    eff: [{ t: 'dmg', m: 3, type: 'magic' }, { t: 'status', s: 'burn', dur: 10, p: 3 }, { t: 'gauge', v: -30 }],
    desc: '5칸 안의 적 하나를 바라본다. 마법 300%와 꺼지지 않는 검은 불 10초, 게이지를 30 깎는다.',
    aw: { name: '츠쿠요미', eff: [{ t: 'dmg', m: 3.8, type: 'magic' }, { t: 'status', s: 'burn', dur: 12, p: 4 }, { t: 'gauge', v: -60 }, { t: 'status', s: 'slow', dur: 8 }],
      desc: '5칸 안의 적 하나에게 마법 380%와 검은 불 12초. 게이지를 60 깎고 8초 동안 느리게 한다. 사흘 같은 한순간이다.' } },
  'pGrit', '둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다',
  '용서해라. 이번이 마지막이다. 지난번에도 그랬지만.', '미안하다... 다음에.', '끝까지 동생 이마만 찔렀다',
  ['이타치는 경단을 좋아한다. 무서운 얼굴로 세 꼬치를 먹는다.', '이타치는 까마귀로 흩어진다. 다시 모이는 데는 시간이 좀 걸린다.', '이타치에게 동생 이야기를 꺼내면 안 된다. 사흘은 듣게 된다.']);
hero('ribawi', 'fly', '리바이', '청소 병장', '벽 밖의 빗자루', '조사병단', 'm', '#22222c', '#4a6b52', '#2a3f33', '#f4f1e6',
  { name: '입체 기동 회전 베기', tg: 'multi', n: 4, area: 'single', fx: 'slash', ic: 'gust',
    eff: [{ t: 'dmg', m: 1.9 }, { t: 'status', s: 'mark', dur: 8, p: 20 }, { t: 'blink' }],
    desc: '줄을 쏘아 적 넷을 돌며 베어 190%. 표식으로 8초 동안 피해를 20% 더 받게 한다. 나는 깨끗한 자리로 옮긴다.',
    aw: { name: '먼지 한 톨 없이', eff: [{ t: 'dmg', m: 2.4 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'gauge', v: -30 }, { t: 'blink' }],
      desc: '적 넷에게 240%. 표식으로 10초 동안 피해를 25% 더 받게 하고 게이지를 30 깎는다. 나는 깨끗한 자리로 옮긴다.' } },
  'pClean', '둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다',
  '더럽군. 너희 대열 말이다.', '창틀... 아직 안 닦았다.', '묘비에 먼지가 앉을 틈이 없다',
  ['리바이가 막사를 검사했다. 침대 밑에서 나온 먼지 때문에 부대가 다시 쓸었다.', '리바이는 찻잔을 위에서 잡는다. 손잡이가 떨어진 적이 있어서다.', '리바이가 키를 재자는 말에 대답 대신 빗자루를 들었다.']);
hero('taku', 'cav', '타쿠미', '두부 배달 기수', '고갯길의 흰 그림자', '후지와라 두부점', 'm', '#3a2d26', '#f4f4ee', '#2c2c34', '#f7d250',
  { name: '관성 드리프트', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof',
    eff: [{ t: 'dmg', m: 2.6 }, { t: 'status', s: 'slow', dur: 6 }],
    desc: '직선 6칸을 옆으로 미끄러지듯 달려 260%. 6초 동안 느리게 한다. 컵의 물은 한 방울도 쏟지 않는다.',
    aw: { name: '배수로 타기', eff: [{ t: 'dmg', m: 3.3 }, { t: 'status', s: 'slow', dur: 9 }, { t: 'knock', n: 1 }],
      desc: '직선 6칸을 달려 330%. 9초 동안 느리게 하고 한 칸 밀어낸다. 안쪽 바퀴, 아니 안쪽 발굽을 도랑에 건다.' } },
  'pRoad', '탁 트인 길에서는 세고 숲이나 벽에 막히면 약하다',
  '그냥 배달하던 길인데요.', '두부... 식기 전에.', '새벽마다 아무도 없는 고개에 말발굽 소리가 난다',
  ['타쿠미의 말 옆구리에는 「두부집」이라고 쓰여 있다. 적들은 그 글씨만 보다가 진다.', '타쿠미는 물컵을 안장에 올리고 달린다. 아버지가 시킨 일인데 이유는 못 들었다.', '타쿠미에게 비결을 묻자 한참 생각하다 대답했다. 졸려서 빨리 가고 싶었다고.']);
hero('tanjiru', 'pike', '이노스케', '멧돼지 탈', '산의 임금', '귀살대', 'm', '#3a4a6a', '#8a6a4a', '#3a2d26', '#6a8ac8',
  { name: '저돌맹진', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'charge',
    eff: [{ t: 'dmg', m: 2.6 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'def', p: -20, dur: 8 }],
    desc: '고개를 숙이고 직선 5칸을 들이받아 260%. 한 칸 밀어내고 방어를 8초 동안 20% 낮춘다.',
    aw: { name: '짐승의 호흡', eff: [{ t: 'dmg', m: 3.3 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: -25, dur: 10 }],
      desc: '직선 5칸을 마구 베며 달려 330%. 두 칸 밀어내고 방어를 10초 동안 25% 낮춘다.' } },
  'pWave', '둘레 2칸에 숲이 있으면 세고 없으면 약하다',
  '저돌맹진! 저돌맹진! 근데 어느 쪽이 앞이냐!', '튀김... 맛있었다.', '남의 이름을 끝내 제대로 부른 적이 없다',
  ['이노스케는 남의 이름을 못 외운다. 맹주도 「몬지로」라고 부른다.', '이노스케는 윗옷을 안 입는다. 겨울에도 안 입는다. 감기는 탈이 대신 걸린다.', '이노스케가 기차를 처음 봤다. 산의 임금이라며 머리로 받았다.']);
hero('youngi', 'arc', '영희', '술래 인형', '운동장의 눈', '달고나 운동장', 'f', '#1e1a20', '#f39a2e', '#f2d64a', '#f4f0e8',
  { name: '무궁화 꽃이 피었습니다', tg: 'self', area: 'r3', side: 'enemy', fx: 'arrowRain', ic: 'hunt',
    eff: [{ t: 'dmg', m: 1.7 }, { t: 'gauge', v: -45 }, { t: 'status', s: 'slow', dur: 7 }],
    desc: '고개를 돌린다. 둘레 3칸 적에게 170%, 게이지를 45 깎고 7초 동안 느리게 한다. 움직인 사람은 탈락.',
    aw: { name: '우산 모양 뽑기', eff: [{ t: 'dmg', m: 2.2 }, { t: 'gauge', v: -60 }, { t: 'status', s: 'slow', dur: 9 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
      desc: '둘레 3칸 적에게 220%, 게이지를 60 깎고 9초 동안 느리게 한다. 표식으로 8초 동안 피해를 20% 더 받게 한다. 하필 우산이다.' } },
  'pWatch', '멀리서 쏘면 세고 적이 붙으면 약하다',
  '무궁화 꽃이... 피었습니다.', '다음 술래는... 너.', '고개를 돌린 채로 멈춰 있다. 아무도 다가가지 않는다',
  ['영희는 눈을 깜빡이지 않는다. 눈싸움에서 진 적이 없다.', '영희 앞에서는 재채기도 참는다. 참다가 쓰러진 병사가 셋이다.', '영희가 숨바꼭질 술래를 했다. 숨은 사람들이 아직도 안 나온다.']);
hero('dokkaebi', 'mon', '도깨비', '쓸쓸하고 찬란한', '첫눈의 신부를 기다리는', '메밀밭 사람들', 'm', '#2a2430', '#3c3a52', '#1d1b2a', '#e8d9a0',
  { name: '첫눈 오는 날', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp',
    eff: [{ t: 'heal', m: 1.5 }, { t: 'cleanse' }, { t: 'buff', s: 'shd', m: 0.5, dur: 10 }],
    desc: '첫눈을 내려 모든 아군을 마공의 150%만큼 회복하고 상태 이상을 푼다. 마공의 50%만큼 보호막.',
    aw: { name: '모든 날이 좋았다', eff: [{ t: 'heal', m: 2 }, { t: 'cleanse' }, { t: 'buff', s: 'shd', m: 0.7, dur: 12 }, { t: 'gauge', v: 25 }],
      desc: '모든 아군을 마공의 200%만큼 회복하고 상태 이상을 푼다. 마공의 70%만큼 보호막, 게이지 +25.' } },
  'pLonely', '체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '날이 좋아서 한 번, 날이 흐려서 한 번 더 고쳐 준다.', '첫눈으로... 올게.', '가슴에 꽂힌 칼은 뽑아 줄 사람이 따로 있었다',
  ['도깨비는 촛불을 불면 나타난다. 생일잔치마다 불려 가서 바쁘다.', '도깨비가 우울하면 비가 온다. 부대는 빨래를 걷는 것으로 그의 기분을 안다.', '도깨비가 문을 열었더니 다른 나라였다. 부대는 그 문으로 보급을 받는다.']);
hero('youngu', 'mag', '우영우', '고래 변호사', '대왕고래의 벗', '한바다 법률 사무소', 'f', '#2c2630', '#3f7fd0', '#27447a', '#f2f4f8',
  { name: '고래가 지나간다', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'water', ic: 'wave', fall: { delay: 0.5 },
    eff: [{ t: 'dmg', m: 2.1, type: 'magic' }, { t: 'status', s: 'wet', dur: 10 }, { t: 'knock', n: 1 }],
    desc: '좋은 생각이 나면 6칸 안에 고래가 솟는다. 둘레 2칸에 마법 210%, 10초 동안 젖게 하고 한 칸 밀어낸다.',
    aw: { name: '대왕고래의 판결', eff: [{ t: 'dmg', m: 2.8, type: 'magic' }, { t: 'status', s: 'wet', dur: 14 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'knock', n: 2 }],
      desc: '6칸 안, 둘레 2칸에 마법 280%. 14초 동안 젖게 하고 8초 동안 느리게 하며 두 칸 밀어낸다.' } },
  'pCrowd', '둘레 3칸에 적이 하나뿐이면 세고 넷 이상 몰리면 약하다',
  '똑바로 읽어도 거꾸로 읽어도 우영우입니다.', '이의... 없습니다.', '판결문보다 고래 이야기를 더 길게 남겼다',
  ['우영우는 문 앞에서 셋을 센다. 성문 앞에서도 세다가 적이 먼저 열어 줬다.', '우영우는 김밥만 먹는다. 속이 다 보여서 놀랄 일이 없기 때문이다.', '우영우에게 고래를 물으면 싸움이 끝날 때까지 대답한다. 그래서 싸움 뒤에 묻는다.']);
DS.WI_PARODY_IDS = list.map(function (w) { return w.id; });
DS.WI_LIST = DS.WI_LIST.concat(list);
list.forEach(function (w) { DS.WI[w.id] = w; });
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var list = [], CON = DS.WI_PARODY_CON = DS.WI_PARODY_CON || {};
function mood(base, up, down, flip) {
  return function (sim, u, t) {
    var C = DS.WI_CON || {}, f = C[base] || C.none, r = (f ? f(sim, u, t) : null) || [1, ''], k = r[0];
    if (flip) k = k > 1 ? 0.75 : k < 1 ? 1.3 : 1;
    return [k, k > 1 ? up : k < 1 ? down : ''];
  };
}
CON.qAllDay = mood('hpLow', '하루 종일도 할 수 있다', '몸이 덜 풀렸다');
CON.qSuit = mood('luck', '새 갑옷이다', '배터리가 5%');
CON.qAngry = mood('hpLow', '화가 났다', '아직 박사님');
CON.qTrick = mood('first', '아무도 눈치 못 챘다', '또 속겠냐');
CON.qEye = mood('far', '멀리서는 백발백중', '활로 때릴 수는 없다');
CON.qTeen = mood('young', '아직 학생이다', '무릎이 시리다');
CON.qTree = mood('forest', '친구들이 가깝다', '화분이 좁다');
CON.qWorthy = mood('time', '미래를 다 보고 왔다', '아직 미래를 보는 중');
CON.qHalf = mood('foes', '반으로 줄일 게 많다', '줄일 게 없다');
CON.qTiny = mood('alone', '작아서 안 들켰다', '밟힐 뻔했다');
CON.qBridge = mood('outnum', '물러설 날은 오늘이 아니다', '아군이 넉넉하다');
CON.qFive = mood('young', '다섯 살의 기운', '낮잠 시간이다');
CON.qMoon = mood('hurtAllies', '혼내 줄 이유가 많다', '오늘은 평화롭다');
CON.qCan = mood('water', '바닷속이 제일 좋다', '바싹 마른다');
CON.qFish = mood('water', '물고기가 대답했다', '물고기가 멀다');
CON.qCase = mood('time', '범인을 알아냈다', '아직 추리 중');
CON.qBored = mood('boss', '드디어 센 놈이다', '한 방이면 끝나서 시시하다');
CON.qPocket = mood('allies', '도와줄 친구가 많다', '주머니가 허전하다');
CON.qCold = mood('hpHigh', '추위쯤은 아무렇지 않다', '손이 시리다');
CON.qFather = mood('duel', '둘만의 결판', '보는 눈이 많다');
function hero(id, cls, n, t, at, set, sex, hair, a, A, b, sk, weakness, d, q, lw, ep, an) {
  var key = 'par' + id;
  sk.fl = q;
  list.push({ id: id, cls: cls, n: n, t: t, at: at, era: { rg: '어느 채널', age: '주말 저녁', set: [set] },
    look: { hat: key, back: key, prop: key, front: key, sx: sex, hair: hair, px: a,
      pal: { a: a, A: A, b: b, q: a, Q: A, m: '#d8d2c4' } },
    sk: sk, con: { k: weakness, d: d }, q: q, lw: lw, ep: ep, an: an });
}
var AV = '어벤져스';

hero('stibu', 'inf', '스티브 로저스', '첫 번째 캡틴', '아흔 살 신병', AV, 'm', '#d9b25c', '#2f5fb8', '#1c3566', '#d8342c',
  { name: '방패 던지고 받기', tg: 'dir', len: 5, fx: 'slash', ic: 'brace',
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'taunt', dur: 5 }, { t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 10, to: 'ally', r: 2 }],
    desc: '방패를 던져 직선 5칸에 220%. 5초 동안 나를 노리게 하고, 돌아온 방패로 둘레 2칸 아군에게 공격의 80%만큼 보호막.',
    aw: { name: '하루 종일도 한다', eff: [{ t: 'dmg', m: 2.8 }, { t: 'taunt', dur: 6 }, { t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 12, to: 'ally', r: 3 }],
      desc: '직선 5칸에 280%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 120%만큼 보호막.' } },
  'qAllDay', '체력이 절반 아래면 세고 90% 이상이면 약하다',
  '욕은 쓰지 맙시다. 싸움은 합시다.', '춤... 약속이 있어.', '칠십 년을 얼어 있다가도 약속 시간은 지켰다',
  ['스티브는 요즘 유행을 수첩에 적는다. 첫 줄은 「단톡방이 뭔지 물어볼 것」이다.', '스티브가 방패를 던지면 꼭 돌아온다. 빌려 간 돈은 안 돌아온다고 토니가 말했다.', '스티브는 계단을 뛰어 올라간다. 승강기 안에서 싸운 기억이 있어서다.']);
hero('toni', 'fly', '토니 스타크', '아이언맨', '삼천만큼 사랑받는', AV, 'm', '#2a2226', '#c8322c', '#7a1c20', '#f2c84a',
  { name: '리펄서 빔', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'meteor', fall: { delay: 0.4 },
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'burn', dur: 6, p: 2 }],
    desc: '하늘에서 손바닥 광선을 쏜다. 2~6칸 밖, 둘레 2칸에 220%와 화상 6초. 갑옷값은 회사 돈이다.',
    aw: { name: '유니빔', eff: [{ t: 'dmg', m: 2.9 }, { t: 'status', s: 'burn', dur: 8, p: 3 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
      desc: '2~6칸 밖, 둘레 2칸에 290%와 화상 8초. 표식으로 8초 동안 피해를 20% 더 받게 한다.' } },
  'qSuit', '세 번에 한 번은 갑옷이 말썽이라 절반만 나가고, 나머지는 조금 더 세다',
  '나는 아이언맨이다. 갑옷값은 비싸다.', '치즈버거... 하나만.', '마지막까지 한마디를 더 했다',
  ['토니는 갑옷이 마흔 벌이다. 빨래는 한 번도 안 했다.', '토니가 회의에 늦었다. 지각한 게 아니라 등장한 거라고 했다.', '토니의 갑옷이 말을 한다. 토니보다 말을 잘 들어서 부대가 좋아한다.']);
hero('hunk', 'mar', '헐크', '초록 박사', '제일 센 어벤져', AV, 'm', '#2a3a24', '#5aa544', '#2f6a2c', '#7a4fa8',
  { name: '헐크 스매시', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace',
    eff: [{ t: 'dmg', m: 2.3 }, { t: 'knock', n: 1 }],
    desc: '땅을 내리쳐 둘레 2칸 적에게 230%. 한 칸 밀어낸다. 땅이 먼저 항복한다.',
    aw: { name: '화난 채로 박사', eff: [{ t: 'dmg', m: 3 }, { t: 'knock', n: 2 }, { t: 'status', s: 'slow', dur: 6 }],
      desc: '둘레 2칸 적에게 300%. 두 칸 밀어내고 6초 동안 느리게 한다. 부수면서 계산도 한다.' } },
  'qAngry', '체력이 절반 아래면 세고 90% 이상이면 약하다',
  '악! 헐크, 부순다! 서류는 박사가 쓰는 것이다!', '바지는... 지켰다.', '화를 내도 바지만은 찢어지지 않았다',
  ['헐크가 화를 내면 막사가 무너진다. 그래서 부대는 헐크에게 늘 좋은 소식만 전한다.', '헐크는 보라색 바지만 입는다. 어떻게 안 찢어지는지는 박사도 모른다.', '헐크가 장난의 신을 바닥에 다섯 번 내리쳤다. 「시시한 신」이라고 했다.']);
hero('rokki', 'pike', '로키', '장난의 신', '영광스러운 목적', AV, 'm', '#1e1c22', '#3f8a4a', '#1f4a2a', '#e8c64a',
  { name: '가짜가 둘', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'mark',
    eff: [{ t: 'dmg', m: 1.9 }, { t: 'summon', type: 'm_sword', n: 2, dur: 18, k: 0.7, ka: 1.1, kh: 0.9, kd: 1.1 }, { t: 'blink' }],
    desc: '창을 휘둘러 둘레 적에게 190%. 18초 동안 싸울 가짜 둘을 세우고 나는 다른 자리로 옮긴다.',
    aw: { name: '이번에도 살아 있다', eff: [{ t: 'dmg', m: 2.5 }, { t: 'gauge', v: -30 }, { t: 'summon', type: 'm_sword', n: 3, dur: 22, k: 0.75, ka: 1.2, kh: 0.9, kd: 1.1 }, { t: 'blink' }],
      desc: '둘레 적에게 250%, 게이지를 30 깎는다. 22초 동안 싸울 가짜 셋을 세우고 나는 다른 자리로 옮긴다.' } },
  'qTrick', '싸움에서 처음 쓸 때 세고 그다음부터는 약하다',
  '나는 영광스러운 목적을 짊어졌다. 무겁다.', '이번엔... 진짜야.', '세 번 죽었고 네 번째 무덤이다',
  ['로키는 형의 망치를 못 든다. 망치 밑에 깔린 적은 있다.', '로키가 죽은 척을 했다. 아무도 안 속아서 저녁을 굶었다.', '로키는 뿔 달린 투구를 쓴다. 문을 지날 때마다 걸린다.']);
hero('klintu', 'arc', '호크아이', '매눈 궁수', '가족이 먼저', AV, 'm', '#6a4a30', '#5a3a7a', '#2c2238', '#c8322c',
  { name: '화살 다섯 대', tg: 'multi', n: 5, area: 'single', fx: 'arrow', ic: 'volley',
    eff: [{ t: 'dmg', m: 1.6 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '적 다섯에게 화살을 한 대씩 쏘아 160%. 표식으로 8초 동안 피해를 20% 더 받게 한다. 하나도 안 빗나간다.',
    aw: { name: '터지는 화살', eff: [{ t: 'dmg', m: 2 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'status', s: 'burn', dur: 6, p: 2 }],
      desc: '적 다섯에게 200%. 표식으로 10초 동안 피해를 25% 더 받게 하고 화상 6초.' } },
  'qEye', '멀리서 쏘면 세고 적이 붙으면 약하다',
  '다들 날거나 번개를 쏘는데, 나는 활이 있지.', '애들... 저녁 먹여.', '화살통이 비는 날은 끝내 오지 않았다',
  ['호크아이는 활 하나로 동아리에 들어갔다. 면접 때 다들 조용했다.', '호크아이는 농장이 있다. 아무도 안 믿어서 초대를 했다.', '호크아이가 귀마개를 뺐다. 그제야 십 분 전 명령을 들었다.']);
hero('pito', 'cle', '스파이더맨', '다정한 이웃', '집에 못 가는 거미', AV, 'm', '#5a3a26', '#c8322c', '#2f4fa8', '#f4f4f0',
  { name: '거미줄 범벅', tg: 'self', area: 'r3', side: 'enemy', fx: 'chi', ic: 'gust',
    eff: [{ t: 'dmg', m: 1.8, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -30 }],
    desc: '둘레 3칸 적에게 기공 180%. 거미줄로 8초 동안 느리게 하고 게이지를 30 깎는다. 숙제는 아직 안 했다.',
    aw: { name: '찌릿한 예감', eff: [{ t: 'dmg', m: 2.3, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 10 }, { t: 'gauge', v: -40 }, { t: 'gauge', v: 20, to: 'ally', r: 3 }],
      desc: '둘레 3칸 적에게 기공 230%. 10초 동안 느리게 하고 게이지를 40 깎는다. 둘레 3칸 아군은 게이지 +20.' } },
  'qTeen', '서른 살 아래면 세고 쉰 살부터는 약하다',
  '토니 씨, 저 지금 싸우는 중인데 내일 시험이에요.', '이모한테... 비밀로.', '큰 힘에는 큰 숙제가 따랐다',
  ['피터는 싸우다가도 지나가는 할머니 짐을 들어 준다. 그 사이에 적이 도망간다.', '피터가 천장에 붙어서 잤다. 아침에 보초가 기절했다.', '피터는 거미줄로 빨랫줄을 쳤다. 빨래가 안 떨어져서 그대로 입고 다닌다.']);
hero('grut', 'mon', '그루트', '말수 적은 나무', '우리는 그루트다', AV, 'm', '#6a4a2c', '#8a6a3c', '#4a3520', '#7ac45a',
  { name: '나는 그루트다', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp',
    eff: [{ t: 'heal', m: 1.4 }, { t: 'buff', s: 'def', p: 20, dur: 10 }, { t: 'gauge', v: 20 }],
    desc: '가지를 뻗어 모든 아군을 마공의 140%만큼 회복한다. 방어를 10초 동안 20% 올리고 게이지 +20. 할 말은 하나뿐이다.',
    aw: { name: '우리는 그루트다', eff: [{ t: 'heal', m: 1.9 }, { t: 'cleanse' }, { t: 'buff', s: 'def', p: 25, dur: 12 }, { t: 'gauge', v: 30 }],
      desc: '모든 아군을 마공의 190%만큼 회복하고 상태 이상을 푼다. 방어를 12초 동안 25% 올리고 게이지 +30.' } },
  'qTree', '둘레 2칸에 숲이 있으면 세고 없으면 약하다',
  '나는 그루트다.', '우리는... 그루트다.', '나는 그루트다',
  ['그루트에게 길을 물었다. 「나는 그루트다」라고 했다. 왼쪽이라는 뜻이었다.', '그루트는 화분에서 다시 자랐다. 지금은 말을 안 듣는 나이다.', '그루트의 말을 알아듣는 건 너구리 하나뿐이다. 그 너구리는 통역비를 받는다.']);
hero('toru', 'mag', '닥터 스트레인지', '수상한 의사', '지구의 마법사', AV, 'm', '#22222c', '#2f4fa8', '#1c3566', '#c8322c',
  { name: '포털 열기', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'holy', ic: 'sun', fall: { delay: 0.5 },
    eff: [{ t: 'dmg', m: 2.2, type: 'magic' }, { t: 'status', s: 'slow', dur: 6 }, { t: 'knock', n: 1 }],
    desc: '손가락으로 원을 그려 6칸 안에 문을 연다. 둘레 2칸에 마법 220%, 6초 동안 느리게 하고 한 칸 밀어낸다.',
    aw: { name: '천사백만 가지 수', eff: [{ t: 'dmg', m: 2.9, type: 'magic' }, { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -30 }, { t: 'knock', n: 2 }],
      desc: '6칸 안, 둘레 2칸에 마법 290%. 8초 동안 느리게 하고 게이지를 30 깎고 두 칸 밀어낸다.' } },
  'qWorthy', '싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다',
  '거래를 하러 왔다. 수수료는 안 받는다.', '이 길... 하나뿐이었다.', '천사백만 번을 보고 이 자리를 골랐다',
  ['스트레인지의 망토는 제멋대로다. 주인 뺨을 닦아 주다가 한 대 친다.', '스트레인지는 손이 떨린다. 그래서 찻잔은 마법으로 든다.', '스트레인지는 박사가 아니라 의사라고 고쳐 준다. 싸움 중에도 고쳐 준다.']);
hero('tanosu', 'sha', '타노스', '보랏빛 농부', '반반의 사나이', AV, 'm', '#3a2a4a', '#7a4fa8', '#3a2a5a', '#e8c64a',
  { name: '핑거 스냅', tg: 'self', area: 'r3', side: 'enemy', fx: 'dark', ic: 'drain',
    eff: [{ t: 'dmg', m: 2, type: 'magic' }, { t: 'gauge', v: -40 }],
    desc: '손가락을 튕긴다. 둘레 3칸 적에게 마법 200%, 게이지를 40 깎는다. 반이 사라질 줄 알았는데 다 남아 있다.',
    aw: { name: '완벽한 균형', eff: [{ t: 'dmg', m: 2.6, type: 'magic' }, { t: 'gauge', v: -55 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
      desc: '둘레 3칸 적에게 마법 260%, 게이지를 55 깎는다. 표식으로 8초 동안 피해를 20% 더 받게 한다.' } },
  'qHalf', '둘레 3칸에 적이 넷 이상이면 세고 하나뿐이면 약하다',
  '나는 피할 수 없는 존재다. 회비도 피할 수 없다.', '농사나... 지을걸.', '손가락을 튕기고 나서 밭을 갈았다',
  ['타노스는 반으로 나누기를 좋아한다. 떡도 반, 일도 반이다. 월급도 반이 됐다.', '타노스는 싸움이 끝나면 밭으로 간다. 허수아비가 갑옷을 입고 있다.', '타노스가 장갑을 잃어버렸다. 한 짝만 끼는 사람이라 찾기도 어렵다.']);
hero('skat', 'cav', '앤트맨', '개미 기수', '커졌다 작아졌다', AV, 'm', '#3a2d26', '#a8322c', '#2a2a34', '#d8d2c4',
  { name: '개미 떼 돌격', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof',
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'knock', n: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '개미를 타고 직선 6칸을 달려 250%, 한 칸 밀어낸다. 표식으로 8초 동안 피해를 20% 더 받게 한다. 달리는 동안은 작아서 안 보인다.',
    aw: { name: '갑자기 거인', eff: [{ t: 'dmg', m: 3.2 }, { t: 'knock', n: 2 }, { t: 'status', s: 'slow', dur: 6 }],
      desc: '직선 6칸을 달려 320%, 두 칸 밀어내고 6초 동안 느리게 한다. 끝에서 갑자기 커진다.' } },
  'qTiny', '둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다',
  '제 개미 이름은 안토니오예요. 아니, 진짜로요.', '개미 밥... 줘야 해.', '무덤이 너무 작아서 세 번을 지나쳤다',
  ['스캇이 작아진 채로 회의에 왔다. 출석을 안 불러 줘서 결석이 됐다.', '스캇은 개미마다 이름을 지어 준다. 삼천 번째에서 이름이 떨어졌다.', '스캇이 커졌을 때 낮잠을 잤다. 부대는 그 그늘에서 여름을 났다.']);

hero('gandal', 'inf', '아라고른', '떠돌이 순찰자', '돌아온 임금', '반지 원정대', 'm', '#3a2d26', '#3a4a3a', '#22302a', '#c9d2e4',
  { name: '곤도르를 위하여', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'brace',
    eff: [{ t: 'dmg', m: 2 }, { t: 'knock', n: 2 }, { t: 'taunt', dur: 6 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 10, to: 'self' }],
    desc: '칼을 높이 들고 둘레 2칸 적에게 200%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 공격의 100%만큼 보호막을 두른다.',
    aw: { name: '죽은 자들의 맹세', eff: [{ t: 'dmg', m: 2.6 }, { t: 'knock', n: 2 }, { t: 'taunt', dur: 7 }, { t: 'buff', s: 'shd', m: 1.4, stat: 'atk', dur: 12, to: 'self' }, { t: 'gauge', v: 25, to: 'ally', r: 3 }],
      desc: '둘레 2칸 적에게 260%, 두 칸 밀어낸다. 7초 동안 나를 노리게 하고 공격의 140%만큼 보호막. 둘레 3칸 아군은 게이지 +25.' } },
  'qBridge', '둘레 3칸에 적이 아군보다 둘 이상 많으면 세고 아군이 더 많으면 약하다',
  '물러설 날이 오겠지. 오늘은 아니다. 내일도 좀 그렇다.', '나의 벗... 고개 들어.', '떠돌다 임금이 됐고, 임금이 되어서도 떠돌았다',
  ['아라고른은 여든이 넘었다. 물으면 대답하고, 다들 한 번 더 묻는다.', '아라고른은 문을 두 손으로 연다. 그래야 멋이 난다고 한다.', '아라고른이 절벽에서 떨어졌다. 말이 깨워서 다음 날 출근했다.']);
hero('jjangi', 'cav', '짱구', '다섯 살 장난꾸러기', '액션 가면의 벗', '떡잎 마을', 'm', '#1e1a20', '#d8342c', '#f2d24a', '#f4f0e8',
  { name: '부리부리 돌진', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof',
    eff: [{ t: 'dmg', m: 2.4 }, { t: 'taunt', dur: 5 }, { t: 'status', s: 'slow', dur: 5 }],
    desc: '흰 강아지를 타고 직선 6칸을 달려 240%. 엉덩이를 흔들어 5초 동안 나를 노리게 하고 5초 동안 느리게 한다.',
    aw: { name: '액션 가면 빔', eff: [{ t: 'dmg', m: 3.1 }, { t: 'taunt', dur: 6 }, { t: 'status', s: 'slow', dur: 7 }, { t: 'knock', n: 1 }],
      desc: '직선 6칸을 달려 310%. 6초 동안 나를 노리게 하고 7초 동안 느리게 하며 한 칸 밀어낸다.' } },
  'qFive', '서른 살 아래면 세고 쉰 살부터는 약하다',
  '누나, 피망 좋아해? 나는 싫어하는데.', '초코 과자... 숨겨 놨어.', '피망은 끝까지 남겼다',
  ['짱구가 적진에 편지를 보냈다. 「예쁜 누나만 오세요」라고 적혀 있었다.', '짱구의 강아지는 솜사탕 흉내를 낸다. 싸움 중에도 시키면 한다.', '짱구가 맹주 자리에 앉아 있었다. 방석이 푹신해서였다.']);
hero('sera', 'fly', '세일러 문', '달빛 요정', '달의 공주', '달빛 세일러', 'f', '#f2d25c', '#3f6fd0', '#d8342c', '#f4f0e8',
  { name: '달을 대신해 벌을', tg: 'multi', n: 4, area: 'single', fx: 'holy', ic: 'sun',
    eff: [{ t: 'dmg', m: 1.9, type: 'magic', stat: 'atk' }, { t: 'buff', s: 'atk', p: -20, dur: 9 }],
    desc: '머리띠를 던져 적 넷에게 공격의 190%만큼 마법 피해. 공격을 9초 동안 20% 낮춘다. 변신하는 동안에는 아무도 안 때린다.',
    aw: { name: '달빛 한가득', eff: [{ t: 'dmg', m: 2.4, type: 'magic', stat: 'atk' }, { t: 'buff', s: 'atk', p: -25, dur: 10 }, { t: 'heal', m: 0.8, to: 'ally', r: 3 }],
      desc: '적 넷에게 공격의 240%만큼 마법 피해. 공격을 10초 동안 25% 낮추고 둘레 3칸 아군을 조금 회복한다.' } },
  'qMoon', '체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '사랑과 정의의 이름으로! 그런데 오늘 시험 망쳤어.', '지각... 안 했어.', '울면서도 끝까지 변신했다',
  ['세라는 늦잠을 잔다. 지구는 여러 번 위험했다.', '세라의 변신은 사십 초가 걸린다. 적들은 예의가 발라서 기다려 준다.', '세라가 시험지를 숨겼다. 고양이가 찾아서 어머니께 갖다 드렸다.']);
hero('ppopa', 'mar', '스폰지밥', '네모난 요리사', '해파리 사냥꾼', '비키니 시티', 'm', '#f5cf3f', '#f4f0e8', '#8a5a2c', '#d8342c',
  { name: '뒤집개 난타', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', ic: 'brace',
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'atk', p: 25, dur: 10, to: 'self' }],
    desc: '뒤집개를 휘둘러 둘레 2칸 적에게 220%, 한 칸 밀어낸다. 신이 나서 내 공격이 10초 동안 25% 오른다.',
    aw: { name: '준비됐어요', eff: [{ t: 'dmg', m: 2.9 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'atk', p: 35, dur: 12, to: 'self' }],
      desc: '둘레 2칸 적에게 290%, 두 칸 밀어낸다. 내 공격이 12초 동안 35% 오른다.' } },
  'qCan', '물가에서 세고 모래 위에서 가장 약하다',
  '악! 준비됐습니다! 준비됐습니다! 준비된 것입니다!', '달팽이... 밥 줘.', '네모난 채로 끝까지 웃었다',
  ['스폰지밥은 물 밖에서 금방 마른다. 그래서 어항을 쓰고 다닌다.', '스폰지밥은 면허 시험에 또 떨어졌다. 시험관이 먼저 울었다.', '스폰지밥의 웃음소리는 멀리 간다. 적들은 그 소리만 듣고 길을 돌아간다.']);
hero('akua', 'pike', '아쿠아맨', '물고기의 벗', '일곱 바다의 임금', '바닷속 동아리', 'm', '#c8a05a', '#e8862a', '#2f7a5a', '#e8c64a',
  { name: '물고기야 도와줘', tg: 'dir', len: 5, fx: 'water', ic: 'wave',
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'status', s: 'wet', dur: 10 }, { t: 'knock', n: 1 }],
    desc: '삼지창을 내지르며 물고기 떼를 부른다. 직선 5칸에 250%, 10초 동안 젖게 하고 한 칸 밀어낸다.',
    aw: { name: '바다가 일어선다', eff: [{ t: 'dmg', m: 3.2 }, { t: 'status', s: 'wet', dur: 14 }, { t: 'status', s: 'slow', dur: 7 }, { t: 'knock', n: 2 }],
      desc: '직선 5칸에 320%, 14초 동안 젖게 하고 7초 동안 느리게 하며 두 칸 밀어낸다.' } },
  'qFish', '물가에서 세고 모래 위에서 가장 약하다',
  '물고기랑 말하는 게 뭐가 웃겨. 대답도 한다고.', '어항에... 밥 줘.', '바다로 돌아갔다. 가끔 돌고래가 안부를 전한다',
  ['아쿠아맨은 회를 안 먹는다. 아는 얼굴일까 봐서다.', '아쿠아맨이 연못에 대고 한참 떠들었다. 잉어가 귀찮아했다.', '아쿠아맨은 해마를 탄다. 기병대가 웃다가 한 번 붙어 보고는 안 웃는다.']);
hero('gonan', 'arc', '코난', '안경 쓴 꼬마', '진실은 언제나 하나', '탐정 사무소', 'm', '#1e1a20', '#2f4fa8', '#d8342c', '#f4f0e8',
  { name: '시계형 마취총', tg: 'enemy', rng: [1, 6], fx: 'arrow', ic: 'hunt',
    eff: [{ t: 'dmg', m: 3.2 }, { t: 'gauge', v: -70 }, { t: 'status', s: 'slow', dur: 8 }],
    desc: '손목시계로 6칸 안의 적 하나를 겨눠 320%. 게이지를 70 깎고 8초 동안 느리게 한다. 맞은 사람이 대신 추리를 한다.',
    aw: { name: '공 차는 신발', eff: [{ t: 'dmg', m: 4 }, { t: 'gauge', v: -90 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'knock', n: 2 }],
      desc: '6칸 안의 적 하나에게 400%. 게이지를 90 깎고 10초 동안 느리게 하며 두 칸 밀어낸다.' } },
  'qCase', '싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다',
  '범인은 이 안에 있어. 근데 나도 이 안에 있네.', '범인은... 너.', '가는 곳마다 사건이 났다. 본인만 이상한 줄 몰랐다',
  ['코난이 놀러 간 마을마다 사건이 난다. 이제 마을들이 입구에서 돌려보낸다.', '코난은 어른 목소리를 낼 줄 안다. 그걸로 짜장면을 시킨다.', '코난이 「어라?」 하면 부대가 긴장한다. 꼭 뭔가 발견했다는 뜻이다.']);
hero('saita', 'cle', '사이타마', '취미로 영웅', '머리카락을 잃은', '영웅 협회', 'm', '#f2d6b0', '#f2d24a', '#d8342c', '#f4f0e8',
  { name: '보통 펀치', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace',
    eff: [{ t: 'dmg', m: 3.6, type: 'magic', stat: 'mix' }, { t: 'knock', n: 2 }],
    desc: '2칸 안의 적 하나에게 기공 360%. 두 칸 밀어낸다. 기술 이름을 생각하다 그냥 쳤다.',
    aw: { name: '진심 펀치', eff: [{ t: 'dmg', m: 4.6, type: 'magic', stat: 'mix' }, { t: 'knock', n: 3 }, { t: 'gauge', v: -40 }],
      desc: '2칸 안의 적 하나에게 기공 460%. 세 칸 밀어내고 게이지를 40 깎는다. 뒤의 구름이 갈라진다.' } },
  'qBored', '보스나 정예 앞에서는 세고 보통 적 앞에서는 약하다',
  '오늘 마트 할인이 몇 시까지더라.', '할인... 놓쳤다.', '너무 세서 심심했다. 무덤도 한 번에 팠다',
  ['사이타마의 비결은 팔 굽혀 펴기 백 번이다. 따라 한 병사들은 머리카락만 걱정한다.', '사이타마는 싸움보다 할인 시간이 급하다. 싸움을 일찍 끝내는 까닭이다.', '사이타마가 모기 한 마리를 못 잡았다. 그날 하루 종일 우울했다.']);
hero('doraeng', 'mon', '도라에몽', '파란 너구리', '주머니 넷째 칸', '공터 친구들', 'm', '#3f8fd8', '#3f8fd8', '#2a5fa8', '#d8342c',
  { name: '4차원 주머니', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp',
    eff: [{ t: 'heal', m: 1.5 }, { t: 'cleanse' }, { t: 'gauge', v: 20 }],
    desc: '주머니를 뒤져 딱 맞는 도구를 꺼낸다. 모든 아군을 마공의 150%만큼 회복하고 상태 이상을 풀고 게이지 +20.',
    aw: { name: '어디로든 문', eff: [{ t: 'heal', m: 2 }, { t: 'cleanse' }, { t: 'gauge', v: 35 }, { t: 'buff', s: 'shd', m: 0.5, dur: 10 }],
      desc: '모든 아군을 마공의 200%만큼 회복하고 상태 이상을 푼다. 게이지 +35, 마공의 50%만큼 보호막.' } },
  'qPocket', '둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '너구리 아니고 고양이라고 몇 번을 말해.', '단팥빵... 남았어?', '주머니 속에서 아직도 뭔가 굴러 나온다',
  ['도라에몽은 쥐를 보면 기절한다. 귀가 없어진 사연이 있다.', '도라에몽의 주머니에서 문이 나왔다. 열어 보니 맹주의 목욕탕이었다.', '도라에몽은 단팥빵 앞에서 약하다. 적들도 이걸 알아서 빵을 던진다.']);
hero('elssa', 'mag', '엘사', '얼음 여왕', '다 내려놓은', '겨울 왕국', 'f', '#f0e6c8', '#6ac4e8', '#2f6fa8', '#f4f8ff',
  { name: '렛 잇 고', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'frost', ic: 'gust', fall: { delay: 0.5 },
    eff: [{ t: 'dmg', m: 2.1, type: 'magic' }, { t: 'status', s: 'slow', dur: 9 }, { t: 'gauge', v: -25 }],
    desc: '노래 한 소절에 6칸 안이 얼어붙는다. 둘레 2칸에 마법 210%, 9초 동안 느리게 하고 게이지를 25 깎는다.',
    aw: { name: '얼음 궁전', eff: [{ t: 'dmg', m: 2.8, type: 'magic' }, { t: 'status', s: 'slow', dur: 12 }, { t: 'gauge', v: -40 }, { t: 'knock', n: 1 }],
      desc: '6칸 안, 둘레 2칸에 마법 280%. 12초 동안 느리게 하고 게이지를 40 깎고 한 칸 밀어낸다.' } },
  'qCold', '체력이 90% 이상이면 세고 절반 아래면 약하다',
  '추위쯤은 아무렇지 않아. 난방비도 안 들고.', '눈사람... 만들래?', '여름에도 무덤에 눈이 쌓인다',
  ['엘사가 노래를 시작하면 부대는 외투를 꺼낸다. 2절까지 가면 강이 언다.', '엘사의 동생은 문을 두드린다. 십 년째 눈사람을 만들자고 한다.', '엘사가 만든 눈사람이 말을 한다. 여름을 좋아한다고 해서 다들 말렸다.']);
hero('beida', 'sha', '볼드모트', '이름을 말할 수 없는', '어둠의 임금', '마법 학교', 'm', '#e8e6de', '#22222c', '#101018', '#3f8a4a',
  { name: '초록 섬광', tg: 'enemy', rng: [1, 5], fx: 'dark', ic: 'drain',
    eff: [{ t: 'dmg', m: 3.4, type: 'magic' }, { t: 'gauge', v: -60 }, { t: 'status', s: 'slow', dur: 8 }],
    desc: '지팡이 끝에서 초록 빛이 나간다. 5칸 안의 적 하나에게 마법 340%, 게이지를 60 깎고 8초 동안 느리게 한다.',
    aw: { name: '일곱 조각', eff: [{ t: 'dmg', m: 4.2, type: 'magic', drain: 0.3 }, { t: 'gauge', v: -80 }, { t: 'buff', s: 'atk', p: -30, dur: 10 }],
      desc: '5칸 안의 적 하나에게 마법 420%. 준 피해의 30%를 회복하고, 게이지를 80 깎고 공격을 10초 동안 30% 낮춘다.' } },
  'qFather', '둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다',
  '내 이름을 말해 보아라. 왜 다들 못 하느냐.', '코는... 원래 없었다.', '일곱 조각으로 나눠 묻어야 했다',
  ['볼드모트는 코가 없다. 감기에 걸리면 어떻게 되는지 아무도 못 물어봤다.', '볼드모트의 부하들은 그의 이름을 못 부른다. 그래서 출석을 못 부른다.', '볼드모트는 뱀과 말이 통한다. 뱀이 더 말이 많다.']);
DS.WI_PARODY_IDS = (DS.WI_PARODY_IDS || []).concat(list.map(function (w) { return w.id; }));
DS.WI_LIST = DS.WI_LIST.concat(list);
list.forEach(function (w) { DS.WI[w.id] = w; });
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var list = [], CON = DS.WI_PARODY_CON = DS.WI_PARODY_CON || {};
function mood(base, up, down, flip) {
  return function (sim, u, t) {
    var C = DS.WI_CON || {}, f = C[base] || C.none, r = (f ? f(sim, u, t) : null) || [1, ''], k = r[0];
    if (flip) k = k > 1 ? 0.75 : k < 1 ? 1.3 : 1;
    return [k, k > 1 ? up : k < 1 ? down : ''];
  };
}
CON.dMemory = mood('time', '기억이 돌아왔다', '아직 멍하다');
CON.dOldDays = mood('elder', '왕년의 힘', '아직 왕년이 아니다');
CON.dHeal = mood('hpLow', '상처가 벌써 아문다', '아직 안 다쳤다');
CON.dKid = mood('young', '아빠보다 낫다', '철이 들어 버렸다');
CON.dScript = mood('luck', '대본에 그렇게 써 있다', '예산이 깎였다');
CON.dTeam = mood('allies', '팀이 지켜본다', '혼자서는 삐딱하다');
CON.dGuard = mood('hurtAllies', '지킬 사람이 있다', '할 일이 없다');
CON.dRookie = mood('young', '신입의 패기', '이제 선배다');
CON.dDry = mood('nowater', '바싹 말랐다', '물가는 질색이다');
CON.dSea = mood('water', '바다가 곁에 있다', '물이 멀다');
CON.dWall = mood('narrow', '등 뒤가 벽이다', '사방이 뚫렸다');
CON.dPeak = mood('forest', '산과 숲이 가깝다', '산에서 멀다');
CON.dLab = mood('time', '분석이 끝났다', '아직 분석 중');
CON.dCards = mood('luck', '패가 좋다', '패가 말렸다');
CON.dAim = mood('far', '멀리서는 안 빗나간다', '너무 가깝다');
CON.dVisor = mood('hpHigh', '안경이 멀쩡하다', '안경에 금이 갔다');
CON.dOne = mood('duel', '한 명이면 충분하다', '상대가 너무 많다');
CON.dCrowd = mood('outnum', '혼자 다 상대한다', '아군이 넉넉하다');
CON.dClass = mood('allies', '들을 사람이 있다', '청중이 없다');
CON.dSmoke = mood('alone', '혼자라 자유롭다', '부딪칠 사람이 많다');
CON.dFamily = mood('hurtAllies', '식구가 다쳤다', '다들 멀쩡하다');
CON.dSchool = mood('classes', '학생이 골고루 왔다', '한 반뿐이다');
CON.dOrder = mood('first', '첫 명령', '명령이 길어졌다');
CON.dMath = mood('time', '계산이 끝났다', '아직 계산 중');
CON.dMetal = mood('foes', '쇠붙이가 많다', '쇠붙이가 없다');
CON.dBob = mood('prophecy', '오늘은 밥이 아니다', '그냥 밥이다');
CON.dDoom = mood('boss', '둠이 나설 만한 상대다', '둠이 나설 일이 아니다');
CON.dFace = mood('first', '아직 안 들켰다', '정체가 들켰다');
CON.dPhase = mood('alone', '아무도 못 봤다', '보는 눈이 많다');
function hero(id, cls, n, t, at, set, sex, hair, a, A, b, sk, weakness, d, q, lw, ep, an) {
  var key = 'par' + id;
  sk.fl = q;
  list.push({ id: id, cls: cls, n: n, t: t, at: at, era: { rg: '어느 채널', age: '둠스데이', set: [set] },
    look: { hat: key, back: key, prop: key, front: key, sx: sex, hair: hair, px: a,
      pal: { a: a, A: A, b: b, q: a, Q: A, m: '#d8d2c4' } },
    sk: sk, con: { k: weakness, d: d }, q: q, lw: lw, ep: ep, an: an });
}
var AV = '어벤져스', F4 = '판타스틱 4', XM = '엑스맨', TB = '썬더볼츠', WK = '와칸다와 탈로칸', DM = '라트베리아';

hero('bucky', 'inf', '버키', '겨울 병사', '하얀 늑대', TB, 'm', '#3a2d26', '#3a3a48', '#22222c', '#c9d2e4',
  { name: '쇠팔 한 방', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace',
    eff: [{ t: 'dmg', m: 3.4 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: -25, dur: 8 }],
    desc: '2칸 안의 적 하나를 쇠팔로 쳐서 340%. 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다.',
    aw: { name: '하얀 늑대', eff: [{ t: 'dmg', m: 4.3 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: -30, dur: 10 }, { t: 'gauge', v: -30 }],
      desc: '2칸 안의 적 하나에게 430%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다.' } },
  'dMemory', '싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다',
  '백 살 넘은 사람한테 요즘 노래를 묻지 마.', '자두... 사다 줘.', '남의 방패를 두 번 들었다가 두 번 다 돌려줬다',
  ['버키는 왼팔로 병뚜껑을 딴다. 병째로 딸 때도 있다.', '버키는 수첩에 사과할 사람을 적는다. 수첩이 세 권째다.', '버키가 상담을 받으러 갔다. 선생님이 먼저 울었다.']);
hero('redg', 'inf', '레드 가디언', '붉은 수호자', '아빠 수호자', TB, 'm', '#3a2d26', '#c8322c', '#7a1c20', '#f4f0e8',
  { name: '몸통 박치기', tg: 'dir', len: 4, dash: true, fx: 'charge', ic: 'charge',
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'taunt', dur: 6 }, { t: 'knock', n: 1 }],
    desc: '직선 4칸을 배로 밀고 달려 250%. 6초 동안 나를 노리게 하고 한 칸 밀어낸다.',
    aw: { name: '왕년의 그 기술', eff: [{ t: 'dmg', m: 3.2 }, { t: 'taunt', dur: 7 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self' }],
      desc: '직선 4칸을 달려 320%. 7초 동안 나를 노리게 하고 두 칸 밀어낸다. 내 방어가 10초 동안 30% 오른다.' } },
  'dOldDays', '쉰 살부터 세고 서른 살 아래면 약하다',
  '내가 캡틴 아메리카랑 싸운 얘기 했던가? 한 번 더 할게.', '옷이... 아직 맞는다.', '왕년 이야기를 끝까지 다 하지 못했다',
  ['레드 가디언은 옛 옷을 꺼내 입었다. 숨을 참아야 단추가 잠긴다.', '레드 가디언의 무용담은 들을 때마다 적이 늘어난다.', '레드 가디언이 딸 자랑을 시작했다. 적들도 끝까지 들어 줬다.']);
hero('wolvie', 'inf', '울버린', '발톱 달린 아저씨', '제일 잘하는 일', XM, 'm', '#22222c', '#f2c84a', '#2f4fa8', '#c9d2e4',
  { name: '발톱 난도질', tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', ic: 'skewer',
    eff: [{ t: 'dmg', m: 2.6, drain: 0.3 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '둘레 적에게 260%. 준 피해의 30%를 회복하고, 표식으로 8초 동안 피해를 20% 더 받게 한다.',
    aw: { name: '광전사', eff: [{ t: 'dmg', m: 3.3, drain: 0.4 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'buff', s: 'atk', p: 20, dur: 10, to: 'self' }],
      desc: '둘레 적에게 330%. 준 피해의 40%를 회복하고 표식을 건다. 내 공격이 10초 동안 20% 오른다.' } },
  'dHeal', '체력이 절반 아래면 세고 90% 이상이면 약하다',
  '내가 제일 잘하는 일이 있지. 별로 곱지는 않아.', '또... 살아나겠지.', '무덤에서 세 번 걸어 나왔다. 이번엔 지켜보는 중이다',
  ['울버린은 발톱으로 고기를 굽는다. 꼬치가 따로 필요 없다.', '울버린의 머리 모양은 자고 일어나도 그대로다. 아무도 이유를 못 묻는다.', '울버린을 「꼬마」라고 부른 사람이 있다. 지금은 없다.']);

hero('cassie', 'cav', '캐시 랭', '개미 집 딸', '아빠보다 큰', AV, 'f', '#6a4a30', '#7a4fa8', '#3a2a5a', '#d8d2c4',
  { name: '커져서 밟기', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'hoof',
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'knock', n: 2 }],
    desc: '달리다가 갑자기 커져서 직선 5칸에 250%. 두 칸 밀어낸다.',
    aw: { name: '아빠, 나 좀 봐', eff: [{ t: 'dmg', m: 3.2 }, { t: 'knock', n: 2 }, { t: 'status', s: 'slow', dur: 7 }],
      desc: '직선 5칸에 320%. 두 칸 밀어내고 7초 동안 느리게 한다.' } },
  'dKid', '서른 살 아래면 세고 쉰 살부터는 약하다',
  '아빠, 나 이제 아빠보다 커. 진짜로 크다고.', '아빠한테... 비밀이야.', '아빠가 놓친 생일만큼 크게 자랐다',
  ['캐시는 아빠 옷을 몰래 입었다. 들킨 건 건물이 무너져서다.', '캐시는 개미들에게 숙제를 시킨다. 글씨가 너무 작아 선생님이 못 읽는다.', '캐시가 커졌을 때 아빠가 올려다봤다. 둘 다 처음 겪는 일이었다.']);
hero('dpool', 'cav', '데드풀', '입만 산 용병', '넷째 벽 너머', XM, 'm', '#22222c', '#c8322c', '#22222c', '#f4f0e8',
  { name: '최대한 노력', tg: 'multi', n: 4, area: 'single', fx: 'slash', ic: 'gust',
    eff: [{ t: 'dmg', m: 2 }, { t: 'status', s: 'mark', dur: 8, p: 20 }, { t: 'blink' }],
    desc: '적 넷을 돌며 베어 200%. 표식으로 8초 동안 피해를 20% 더 받게 한다. 그 사이에 화면 쪽을 한 번 본다.',
    aw: { name: '속편을 위하여', eff: [{ t: 'dmg', m: 2.6, drain: 0.3 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'blink' }],
      desc: '적 넷에게 260%. 준 피해의 30%를 회복하고 표식을 건다. 죽어도 다음 편에 나온다.' } },
  'dScript', '세 번에 한 번은 절반만 나가고, 나머지는 조금 더 세다',
  '이 게임, 혼자 한다며? 그럼 지금 나랑 둘이네.', '속편에서... 보자.', '죽었다고 적어 놨지만 본인이 읽고 웃는 중이다',
  ['데드풀은 패치 노트를 읽는다. 자기 이름이 빠져 있으면 하루 종일 삐진다.', '데드풀이 맹주에게 물었다. 이 싸움은 몇 세 이용가냐고.', '데드풀은 울버린 옆자리를 좋아한다. 울버린은 그 반대다.']);
hero('walker', 'cav', '존 워커', '둘째 방패', '유에스 에이전트', TB, 'm', '#d9b25c', '#2a2a34', '#c8322c', '#f4f0e8',
  { name: '모난 방패 치기', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'charge',
    eff: [{ t: 'dmg', m: 2.4 }, { t: 'taunt', dur: 5 }, { t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 10, to: 'self' }],
    desc: '직선 5칸을 달려 240%. 5초 동안 나를 노리게 하고 공격의 80%만큼 보호막을 두른다.',
    aw: { name: '나도 캡틴이었다', eff: [{ t: 'dmg', m: 3.1 }, { t: 'taunt', dur: 6 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 12, to: 'self' }],
      desc: '직선 5칸을 달려 310%, 한 칸 밀어낸다. 6초 동안 나를 노리게 하고 공격의 120%만큼 보호막.' } },
  'dTeam', '둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '방패는 방패야. 모서리가 좀 있을 뿐이지.', '훈장은... 내 거야.', '첫째가 아니라는 말을 제일 싫어했다',
  ['존 워커는 방패를 직접 만들었다. 둥글게는 못 깎았다.', '존 워커는 자기소개가 길다. 받은 훈장을 다 읽기 때문이다.', '존 워커에게 「그 방패 가짜죠?」 하고 물으면 그날 훈련이 두 배가 된다.']);

hero('sam', 'fly', '샘 윌슨', '날개 단 방패', '새 캡틴 아메리카', AV, 'm', '#22222c', '#2f5fb8', '#c8322c', '#f4f0e8',
  { name: '날개 접고 내리꽂기', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'dive', ic: 'dive', fall: { delay: 0.4 },
    eff: [{ t: 'dmg', m: 2.3 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'shd', m: 0.6, stat: 'atk', dur: 10, to: 'ally', r: 2 }],
    desc: '2~6칸 밖으로 내리꽂아 둘레 2칸에 230%, 한 칸 밀어낸다. 둘레 2칸 아군에게 공격의 60%만큼 보호막.',
    aw: { name: '혈청 없이', eff: [{ t: 'dmg', m: 3 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 12, to: 'ally', r: 3 }],
      desc: '둘레 2칸에 300%, 두 칸 밀어낸다. 둘레 3칸 아군에게 공격의 100%만큼 보호막.' } },
  'dGuard', '체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '혈청은 없어. 대신 날개랑 잔소리가 있지.', '왼쪽을... 조심해.', '방패가 무거웠지만 끝까지 들었다',
  ['샘은 달리기를 하면 꼭 누가 왼쪽으로 지나간다. 이제는 뒤를 안 본다.', '샘의 작은 정찰기에는 이름이 있다. 부서지면 사흘을 슬퍼한다.', '샘은 은행에서 대출을 못 받았다. 세계를 구한 건 담보가 안 됐다.']);
hero('joaquin', 'fly', '호아킨 토레스', '새 팔콘', '날개를 물려받은', AV, 'm', '#22222c', '#3f8a4a', '#c8322c', '#d8d2c4',
  { name: '정찰기 떼', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'gust',
    eff: [{ t: 'dmg', m: 1.7 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'gauge', v: 20, to: 'ally', r: 3 }],
    desc: '작은 정찰기로 적 넷에게 170%. 표식으로 10초 동안 피해를 25% 더 받게 한다. 둘레 3칸 아군은 게이지 +20.',
    aw: { name: '착지까지 완벽', eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'mark', dur: 12, p: 30 }, { t: 'gauge', v: 30, to: 'ally', r: 3 }, { t: 'blink' }],
      desc: '적 넷에게 220%. 표식으로 12초 동안 피해를 30% 더 받게 한다. 둘레 3칸 아군은 게이지 +30. 나는 자리를 옮긴다.' } },
  'dRookie', '서른 살 아래면 세고 쉰 살부터는 약하다',
  '저 날개 받았어요! 설명서는 못 받았지만요.', '착지가... 어렵네요.', '처음 날던 날 지붕 세 개를 뚫었다',
  ['호아킨은 선배를 「캡」이라고 부른다. 하루에 백 번쯤 부른다.', '호아킨은 싸움 중에도 보고서를 쓴다. 그래서 가끔 맞는다.', '호아킨의 날개는 새것이다. 긁히면 본인이 제일 운다.']);
hero('johnny', 'fly', '조니 스톰', '불붙는 막내', '초신성', F4, 'm', '#e6c45a', '#e8862a', '#c8322c', '#f5cf3f',
  { name: '불이야!', tg: 'self', area: 'r3', side: 'enemy', fx: 'fire', ic: 'sun',
    eff: [{ t: 'dmg', m: 2, type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 8, p: 3 }],
    desc: '온몸에 불을 붙여 둘레 3칸 적에게 공격의 200%만큼 마법 피해와 화상 8초.',
    aw: { name: '초신성', eff: [{ t: 'dmg', m: 2.7, type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 10, p: 4 }, { t: 'knock', n: 1 }],
      desc: '둘레 3칸 적에게 공격의 270%만큼 마법 피해와 화상 10초. 한 칸 밀어낸다.' } },
  'dDry', '물가 두 칸 안에서는 가장 약하고 마른 땅에서는 조금 세다',
  '불이야! 아니, 내가 낸 거야. 괜찮아.', '누나한테... 미안하다고.', '무덤이 따뜻해서 고양이들이 모인다',
  ['조니는 라면을 손바닥으로 끓인다. 냄비는 세 개째 녹았다.', '조니가 하늘에 글씨를 썼다. 맞춤법이 틀려서 온 동네가 봤다.', '조니와 벤은 하루에 한 번 싸운다. 수가 말리면 둘 다 조용해진다.']);

hero('namor', 'mar', '네이머', '바다 밑 임금', '깃털 달린 뱀', WK, 'm', '#22222c', '#2f8a6a', '#1c4a3a', '#e8c64a',
  { name: '바다의 분노', tg: 'self', area: 'r3', side: 'enemy', fx: 'water', ic: 'wave',
    eff: [{ t: 'dmg', m: 2.1 }, { t: 'status', s: 'wet', dur: 10 }, { t: 'knock', n: 1 }],
    desc: '물기둥을 일으켜 둘레 3칸 적에게 210%. 10초 동안 젖게 하고 한 칸 밀어낸다.',
    aw: { name: '탈로칸이 일어선다', eff: [{ t: 'dmg', m: 2.8 }, { t: 'status', s: 'wet', dur: 14 }, { t: 'status', s: 'slow', dur: 7 }, { t: 'knock', n: 2 }],
      desc: '둘레 3칸 적에게 280%. 14초 동안 젖게 하고 7초 동안 느리게 하며 두 칸 밀어낸다.' } },
  'dSea', '물가에서 세고 모래 위에서 가장 약하다',
  '악! 땅 위 것들은 물값부터 내는 것이다!', '바다로... 보내라.', '발목의 날개로 하늘까지 탐냈다',
  ['네이머는 발목에 날개가 있다. 양말을 못 신어서 겨울이 싫다.', '네이머는 땅에 오래 있으면 물을 뒤집어쓴다. 부대는 그 옆에서 빨래를 한다.', '네이머는 자기 이름이 「사랑 없는 아이」라는 뜻이라고 했다. 다들 숙연해졌다가 밥을 먹었다.']);
hero('namora', 'mar', '네이모라', '바다의 사촌', '탈로칸의 창', WK, 'f', '#22222c', '#3f9a8a', '#1c4a4a', '#e8c64a',
  { name: '물기둥 던지기', tg: 'tile', rng: [1, 5], area: 'r2', fx: 'water', ic: 'wave', fall: { delay: 0.5 },
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'wet', dur: 10 }, { t: 'status', s: 'slow', dur: 6 }],
    desc: '5칸 안에 물기둥을 던져 둘레 2칸에 220%. 10초 동안 젖게 하고 6초 동안 느리게 한다.',
    aw: { name: '깊은 바다의 부름', eff: [{ t: 'dmg', m: 2.9 }, { t: 'status', s: 'wet', dur: 14 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -30 }],
      desc: '5칸 안, 둘레 2칸에 290%. 14초 동안 젖게 하고 8초 동안 느리게 하며 게이지를 30 깎는다.' } },
  'dSea', '물가에서 세고 모래 위에서 가장 약하다',
  '악! 사촌보다 내가 먼저 뛰어드는 것이다!', '물결이... 차다.', '사촌보다 늘 한 걸음 앞에서 싸웠다',
  ['네이모라는 사촌에게 존댓말을 한다. 표정은 그렇지 않다.', '네이모라는 고래를 타고 출근한다. 고래가 늦으면 같이 늦는다.', '네이모라의 머리 장식은 무겁다. 벗으면 키가 한 뼘 줄어든다.']);
hero('thing', 'mar', '벤 그림', '돌덩이 아저씨', '사랑스러운 푸른 눈', F4, 'm', '#c8743c', '#c8743c', '#8a4a24', '#3f6fd0',
  { name: '두들겨 팰 시간', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace',
    eff: [{ t: 'dmg', m: 2.4 }, { t: 'knock', n: 1 }, { t: 'taunt', dur: 5 }],
    desc: '둘레 2칸 적에게 240%, 한 칸 밀어낸다. 5초 동안 나를 노리게 한다.',
    aw: { name: '돌은 안 부서진다', eff: [{ t: 'dmg', m: 3.1 }, { t: 'knock', n: 2 }, { t: 'taunt', dur: 6 }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self' }],
      desc: '둘레 2칸 적에게 310%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 내 방어가 10초 동안 30% 오른다.' } },
  'dWall', '길이 좁으면 세고 사방이 트이면 약하다',
  '악! 두들겨 팰 시간인 것이다!', '모자를... 씌워 줘.', '돌이라 묘비가 따로 필요 없었다',
  ['벤은 의자를 고를 때 먼저 눌러 본다. 지금까지 열두 개가 부서졌다.', '벤은 수염을 길렀다. 돌이 어떻게 자라는지는 박사도 모른다.', '벤은 겉은 돌이고 속은 말랑하다. 조니가 그 말을 했다가 날아갔다.']);

hero('mbaku', 'pike', '음바쿠', '산 부족의 큰 목소리', '새 임금', WK, 'm', '#22222c', '#8a6a3c', '#f4f0e8', '#3a2d26',
  { name: '고릴라 호통', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn',
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'knock', n: 2 }, { t: 'gauge', v: -30 }],
    desc: '짖듯이 호통을 치며 봉을 내리쳐 둘레 2칸 적에게 220%. 두 칸 밀어내고 게이지를 30 깎는다.',
    aw: { name: '산이 대답한다', eff: [{ t: 'dmg', m: 2.9 }, { t: 'knock', n: 2 }, { t: 'gauge', v: -45 }, { t: 'gauge', v: 25, to: 'ally', r: 3 }],
      desc: '둘레 2칸 적에게 290%. 두 칸 밀어내고 게이지를 45 깎는다. 둘레 3칸 아군은 게이지 +25.' } },
  'dPeak', '둘레 2칸에 숲이 있으면 세고 없으면 약하다',
  '우리는 풀만 먹는다. 농담이다. 아니, 진짜다.', '산으로... 간다.', '웃음소리가 제일 큰 임금이었다',
  ['음바쿠가 말을 끊을 때는 짖는다. 회의가 빨리 끝난다.', '음바쿠의 산에는 눈이 온다. 손님에게는 먼저 털옷부터 준다.', '음바쿠는 농담을 하고 본인이 제일 크게 웃는다. 농담인지는 웃음으로만 안다.']);
hero('shuri', 'pike', '슈리', '천재 공주', '새 블랙 팬서', WK, 'f', '#22222c', '#3a2a5a', '#22222c', '#c9d2e4',
  { name: '손등 대포', tg: 'dir', len: 5, fx: 'thunder', ic: 'bolt',
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'buff', s: 'def', p: -20, dur: 8 }, { t: 'gauge', v: 20, to: 'ally', r: 2 }],
    desc: '손등의 대포로 직선 5칸에 250%. 방어를 8초 동안 20% 낮춘다. 둘레 2칸 아군은 게이지 +20.',
    aw: { name: '와칸다여 영원히', eff: [{ t: 'dmg', m: 3.2 }, { t: 'buff', s: 'def', p: -25, dur: 10 }, { t: 'gauge', v: 30, to: 'ally', r: 3 }],
      desc: '직선 5칸에 320%. 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +30.' } },
  'dLab', '싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다',
  '오빠 물건은 내가 다 만들었어. 고장도 내가 냈고.', '실험실... 불 좀 꺼 줘.', '발명품이 묘비보다 많이 남았다',
  ['슈리는 낡은 신발을 보면 못 참는다. 새로 만들어 주고 나서 놀린다.', '슈리의 실험실에는 「만지지 마시오」가 붙어 있다. 붙인 사람이 제일 많이 만진다.', '슈리가 갑옷에 소리를 넣었다. 걸을 때마다 음악이 나와서 매복은 틀렸다.']);
hero('gambit', 'pike', '갬빗', '카드 치는 도둑', '봉 돌리는 신사', XM, 'm', '#6a3a26', '#a83a7a', '#3a2a34', '#f4f0e8',
  { name: '터지는 카드', tg: 'multi', n: 3, area: 'single', fx: 'fire', ic: 'mark',
    eff: [{ t: 'dmg', m: 2 }, { t: 'status', s: 'burn', dur: 6, p: 2 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '빛나는 카드 석 장을 날려 적 셋에게 200%와 화상 6초. 표식으로 8초 동안 피해를 20% 더 받게 한다.',
    aw: { name: '판을 뒤집는 한 장', eff: [{ t: 'dmg', m: 2.6 }, { t: 'status', s: 'burn', dur: 8, p: 3 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'knock', n: 1 }],
      desc: '적 셋에게 260%와 화상 8초. 표식으로 10초 동안 피해를 25% 더 받게 하고 한 칸 밀어낸다.' } },
  'dCards', '세 번에 한 번은 절반만 나가고, 나머지는 조금 더 세다',
  '카드 한 장 뽑아 봐. 터지는 쪽으로.', '판돈은... 네가 가져.', '마지막 패는 끝내 뒤집지 않았다',
  ['갬빗과 카드를 치면 진다. 지고 나면 지갑도 없다.', '갬빗의 말투는 아무도 못 알아듣는다. 본인은 멋있다고 믿는다.', '갬빗은 외투를 안 벗는다. 안에 카드가 몇 벌인지 세다가 포기했다.']);

hero('kate', 'arc', '케이트 비숍', '활 쏘는 후배', '제일 잘 쏘는 궁수', AV, 'f', '#22222c', '#7a4fa8', '#3a2a5a', '#f4f0e8',
  { name: '장난감 화살', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'volley',
    eff: [{ t: 'dmg', m: 1.7 }, { t: 'status', s: 'slow', dur: 6 }, { t: 'knock', n: 1 }],
    desc: '이름표 붙은 화살 넷을 쏘아 적 넷에게 170%. 6초 동안 느리게 하고 한 칸 밀어낸다. 뭐가 터질지는 쏴 봐야 안다.',
    aw: { name: '선배보다 잘 쏜다', eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'knock', n: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
      desc: '적 넷에게 220%. 8초 동안 느리게 하고 한 칸 밀어내며 표식을 건다.' } },
  'dAim', '멀리서 쏘면 세고 적이 붙으면 약하다',
  '선배보다 제가 잘 쏴요. 선배도 알아요.', '피자 개... 밥 줘요.', '화살마다 이름표를 붙여 두었다',
  ['케이트는 눈이 하나뿐인 개를 키운다. 피자를 좋아해서 이름도 그렇게 지었다.', '케이트가 종탑을 쐈다. 맞기는 맞았는데 종이 떨어졌다.', '케이트는 자기 옷을 직접 골랐다. 보라색이 아닌 게 없다.']);
hero('cyclops', 'arc', '사이클롭스', '눈에서 빛', '학교의 반장', XM, 'm', '#6a4a30', '#2f4fa8', '#f2c84a', '#c8322c',
  { name: '안경 올리기', tg: 'dir', len: 6, fx: 'fire', ic: 'bolt',
    eff: [{ t: 'dmg', m: 2.7 }, { t: 'knock', n: 2 }],
    desc: '안경을 올려 직선 6칸에 270%. 두 칸 밀어낸다. 눈을 깜빡일 수가 없다.',
    aw: { name: '맨눈', eff: [{ t: 'dmg', m: 3.4 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: -25, dur: 10 }],
      desc: '직선 6칸에 340%. 두 칸 밀어내고 방어를 10초 동안 25% 낮춘다.' } },
  'dVisor', '체력이 90% 이상이면 세고 절반 아래면 약하다',
  '안경 벗어 보라는 농담, 한 번만 더 해 봐.', '눈을... 감겨 다오.', '끝내 맨눈으로는 아무도 보지 못했다',
  ['사이클롭스는 잘 때도 안경을 쓴다. 천장을 세 번 갈았다.', '사이클롭스는 회의록을 쓴다. 아무도 안 읽어도 쓴다.', '사이클롭스가 눈싸움을 걸었다. 상대가 먼저 달아났다.']);
hero('yelena', 'arc', '옐레나', '조끼 입은 동생', '새 블랙 위도우', TB, 'f', '#e6c45a', '#3f6a4a', '#22222c', '#f4f0e8',
  { name: '과부의 침', tg: 'enemy', rng: [1, 5], fx: 'thunder', ic: 'hunt',
    eff: [{ t: 'dmg', m: 3.2 }, { t: 'gauge', v: -50 }, { t: 'status', s: 'slow', dur: 8 }],
    desc: '5칸 안의 적 하나에게 찌릿한 침을 쏘아 320%. 게이지를 50 깎고 8초 동안 느리게 한다.',
    aw: { name: '언니처럼', eff: [{ t: 'dmg', m: 4 }, { t: 'gauge', v: -70 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'blink' }],
      desc: '5칸 안의 적 하나에게 400%. 게이지를 70 깎고 10초 동안 느리게 한다. 나는 자리를 옮긴다.' } },
  'dOne', '둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다',
  '이 조끼 좀 봐. 주머니가 이렇게나 많아.', '언니... 휘파람.', '멋진 착지는 끝까지 놀렸다',
  ['옐레나는 처음 산 옷이 조끼다. 주머니마다 뭐가 들었는지 다 외운다.', '옐레나는 마카로니를 좋아한다. 싸움 뒤에는 꼭 매운 걸 뿌려 먹는다.', '옐레나가 멋있게 착지하는 사람을 봤다. 한참 흉내 내며 웃었다.']);

hero('shangchi', 'cle', '샹치', '주차 요원', '열 개의 고리', AV, 'm', '#22222c', '#c8322c', '#22222c', '#e8c64a',
  { name: '고리 열 개', tg: 'self', area: 'r2', side: 'enemy', fx: 'chi', ic: 'brace',
    eff: [{ t: 'dmg', m: 2, type: 'magic', stat: 'mix' }, { t: 'knock', n: 1 }, { t: 'gauge', v: 25, to: 'ally', r: 2 }],
    desc: '고리 열 개를 휘둘러 둘레 2칸 적에게 기공 200%, 한 칸 밀어낸다. 둘레 2칸 아군은 게이지 +25.',
    aw: { name: '어머니의 품새', eff: [{ t: 'dmg', m: 2.6, type: 'magic', stat: 'mix' }, { t: 'knock', n: 2 }, { t: 'gauge', v: 35, to: 'ally', r: 3 }, { t: 'status', s: 'slow', dur: 6 }],
      desc: '둘레 2칸 적에게 기공 260%, 두 칸 밀어내고 6초 동안 느리게 한다. 둘레 3칸 아군은 게이지 +35.' } },
  'dCrowd', '둘레 3칸에 적이 아군보다 둘 이상 많으면 세고 아군이 더 많으면 약하다',
  '낮에는 주차, 밤에는 노래방, 가끔 세계를 구해.', '아침 죽이... 먹고 싶다.', '고리 열 개를 차고도 주차는 반듯했다',
  ['샹치는 버스에서 싸운 적이 있다. 그 뒤로 버스 요금을 안 받는다.', '샹치는 노래방에서 마이크를 안 놓는다. 고리보다 꽉 쥔다.', '샹치의 친구는 활을 쏜다. 못 맞히다가 꼭 마지막에 맞힌다.']);
hero('beast', 'cle', '비스트', '파란 털 박사', '별과 화환', XM, 'm', '#3f6fd0', '#3f6fd0', '#2a4a9a', '#f4f0e8',
  { name: '재주넘기 강의', tg: 'multi', n: 3, area: 'single', fx: 'fist', ic: 'gust',
    eff: [{ t: 'dmg', m: 2, type: 'magic', stat: 'mix' }, { t: 'buff', s: 'def', p: -20, dur: 8 }, { t: 'blink' }],
    desc: '재주를 넘으며 적 셋에게 기공 200%. 방어를 8초 동안 20% 낮춘다. 그 사이에 책 한 줄을 읊는다.',
    aw: { name: '오, 별과 화환이여', eff: [{ t: 'dmg', m: 2.6, type: 'magic', stat: 'mix' }, { t: 'buff', s: 'def', p: -25, dur: 10 }, { t: 'gauge', v: 20, to: 'ally', r: 3 }, { t: 'blink' }],
      desc: '적 셋에게 기공 260%. 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +20.' } },
  'dClass', '둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '오, 별과 화환이여. 털이 또 빠졌군.', '논문을... 마저 써 다오.', '파랗고 복슬복슬한 채로 가장 똑똑했다',
  ['비스트는 안경을 코끝에 건다. 털 때문에 자꾸 흘러내린다.', '비스트가 지나간 의자에는 파란 털이 남는다. 범인 찾기가 쉽다.', '비스트는 싸우면서도 틀린 말을 고쳐 준다. 적들이 제일 싫어하는 점이다.']);
hero('kurt', 'cle', '나이트크롤러', '푸른 곡예사', '믿음 깊은 도깨비', XM, 'm', '#22222c', '#2a3a7a', '#c8322c', '#f2c84a',
  { name: '펑 하고 사라지기', tg: 'multi', n: 5, area: 'single', fx: 'dark', ic: 'gust',
    eff: [{ t: 'dmg', m: 1.6, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 5 }, { t: 'blink' }],
    desc: '연기를 남기며 적 다섯 사이를 옮겨 다녀 기공 160%. 5초 동안 느리게 한다. 유황 냄새가 난다.',
    aw: { name: '펑, 펑, 펑', eff: [{ t: 'dmg', m: 2.1, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 7 }, { t: 'gauge', v: -25 }, { t: 'blink' }],
      desc: '적 다섯에게 기공 210%. 7초 동안 느리게 하고 게이지를 25 깎는다.' } },
  'dSmoke', '둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다',
  '펑. 놀랐지? 미안, 버릇이야.', '기도해... 줄게.', '연기와 유황 냄새만 남기고 사라졌다',
  ['나이트크롤러는 꼬리로 문을 닫는다. 손이 모자랄 때 편하다.', '나이트크롤러는 싸움 전에 기도를 한다. 적의 몫까지 한다.', '나이트크롤러와 숨바꼭질을 하면 안 된다. 찾을 수도, 숨을 수도 없다.']);

hero('sue', 'mon', '수 스톰', '안 보이는 누나', '보이지 않는 방벽', F4, 'f', '#e6c45a', '#3f6fd0', '#2a4a9a', '#f4f0e8',
  { name: '보이지 않는 방벽', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp',
    eff: [{ t: 'buff', s: 'shd', m: 0.9, dur: 12 }, { t: 'cleanse' }, { t: 'heal', m: 0.9 }],
    desc: '모든 아군에게 마공의 90%만큼 보호막을 치고 상태 이상을 푼다. 마공의 90%만큼 회복.',
    aw: { name: '식구는 건드리지 마', eff: [{ t: 'buff', s: 'shd', m: 1.3, dur: 14 }, { t: 'cleanse' }, { t: 'heal', m: 1.3 }, { t: 'gauge', v: 20 }],
      desc: '모든 아군에게 마공의 130%만큼 보호막을 치고 상태 이상을 푼다. 마공의 130%만큼 회복, 게이지 +20.' } },
  'dFamily', '체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '안 보인다고 없는 게 아니야. 쌓인 설거지도 다 봤어.', '아이들을... 부탁해.', '보이지 않는 곳에서 식구를 다 지켰다',
  ['수가 안 보이면 다들 말조심을 한다. 어디서 듣고 있을지 몰라서다.', '수는 남편의 계산을 세 줄로 줄여 준다. 그제야 다들 알아듣는다.', '수가 화나면 방이 조용해진다. 조니도 불을 끈다.']);
hero('profx', 'mon', '프로페서 X', '학교 교장', '가장 센 머리', XM, 'm', '#f2d6b0', '#3a3a48', '#22222c', '#f2c84a',
  { name: '머릿속 방송', tg: 'self', area: 'all', side: 'ally', fx: 'holy', ic: 'horn',
    eff: [{ t: 'heal', m: 1.3 }, { t: 'gauge', v: 30 }, { t: 'buff', s: 'atk', p: 15, dur: 10 }],
    desc: '모두의 머릿속에 한마디를 건넨다. 모든 아군을 마공의 130%만큼 회복하고 게이지 +30, 공격이 10초 동안 15% 오른다.',
    aw: { name: '학생들에게', eff: [{ t: 'heal', m: 1.8 }, { t: 'cleanse' }, { t: 'gauge', v: 40 }, { t: 'buff', s: 'atk', p: 20, dur: 12 }],
      desc: '모든 아군을 마공의 180%만큼 회복하고 상태 이상을 푼다. 게이지 +40, 공격이 12초 동안 20% 오른다.' } },
  'dSchool', '아군 가주의 병과가 여럿이면 세고 한 가지뿐이면 약하다',
  '자네 생각을 읽었네. 점심 걱정이더군.', '학교를... 부탁하네.', '걷지 못했지만 누구보다 멀리 갔다',
  ['교장 선생님 앞에서는 딴생각을 못 한다. 그래서 수업 태도가 좋다.', '교장 선생님의 의자는 날 수 있다. 계단 공사는 그래서 미뤄졌다.', '교장 선생님은 옛 친구와 체스를 둔다. 서로 생각을 못 읽게 투구와 예의로 버틴다.']);
hero('peggy', 'mon', '페기 카터', '첫 번째 요원', '방패를 세운 사람', AV, 'f', '#6a3a26', '#7a2a2a', '#2a3a5a', '#c8322c',
  { name: '내 값은 내가 안다', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'horn',
    eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12 }, { t: 'gauge', v: 25 }, { t: 'cleanse' }],
    desc: '또박또박 명령을 내린다. 모든 아군의 공격이 12초 동안 20% 오르고 게이지 +25, 상태 이상을 푼다.',
    aw: { name: '춤 약속', eff: [{ t: 'buff', s: 'atk', p: 25, dur: 14 }, { t: 'gauge', v: 35 }, { t: 'cleanse' }, { t: 'heal', m: 1.2 }],
      desc: '모든 아군의 공격이 14초 동안 25% 오르고 게이지 +35, 상태 이상을 푼다. 마공의 120%만큼 회복.' } },
  'dOrder', '싸움에서 처음 쓸 때 세고 그다음부터는 약하다',
  '내 값은 내가 알아. 남의 생각은 상관없어.', '춤은... 다음 주에.', '칠십 년을 기다려 춤 한 곡을 췄다',
  ['페기는 지각을 싫어한다. 칠십 년 늦은 사람도 봐주지 않았다.', '페기는 붉은 입술연지를 바른다. 싸움터에서도 번지는 법이 없다.', '페기가 주먹을 한 번 썼다. 그 뒤로 신병들이 말을 가려 했다.']);

hero('reed', 'mag', '리드 리처즈', '늘어나는 박사', '제일 똑똑한 사람', F4, 'm', '#6a4a30', '#3f6fd0', '#2a4a9a', '#f4f0e8',
  { name: '쭉 늘려 묶기', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', fall: { delay: 0.4 },
    eff: [{ t: 'dmg', m: 1.9, type: 'magic' }, { t: 'status', s: 'slow', dur: 9 }, { t: 'gauge', v: -30 }],
    desc: '팔을 6칸까지 늘려 둘레 2칸을 휘감는다. 마법 190%, 9초 동안 느리게 하고 게이지를 30 깎는다.',
    aw: { name: '계산은 끝났다', eff: [{ t: 'dmg', m: 2.6, type: 'magic' }, { t: 'status', s: 'slow', dur: 12 }, { t: 'gauge', v: -45 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
      desc: '6칸 안, 둘레 2칸에 마법 260%. 12초 동안 느리게 하고 게이지를 45 깎으며 표식을 건다.' } },
  'dMath', '싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다',
  '걱정 마. 계산은 끝났어. 식은 저녁도 끝났고.', '식 하나만... 더.', '우주는 풀었지만 기념일은 못 외웠다',
  ['리드는 칠판이 모자라면 벽에 쓴다. 벽이 모자라면 벤의 등에 쓴다.', '리드는 높은 선반의 물건을 앉아서 꺼낸다. 식구들이 제일 부러워하는 점이다.', '리드가 「간단히 말하면」이라고 하면 한 시간이 지난다.']);
hero('magneto', 'mag', '매그니토', '자석 임금', '쇠의 주인', XM, 'm', '#e8e6de', '#a8322c', '#5a2a6a', '#c9d2e4',
  { name: '쇠붙이 걷어 가기', tg: 'self', area: 'r3', side: 'enemy', fx: 'thunder', ic: 'drain',
    eff: [{ t: 'dmg', m: 2, type: 'magic' }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: -25, dur: 8 }],
    desc: '둘레 3칸 적의 쇠붙이를 잡아 흔든다. 마법 200%, 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다.',
    aw: { name: '쇠는 내 말을 듣는다', eff: [{ t: 'dmg', m: 2.7, type: 'magic' }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: -30, dur: 10 }, { t: 'gauge', v: -30 }],
      desc: '둘레 3칸 적에게 마법 270%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다.' } },
  'dMetal', '둘레 3칸에 적이 넷 이상이면 세고 하나뿐이면 약하다',
  '투구는 못 벗네. 옛 친구가 엿듣거든.', '체스는... 내 차례였네.', '옛 친구와 끝내 체스 한 판을 다 두지 못했다',
  ['매그니토 앞에서는 숟가락이 휜다. 그래서 그와 먹을 때는 나무젓가락을 쓴다.', '매그니토는 다리를 통째로 옮긴 적이 있다. 왜 그랬는지는 본인도 멋쩍어한다.', '매그니토의 투구는 쇠다. 벗겨 보려던 사람은 자기 칼에 쫓겼다.']);
hero('sentry', 'mag', '센트리', '그냥 밥', '태양 백만 개', TB, 'm', '#e6c45a', '#f2c84a', '#2f4fa8', '#22222c',
  { name: '금빛 주먹', tg: 'enemy', rng: [1, 4], fx: 'holy', ic: 'sun',
    eff: [{ t: 'dmg', m: 3.8, type: 'magic' }, { t: 'knock', n: 2 }],
    desc: '4칸 안의 적 하나에게 마법 380%. 두 칸 밀어낸다. 때리고 나서 본인이 더 놀란다.',
    aw: { name: '태양 백만 개', eff: [{ t: 'dmg', m: 4.8, type: 'magic' }, { t: 'knock', n: 3 }, { t: 'gauge', v: -40 }],
      desc: '4칸 안의 적 하나에게 마법 480%. 세 칸 밀어내고 게이지를 40 깎는다.' } },
  'dBob', '열 번에 네 번은 훨씬 세고, 나머지는 조금 약하다',
  '저는 그냥 밥이에요. 가끔 아닐 때도 있고요.', '그늘이... 온다.', '가장 세고 가장 쓸쓸했다',
  ['밥은 자기가 왜 센지 모른다. 설명을 들어도 까먹는다.', '밥은 구석 자리를 좋아한다. 구석이 그를 좋아하는지는 모른다.', '밥에게 기분을 물으면 날씨가 변한다. 그래서 다들 조심해서 묻는다.']);

hero('doom', 'sha', '닥터 둠', '쇠가면 임금', '모든 세계의 주인', DM, 'm', '#3a3a48', '#3f7a4a', '#1f3a2a', '#c9d2e4',
  { name: '둠의 선고', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'dark', ic: 'drain', fall: { delay: 0.6 },
    eff: [{ t: 'dmg', m: 2.4, type: 'magic' }, { t: 'gauge', v: -40 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '손을 들어 6칸 안을 가리킨다. 둘레 2칸에 마법 240%, 게이지를 40 깎고 표식으로 8초 동안 피해를 20% 더 받게 한다.',
    aw: { name: '둠이 곧 세계다', eff: [{ t: 'dmg', m: 3.1, type: 'magic' }, { t: 'gauge', v: -55 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'status', s: 'slow', dur: 8 }],
      desc: '6칸 안, 둘레 2칸에 마법 310%. 게이지를 55 깎고 표식을 걸며 8초 동안 느리게 한다.' } },
  'dDoom', '보스나 정예 앞에서는 세고 보통 적 앞에서는 약하다',
  '둠은 틀리지 않는다. 틀린 것은 세계다.', '둠은... 돌아온다.', '가면 아래 얼굴은 어디서 본 듯했다',
  ['둠은 자기를 「둠」이라고 부른다. 식당 자리도 그 이름으로 잡는다.', '둠의 가면을 본 사람들이 토니 스타크를 닮았다고 수군댔다. 그 말은 금지됐다.', '둠의 나라에서는 둠의 날이 공휴일이다. 일 년에 삼백 일쯤 된다.']);
hero('mystique', 'sha', '미스틱', '파란 변신술사', '천 개의 얼굴', XM, 'f', '#c8322c', '#2f5fb8', '#1c3566', '#f2c84a',
  { name: '너인 척하기', tg: 'enemy', rng: [1, 3], fx: 'dark', ic: 'mark',
    eff: [{ t: 'dmg', m: 3.2, type: 'magic' }, { t: 'buff', s: 'atk', p: -30, dur: 10 }, { t: 'blink' }],
    desc: '3칸 안의 적 하나로 변해 다가가 마법 320%. 공격을 10초 동안 30% 낮추고 나는 자리를 옮긴다.',
    aw: { name: '누가 진짜게', eff: [{ t: 'dmg', m: 4, type: 'magic' }, { t: 'buff', s: 'atk', p: -35, dur: 12 }, { t: 'gauge', v: -40 }, { t: 'blink' }],
      desc: '3칸 안의 적 하나에게 마법 400%. 공격을 12초 동안 35% 낮추고 게이지를 40 깎는다.' } },
  'dFace', '싸움에서 처음 쓸 때 세고 그다음부터는 약하다',
  '방금 그 명령, 맹주가 내린 거 맞아? 확실해?', '이 얼굴이... 나야.', '묘비의 이름도 진짜인지 아무도 모른다',
  ['미스틱이 있는 날은 암호를 두 번 묻는다. 그래도 한 번은 속는다.', '미스틱은 줄을 안 선다. 앞사람으로 변하면 되기 때문이다.', '미스틱이 맹주 흉내를 냈다. 부대는 그날 처음으로 일찍 퇴근했다.']);
hero('ghost', 'sha', '고스트', '벽을 지나는 사람', '흐려지는 몸', TB, 'f', '#22222c', '#c9d2e4', '#5a5a66', '#f4f0e8',
  { name: '몸을 지나가기', tg: 'dir', len: 5, dash: true, fx: 'dark', ic: 'drain',
    eff: [{ t: 'dmg', m: 2.5, type: 'magic', drain: 0.3 }, { t: 'status', s: 'slow', dur: 6 }],
    desc: '직선 5칸의 적을 몸째로 지나가 마법 250%. 준 피해의 30%를 회복하고 6초 동안 느리게 한다.',
    aw: { name: '어디에도 없다', eff: [{ t: 'dmg', m: 3.2, type: 'magic', drain: 0.4 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -30 }],
      desc: '직선 5칸에 마법 320%. 준 피해의 40%를 회복하고 8초 동안 느리게 하며 게이지를 30 깎는다.' } },
  'dPhase', '둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다',
  '문은 필요 없어. 노크도 안 해.', '손이... 안 잡혀.', '무덤에 있는지 없는지 반쯤만 보인다',
  ['고스트는 벽으로 다닌다. 문 여는 법을 잊어서 가끔 문에서 헤맨다.', '고스트와 악수하면 손이 그냥 지나간다. 본인이 더 머쓱해한다.', '고스트는 비밀 회의에 늘 먼저 와 있다. 들어오는 걸 본 사람은 없다.']);
DS.WI_DOOM_IDS = list.map(function (w) { return w.id; });
DS.WI_PARODY_IDS = (DS.WI_PARODY_IDS || []).concat(DS.WI_DOOM_IDS);
DS.WI_LIST = DS.WI_LIST.concat(list);
list.forEach(function (w) { DS.WI[w.id] = w; });
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var list = [], CON = DS.WI_PARODY_CON = DS.WI_PARODY_CON || {};
function mood(base, up, down) {
  return function (sim, u, t) {
    var C = DS.WI_CON || {}, f = C[base] || C.none, r = (f ? f(sim, u, t) : null) || [1, ''], k = r[0];
    return [k, k > 1 ? up : k < 1 ? down : ''];
  };
}
CON.pOpnHawk = mood('boss', '겨룰 만한 상대다', '심심풀이다');
CON.pOpnFuture = mood('young', '미래를 바꾸러 왔다', '미래가 너무 멀다');
CON.pOpnHero = mood('hurtAllies', '곤란한 사람이 있다', '다들 무사하다');
CON.pOpnFlash = mood('alone', '혼자라 더 빠르다', '부딪칠 사람이 많다');
CON.pOpnYouth = mood('hpLow', '청춘이 불탄다', '아직 몸풀기다');
CON.pOpnClown = mood('luck', '어쩌다 보니 됐다', '들통났다');
CON.pOpnPride = mood('duel', '일대일이다', '떼로 덤비다니 비겁하다');
CON.pOpnForm = mood('time', '변신이 끝났습니다', '아직 첫 모습입니다');
CON.pOpnFloat = mood('allies', '친구들이 보고 있다', '혼자서는 멀미가 난다');
CON.pOpnTide = mood('water', '바다가 곁에 있다', '물이 멀다');
CON.pOpnMagma = mood('nowater', '바싹 말라 끓는다', '물가라 식는다');
CON.pOpnCadet = mood('time', '이제 도망치지 않는다', '아직 다리가 떨린다');
CON.pOpnBeast = mood('outnum', '혼자서 다 받아 준다', '편이 많아 김이 샜다');
CON.pOpnBro = mood('hurtAllies', '형제가 다쳤다', '다들 멀쩡하다');
CON.pOpnCorner = mood('narrow', '도망칠 데가 없다', '도망칠 데가 많다');
CON.pOpnSnipe = mood('far', '멀리서는 용감하다', '가까우면 다리가 떨린다');
CON.pOpnFriend = mood('allies', '친구들이 곁에 있다', '혼자서는 불안하다');
CON.pOpnPout = mood('hpHigh', '기분이 좋다', '삐졌다');
CON.pOpnSymbol = mood('first', '내가 왔다', '버틸 시간이 다 됐다');
CON.pOpnStar = mood('duel', '한 놈이면 된다', '귀찮게 많다');
CON.pOpnEffort = mood('time', '노력이 쌓였다', '아직 준비 운동 중');
CON.pOpnBet = mood('prophecy', '오늘은 패가 붙었다', '또 잃었다');
CON.pOpnBones = mood('elder', '뼈에 사무친 세월', '아직 살이 붙어 있다');
CON.pOpnBluff = mood('first', '아직 안 들켰다', '슬슬 들킬 것 같다');
CON.pOpnElf = mood('elder', '살아온 세월이 길다', '엘프에게는 아직 아기다');
CON.pOpnRoom = mood('foes', '방 안에 손님이 많다', '방이 썰렁하다');
CON.pOpnHalf = mood('hpHigh', '양쪽이 고르다', '한쪽만 쓴다');
CON.pOpnForty = mood('time', '사십 초가 지났다', '아직 초를 세는 중');
CON.pOpnWorld = mood('alone', '혼자만 움직인다', '멈춘 세계에 남이 들어왔다');
CON.pOpnDance = mood('outnum', '혼자서 군대를 상대한다', '편이 많아 시시하다');
function hero(id, cls, n, t, at, set, sex, hair, a, A, b, sk, weakness, d, q, lw, ep, an) {
  var key = 'par' + id;
  sk.fl = q;
  list.push({ id: id, cls: cls, n: n, t: t, at: at, era: { rg: '어느 채널', age: '만화책 시절', set: [set] },
    look: { hat: key, back: key, prop: key, front: key, sx: sex, hair: hair, px: a,
      pal: { a: a, A: A, b: b, q: a, Q: A, m: '#d8d2c4' } },
    sk: sk, con: { k: weakness, d: d }, q: q, lw: lw, ep: ep, an: an });
}
var OP = '위대한 항로', NR = '나뭇잎 마을', DB = '일곱 구슬', MH = '웅영 고등학교', PM = '영웅 협회', JJ = '별의 핏줄', FR = '용사 일행', DN = '검은 공책';

hero('mihawk', 'inf', '미호크', '매의 눈', '세계 제일의 검사', OP, 'm', '#22222c', '#4a2a3a', '#22222c', '#c8322c',
  { name: '흑도 요루', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace',
    eff: [{ t: 'dmg', m: 3.4 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: -25, dur: 8 }],
    desc: '2칸 안의 적 하나를 검은 큰 칼로 베어 340%. 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다.',
    aw: { name: '세계 제일의 한 칼', eff: [{ t: 'dmg', m: 4.3 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: -30, dur: 10 }, { t: 'gauge', v: -30 }],
      desc: '2칸 안의 적 하나에게 430%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다. 뒤의 빙산도 같이 갈라진다.' } },
  'pOpnHawk', '보스나 정예 앞에서는 세고 보통 적 앞에서는 약하다',
  '심심하던 참이다. 작은 칼로 상대해 주지.', '나를... 넘어 봐라.', '관처럼 생긴 배를 타고 와서 진짜 관에 누웠다',
  ['미호크는 목걸이의 작은 칼로 먼저 싸운다. 그걸로 과일도 깎는다.', '미호크는 혼자 사는 성에서 밭을 간다. 세계 제일의 검사가 기른 무는 맛이 평범하다.', '미호크의 배는 촛불 두 개가 켜진 관이다. 바다에서 만나면 다들 길을 비킨다.']);      // 틀: bucky
hero('trunks', 'inf', '트랭크스', '미래에서 온 소년', '희망의 전사', DB, 'm', '#b9a3e0', '#3f4fa8', '#27306a', '#f2c84a',
  { name: '샤이닝 소드 어택', tg: 'dir', len: 4, dash: true, fx: 'charge', ic: 'charge',
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'taunt', dur: 6 }, { t: 'knock', n: 1 }],
    desc: '직선 4칸을 칼을 들고 달려 250%. 6초 동안 나를 노리게 하고 한 칸 밀어낸다. 썰고 나서 꼭 한 방 더 쏜다.',
    aw: { name: '버닝 어택', eff: [{ t: 'dmg', m: 3.2 }, { t: 'taunt', dur: 7 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self' }],
      desc: '직선 4칸을 달려 320%. 7초 동안 나를 노리게 하고 두 칸 밀어낸다. 내 방어가 10초 동안 30% 오른다.' } },
  'pOpnFuture', '서른 살 아래면 세고 쉰 살부터는 약하다',
  '저는 미래에서 왔습니다. 믿기 어려우시겠지만요.', '아버지... 저 잘했죠?', '타임머신에 희망이라고 써 두고 여기에 왔다',
  ['트랭크스는 미래에서 왔다. 내일 날씨를 물으면 그건 모른다고 한다.', '트랭크스는 아버지에게 칭찬을 듣고 싶다. 아버지는 팔짱만 낀다.', '트랭크스의 머리빛은 볼 때마다 다르다. 보랏빛이었다가 파란빛이었다가 한다.']);      // 틀: redg
hero('himmel', 'inf', '힘멜', '용사', '동상이 된 용사', FR, 'm', '#7ab8e8', '#f4f0e8', '#3f6fd0', '#f2c84a',
  { name: '용사의 검', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'brace',
    eff: [{ t: 'dmg', m: 2 }, { t: 'knock', n: 2 }, { t: 'taunt', dur: 6 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 10, to: 'self' }],
    desc: '칼을 뽑아 둘레 2칸 적에게 200%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 공격의 100%만큼 보호막을 두른다. 진짜 용사의 검은 못 뽑았다.',
    aw: { name: '가짜 검의 진짜 용사', eff: [{ t: 'dmg', m: 2.6 }, { t: 'knock', n: 2 }, { t: 'taunt', dur: 7 }, { t: 'buff', s: 'shd', m: 1.4, stat: 'atk', dur: 12, to: 'self' }, { t: 'gauge', v: 25, to: 'ally', r: 3 }],
      desc: '둘레 2칸 적에게 260%, 두 칸 밀어낸다. 7초 동안 나를 노리게 하고 공격의 140%만큼 보호막. 둘레 3칸 아군은 게이지 +25.' } },
  'pOpnHero', '체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '용사 힘멜이라면 그렇게 했을 거야. 아, 그게 나구나.', '꽤... 즐거운 여행이었어.', '마을마다 동상을 세워 달라고 한 까닭이 있었다',
  ['힘멜은 가는 마을마다 동상을 세워 달라고 한다. 자세를 고르는 데 반나절이 걸린다.', '힘멜은 거울을 자주 본다. 오늘도 잘생겼다고 스스로 알려 준다.', '힘멜이 꽃밭을 보여 주겠다고 했다. 약속은 오십 년 뒤에 지켜졌다.']);      // 틀: gandal

hero('minato', 'cav', '미나토', '노란 섬광', '4대 호카게', NR, 'm', '#f2d25c', '#f4f0e8', '#c8322c', '#3f6fd0',
  { name: '비뢰신', tg: 'multi', n: 4, area: 'single', fx: 'slash', ic: 'gust',
    eff: [{ t: 'dmg', m: 2 }, { t: 'status', s: 'mark', dur: 8, p: 20 }, { t: 'blink' }],
    desc: '표식 달린 칼을 던지고 적 넷 사이를 번쩍이며 옮겨 다녀 200%. 표식으로 8초 동안 피해를 20% 더 받게 한다.',
    aw: { name: '나선 섬광', eff: [{ t: 'dmg', m: 2.6, drain: 0.3 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'blink' }],
      desc: '적 넷에게 260%. 준 피해의 30%를 회복하고, 표식으로 10초 동안 피해를 25% 더 받게 한다. 눈을 깜빡이면 이미 뒤에 있다.' } },
  'pOpnFlash', '둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다',
  '적을 만나면 도망쳐라. 적들이 나를 보면 듣는 말이다.', '아들을... 믿는다.', '너무 빨라서 묘비도 뒤늦게 따라왔다',
  ['미나토는 기술 이름을 길게 짓는다. 다 말하기 전에 싸움이 끝난다.', '미나토의 칼에는 글자가 적혀 있다. 부대 곳곳에 꽂혀 있어서 발을 조심해야 한다.', '미나토는 아들 이름을 책에서 골랐다. 책을 쓴 스승이 제일 놀랐다.']);      // 틀: dpool
hero('maitogai', 'cav', '마이트 가이', '푸른 맹수', '여덟 번째 문', NR, 'm', '#22222c', '#3f8a4a', '#1f4a2a', '#e8862a',
  { name: '다이너믹 엔트리', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof',
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'knock', n: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '날아 차기로 직선 6칸을 달려 250%, 한 칸 밀어낸다. 표식으로 8초 동안 피해를 20% 더 받게 한다. 들어올 때 꼭 기술 이름을 외친다.',
    aw: { name: '밤 가이', eff: [{ t: 'dmg', m: 3.2 }, { t: 'knock', n: 2 }, { t: 'status', s: 'slow', dur: 6 }],
      desc: '붉은 김을 뿜으며 직선 6칸을 달려 320%, 두 칸 밀어내고 6초 동안 느리게 한다. 달린 길이 휜다.' } },
  'pOpnYouth', '체력이 절반 아래면 세고 90% 이상이면 약하다',
  '청춘은 지금부터다! 지면 물구나무로 마을 오백 바퀴!', '청춘은... 지지 않는다.', '엄지를 세우고 이를 반짝이며 누웠다',
  ['가이는 내기를 걸고 진다. 지면 물구나무로 마을을 돈다. 그게 하고 싶어서 진다는 말도 있다.', '가이는 남의 얼굴을 못 외운다. 평생의 맞수 얼굴만 안다.', '가이가 웃으면 이가 반짝인다. 밤길에는 등불 대신 쓴다.']);      // 틀: skat
hero('buggy', 'cav', '버기', '광대 선장', '천 냥 광대', OP, 'm', '#3f8fd8', '#c8322c', '#f4f0e8', '#f2c84a',
  { name: '바라바라 축제', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof',
    eff: [{ t: 'dmg', m: 2.4 }, { t: 'taunt', dur: 5 }, { t: 'status', s: 'slow', dur: 5 }],
    desc: '몸을 조각내 직선 6칸을 날아가 240%. 빨간 코가 눈에 띄어 5초 동안 나를 노리게 하고 5초 동안 느리게 한다.',
    aw: { name: '특제 버기 폭탄', eff: [{ t: 'dmg', m: 3.1 }, { t: 'taunt', dur: 6 }, { t: 'status', s: 'slow', dur: 7 }, { t: 'knock', n: 1 }],
      desc: '직선 6칸을 날아가 310%. 6초 동안 나를 노리게 하고 7초 동안 느리게 하며 한 칸 밀어낸다.' } },
  'pOpnClown', '세 번에 한 번은 절반만 나가고, 나머지는 조금 더 세다',
  '누가 빨간 코래! 누가 주먹코래!', '화려하게... 묻어라.', '어쩌다 보니 여기까지 올라와서 누웠다',
  ['버기는 칼에 베이지 않는다. 몸이 조각나도 다시 붙는다. 발이 없으면 못 움직이는 건 비밀이다.', '버기는 아무 일도 안 했는데 자꾸 높은 자리에 오른다. 본인이 제일 무서워한다.', '버기 앞에서 코 이야기를 하면 안 된다. 「코」로 시작하는 말도 조심한다.']);      // 틀: jjangi

hero('vegeta', 'fly', '베지터', '사이어인 왕자', '자존심의 왕자', DB, 'm', '#22222c', '#2f4fa8', '#1c3566', '#f4f0e8',
  { name: '빅뱅 어택', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'meteor', fall: { delay: 0.4 },
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'burn', dur: 6, p: 2 }],
    desc: '하늘에서 손바닥을 펴고 한 방 쏜다. 2~6칸 밖, 둘레 2칸에 220%와 화상 6초. 쏘기 전에 꼭 한마디 한다.',
    aw: { name: '파이널 플래시', eff: [{ t: 'dmg', m: 2.9 }, { t: 'status', s: 'burn', dur: 8, p: 3 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
      desc: '2~6칸 밖, 둘레 2칸에 290%와 화상 8초. 표식으로 8초 동안 피해를 20% 더 받게 한다.' } },
  'pOpnPride', '둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다',
  '나는 사이어인의 왕자다. 왕국은 없지만 왕자다.', '카카로트... 네가 일등이다.', '끝까지 이등이었고 끝까지 고개를 들었다',
  ['베지터는 상대의 힘을 숫자로 잰다. 구천이 넘으면 기계를 부순다.', '베지터는 훈련을 중력 백 배 방에서 한다. 방값은 장인어른이 낸다.', '베지터가 딱 한 번 춤을 췄다. 그 얘기를 꺼내면 그날 훈련이 세 배가 된다.']);      // 틀: toni
hero('frieza', 'fly', '프리저', '우주의 임금', '골든 프리저', DB, 'm', '#f4f0e8', '#f4f0e8', '#7a4fa8', '#c85aa8',
  { name: '데스 빔', tg: 'multi', n: 4, area: 'single', fx: 'holy', ic: 'sun',
    eff: [{ t: 'dmg', m: 1.9, type: 'magic', stat: 'atk' }, { t: 'buff', s: 'atk', p: -20, dur: 9 }],
    desc: '손가락 끝에서 빛줄기를 쏘아 적 넷에게 공격의 190%만큼 마법 피해. 겁을 먹여 공격을 9초 동안 20% 낮춘다.',
    aw: { name: '금빛 데스 빔', eff: [{ t: 'dmg', m: 2.4, type: 'magic', stat: 'atk' }, { t: 'buff', s: 'atk', p: -25, dur: 10 }, { t: 'heal', m: 0.8, to: 'ally', r: 3 }],
      desc: '적 넷에게 공격의 240%만큼 마법 피해. 공격을 10초 동안 25% 낮춘다. 오늘은 안 혼나서 둘레 3칸 아군이 조금 회복한다.' } },
  'pOpnForm', '싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다',
  '제 전투력은 오십삼만입니다. 물론 다 쓰지는 않지요.', '저는... 변신이 남았는데.', '변신을 세 번 남겨 두고 누웠다',
  ['프리저는 늘 존댓말을 쓴다. 화가 날수록 말이 고와져서 부하들이 떤다.', '프리저는 둥근 탈것에 앉아서 다닌다. 걷는 모습을 본 부하는 승진한다.', '프리저는 별을 사고판다. 집들이 선물로 별을 받은 부하가 있다.']);      // 틀: sera
hero('ochako', 'fly', '우라라카 오차코', '무중력 소녀', '우라비티', MH, 'f', '#7a4a2c', '#f4c4d0', '#22222c', '#f4f0e8',
  { name: '유성 호우', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'dive', ic: 'dive', fall: { delay: 0.4 },
    eff: [{ t: 'dmg', m: 2.3 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'shd', m: 0.6, stat: 'atk', dur: 10, to: 'ally', r: 2 }],
    desc: '띄워 둔 돌무더기를 2~6칸 밖에 떨어뜨려 둘레 2칸에 230%, 한 칸 밀어낸다. 둘레 2칸 아군에게 공격의 60%만큼 보호막.',
    aw: { name: '전부 해제', eff: [{ t: 'dmg', m: 3 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 12, to: 'ally', r: 3 }],
      desc: '둘레 2칸에 300%, 두 칸 밀어낸다. 둘레 3칸 아군에게 공격의 100%만큼 보호막. 띄운 것을 한꺼번에 놓는다.' } },
  'pOpnFloat', '둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '돈 많이 벌어서 엄마 아빠 편하게 해 드릴 거야!', '떡... 하나만 더.', '끝까지 둥둥 떠서 모두를 받쳐 주었다',
  ['오차코는 손가락 다섯 개를 다 대면 뭐든 띄운다. 그래서 새끼손가락을 늘 들고 있다.', '오차코는 너무 많이 띄우면 멀미를 한다. 싸움 뒤에는 조용히 구석으로 간다.', '오차코의 점심은 떡이다. 값이 싸고 배가 불러서다.']);      // 틀: sam

hero('jinbe', 'mar', '징베', '바다의 협객', '밀짚의 키잡이', OP, 'm', '#22222c', '#c8a04a', '#7a4a2c', '#3f8fd8',
  { name: '오천 장 기와 정권', tg: 'self', area: 'r3', side: 'enemy', fx: 'water', ic: 'wave',
    eff: [{ t: 'dmg', m: 2.1 }, { t: 'status', s: 'wet', dur: 10 }, { t: 'knock', n: 1 }],
    desc: '물방울을 주먹으로 쳐 보내 둘레 3칸 적에게 210%. 10초 동안 젖게 하고 한 칸 밀어낸다.',
    aw: { name: '무뢰관', eff: [{ t: 'dmg', m: 2.8 }, { t: 'status', s: 'wet', dur: 14 }, { t: 'status', s: 'slow', dur: 7 }, { t: 'knock', n: 2 }],
      desc: '둘레 3칸 적에게 280%. 14초 동안 젖게 하고 7초 동안 느리게 하며 두 칸 밀어낸다.' } },
  'pOpnTide', '물가에서 세고 모래 위에서 가장 약하다',
  '악! 사나이는 받은 은혜를 잊지 않는 것이다!', '남은 것을... 세는 것이다.', '고래상어의 벗, 키를 잡은 채 여기 쉰다',
  ['징베는 고래상어와 말이 통한다. 부대가 강을 건널 때는 고래상어가 온다.', '징베는 화가 나도 무릎을 꿇고 앉아서 말한다. 그게 더 무섭다.', '징베가 키를 잡으면 배가 폭포도 오른다. 타고 있던 병사들은 그날 밥을 못 먹었다.']);      // 틀: namor
hero('akainu', 'mar', '아카이누', '붉은 개', '해군 원수', OP, 'm', '#22222c', '#a8322c', '#f4f0e8', '#e8862a',
  { name: '대분화', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace',
    eff: [{ t: 'dmg', m: 2.4 }, { t: 'knock', n: 1 }, { t: 'taunt', dur: 5 }],
    desc: '끓는 돌주먹을 내질러 둘레 2칸 적에게 240%, 한 칸 밀어낸다. 5초 동안 나를 노리게 한다.',
    aw: { name: '유성 화산', eff: [{ t: 'dmg', m: 3.1 }, { t: 'knock', n: 2 }, { t: 'taunt', dur: 6 }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self' }],
      desc: '둘레 2칸 적에게 310%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 내 방어가 10초 동안 30% 오른다.' } },
  'pOpnMagma', '물가 두 칸 안에서는 가장 약하고 마른 땅에서는 조금 세다',
  '악! 정의는 한 치도 물러서지 않는 것이다!', '정의는... 식지 않는 것이다.', '끝까지 한 걸음도 물러서지 않았다',
  ['아카이누 곁에서는 물이 끓는다. 부대는 그 옆에 솥을 건다.', '아카이누는 꽃 가꾸기가 취미다. 화분이 자꾸 타서 돌만 남았다.', '아카이누와 아오키지가 열흘을 싸웠다. 섬 하나가 반은 불, 반은 얼음이 됐다.']);      // 틀: thing
hero('koby', 'mar', '코비', '울보 대령', '해군의 미래', OP, 'm', '#f08ab0', '#f4f4ee', '#2f4fa8', '#3f6fd0',
  { name: '정직한 주먹', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', ic: 'brace',
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'atk', p: 25, dur: 10, to: 'self' }],
    desc: '온 힘을 주먹 하나에 모아 둘레 2칸 적에게 220%, 한 칸 밀어낸다. 용기가 나서 내 공격이 10초 동안 25% 오른다.',
    aw: { name: '도망치지 않는 주먹', eff: [{ t: 'dmg', m: 2.9 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'atk', p: 35, dur: 12, to: 'self' }],
      desc: '둘레 2칸 적에게 290%, 두 칸 밀어낸다. 내 공격이 12초 동안 35% 오른다.' } },
  'pOpnCadet', '싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다',
  '악! 저는 해군 원수가 될 사나이인 것입니다!', '더는... 울지 않는 것입니다.', '청소부로 들어와 영웅으로 나갔다',
  ['코비는 처음에 해적선에서 걸레질을 했다. 지금도 갑판이 더러우면 몸이 먼저 움직인다.', '코비는 싸움터에서 「그만 싸우자」고 외친 적이 있다. 그 몇 초로 많은 사람이 살았다.', '코비의 스승은 주먹으로 가르친다. 코비의 머리에는 늘 혹이 하나 있다.']);      // 틀: ppopa

hero('kaido', 'pike', '카이도', '백수의 임금', '가장 센 생물', OP, 'm', '#22222c', '#7a4fa8', '#3a2a5a', '#e8c64a',
  { name: '뇌명팔괘', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn',
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'knock', n: 2 }, { t: 'gauge', v: -30 }],
    desc: '쇠몽둥이를 번개처럼 휘둘러 둘레 2칸 적에게 220%. 두 칸 밀어내고 게이지를 30 깎는다.',
    aw: { name: '승룡 화염팔괘', eff: [{ t: 'dmg', m: 2.9 }, { t: 'knock', n: 2 }, { t: 'gauge', v: -45 }, { t: 'gauge', v: 25, to: 'ally', r: 3 }],
      desc: '둘레 2칸 적에게 290%. 두 칸 밀어내고 게이지를 45 깎는다. 둘레 3칸 아군은 게이지 +25.' } },
  'pOpnBeast', '둘레 3칸에 적이 아군보다 둘 이상 많으면 세고 아군이 더 많으면 약하다',
  '일대일로 붙으면 카이도라고들 하더군. 틀린 말은 아니다.', '술이나... 한 잔 더.', '하늘섬에서 뛰어내려도 머리만 아팠다',
  ['카이도는 취하면 운다. 울다가 웃다가 화를 낸다. 부하들은 술병 수를 센다.', '카이도는 용으로 변한다. 구름을 밟고 다녀서 신발이 안 닳는다.', '카이도의 취미는 높은 데서 뛰어내리기다. 땅이 먼저 다친다.']);      // 틀: mbaku
hero('sabo', 'pike', '사보', '혁명군 참모', '불꽃 황제', OP, 'm', '#f2d25c', '#2f4fa8', '#22222c', '#f4f0e8',
  { name: '화권', tg: 'multi', n: 3, area: 'single', fx: 'fire', ic: 'mark',
    eff: [{ t: 'dmg', m: 2 }, { t: 'status', s: 'burn', dur: 6, p: 2 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '불붙은 주먹을 셋 날려 적 셋에게 200%와 화상 6초. 표식으로 8초 동안 피해를 20% 더 받게 한다. 형제에게서 이어받은 불이다.',
    aw: { name: '화염 용왕', eff: [{ t: 'dmg', m: 2.6 }, { t: 'status', s: 'burn', dur: 8, p: 3 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'knock', n: 1 }],
      desc: '적 셋에게 260%와 화상 8초. 표식으로 10초 동안 피해를 25% 더 받게 하고 한 칸 밀어낸다.' } },
  'pOpnBro', '체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '동생이 부르면 어디든 간다. 형이니까.', '루피를... 부탁한다.', '술잔 셋을 나눈 형제, 불을 이어받고 쉰다',
  ['사보는 밥을 먹다가 잠든다. 숟가락을 든 채로 잔다. 형제가 다 그렇다.', '사보는 쇠 파이프 하나로 싸운다. 좋은 칼을 줘도 파이프를 든다.', '사보는 동생 이야기가 나오면 말이 길어진다. 회의가 그래서 늦게 끝난다.']);      // 틀: gambit
hero('stark', 'pike', '슈타르크', '겁쟁이 전사', '용을 잡은 전사', FR, 'm', '#c8322c', '#a8322c', '#3a2d26', '#d8d2c4',
  { name: '섬천격', tg: 'dir', len: 5, fx: 'thunder', ic: 'bolt',
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'buff', s: 'def', p: -20, dur: 8 }, { t: 'gauge', v: 20, to: 'ally', r: 2 }],
    desc: '도끼를 내리쳐 직선 5칸에 250%. 방어를 8초 동안 20% 낮춘다. 해냈다는 얼굴에 둘레 2칸 아군은 게이지 +20.',
    aw: { name: '스승의 한 방', eff: [{ t: 'dmg', m: 3.2 }, { t: 'buff', s: 'def', p: -25, dur: 10 }, { t: 'gauge', v: 30, to: 'ally', r: 3 }],
      desc: '직선 5칸에 320%. 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +30.' } },
  'pOpnCorner', '길이 좁으면 세고 사방이 트이면 약하다',
  '무, 무섭지만 도망은 안 가. 손은 떨려도 돼.', '햄버그... 큰 걸로.', '떨리는 손으로 끝까지 맨 앞에 서 있었다',
  ['슈타르크는 용 앞에서 삼 년을 버텼다. 무서워서 못 움직인 거라고 본인은 말한다.', '슈타르크의 생일에는 아주 큰 햄버그가 나온다. 스승에게서 배운 대로다.', '슈타르크는 페른이 삐지면 싸움 때보다 더 떤다. 까닭은 늘 나중에 안다.']);      // 틀: shuri

hero('usopp', 'arc', '우솝', '저격왕', '용감한 바다의 전사', OP, 'm', '#22222c', '#7a5a2c', '#4a3520', '#f2c84a',
  { name: '필살 초록별', tg: 'multi', n: 5, area: 'single', fx: 'arrow', ic: 'volley',
    eff: [{ t: 'dmg', m: 1.6 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '새총으로 씨앗 다섯을 쏘아 적 다섯에게 160%. 표식으로 8초 동안 피해를 20% 더 받게 한다. 맞은 자리에서 풀이 자란다.',
    aw: { name: '필살 불새 별', eff: [{ t: 'dmg', m: 2 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'status', s: 'burn', dur: 6, p: 2 }],
      desc: '적 다섯에게 200%. 표식으로 10초 동안 피해를 25% 더 받게 하고 화상 6초.' } },
  'pOpnSnipe', '멀리서 쏘면 세고 적이 붙으면 약하다',
  '내게는 부하가 팔천 명 있다! 지금은 다 휴가 중이다.', '이건... 거짓말이 아니야.', '거짓말이 하나씩 참말이 된 사나이',
  ['우솝은 「섬에 들어가면 안 되는 병」에 자주 걸린다. 섬이 무서울수록 심해진다.', '우솝의 거짓말은 나중에 진짜가 된다. 그래서 요즘은 좋은 거짓말만 한다.', '우솝은 가면을 쓰면 다른 사람이 된다. 일행 가운데 둘만 진짜로 속는다.']);      // 틀: klintu
hero('krillin', 'arc', '크리링', '지구인 가운데 으뜸', '몇 번을 죽어도', DB, 'm', '#f2d6b0', '#e8862a', '#2f4fa8', '#f2d6b0',
  { name: '기원참', tg: 'dir', len: 6, fx: 'fire', ic: 'bolt',
    eff: [{ t: 'dmg', m: 2.7 }, { t: 'knock', n: 2 }],
    desc: '기로 만든 톱날 원반을 던져 직선 6칸에 270%. 두 칸 밀어낸다. 맞기만 하면 누구든 벤다.',
    aw: { name: '연속 기원참', eff: [{ t: 'dmg', m: 3.4 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: -25, dur: 10 }],
      desc: '직선 6칸에 340%. 두 칸 밀어내고 방어를 10초 동안 25% 낮춘다.' } },
  'pOpnFriend', '둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '나만 또 죽는 거 아니지? 이번엔 아니지?', '또... 나야?', '여러 번 누웠다가 여러 번 일어난 자리',
  ['크리링은 코가 없다. 그래서 고약한 냄새 공격이 안 통한다.', '크리링은 여러 번 죽었다. 이제는 저승 가는 길을 눈 감고도 안다.', '크리링의 이마에는 점이 여섯 개 있다. 머리를 기르면 아무도 못 알아본다.']);      // 틀: cyclops
hero('fern', 'arc', '페른', '프리렌의 제자', '가장 빠른 마법사', FR, 'f', '#7a4fa8', '#f4f0e8', '#22222c', '#c9d2e4',
  { name: '일반 공격 마법', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'volley',
    eff: [{ t: 'dmg', m: 1.7 }, { t: 'status', s: 'slow', dur: 6 }, { t: 'knock', n: 1 }],
    desc: '흔한 공격 마법을 쉬지 않고 쏘아 적 넷에게 170%. 6초 동안 느리게 하고 한 칸 밀어낸다. 흔한 마법인데 너무 빠르다.',
    aw: { name: '화난 페른', eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'knock', n: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
      desc: '적 넷에게 220%. 8초 동안 느리게 하고 한 칸 밀어내며 표식을 건다.' } },
  'pOpnPout', '체력이 90% 이상이면 세고 절반 아래면 약하다',
  '프리렌 님, 아침입니다. 일어나세요. 세 번째입니다.', '간식은... 남겨 두세요.', '스승을 깨우고 먹이고 챙기다가 먼저 누웠다',
  ['페른은 삐지면 볼이 부푼다. 간식을 주면 가라앉는다.', '페른은 스승을 아침마다 깨운다. 옷도 입혀 주고 머리도 빗겨 준다. 누가 스승인지 모른다.', '페른이 「엣」 하고 한 번 보면 슈타르크는 무엇을 잘못했는지부터 찾는다.']);      // 틀: kate

hero('allmight', 'cle', '올마이트', '평화의 상징', '내가 왔다', MH, 'm', '#f2d25c', '#2f4fa8', '#c8322c', '#f4f0e8',
  { name: '디트로이트 스매시', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace',
    eff: [{ t: 'dmg', m: 3.6, type: 'magic', stat: 'mix' }, { t: 'knock', n: 2 }],
    desc: '2칸 안의 적 하나에게 기공 360%. 두 칸 밀어낸다. 주먹 바람에 날씨가 바뀐다.',
    aw: { name: '유나이티드 스테이츠 스매시', eff: [{ t: 'dmg', m: 4.6, type: 'magic', stat: 'mix' }, { t: 'knock', n: 3 }, { t: 'gauge', v: -40 }],
      desc: '2칸 안의 적 하나에게 기공 460%. 세 칸 밀어내고 게이지를 40 깎는다. 남은 불씨를 다 쓴다.' } },
  'pOpnSymbol', '싸움에서 처음 쓸 때 세고 그다음부터는 약하다',
  '이제 괜찮다! 왜냐고? 내가 왔으니까!', '다음은... 네 차례다.', '웃는 얼굴로 서 있던 평화의 상징',
  ['올마이트는 늘 웃는다. 무서울수록 더 크게 웃는다고 한다.', '올마이트는 힘을 빼면 마른 아저씨가 된다. 기침을 하면 피가 나와서 다들 놀란다.', '올마이트는 가르치는 게 서툴다. 수업 때 쪽지를 몰래 본다.']);      // 틀: saita
hero('jotaro', 'cle', '쿠죠 죠타로', '별의 백금', '시간을 멈춘 사나이', JJ, 'm', '#22222c', '#2a2a4a', '#14141f', '#e8c64a',
  { name: '오라오라 러시', tg: 'multi', n: 5, area: 'single', fx: 'dark', ic: 'gust',
    eff: [{ t: 'dmg', m: 1.6, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 5 }, { t: 'blink' }],
    desc: '곁에 선 푸른 투사가 주먹을 퍼부으며 적 다섯 사이를 옮겨 다녀 기공 160%. 5초 동안 느리게 한다.',
    aw: { name: '스타 플래티나 더 월드', eff: [{ t: 'dmg', m: 2.1, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 7 }, { t: 'gauge', v: -25 }, { t: 'blink' }],
      desc: '멈춘 시간 속에서 적 다섯에게 기공 210%. 7초 동안 느리게 하고 게이지를 25 깎는다.' } },
  'pOpnStar', '둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다',
  '이거 참, 못 말리겠군.', '이거 참...', '모자를 눌러쓴 채 끝까지 말이 적었다',
  ['죠타로의 모자는 머리와 이어져 있다. 어디까지가 모자인지 아무도 모른다.', '죠타로는 돌고래를 좋아한다. 바다 이야기가 나오면 말이 조금 길어진다.', '죠타로는 「시끄러워」 한마디로 싸움을 끝낸 적이 있다. 어머니 앞에서만 안 통한다.']);      // 틀: kurt
hero('rocklee', 'cle', '록 리', '노력하는 천재', '여덟 문의 제자', NR, 'm', '#22222c', '#3f8a4a', '#1f4a2a', '#e8862a',
  { name: '겉연꽃', tg: 'multi', n: 3, area: 'single', fx: 'fist', ic: 'gust',
    eff: [{ t: 'dmg', m: 2, type: 'magic', stat: 'mix' }, { t: 'buff', s: 'def', p: -20, dur: 8 }, { t: 'blink' }],
    desc: '붕대를 풀어 적 셋을 차례로 차올려 기공 200%. 방어를 8초 동안 20% 낮춘다. 발목의 추는 미리 풀었다.',
    aw: { name: '속연꽃', eff: [{ t: 'dmg', m: 2.6, type: 'magic', stat: 'mix' }, { t: 'buff', s: 'def', p: -25, dur: 10 }, { t: 'gauge', v: 20, to: 'ally', r: 3 }, { t: 'blink' }],
      desc: '문을 열고 적 셋에게 기공 260%. 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +20.' } },
  'pOpnEffort', '싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다',
  '노력으로 천재를 이깁니다! 못 하면 팔 굽혀 펴기 오백 번!', '약속은... 지켰습니다.', '술 한 모금에 가장 셌던 노력의 천재',
  ['록 리의 발목에는 추가 달려 있다. 풀어서 떨어뜨리면 땅이 꺼진다.', '록 리는 술을 마시면 안 된다. 한 모금에 집 한 채가 부서진다.', '록 리는 인술을 하나도 못 쓴다. 그래서 남들이 자는 동안에도 발차기를 한다.']);      // 틀: beast

hero('tsunade', 'mon', '츠나데', '전설의 봉', '5대 호카게', NR, 'f', '#f2d9a0', '#7ab87a', '#3f6a4a', '#c9d2e4',
  { name: '백호의 술', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp',
    eff: [{ t: 'heal', m: 1.5 }, { t: 'cleanse' }, { t: 'gauge', v: 20 }],
    desc: '이마의 무늬를 풀고 민달팽이를 부른다. 모든 아군을 마공의 150%만큼 회복하고 상태 이상을 풀고 게이지 +20.',
    aw: { name: '창조 재생', eff: [{ t: 'heal', m: 2 }, { t: 'cleanse' }, { t: 'gauge', v: 35 }, { t: 'buff', s: 'shd', m: 0.5, dur: 10 }],
      desc: '모든 아군을 마공의 200%만큼 회복하고 상태 이상을 푼다. 게이지 +35, 마공의 50%만큼 보호막.' } },
  'pOpnBet', '열 번에 네 번은 훨씬 세고, 나머지는 조금 약하다',
  '내기할까? 내가 걸면 꼭 반대로 되거든.', '이번 판은... 내가 땄다.', '내기는 다 잃고 사람은 다 살렸다',
  ['츠나데는 노름에서 늘 진다. 어쩌다 따면 나쁜 일이 생길 조짐이라 부대가 긴장한다.', '츠나데는 손가락 하나로 땅을 가른다. 빚쟁이들은 그래서 멀리서 부른다.', '츠나데는 피를 무서워한 적이 있다. 의사가 그러면 곤란해서 고쳤다.']);      // 틀: doraeng
hero('brook', 'mon', '브룩', '뼈만 남은 음악가', '영혼의 임금', OP, 'm', '#22222c', '#22222c', '#14141f', '#f2c84a',
  { name: '빙크스의 술', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'horn',
    eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12 }, { t: 'gauge', v: 25 }, { t: 'cleanse' }],
    desc: '바이올린으로 옛 노래를 켠다. 모든 아군의 공격이 12초 동안 20% 오르고 게이지 +25, 상태 이상을 푼다.',
    aw: { name: '새로운 세계', eff: [{ t: 'buff', s: 'atk', p: 25, dur: 14 }, { t: 'gauge', v: 35 }, { t: 'cleanse' }, { t: 'heal', m: 1.2 }],
      desc: '모든 아군의 공격이 14초 동안 25% 오르고 게이지 +35, 상태 이상을 푼다. 마공의 120%만큼 회복.' } },
  'pOpnBones', '쉰 살부터 세고 서른 살 아래면 약하다',
  '눈이 번쩍 뜨이네요. 저는 눈이 없지만요! 요호호호!', '약속... 지키러 갑니다.', '한 번 죽어 뼈만 남았고 또 죽어 노래만 남았다',
  ['브룩은 한 번 죽었다가 돌아왔다. 돌아와 보니 뼈만 남아 있었다. 머리카락은 남았다.', '브룩은 농담 끝에 꼭 「뼈뿐이지만요」를 붙인다. 부대는 이제 박자를 맞춰 준다.', '브룩은 우유를 마시면 금이 간 뼈가 붙는다. 보급 목록에 우유가 생겼다.']);      // 틀: peggy
hero('king', 'mon', '킹', '지상 최강의 사나이', '킹 엔진', PM, 'm', '#e8d08a', '#22222c', '#3a3a48', '#c9d2e4',
  { name: '킹 엔진', tg: 'self', area: 'all', side: 'ally', fx: 'holy', ic: 'horn',
    eff: [{ t: 'heal', m: 1.3 }, { t: 'gauge', v: 30 }, { t: 'buff', s: 'atk', p: 15, dur: 10 }],
    desc: '가슴에서 쿵쿵 소리가 울린다. 든든해진 모든 아군을 마공의 130%만큼 회복하고 게이지 +30, 공격이 10초 동안 15% 오른다. 사실은 겁이 나서 뛰는 심장 소리다.',
    aw: { name: '연옥무쌍폭열파동포', eff: [{ t: 'heal', m: 1.8 }, { t: 'cleanse' }, { t: 'gauge', v: 40 }, { t: 'buff', s: 'atk', p: 20, dur: 12 }],
      desc: '이름만 외친다. 모든 아군을 마공의 180%만큼 회복하고 상태 이상을 푼다. 게이지 +40, 공격이 12초 동안 20% 오른다.' } },
  'pOpnBluff', '싸움에서 처음 쓸 때 세고 그다음부터는 약하다',
  '...쿵쿵쿵쿵. 지금 가면 봐주겠다.', '게임... 저장 안 했는데.', '한 번도 싸우지 않고 가장 센 사나이로 남았다',
  ['킹은 한 번도 싸운 적이 없다. 서 있기만 했는데 적이 달아났다.', '킹이 진짜로 센 곳은 오락기 앞이다. 사이타마는 거기서 한 판도 못 이겼다.', '킹의 눈가 흉터는 멋있어 보인다. 어쩌다 생겼는지는 말을 안 한다.']);      // 틀: profx

hero('frieren', 'mag', '프리렌', '장송의 프리렌', '천 년을 산 마법사', FR, 'f', '#eef0f4', '#f4f0e8', '#3a3a48', '#e8c64a',
  { name: '졸트라크', tg: 'enemy', rng: [1, 4], fx: 'holy', ic: 'sun',
    eff: [{ t: 'dmg', m: 3.8, type: 'magic' }, { t: 'knock', n: 2 }],
    desc: '4칸 안의 적 하나에게 마법 380%. 두 칸 밀어낸다. 옛날에는 무서운 마법이었는데 이제는 누구나 쓴다.',
    aw: { name: '숨겨 둔 마력', eff: [{ t: 'dmg', m: 4.8, type: 'magic' }, { t: 'knock', n: 3 }, { t: 'gauge', v: -40 }],
      desc: '4칸 안의 적 하나에게 마법 480%. 세 칸 밀어내고 게이지를 40 깎는다. 천 년 동안 숨긴 마력을 다 보여 준다.' } },
  'pOpnElf', '쉰 살부터 세고 서른 살 아래면 약하다',
  '고작 십 년 함께 걸었는데, 왜 이렇게 눈물이 날까.', '사람을... 더 알고 싶었어.', '쓸모없는 마법을 모으며 천 년을 걸었다',
  ['프리렌은 보물 상자를 보면 꼭 연다. 상자가 괴물이면 다리만 남기고 물려 있다.', '프리렌은 쓸모없는 마법을 모은다. 옷의 얼룩을 지우는 마법을 받고 용을 잡아 줬다.', '프리렌에게 「조금만」은 십 년쯤이다. 약속 시간을 잡을 때 조심해야 한다.']);      // 틀: sentry
hero('law', 'mag', '트라팔가 로', '죽음의 외과의', '하트의 선장', OP, 'm', '#22222c', '#22222c', '#14141f', '#f2d24a',
  { name: '룸', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', fall: { delay: 0.4 },
    eff: [{ t: 'dmg', m: 1.9, type: 'magic' }, { t: 'status', s: 'slow', dur: 9 }, { t: 'gauge', v: -30 }],
    desc: '6칸 안에 푸른 막을 펴고 그 안을 뒤섞는다. 둘레 2칸에 마법 190%, 9초 동안 느리게 하고 게이지를 30 깎는다.',
    aw: { name: '샴블즈', eff: [{ t: 'dmg', m: 2.6, type: 'magic' }, { t: 'status', s: 'slow', dur: 12 }, { t: 'gauge', v: -45 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
      desc: '6칸 안, 둘레 2칸에 마법 260%. 12초 동안 느리게 하고 게이지를 45 깎으며 표식을 건다.' } },
  'pOpnRoom', '둘레 3칸에 적이 넷 이상이면 세고 하나뿐이면 약하다',
  '나한테 이래라저래라 하지 마. 그리고 빵은 싫다.', '코라 씨... 나 자유야.', '남의 심장은 많이 꺼냈고 제 마음은 못 숨겼다',
  ['로는 빵을 싫어한다. 주먹밥 속에 매실이 들어 있어도 화낸다.', '로의 방 안에서는 몸이 조각나도 안 아프다. 다시 붙일 때 순서가 가끔 바뀐다.', '로는 동맹을 맺었다. 그 뒤로 계획대로 된 일이 하나도 없다.']);      // 틀: reed
hero('shoto', 'mag', '토도로키 쇼토', '반은 얼음 반은 불', '반반 소년', MH, 'm', '#f4f0e8', '#2f4fa8', '#1c3566', '#c9d2e4',
  { name: '천공 빙벽', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'frost', ic: 'gust', fall: { delay: 0.5 },
    eff: [{ t: 'dmg', m: 2.1, type: 'magic' }, { t: 'status', s: 'slow', dur: 9 }, { t: 'gauge', v: -25 }],
    desc: '오른발로 땅을 밟아 6칸 안에 얼음 산을 세운다. 둘레 2칸에 마법 210%, 9초 동안 느리게 하고 게이지를 25 깎는다.',
    aw: { name: '팽랭열파', eff: [{ t: 'dmg', m: 2.8, type: 'magic' }, { t: 'status', s: 'slow', dur: 12 }, { t: 'gauge', v: -40 }, { t: 'knock', n: 1 }],
      desc: '얼린 공기를 불로 터뜨려 6칸 안, 둘레 2칸에 마법 280%. 12초 동안 느리게 하고 게이지를 40 깎고 한 칸 밀어낸다.' } },
  'pOpnHalf', '체력이 90% 이상이면 세고 절반 아래면 약하다',
  '내 힘이야. 아버지 것이 아니라.', '메밀국수는... 차게.', '반은 차고 반은 뜨거웠고 다 그의 것이었다',
  ['쇼토의 머리는 반은 희고 반은 붉다. 이발사는 값을 두 번 받을지 고민한다.', '쇼토는 찬 메밀국수만 먹는다. 미지근해지면 오른손으로 다시 식힌다.', '쇼토 곁에 있으면 여름에 시원하고 겨울에 따뜻하다. 자리 다툼이 난다.']);      // 틀: elssa

hero('light', 'sha', '야가미 라이토', '새 세계의 신', '키라', DN, 'm', '#a8703c', '#b89a6a', '#3a2d26', '#c8322c',
  { name: '데스노트', tg: 'enemy', rng: [1, 5], fx: 'dark', ic: 'drain',
    eff: [{ t: 'dmg', m: 3.4, type: 'magic' }, { t: 'gauge', v: -60 }, { t: 'status', s: 'slow', dur: 8 }],
    desc: '검은 공책에 이름을 적는다. 5칸 안의 적 하나에게 마법 340%, 게이지를 60 깎고 8초 동안 느리게 한다. 사십 초를 센다.',
    aw: { name: '계획대로', eff: [{ t: 'dmg', m: 4.2, type: 'magic', drain: 0.3 }, { t: 'gauge', v: -80 }, { t: 'buff', s: 'atk', p: -30, dur: 10 }],
      desc: '5칸 안의 적 하나에게 마법 420%. 준 피해의 30%를 회복하고, 게이지를 80 깎고 공격을 10초 동안 30% 낮춘다.' } },
  'pOpnForty', '싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다',
  '계획대로다. 감자 과자를 집어서... 먹는다!', '아직... 사십 초가.', '공책에 마지막으로 적힌 이름',
  ['라이토는 시험에서 늘 일등이다. 공책 정리를 잘한다고 다들 부러워한다.', '라이토는 감자 과자를 아주 비장하게 먹는다. 봉지 안에 뭐가 있는지는 묻지 않는다.', '라이토의 곁에는 사과를 달라는 무언가가 떠 있다. 다른 사람 눈에는 안 보인다.']);      // 틀: beida
hero('dio', 'sha', '디오', '악의 구원자', '세계를 쥔 사나이', JJ, 'm', '#f2d25c', '#e8c64a', '#22222c', '#3f8a4a',
  { name: '더 월드', tg: 'self', area: 'r3', side: 'enemy', fx: 'dark', ic: 'drain',
    eff: [{ t: 'dmg', m: 2, type: 'magic' }, { t: 'gauge', v: -40 }],
    desc: '시간을 멈춘다. 멈춘 사이에 둘레 3칸 적에게 마법 200%, 게이지를 40 깎는다. 그리고 시간은 움직인다.',
    aw: { name: '로드 롤러다', eff: [{ t: 'dmg', m: 2.6, type: 'magic' }, { t: 'gauge', v: -55 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
      desc: '멈춘 시간 속에서 둘레 3칸 적에게 마법 260%, 게이지를 55 깎는다. 표식으로 8초 동안 피해를 20% 더 받게 한다.' } },
  'pOpnWorld', '둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다',
  '네가 지금까지 먹은 빵의 개수를 기억하나?', '이 디오가... 이 디오가!', '시간을 멈췄지만 끝은 멈추지 못했다',
  ['디오는 「소용없다」를 한 번만 말하는 법이 없다. 숨이 찰 때까지 말한다.', '디오는 낮에 못 나간다. 낮 싸움에는 양산 든 부하가 따라온다.', '디오는 높은 곳에서 내려다보기를 좋아한다. 그래서 늘 계단 위에 서 있다.']);      // 틀: tanosu
hero('madara', 'sha', '우치하 마다라', '전설의 우치하', '여섯 길의 마다라', NR, 'm', '#22222c', '#a8322c', '#5a1c1c', '#22222c',
  { name: '천애진성', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'dark', ic: 'drain', fall: { delay: 0.6 },
    eff: [{ t: 'dmg', m: 2.4, type: 'magic' }, { t: 'gauge', v: -40 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '하늘에서 큰 별똥을 불러 6칸 안에 떨어뜨린다. 둘레 2칸에 마법 240%, 게이지를 40 깎고 표식으로 8초 동안 피해를 20% 더 받게 한다.',
    aw: { name: '두 번째 별', eff: [{ t: 'dmg', m: 3.1, type: 'magic' }, { t: 'gauge', v: -55 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'status', s: 'slow', dur: 8 }],
      desc: '6칸 안, 둘레 2칸에 마법 310%. 게이지를 55 깎고 표식을 걸며 8초 동안 느리게 한다. 하나를 막으면 하나가 더 온다.' } },
  'pOpnDance', '둘레 3칸에 적이 아군보다 둘 이상 많으면 세고 아군이 더 많으면 약하다',
  '춤출 줄 아는가? 그럼 춤춰 보아라.', '이것도... 꿈이었나.', '온 세상을 재우려다 저 혼자 잠들었다',
  ['마다라는 팔짱을 끼고 높은 바위에 선다. 내려올 때를 생각하고 올라간 적은 없다.', '마다라는 평생의 맞수 이야기만 나오면 말이 많아진다. 그 사람 얼굴도 가슴에 달고 다닌다.', '마다라는 별똥을 하나 막아 낸 적들에게 물었다. 「두 번째는 어쩔 테냐.」']);      // 틀: doom
DS.WI_OPN_IDS = list.map(function (w) { return w.id; });
DS.WI_PARODY_IDS = (DS.WI_PARODY_IDS || []).concat(DS.WI_OPN_IDS);
DS.WI_LIST = DS.WI_LIST.concat(list);
list.forEach(function (w) { DS.WI[w.id] = w; });
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var list = [], CON = DS.WI_PARODY_CON = DS.WI_PARODY_CON || {};
function mood(base, up, down) {
  return function (sim, u, t) {
    var C = DS.WI_CON || {}, f = C[base] || C.none, r = (f ? f(sim, u, t) : null) || [1, ''], k = r[0];
    return [k, k > 1 ? up : k < 1 ? down : ''];
  };
}
CON.pJjkGuard = mood('hurtAllies', '지킬 사람이 있다', '지킬 사람이 없다');
CON.pJjkCalm = mood('alone', '혼자라 조용하다', '다들 말을 건다');
CON.pJjkFlame = mood('hpLow', '마음을 불태운다', '아직 도시락을 먹는 중');
CON.pJjkSleep = mood('prophecy', '잠들었다', '깨어 있다');
CON.pJjkCat = mood('first', '아직 눈에 안 잡혔다', '눈에 익었다');
CON.pJjkCord = mood('hpLow', '줄을 당겼다', '아직 멀쩡하다');
CON.pJjkScarf = mood('hurtAllies', '지킬 사람이 다쳤다', '다들 멀쩡하다');
CON.pJjkKid = mood('young', '어려도 얕보지 마라', '이제 꼬마 소리를 안 듣는다');
CON.pJjkRain = mood('nowater', '바싹 말랐다', '비 오는 날은 무능하다');
CON.pJjkArmor = mood('hpHigh', '갑옷이 멀쩡하다', '갑옷에 금이 갔다');
CON.pJjkBrother = mood('allies', '브라더가 곁에 있다', '브라더가 없다');
CON.pJjkBamboo = mood('forest', '대나무 숲이 가깝다', '숲이 멀다');
CON.pJjkPride = mood('hpHigh', '긍지에 흠이 없다', '목도리가 더러워졌다');
CON.pJjkShort = mood('young', '아직 자라는 중이다', '이제 작다는 말을 안 듣는다');
CON.pJjkCharge = mood('allies', '병사들이 듣고 있다', '외칠 사람이 없다');
CON.pJjkNail = mood('duel', '한 놈만 박는다', '박을 데가 너무 많다');
CON.pJjkFox = mood('time', '준비가 끝났다', '아직 머리를 묶는 중');
CON.pJjkWord = mood('far', '멀리까지 들린다', '목이 쉬었다');
CON.pJjkStrong = mood('boss', '강한 자를 만났다', '약한 자는 싫다');
CON.pJjkFamily = mood('hurtAllies', '식구가 다쳤다', '다들 멀쩡하다');
CON.pJjkGuest = mood('first', '아직 안 들켰다', '손님이 눈치챘다');
CON.pJjkSmile = mood('elder', '천 년의 손길', '아직 햇병아리');
CON.pJjkPeanut = mood('young', '와쿠와쿠', '다 커 버렸다');
CON.pJjkDoctor = mood('allies', '친구들이 곁에 있다', '혼자서는 허세뿐');
CON.pJjkShadow = mood('hpLow', '목숨을 건다', '아직 몸을 사린다');
CON.pJjkVolcano = mood('foes', '태울 것이 많다', '태울 것이 없다');
CON.pJjkDance = mood('far', '멀리서 춤춘다', '너무 가깝다');
CON.pJjkRule = mood('boss', '흥미로운 상대', '시시한 상대');
CON.pJjkSoul = mood('time', '혼의 꼴을 알았다', '아직 배우는 중');
CON.pJjkFruit = mood('duel', '맛있는 열매 하나', '풋열매가 너무 많다');
function hero(id, cls, n, t, at, set, sex, hair, a, A, b, sk, weakness, d, q, lw, ep, an) {
  var key = 'par' + id;
  sk.fl = q;
  list.push({ id: id, cls: cls, n: n, t: t, at: at, era: { rg: '어느 채널', age: '만화책 시절', set: [set] },
    look: { hat: key, back: key, prop: key, front: key, sx: sex, hair: hair, px: a,
      pal: { a: a, A: A, b: b, q: a, Q: A, m: '#d8d2c4' } },
    sk: sk, con: { k: weakness, d: d }, q: q, lw: lw, ep: ep, an: an });
}
var JK = '주술 고등', CS = '악마 사냥꾼', SF = '위장 가족', KM = '귀살대', HH = '헌터 협회', BL = '호정 13대', AT = '조사병단', FA = '연금술사 형제';

hero('ichigo', 'inf', '쿠로사키 이치고', '대행 사신', '검은 초승달', BL, 'm', '#f08a2a', '#22222c', '#14141f', '#f4f0e8',
  { name: '월아천충', tg: 'dir', len: 5, fx: 'slash', ic: 'brace',
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'taunt', dur: 5 }, { t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 10, to: 'ally', r: 2 }],
    desc: '칼끝에서 초승달 꼴 칼바람을 날려 직선 5칸에 220%. 5초 동안 나를 노리게 하고, 둘레 2칸 아군에게 공격의 80%만큼 보호막.',
    aw: { name: '검은 월아천충', eff: [{ t: 'dmg', m: 2.8 }, { t: 'taunt', dur: 6 }, { t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 12, to: 'ally', r: 3 }],
      desc: '직선 5칸에 280%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 120%만큼 보호막.' } },
  'pJjkGuard', '체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '지키고 싶으니까 지키는 거야. 그게 다야.', '아직... 지킬 게 남았는데.', '머리빛 때문에 불량배로 오해받던 사신',
  ['이치고는 귀신이 보인다. 어릴 때는 산 사람과 구분을 못 해서 인사를 두 번씩 했다.', '이치고의 칼은 제 키만 하다. 붕대로 감아서 메고 다닌다. 칼집은 없다.', '이치고의 아버지는 아침마다 날아 차기로 깨운다. 이치고는 이제 자면서도 피한다.']);      // 틀: stibu
hero('giyu', 'inf', '토미오카 기유', '물의 기둥', '반반 겉옷의 검사', KM, 'm', '#22222c', '#8a2a3a', '#22222c', '#d8c04a',
  { name: '십일형 잔잔한 물결', tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', ic: 'skewer',
    eff: [{ t: 'dmg', m: 2.6, drain: 0.3 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '칼이 닿는 곳이 고요해진다. 둘레 적에게 260%. 준 피해의 30%를 회복하고, 표식으로 8초 동안 피해를 20% 더 받게 한다.',
    aw: { name: '십형 생생유전', eff: [{ t: 'dmg', m: 3.3, drain: 0.4 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'buff', s: 'atk', p: 20, dur: 10, to: 'self' }],
      desc: '물의 용을 두르고 둘레 적에게 330%. 준 피해의 40%를 회복하고 표식을 건다. 내 공격이 10초 동안 20% 오른다.' } },
  'pJjkCalm', '둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다',
  '나는 미움받고 있지 않아.', '연어 무 조림... 한 그릇만.', '말수가 적어 오해만 남기고 간 물의 기둥',
  ['기유는 자기가 미움받는 줄 모른다. 알려 주면 그렇지 않다고 한다.', '기유는 연어 무 조림을 먹을 때만 웃는다. 그 얼굴을 본 사람은 다들 놀라서 달아났다.', '기유의 겉옷은 반쪽씩 무늬가 다르다. 두 사람의 옷을 이어 붙인 것이다.']);      // 틀: wolvie
hero('rengoku', 'inf', '렌고쿠 쿄쥬로', '불꽃의 기둥', '아무도 죽게 두지 않는', KM, 'm', '#f2c84a', '#22222c', '#c8322c', '#f4f0e8',
  { name: '구형 연옥', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'brace',
    eff: [{ t: 'dmg', m: 2 }, { t: 'knock', n: 2 }, { t: 'taunt', dur: 6 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 10, to: 'self' }],
    desc: '불길을 두르고 크게 베어 둘레 2칸 적에게 200%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 공격의 100%만큼 보호막을 두른다.',
    aw: { name: '마음을 불태워라', eff: [{ t: 'dmg', m: 2.6 }, { t: 'knock', n: 2 }, { t: 'taunt', dur: 7 }, { t: 'buff', s: 'shd', m: 1.4, stat: 'atk', dur: 12, to: 'self' }, { t: 'gauge', v: 25, to: 'ally', r: 3 }],
      desc: '둘레 2칸 적에게 260%, 두 칸 밀어낸다. 7초 동안 나를 노리게 하고 공격의 140%만큼 보호막. 둘레 3칸 아군은 게이지 +25.' } },
  'pJjkFlame', '체력이 절반 아래면 세고 90% 이상이면 약하다',
  '맛있다! 맛있다! 맛있다!', '가슴을 펴고... 살아라.', '도시락 열한 개를 비우고 이백 명을 지켰다',
  ['렌고쿠는 밥을 먹으면서 한 입마다 「맛있다」고 외친다. 식당이 조용해진다.', '렌고쿠는 눈을 깜빡이지 않고 말한다. 어디를 보는지 아무도 모른다.', '렌고쿠가 지킨 기차에서는 한 사람도 다치지 않았다. 손님 이백 명이 다 내렸다.']);      // 틀: gandal

hero('zenitsu', 'cav', '젠이츠', '울보 검사', '번개의 호흡', KM, 'm', '#f2c84a', '#f2c84a', '#e8862a', '#f4f0e8',
  { name: '벽력일섬', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'hoof',
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'knock', n: 2 }],
    desc: '잠든 채로 번개가 되어 직선 5칸에 250%. 두 칸 밀어낸다. 이 기술 하나만 판다.',
    aw: { name: '벽력일섬 육연', eff: [{ t: 'dmg', m: 3.2 }, { t: 'knock', n: 2 }, { t: 'status', s: 'slow', dur: 7 }],
      desc: '직선 5칸에 320%. 두 칸 밀어내고 7초 동안 느리게 한다.' } },
  'pJjkSleep', '열 번에 네 번은 훨씬 세고, 나머지는 조금 약하다',
  '나 죽어! 진짜 죽는다고! 살려 줘!', '나... 잘했지?', '깨어서는 울고 잠들어서는 번개였다',
  ['젠이츠는 무서우면 기절한다. 기절하면 세진다. 그래서 다들 무서운 이야기를 해 준다.', '젠이츠는 귀가 아주 밝다. 남의 심장 소리로 거짓말을 안다.', '젠이츠의 머리는 벼락을 맞고 노랗게 됐다. 나무에 올라가 있다가 그랬다.']);      // 틀: cassie
hero('yoruichi', 'cav', '시호인 요루이치', '순신', '번개 고양이', BL, 'f', '#5a3a8a', '#e8862a', '#22222c', '#f2c84a',
  { name: '순홍', tg: 'multi', n: 4, area: 'single', fx: 'slash', ic: 'gust',
    eff: [{ t: 'dmg', m: 2 }, { t: 'status', s: 'mark', dur: 8, p: 20 }, { t: 'blink' }],
    desc: '번개를 두르고 적 넷 사이를 번쩍이며 옮겨 다녀 200%. 표식으로 8초 동안 피해를 20% 더 받게 한다.',
    aw: { name: '순홍 뇌신전형', eff: [{ t: 'dmg', m: 2.6, drain: 0.3 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'blink' }],
      desc: '적 넷에게 260%. 준 피해의 30%를 회복하고, 표식으로 10초 동안 피해를 25% 더 받게 한다.' } },
  'pJjkCat', '싸움에서 처음 쓸 때 세고 그다음부터는 약하다',
  '따라올 수 있으면 따라와 보렴.', '우유... 한 접시만.', '검은 고양이로 와서 번개로 갔다',
  ['요루이치는 검은 고양이로 변한다. 고양이일 때는 아저씨 목소리가 난다.', '요루이치와 술래잡기를 하면 끝나지 않는다. 백 년 동안 못 잡은 사람도 있다.', '요루이치는 고양이에서 돌아올 때 옷 생각을 안 한다. 다들 급히 뒤돌아선다.']);      // 틀: dpool
hero('denji', 'cav', '덴지', '전기톱 사나이', '악마가 무서워하는 악마', CS, 'm', '#e8c86a', '#f4f0e8', '#22222c', '#e8862a',
  { name: '전기톱 돌진', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'charge',
    eff: [{ t: 'dmg', m: 2.4 }, { t: 'taunt', dur: 5 }, { t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 10, to: 'self' }],
    desc: '가슴의 줄을 당기고 직선 5칸을 달려 240%. 5초 동안 나를 노리게 하고 공격의 80%만큼 보호막을 두른다.',
    aw: { name: '피만 있으면 된다', eff: [{ t: 'dmg', m: 3.1 }, { t: 'taunt', dur: 6 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 12, to: 'self' }],
      desc: '직선 5칸을 달려 310%, 한 칸 밀어낸다. 6초 동안 나를 노리게 하고 공격의 120%만큼 보호막.' } },
  'pJjkCord', '체력이 절반 아래면 세고 90% 이상이면 약하다',
  '잼 바른 빵이면 돼. 그게 내 꿈이야.', '포치타... 빵 맛있었지.', '꿈은 작았고 톱날은 시끄러웠다',
  ['덴지의 꿈은 식빵에 잼을 발라 먹는 것이다. 이루고 나서 다음 꿈을 못 정했다.', '덴지의 가슴에는 줄이 달려 있다. 당기면 시동이 걸린다. 겨울에는 잘 안 걸린다.', '덴지는 개를 좋아한다. 그 개가 지금 심장 노릇을 한다.']);      // 틀: walker

hero('mikasa', 'fly', '미카사', '붉은 목도리', '병사 백 명 몫', AT, 'f', '#22222c', '#c8a878', '#4a6b52', '#c8322c',
  { name: '입체 기동 연속 베기', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'gust',
    eff: [{ t: 'dmg', m: 1.7 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'gauge', v: 20, to: 'ally', r: 3 }],
    desc: '줄을 쏘아 적 넷의 뒷덜미를 베어 170%. 표식으로 10초 동안 피해를 25% 더 받게 한다. 둘레 3칸 아군은 게이지 +20.',
    aw: { name: '아커만의 힘', eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'mark', dur: 12, p: 30 }, { t: 'gauge', v: 30, to: 'ally', r: 3 }, { t: 'blink' }],
      desc: '적 넷에게 220%. 표식으로 12초 동안 피해를 30% 더 받게 한다. 둘레 3칸 아군은 게이지 +30. 나는 자리를 옮긴다.' } },
  'pJjkScarf', '체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '세상은 잔혹해. 그래도 아주 아름다워.', '목도리... 고마웠어.', '목도리를 끝까지 풀지 않았다',
  ['미카사는 병사 백 명 몫을 한다. 밥은 한 사람 몫만 먹는다.', '미카사의 목도리는 어릴 때 받은 것이다. 여름에도 두른다. 아무도 덥냐고 묻지 않는다.', '미카사는 누가 다쳤다는 말을 들으면 벽을 넘어온다. 문이 있어도 넘어온다.']);      // 틀: joaquin
hero('hitsugaya', 'fly', '히츠가야 토시로', '얼음 용의 주인', '하늘을 얼리는 소년', BL, 'm', '#f4f0e8', '#22222c', '#f4f0e8', '#3fb0c0',
  { name: '빙륜환', tg: 'multi', n: 4, area: 'single', fx: 'holy', ic: 'sun',
    eff: [{ t: 'dmg', m: 1.9, type: 'magic', stat: 'atk' }, { t: 'buff', s: 'atk', p: -20, dur: 9 }],
    desc: '얼음 용을 풀어 적 넷에게 공격의 190%만큼 마법 피해. 얼려서 공격을 9초 동안 20% 낮춘다.',
    aw: { name: '대홍련빙륜환', eff: [{ t: 'dmg', m: 2.4, type: 'magic', stat: 'atk' }, { t: 'buff', s: 'atk', p: -25, dur: 10 }, { t: 'heal', m: 0.8, to: 'ally', r: 3 }],
      desc: '적 넷에게 공격의 240%만큼 마법 피해. 공격을 10초 동안 25% 낮춘다. 시원해져서 둘레 3칸 아군이 조금 회복한다.' } },
  'pJjkKid', '서른 살 아래면 세고 쉰 살부터는 약하다',
  '꼬마가 아니다. 다시 불러라.', '수박... 차게 해 뒀는데.', '키는 작았고 얼음 용은 하늘을 덮었다',
  ['히츠가야는 꼬마라고 부르면 둘레가 언다. 여름에는 일부러 부르는 병사가 있다.', '히츠가야는 수박을 좋아한다. 직접 얼려 먹어서 늘 차다.', '히츠가야는 낮잠을 자야 큰다는 말을 듣고 몰래 낮잠을 잔다. 아직은 소식이 없다.']);      // 틀: sera
hero('mustang', 'fly', '로이 머스탱', '불꽃의 연금술사', '비 오는 날만 빼고', FA, 'm', '#22222c', '#2f4fa8', '#1c3566', '#f4f0e8',
  { name: '불꽃의 연성', tg: 'self', area: 'r3', side: 'enemy', fx: 'fire', ic: 'sun',
    eff: [{ t: 'dmg', m: 2, type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 8, p: 3 }],
    desc: '장갑 낀 손가락을 튕겨 둘레 3칸 적에게 공격의 200%만큼 마법 피해와 화상 8초.',
    aw: { name: '대령의 불꽃', eff: [{ t: 'dmg', m: 2.7, type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 10, p: 4 }, { t: 'knock', n: 1 }],
      desc: '둘레 3칸 적에게 공격의 270%만큼 마법 피해와 화상 10초. 한 칸 밀어낸다.' } },
  'pJjkRain', '물가 두 칸 안에서는 가장 약하고 마른 땅에서는 조금 세다',
  '비 오는 날은 무능하다고? 누가 그래.', '오늘은... 비가 오는군.', '손가락 하나로 싸웠고 비 오는 날은 쉬었다',
  ['머스탱은 손가락을 튕겨 불을 낸다. 장갑이 젖으면 그냥 손가락 튕기는 아저씨다.', '머스탱은 서류를 쌓아 두고 낮잠을 잔다. 부관이 총을 꺼내면 일어난다.', '머스탱의 꿈은 높은 자리에 올라 제복을 바꾸는 것이다. 어떻게 바꿀지는 묻지 않는 게 좋다.']);      // 틀: johnny

hero('alphonse', 'mar', '알폰스 엘릭', '갑옷 동생', '속이 빈 갑옷', FA, 'm', '#9aa4b8', '#9aa4b8', '#5a6478', '#f4f0e8',
  { name: '갑옷 주먹', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace',
    eff: [{ t: 'dmg', m: 2.4 }, { t: 'knock', n: 1 }, { t: 'taunt', dur: 5 }],
    desc: '속이 빈 갑옷으로 들이받고 주먹을 휘둘러 둘레 2칸 적에게 240%, 한 칸 밀어낸다. 5초 동안 나를 노리게 한다.',
    aw: { name: '피로 쓴 연성진', eff: [{ t: 'dmg', m: 3.1 }, { t: 'knock', n: 2 }, { t: 'taunt', dur: 6 }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self' }],
      desc: '둘레 2칸 적에게 310%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 내 방어가 10초 동안 30% 오른다.' } },
  'pJjkArmor', '체력이 90% 이상이면 세고 절반 아래면 약하다',
  '악! 제가 동생인 것입니다! 형은 저쪽인 것입니다!', '고양이를... 부탁하는 것입니다.', '갑옷 속에는 고양이만 들어 있었다',
  ['알폰스는 길에서 고양이를 주워 갑옷 속에 넣는다. 걸을 때 야옹 소리가 난다.', '알폰스는 형보다 훨씬 크다. 다들 알폰스를 형으로 안다. 형은 그때마다 화낸다.', '알폰스는 잠을 못 잔다. 밤새 부대의 불침번을 혼자 선다.']);      // 틀: thing
hero('todo', 'mar', '토도 아오이', '손뼉 치는 사나이', '영원한 브라더', JK, 'm', '#22222c', '#22222c', '#4a3a6a', '#e8b890',
  { name: '부기우기', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace',
    eff: [{ t: 'dmg', m: 2.3 }, { t: 'knock', n: 1 }],
    desc: '손뼉을 치면 자리가 바뀐다. 어리둥절한 둘레 2칸 적에게 230%. 한 칸 밀어낸다.',
    aw: { name: '흑섬', eff: [{ t: 'dmg', m: 3 }, { t: 'knock', n: 2 }, { t: 'status', s: 'slow', dur: 6 }],
      desc: '둘레 2칸 적에게 300%. 두 칸 밀어내고 6초 동안 느리게 한다. 검은 불꽃이 튄다.' } },
  'pJjkBrother', '둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '악! 어떤 사람이 취향인지 말하는 것이다!', '브라더... 박수를 치는 것이다.', '머릿속에서 만든 추억이 가장 길었다',
  ['토도는 처음 만나면 취향부터 묻는다. 대답이 마음에 들면 그날부터 형제다.', '토도가 손뼉을 치면 자리가 바뀐다. 줄을 설 때는 손을 묶어 둔다.', '토도의 머릿속에는 같이 다닌 적 없는 학교의 추억이 있다. 꽤 자세하다.']);      // 틀: hunk
hero('panda', 'mar', '판다', '판다가 아닌 판다', '핵이 셋', JK, 'm', '#f4f0e8', '#f4f0e8', '#22222c', '#22222c',
  { name: '고릴라 모드', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', ic: 'brace',
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'atk', p: 25, dur: 10, to: 'self' }],
    desc: '고릴라의 핵으로 바꿔 북 치듯 두드려 둘레 2칸 적에게 220%, 한 칸 밀어낸다. 신이 나서 내 공격이 10초 동안 25% 오른다.',
    aw: { name: '북 치기', eff: [{ t: 'dmg', m: 2.9 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'atk', p: 35, dur: 12, to: 'self' }],
      desc: '둘레 2칸 적에게 290%, 두 칸 밀어낸다. 내 공격이 12초 동안 35% 오른다.' } },
  'pJjkBamboo', '둘레 2칸에 숲이 있으면 세고 없으면 약하다',
  '악! 판다는 판다가 아닌 것이다!', '대나무는... 안 먹는 것이다.', '판다였고 고릴라였고 누나이기도 했다',
  ['판다는 판다가 아니다. 대나무를 주면 정중하게 사양한다.', '판다의 몸속에는 핵이 셋 있다. 형과 누나라고 부른다. 셋이 번갈아 나온다.', '판다는 말을 한다. 처음 본 사람은 놀라고, 두 번째부터는 고민 상담을 한다.']);      // 틀: ppopa

hero('byakuya', 'pike', '쿠치키 뱌쿠야', '쿠치키 가문의 주인', '천 그루 벚꽃', BL, 'm', '#22222c', '#22222c', '#f4f0e8', '#c8d8e8',
  { name: '흩어져라, 천본앵', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'mark',
    eff: [{ t: 'dmg', m: 1.9 }, { t: 'summon', type: 'm_sword', n: 2, dur: 18, k: 0.7, ka: 1.1, kh: 0.9, kd: 1.1 }, { t: 'blink' }],
    desc: '칼날이 꽃잎으로 흩어져 둘레 적에게 190%. 18초 동안 싸울 꽃잎 칼 둘을 세우고 나는 다른 자리로 옮긴다.',
    aw: { name: '천본앵 경엄', eff: [{ t: 'dmg', m: 2.5 }, { t: 'gauge', v: -30 }, { t: 'summon', type: 'm_sword', n: 3, dur: 22, k: 0.75, ka: 1.2, kh: 0.9, kd: 1.1 }, { t: 'blink' }],
      desc: '둘레 적에게 250%, 게이지를 30 깎는다. 22초 동안 싸울 꽃잎 칼 셋을 세우고 나는 다른 자리로 옮긴다.' } },
  'pJjkPride', '체력이 90% 이상이면 세고 절반 아래면 약하다',
  '너와 나의 차이는 격이다.', '긍지는... 꺾이지 않는다.', '벚꽃 천 그루가 그의 칼이었다',
  ['뱌쿠야의 목도리는 집 열 채 값이다. 싸울 때도 벗지 않는다.', '뱌쿠야는 매운 것을 좋아한다. 표정이 안 변해서 아무도 몰랐다.', '뱌쿠야는 그림을 그린다. 미역 대사라는 것을 그렸는데 아무도 뭔지 모른다.']);      // 틀: rokki
hero('edward', 'pike', '에드워드 엘릭', '강철의 연금술사', '진리를 본 소년', FA, 'm', '#f2d25c', '#c8322c', '#22222c', '#c9d2e4',
  { name: '돌창 연성', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn',
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'knock', n: 2 }, { t: 'gauge', v: -30 }],
    desc: '손뼉을 치고 땅을 짚으면 돌창이 솟는다. 둘레 2칸 적에게 220%. 두 칸 밀어내고 게이지를 30 깎는다.',
    aw: { name: '누가 콩알이라고', eff: [{ t: 'dmg', m: 2.9 }, { t: 'knock', n: 2 }, { t: 'gauge', v: -45 }, { t: 'gauge', v: 25, to: 'ally', r: 3 }],
      desc: '둘레 2칸 적에게 290%. 두 칸 밀어내고 게이지를 45 깎는다. 둘레 3칸 아군은 게이지 +25.' } },
  'pJjkShort', '서른 살 아래면 세고 쉰 살부터는 약하다',
  '누가 콩알만 해서 안 보인다는 거야!', '우유는... 끝내 못 마셨다.', '하나를 얻으려면 하나를 내놓아야 했다',
  ['에드워드에게 작다고 하면 안 된다. 「작」까지만 말해도 날아온다.', '에드워드는 우유를 안 마신다. 키가 안 크는 까닭을 본인만 모른다.', '에드워드의 오른팔과 왼다리는 쇠다. 고장 나면 정비사에게 스패너로 맞는다.']);      // 틀: mbaku
hero('erwin', 'pike', '엘빈 스미스', '조사병단 단장', '악마가 된 단장', AT, 'm', '#e8d08a', '#c8a878', '#4a6b52', '#f4f0e8',
  { name: '심장을 바쳐라', tg: 'dir', len: 5, fx: 'thunder', ic: 'bolt',
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'buff', s: 'def', p: -20, dur: 8 }, { t: 'gauge', v: 20, to: 'ally', r: 2 }],
    desc: '칼을 들어 돌격을 외치며 직선 5칸에 250%. 방어를 8초 동안 20% 낮춘다. 둘레 2칸 아군은 게이지 +20.',
    aw: { name: '나의 병사들이여', eff: [{ t: 'dmg', m: 3.2 }, { t: 'buff', s: 'def', p: -25, dur: 10 }, { t: 'gauge', v: 30, to: 'ally', r: 3 }],
      desc: '직선 5칸에 320%. 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +30.' } },
  'pJjkCharge', '둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '나의 병사들이여, 분노하라! 외쳐라! 싸워라!', '선생님... 답은 맞았습니까.', '지하실을 못 보고 병사들의 맨 앞에서 쉰다',
  ['엘빈은 내기를 건다. 늘 가진 것을 다 건다. 병사들은 그 얼굴이 제일 무섭다.', '엘빈은 어릴 때 선생님께 질문을 하나 했다. 평생 그 답을 찾아다녔다.', '엘빈이 「돌격」을 외치면 겁쟁이도 달린다. 본인이 맨 앞에서 달리기 때문이다.']);      // 틀: shuri

hero('nobara', 'arc', '쿠기사키 노바라', '못 박는 주술사', '짚 인형과 망치', JK, 'f', '#c87a3a', '#22222c', '#14141f', '#c9d2e4',
  { name: '공명', tg: 'enemy', rng: [1, 6], fx: 'arrow', ic: 'hunt',
    eff: [{ t: 'dmg', m: 3.2 }, { t: 'gauge', v: -70 }, { t: 'status', s: 'slow', dur: 8 }],
    desc: '짚 인형에 못을 박아 6칸 안의 적 하나에게 320%. 게이지를 70 깎고 8초 동안 느리게 한다. 멀리 있어도 아프다.',
    aw: { name: '흑섬 공명', eff: [{ t: 'dmg', m: 4 }, { t: 'gauge', v: -90 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'knock', n: 2 }],
      desc: '6칸 안의 적 하나에게 400%. 게이지를 90 깎고 10초 동안 느리게 하며 두 칸 밀어낸다.' } },
  'pJjkNail', '둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다',
  '나는 나인 게 좋아. 예쁘게 꾸민 내가 좋아.', '나쁘지... 않았어.', '시골이 싫어 올라와서 망치로 이름을 남겼다',
  ['노바라는 망치와 못을 들고 다닌다. 목수로 오해받으면 화낸다.', '노바라는 도시에 오면 장부터 본다. 짐은 동기 둘이 든다.', '노바라는 짚 인형을 늘 갖고 다닌다. 선물로 주면 아무도 안 받는다.']);      // 틀: gonan
hero('aki', 'arc', '하야카와 아키', '상투 머리 사냥꾼', '여우와 맺은 사람', CS, 'm', '#22222c', '#22222c', '#14141f', '#f4f0e8',
  { name: '콩', tg: 'enemy', rng: [1, 5], fx: 'thunder', ic: 'hunt',
    eff: [{ t: 'dmg', m: 3.2 }, { t: 'gauge', v: -50 }, { t: 'status', s: 'slow', dur: 8 }],
    desc: '손으로 여우 꼴을 만들어 부른다. 5칸 안의 적 하나를 큰 여우가 물어 320%. 게이지를 50 깎고 8초 동안 느리게 한다.',
    aw: { name: '미래를 보는 눈', eff: [{ t: 'dmg', m: 4 }, { t: 'gauge', v: -70 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'blink' }],
      desc: '5칸 안의 적 하나에게 400%. 게이지를 70 깎고 10초 동안 느리게 한다. 나는 자리를 옮긴다.' } },
  'pJjkFox', '싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다',
  '아침은 내가 차린다. 설거지는 너희가 해.', '눈싸움... 한 판만 더.', '아침상을 차리던 손으로 여우를 불렀다',
  ['아키가 손으로 여우 꼴을 만들고 「콩」 하면 큰 여우가 나온다. 삯은 살갗 조금이다.', '아키는 아침마다 밥을 차린다. 같이 사는 둘은 숟가락만 든다.', '아키의 머리는 위로 묶여 있다. 풀면 아무도 못 알아본다.']);      // 틀: yelena
hero('inumaki', 'arc', '이누마키 토게', '주먹밥 말만 하는', '말이 곧 주문', JK, 'm', '#e8e0c8', '#22222c', '#14141f', '#c9d2e4',
  { name: '움직이지 마', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'volley',
    eff: [{ t: 'dmg', m: 1.7 }, { t: 'status', s: 'slow', dur: 6 }, { t: 'knock', n: 1 }],
    desc: '입가의 무늬를 드러내고 한마디 한다. 적 넷에게 170%. 6초 동안 느리게 하고 한 칸 밀어낸다. 말한 대로 된다.',
    aw: { name: '터져라', eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'knock', n: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
      desc: '적 넷에게 220%. 8초 동안 느리게 하고 한 칸 밀어내며 표식을 건다.' } },
  'pJjkWord', '멀리서 쏘면 세고 적이 붙으면 약하다',
  '연어. 연어알. 가다랑어포.', '다시마... 참치 마요.', '하고 싶은 말은 주먹밥 속에 다 넣었다',
  ['이누마키는 주먹밥 속 이름으로만 말한다. 「연어」는 그렇다, 「가다랑어포」는 아니다 라는 뜻이다.', '이누마키가 제대로 말하면 말한 대로 된다. 그래서 「밥 먹어」도 조심한다.', '이누마키는 목이 자주 쉰다. 주머니에 목 약이 늘 들어 있다.']);      // 틀: kate

hero('akaza', 'cle', '아카자', '강한 자를 찾는 주먹', '눈꽃 나침반', KM, 'm', '#f08ab0', '#8a4a8a', '#22222c', '#3f6fd0',
  { name: '파괴살 나침', tg: 'self', area: 'r3', side: 'enemy', fx: 'chi', ic: 'gust',
    eff: [{ t: 'dmg', m: 1.8, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -30 }],
    desc: '발밑에 눈꽃 나침반을 펴고 둘레 3칸 적에게 기공 180%. 틈을 읽어 8초 동안 느리게 하고 게이지를 30 깎는다.',
    aw: { name: '종식 청은난잔광', eff: [{ t: 'dmg', m: 2.3, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 10 }, { t: 'gauge', v: -40 }, { t: 'gauge', v: 20, to: 'ally', r: 3 }],
      desc: '둘레 3칸 적에게 기공 230%. 10초 동안 느리게 하고 게이지를 40 깎는다. 둘레 3칸 아군은 게이지 +20.' } },
  'pJjkStrong', '보스나 정예 앞에서는 세고 보통 적 앞에서는 약하다',
  '너도 이쪽으로 와라. 더 세질 수 있다.', '약속... 이제야 생각났다.', '지키려던 것을 잊고 주먹만 남았던 사람',
  ['아카자는 센 사람을 보면 같이 운동하자고 한다. 거절하면 서운해한다.', '아카자는 약한 사람과는 말을 안 섞는다. 그런데 병든 사람 곁은 그냥 못 지나간다.', '아카자의 발밑에는 눈꽃 무늬가 뜬다. 누구의 머리 장식이었는지는 본인도 잊었다.']);      // 틀: pito
hero('nezuko', 'cle', '네즈코', '대나무를 문 동생', '상자 속의 동생', KM, 'f', '#22222c', '#f4a8bc', '#7a4a2c', '#7ac45a',
  { name: '폭혈', tg: 'self', area: 'r2', side: 'enemy', fx: 'chi', ic: 'brace',
    eff: [{ t: 'dmg', m: 2, type: 'magic', stat: 'mix' }, { t: 'knock', n: 1 }, { t: 'gauge', v: 25, to: 'ally', r: 2 }],
    desc: '분홍 불이 붙는 피를 뿌리고 걷어차 둘레 2칸 적에게 기공 200%, 한 칸 밀어낸다. 둘레 2칸 아군은 게이지 +25.',
    aw: { name: '해를 이긴 아이', eff: [{ t: 'dmg', m: 2.6, type: 'magic', stat: 'mix' }, { t: 'knock', n: 2 }, { t: 'gauge', v: 35, to: 'ally', r: 3 }, { t: 'status', s: 'slow', dur: 6 }],
      desc: '둘레 2칸 적에게 기공 260%, 두 칸 밀어내고 6초 동안 느리게 한다. 둘레 3칸 아군은 게이지 +35.' } },
  'pJjkFamily', '체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '음! 음음! 음!', '오... 오빠.', '상자에 들어갈 만큼 작아지고 지붕만큼 커졌다',
  ['네즈코는 대나무를 물고 있어서 「음」으로만 말한다. 오빠는 다 알아듣는다.', '네즈코는 낮에 상자 안에서 잔다. 몸을 줄여서 들어간다. 꽤 아늑하다고 한다.', '네즈코는 사람이 다 식구로 보인다. 그래서 물지 않고 쓰다듬는다.']);      // 틀: shangchi
hero('yor', 'cle', '요르', '시청 직원', '가시 공주', SF, 'f', '#22222c', '#22222c', '#14141f', '#c8322c',
  { name: '손님 맞이', tg: 'multi', n: 3, area: 'single', fx: 'fist', ic: 'gust',
    eff: [{ t: 'dmg', m: 2, type: 'magic', stat: 'mix' }, { t: 'buff', s: 'def', p: -20, dur: 8 }, { t: 'blink' }],
    desc: '긴 바늘 두 자루로 적 셋을 차례로 찔러 기공 200%. 방어를 8초 동안 20% 낮춘다. 찌르고 나서 꼭 사과한다.',
    aw: { name: '가시 공주의 춤', eff: [{ t: 'dmg', m: 2.6, type: 'magic', stat: 'mix' }, { t: 'buff', s: 'def', p: -25, dur: 10 }, { t: 'gauge', v: 20, to: 'ally', r: 3 }, { t: 'blink' }],
      desc: '적 셋에게 기공 260%. 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +20.' } },
  'pJjkGuest', '싸움에서 처음 쓸 때 세고 그다음부터는 약하다',
  '실례지만, 목숨을 받아 가도 될까요?', '저녁은... 제가 할게요.', '요리만 빼고 못 하는 것이 없었다',
  ['요르의 요리는 먹으면 쓰러진다. 본인은 까닭을 모른다. 동생만 맛있게 먹는다.', '요르는 술 한 잔에 취한다. 취하면 발차기가 나온다. 맞은 사람은 벽에 박힌다.', '요르는 달리는 수레를 발로 차서 세운 적이 있다. 보통 엄마들도 다 하는 줄 안다.']);      // 틀: beast

hero('unohana', 'mon', '우노하나 레츠', '치료하는 사신', '가장 오래된 칼', BL, 'f', '#22222c', '#22222c', '#f4f0e8', '#c9d2e4',
  { name: '미나즈키', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp',
    eff: [{ t: 'buff', s: 'shd', m: 0.9, dur: 12 }, { t: 'cleanse' }, { t: 'heal', m: 0.9 }],
    desc: '큰 가오리를 불러 품는다. 모든 아군에게 마공의 90%만큼 보호막을 치고 상태 이상을 푼다. 마공의 90%만큼 회복.',
    aw: { name: '웃는 얼굴', eff: [{ t: 'buff', s: 'shd', m: 1.3, dur: 14 }, { t: 'cleanse' }, { t: 'heal', m: 1.3 }, { t: 'gauge', v: 20 }],
      desc: '모든 아군에게 마공의 130%만큼 보호막을 치고 상태 이상을 푼다. 마공의 130%만큼 회복, 게이지 +20.' } },
  'pJjkSmile', '쉰 살부터 세고 서른 살 아래면 약하다',
  '다치셨군요. 가만히 계세요. 웃을 때요.', '이제야... 푹 쉬겠네요.', '웃는 얼굴이 가장 무서웠던 의사',
  ['우노하나가 웃으면서 「그러시면 안 돼요」 하면 누구든 침대로 돌아간다.', '우노하나는 다친 사람을 큰 가오리 입에 넣는다. 나올 때는 다 나아 있다. 들어갈 때가 무섭다.', '우노하나의 땋은 머리는 앞으로 내려와 있다. 그 아래 무엇이 있는지 묻는 사람은 없다.']);      // 틀: sue
hero('anya', 'mon', '아냐', '마음 읽는 아이', '땅콩이 좋은 아이', SF, 'f', '#f4a8bc', '#22222c', '#14141f', '#e8c64a',
  { name: '와쿠와쿠', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp',
    eff: [{ t: 'heal', m: 1.4 }, { t: 'buff', s: 'def', p: 20, dur: 10 }, { t: 'gauge', v: 20 }],
    desc: '모두의 마음을 읽고 두근두근해한다. 모든 아군을 마공의 140%만큼 회복한다. 방어를 10초 동안 20% 올리고 게이지 +20.',
    aw: { name: '땅콩 나눠 먹기', eff: [{ t: 'heal', m: 1.9 }, { t: 'cleanse' }, { t: 'buff', s: 'def', p: 25, dur: 12 }, { t: 'gauge', v: 30 }],
      desc: '모든 아군을 마공의 190%만큼 회복하고 상태 이상을 푼다. 방어를 12초 동안 25% 올리고 게이지 +30.' } },
  'pJjkPeanut', '서른 살 아래면 세고 쉰 살부터는 약하다',
  '아냐, 땅콩 좋아. 당근은 싫어.', '아버지 어머니... 두근두근.', '비밀을 다 알면서 끝까지 말하지 않았다',
  ['아냐는 마음을 읽는다. 시험 때 옆자리 답을 읽었는데 옆자리도 틀렸다.', '아냐는 땅콩을 좋아한다. 땅콩이 걸리면 공부도 한다. 잠깐은.', '아냐의 아버지는 첩자고 어머니는 자객이다. 아냐만 다 안다. 그래서 날마다 신난다.']);      // 틀: grut
hero('leorio', 'mon', '레오리오', '의사가 될 사나이', '친구를 위한 주먹', HH, 'm', '#22222c', '#2f4fa8', '#1c3566', '#f4f0e8',
  { name: '의사 가방', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp',
    eff: [{ t: 'heal', m: 1.5 }, { t: 'cleanse' }, { t: 'gauge', v: 20 }],
    desc: '가방을 열어 붕대와 약을 꺼낸다. 모든 아군을 마공의 150%만큼 회복하고 상태 이상을 풀고 게이지 +20.',
    aw: { name: '멀리 가는 주먹', eff: [{ t: 'heal', m: 2 }, { t: 'cleanse' }, { t: 'gauge', v: 35 }, { t: 'buff', s: 'shd', m: 0.5, dur: 10 }],
      desc: '모든 아군을 마공의 200%만큼 회복하고 상태 이상을 푼다. 게이지 +35, 마공의 50%만큼 보호막.' } },
  'pJjkDoctor', '둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '돈! 돈만 있었으면 친구가 안 죽었어!', '진료비는... 안 받는다.', '돈을 밝혔지만 받은 적은 없는 의사',
  ['레오리오는 돈을 밝힌다. 가난한 아이를 공짜로 고쳐 주는 의사가 되려고 그런다.', '레오리오는 늘 양복을 입는다. 숲에서도 늪에서도 입는다. 가방도 든다.', '레오리오는 나이보다 늙어 보인다. 아저씨라고 부르면 십 대라고 화낸다.']);      // 틀: doraeng

hero('megumi', 'mag', '후시구로 메구미', '그림자의 주술사', '열 가지 그림자', JK, 'm', '#22222c', '#22222c', '#14141f', '#3f6fd0',
  { name: '감합암예정', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'holy', ic: 'sun', fall: { delay: 0.5 },
    eff: [{ t: 'dmg', m: 2.2, type: 'magic' }, { t: 'status', s: 'slow', dur: 6 }, { t: 'knock', n: 1 }],
    desc: '그림자를 6칸 안에 깔고 식신을 푼다. 둘레 2칸에 마법 220%, 6초 동안 느리게 하고 한 칸 밀어낸다.',
    aw: { name: '후루베 유라유라', eff: [{ t: 'dmg', m: 2.9, type: 'magic' }, { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -30 }, { t: 'knock', n: 2 }],
      desc: '6칸 안, 둘레 2칸에 마법 290%. 8초 동안 느리게 하고 게이지를 30 깎고 두 칸 밀어낸다.' } },
  'pJjkShadow', '체력이 절반 아래면 세고 90% 이상이면 약하다',
  '나는 사람을 가려서 돕는다.', '누나... 미안.', '그림자에서 개를 꺼내고 저는 그늘에 섰다',
  ['메구미는 손 그림자로 짐승을 부른다. 개 두 마리는 늘 먼저 나와서 꼬리를 흔든다.', '메구미는 질 것 같으면 다 같이 끝낼 수를 꺼내려 한다. 선생이 늘 말린다.', '메구미의 머리는 성게처럼 삐죽하다. 베개가 자주 터진다.']);      // 틀: toru
hero('jogo', 'mag', '죠고', '화산 머리', '땅의 저주', JK, 'm', '#6a6a74', '#22222c', '#3a2a2a', '#e8862a',
  { name: '개관철위산', tg: 'self', area: 'r3', side: 'enemy', fx: 'thunder', ic: 'drain',
    eff: [{ t: 'dmg', m: 2, type: 'magic' }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: -25, dur: 8 }],
    desc: '둘레를 불구덩이로 바꾼다. 둘레 3칸 적에게 마법 200%, 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다.',
    aw: { name: '극노의 별똥', eff: [{ t: 'dmg', m: 2.7, type: 'magic' }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: -30, dur: 10 }, { t: 'gauge', v: -30 }],
      desc: '둘레 3칸 적에게 마법 270%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다.' } },
  'pJjkVolcano', '둘레 3칸에 적이 넷 이상이면 세고 하나뿐이면 약하다',
  '누가 진짜 사람인지 내가 가르쳐 주마.', '나도... 꽤 셌는데.', '화산은 식었고 눈물은 뜨거웠다',
  ['죠고의 머리는 화산이다. 화가 나면 김이 나고 더 나면 터진다.', '죠고는 눈이 하나다. 귀에서는 벌레가 나온다. 그래도 자기가 진짜 사람이라고 한다.', '죠고는 제일 센 사람에게 덤볐다가 머리만 남았다. 머리만으로도 화를 냈다.']);      // 틀: magneto
hero('rukia', 'mag', '쿠치키 루키아', '흰 눈의 사신', '소매 흰 눈', BL, 'f', '#22222c', '#22222c', '#f4f0e8', '#c8e8ff',
  { name: '첫 번째 춤, 월백', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'frost', ic: 'gust', fall: { delay: 0.5 },
    eff: [{ t: 'dmg', m: 2.1, type: 'magic' }, { t: 'status', s: 'slow', dur: 9 }, { t: 'gauge', v: -25 }],
    desc: '칼끝으로 6칸 안에 둥근 달을 그려 그 위를 얼린다. 둘레 2칸에 마법 210%, 9초 동안 느리게 하고 게이지를 25 깎는다.',
    aw: { name: '백하벌', eff: [{ t: 'dmg', m: 2.8, type: 'magic' }, { t: 'status', s: 'slow', dur: 12 }, { t: 'gauge', v: -40 }, { t: 'knock', n: 1 }],
      desc: '6칸 안, 둘레 2칸에 마법 280%. 12초 동안 느리게 하고 게이지를 40 깎고 한 칸 밀어낸다.' } },
  'pJjkDance', '멀리서 쏘면 세고 적이 붙으면 약하다',
  '그림으로 알려 주마. 이게 토끼고 이게 너다.', '토끼... 그려 줄게.', '칼은 아름다웠고 그림은 그렇지 못했다',
  ['루키아는 그림으로 설명한다. 다 토끼처럼 생겨서 더 헷갈린다.', '루키아는 벽장에서 잔 적이 있다. 남의 집 벽장이었다.', '루키아의 칼은 온통 희다. 가장 아름다운 칼이라고들 한다. 본인 그림과는 다르다.']);      // 틀: elssa

hero('makima', 'sha', '마키마', '공안의 윗사람', '지배하는 눈', CS, 'f', '#d86a6a', '#f4f0e8', '#22222c', '#22222c',
  { name: '빵', tg: 'enemy', rng: [1, 3], fx: 'dark', ic: 'mark',
    eff: [{ t: 'dmg', m: 3.2, type: 'magic' }, { t: 'buff', s: 'atk', p: -30, dur: 10 }, { t: 'blink' }],
    desc: '손가락으로 겨누고 「빵」 한다. 3칸 안의 적 하나에게 마법 320%. 공격을 10초 동안 30% 낮추고 나는 자리를 옮긴다.',
    aw: { name: '이건 명령이야', eff: [{ t: 'dmg', m: 4, type: 'magic' }, { t: 'buff', s: 'atk', p: -35, dur: 12 }, { t: 'gauge', v: -40 }, { t: 'blink' }],
      desc: '3칸 안의 적 하나에게 마법 400%. 공격을 12초 동안 35% 낮추고 게이지를 40 깎는다.' } },
  'pJjkRule', '보스나 정예 앞에서는 세고 보통 적 앞에서는 약하다',
  '착한 개는 「멍」 하고 대답하는 거야.', '같이 영화... 보고 싶었어.', '영화 열 편에 하나는 좋았다고 했다',
  ['마키마의 눈에는 동그라미가 겹쳐 있다. 오래 보면 시키는 대로 하게 된다.', '마키마는 개를 여럿 기른다. 사람도 개처럼 대한다. 착한 개만 좋아한다.', '마키마는 영화를 본다. 열 편에 한 편쯤 좋다고 한다. 그 한 편 때문에 본다.']);      // 틀: mystique
hero('mahito', 'sha', '마히토', '사람에게서 난 저주', '혼을 빚는 손', JK, 'm', '#8a9ab8', '#22222c', '#3a3a48', '#c9d2e4',
  { name: '무위전변', tg: 'dir', len: 5, dash: true, fx: 'dark', ic: 'drain',
    eff: [{ t: 'dmg', m: 2.5, type: 'magic', drain: 0.3 }, { t: 'status', s: 'slow', dur: 6 }],
    desc: '직선 5칸의 적을 손으로 훑고 지나가 혼의 꼴을 바꾼다. 마법 250%. 준 피해의 30%를 회복하고 6초 동안 느리게 한다.',
    aw: { name: '자폐원돈과', eff: [{ t: 'dmg', m: 3.2, type: 'magic', drain: 0.4 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -30 }],
      desc: '직선 5칸에 마법 320%. 준 피해의 40%를 회복하고 8초 동안 느리게 하며 게이지를 30 깎는다.' } },
  'pJjkSoul', '싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다',
  '혼이 먼저고 몸은 나중이야. 재밌지?', '아직... 덜 놀았는데.', '남의 혼을 주무르다 제 꼴을 잃었다',
  ['마히토의 얼굴에는 꿰맨 자국이 있다. 누가 꿰맸는지는 본인도 모른다.', '마히토는 손이 닿으면 꼴을 바꾼다. 그래서 아무도 악수를 안 한다.', '마히토는 책을 많이 읽는다. 읽고 배운 것을 나쁜 데만 쓴다.']);      // 틀: ghost
hero('hisoka', 'sha', '히소카', '변덕쟁이 광대', '익은 열매를 기다리는', HH, 'm', '#e85a7a', '#f4f0e8', '#c85a9a', '#f2c84a',
  { name: '번지 껌', tg: 'self', area: 'r3', side: 'enemy', fx: 'dark', ic: 'drain',
    eff: [{ t: 'dmg', m: 2, type: 'magic' }, { t: 'gauge', v: -40 }],
    desc: '붙었다 줄었다 하는 기를 둘레에 붙여 한꺼번에 당긴다. 둘레 3칸 적에게 마법 200%, 게이지를 40 깎는다. 고무와 껌의 성질을 다 가졌다.',
    aw: { name: '속임수 천', eff: [{ t: 'dmg', m: 2.6, type: 'magic' }, { t: 'gauge', v: -55 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
      desc: '둘레 3칸 적에게 마법 260%, 게이지를 55 깎는다. 표식으로 8초 동안 피해를 20% 더 받게 한다.' } },
  'pJjkFruit', '둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다',
  '풋열매는 익을 때까지 기다려야 제맛이지.', '다음 판이... 기다려지는걸.', '점수는 제 마음대로 매기고 갔다',
  ['히소카는 사람을 점수로 매긴다. 점수가 높으면 좋아하는데, 그게 더 무섭다.', '히소카의 카드는 날이 서 있다. 같이 카드놀이를 하자고 하면 다들 바쁘다고 한다.', '히소카의 볼에는 별과 물방울이 그려져 있다. 기분에 따라 자리가 바뀐다.']);      // 틀: tanosu
DS.WI_JJK_IDS = list.map(function (w) { return w.id; });
DS.WI_PARODY_IDS = (DS.WI_PARODY_IDS || []).concat(DS.WI_JJK_IDS);
DS.WI_LIST = DS.WI_LIST.concat(list);
list.forEach(function (w) { DS.WI[w.id] = w; });
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var list = [], CON = DS.WI_PARODY_CON = DS.WI_PARODY_CON || {};
function mood(base, up, down) {
  return function (sim, u, t) {
    var C = DS.WI_CON || {}, f = C[base] || C.none, r = (f ? f(sim, u, t) : null) || [1, ''], k = r[0];
    return [k, k > 1 ? up : k < 1 ? down : ''];
  };
}
CON.pKrRegress = mood('first', '이번 삶은 다르다', '또 같은 길이다');
CON.pKrOath = mood('hurtAllies', '지킬 분이 있다', '지킬 일이 없다');
CON.pKrPilot = mood('young', '몸이 가볍다', '무릎이 쑤신다');
CON.pKrRun = mood('hpLow', '이를 악물었다', '아직 숨이 안 찼다');
CON.pKrHunt = mood('boss', '큰 사냥감이다', '잔챙이 거북이다');
CON.pKrShoe = mood('young', '아직 까까머리다', '다 커서 구두를 신는다');
CON.pKrPlay = mood('allies', '친구들이 모였다', '혼자 놀기는 심심하다');
CON.pKrPlanet = mood('luck', '주문이 맞았다', '주문이 틀렸다');
CON.pKrAnt = mood('foes', '먹잇감이 많다', '먹잇감이 적다');
CON.pKrAngry = mood('hpLow', '참을 만큼 참았다', '아직 참는 중이다');
CON.pKrDino = mood('young', '아직 꼬마다', '다 큰 공룡이다');
CON.pKrIce = mood('water', '물가가 고향 같다', '물이 멀다');
CON.pKrLevel = mood('time', '몸이 풀렸다', '아직 하루 숙제 중');
CON.pKrClimb = mood('time', '한 층 더 올랐다', '아직 첫 층이다');
CON.pKrHome = mood('narrow', '복도가 좁다', '바깥은 넓어서 무섭다');
CON.pKrPlan = mood('far', '멀리서 다 보인다', '판 한가운데 섰다');
CON.pKrBaby = mood('young', '아직 아기다', '이제 말을 한다');
CON.pKrCard = mood('luck', '패가 붙었다', '패가 말렸다');
CON.pKrKick = mood('boss', '센 놈을 만났다', '싸울 맛이 안 난다');
CON.pKrCopy = mood('time', '다 보고 배웠다', '아직 보는 중이다');
CON.pKrCircus = mood('allies', '보는 눈이 많다', '구경꾼이 없다');
CON.pKrGuide = mood('hurtAllies', '지켜 드릴 분이 있다', '다들 무사하다');
CON.pKrGoblin = mood('elder', '나이는 못 속인다', '아직 어린 도깨비다');
CON.pKrReader = mood('first', '아는 장면이다', '처음 보는 줄거리다');
CON.pKrFire = mood('hpHigh', '불길이 고르다', '불씨가 약하다');
CON.pKrNoble = mood('time', '잠이 다 깼다', '아직 잠이 덜 깼다');
CON.pKrReaper = mood('duel', '한 사람만 모신다', '데려갈 이가 너무 많다');
CON.pKrWriter = mood('luck', '글이 잘 써진다', '마감이 코앞이다');
CON.pKrButler = mood('hpHigh', '집이 깨끗하다', '누가 과자를 흘렸다');
CON.pKrStare = mood('duel', '한 사람만 본다', '볼 손이 너무 많다');
function hero(id, cls, n, t, at, set, sex, hair, a, A, b, sk, weakness, d, q, lw, ep, an) {
  var key = 'par' + id;
  sk.fl = q;
  list.push({ id: id, cls: cls, n: n, t: t, at: at, era: { rg: '어느 채널', age: '만화방 시절', set: [set] },
    look: { hat: key, back: key, prop: key, front: key, sx: sex, hair: hair, px: a,
      pal: { a: a, A: A, b: b, q: a, Q: A, m: '#d8d2c4' } },
    sk: sk, con: { k: weakness, d: d }, q: q, lw: lw, ep: ep, an: an });
}
var SL = '한국 헌터 협회', OR = '멸망한 세계', TG = '탑', GH = '고등학교 무술 대회', NB = '귀족', SG = '저승 삼차사', DL = '쌍문동', KG = '기영이네 동네', HN = '육상부', TK = '태권 쇠 사람', PR = '뽀롱뽀롱 숲', SB = '오래된 아파트', SH = '그린홈', LK = '두 개의 몸', TZ = '화투판';

hero('junghyuk', 'inf', '유중혁', '회귀자', '세 번째 삶의 패왕', OR, 'm', '#22222c', '#22222c', '#14141f', '#c9d2e4',
  { name: '파천검도', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace',
    eff: [{ t: 'dmg', m: 3.4 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: -25, dur: 8 }],
    desc: '2칸 안의 적 하나를 한 칼에 베어 340%. 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다.',
    aw: { name: '파천강기', eff: [{ t: 'dmg', m: 4.3 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: -30, dur: 10 }, { t: 'gauge', v: -30 }],
      desc: '2칸 안의 적 하나에게 430%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다. 이번 삶에는 아끼지 않는다.' } },
  'pKrRegress', '싸움에서 처음 쓸 때 세고 그다음부터는 약하다',
  '이번 생은 틀렸다. 그래도 끝까지 간다.', '다음 삶에는... 덜 믿겠다.', '몇 번을 다시 살아도 같은 곳에 누웠다',
  ['유중혁은 같은 삶을 여러 번 살았다. 그래서 내일 반찬이 뭔지도 안다.', '유중혁은 요리를 잘한다. 칼질이 빨라서 양파가 울 틈이 없다.', '유중혁은 오락을 아주 잘한다. 진 사람은 한 번 더 하자는 말을 못 한다.']);      // 틀: bucky
hero('igris', 'inf', '이그리트', '붉은 기사', '그림자 기사단장', SL, 'm', '#a8322c', '#a8322c', '#22222c', '#c9d2e4',
  { name: '기사의 맹세', tg: 'dir', len: 5, fx: 'slash', ic: 'brace',
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'taunt', dur: 5 }, { t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 10, to: 'ally', r: 2 }],
    desc: '큰 칼을 내리그어 직선 5칸에 220%. 5초 동안 나를 노리게 하고, 둘레 2칸 아군에게 공격의 80%만큼 보호막.',
    aw: { name: '임금을 지키는 칼', eff: [{ t: 'dmg', m: 2.8 }, { t: 'taunt', dur: 6 }, { t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 12, to: 'ally', r: 3 }],
      desc: '직선 5칸에 280%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 120%만큼 보호막.' } },
  'pKrOath', '체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '......(무릎을 꿇고 칼을 바친다)', '......(끝까지 무릎을 꿇지 않는다)', '말 한마디 없이 가장 먼저 무릎을 꿇은 기사',
  ['이그리트는 말이 없다. 대답은 무릎 꿇기로 한다. 하루에 서른 번쯤 꿇는다.', '이그리트의 투구에는 붉은 술이 달려 있다. 바람이 불면 혼자 멋있다.', '이그리트는 임금의 방을 치운다. 그림자라서 먼지가 안 묻는다.']);      // 틀: stibu
hero('hooni', 'inf', '훈이', '태권 소년', '태권브이의 조종사', TK, 'm', '#22222c', '#3f6fd0', '#27447a', '#c8322c',
  { name: '태권브이 출동', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'brace',
    eff: [{ t: 'dmg', m: 2 }, { t: 'knock', n: 2 }, { t: 'taunt', dur: 6 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 10, to: 'self' }],
    desc: '큰 쇠 사람을 불러 둘레 2칸 적에게 200%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 공격의 100%만큼 보호막을 두른다.',
    aw: { name: '로켓 주먹', eff: [{ t: 'dmg', m: 2.6 }, { t: 'knock', n: 2 }, { t: 'taunt', dur: 7 }, { t: 'buff', s: 'shd', m: 1.4, stat: 'atk', dur: 12, to: 'self' }, { t: 'gauge', v: 25, to: 'ally', r: 3 }],
      desc: '둘레 2칸 적에게 260%, 두 칸 밀어낸다. 7초 동안 나를 노리게 하고 공격의 140%만큼 보호막. 둘레 3칸 아군은 게이지 +25.' } },
  'pKrPilot', '서른 살 아래면 세고 쉰 살부터는 약하다',
  '달려라 달려! 날아라 날아!', '다음 조종사는... 너다.', '발차기를 하면 쇠 사람도 따라 찼다',
  ['훈이가 발차기를 하면 쇠 사람도 똑같이 찬다. 훈이가 재채기를 하면 집이 흔들린다.', '훈이의 쇠 사람은 국회 지붕 아래 산다는 말이 있다. 열어 본 사람은 없다.', '훈이는 노래가 나오면 달려 나간다. 노래가 끝나기 전에 싸움도 끝난다.']);      // 틀: gandal

hero('hani', 'cav', '하니', '달리는 소녀', '결승선의 하니', HN, 'f', '#3a2d26', '#c8322c', '#f4f0e8', '#f2c84a',
  { name: '달려라 하니', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'hoof',
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'knock', n: 2 }],
    desc: '이를 악물고 직선 5칸을 달려 250%. 두 칸 밀어낸다. 엄마 생각이 나면 더 빨라진다.',
    aw: { name: '마지막 한 바퀴', eff: [{ t: 'dmg', m: 3.2 }, { t: 'knock', n: 2 }, { t: 'status', s: 'slow', dur: 7 }],
      desc: '직선 5칸에 320%. 두 칸 밀어내고 7초 동안 느리게 한다.' } },
  'pKrRun', '체력이 절반 아래면 세고 90% 이상이면 약하다',
  '엄마! 나 끝까지 달릴 거야!', '결승선... 지났지?', '넘어져도 일어나 끝까지 달린 아이',
  ['하니는 화가 나면 달린다. 슬퍼도 달린다. 밥 먹고도 달린다.', '하니의 머리띠에는 하트가 달려 있다. 달릴 때는 절대 안 떨어진다.', '하니의 선생님은 구멍 난 양말을 신는다. 하니가 일등을 하면 새 양말을 산다고 했다.']);      // 틀: cassie
hero('rak', 'cav', '라크', '거북이 사냥꾼', '작아진 악어', TG, 'm', '#3f8a4a', '#3f8a4a', '#1f4a2a', '#c8322c',
  { name: '거북이 사냥', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof',
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'knock', n: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '창을 들고 직선 6칸을 달려 250%, 한 칸 밀어낸다. 표식으로 8초 동안 피해를 20% 더 받게 한다. 눈에 보이면 다 거북이다.',
    aw: { name: '바위 꿰뚫기', eff: [{ t: 'dmg', m: 3.2 }, { t: 'knock', n: 2 }, { t: 'status', s: 'slow', dur: 6 }],
      desc: '직선 6칸을 달려 320%, 두 칸 밀어내고 6초 동안 느리게 한다.' } },
  'pKrHunt', '보스나 정예 앞에서는 세고 보통 적 앞에서는 약하다',
  '거기 서라, 검은 거북이! 파란 거북이!', '바나나는... 내 거다.', '모두를 거북이라 부르고 끝까지 곁에 있었다',
  ['라크는 누구든 거북이라고 부른다. 빛깔만 다르다. 맹주는 「대머리 거북이」다.', '라크는 몸을 줄일 수 있다. 작아지면 귀여워서 화를 내도 안 무섭다.', '라크는 바나나와 초콜릿을 좋아한다. 사냥감보다 먼저 챙긴다.']);      // 틀: skat
hero('kiyoung', 'cav', '기영이', '검정 고무신', '바나나 한 입', KG, 'm', '#22222c', '#f4f0e8', '#3a3a48', '#22222c',
  { name: '고무신 달리기', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof',
    eff: [{ t: 'dmg', m: 2.4 }, { t: 'taunt', dur: 5 }, { t: 'status', s: 'slow', dur: 5 }],
    desc: '고무신이 닳도록 직선 6칸을 달려 240%. 신 한 짝이 날아가 5초 동안 나를 노리게 하고 5초 동안 느리게 한다.',
    aw: { name: '바나나 먹고 힘내기', eff: [{ t: 'dmg', m: 3.1 }, { t: 'taunt', dur: 6 }, { t: 'status', s: 'slow', dur: 7 }, { t: 'knock', n: 1 }],
      desc: '직선 6칸을 달려 310%. 6초 동안 나를 노리게 하고 7초 동안 느리게 하며 한 칸 밀어낸다.' } },
  'pKrShoe', '서른 살 아래면 세고 쉰 살부터는 약하다',
  '바나나! 나도 바나나 한 입만!', '고무신... 새로 사 줘.', '바나나 한 입에 세상을 다 가졌던 아이',
  ['기영이는 바나나를 처음 먹고 울었다. 너무 맛있어서였다.', '기영이의 고무신은 자주 없어진다. 대개 개가 물고 간다.', '기영이의 형은 기영이를 놀린다. 그래도 싸움이 나면 형이 먼저 달려온다.']);      // 틀: jjangi

hero('pororo', 'fly', '뽀로로', '꼬마 펭귄', '하늘을 난 펭귄', PR, 'm', '#3f6fd0', '#3f6fd0', '#f4f0e8', '#f2a03a',
  { name: '날고 싶어', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'dive', ic: 'dive', fall: { delay: 0.4 },
    eff: [{ t: 'dmg', m: 2.3 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'shd', m: 0.6, stat: 'atk', dur: 10, to: 'ally', r: 2 }],
    desc: '안경을 고쳐 쓰고 2~6칸 밖으로 내리꽂아 둘레 2칸에 230%, 한 칸 밀어낸다. 둘레 2칸 아군에게 공격의 60%만큼 보호막.',
    aw: { name: '노는 게 제일 좋아', eff: [{ t: 'dmg', m: 3 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 12, to: 'ally', r: 3 }],
      desc: '둘레 2칸에 300%, 두 칸 밀어낸다. 둘레 3칸 아군에게 공격의 100%만큼 보호막.' } },
  'pKrPlay', '둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '노는 게 제일 좋아! 친구들 모여라!', '내일도... 같이 놀자.', '펭귄인데 끝내 하늘을 날았다',
  ['뽀로로는 펭귄인데 하늘을 날고 싶어 한다. 헬멧과 안경은 그래서 쓴다.', '뽀로로가 나타나면 우는 아이가 그친다. 부대의 아기 달래기 담당이다.', '뽀로로는 장난을 치고 나서 꼭 사과한다. 다음 날 또 친다.']);      // 틀: sam
hero('douner', 'fly', '도우너', '깐따삐야 왕자', '시간을 달리는 바이올린', DL, 'm', '#c8322c', '#f4d6b0', '#c8322c', '#7a4a2c',
  { name: '타임 코스모스', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'gust',
    eff: [{ t: 'dmg', m: 1.7 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'gauge', v: 20, to: 'ally', r: 3 }],
    desc: '바이올린을 타고 날며 적 넷에게 170%. 표식으로 10초 동안 피해를 25% 더 받게 한다. 둘레 3칸 아군은 게이지 +20.',
    aw: { name: '깐따삐야', eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'mark', dur: 12, p: 30 }, { t: 'gauge', v: 30, to: 'ally', r: 3 }, { t: 'blink' }],
      desc: '적 넷에게 220%. 표식으로 12초 동안 피해를 30% 더 받게 한다. 둘레 3칸 아군은 게이지 +30. 나는 자리를 옮긴다.' } },
  'pKrPlanet', '세 번에 한 번은 절반만 나가고, 나머지는 조금 더 세다',
  '깐따삐야! 어, 여기가 아닌가?', '고향 별이... 저쪽인데.', '바이올린을 타고 와서 집에 못 갔다',
  ['도우너의 바이올린은 시간을 달린다. 가려던 때에 간 적은 한 번도 없다.', '도우너는 빨간 코가 자랑이다. 고향 별에서는 코가 클수록 잘생긴 거라고 한다.', '도우너는 남의 집에 얹혀산다. 집주인만 그 사실을 못마땅해한다.']);      // 틀: joaquin
hero('beru', 'fly', '베르', '개미 임금', '그림자 원수', SL, 'm', '#22222c', '#3a3a58', '#22222c', '#3f8fd8',
  { name: '임금의 포효', tg: 'multi', n: 4, area: 'single', fx: 'holy', ic: 'sun',
    eff: [{ t: 'dmg', m: 1.9, type: 'magic', stat: 'atk' }, { t: 'buff', s: 'atk', p: -20, dur: 9 }],
    desc: '날카롭게 울부짖어 적 넷에게 공격의 190%만큼 마법 피해. 겁을 먹여 공격을 9초 동안 20% 낮춘다.',
    aw: { name: '치유의 손길', eff: [{ t: 'dmg', m: 2.4, type: 'magic', stat: 'atk' }, { t: 'buff', s: 'atk', p: -25, dur: 10 }, { t: 'heal', m: 0.8, to: 'ally', r: 3 }],
      desc: '적 넷에게 공격의 240%만큼 마법 피해. 공격을 10초 동안 25% 낮추고 둘레 3칸 아군을 조금 회복한다.' } },
  'pKrAnt', '둘레 3칸에 적이 넷 이상이면 세고 하나뿐이면 약하다',
  '임금이시여, 소인이 다 치우겠나이다.', '임금이시여... 만수무강.', '연속극 말투로 충성을 다한 개미',
  ['베르는 옛 연속극으로 말을 배웠다. 그래서 「통촉하여 주시옵소서」라고 한다.', '베르는 임금 곁자리를 두고 이그리트와 다툰다. 둘 다 말로는 안 한다.', '베르는 임금이 칭찬하면 더듬이가 떨린다. 본인은 모르는 줄 안다.']);      // 틀: sera

hero('gildong', 'mar', '고길동', '쌍문동 집주인', '다시 보니 선녀', DL, 'm', '#22222c', '#e8e0c8', '#7a4a2c', '#3f6fd0',
  { name: '빗자루 휘두르기', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace',
    eff: [{ t: 'dmg', m: 2.3 }, { t: 'knock', n: 1 }],
    desc: '참다못해 빗자루를 휘둘러 둘레 2칸 적에게 230%. 한 칸 밀어낸다.',
    aw: { name: '이놈들 다 나가', eff: [{ t: 'dmg', m: 3 }, { t: 'knock', n: 2 }, { t: 'status', s: 'slow', dur: 6 }],
      desc: '둘레 2칸 적에게 300%. 두 칸 밀어내고 6초 동안 느리게 한다. 목소리가 동네 끝까지 간다.' } },
  'pKrAngry', '체력이 절반 아래면 세고 90% 이상이면 약하다',
  '악! 내 집에서 다 나가라는 것이다!', '밥은... 먹고 가라는 것이다.', '어른이 되어 보니 그가 옳았다',
  ['고길동은 군식구를 넷이나 먹여 살린다. 쫓아낸다고 하고는 밥상에 숟가락을 놓는다.', '고길동의 집은 한 달에 한 번 부서진다. 고치는 값은 늘 고길동이 낸다.', '어릴 때는 고길동이 미웠다는 병사들이, 어른이 되어서는 그의 편을 든다.']);      // 틀: hunk
hero('crong', 'mar', '크롱', '꼬마 공룡', '크롱 크롱', PR, 'm', '#7ac45a', '#7ac45a', '#3f8a4a', '#f2c84a',
  { name: '크롱 크롱', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', ic: 'brace',
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'atk', p: 25, dur: 10, to: 'self' }],
    desc: '꼬리를 휘둘러 둘레 2칸 적에게 220%, 한 칸 밀어낸다. 신이 나서 내 공격이 10초 동안 25% 오른다.',
    aw: { name: '크롱도 할 수 있어', eff: [{ t: 'dmg', m: 2.9 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'atk', p: 35, dur: 12, to: 'self' }],
      desc: '둘레 2칸 적에게 290%, 두 칸 밀어낸다. 내 공격이 12초 동안 35% 오른다.' } },
  'pKrDino', '서른 살 아래면 세고 쉰 살부터는 약하다',
  '악! 크롱! 크롱 크롱인 것이다!', '크롱... 크롱인 것이다.', '할 말은 크롱 하나로 다 했다',
  ['크롱은 「크롱」만 말한다. 뽀로로는 다 알아듣는다. 가끔은 못 들은 척한다.', '크롱은 알에서 나왔다. 처음 본 뽀로로를 오래 따라다녔다.', '크롱은 먹을 것을 숨겨 둔다. 숨긴 곳을 잊어서 봄에 싹이 난다.']);      // 틀: ppopa
hero('dooly', 'mar', '둘리', '아기 공룡', '빙하 타고 온', DL, 'm', '#7ac45a', '#7ac45a', '#3f8a4a', '#f4f0e8',
  { name: '호이', tg: 'tile', rng: [1, 5], area: 'r2', fx: 'water', ic: 'wave', fall: { delay: 0.5 },
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'wet', dur: 10 }, { t: 'status', s: 'slow', dur: 6 }],
    desc: '손가락을 내밀고 주문을 외워 5칸 안에 빙하 녹은 물을 쏟는다. 둘레 2칸에 220%, 10초 동안 젖게 하고 6초 동안 느리게 한다.',
    aw: { name: '빙하 타고 내려와', eff: [{ t: 'dmg', m: 2.9 }, { t: 'status', s: 'wet', dur: 14 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -30 }],
      desc: '5칸 안, 둘레 2칸에 290%. 14초 동안 젖게 하고 8초 동안 느리게 하며 게이지를 30 깎는다.' } },
  'pKrIce', '물가에서 세고 모래 위에서 가장 약하다',
  '악! 호이! 호이인 것이다!', '엄마... 보고 싶은 것이다.', '일억 년을 자고 일어나 라면을 끓였다',
  ['둘리는 빙하 속에서 일억 년을 잤다. 그래서 아침에 잘 못 일어난다.', '둘리가 「호이」 하면 뭔가 벌어진다. 무엇이 벌어질지는 둘리도 모른다.', '둘리는 라면을 좋아한다. 노래도 지었다. 후루룩 짭짭 맛 좋은 라면.']);      // 틀: namora

hero('jinwoo', 'pike', '성진우', '그림자 임금', '홀로 오른 사냥꾼', SL, 'm', '#22222c', '#22222c', '#14141f', '#7a5ad8',
  { name: '일어나라', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'mark',
    eff: [{ t: 'dmg', m: 1.9 }, { t: 'summon', type: 'm_sword', n: 2, dur: 18, k: 0.7, ka: 1.1, kh: 0.9, kd: 1.1 }, { t: 'blink' }],
    desc: '단검을 휘둘러 둘레 적에게 190%. 18초 동안 싸울 그림자 병사 둘을 일으키고 나는 다른 자리로 옮긴다.',
    aw: { name: '임금의 땅', eff: [{ t: 'dmg', m: 2.5 }, { t: 'gauge', v: -30 }, { t: 'summon', type: 'm_sword', n: 3, dur: 22, k: 0.75, ka: 1.2, kh: 0.9, kd: 1.1 }, { t: 'blink' }],
      desc: '둘레 적에게 250%, 게이지를 30 깎는다. 22초 동안 싸울 그림자 병사 셋을 일으키고 나는 다른 자리로 옮긴다.' } },
  'pKrLevel', '싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다',
  '일어나라.', '혼자가... 아니었구나.', '가장 약한 사냥꾼으로 와서 임금으로 갔다',
  ['성진우는 날마다 팔 굽혀 펴기 백 번과 달리기를 한다. 안 하면 벌이 온다고 한다.', '성진우가 쓰러뜨린 적은 그림자 병사가 된다. 부대의 밥값은 안 늘고 일손만 는다.', '성진우의 눈에는 글자 창이 보인다고 한다. 다른 사람 눈에는 허공을 누르는 것처럼 보인다.']);      // 틀: rokki
hero('bam', 'pike', '밤', '스물다섯번째 밤', '문을 연 아이', TG, 'm', '#7a4a2c', '#f4f0e8', '#22222c', '#c8322c',
  { name: '검은 삼월', tg: 'dir', len: 5, fx: 'thunder', ic: 'bolt',
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'buff', s: 'def', p: -20, dur: 8 }, { t: 'gauge', v: 20, to: 'ally', r: 2 }],
    desc: '빛나는 바늘을 곧게 찔러 직선 5칸에 250%. 방어를 8초 동안 20% 낮춘다. 둘레 2칸 아군은 게이지 +20.',
    aw: { name: '푸른 꽃잎', eff: [{ t: 'dmg', m: 3.2 }, { t: 'buff', s: 'def', p: -25, dur: 10 }, { t: 'gauge', v: 30, to: 'ally', r: 3 }],
      desc: '직선 5칸에 320%. 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +30.' } },
  'pKrClimb', '싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다',
  '별을 보러 가는 길이라면, 저도 올라가겠습니다.', '라헬... 왜 그랬어.', '한 사람을 따라 탑의 문을 연 아이',
  ['밤은 한 사람을 따라 탑에 들어왔다. 그 사람은 밤을 밀었다. 그래도 밤은 오른다.', '밤은 배우는 게 빠르다. 남의 기술을 한 번 보면 따라 한다. 가르친 사람이 서운해한다.', '밤 곁에는 악어와 파란 머리가 붙어 다닌다. 셋이 같이 있어야 일이 풀린다.']);      // 틀: shuri
hero('hyunsu', 'pike', '차현수', '반쯤 괴물', '날개 달린 팔', SH, 'm', '#22222c', '#3a3a48', '#22222c', '#7a4fa8',
  { name: '날개 창', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn',
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'knock', n: 2 }, { t: 'gauge', v: -30 }],
    desc: '한쪽 팔이 날 선 날개로 바뀌어 둘레 2칸 적에게 220%. 두 칸 밀어내고 게이지를 30 깎는다.',
    aw: { name: '사람으로 남기', eff: [{ t: 'dmg', m: 2.9 }, { t: 'knock', n: 2 }, { t: 'gauge', v: -45 }, { t: 'gauge', v: 25, to: 'ally', r: 3 }],
      desc: '둘레 2칸 적에게 290%. 두 칸 밀어내고 게이지를 45 깎는다. 둘레 3칸 아군은 게이지 +25.' } },
  'pKrHome', '길이 좁으면 세고 사방이 트이면 약하다',
  '나는 아직 사람이야. 내일도 그럴 거야.', '달력에... 약속이 있었는데.', '괴물이 되어 가면서 끝까지 사람이었다',
  ['차현수는 방에서 안 나오던 아이였다. 세상이 무너지고 나서야 문을 열었다.', '차현수의 눈은 가끔 까맣게 변한다. 그때는 이름을 불러 줘야 돌아온다.', '차현수는 달력에 날짜를 적어 뒀다. 그날이 되기 전에 할 일이 생겨 버렸다.']);      // 틀: mbaku

hero('khun', 'arc', '쿤', '파란 머리 책사', '등대지기', TG, 'm', '#8fd0ff', '#f4f0e8', '#3f6fd0', '#22222c',
  { name: '등대 넷', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'volley',
    eff: [{ t: 'dmg', m: 1.7 }, { t: 'status', s: 'slow', dur: 6 }, { t: 'knock', n: 1 }],
    desc: '빛나는 네모 등대 넷을 띄워 적 넷에게 170%. 6초 동안 느리게 하고 한 칸 밀어낸다. 계산은 이미 끝났다.',
    aw: { name: '가방 속의 가방', eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'knock', n: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
      desc: '적 넷에게 220%. 8초 동안 느리게 하고 한 칸 밀어내며 표식을 건다.' } },
  'pKrPlan', '멀리서 쏘면 세고 적이 붙으면 약하다',
  '내 계산에 틀린 건 없어. 너만 빼고.', '이 수는... 못 읽었네.', '모두를 속이고 한 사람만은 끝내 못 속였다',
  ['쿤의 가방에서는 같은 가방이 또 나온다. 그 안에 뭐가 있는지는 본인만 안다.', '쿤은 사람을 잘 속인다. 그런데 한 친구에게만은 늘 진다.', '쿤은 악어에게 「파란 거북이」라고 불린다. 고쳐 달라고 한 지 오래됐다.']);      // 틀: kate
hero('huidong', 'arc', '희동이', '쌍문동 막내', '깨무는 아기', DL, 'm', '#22222c', '#f2c84a', '#e8862a', '#f4f0e8',
  { name: '젖병 던지기', tg: 'multi', n: 5, area: 'single', fx: 'arrow', ic: 'volley',
    eff: [{ t: 'dmg', m: 1.6 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '젖병과 장난감 다섯을 던져 적 다섯에게 160%. 깨문 자국으로 8초 동안 피해를 20% 더 받게 한다.',
    aw: { name: '으앙', eff: [{ t: 'dmg', m: 2 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'status', s: 'burn', dur: 6, p: 2 }],
      desc: '적 다섯에게 200%. 표식으로 10초 동안 피해를 25% 더 받게 하고 화상 6초. 울음소리가 뜨겁다.' } },
  'pKrBaby', '서른 살 아래면 세고 쉰 살부터는 약하다',
  '까꿍! 깨물 거야!', '맘마...', '제일 작은 식구가 제일 세게 물었다',
  ['희동이는 아직 말을 잘 못 한다. 대신 문다. 둘리 꼬리가 늘 아프다.', '희동이가 울면 온 집이 달려온다. 싸울 때도 그 울음을 쓴다.', '희동이는 기저귀를 찬 채 싸움터에 나온다. 아무도 말릴 수가 없다.']);      // 틀: klintu
hero('goni', 'arc', '고니', '화투판의 손', '전설의 타짜', TZ, 'm', '#22222c', '#7a4a2c', '#3a2d26', '#c8322c',
  { name: '패 날리기', tg: 'dir', len: 6, fx: 'fire', ic: 'bolt',
    eff: [{ t: 'dmg', m: 2.7 }, { t: 'knock', n: 2 }],
    desc: '화투 한 장을 곧게 날려 직선 6칸에 270%. 두 칸 밀어낸다. 손이 눈보다 빠르다.',
    aw: { name: '마지막 한 장', eff: [{ t: 'dmg', m: 3.4 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: -25, dur: 10 }],
      desc: '직선 6칸에 340%. 두 칸 밀어내고 방어를 10초 동안 25% 낮춘다.' } },
  'pKrCard', '세 번에 한 번은 절반만 나가고, 나머지는 조금 더 세다',
  '손은 눈보다 빠르다. 그래서 눈을 감고 친다.', '이 판은... 접는다.', '딴 것을 다 두고 빈손으로 일어났다',
  ['고니는 화투장을 손에 숨긴다. 어디 숨겼는지는 본인 손도 모른다.', '고니에게 화투를 배우겠다는 병사가 많다. 고니는 첫날에 그만두라고 가르친다.', '고니는 딴 돈을 들고 가지 않는다. 그게 제일 어려운 기술이라고 한다.']);      // 틀: cyclops

hero('mori', 'cle', '진모리', '태권 소년', '제천대성', GH, 'm', '#3a2d26', '#f4f0e8', '#22222c', '#3f6fd0',
  { name: '회축', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace',
    eff: [{ t: 'dmg', m: 3.6, type: 'magic', stat: 'mix' }, { t: 'knock', n: 2 }],
    desc: '2칸 안의 적 하나에게 뒤돌려 차기로 기공 360%. 두 칸 밀어낸다. 발이 먼저 나가고 생각은 나중에 한다.',
    aw: { name: '청룡 회축', eff: [{ t: 'dmg', m: 4.6, type: 'magic', stat: 'mix' }, { t: 'knock', n: 3 }, { t: 'gauge', v: -40 }],
      desc: '2칸 안의 적 하나에게 기공 460%. 세 칸 밀어내고 게이지를 40 깎는다.' } },
  'pKrKick', '보스나 정예 앞에서는 세고 보통 적 앞에서는 약하다',
  '센 놈 어디 있냐? 한 판 붙자!', '한 판만... 더.', '센 사람을 찾아다니다 제일 센 사람이 됐다',
  ['진모리는 싸우다가 존다. 졸면서도 발은 나간다.', '진모리는 할아버지에게 태권도를 배웠다. 숙제는 안 하고 발차기만 했다.', '진모리는 먹는 것과 싸우는 것만 안다. 둘 다 아주 잘한다.']);      // 틀: saita
hero('hyungseok', 'cle', '박형석', '두 개의 몸', '따라 하는 주먹', LK, 'm', '#22222c', '#22222c', '#3a3a48', '#f4f0e8',
  { name: '보고 배운 주먹', tg: 'multi', n: 5, area: 'single', fx: 'dark', ic: 'gust',
    eff: [{ t: 'dmg', m: 1.6, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 5 }, { t: 'blink' }],
    desc: '한 번 본 기술을 그대로 따라 하며 적 다섯 사이를 옮겨 다녀 기공 160%. 5초 동안 느리게 한다.',
    aw: { name: '몸이 기억한다', eff: [{ t: 'dmg', m: 2.1, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 7 }, { t: 'gauge', v: -25 }, { t: 'blink' }],
      desc: '적 다섯에게 기공 210%. 7초 동안 느리게 하고 게이지를 25 깎는다.' } },
  'pKrCopy', '싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다',
  '겉모습이 다가 아니야. 나도 그걸 늦게 알았어.', '편의점... 교대 시간인데.', '두 몸으로 살며 한 마음을 지켰다',
  ['박형석은 몸이 둘이다. 한쪽이 자면 다른 쪽이 깬다. 그래서 잠을 못 잔다.', '박형석은 싸움을 한 번 보면 따라 한다. 처음 배운 것은 편의점 손님에게서였다.', '박형석은 밤에 편의점에서 일한다. 낮의 그를 아는 사람은 밤의 그를 못 알아본다.']);      // 틀: kurt
hero('ttochi', 'cle', '또치', '서커스 타조', '잘난 척 타조', DL, 'f', '#f2a03a', '#8a5a3c', '#f2a03a', '#f4f0e8',
  { name: '타조 발차기', tg: 'self', area: 'r2', side: 'enemy', fx: 'chi', ic: 'brace',
    eff: [{ t: 'dmg', m: 2, type: 'magic', stat: 'mix' }, { t: 'knock', n: 1 }, { t: 'gauge', v: 25, to: 'ally', r: 2 }],
    desc: '긴 다리로 걷어차 둘레 2칸 적에게 기공 200%, 한 칸 밀어낸다. 잘난 척에 힘이 나서 둘레 2칸 아군은 게이지 +25.',
    aw: { name: '서커스의 별', eff: [{ t: 'dmg', m: 2.6, type: 'magic', stat: 'mix' }, { t: 'knock', n: 2 }, { t: 'gauge', v: 35, to: 'ally', r: 3 }, { t: 'status', s: 'slow', dur: 6 }],
      desc: '둘레 2칸 적에게 기공 260%, 두 칸 밀어내고 6초 동안 느리게 한다. 둘레 3칸 아군은 게이지 +35.' } },
  'pKrCircus', '둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '나로 말할 것 같으면 서커스의 별이었지.', '박수... 쳐 줘.', '서커스에서 달아나 남의 집 안방을 차지했다',
  ['또치는 서커스에서 달아났다. 지금도 박수 소리가 나면 저절로 인사를 한다.', '또치는 자기가 제일 똑똑하다고 믿는다. 그 집에서는 정말 그럴지도 모른다.', '또치는 머리를 땅에 박지 않는다. 그건 헛소문이라고 본인이 길게 말했다.']);      // 틀: shangchi

hero('dukchun', 'mon', '덕춘', '월직 차사', '저승의 길잡이', SG, 'f', '#22222c', '#22222c', '#14141f', '#c8322c',
  { name: '망자의 변호', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp',
    eff: [{ t: 'buff', s: 'shd', m: 0.9, dur: 12 }, { t: 'cleanse' }, { t: 'heal', m: 0.9 }],
    desc: '두 손을 모아 빈다. 모든 아군에게 마공의 90%만큼 보호막을 치고 상태 이상을 푼다. 마공의 90%만큼 회복.',
    aw: { name: '귀인이십니다', eff: [{ t: 'buff', s: 'shd', m: 1.3, dur: 14 }, { t: 'cleanse' }, { t: 'heal', m: 1.3 }, { t: 'gauge', v: 20 }],
      desc: '모든 아군에게 마공의 130%만큼 보호막을 치고 상태 이상을 푼다. 마공의 130%만큼 회복, 게이지 +20.' } },
  'pKrGuide', '체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '걱정 마세요. 제가 끝까지 모시겠습니다.', '다음 삶은... 꼭 좋을 거예요.', '남을 저승까지 바래다주다 제 길을 늦게 갔다',
  ['덕춘은 망자의 지난 삶을 본다. 좋은 일을 찾으면 본인이 더 기뻐한다.', '덕춘은 화를 못 낸다. 낼 일이 생기면 대신 운다.', '덕춘은 저승길에서 길을 안 잃는다. 이승의 시장에서는 잃는다.']);      // 틀: sue
hero('sinbi', 'mon', '신비', '아파트 도깨비', '백 살 넘은 꼬마', SB, 'm', '#f2c84a', '#f2c84a', '#e8862a', '#3f8a4a',
  { name: '도깨비 방망이', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'horn',
    eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12 }, { t: 'gauge', v: 25 }, { t: 'cleanse' }],
    desc: '방망이를 두드려 기운을 낸다. 모든 아군의 공격이 12초 동안 20% 오르고 게이지 +25, 상태 이상을 푼다.',
    aw: { name: '금 나와라 뚝딱', eff: [{ t: 'buff', s: 'atk', p: 25, dur: 14 }, { t: 'gauge', v: 35 }, { t: 'cleanse' }, { t: 'heal', m: 1.2 }],
      desc: '모든 아군의 공격이 14초 동안 25% 오르고 게이지 +35, 상태 이상을 푼다. 마공의 120%만큼 회복.' } },
  'pKrGoblin', '쉰 살부터 세고 서른 살 아래면 약하다',
  '귀신이 나타났다! 나는 저 뒤에 있을게!', '초콜릿... 한 개만.', '백 년을 살고도 귀신이 무서웠다',
  ['신비는 백 살이 넘은 도깨비다. 그런데 귀신만 보면 아이들 뒤로 숨는다.', '신비는 초콜릿을 주면 뭐든 한다. 부대의 초콜릿은 그래서 늘 모자란다.', '신비는 오래된 아파트 지하에 산다. 집세는 한 번도 낸 적이 없다.']);      // 틀: peggy
hero('dokja', 'mon', '김독자', '하나뿐인 독자', '이야기의 끝을 본', OR, 'm', '#22222c', '#f4f0e8', '#22222c', '#3a3a48',
  { name: '책갈피', tg: 'self', area: 'all', side: 'ally', fx: 'holy', ic: 'horn',
    eff: [{ t: 'heal', m: 1.3 }, { t: 'gauge', v: 30 }, { t: 'buff', s: 'atk', p: 15, dur: 10 }],
    desc: '다음 줄을 미리 읽고 일러 준다. 모든 아군을 마공의 130%만큼 회복하고 게이지 +30, 공격이 10초 동안 15% 오른다.',
    aw: { name: '전지적 독자 시점', eff: [{ t: 'heal', m: 1.8 }, { t: 'cleanse' }, { t: 'gauge', v: 40 }, { t: 'buff', s: 'atk', p: 20, dur: 12 }],
      desc: '모든 아군을 마공의 180%만큼 회복하고 상태 이상을 푼다. 게이지 +40, 공격이 12초 동안 20% 오른다.' } },
  'pKrReader', '싸움에서 처음 쓸 때 세고 그다음부터는 약하다',
  '이 이야기의 끝을 아는 건 나뿐이다.', '이 이야기... 재미있었어.', '끝까지 읽은 단 한 사람이 끝을 바꿨다',
  ['김독자는 아무도 안 읽는 긴 이야기를 혼자 끝까지 읽었다. 그게 쓸모가 있을 줄은 몰랐다.', '김독자는 걸핏하면 제 몸을 던진다. 일행은 그때마다 화를 내고 다음에도 또 속는다.', '김독자의 흰 겉옷은 안 더러워진다. 빨래를 싫어해서 그런 옷을 골랐다.']);      // 틀: profx

hero('jongin', 'mag', '최종인', '불꽃 사냥꾼', '가장 뜨거운 사람', SL, 'm', '#c8322c', '#22222c', '#14141f', '#e8862a',
  { name: '불꽃 창', tg: 'enemy', rng: [1, 4], fx: 'holy', ic: 'sun',
    eff: [{ t: 'dmg', m: 3.8, type: 'magic' }, { t: 'knock', n: 2 }],
    desc: '4칸 안의 적 하나에게 불로 빚은 창을 던져 마법 380%. 두 칸 밀어낸다.',
    aw: { name: '불의 임금', eff: [{ t: 'dmg', m: 4.8, type: 'magic' }, { t: 'knock', n: 3 }, { t: 'gauge', v: -40 }],
      desc: '4칸 안의 적 하나에게 마법 480%. 세 칸 밀어내고 게이지를 40 깎는다. 안경에 김이 서린다.' } },
  'pKrFire', '체력이 90% 이상이면 세고 절반 아래면 약하다',
  '내 불은 뜨겁고, 내 사람들은 안 다친다.', '불은... 아직 안 꺼졌어.', '붉은 머리만큼 뜨겁게 제 사람을 지켰다',
  ['최종인은 손끝에서 불을 낸다. 부대의 솥은 그가 오면 금방 끓는다.', '최종인은 안경을 쓴다. 불 앞에서는 김이 서려서 자주 닦는다.', '최종인은 제 사람이 다치는 것을 못 본다. 그래서 늘 맨 앞에 선다.']);      // 틀: sentry
hero('rai', 'mag', '라이', '잠에서 깬 귀족', '피의 임금', NB, 'm', '#22222c', '#22222c', '#14141f', '#c8322c',
  { name: '블러드 필드', tg: 'self', area: 'r3', side: 'enemy', fx: 'thunder', ic: 'drain',
    eff: [{ t: 'dmg', m: 2, type: 'magic' }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: -25, dur: 8 }],
    desc: '붉은 기운을 펼쳐 둘레 3칸 적에게 마법 200%, 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다.',
    aw: { name: '무릎 꿇어라', eff: [{ t: 'dmg', m: 2.7, type: 'magic' }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: -30, dur: 10 }, { t: 'gauge', v: -30 }],
      desc: '둘레 3칸 적에게 마법 270%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다.' } },
  'pKrNoble', '싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다',
  '무릎 꿇어라.', '라면은... 불었겠군.', '팔백이십 년을 자고 일어나 학교에 갔다',
  ['라이는 팔백이십 년을 잤다. 깨어나서 처음 한 일은 길을 잃는 것이었다.', '라이는 라면을 좋아한다. 다 불을 때까지 지켜보다가 먹는다.', '라이는 문 여는 법과 전화 받는 법을 모른다. 그런데 교복은 잘 어울린다.']);      // 틀: magneto
hero('gangrim', 'mag', '강림', '저승 차사', '삼차사의 맏이', SG, 'm', '#22222c', '#22222c', '#14141f', '#c8322c',
  { name: '저승 포박', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', fall: { delay: 0.4 },
    eff: [{ t: 'dmg', m: 1.9, type: 'magic' }, { t: 'status', s: 'slow', dur: 9 }, { t: 'gauge', v: -30 }],
    desc: '붉은 밧줄을 6칸까지 던져 둘레 2칸을 묶는다. 마법 190%, 9초 동안 느리게 하고 게이지를 30 깎는다.',
    aw: { name: '차사의 명', eff: [{ t: 'dmg', m: 2.6, type: 'magic' }, { t: 'status', s: 'slow', dur: 12 }, { t: 'gauge', v: -45 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
      desc: '6칸 안, 둘레 2칸에 마법 260%. 12초 동안 느리게 하고 게이지를 45 깎으며 표식을 건다.' } },
  'pKrReaper', '둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다',
  '이름을 세 번 부르면 따라와야 한다.', '이번에는... 내 차례군.', '남의 마지막 길만 걷다 제 길을 맨 나중에 갔다',
  ['강림은 이름을 세 번 불러 데려간다. 그래서 이름이 긴 사람을 싫어한다.', '강림은 웃지 않는다. 웃으면 망자들이 더 무서워한다.', '강림은 천 년 동안 쉬는 날이 없었다. 쉬는 법을 잊었다고 한다.']);      // 틀: reed

hero('sooyoung', 'sha', '한수영', '검은 불꽃의 글쟁이', '베낀 적 없는 사람', OR, 'f', '#22222c', '#f4f0e8', '#22222c', '#22222c',
  { name: '분신', tg: 'enemy', rng: [1, 3], fx: 'dark', ic: 'mark',
    eff: [{ t: 'dmg', m: 3.2, type: 'magic' }, { t: 'buff', s: 'atk', p: -30, dur: 10 }, { t: 'blink' }],
    desc: '나를 하나 더 만들어 3칸 안의 적 하나를 덮쳐 마법 320%. 공격을 10초 동안 30% 낮추고 나는 자리를 옮긴다.',
    aw: { name: '흑염', eff: [{ t: 'dmg', m: 4, type: 'magic' }, { t: 'buff', s: 'atk', p: -35, dur: 12 }, { t: 'gauge', v: -40 }, { t: 'blink' }],
      desc: '3칸 안의 적 하나에게 마법 400%. 공격을 12초 동안 35% 낮추고 게이지를 40 깎는다.' } },
  'pKrWriter', '세 번에 한 번은 절반만 나가고, 나머지는 조금 더 세다',
  '베낀 거 아니거든? 비슷하게 떠올랐을 뿐이야.', '다음 편은... 네가 써.', '이야기를 지어내어 한 사람을 살렸다',
  ['한수영은 글을 쓴다. 남의 글과 닮았다는 말을 들으면 사흘을 화낸다.', '한수영은 레몬 사탕을 입에 물고 다닌다. 뺏으면 싸움이 난다.', '한수영은 입이 험하다. 그런데 일행이 다치면 제일 먼저 뛰어온다.']);      // 틀: mystique
hero('frank', 'sha', '프랑켄슈타인', '귀족의 집사', '어둠의 창', NB, 'm', '#f2d25c', '#f4f0e8', '#22222c', '#7a4fa8',
  { name: '다크 스피어', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'dark', ic: 'drain', fall: { delay: 0.6 },
    eff: [{ t: 'dmg', m: 2.4, type: 'magic' }, { t: 'gauge', v: -40 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '보랏빛 창을 6칸 안에 떨어뜨린다. 둘레 2칸에 마법 240%, 게이지를 40 깎고 표식으로 8초 동안 피해를 20% 더 받게 한다.',
    aw: { name: '봉인 해제', eff: [{ t: 'dmg', m: 3.1, type: 'magic' }, { t: 'gauge', v: -55 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'status', s: 'slow', dur: 8 }],
      desc: '6칸 안, 둘레 2칸에 마법 310%. 게이지를 55 깎고 표식을 걸며 8초 동안 느리게 한다. 웃음이 무서워진다.' } },
  'pKrButler', '체력이 90% 이상이면 세고 절반 아래면 약하다',
  '제 집 바닥에 흘린 과자는 주워 주시겠습니까?', '주인님... 차가 식습니다.', '주인의 찻잔과 집 바닥을 끝까지 지켰다',
  ['프랑켄슈타인은 집을 아낀다. 손님이 과자를 흘리면 웃는다. 그 웃음이 제일 무섭다.', '프랑켄슈타인은 앞치마를 두르고 요리를 한다. 그 앞치마 그대로 싸운 적도 있다.', '프랑켄슈타인은 주인이 라면을 불려 먹어도 말리지 않는다. 대신 조용히 한숨을 쉰다.']);      // 틀: doom
hero('agwi', 'sha', '아귀', '화투판의 무서운 눈', '속이면 안 되는 사람', TZ, 'm', '#3a3a48', '#3a3a48', '#22222c', '#c8a04a',
  { name: '싸늘한 눈길', tg: 'enemy', rng: [1, 5], fx: 'dark', ic: 'drain',
    eff: [{ t: 'dmg', m: 3.4, type: 'magic' }, { t: 'gauge', v: -60 }, { t: 'status', s: 'slow', dur: 8 }],
    desc: '판 너머로 지켜본다. 5칸 안의 적 하나에게 마법 340%, 게이지를 60 깎고 8초 동안 느리게 한다. 가슴에 찬 바람이 분다.',
    aw: { name: '밑장 잡기', eff: [{ t: 'dmg', m: 4.2, type: 'magic', drain: 0.3 }, { t: 'gauge', v: -80 }, { t: 'buff', s: 'atk', p: -30, dur: 10 }],
      desc: '5칸 안의 적 하나에게 마법 420%. 준 피해의 30%를 회복하고, 게이지를 80 깎고 공격을 10초 동안 30% 낮춘다.' } },
  'pKrStare', '둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다',
  '동작 그만. 밑에서 한 장 뺐지?', '내 패가... 틀렸나.', '남의 손만 보다가 제 패를 못 봤다',
  ['아귀 앞에서는 다들 손을 탁자 위에 올려 둔다. 숨기면 더 무섭기 때문이다.', '아귀는 색안경을 낀다. 눈이 어디를 보는지 아무도 모른다.', '아귀와 화투를 치면 지는 것보다 이기는 것이 더 무섭다.']);      // 틀: beida
DS.WI_KR_IDS = list.map(function (w) { return w.id; });
DS.WI_PARODY_IDS = (DS.WI_PARODY_IDS || []).concat(DS.WI_KR_IDS);
DS.WI_LIST = DS.WI_LIST.concat(list);
list.forEach(function (w) { DS.WI[w.id] = w; });
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var list = [], CON = DS.WI_PARODY_CON = DS.WI_PARODY_CON || {};
function mood(base, up, down) {
  return function (sim, u, t) {
    var C = DS.WI_CON || {}, f = C[base] || C.none, r = (f ? f(sim, u, t) : null) || [1, ''], k = r[0];
    return [k, k > 1 ? up : k < 1 ? down : ''];
  };
}
CON.pScrNight = mood('alone', '혼자 움직인다', '곁이 시끄럽다');
CON.pScrTruth = mood('hurtAllies', '지킬 사람들이 있다', '지킬 일이 없다');
CON.pScrDwarf = mood('outnum', '셀 적이 많다', '셀 적이 모자라다');
CON.pScrSpeed = mood('first', '아직 아무도 못 봤다', '이제 눈에 익었다');
CON.pScrToy = mood('allies', '친구들이 곁에 있다', '방에 혼자 남았다');
CON.pScrChat = mood('luck', '말이 먹혔다', '아무도 안 듣는다');
CON.pScrSun = mood('hpHigh', '햇볕을 듬뿍 쬈다', '햇볕이 모자라다');
CON.pScrSpace = mood('young', '아직 새 장난감이다', '건전지가 닳았다');
CON.pScrBelieve = mood('allies', '믿는 사람이 많다', '믿는 사람이 없다');
CON.pScrSwamp = mood('alone', '늪이 조용하다', '손님이 너무 많다');
CON.pScrDad = mood('hurtAllies', '식구가 다쳤다', '다들 멀쩡하다');
CON.pScrRoar = mood('elder', '이백 살의 관록', '아직 털이 보송하다');
CON.pScrSidekick = mood('allies', '짝이 곁에 있다', '혼자 남았다');
CON.pScrWay = mood('hurtAllies', '지킬 아이가 있다', '다들 멀쩡하다');
CON.pScrRing = mood('time', '길에 익숙해졌다', '아직 고향 생각뿐이다');
CON.pScrTry = mood('young', '패기가 넘친다', '이제 지친 선배다');
CON.pScrCat = mood('far', '지붕 위는 멀다', '꼬리를 밟혔다');
CON.pScrHustle = mood('luck', '판이 먹혔다', '판이 들켰다');
CON.pScrDumpling = mood('hpLow', '배가 고프다', '배가 부르다');
CON.pScrScroll = mood('boss', '겨룰 만한 상대다', '시시한 상대다');
CON.pScrMom = mood('hurtAllies', '아이들이 다쳤다', '다들 멀쩡하다');
CON.pScrLamp = mood('first', '첫 소원이다', '소원을 다 썼다');
CON.pScrHug = mood('nowater', '녹을 걱정이 없다', '발밑이 질척하다');
CON.pScrChild = mood('young', '아직 아기다', '어른이 되어 버렸다');
CON.pScrScar = mood('hpLow', '흉터가 아프다', '흉터가 조용하다');
CON.pScrBook = mood('classes', '배울 것이 많다', '배울 것이 없다');
CON.pScrWise = mood('elder', '나이만큼 안다', '아직 덜 살았다');
CON.pScrLaugh = mood('duel', '맞수가 왔다', '구경꾼만 많다');
CON.pScrAlways = mood('hpHigh', '마음을 닫았다', '마음이 흔들린다');
CON.pScrEye = mood('boss', '볼 만한 상대다', '눈길도 아깝다');
function hero(id, cls, n, t, at, set, sex, hair, a, A, b, sk, weakness, d, q, lw, ep, an) {
  var key = 'par' + id;
  sk.fl = q;
  list.push({ id: id, cls: cls, n: n, t: t, at: at, era: { rg: '어느 채널', age: '토요일 아침', set: [set] },
    look: { hat: key, back: key, prop: key, front: key, sx: sex, hair: hair, px: a,
      pal: { a: a, A: A, b: b, q: a, Q: A, m: '#d8d2c4' } },
    sk: sk, con: { k: weakness, d: d }, q: q, lw: lw, ep: ep, an: an });
}
var DC = '정의의 동맹', HP = '마법 학교', SW = '머나먼 은하', LR = '반지 원정대', TS = '장난감 방', SK = '늪', KP = '평화의 골짜기', FZ = '겨울 왕국', IN = '초능력 식구', NL = '네버랜드', AL = '요술 램프', ZT = '동물들의 도시';

hero('batman', 'inf', '배트맨', '어둠의 기사', '고담의 그림자', DC, 'm', '#22222c', '#3a3a48', '#22222c', '#f2c84a',
  { name: '어둠 속의 주먹', tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', ic: 'skewer',
    eff: [{ t: 'dmg', m: 2.6, drain: 0.3 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '연막 속에서 둘레 적에게 260%. 준 피해의 30%를 회복하고, 표식으로 8초 동안 피해를 20% 더 받게 한다. 준비는 어제 끝냈다.',
    aw: { name: '나는 밤이다', eff: [{ t: 'dmg', m: 3.3, drain: 0.4 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'buff', s: 'atk', p: 20, dur: 10, to: 'self' }],
      desc: '둘레 적에게 330%. 준 피해의 40%를 회복하고 표식을 건다. 내 공격이 10초 동안 20% 오른다.' } },
  'pScrNight', '둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다',
  '초능력은 없다. 대신 준비를 했다.', '알프레드... 저녁은 됐어.', '초능력 하나 없이 맨 앞에 섰다',
  ['배트맨은 초능력이 없다. 대신 허리띠에 없는 것이 없다. 상어 쫓는 약도 있다.', '배트맨은 웃지 않는다. 집사만이 그가 웃은 날을 안다.', '배트맨은 밤에만 일한다. 낮에는 회사 회의에서 존다.']);      // 틀: wolvie
hero('wonder', 'inf', '원더우먼', '아마존의 공주', '진실의 올가미', DC, 'f', '#22222c', '#c8322c', '#2f4fa8', '#f2c84a',
  { name: '진실의 올가미', tg: 'dir', len: 5, fx: 'slash', ic: 'brace',
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'taunt', dur: 5 }, { t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 10, to: 'ally', r: 2 }],
    desc: '빛나는 올가미를 던져 직선 5칸에 220%. 5초 동안 나를 노리게 하고, 팔찌로 막아 둘레 2칸 아군에게 공격의 80%만큼 보호막.',
    aw: { name: '팔찌 부딪치기', eff: [{ t: 'dmg', m: 2.8 }, { t: 'taunt', dur: 6 }, { t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 12, to: 'ally', r: 3 }],
      desc: '직선 5칸에 280%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 120%만큼 보호막.' } },
  'pScrTruth', '체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '올가미에 묶이면 참말만 하게 돼. 해 볼래?', '섬이... 그립네.', '참말만 하게 만들고 저도 거짓이 없었다',
  ['원더우먼의 올가미에 묶이면 참말만 나온다. 부대의 간식 도둑이 그렇게 잡혔다.', '원더우먼의 팔찌는 화살을 튕긴다. 날아오는 과일도 튕긴다.', '원더우먼은 섬에서 왔다. 처음 본 아이스크림 앞에서 한참 서 있었다.']);      // 틀: stibu
hero('gimli', 'inf', '김리', '난쟁이 전사', '글로인의 아들', LR, 'm', '#a8502c', '#7a4a2c', '#4a3520', '#c9d2e4',
  { name: '도끼 돌진', tg: 'dir', len: 4, dash: true, fx: 'charge', ic: 'charge',
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'taunt', dur: 6 }, { t: 'knock', n: 1 }],
    desc: '도끼를 들고 직선 4칸을 달려 250%. 6초 동안 나를 노리게 하고 한 칸 밀어낸다. 다리는 짧아도 먼저 닿는다.',
    aw: { name: '던져 줘', eff: [{ t: 'dmg', m: 3.2 }, { t: 'taunt', dur: 7 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self' }],
      desc: '직선 4칸을 달려 320%. 7초 동안 나를 노리게 하고 두 칸 밀어낸다. 내 방어가 10초 동안 30% 오른다.' } },
  'pScrDwarf', '둘레 3칸에 적이 아군보다 둘 이상 많으면 세고 아군이 더 많으면 약하다',
  '마흔둘! 요정 녀석은 몇이나 잡았나?', '요정한테는... 말하지 마.', '요정과 내기를 하다가 벗이 되었다',
  ['김리는 잡은 적의 수를 센다. 요정 친구와 내기를 하기 때문이다.', '김리는 던져지는 것을 싫어한다. 딱 한 번 던져 달라고 했다. 요정한테는 비밀이다.', '김리의 수염은 땋아져 있다. 풀면 본인도 못 땋는다.']);      // 틀: redg

hero('flash', 'cav', '플래시', '가장 빠른 사나이', '번개의 길', DC, 'm', '#c8322c', '#c8322c', '#7a1c20', '#f2c84a',
  { name: '번개 달리기', tg: 'multi', n: 4, area: 'single', fx: 'slash', ic: 'gust',
    eff: [{ t: 'dmg', m: 2 }, { t: 'status', s: 'mark', dur: 8, p: 20 }, { t: 'blink' }],
    desc: '번개를 끌며 적 넷 사이를 달려 200%. 표식으로 8초 동안 피해를 20% 더 받게 한다.',
    aw: { name: '시간보다 빠르게', eff: [{ t: 'dmg', m: 2.6, drain: 0.3 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'blink' }],
      desc: '적 넷에게 260%. 준 피해의 30%를 회복하고, 표식으로 10초 동안 피해를 25% 더 받게 한다.' } },
  'pScrSpeed', '싸움에서 처음 쓸 때 세고 그다음부터는 약하다',
  '미안, 늦었지? 아, 내가 제일 먼저 왔구나.', '이번엔... 좀 천천히.', '가장 빨랐는데 약속에는 늘 늦었다',
  ['플래시는 세상에서 제일 빠르다. 그런데 약속에는 늘 늦는다.', '플래시는 달리면 배가 고프다. 부대 밥의 절반은 그가 먹는다.', '플래시가 지나가면 빨래가 다 마른다. 가끔은 날아간다.']);      // 틀: dpool
hero('woody', 'cav', '우디', '보안관 인형', '앤디의 장난감', TS, 'm', '#7a4a2c', '#f2c84a', '#7a4a2c', '#c8322c',
  { name: '달려라 불스아이', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof',
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'knock', n: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '장난감 말을 타고 직선 6칸을 달려 250%, 한 칸 밀어낸다. 표식으로 8초 동안 피해를 20% 더 받게 한다.',
    aw: { name: '내 장화 속에 뱀이', eff: [{ t: 'dmg', m: 3.2 }, { t: 'knock', n: 2 }, { t: 'status', s: 'slow', dur: 6 }],
      desc: '직선 6칸을 달려 320%, 두 칸 밀어내고 6초 동안 느리게 한다.' } },
  'pScrToy', '둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '내 장화 속에 뱀이 있다!', '잘 가... 파트너.', '아이가 자랄 때까지 곁을 지킨 장난감',
  ['우디는 등의 줄을 당기면 말을 한다. 같은 말이 몇 가지 돌아가며 나온다.', '우디는 사람이 보면 쓰러져 가만히 있는다. 싸움 중에도 가끔 그런다.', '우디의 장화 바닥에는 아이 이름이 적혀 있다. 지워질까 봐 살살 걷는다.']);      // 틀: skat
hero('donkey', 'cav', '동키', '말 많은 당나귀', '용의 신랑', SK, 'm', '#8a8a94', '#8a8a94', '#5a5a68', '#f4f0e8',
  { name: '끝없는 수다', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof',
    eff: [{ t: 'dmg', m: 2.4 }, { t: 'taunt', dur: 5 }, { t: 'status', s: 'slow', dur: 5 }],
    desc: '떠들면서 직선 6칸을 달려 240%. 시끄러워서 5초 동안 나를 노리게 하고 5초 동안 느리게 한다.',
    aw: { name: '아직 멀었어?', eff: [{ t: 'dmg', m: 3.1 }, { t: 'taunt', dur: 6 }, { t: 'status', s: 'slow', dur: 7 }, { t: 'knock', n: 1 }],
      desc: '직선 6칸을 달려 310%. 6초 동안 나를 노리게 하고 7초 동안 느리게 하며 한 칸 밀어낸다.' } },
  'pScrChat', '세 번에 한 번은 절반만 나가고, 나머지는 조금 더 세다',
  '아직 멀었어? 아직 멀었어? 지금은?', '와플... 만들어 줄게.', '끝까지 따라와서 끝내 친구가 되었다',
  ['동키는 쉬지 않고 말한다. 잘 때도 말한다. 꿈에서도 누가 듣고 있다.', '동키는 혼자 있기 싫어한다. 그래서 늪까지 따라왔다.', '동키의 아내는 용이다. 어떻게 만났는지 물으면 이야기가 사흘 간다.']);      // 틀: jjangi

hero('superman', 'fly', '슈퍼맨', '강철의 사나이', '내일의 사람', DC, 'm', '#22222c', '#2f4fa8', '#c8322c', '#f2c84a',
  { name: '눈에서 나가는 빛', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'meteor', fall: { delay: 0.4 },
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'burn', dur: 6, p: 2 }],
    desc: '하늘에서 눈으로 붉은 빛을 쏜다. 2~6칸 밖, 둘레 2칸에 220%와 화상 6초. 안경은 미리 벗어 뒀다.',
    aw: { name: '하늘에서 내려온 사람', eff: [{ t: 'dmg', m: 2.9 }, { t: 'status', s: 'burn', dur: 8, p: 3 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
      desc: '2~6칸 밖, 둘레 2칸에 290%와 화상 8초. 표식으로 8초 동안 피해를 20% 더 받게 한다.' } },
  'pScrSun', '체력이 90% 이상이면 세고 절반 아래면 약하다',
  '저건 새도 아니고 날틀도 아니야. 나야.', '안경을... 돌려줘.', '안경 하나로 모두를 속인 사나이',
  ['슈퍼맨은 안경을 쓰면 아무도 못 알아본다. 부대도 처음에는 속았다.', '슈퍼맨은 초록 돌을 무서워한다. 부대의 옥 반지는 그래서 다 치웠다.', '슈퍼맨은 전화 상자에서 옷을 갈아입었다. 요즘은 상자가 없어서 곤란하다.']);      // 틀: toni
hero('buzz', 'fly', '버즈', '우주 전사 장난감', '무한한 공간 저 너머', TS, 'm', '#f4f0e8', '#f4f0e8', '#3f8a4a', '#7a4fa8',
  { name: '멋지게 떨어지기', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'dive', ic: 'dive', fall: { delay: 0.4 },
    eff: [{ t: 'dmg', m: 2.3 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'shd', m: 0.6, stat: 'atk', dur: 10, to: 'ally', r: 2 }],
    desc: '날개를 펴고 2~6칸 밖으로 내리꽂아 둘레 2칸에 230%, 한 칸 밀어낸다. 둘레 2칸 아군에게 공격의 60%만큼 보호막.',
    aw: { name: '무한한 공간 저 너머로', eff: [{ t: 'dmg', m: 3 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 12, to: 'ally', r: 3 }],
      desc: '둘레 2칸에 300%, 두 칸 밀어낸다. 둘레 3칸 아군에게 공격의 100%만큼 보호막.' } },
  'pScrSpace', '서른 살 아래면 세고 쉰 살부터는 약하다',
  '무한한 공간 저 너머로!', '이건 나는 게... 아니야.', '나는 게 아니라 멋지게 떨어진 것이었다',
  ['버즈는 자기가 진짜 우주 전사인 줄 알았다. 장난감인 걸 안 날은 차를 마셨다.', '버즈의 팔에는 빛이 나는 단추가 있다. 누르면 빨간 불만 들어온다.', '버즈는 다른 말로 바꾸면 춤을 춘다. 본인은 그 일을 기억 못 한다.']);      // 틀: sam
hero('tinker', 'fly', '팅커벨', '요정', '종소리 요정', NL, 'f', '#f2d25c', '#7ac45a', '#3f8a4a', '#fff1b6',
  { name: '요정 가루', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'gust',
    eff: [{ t: 'dmg', m: 1.7 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'gauge', v: 20, to: 'ally', r: 3 }],
    desc: '반짝이는 가루를 뿌려 적 넷에게 170%. 표식으로 10초 동안 피해를 25% 더 받게 한다. 둘레 3칸 아군은 게이지 +20.',
    aw: { name: '믿으면 난다', eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'mark', dur: 12, p: 30 }, { t: 'gauge', v: 30, to: 'ally', r: 3 }, { t: 'blink' }],
      desc: '적 넷에게 220%. 표식으로 12초 동안 피해를 30% 더 받게 한다. 둘레 3칸 아군은 게이지 +30. 나는 자리를 옮긴다.' } },
  'pScrBelieve', '둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '딸랑딸랑! (화났다는 뜻이다)', '손뼉을... 쳐 줘.', '손뼉 소리만큼만 빛났다',
  ['팅커벨은 종소리로 말한다. 화가 나면 종소리가 빨라진다.', '팅커벨은 몸이 작아서 한 번에 한 가지 마음만 든다. 샘이 나면 샘만 난다.', '팅커벨의 가루를 맞으면 난다. 즐거운 생각을 해야 한다. 싸움 중에는 어렵다.']);      // 틀: joaquin

hero('shrek', 'mar', '슈렉', '늪의 괴물', '양파 같은 사나이', SK, 'm', '#7ac45a', '#f4f0e8', '#7a5a3c', '#7ac45a',
  { name: '내 늪에서 나가', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace',
    eff: [{ t: 'dmg', m: 2.3 }, { t: 'knock', n: 1 }],
    desc: '크게 으르렁거려 둘레 2칸 적에게 230%. 한 칸 밀어낸다.',
    aw: { name: '괴물의 포효', eff: [{ t: 'dmg', m: 3 }, { t: 'knock', n: 2 }, { t: 'status', s: 'slow', dur: 6 }],
      desc: '둘레 2칸 적에게 300%. 두 칸 밀어내고 6초 동안 느리게 한다. 귀지로 초도 만든다.' } },
  'pScrSwamp', '둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다',
  '악! 내 늪에서 다 나가라는 것이다!', '양파에는... 겹이 있는 것이다.', '겉은 괴물이고 속은 여러 겹이었다',
  ['슈렉은 혼자 살고 싶어 한다. 그런데 늪에는 날마다 손님이 온다.', '슈렉은 괴물이 양파 같다고 한다. 겹이 있어서다. 냄새 때문이 아니라고 한다.', '슈렉의 귀는 나팔처럼 생겼다. 귀지로 초를 만든다. 선물로는 안 받는 게 좋다.']);      // 틀: hunk
hero('incredible', 'mar', '인크레더블', '힘센 아빠', '돌아온 영웅', IN, 'm', '#e8d08a', '#c8322c', '#22222c', '#f2a03a',
  { name: '아빠의 한 방', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace',
    eff: [{ t: 'dmg', m: 2.4 }, { t: 'knock', n: 1 }, { t: 'taunt', dur: 5 }],
    desc: '허리를 삐끗해 가며 둘레 2칸 적에게 240%, 한 칸 밀어낸다. 5초 동안 나를 노리게 한다.',
    aw: { name: '가족이 먼저다', eff: [{ t: 'dmg', m: 3.1 }, { t: 'knock', n: 2 }, { t: 'taunt', dur: 6 }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self' }],
      desc: '둘레 2칸 적에게 310%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 내 방어가 10초 동안 30% 오른다.' } },
  'pScrDad', '체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '악! 망토는 절대 안 다는 것이다!', '옷은... 아직 맞는 것이다.', '옛 옷이 안 맞아도 식구는 지켰다',
  ['인크레더블은 옛 옷이 작아졌다. 옷이 줄었다고 우긴다.', '인크레더블은 회사 책상을 부순 적이 있다. 화가 나서가 아니라 일어나다가 그랬다.', '인크레더블의 옷을 지은 사람은 망토를 절대 안 단다. 까닭을 물으면 한 시간 걸린다.']);      // 틀: thing
hero('chewie', 'mar', '츄바카', '털북숭이 조종사', '이백 살 벗', SW, 'm', '#8a5a3c', '#8a5a3c', '#5a3a26', '#3a3a48',
  { name: '우렁찬 울음', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', ic: 'brace',
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'atk', p: 25, dur: 10, to: 'self' }],
    desc: '크게 울며 두 팔을 휘둘러 둘레 2칸 적에게 220%, 한 칸 밀어낸다. 신이 나서 내 공격이 10초 동안 25% 오른다.',
    aw: { name: '팔을 뽑는 버릇', eff: [{ t: 'dmg', m: 2.9 }, { t: 'knock', n: 2 }, { t: 'buff', s: 'atk', p: 35, dur: 12, to: 'self' }],
      desc: '둘레 2칸 적에게 290%, 두 칸 밀어낸다. 내 공격이 12초 동안 35% 오른다.' } },
  'pScrRoar', '쉰 살부터 세고 서른 살 아래면 약하다',
  '악! 으어어어엉인 것이다!', '으어엉... 인 것이다.', '말은 못 알아들어도 마음은 다 알았다',
  ['츄바카는 울음으로 말한다. 벗 한 사람만 알아듣는다. 나머지는 고개만 끄덕인다.', '츄바카는 놀이에서 지면 화를 낸다. 그래서 다들 져 준다.', '츄바카는 이백 살이 넘었다. 털갈이 철에는 배 안이 엉망이 된다.']);      // 틀: ppopa

hero('robin', 'pike', '로빈', '소년 조수', '박쥐의 짝', DC, 'm', '#22222c', '#c8322c', '#3f8a4a', '#f2c84a',
  { name: '긴 봉 찌르기', tg: 'dir', len: 5, fx: 'thunder', ic: 'bolt',
    eff: [{ t: 'dmg', m: 2.5 }, { t: 'buff', s: 'def', p: -20, dur: 8 }, { t: 'gauge', v: 20, to: 'ally', r: 2 }],
    desc: '긴 봉을 곧게 찔러 직선 5칸에 250%. 방어를 8초 동안 20% 낮춘다. 둘레 2칸 아군은 게이지 +20.',
    aw: { name: '이럴 수가', eff: [{ t: 'dmg', m: 3.2 }, { t: 'buff', s: 'def', p: -25, dur: 10 }, { t: 'gauge', v: 30, to: 'ally', r: 3 }],
      desc: '직선 5칸에 320%. 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +30.' } },
  'pScrSidekick', '둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '이럴 수가, 배트맨! 또 숙제를 못 했어요!', '저도... 잘했죠?', '그늘 속에서 제일 밝은 옷을 입었다',
  ['로빈은 어두운 데서 일하는데 옷이 제일 밝다. 본인도 까닭을 모른다.', '로빈은 놀라면 「이럴 수가」로 말을 시작한다. 하루에 스무 번쯤 놀란다.', '로빈은 밤에 일하고 낮에 학교에 간다. 수업 시간에는 존다.']);      // 틀: shuri
hero('mando', 'pike', '만달로리안', '현상금 사냥꾼', '아이의 아버지', SW, 'm', '#9aa4b8', '#9aa4b8', '#5a6478', '#7a4a2c',
  { name: '쇠 창 휘두르기', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn',
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'knock', n: 2 }, { t: 'gauge', v: -30 }],
    desc: '단단한 쇠 창을 휘둘러 둘레 2칸 적에게 220%. 두 칸 밀어내고 게이지를 30 깎는다.',
    aw: { name: '이것이 길이다', eff: [{ t: 'dmg', m: 2.9 }, { t: 'knock', n: 2 }, { t: 'gauge', v: -45 }, { t: 'gauge', v: 25, to: 'ally', r: 3 }],
      desc: '둘레 2칸 적에게 290%. 두 칸 밀어내고 게이지를 45 깎는다. 둘레 3칸 아군은 게이지 +25.' } },
  'pScrWay', '체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '이것이 길이다.', '투구는... 벗지 않는다.', '끝까지 투구를 벗지 않고 아이를 안았다',
  ['만달로리안은 투구를 벗지 않는다. 밥도 혼자 돌아앉아 먹는다.', '만달로리안은 말이 적다. 긴 말을 하는 날은 아이가 뭔가를 삼킨 날이다.', '만달로리안은 현상금을 받으러 갔다가 아이를 안고 나왔다. 그 뒤로 일이 꼬였다.']);      // 틀: mbaku
hero('frodo', 'pike', '프로도', '반지를 든 호빗', '아홉 손가락', LR, 'm', '#5a3a26', '#7a5a3c', '#3f6a3a', '#c9d2e4',
  { name: '함께 가는 길', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'mark',
    eff: [{ t: 'dmg', m: 1.9 }, { t: 'summon', type: 'm_sword', n: 2, dur: 18, k: 0.7, ka: 1.1, kh: 0.9, kd: 1.1 }, { t: 'blink' }],
    desc: '푸르게 빛나는 칼을 휘둘러 둘레 적에게 190%. 18초 동안 싸울 벗 둘이 달려오고 나는 다른 자리로 옮긴다.',
    aw: { name: '반지가 무겁다', eff: [{ t: 'dmg', m: 2.5 }, { t: 'gauge', v: -30 }, { t: 'summon', type: 'm_sword', n: 3, dur: 22, k: 0.75, ka: 1.2, kh: 0.9, kd: 1.1 }, { t: 'blink' }],
      desc: '둘레 적에게 250%, 게이지를 30 깎는다. 22초 동안 싸울 벗 셋이 달려오고 나는 다른 자리로 옮긴다.' } },
  'pScrRing', '싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다',
  '이 짐은 내가 지고 갈게. 길은 모르지만.', '샘... 네가 있어 다행이야.', '작은 손으로 가장 무거운 것을 들고 갔다',
  ['프로도는 신을 안 신는다. 발에 털이 많아서 겨울에도 괜찮다.', '프로도는 하루에 밥을 여러 번 먹는다. 두 번째 아침밥이 제일 좋다고 한다.', '프로도 곁에는 늘 정원사 친구가 있다. 솥과 냄비를 지고 따라온다.']);      // 틀: rokki

hero('judy', 'arc', '주디', '토끼 경찰', '첫 번째 토끼 순경', ZT, 'f', '#9a9aa4', '#2f4fa8', '#1c3566', '#f2a03a',
  { name: '당근 펜', tg: 'enemy', rng: [1, 6], fx: 'arrow', ic: 'hunt',
    eff: [{ t: 'dmg', m: 3.2 }, { t: 'gauge', v: -70 }, { t: 'status', s: 'slow', dur: 8 }],
    desc: '6칸 안의 적 하나에게 녹음한 말을 들려주며 320%. 게이지를 70 깎고 8초 동안 느리게 한다. 다 녹음해 뒀다.',
    aw: { name: '누구나 뭐든 될 수 있어', eff: [{ t: 'dmg', m: 4 }, { t: 'gauge', v: -90 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'knock', n: 2 }],
      desc: '6칸 안의 적 하나에게 400%. 게이지를 90 깎고 10초 동안 느리게 하며 두 칸 밀어낸다.' } },
  'pScrTry', '서른 살 아래면 세고 쉰 살부터는 약하다',
  '누구나 뭐든 될 수 있어!', '딱지를... 이백 장 뗐어.', '작다고 놀림받던 토끼가 도시를 구했다',
  ['주디는 첫날 주차 딱지를 이백 장 뗐다. 점심 전에 뗐다.', '주디는 발을 빠르게 구른다. 급하다는 뜻이다. 늘 급하다.', '주디에게 귀엽다고 하면 안 된다. 토끼끼리만 하는 말이다.']);      // 틀: gonan
hero('catwoman', 'arc', '캣우먼', '밤의 도둑', '아홉 목숨', DC, 'f', '#22222c', '#22222c', '#14141f', '#c9d2e4',
  { name: '채찍 네 번', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'volley',
    eff: [{ t: 'dmg', m: 1.7 }, { t: 'status', s: 'slow', dur: 6 }, { t: 'knock', n: 1 }],
    desc: '채찍을 네 번 휘둘러 적 넷에게 170%. 6초 동안 느리게 하고 한 칸 밀어낸다. 그 사이에 주머니가 가벼워진다.',
    aw: { name: '아홉 목숨', eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'knock', n: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
      desc: '적 넷에게 220%. 8초 동안 느리게 하고 한 칸 밀어내며 표식을 건다.' } },
  'pScrCat', '멀리서 쏘면 세고 적이 붙으면 약하다',
  '빌린 거야. 돌려줄 날은 안 정했고.', '목숨이... 하나 남았나.', '훔친 것은 많고 잡힌 적은 없다',
  ['캣우먼은 높은 데서 떨어져도 발로 선다. 부대의 고양이들이 따라다닌다.', '캣우먼이 지나가면 반짝이는 것이 없어진다. 숟가락도 조심해야 한다.', '캣우먼은 우유를 병째로 마신다. 그건 못 본 척해 주는 것이 예의다.']);      // 틀: kate
hero('nick', 'arc', '닉', '여우 사기꾼', '첫 번째 여우 순경', ZT, 'm', '#e8862a', '#3f8a4a', '#2f6a3a', '#2f4fa8',
  { name: '발바닥 얼음과자', tg: 'enemy', rng: [1, 5], fx: 'thunder', ic: 'hunt',
    eff: [{ t: 'dmg', m: 3.2 }, { t: 'gauge', v: -50 }, { t: 'status', s: 'slow', dur: 8 }],
    desc: '5칸 안의 적 하나에게 얼음과자를 던져 320%. 게이지를 50 깎고 8초 동안 느리게 한다. 값은 이미 받았다.',
    aw: { name: '그걸 사기라고 해', eff: [{ t: 'dmg', m: 4 }, { t: 'gauge', v: -70 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'blink' }],
      desc: '5칸 안의 적 하나에게 400%. 게이지를 70 깎고 10초 동안 느리게 한다. 나는 자리를 옮긴다.' } },
  'pScrHustle', '세 번에 한 번은 절반만 나가고, 나머지는 조금 더 세다',
  '그걸 사기라고 하는 거야, 당근.', '이번 판은... 내가 졌네.', '속이며 살다가 믿는 법을 배웠다',
  ['닉은 큰 얼음과자 하나를 녹여 작은 것 여럿으로 판다. 막대는 다시 주워다 판다.', '닉은 웃으면서 말한다. 그 웃음을 보면 지갑부터 잡아야 한다.', '닉은 어릴 때 꿈을 주머니에 넣어 두었다. 토끼 한 마리가 그걸 꺼냈다.']);      // 틀: yelena

hero('po', 'cle', '포', '용의 전사', '만두를 사랑한 판다', KP, 'm', '#f4f0e8', '#f4f0e8', '#22222c', '#c8a04a',
  { name: '우시 손가락 권법', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace',
    eff: [{ t: 'dmg', m: 3.6, type: 'magic', stat: 'mix' }, { t: 'knock', n: 2 }],
    desc: '2칸 안의 적 하나의 손가락을 잡고 새끼손가락을 편다. 기공 360%. 두 칸 밀어낸다. 쉬붐.',
    aw: { name: '마음의 평화', eff: [{ t: 'dmg', m: 4.6, type: 'magic', stat: 'mix' }, { t: 'knock', n: 3 }, { t: 'gauge', v: -40 }],
      desc: '2칸 안의 적 하나에게 기공 460%. 세 칸 밀어내고 게이지를 40 깎는다.' } },
  'pScrDumpling', '체력이 절반 아래면 세고 90% 이상이면 약하다',
  '비법 같은 건 없어. 그냥 나야.', '만두... 하나만 더.', '국수집 아들이 용의 전사가 되었다',
  ['포는 계단을 싫어한다. 오르고 나면 싸울 힘이 없다.', '포는 만두가 걸리면 뭐든 한다. 스승은 그걸 알고 가르쳤다.', '포의 아버지는 거위다. 포는 꽤 늦게까지 그게 이상한 줄 몰랐다.']);      // 틀: saita
hero('tailung', 'cle', '타이렁', '눈표범', '쇠사슬을 끊은', KP, 'm', '#c9d2e4', '#7a4fa8', '#3a2a5a', '#c9d2e4',
  { name: '급소 찌르기', tg: 'self', area: 'r3', side: 'enemy', fx: 'chi', ic: 'gust',
    eff: [{ t: 'dmg', m: 1.8, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -30 }],
    desc: '눈보다 빠른 손끝으로 둘레 3칸 적에게 기공 180%. 몸이 굳어 8초 동안 느리게 하고 게이지를 30 깎는다.',
    aw: { name: '용의 두루마리', eff: [{ t: 'dmg', m: 2.3, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 10 }, { t: 'gauge', v: -40 }, { t: 'gauge', v: 20, to: 'ally', r: 3 }],
      desc: '둘레 3칸 적에게 기공 230%. 10초 동안 느리게 하고 게이지를 40 깎는다. 둘레 3칸 아군은 게이지 +20.' } },
  'pScrScroll', '보스나 정예 앞에서는 세고 보통 적 앞에서는 약하다',
  '두루마리는 내 것이었어야 했다.', '스승님... 저를 봐 주세요.', '스승의 칭찬 한마디를 끝내 못 들었다',
  ['타이렁은 깃털 하나로 자물쇠 천 개를 풀었다. 그 깃털은 지금도 갖고 있다.', '타이렁은 스승이 자랑스러워하길 바랐다. 그 말을 못 듣고 스무 해를 갇혔다.', '타이렁은 두루마리를 펴 보고 화를 냈다. 아무것도 안 적혀 있었다.']);      // 틀: pito
hero('elasti', 'cle', '엘라스티걸', '늘어나는 엄마', '가족의 중심', IN, 'f', '#7a4a2c', '#c8322c', '#22222c', '#f2a03a',
  { name: '쭉 뻗는 주먹', tg: 'multi', n: 5, area: 'single', fx: 'dark', ic: 'gust',
    eff: [{ t: 'dmg', m: 1.6, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 5 }, { t: 'blink' }],
    desc: '팔을 길게 늘여 적 다섯을 차례로 쳐 기공 160%. 5초 동안 느리게 한다. 그 사이에 아이들 숙제도 본다.',
    aw: { name: '엄마는 다 본다', eff: [{ t: 'dmg', m: 2.1, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 7 }, { t: 'gauge', v: -25 }, { t: 'blink' }],
      desc: '적 다섯에게 기공 210%. 7초 동안 느리게 하고 게이지를 25 깎는다.' } },
  'pScrMom', '체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다',
  '얘들아, 싸우지 마! 엄마 지금 싸우는 중이야!', '저녁은... 식탁에 있어.', '어디까지든 늘어나 식구를 다 안았다',
  ['엘라스티걸은 팔이 늘어난다. 식탁 끝의 소금도 앉아서 집는다.', '엘라스티걸은 낙하산도 되고 배도 된다. 아이들은 그게 창피하다고 한다.', '엘라스티걸은 싸우면서 전화도 받는다. 대개 아이 맡긴 집에서 온 전화다.']);      // 틀: kurt

hero('genie', 'mon', '지니', '램프의 요정', '자유로운 요정', AL, 'm', '#22222c', '#6ac4ff', '#2f6fa8', '#f2c84a',
  { name: '소원 셋', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp',
    eff: [{ t: 'heal', m: 1.5 }, { t: 'cleanse' }, { t: 'gauge', v: 20 }],
    desc: '손가락을 튕겨 소원을 들어준다. 모든 아군을 마공의 150%만큼 회복하고 상태 이상을 풀고 게이지 +20.',
    aw: { name: '나 같은 친구', eff: [{ t: 'heal', m: 2 }, { t: 'cleanse' }, { t: 'gauge', v: 35 }, { t: 'buff', s: 'shd', m: 0.5, dur: 10 }],
      desc: '모든 아군을 마공의 200%만큼 회복하고 상태 이상을 푼다. 게이지 +35, 마공의 50%만큼 보호막.' } },
  'pScrLamp', '싸움에서 처음 쓸 때 세고 그다음부터는 약하다',
  '소원은 셋이야. 소원을 늘려 달라는 건 안 돼.', '이제... 자유다.', '만 년을 갇혀 있다가 친구 덕에 풀려났다',
  ['지니는 램프에서 만 년을 살았다. 목이 뻐근하다고 한다.', '지니는 소원을 셋 들어준다. 사람을 살리는 것과 사랑에 빠지게 하는 것은 안 된다.', '지니는 혼자서 여러 목소리를 낸다. 부대의 잔치는 그가 다 맡는다.']);      // 틀: doraeng
hero('olaf', 'mon', '올라프', '눈사람', '여름을 좋아하는 눈사람', FZ, 'm', '#f4f8ff', '#f4f8ff', '#c8d8e8', '#f2a03a',
  { name: '따뜻한 포옹', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp',
    eff: [{ t: 'heal', m: 1.4 }, { t: 'buff', s: 'def', p: 20, dur: 10 }, { t: 'gauge', v: 20 }],
    desc: '팔을 벌리고 달려와 안는다. 모든 아군을 마공의 140%만큼 회복한다. 방어를 10초 동안 20% 올리고 게이지 +20.',
    aw: { name: '내 작은 눈구름', eff: [{ t: 'heal', m: 1.9 }, { t: 'cleanse' }, { t: 'buff', s: 'def', p: 25, dur: 12 }, { t: 'gauge', v: 30 }],
      desc: '모든 아군을 마공의 190%만큼 회복하고 상태 이상을 푼다. 방어를 12초 동안 25% 올리고 게이지 +30.' } },
  'pScrHug', '물가 두 칸 안에서는 가장 약하고 마른 땅에서는 조금 세다',
  '안녕, 난 올라프야. 따뜻한 포옹을 좋아해.', '널 위해서라면... 녹아도 돼.', '여름을 꿈꾼 눈사람이 여름을 보았다',
  ['올라프는 여름을 좋아한다. 여름이 오면 어떻게 되는지는 아무도 말을 못 했다.', '올라프는 몸이 흩어져도 다시 맞춘다. 가끔 머리가 거꾸로 붙는다.', '올라프의 코는 당근이다. 순록이 늘 노린다.']);      // 틀: grut
hero('grogu', 'mon', '그로구', '작은 아이', '오십 살 아기', SW, 'm', '#7ac45a', '#c8a878', '#8a6a4a', '#7ac45a',
  { name: '작은 손의 힘', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp',
    eff: [{ t: 'buff', s: 'shd', m: 0.9, dur: 12 }, { t: 'cleanse' }, { t: 'heal', m: 0.9 }],
    desc: '작은 손을 들고 눈을 감는다. 모든 아군에게 마공의 90%만큼 보호막을 치고 상태 이상을 푼다. 마공의 90%만큼 회복.',
    aw: { name: '깊은 잠', eff: [{ t: 'buff', s: 'shd', m: 1.3, dur: 14 }, { t: 'cleanse' }, { t: 'heal', m: 1.3 }, { t: 'gauge', v: 20 }],
      desc: '모든 아군에게 마공의 130%만큼 보호막을 치고 상태 이상을 푼다. 마공의 130%만큼 회복, 게이지 +20. 쓰고 나면 곯아떨어진다.' } },
  'pScrChild', '서른 살 아래면 세고 쉰 살부터는 약하다',
  '바부. (쇠 구슬을 달라는 뜻이다)', '바부...', '오십 해를 살고도 아기였고 모두가 지켰다',
  ['그로구는 쉰 살인데 아기다. 요람이 둥둥 떠다닌다.', '그로구는 뭐든 입에 넣는다. 개구리도 넣는다. 말리면 삼킨 뒤다.', '그로구는 배의 쇠 구슬 손잡이를 좋아한다. 돌려 빼서 갖고 논다.']);      // 틀: sue

hero('harry', 'mag', '해리 포터', '살아남은 아이', '번개 흉터', HP, 'm', '#22222c', '#22222c', '#14141f', '#c8322c',
  { name: '엑스펠리아르무스', tg: 'enemy', rng: [1, 4], fx: 'holy', ic: 'sun',
    eff: [{ t: 'dmg', m: 3.8, type: 'magic' }, { t: 'knock', n: 2 }],
    desc: '4칸 안의 적 하나에게 붉은 빛을 쏘아 마법 380%. 두 칸 밀어낸다. 아는 주문이 이것뿐이라는 말도 있다.',
    aw: { name: '익스펙토 패트로눔', eff: [{ t: 'dmg', m: 4.8, type: 'magic' }, { t: 'knock', n: 3 }, { t: 'gauge', v: -40 }],
      desc: '4칸 안의 적 하나에게 마법 480%. 세 칸 밀어내고 게이지를 40 깎는다. 은빛 사슴이 달려 나간다.' } },
  'pScrScar', '체력이 절반 아래면 세고 90% 이상이면 약하다',
  '계단 밑 벽장에서 왔어. 방이 그것뿐이었거든.', '친구들이... 있어서 다행이야.', '벽장에서 자란 아이가 학교를 지켰다',
  ['해리는 이마에 번개 꼴 흉터가 있다. 앞머리로 가려도 다들 그것부터 본다.', '해리는 빗자루를 잘 탄다. 공부는 친구가 대신 걱정해 준다.', '해리의 안경은 자주 깨진다. 친구가 주문으로 고쳐 준 것만 스무 번이다.']);      // 틀: sentry
hero('hermione', 'mag', '헤르미온느', '가장 똑똑한 마녀', '도서관의 주인', HP, 'f', '#7a4a2c', '#22222c', '#14141f', '#c8322c',
  { name: '윙가르디움 레비오사', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', fall: { delay: 0.4 },
    eff: [{ t: 'dmg', m: 1.9, type: 'magic' }, { t: 'status', s: 'slow', dur: 9 }, { t: 'gauge', v: -30 }],
    desc: '6칸 안의 것들을 띄웠다가 떨어뜨린다. 둘레 2칸에 마법 190%, 9초 동안 느리게 하고 게이지를 30 깎는다.',
    aw: { name: '페트리피쿠스 토탈루스', eff: [{ t: 'dmg', m: 2.6, type: 'magic' }, { t: 'status', s: 'slow', dur: 12 }, { t: 'gauge', v: -45 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
      desc: '6칸 안, 둘레 2칸에 마법 260%. 12초 동안 느리게 하고 게이지를 45 깎으며 표식을 건다.' } },
  'pScrBook', '아군 가주의 병과가 여럿이면 세고 한 가지뿐이면 약하다',
  '레비오우사가 아니라 레비오사야.', '숙제는... 다 했어.', '책에서 답을 찾고 친구를 위해 책을 덮었다',
  ['헤르미온느는 손을 제일 먼저 든다. 선생님이 묻기 전에 든다.', '헤르미온느의 가방에는 책이 끝없이 들어간다. 천막도 들어간다.', '헤르미온느에게 쫓겨나는 것은 죽는 것보다 나쁜 일이다. 친구들은 차례가 틀렸다고 한다.']);      // 틀: reed
hero('dumbledore', 'mag', '덤블도어', '마법 학교 교장', '불사조의 벗', HP, 'm', '#eef0f4', '#7a5ad8', '#3a2a5a', '#f2c84a',
  { name: '불사조의 불', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'holy', ic: 'sun', fall: { delay: 0.5 },
    eff: [{ t: 'dmg', m: 2.2, type: 'magic' }, { t: 'status', s: 'slow', dur: 6 }, { t: 'knock', n: 1 }],
    desc: '지팡이를 휘둘러 6칸 안에 불새를 내린다. 둘레 2칸에 마법 220%, 6초 동안 느리게 하고 한 칸 밀어낸다.',
    aw: { name: '가장 어두운 때의 빛', eff: [{ t: 'dmg', m: 2.9, type: 'magic' }, { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -30 }, { t: 'knock', n: 2 }],
      desc: '6칸 안, 둘레 2칸에 마법 290%. 8초 동안 느리게 하고 게이지를 30 깎고 두 칸 밀어낸다.' } },
  'pScrWise', '쉰 살부터 세고 서른 살 아래면 약하다',
  '불만 켜면 어두운 때에도 길이 보인단다.', '레몬 사탕... 하나 들지.', '사탕을 권하며 큰 짐을 혼자 졌다',
  ['덤블도어는 레몬 사탕을 좋아한다. 방문 여는 말도 사탕 이름이다.', '덤블도어가 거울을 보면 털양말을 든 자기가 보인다고 한다. 참말인지는 모른다.', '덤블도어는 한 해에 한 번 긴 말을 한다. 끝에는 꼭 점수를 바꾼다.']);      // 틀: toru

hero('joker', 'sha', '조커', '웃는 악당', '고담의 광대', DC, 'm', '#3f8a4a', '#7a4fa8', '#3a2a5a', '#f2c84a',
  { name: '웃음 꽃', tg: 'enemy', rng: [1, 3], fx: 'dark', ic: 'mark',
    eff: [{ t: 'dmg', m: 3.2, type: 'magic' }, { t: 'buff', s: 'atk', p: -30, dur: 10 }, { t: 'blink' }],
    desc: '옷깃의 꽃에서 웃음 가스를 뿜어 3칸 안의 적 하나에게 마법 320%. 공격을 10초 동안 30% 낮추고 나는 자리를 옮긴다.',
    aw: { name: '마지막 농담', eff: [{ t: 'dmg', m: 4, type: 'magic' }, { t: 'buff', s: 'atk', p: -35, dur: 12 }, { t: 'gauge', v: -40 }, { t: 'blink' }],
      desc: '3칸 안의 적 하나에게 마법 400%. 공격을 12초 동안 35% 낮추고 게이지를 40 깎는다.' } },
  'pScrLaugh', '둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다',
  '왜 그리 심각해? 웃어 봐.', '농담이었는데... 하하.', '끝까지 웃었고 아무도 따라 웃지 않았다',
  ['조커의 옷깃에는 꽃이 달려 있다. 냄새를 맡으라고 하면 맡지 않는 게 좋다.', '조커는 카드를 한 장 남기고 간다. 화투판에서는 안 받아 준다.', '조커는 맞수가 없으면 심심해한다. 박쥐가 쉬는 날에는 얌전하다.']);      // 틀: mystique
hero('snape', 'sha', '스네이프', '마법약 선생', '끝까지 한 사람', HP, 'm', '#22222c', '#22222c', '#14141f', '#3f8a4a',
  { name: '섹튬셈프라', tg: 'enemy', rng: [1, 5], fx: 'dark', ic: 'drain',
    eff: [{ t: 'dmg', m: 3.4, type: 'magic' }, { t: 'gauge', v: -60 }, { t: 'status', s: 'slow', dur: 8 }],
    desc: '지팡이를 그어 5칸 안의 적 하나에게 마법 340%, 게이지를 60 깎고 8초 동안 느리게 한다. 직접 지은 주문이다.',
    aw: { name: '언제까지나', eff: [{ t: 'dmg', m: 4.2, type: 'magic', drain: 0.3 }, { t: 'gauge', v: -80 }, { t: 'buff', s: 'atk', p: -30, dur: 10 }],
      desc: '5칸 안의 적 하나에게 마법 420%. 준 피해의 30%를 회복하고, 게이지를 80 깎고 공격을 10초 동안 30% 낮춘다.' } },
  'pScrAlways', '체력이 90% 이상이면 세고 절반 아래면 약하다',
  '책 삼백구십사 쪽을 펴라.', '나를... 봐 다오.', '미움받는 자리에서 끝까지 지켜 주었다',
  ['스네이프는 말을 아주 천천히 한다. 한 문장이 끝나기 전에 종이 친다.', '스네이프는 한 집에서만 점수를 깎는다. 숨 쉬었다고 깎은 적도 있다.', '스네이프의 망토는 걸을 때 펄럭인다. 바람이 없어도 펄럭인다.']);      // 틀: beida
hero('sauron', 'sha', '사우론', '어둠의 임금', '감기지 않는 눈', LR, 'm', '#22222c', '#3a3a48', '#22222c', '#e8862a',
  { name: '불타는 눈', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'dark', ic: 'drain', fall: { delay: 0.6 },
    eff: [{ t: 'dmg', m: 2.4, type: 'magic' }, { t: 'gauge', v: -40 }, { t: 'status', s: 'mark', dur: 8, p: 20 }],
    desc: '탑 위의 눈이 6칸 안을 내려다본다. 둘레 2칸에 마법 240%, 게이지를 40 깎고 표식으로 8초 동안 피해를 20% 더 받게 한다.',
    aw: { name: '반지 하나', eff: [{ t: 'dmg', m: 3.1, type: 'magic' }, { t: 'gauge', v: -55 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'status', s: 'slow', dur: 8 }],
      desc: '6칸 안, 둘레 2칸에 마법 310%. 게이지를 55 깎고 표식을 걸며 8초 동안 느리게 한다.' } },
  'pScrEye', '보스나 정예 앞에서는 세고 보통 적 앞에서는 약하다',
  '다 보고 있다. 그런데 반지는 어디 갔지?', '내 반지... 손가락이.', '온 세상을 보면서 발밑의 호빗을 못 봤다',
  ['사우론은 탑 위의 큰 눈이다. 눈을 못 감아서 늘 피곤하다.', '사우론은 반지를 하나 잃어버렸다. 삼천 년째 찾는다.', '사우론의 부하들은 눈이 이쪽을 볼 때만 열심히 한다. 눈이 하나라 다행이다.']);      // 틀: doom
DS.WI_SCR_IDS = list.map(function (w) { return w.id; });
DS.WI_PARODY_IDS = (DS.WI_PARODY_IDS || []).concat(DS.WI_SCR_IDS);
DS.WI_LIST = DS.WI_LIST.concat(list);
list.forEach(function (w) { DS.WI[w.id] = w; });
})();

;document.getElementById('firstLight').parts++;
