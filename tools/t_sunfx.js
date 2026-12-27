// 전당 위인 390명의 기본·각성 필살기를 실제 레이드 캔버스에 그려 연출 누락과 예외를 찾는다.
'use strict';
module.exports=async(p,shot,L)=>{
  await L.sleep(920);
  const result=await p.evaluate(async ()=>{
    const D=DS,R=D.sunRaid,cv=document.createElement('canvas');
    Object.assign(cv.style,{width:'176px',height:'224px',position:'fixed',top:'0',left:'0'});document.body.appendChild(cv);
    const missed=[],errors=[],caught=[];
    let count=0;
    D.loopErr=(x,where)=>{caught.push([String(x),where])};
    const start=R.first+R.intro;
    for(const wi of Object.keys(D.WI))for(const aw of [false,true]){
      const cls=D.WI[wi].cls,ul=D.wiUlt(wi,aw),hero=D.hallChampRow('ally',{name:'챔프',cls,wi,wa:+aw,L:95,ul,g:5,sk:D.charSkills({cls,L:95}).join(',')});
      const u={id:'me',hero,d:0,tick:-1,dmg:0,hp:R.stats(hero).hp,x:5,y:7};
      const f=R.combat(u,start,false),b=R.field(cv);f.me.uc=100;
      if(!f.use(f.ids.length-1,0))throw Error(ul);
      try{
        for(const time of [0,90,190,320,490,690,900,1200,1720,2640]){
          f.advance(time);
          b.paint({fight:f,time,now:start+time,u,peers:[],radius:4,hit:0,calm:false,battle:true,fade:0});
        }
      }catch(e){errors.push([ul,e.stack.slice(0,240)])}
      if(!D.skfx.stat.runs[ul])missed.push(ul);
      if(!((++count)%20))await new Promise(r=>setTimeout(r,10));
    }
    return {count,errors:errors.slice(0,4),caught:caught.slice(0,3),missed:missed.slice(0,5),n:missed.length,err:D.skfx.stat.err};
  });
  console.log(result);L.assert(result.count===780&&!result.errors.length&&!result.caught.length&&!result.err&&!result.n,'레이드에서 390 위인 기본 각성 연출 진입');
};
