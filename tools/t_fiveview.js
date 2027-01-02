// 다리에서 협공을 받는 맹주의 체력과, 사라지는 숫자 위에 새 문구가 뜰 때의 자리.
'use strict';
module.exports=async function(p,shot,L){
  const check=L.assert,{ev,tap,start,until}=require('./fiveplay')(p);
  await p.setViewportSize({width:320,height:640});
  await L.newGame(p,{cls:'inf',plain:true});await L.closeAll(p);
  await ev(()=>{DS.G.quiet=true;DS.hallMock(window.db={me:'focus',docs:{}});DS.hallOpen();});
  await tap('[data-hl=five]');await tap('[data-drill="2"]');
  await start('[data-fv=test]');
  await until(53);
  const info=await ev(()=>{
    const field=document.querySelector('.fv-fight:not(.ghost)');
    return [...field.querySelectorAll('.foe span[data-fighter]')].map(el=>{
      const h=el.querySelector('strong'), tag=el.querySelector('b'), r=h.getBoundingClientRect();
      const c=el.getBoundingClientRect(), u=field.five.battle.sim.byId[el.dataset.fighter];
      const hp=Math.ceil(u.hp*100/u.mhp)+'%';
      return [tag.dataset.assist||'',h.textContent,hp,el.getAttribute('aria-label').includes('체력 '+hp),
        r.width>0 && r.right<=c.right+1 && r.top>=tag.getBoundingClientRect().bottom &&
        r.bottom<=c.bottom-6 && h.scrollWidth<=h.clientWidth+1];
    });
  });
  check(info[3][0]==='2' && info.every(([n,h,val,spoken,fit])=>n?h===val && spoken && fit:!h && !fit),JSON.stringify(info));
  await shot('mark');
  await until(94);
  check(await ev(()=>[...document.querySelectorAll('.fv-fight:not(.ghost) .fv-strip:not(.fv-solo) strong')]
    .every(el=>!el.textContent && !el.clientWidth)),'지휘가 끝나면 일반 칸 복원');
  const positions=await ev(()=>{
    const v=Object.create(document.querySelector('.fv-fight:not(.ghost)').five.view);
    v.W=220;v.H=380;v.inset={top:0,bottom:0};v.k=1;v.cam={x:0,y:0};
    v.sim={units:[]};
    const num={num:true,numX:110,numY:140,numW:30,numH:14,t:.84,life:1};
    v.floats=[num];
    const word={}, boxes=[];
    const seat=(list=[],obj={},x=110)=>v.placeLabel(list,obj,x,140,24,9);
    const first=seat(boxes,word), next=seat(boxes);
    num.t=.86;
    const held=seat([],word), free=seat();
    v.sim.units=[{id:1,role:'cmd'}];v.vu={1:{x:110,y:144}};
    v.screenOf=(x,y)=>({x,y});
    return [first,next,held,free,seat(),seat([],{},0),seat([],{},220),num.numY];
  });
  const [a,b,held,free,body,left,right,numY]=positions;
  check(numY===140 && a.y<=124 && (Math.abs(a.y-b.y)>=18 || Math.abs(a.x-b.x)>=48),'숫자와 두 문구 자리');
  check(held.x===a.x && held.y===a.y && free.y===140,'자리 유지와 빈자리 회수');
  check(body.y<=124 && left.x>=24 && right.x<=196,'맹주와 화면 양 끝 보호');
};
