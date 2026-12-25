// 해밀을 지날 때만 보이는 강아지와 꽃수레. 누를 곳이나 길을 따로 만들지 않는다.
'use strict';
module.exports=async function (p,shot,L) {
  await L.newGame(p,{cls:'inf',name:'김가람'}); await L.closeAll(p);
  await p.evaluate(function () { DS.enterZone('haemil',null,{x:9,y:6}); });
  await p.waitForFunction(function () { return DS.G.view&&DS.G.view._townlife; });
  await L.sleep(2750);
  await shot('greeting');
  var info=await p.evaluate(function () {
    var G=DS.G, v=G.view, g=document.createElement('canvas').getContext('2d');
    var u=v.vu[G.sel], ox=u.x, oy=u.y, low=v.lowFx, lite=v.lite, calm=v.calmN, art=DS.ART, paused=G.pause, hold=G.hold;
    var r={}, pic, same=true, seen=0;
    function map() { return JSON.stringify([G.sim.block,G.zone.rows,G.zone.pois,G.sim.units.map(function (u) {return [u.id,u.x,u.y];})]); }
    function state() { var s=v._townlife; return JSON.stringify([s.time,s.dog,s.cart]); }
    function draw(n) { for(var j=0;j<n;j++) v.drawAmbient(g,.05); }
    var before=map();
    g.drawImage=function (img,x,y,w,h) {
      if(w!==190&&w!==280) return;
      if(h!==140&&h!==200) return;
      if(pic&&pic!==img) same=false;
      pic=img; seen++;
    };
    try {
      v.lowFx=v.lite=v.calmN=G.pause=false; G.hold=0; v._townlife=null;
      draw(24);
      var dog=v._townlife.dog, cart=v._townlife.cart;
      r.greet=dog.x===171&&dog.frame>=4&&dog.dir===-1;
      u.x=8; draw(8); r.follow=dog.x<171;
      u.y=12; draw(10); r.hat=cart.hello>0&&cart.frame===6;
      var old=cart.x;
      draw(20); r.stop=cart.x===old;
      u.x=5; draw(96); r.wait=cart.x>=110&&cart.x<112;
      u.y=3; draw(72); r.roll=cart.x<old;
      var f=state();
      v.lite=true; draw(3); v.lite=false;
      v.lowFx=true; draw(3); v.lowFx=false;
      v.calmN=true; draw(3); v.calmN=false;
      DS.ART='pixel'; draw(3);
      r.still=state()===f;
      r.road=before===map(); r.reuse=same&&seen===2*(24+8+10+20+96+72+12);
    } finally {
      u.x=ox; u.y=oy; v.lowFx=low; v.lite=lite; v.calmN=calm; DS.ART=art; G.pause=paused; G.hold=hold;
    }
    return r;
  });
  L.assert(info.greet&&info.follow,'강아지는 곁에 서서 따라간다 '+JSON.stringify(info));
  L.assert(info.hat&&info.stop&&info.wait&&info.roll,'꽃 장수는 인사하고 다시 출발한다');
  L.assert(info.still&&info.road&&info.reuse,'가벼운 모드와 움직임 줄이기, 길 보존, 그림 재사용');
  await p.evaluate(function () { DS.enterZone('dawn'); });
  await p.waitForFunction(function () { return DS.G.view._townlife===null; });
};
