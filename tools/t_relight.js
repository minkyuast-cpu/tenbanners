// 투사체 양쪽의 실제 몸과 발밑 화소를 비교한다. 전투를 진행하지 않고 같은 시전의 시각만 바꾼다.
'use strict';
module.exports=async function(page,shot,L) {
  await L.newGame(page,{cls:'pike',hero:'guanyu'}); await L.closeAll(page);
  const result=await page.evaluate(()=>{
    const D=DS,G=D.G,s=G.save,checks=[];
    function check(ok,msg){ if(!ok) throw Error(msg);checks.push(msg); }
    G.quiet=true; G.pause=true; s.opt.cine='off'; s.opt.hunt=false; s.seen.autoTip=1;
    D.startScenario(D.scn(1));G.pendBan=null;G.beatArm=false;
    const v=G.view,m=G.sim;
    m.hunt=false;v.frame(.016,[]);
    const u=m.units.find(u=>u.role==='cmd' && u.side==='ally');
    const state=()=>JSON.stringify([m.t,u.x,u.y,u.hp,u.gauge,u.shield,m.hz,m.result,v.map.rows]);
    const before=state(), k=Object.create(v), o=v.mkVu(u,true);
    Object.assign(o,{x:3.5,y:3.5});
    Object.assign(k,{cam:{x:0,y:0},W:128,H:128,k:1,map:null,vu:{[u.id]:o},time:5,projs:[],lights:[],
      _beams:[],lite:false,calmN:false,lowFx:false,localBeams:false,onScreen:()=>true});
    const c=document.createElement('canvas'); c.width=c.height=128;
    const g=c.getContext('2d',{willReadFrequently:true});
    const cv=D.spriteCanvas(D.wiDressAdd(D.lookName('pike',6),'guanyu',1),null,{hd:1});
    const orb={k:'orb',head:'ember',x:1.5,y:3.625,x1:5.5,y1:3.625,h:6,t:.25,dur:1,c:'#ff7824',L:1};
    function body(){
      g.clearRect(0,0,128,128);g.drawImage(cv,52,48,24,24);
      k.lightOnBody(g,o,cv,52,48,24,24);
      return g.getImageData(0,0,128,128).data;
    }
    function ground(shade){
      g.clearRect(0,0,128,128);
      k.vu=shade?{[u.id]:o}:{};
      k.stageLights(g,true,0);
      return g.getImageData(0,0,128,128).data;
    }
    function side(a,b,channel){
      let sum=0,weight=0;
      for(let i=channel;i<a.length;i+=4) {
        const d=Math.max(0,a[i]-b[i]); sum+=d;weight+=d*((i>>2)%128-63.5);
      }
      return Math.round(100*weight/sum)/100;
    }
    const base=body(), angles=[];
    function sample(f){
      k.skfx=[Object.assign({},orb,{t:f})];
      const floor=ground(false), shadow=ground(true);
      const eye=k._beams[0];
      check(eye.x===32+64*f && eye.y===64-6*4*f*(1-f),'불씨의 높이와 위치 '+f);
      const edge=side(body(),base,0), foot=side(shadow,floor,3);
      check(f<.5 ? edge<0 && foot>0 : edge>0 && foot<0,'빛과 그림자는 반대쪽 '+[edge,foot]);
      angles.push([edge,foot]);
    }
    sample(.25); sample(.75);
    k.skfx=[{k:'zap',x1:2.5,y1:4,h1:4,t:.1,dur:1}];
    const plane=ground(false), shade=ground(true);
    check(k._beams[0].sky && k._beams[0].y===66 && side(shade,plane,3)>angles[0][1],'번개의 긴 그림자');
    k.skfx=Array.from({length:9},(_,i)=>({...orb,x:i,x1:i}));
    k.stageLights(g,true,0);check(k._nLight===6,'겹치는 빛 제한');
    k.stageLights(g,false,0);check(!k.localBeams && !k._nLight,'조명 끄기');
    for(const key of ['calmN','lite','lowFx']){
      k[key]=true;k.stageLights(g,true,0);
      check(!k.localBeams && !k._nLight && body().every((x,i)=>x===base[i]),key);
      k[key]=false;
    }
    k.skfx=[{...orb,t:-1},{...orb,t:1},{...orb,head:'shield'}];
    k.stageLights(g,true,0);check(!k._nLight,'예고 전과 도착 후와 방패');
    const reactions=[];
    for(const kind of ['block','crit','break']){
      k.time+=1;
      k.handle([{t:kind==='crit'?'hit':'shd',id:u.id,v:7,end:kind==='break',crit:true,type:'phys'}]);
      if(kind==='break') k.takeBlow(o,'crit',1,0);
      k.time+=.08;
      check(o.react && o.react.kind===kind && k.bodyResponse(g,o,64,70,false),kind);
      reactions.push(g.getTransform().toString());g.restore();
      k.time+=.4;check(!k.bodyResponse(g,o,64,70,false) && !o.react,'자세 복귀');
    }
    check(new Set(reactions).size===3 && g.getTransform().isIdentity && g.globalAlpha===1,'서로 다른 자세와 복원');
    check(state()===before,'전투 정보 보존');
    // 같은 프레임의 인물과 지면을 확대해서 불씨가 스치기 전, 왼쪽, 오른쪽을 비교한다.
    const panel=document.createElement('canvas'), ctx=panel.getContext('2d');
    panel.width=720; panel.height=1080;
    ctx.scale(9,9);
    for(let i=0;i<3;i++) {
      ctx.save();ctx.translate(-24,i*40-43);
      ctx.beginPath();ctx.rect(24,43,80,40);ctx.clip();
      ctx.drawImage(v.maps[0],-48,0,v.mw*16,v.mh*16);
      ctx.fillStyle='rgba(18,20,50,.52)';ctx.fillRect(24,43,80,40);
      k.skfx=i?[{...orb,t:i===1?.25:.75}]:[];
      k.stageLights(ctx,true,0);
      ctx.drawImage(cv,52,48,24,24);
      k.lightOnBody(ctx,o,cv,52,48,24,24);
      k.skDraw(ctx,1);
      ctx.restore();
    }
    panel.style.cssText='position:fixed;inset:0;z-index:2147483647;margin:auto;width:min(100vw,66.66vh);height:auto;box-shadow:0 0 0 100vh #151427';
    document.body.appendChild(panel);
    return {angles,checks:checks.length};
  });
  console.log('ok',result);
  await shot('firelight');
};
