// 결정타 직후 전투가 끝나면 그림 시계도 멎는다. 남은 수명이 있어도 그 칸에 그림이 남지 않아야 한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'pike',hero:'zhangfei'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    cv.width=480;cv.height=384;
    const groups={
      yisunsin:['yisunsin_volley','yisunsin_wave'],jeanne:['vowFlag','vowBonds'],
      zhangfei:['bridgecry','bridgepin'],jumong:['jumong_bow','jumong_arrow'],
      davinci:['dav_plan','dav_fly','dav_boom'],napoleon:['np_dawn','np_round'],
      heojun:['herbalBook','herbalDew'],euljimundeok:['sluice']
    };
    const saved=JSON.stringify(D.G.save),errors=D.skfx.stat.err;
    let checked=0;
    for(const [id,kinds] of Object.entries(groups))for(const awakened of [false,true]){
      const w=D.WI[id],key=D.wiUlt(id,awakened),s=D.skillSample(w.cls,w,key,true),m=s.sim;
      const v=new D.View(document.createElement('canvas'));
      v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=122;v.cam={x:0,y:0};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};
      m.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));m.drain();v.skClock();
      if(!s.cast())throw Error(key+' 첫 시전');
      let seen=false;
      for(let i=0;i<74;i++){
        if(i){m.t+=.05;m.seqTick(.05);}
        v.time=m.t;v.skClock();v.handle(m.drain());v.skFrame(.05);
        const list=v.skfx.filter(f=>kinds.includes(f.k));
        if(!list.length)continue;
        function paint(){
          g.clearRect(0,0,cv.width,cv.height);g.save();g.translate(128,128);
          for(const f of list){
            g.save();
            D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,(f.x||0)*16+8,(f.y||0)*16+8);
            g.restore();
          }
          g.restore();
          return g.getImageData(0,0,cv.width,cv.height).data.some(x=>x!==0);
        }
        // 준비, 타격, 여운에서 같은 순간을 종료 상태로도 다시 그린다.
        if(!i||i%5===2){
          if(paint())seen=true;
          const prev=m.result;m.result='win';
          if(paint())throw Error(key+' 종료 뒤 남은 그림 '+i);
          m.result=prev;checked++;
        }
      }
      if(!seen)throw Error(key+' 시전 그림 누락');
    }
    return {checked,save:saved===JSON.stringify(D.G.save),errors:D.skfx.stat.err-errors};
  });
  L.assert(report.checked>32&&report.save&&!report.errors,'전투 종료와 저장 '+JSON.stringify(report));
};
