// 같은 두 병과에 셋째만 바꾼다. 취소하면 셋은 그대로, 초월하면 그 조합 이름이 저장을 읽은 뒤에도 남는다.
'use strict';
module.exports=async function(p,shot,L) {
  await check(p,shot,L,{cls:'mar',hero:'yisunsin'},[['mon','여명의권성'],['pike','해룡무신']],
    'cle+mar+pike,해룡무신,파도를 가른 창,해룡육연격,true');
  await check(p,shot,L,{cls:'cav'},[['pike','천문수호장'],['mon','천뢰무신']],
    'cav+cle+mon,천뢰무신,성광돌파,천뢰육연각,true');
};
async function check(p,shot,L,hero,pairs,result) {
  const A=L.assert, ev=(f,x)=>p.evaluate(f,x);
  const tap=async q=>{await p.locator(q).first().tap({timeout:10000});await L.sleep(350);};
  await L.newGame(p,hero);await L.closeAll(p);
  await L.edit(p,function(){
    DS.houseOpenN(s,9);DS.mercTidy(s);s.crest=true;
    DS.persons(s).forEach(p=>{p.who.L=100;p.who.fz=1;});
    DS.pSync(s);s.opt.cine='off';s.opt.hunt=false;
  });
  const ids=await ev(()=>Object.fromEntries(DS.ascCands(DS.G.save).map(c=>[c.cls,c.key])));
  const pick=c=>tap('[data-ascpick="'+ids[c]+'"]');
  const stock=()=>ev(()=>DS.ascCands(DS.G.save).map(c=>c.key).sort().join());
  const start=await stock();
  await ev(()=>DS.openShop('church'));await L.sleep(550);
  await pick(hero.cls);await pick('cle');
  for(const [cls,title] of pairs){
    await pick(cls);
    A(await ev(t=>{
      const r=document.querySelector('.third-now');
      return r.querySelector('b').textContent.startsWith(t)&&r.scrollWidth<=r.clientWidth+1
        &&r.querySelector('canvas').width===128&&document.querySelector('.ascn b').innerText===t;
    },title),'셋째를 바꿔 본다 '+title);
    await shot(cls);
  }
  await tap('[data-ascgo]');
  A(await ev(title=>{
    const e=document.querySelector('.ascask'),c=e.querySelector('.asc-crown');
    return c.querySelector('b').textContent===title && c.querySelector('canvas').width===384 &&
      /여섯 번/.test(c.innerText)&&/둘은 사라진다/.test(e.innerText)&&/되돌릴 수 없음/.test(e.innerText)&&
      /혼자 출전/.test(e.innerText)&&e.scrollWidth<=e.clientWidth+1;
  },pairs[1][1]),'초월할 직업과 사라질 둘, 단독 출전, 되돌릴 수 없다는 경고');
  A(await ev(title=>{
    const e=document.querySelector('.ascask'),clip=e.getBoundingClientRect();
    return [...e.querySelectorAll('button')].every(b=>{
      const r=b.getBoundingClientRect();
      return r.top>=clip.top&&r.bottom<=Math.min(clip.bottom,innerHeight)&&r.height>=44
        && b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
    });
  }),'취소와 초월이 스크롤 없이 한 줄에 보이고 눌린다');
  await shot('confirm');await tap('.ascask [data-close]');
  A(start===await stock(),'취소하면 조합을 잃지 않는다');
  await tap('[data-ascgo]');await tap('#yesAsc');await L.sleep(650);
  const names=await ev(()=>{
    const s=DS.Save.read(JSON.stringify(DS.G.save)),c=s.chars[s.hero],a=DS.ASC[c.tk];
    return [c.tk,DS.tierName(c.cls,11,c.tk),DS.SKILLS[a.sk].name,DS.SKILLS[a.ul].name,!!s.ascSeen[c.tk]];
  });
  A(names.join()===result,'다시 읽어도 같은 세 병과, 기술과 기록 '+names);
}
