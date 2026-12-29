// 두 복주머니의 귀속, 강화 초기화, 장착과 사냥 골드를 실제 장비·전투 함수로 확인한다.
'use strict';
const A=require('node:assert/strict'),D=require('./load')(),gift=D.bellGift;
function start(rare,cls='inf'){
  const s=D.newSave('첫눈',cls),id=rare?gift.trueId:gift.id;
  s.items.prot=10;s.gold=100000000;
  A(!D.legDex(s).some(x=>x.id===id));
  A(gift.grant(s,rare));A(!gift.grant(s,!rare));A(!gift.grant(s,rare));
  A(!D.bladesLegPool(s).includes(id));
  A.equal(s.gear[id],1);A.equal(s.lock[id],1);
  return {s,id,ch:s.chars[s.hero]};
}
A.match(D.gear('heavy.A+3').stat,/방어구 HP \+18%/);
for(const rare of [false,true]){
  for(let n=0;n<=8;n++){
    const base=rare?gift.trueId:gift.id,g=D.gear(base+(n?'+'+n:''));
    A.equal(g.fx.hpm,.1);A.equal(g.fx.eng.huntGold,n+(rare?3:2));
    A.equal(D.bellNotice.hpLoss(g),'−90%');A.doesNotMatch(g.stat,/방어구 HP/);
    if(n)A.match(g.stat,/방어, 마방 \+/);
  }
  const {s,id,ch}=start(rare);
  A(!Object.keys(D.UNIQ.heavy).includes(id.split('.')[1]));
  A(!D.gear(id+'+9'));A(!D.gear(id+'~greedy'));
  D.lgFix(s);s.lg.picks.push('enh');D.G={save:s};
  A.equal(D.lgVal(s,'enh'),3);A.equal(D.enhRate(D.gear('sword.A')),D.ENH.rate[1]+3);
  let item=id;
  for(let n=0;n<8;n++){
    const g=D.gear(item),rate=80-10*n;
    A.equal(g.pouch,n+(rare?3:2));A.equal(D.enhRate(g),rate);A(!D.enhSafe(g));
    const cost=20000+n*10000;
    A.equal(D.enhCost(g),cost);
    const before=JSON.stringify(s);
    const poor=JSON.parse(before);
    poor.gold=cost-1;
    const unchanged=JSON.stringify(poor);
    A.equal(D.enhance(poor,{id:item},()=>{throw Error('잔액 부족');}),null);
    A.equal(JSON.stringify(poor),unchanged);
    A.equal(D.enhance(s,{id:item,prot:true},()=>{throw Error('부적');}),null);A.equal(JSON.stringify(s),before);
    const trial=JSON.parse(before);
    trial.gold=cost;
    const loss=D.enhance(trial,{id:item},()=>rate/100);
    A(!loss.ok&&loss.kept&&!loss.prot);A.equal(loss.to.id,id);
    A.equal(trial.gear[id],1);A.equal(trial.lock[id],1);
    A.equal(loss.cost,cost);A.equal(trial.gold,0);A.equal(D.enhCost(loss.to),20000);A.equal(trial.items.prot,10);
    A.equal(loss.to.pouch,rare?3:2);A.equal(D.enhRate(loss.to),80);
    A.deepEqual(trial.gh[id],s.gh[item]);
    if(n){A(!trial.gear[item]&&!trial.lock[item]&&!trial.gh[item]);}
    const dressed=JSON.parse(before);
    const wearer=dressed.chars[dressed.hero];
    A(D.equip(dressed,wearer,item));
    const reset=D.enhance(dressed,{ch:dressed.hero,sl:'a'},()=>rate/100);
    A(reset.kept&&!reset.ok&&!dressed.gear[id]);A.equal(wearer.a,id);
    A.equal(dressed.lock[id],1);A.equal(D.cmdSpec(wearer,true).fx.huntGold,rare?3:2);
    A.equal(dressed.gold,s.gold-cost);
    A.equal(D.enhance(dressed,{ch:dressed.hero,sl:'a'},()=>.79).to.id,id+'+1');
    A.equal(dressed.gold,s.gold-cost-20000);
    A(!gift.grant(trial,rare)&&!gift.grant(trial,!rare));
    const balance=s.gold;
    const win=D.enhance(s,{id:item},()=>rate/100-.00001);
    A.equal(win.cost,cost);A.equal(s.gold,balance-cost);
    A(win.ok&&win.to);item=win.to.id;A.equal(s.lock[item],1);A.equal(s.items.prot,10);
  }
  D.G=null;
  A.equal(D.gear(item).pouch,rare?11:10);
  A.equal(D.enhRate(D.gear(item)),0);A.equal(D.enhCost(D.gear(item)),0);
  A.equal(D.enhance(s,{id:item},()=>0),null);
  A(D.equip(s,ch,item));A.equal(D.cmdSpec(ch,true).fx.huntGold,rare?11:10);
  for(const cls of ['inf','cav','fly','mar','pike','arc','cle','mon','mag','sha']){
    const {s,id,ch}=start(rare,cls);
    D.autoEquip(s,ch);A.notEqual(ch.a,id);
    ch.a=null;const hp=D.charStats(ch).hp;
    A(D.gearFits(cls,D.gear(id)));A(D.equip(s,ch,id));
    A.equal(D.charStats(ch).hp,Math.max(1,Math.round(hp/10)),cls);
    const loss=D.enhance(s,{ch:s.hero,sl:'a'},()=>.999);
    A(!loss.ok&&loss.kept&&ch.a===id&&!s.gear[id]);A(!gift.grant(s,rare));
    A.equal(D.charStats(ch).hp,Math.max(1,Math.round(hp/10)));D.unequip(s,ch,'a');A.equal(s.gear[id],1);
    A.equal(D.charStats(ch).hp,hp);
  }
}
function hunt(rare,mode,change){
  const {s,id,ch}=start(rare);A(D.equip(s,ch,id));
  const f=new D.Sim({map:Array(15).fill('.'.repeat(15)),mode,seed:11});
  const u=f.add(Object.assign({},D.cmdSpec(ch,true),{id:'wearer',x:4,y:4,side:'ally',role:'cmd'}));
  const friend=f.add(Object.assign({},D.cmdSpec(ch,false),{id:'friend',x:5,y:4,side:'ally',role:'cmd',fx:null}));
  const v=f.add(Object.assign({},D.cmdSpec(ch,false),{id:'test',x:5,y:5,side:'enemy',role:'mon',hp:400,mhp:400,fx:null,hero:false}));
  v.gold=37;v.exp=27;v.summoned=change==='summon';const fx=u.fx;
  if(change==='late')u.fx=null;
  f.hurt(v,5,friend,{});
  if(change==='dead')u.dead=true;
  if(change==='late')u.fx=fx;
  if(change==='remove')u.fx=null;
  f.hurt(v,800,friend,{});
  const re=f.drain().find(e=>e.t==='reward');
  A.equal(re.exp,27);A.equal(re.gold,37*(change?1:rare?3:2),mode+' '+change);
}
for(const rare of [false,true])for(const mode of ['zone','scn'])for(const change of ['','summon','dead','late','remove'])hunt(rare,mode,change);
const R=D.sunRaid,d=R.bell.day,go=R.first+d*R.day+R.intro;
const rows=['hero','zero','lobby'].map((id,i)=>({id,d,hero:{},dmg:i?0:R.maxHp(d),late:i?0:120000,joined:go-20,at:i===2?go-1:go+190000}));
const a=R.cleared(rows,true);A.equal(a.winner.id,'hero');A.equal(a.list.map(x=>x.id).join(','),'hero,zero');
console.log('PASS 첫 종 · 두 등급 × 열 병과, 8단계 경계, 실패 후 원래 등급 +0, 전투 참가와 대기실 구분, 사냥 20조건');
