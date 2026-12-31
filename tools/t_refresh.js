// 따끄쎄이버: 「위인 새 얼굴」 검사. 옛 위인 스물여덟의 자리에 요즘 만화의 인물이 들어왔다.
//   플레이어가 이미 가진 위인이라 자리(id), 병과, 기술의 숫자와 칸, 약점의 종류는 하나도 바뀌면 안 된다.
//   아래 BASE 는 바꾸기 전 source 가지의 표에서 글 칸(이름, 설명, 내력)만 뺀 것이다. 숫자를 일부러 바꾸는 일이 아니면 이 표를 고치지 않는다.
//   이름이 겹치지 않는지, 글의 규칙(이름 8자, 마지막 말 24자, 묘비 40자, 줄표와 금지어)을 지키는지 보고, 스물여덟의 모습(보통과 각성)을 찍는다.
'use strict';
const BASE = {
  icarus: {cls:'fly',k:'sun',sk:{tg:'enemy',rng:[2,7],leap:true,back:4,fx:'dive',ic:'dive',vfx:'icarus',wx:[{k:'self',hp:0.15}],eff:[{t:'dmg',m:3.8,vs:'mark',vx:1.5}],aw:{eff:[{t:'dmg',m:4.7,vs:'mark',vx:1.5},{t:'status',s:'burn',dur:8,p:3}]}}},
  nelson: {cls:'mar',k:'allies',sk:{tg:'tile',rng:[2,6],area:'r2',fx:'meteor',ic:'volley',vfx:'nelson',beats:[0,0.25,0.5],eff:[{t:'dmg',m:0.75},{t:'dmg',m:0.75,b:1},{t:'dmg',m:0.8,b:2},{t:'status',s:'slow',dur:8,b:2}],aw:{eff:[{t:'dmg',m:0.95},{t:'dmg',m:0.95,b:1},{t:'dmg',m:1,b:2},{t:'status',s:'slow',dur:10,b:2},{t:'status',s:'mark',dur:10,p:20,b:2}]}}},
  wusong: {cls:'cle',k:'beast',sk:{tg:'enemy',rng:[1,1],fx:'fist',fist:true,vfx:'wusong',beats:[0.15,0.35,0.6],eff:[{t:'dmg',m:1.1},{t:'dmg',m:1.1,b:1},{t:'dmg',m:1.6,b:2},{t:'gauge',v:-40,b:2}],aw:{eff:[{t:'dmg',m:1.4},{t:'dmg',m:1.4,b:1},{t:'dmg',m:2,b:2},{t:'gauge',v:-50,b:2},{t:'knock',n:2,b:2}]}}},
  huatuo: {cls:'mon',k:'none',sk:{tg:'self',area:'r2',side:'enemy',fx:'holy',ic:'sun',vfx:'huatuo',eff:[{t:'gauge',v:-60},{t:'status',s:'slow',dur:10},{t:'heal',m:1.5,to:'ally',r:2},{t:'gauge',v:-20,to:'ally',r:2}],aw:{eff:[{t:'gauge',v:-80},{t:'status',s:'slow',dur:12},{t:'heal',m:2,to:'ally',r:3},{t:'buff',s:'def',p:25,dur:12,to:'ally',r:3}]}}},
  merlin: {cls:'mag',k:'young',sk:{tg:'enemy',rng:[1,6],fx:'thunder',ic:'bolt',vfx:'merlin',fall:{delay:0.8},eff:[{t:'dmg',m:3.6,type:'magic',stat:'mix'},{t:'gauge',v:-40}],aw:{eff:[{t:'dmg',m:4.5,type:'magic',stat:'mix'},{t:'gauge',v:-50},{t:'chain',n:2,r:2,m:0.6,type:'magic',stat:'mix'}]}}},
  faust: {cls:'sha',k:'deal',sk:{tg:'tile',rng:[1,5],area:'r2',fx:'poison',ic:'plague',vfx:'faust',wx:[{k:'self',cur:0.2}],eff:[{t:'dmg',m:1.9,type:'magic'},{t:'status',s:'poison',dur:10,p:5},{t:'buff',s:'atk',p:30,dur:12,to:'self'}],aw:{eff:[{t:'dmg',m:2.4,type:'magic'},{t:'status',s:'poison',dur:12,p:6},{t:'buff',s:'atk',p:40,dur:14,to:'self'},{t:'gauge',v:-30}]}}},
  nostradamus: {cls:'sha',k:'prophecy',sk:{tg:'tile',rng:[2,6],area:'r2',fx:'meteor',ic:'meteor',vfx:'nostra',fall:{delay:1},eff:[{t:'dmg',m:2,type:'magic'},{t:'status',s:'mark',dur:12,p:25},{t:'gauge',v:-30}],aw:{eff:[{t:'dmg',m:2.6,type:'magic'},{t:'status',s:'mark',dur:14,p:30},{t:'gauge',v:-40},{t:'buff',s:'def',p:-25,dur:12}]}}},
  hannibal: {cls:'cav',k:'elephant',sk:{tg:'enemy',rng:[1,6],leap:true,fx:'thrust',ic:'hunt',vfx:'hannibal',eff:[{t:'dmg',m:2.8},{t:'wBehind'},{t:'wHold',dur:2.5}],aw:{eff:[{t:'dmg',m:3.4},{t:'wBehind'},{t:'wHold',dur:3.5},{t:'buff',s:'atk',p:20,dur:12,to:'self'}]}}},
  zhenghe: {cls:'mar',k:'none',sk:{tg:'dir',len:6,fx:'water',ic:'wave',vfx:'zhenghe',eff:[{t:'dmg',m:1.8,type:'magic',stat:'atk'},{t:'knock',n:2},{t:'wGold',v:6},{t:'buff',s:'atk',p:15,dur:10,to:'ally',r:1}],aw:{len:7,eff:[{t:'dmg',m:2.3,type:'magic',stat:'atk'},{t:'knock',n:3},{t:'wGold',v:10},{t:'buff',s:'atk',p:25,dur:12,to:'ally',r:1}]}}},
  williamtell: {cls:'arc',k:'fewFoes',sk:{tg:'enemy',rng:[2,8],fx:'mark',ic:'mark',vfx:'williamtell',eff:[{t:'dmg',m:3.2},{t:'wMore',when:'byAlly',m:1,say:'정확히'}],aw:{eff:[{t:'dmg',m:4},{t:'wMore',when:'byAlly',m:1.2,say:'정확히'},{t:'status',s:'mark',dur:10,p:25}]}}},
  hippocrates: {cls:'mon',k:'none',sk:{tg:'self',area:'all',side:'ally',fx:'heal',ic:'haste',vfx:'hippocrates',eff:[{t:'cleanse'},{t:'wPurify',b0:3,per:8},{t:'heal',m:0.4}],aw:{eff:[{t:'cleanse'},{t:'wPurify',b0:4,per:11},{t:'heal',m:0.6},{t:'buff',s:'def',p:20,dur:12}]}}},
  frankenstein: {cls:'sha',k:'none',sk:{tg:'tile',rng:[1,6],area:'r1',fx:'thunder',ic:'bolt',vfx:'frankenstein',eff:[{t:'dmg',m:1.8,type:'magic'},{t:'wRaise',life:8,k:0.6,r:5}],aw:{eff:[{t:'dmg',m:2.3,type:'magic'},{t:'wRaise',life:12,k:0.8,r:6}]}}},
  donquixote: {cls:'cav',k:'boss',sk:{tg:'dir',len:7,dash:true,fx:'charge',ic:'charge',vfx:'donquixote',wx:[{k:'busy',v:2}],eff:[{t:'dmg',m:2.4},{t:'wTop',m:1.2},{t:'knock',n:1}],aw:{len:8,eff:[{t:'dmg',m:3},{t:'wTop',m:1.5},{t:'knock',n:1},{t:'buff',s:'atk',p:20,dur:12,to:'self'}]}}},
  earhart: {cls:'fly',k:'open',sk:{tg:'dir',len:8,fx:'arrow',ic:'volley',vfx:'earhart',beats:[0.1,0.35,0.6],eff:[{t:'dmg',m:0.8},{t:'dmg',m:0.8,b:1},{t:'dmg',m:0.9,b:2},{t:'gauge',v:20,to:'self',b:2}],aw:{len:9,eff:[{t:'dmg',m:1},{t:'dmg',m:1,b:1},{t:'dmg',m:1.1,b:2},{t:'status',s:'mark',dur:8,p:20,b:2},{t:'gauge',v:30,to:'self',b:2}]}}},
  hook: {cls:'mar',k:'tick',sk:{tg:'enemy',rng:[2,5],fx:'thrust',ic:'skewer',vfx:'hook',beats:[0.15,0.55],eff:[{t:'dmg',m:1.6},{t:'pull',n:3},{t:'dmg',m:1.2,b:1},{t:'status',s:'mark',dur:10,p:20,b:1}],aw:{rng:[2,6],eff:[{t:'dmg',m:1.9},{t:'pull',n:4},{t:'dmg',m:1.5,b:1},{t:'status',s:'mark',dur:12,p:25,b:1}]}}},
  sindbad: {cls:'mar',k:'none',sk:{tg:'tile',rng:[2,6],area:'r2',fx:'meteor',ic:'meteor',vfx:'sindbad',fall:{delay:0.9},wx:[{k:'hoarse',k2:0.5,dur:20}],eff:[{t:'dmg',m:2.2,type:'magic',stat:'atk'},{t:'gauge',v:-30}],aw:{eff:[{t:'dmg',m:2.8,type:'magic',stat:'atk'},{t:'gauge',v:-40},{t:'status',s:'wet',dur:12},{t:'knock',n:1}]}}},
  popeye: {cls:'mar',k:'none',sk:{tg:'enemy',rng:[1,2],fx:'fist',fist:true,ic:'brace',vfx:'popeye',beats:[0.1,0.6],eff:[{t:'wHealPct',p:15,to:'self'},{t:'buff',s:'atk',p:50,dur:12,to:'self'},{t:'dmg',m:2.6,b:1},{t:'knock',n:3,b:1}],aw:{eff:[{t:'wHealPct',p:22,to:'self'},{t:'buff',s:'atk',p:70,dur:14,to:'self'},{t:'dmg',m:3.2,b:1},{t:'knock',n:4,b:1}]}},u:{dealK:0.85}},
  hector: {cls:'pike',k:'foes',sk:{tg:'self',area:'r2',side:'enemy',fx:'quake',ic:'brace',vfx:'hector',eff:[{t:'dmg',m:1.4},{t:'taunt',to:'foe',r:3,dur:6},{t:'buff',s:'shd',m:1.2,stat:'atk',dur:12,to:'ally',r:2},{t:'buff',s:'ctr',p:80,dur:10,to:'self'}],aw:{eff:[{t:'dmg',m:1.8},{t:'taunt',to:'foe',r:4,dur:8},{t:'buff',s:'shd',m:1.6,stat:'atk',dur:14,to:'ally',r:2},{t:'buff',s:'ctr',p:100,dur:12,to:'self'}]}}},
  lancelot: {cls:'pike',k:'cav',sk:{tg:'dir',len:6,dash:true,fx:'thrust',ic:'skewer',vfx:'lancelot',eff:[{t:'dmg',m:2.5},{t:'wHold',dur:1.5},{t:'buff',s:'atk',p:20,dur:12,to:'self'}],aw:{len:7,eff:[{t:'dmg',m:3.1},{t:'wHold',dur:2},{t:'buff',s:'atk',p:30,dur:14,to:'self'}]}}},
  spartacus: {cls:'pike',k:'none',sk:{tg:'self',area:'r2',side:'enemy',fx:'quake',ic:'horn',vfx:'spartacus',eff:[{t:'dmg',m:1.8},{t:'knock',n:1},{t:'cleanse',to:'ally',r:3},{t:'buff',s:'atk',p:20,dur:12,to:'ally',r:3}],aw:{eff:[{t:'dmg',m:2.3},{t:'knock',n:2},{t:'cleanse',to:'ally',r:4},{t:'buff',s:'atk',p:30,dur:14,to:'ally',r:4},{t:'buff',s:'def',p:15,dur:14,to:'ally',r:4}]}},u:{healK:0.7}},
  odysseus: {cls:'arc',k:'first',sk:{tg:'tile',rng:[2,6],area:'r1',fx:'quake',ic:'hunt',vfx:'odysseus',beats:[0,0.9],eff:[{t:'dmg',m:0.8,stat:'atk'},{t:'wSummonAt',type:'m_sword',n:3,dur:10,k:0.45,ka:0.8,kh:0.5},{t:'dmg',m:1.4,stat:'atk',b:1},{t:'status',s:'mark',dur:10,p:20,b:1}],aw:{eff:[{t:'dmg',m:1,stat:'atk'},{t:'wSummonAt',type:'m_sword',n:4,dur:12,k:0.55,ka:0.9,kh:0.6},{t:'dmg',m:1.8,stat:'atk',b:1},{t:'status',s:'mark',dur:12,p:25,b:1}]}}},
  choibaedal: {cls:'cle',k:'none',sk:{tg:'enemy',rng:[1,1],fx:'fist',fist:true,ic:'brace',vfx:'choibaedal',wx:[{k:'self',hp:0.1}],eff:[{t:'dmg',m:3},{t:'buff',s:'def',p:-30,dur:10},{t:'knock',n:1}],aw:{wx:[{k:'self',hp:0.1}],eff:[{t:'dmg',m:3.8},{t:'buff',s:'def',p:-40,dur:12},{t:'knock',n:2}]}}},
  ali: {cls:'cle',k:'alone',sk:{tg:'enemy',rng:[1,2],fx:'fist',fist:true,ic:'brace',vfx:'ali',beats:[0.05,0.6,0.75,0.95],eff:[{t:'buff',s:'def',p:45,dur:8,to:'self'},{t:'buff',s:'ctr',p:60,dur:8,to:'self'},{t:'dmg',m:0.8,b:1},{t:'dmg',m:0.8,b:2},{t:'dmg',m:1.4,b:3},{t:'gauge',v:-40,b:3}],aw:{eff:[{t:'buff',s:'def',p:60,dur:10,to:'self'},{t:'buff',s:'ctr',p:80,dur:10,to:'self'},{t:'dmg',m:1,b:1},{t:'dmg',m:1,b:2},{t:'dmg',m:1.8,b:3},{t:'gauge',v:-50,b:3}]}}},
  kenshiro: {cls:'cle',k:'hurtAllies',sk:{tg:'enemy',rng:[1,2],fx:'fist',fist:true,ic:'brace',vfx:'kenshiro',beats:[0.1,0.22,0.34,0.5],eff:[{t:'dmg',m:0.4},{t:'dmg',m:0.4,b:1},{t:'dmg',m:0.4,b:2},{t:'dmg',m:0.4,b:3},{t:'wDoom',dur:3,m:1.8,b:3}],aw:{eff:[{t:'dmg',m:0.5},{t:'dmg',m:0.5,b:1},{t:'dmg',m:0.5,b:2},{t:'dmg',m:0.5,b:3},{t:'wDoom',dur:2.5,m:2.4,b:3}]}}},
  schweitzer: {cls:'mon',k:'none',sk:{tg:'self',area:'all',side:'ally',fx:'heal',ic:'haste',vfx:'schweitzer',eff:[{t:'heal',m:1.4},{t:'wMhp',p:6},{t:'heal',m:0.3,to:'foe'}],aw:{eff:[{t:'heal',m:1.9},{t:'wMhp',p:10},{t:'cleanse'},{t:'heal',m:0.3,to:'foe'}]}}},
  medusa: {cls:'sha',k:'none',sk:{tg:'dir',len:6,fx:'dark',ic:'mark',vfx:'medusa',wx:[{k:'busy',v:1.5}],eff:[{t:'dmg',m:1.2,type:'magic'},{t:'wHold',dur:3},{t:'status',s:'mark',dur:10,p:30}],aw:{len:7,eff:[{t:'dmg',m:1.6,type:'magic'},{t:'wHold',dur:4},{t:'status',s:'mark',dur:12,p:40}]}}},
  jekyll: {cls:'sha',k:'none',sk:{tg:'self',area:'adj',side:'enemy',fx:'dark',ic:'drain',vfx:'jekyll',beats:[0.1,0.7],wx:[{k:'healcut',k2:0.5,dur:12}],eff:[{t:'buff',s:'atk',p:60,dur:12,to:'self'},{t:'buff',s:'def',p:-30,dur:12,to:'self'},{t:'dmg',m:2.2,b:1},{t:'knock',n:1,b:1}],aw:{wx:[{k:'healcut',k2:0.5,dur:14}],eff:[{t:'buff',s:'atk',p:80,dur:14,to:'self'},{t:'buff',s:'def',p:-30,dur:14,to:'self'},{t:'dmg',m:2.8,b:1},{t:'knock',n:2,b:1}]}}},
  phantom: {cls:'sha',k:'night',sk:{tg:'self',area:'r3',side:'enemy',fx:'dark',ic:'plague',vfx:'phantom',beats:[0.1,1],eff:[{t:'status',s:'slow',dur:10},{t:'gauge',v:-30},{t:'dmg',m:0.8,type:'magic'},{t:'dmg',m:1.4,type:'magic',b:1},{t:'buff',s:'def',p:-20,dur:8,b:1}],aw:{eff:[{t:'status',s:'slow',dur:12},{t:'gauge',v:-40},{t:'dmg',m:1,type:'magic'},{t:'dmg',m:1.8,type:'magic',b:1},{t:'buff',s:'def',p:-25,dur:10,b:1}]}}}

};
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', name: '김새얼굴' }); await L.closeAll(page);
  const ids = Object.keys(BASE);
  A(ids.length === 28, 'the table holds the 28 replaced heroes');
  // ① 자리, 병과, 기술의 숫자와 칸, 약점의 종류가 그대로다 (표와, 표에서 만든 기술 둘 다)
  let c = await ev((ids) => { const out = {};
    ids.forEach(id => { const w = DS.WI[id]; if (!w) { out[id] = null; return; }
      const sk = JSON.parse(JSON.stringify(w.sk)); delete sk.name; delete sk.desc; delete sk.fl; delete sk.aw.name; delete sk.aw.desc;
      const o = { cls: w.cls, k: w.con.k, sk: sk }; if (w.con.u) o.u = w.con.u;
      const a = DS.SKILLS['w_' + id], b = DS.SKILLS['w_' + id + '_x'];
      out[id] = { sk2: !!(DS.sk2 && DS.sk2.HERO[id]), own: [!!(DS.SKFX['w_' + id] || {}).own, !!(DS.SKFX['w_' + id + '_x'] || {}).own], o: o, eff: a && a.eff, effx: b && b.eff, len: [a && a.len, b && b.len], rng: [a && a.rng, b && b.rng], con: typeof DS.WI_CON[w.con.k] }; });
    return out; }, ids);
  const canon = v => JSON.stringify(v, (k, x) => x && typeof x === 'object' && !Array.isArray(x) ? Object.keys(x).sort().reduce((o, kk) => (o[kk] = x[kk], o), {}) : x);
  // 7.5.0 명품 필살기는 한 방을 박자로 나눌 수 있다: 피해의 합(방어에 깎이는 몫까지 1.6배 안)과 나머지 효과가 그대로인지 본다
  const same = (own, x, y) => { if (!own) return canon(x) === canon(y); const dm = l => l.filter(e => e.t === 'dmg').reduce((a, e) => a + e.m, 0), rest = l => { const o = []; let kn = 0; l.forEach(e => { if (e.t === 'dmg') return; if (e.t === 'knock') { kn += e.n; return; } const q = Object.assign({}, e); delete q.b; o.push(canon(q)); }); return o.sort().join() + kn; }; return dm(x) >= dm(y) * 0.95 && dm(x) <= dm(y) * 1.6 && rest(x) === rest(y); };
  const bad = [];
  ids.forEach(id => { const r = c[id], b = BASE[id];
    if (!r) { bad.push(id + ':gone'); return; }
    if (canon(r.o) !== canon(b)) bad.push(id + ':mechanics');
    if (r.sk2) return;      // 새로 설계한 필살기는 tools/h_sk2.js 와 sk2pow.js 가 본다
    if (!same(r.own[0], r.eff, b.sk.eff)) bad.push(id + ':skill');
    if (!same(r.own[1], r.effx, b.sk.aw.eff)) bad.push(id + ':awakened');
    if (canon(r.len[0]) !== canon(b.sk.len) || canon(r.len[1]) !== canon(b.sk.aw.len || b.sk.len)) bad.push(id + ':len');
    if (canon(r.rng[0]) !== canon(b.sk.rng) || canon(r.rng[1]) !== canon(b.sk.aw.rng || b.sk.rng)) bad.push(id + ':rng');
    if (r.con !== 'function') bad.push(id + ':con'); });
  A(!bad.length, 'id, class, every non-text skill field and the weakness kind are unchanged for all 28' + (bad.length ? ' BAD ' + bad.join(' ') : ''));
  // ② 이름: 290명 가운데 같은 이름이 없고, 옛 이름은 남아 있지 않다
  c = await ev((ids) => { const n = {}, dup = []; DS.WI_LIST.forEach(w => { if (n[w.n]) dup.push(w.n); n[w.n] = 1; });
    const old = ['메두사', '파우스트', '노스트라다무스', '프랑켄슈타인 박사', '지킬 박사', '오페라의 유령', '히포크라테스', '슈바이처', '화타', '무송', '켄시로', '무하마드 알리', '최배달', '윌리엄 텔', '오디세우스', '헥토르', '랜슬롯', '스파르타쿠스', '넬슨', '정화 제독', '신드바드', '뽀빠이', '이카로스', '아멜리아 에어하트', '한니발', '멀린'];
    const all = DS.WI_LIST.map(w => [w.n, w.t, w.at, w.q, w.lw, w.ep, w.sk.name, w.sk.desc, w.sk.fl, w.sk.aw.name, w.sk.aw.desc, w.con.d].concat(w.an).join(' ')).join(' ') + ' ' + (DS.WI_BOND || []).map(b => b.n + ' ' + b.fl).join(' ');
    return { all: DS.WI_LIST.length, dup: dup, left: old.filter(o => all.indexOf(o) >= 0), names: ids.map(id => DS.WI[id].n) }; }, ids);
  A(c.all === 390 && !c.dup.length, 'still 390 heroes and no two share a name' + (c.dup.length ? ' DUP ' + c.dup : ''));
  A(!c.left.length, 'no old name is left in hero text or bond text' + (c.left.length ? ' LEFT ' + c.left : ''));
  console.log('  names: ' + c.names.join(', '));
  // ③ 글의 규칙
  c = await ev((ids) => { const bad = [], len = s => Array.from(s || '').length;
    ids.forEach(id => { const w = DS.WI[id], txt = [w.n, w.t, w.at, w.q, w.lw, w.ep, w.sk.name, w.sk.desc, w.sk.fl, w.sk.aw.name, w.sk.aw.desc, w.con.d].concat(w.an).join(' ');
      if (/[—–]|위력|undefined|NaN/.test(txt) || /대장(?!간|장)/.test(txt)) bad.push(id + ':word');
      if (!w.n || len(w.n) > 8) bad.push(id + ':name');
      if (!w.lw || len(w.lw) > 24) bad.push(id + ':lw' + len(w.lw));
      if (!w.ep || len(w.ep) > 40) bad.push(id + ':ep');
      if (!Array.isArray(w.an) || w.an.length !== 3 || w.an.some(a => !a)) bad.push(id + ':an');
      if (!w.t || !w.at || !w.q || !w.sk.name || !w.sk.desc || !w.sk.fl || !w.sk.aw.name || !w.sk.aw.desc || !w.con.d) bad.push(id + ':empty');
      if (!w.era || !w.era.rg || !w.era.age || !Array.isArray(w.era.set)) bad.push(id + ':era');
      if (w.cls === 'mar' && ![w.q, w.lw, w.sk.fl].every(s => /^악!/.test(s))) bad.push(id + ':marine');      // 해병 위인의 말은 해병 말투
      const m = (w.sk.desc.match(/\d+%/g) || []).length; if (!m && w.sk.eff.some(e => e.t === 'dmg')) bad.push(id + ':desc'); });
    return bad; }, ids);
  A(!c.length, 'text rules hold: names up to 8, last words up to 24, epitaph up to 40, three anecdotes, no dashes or banned words, marines speak like marines' + (c.length ? ' BAD ' + c.join(' ') : ''));
  // ④ 그림: 머리와 옷이 걸려 있고, 보통과 각성 모습이 빈 그림이 아니다
  c = await ev((ids) => { const A = DS.WI_ART, bad = [];
    ids.forEach(id => { const k = DS.WI[id].look.hat; if (typeof A.HAT[k] !== 'function') bad.push(id + ':hat'); });
    let h = '';
    ids.forEach(id => { const w = DS.WI[id], nm = DS.dressName(DS.lookName(w.cls, 6), { x: w.look && w.look.sx === 'f' ? 'f' : 'm' });
      h += '<div data-rf="' + id + '" style="width:92px;text-align:center;background:#5a6050;padding:2px 0;font:10px sans-serif;color:#fff">' + DS.ui.sprTag(DS.wiDressAdd(nm, id, 0), '', 2) + DS.ui.sprTag(DS.wiDressAdd(nm, id, 1), '', 2) + '<br>' + DS.ui.esc(w.n) + '</div>'; });
    const e = DS.ui.h('<div id="rfwall">' + h + '</div>'); e.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#8a8f7a;display:flex;flex-wrap:wrap;gap:4px;align-content:flex-start;padding:4px;overflow:hidden';
    document.body.appendChild(e);
    const ink = cv => { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 40) n++; return n; };
    const sig = cv => { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let s = 0; for (let i = 0; i < d.length; i += 4) s = (s * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3]) >>> 0; return s; };
    const sigs = {};
    e.querySelectorAll('[data-rf]').forEach(d => { const cv = d.querySelectorAll('canvas'); if (cv.length !== 2 || ink(cv[0]) < 300 || ink(cv[1]) < 300) bad.push(d.dataset.rf + ':blank'); else { const s = sig(cv[0]); if (sigs[s]) bad.push(d.dataset.rf + ':same as ' + sigs[s]); sigs[s] = d.dataset.rf; if (sig(cv[1]) === s) bad.push(d.dataset.rf + ':awakened looks the same'); } });
    return bad; }, ids);
  await L.sleep(300); await shot('portraits');
  A(!c.length, 'all 28 have their own head art, and normal and awakened portraits are drawn and differ' + (c.length ? ' BAD ' + c.join(' ') : ''));
  // 크게 한 번 더 (한 화면에 열넷씩)
  for (let part = 0; part < 2; part++) {
    await ev((part) => { const e = document.getElementById('rfwall'); e.querySelectorAll('[data-rf]').forEach((d, i) => { d.style.display = Math.floor(i / 14) === part ? '' : 'none'; d.style.width = '120px'; d.querySelectorAll('canvas').forEach(cv => { cv.style.width = '120px'; cv.style.height = '120px'; }); }); }, part);
    await L.sleep(200); await shot('portraits_big' + (part + 1));
  }
  await ev(() => { const e = document.getElementById('rfwall'); if (e) e.remove(); });
  // ⑤ 약점 글은 바뀌어도 셈은 그대로: 늘 같은 값을 내는 두 규칙으로 본다
  c = await ev(() => { const C = DS.WI_CON; return { sun: C.sun()[0], deal: C.deal()[0], hit: C.prophecy({ rand: () => 0.1 })[0], miss: C.prophecy({ rand: () => 0.9 })[0] }; });
  A(c.sun === 1.2 && c.deal === 1.25 && c.hit === 1.45 && c.miss === 0.8, 'weakness rules keep their numbers (' + JSON.stringify(c) + ')');
  // ⑥ 숨은 인연: 묶인 자리와 숫자는 그대로, 이름만 새 사람에 맞췄다
  c = await ev(() => { const b = {}; (DS.WI_BOND || []).forEach(x => { b[x.k] = x; }); return ['camelot', 'troy', 'fists', 'doctors'].map(k => b[k] ? [k, b[k].ids.join('+'), JSON.stringify(b[k].pas), b[k].n] : [k]); });
  A(canon(c.map(x => x.slice(0, 3))) === canon([['camelot', 'arthur+lancelot+merlin', '{"d":8,"r":6}'], ['troy', 'hector+achilles+odysseus', '{"d":10,"g":6}'], ['fists', 'brucelee+choibaedal+ali', '{"d":8,"g":10}'], ['doctors', 'heojun+huatuo+janggeum', '{"h":12,"r":6}']]), 'hidden bonds join the same ids with the same numbers (' + c.map(x => x[3]).join(', ') + ')');
  console.log('PASS t_refresh');
};
