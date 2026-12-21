// 옛 속도 설정도 새 시작과 똑같이 읽는다. 시계는 실제로 넘긴 시간과 게임에 들어간 시간을 견준다.
module.exports = async function (p,shot,L) {
  await L.newGame(p,{cls:'inf',name:'가람'});
  await L.closeAll(p);
  var state = await p.evaluate(function () {
    var s=DS.newSave('가람','inf'), rates=[s.opt.speed,DS.G.save.opt.speed];
    [1,2,3,null,1.5].forEach(function (x) {
      s.opt.speed=x;
      rates.push(DS.Save.read(JSON.stringify(s)).opt.speed);
    });
    delete s.opt.speed;
    rates.push(DS.Save.read(JSON.stringify(s)).opt.speed);
    return {rates:rates,button:!!document.querySelector('#bSpeed,[data-ar="spd"],[data-ev="speed"]')};
  });
  L.assert(!state.button && state.rates.every(function (x) { return x===1.5; }),'새 판과 이어 하기 '+JSON.stringify(state));
  await L.edit(p,function () {
    ['combat','tele','mdead','idle','autoTip','rest','stance','shade','trio'].forEach(function (k) { s.seen[k]=1; });
    s.opt.hunt=false; s.opt.fxq='full';
  });
  await p.evaluate(function () {
    DS.ui.closeAll(); DS.startScenario(DS.scn(3)); DS.G.pause=true; DS.G.scnSaid=true;
  });
  await L.sleep(1600); await L.closeAll(p);
  await p.evaluate(function () {
    var g=DS.G,s=g.sim,old=s.update,v=g.view,f=v.frame;
    g.pause=false; g.beatArm=false; g.beatT=0;
    var seen=0, elapsed=0;
    s.update=function (dt) { elapsed=dt; return old.apply(this,arguments); };
    v.frame=function (dt) {
      var r=f.apply(this,arguments);
      if (elapsed && dt>0 && !g.hold) {
        if (Math.abs(elapsed/dt-1.5)>0.00001 || v.spdV!==1.5) throw Error('걷기와 그림의 빠르기가 다르다');
        elapsed=0;
        if (++seen>=8) { s.update=old; v.frame=f; g.pause=true; window.paceDone=seen; }
      }
      return r;
    };
  });
  await p.waitForFunction(function () { return window.paceDone===8; },null,{timeout:5500});
  var wind=await p.evaluate(function () {
    var g=DS.G,s=g.sim,v=g.view,u=s.byId[g.sel],boss=s.units.find(function (o) {return o.role==='boss';});
    var tile=[[u.x,u.y]], to=[u.x,u.y+1], a=v.vu[u.id], tx=a.tx,ty=a.ty,mode=v.lowFx,lite=v.lite;
    var prev=v.floats.slice(),time=s.t, result=[];
    v.lowFx=v.lite=false;
    function test(late,cancel,back,quiet) {
      v.windUntil=0; v.slipWind=null; v.calmN=quiet;
      a.tx=tx; a.ty=ty;
      v.handle([{t:'cast',id:boss.id,sk:'bb_meteor',tid:777,tiles:tile,side:'enemy',dur:2.4}]);
      s.moveTo(u,to[0],to[1]); v.handle([{t:'move',id:u.id,x:u.x,y:u.y,dur:0.2}]);
      if (back) s.moveTo(u,tx,ty);
      s.t+=late;
      v.handle([{t:'castEnd',tid:777,cancel:cancel}]);
      result.push(!!v.slipWind);
      s.moveTo(u,tx,ty);
    }
    test(1,false,false,false); test(0.25,true,false,false); test(0.25,false,true,false);
    test(0.25,false,false,true); test(0.25,false,false,false);
    v.lowFx=mode; v.lite=lite; s.t=time; v.floats=prev;
    return result;
  });
  L.assert(wind.join()==='false,false,false,false,true','막판에 비켜 섰을 때만 바람이 스친다 '+JSON.stringify(wind));
  await shot('controls');
};
