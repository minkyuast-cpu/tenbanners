// 결정타 직후 전투가 끝나면 그림 시계도 멎는다. 남은 수명이 있어도 그 칸에 그림이 남지 않아야 한다.
'use strict';
module.exports=async(page,shot,L)=>{
  await L.newGame(page,{cls:'pike',hero:'zhangfei'});await L.closeAll(page);
  const report=await page.evaluate(()=>{
    const D=DS,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    cv.width=480;cv.height=384;
    const groups={
      yisunsin:['ys_ship','ys_shot'],jeanne:['vowFlag','vowBonds'],
      zhangfei:['bridgecry','bridgepin'],jumong:['jumong_bow','jumong_arrow'],
      davinci:['dav_plan','dav_fly','dav_boom'],napoleon:['np_dawn','np_round'],
      heojun:['hj_leaf','hj_steam'],euljimundeok:['sluice'],
      simcheong:['inDang','seaBell'],haesol:['seaStars'],bitna:['dawnbell'],
      seongdol:['gatewatch'],byeol:['seaStars'],
      dalma:['moonRoad','moonRider','moonEdge','moonGuide'],muyeong:['inkshadow'],
      kimyusin:['silla_ridge','silla_edge'],jangbogo:['searoad'],xiangyu:['peakBronze','peakFault'],
      choemuseon:['firewheel','choemuseon_blast'],newton:['nw_pull','nw_apple'],
      seonnyeo:['silkDance'],janggeum:['jg_table'],
      musashi:['void_draw','void_stamp'],wanggeon:['wanggeon_harbor','wanggeon_guard'],
      jeongpyeonggu:['jp_wing','jp_rock'],leejema:['lj_flags','lj_line'],jeonwoochi:['jw_tags'],
      yangmanchun:['ansi_bow','ansi_sign'],leonidas:['leonidas_wall'],
      sejong:['sj_glyph','sj_brush','sj_line'],liubei:['oathgarden'],achilles:['bronze'],
      aladdin:['al_ride'],jeongyakyong:['jk_crane','jk_hook'],
      blackbeard:['smokeWake','smokeKeel'],arthur:['roundtable'],
      cheokjungyeong:['brokenPikes'],peterpan:['pp_fairy'],captainhook:['gunport','saltflash'],
      valkyrie:['wingLances','wingSeals'],genie:['wishLamp'],
      odysseus:['signalBed','signalFire'],gandalf:['gd_staff'],
      nelson:['oreBasin','oreShower'],wusong:['foldStrike','foldFault'],dokkaebi:['clubfire'],
      medusa:['gazeLight','gazeStone'],earhart:['quillGale','quillEdge'],
      taku:['bankRut','bankCar'],puss:['foilTrail','foilPoint'],
      narae:['narae_wings','narae_letter','narae_strike','narae_arrive','narae_reply']
    };
    const saved=JSON.stringify(D.G.save),errors=D.skfx.stat.err;
    // 이름이 바뀐 효과가 목록에서 조용히 빠져나가지 않게 한다.
    for(const [id,kinds] of Object.entries(groups))for(const kind of kinds){
      if(D.sk2&&D.sk2.HERO[id])continue;      // 새로 설계한 위인(sk2)의 옛 조각은 거뒀다. 판이 끝난 뒤의 그림은 틀이 막고 tools/sk2-check.js 가 본다
      if(!D.skfx.KINDS[kind])throw Error(id+' 등록되지 않은 그림 '+kind);
    }
    let checked=0;
    function begin(id,awakened){
      const w=D.WI[id],key=D.wiUlt(id,awakened),s=D.skillSample(w.cls,w,key,true),m=s.sim;
      const v=new D.View(document.createElement('canvas'));
      v.setScene(m,{rows:s.rows,theme:'grass',seed:61,pois:[],decor:[]});
      v.W=192;v.H=122;v.cam={x:0,y:0};v.k=v.spd=1;v.onScreen=()=>true;v.sfx=()=>{};
      m.units.forEach(u=>v.vu[u.id]=v.mkVu(u,true));m.drain();v.skClock();
      if(!s.cast())throw Error(key+' 첫 시전');
      return {key,m,v};
    }
    // 심청이 뛰어오를 때 판이 끝나도 몸과 가호가 마지막 위치에 붙어 있지 않아야 한다.
    for(const result of D.sk2&&D.sk2.HERO.simcheong?[]:['win','lose']){      // 새로 설계한 심청은 옛 뛰어오르는 자세를 쓰지 않는다
      const {m,v}=begin('simcheong',true);
      v.handle(m.drain());m.t+=.08;v.skClock();v.skFrame(.08);
      const actor=v.skPoses.find(o=>o.skp&&o.skp.oy);
      if(!actor||!v.scenes.length||!v.blessings.length)throw Error('종료 직전 자세 누락');
      m.result=result;v.skFrame(0);
      if(actor.skp||v.skPoses.length||v.scenes.length||v.blessings.length)throw Error(result+' 종료 뒤 남은 자세');
    }
    for(const [id,kinds] of Object.entries(groups))for(const awakened of [false,true]){
        const sk2=D.sk2&&D.sk2.HERO[id];      // 새로 설계한 위인(sk2)은 조각 이름이 다르다: 틀의 지킴이가 붙은 제 조각을 모두 본다
      const {key,m,v}=begin(id,awakened);
      let seen=false;
      for(let i=0;i<74;i++){
        if(i){m.t+=.05;m.seqTick(.05);}
        v.time=m.t;v.skClock();v.handle(m.drain());v.skFrame(.05);
        const list=sk2?v.skfx.filter(f=>D.skfx.KINDS[f.k]&&D.skfx.KINDS[f.k].draw.sk2&&f.t>=0):v.skfx.filter(f=>kinds.includes(f.k));
        if(!list.length)continue;
        function paint(){
          g.clearRect(0,0,cv.width,cv.height);g.save();g.translate(128,128);
          for(const f of list){
            g.save();
            D.skfx.KINDS[f.k].draw(g,f,f.t/f.dur,v.time,v,(f.x||0)*16+8,(f.y||0)*16+8);
            g.restore();
          }
          g.restore();
          // 남은 점 하나도 놓치지 않도록 RGBA 네 바이트를 한 번에 검사한다.
          const data=g.getImageData(0,0,cv.width,cv.height).data;
          const pixels=new Uint32Array(data.buffer,data.byteOffset,data.byteLength/4);
          for(let j=0;j<pixels.length;j++)if(pixels[j])return true;
          return false;
        }
        // 준비, 타격, 여운에서 같은 순간을 종료 상태로도 다시 그린다.
        if(!i||i%5===2){
          if(paint())seen=true;
          const prev=m.result;
          for(const result of ['win','lose']){
            m.result=result;
            if(paint())throw Error(key+' '+result+' 종료 뒤 남은 그림 '+i);
            checked++;
          }
          m.result=prev;
        }
      }
      if(!seen&&!sk2)throw Error(key+' 시전 그림 누락');
    }
    return {heroes:Object.keys(groups).length,checked,save:saved===JSON.stringify(D.G.save),errors:D.skfx.stat.err-errors};
  });
  console.log(JSON.stringify(report));
  L.assert(report.checked>=report.heroes*2&&report.save&&!report.errors,'전투 종료와 저장 '+JSON.stringify(report));
};
