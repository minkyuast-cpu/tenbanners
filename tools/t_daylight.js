// 시간만 달리한 채 같은 거리와 들판을 그려 본다.
'use strict';
module.exports=async function(p,shot,L) {
  await L.newGame(p,{cls:'inf',name:'김가람'});await L.closeAll(p);
  await p.evaluate(function(){DS.enterZone('haemil');DS.G.save.time=0;});
  await L.sleep(2550);await shot('sunset');
  await p.evaluate(function(){DS.G.save.time=45;});
  await L.sleep(350);await shot('lanterns');
  await p.evaluate(function(){DS.enterZone('dawn');DS.G.save.time=45;});
  await L.sleep(2800);await shot('moonlight');
  await p.evaluate(function(){DS.G.save.time=90;});
  await L.sleep(650);await shot('sunrise');

  // 다른 날씨와 연출의 영향을 받지 않는 별도 창에서도 확인한다.
  var demo=await p.context().newPage();
  await demo.evaluate(function() {
    window.DS={View:function(){},G:{save:{time:0}},fxLite:function(){return false;},gfxOpt:{}};
    DS.View.prototype.drawAmbient=function(){};
  });
  await demo.addScriptTag({path:require('path').join(__dirname,'../src/daylight.js')});
  var out=await demo.evaluate(function(){
    var v=DS.G.view=new DS.View(),c=document.createElement('canvas');c.width=304;c.height=272;
    var g=c.getContext('2d'),s=DS.G.save, shop={t:'shop',kind:'house',bx:6,by:3}, fire={t:'rest',x:3,y:3};
    Object.assign(v,{W:304,H:272,mw:19,mh:17,k:1,cam:{x:0,y:0},theme:'grass',map:{rows:Array(17).fill('....f.M......rr....'),pois:[shop]},maps:[{_w3:1}],pois:[shop],sim:{mode:'town'}});
    var before=JSON.stringify(v),result={};
    function draw(sec) {
      s.time=sec;g.fillStyle='#555555';g.fillRect(0,0,c.width,c.height);v.drawAmbient(g,0);
      return c.toDataURL();
    }
    function red(x,y){return g.getImageData(x,y,1,1).data[0];}
    var noon=draw(135),dusk=draw(0),night=draw(45);
    result.window=red(120,62)>red(75,62)+70;
    result.lamp=red(163,75)>red(163,55)+75;
    result.clock=DS.daylight(v).night===1&&draw(225)===night&&DS.daylight(v).t===45;
    result.cycle=new Set([noon,dusk,night,draw(90)]).size===4&&draw(180)===dusk;
    result.state=JSON.stringify(v)===before&&g.globalAlpha===1&&g.globalCompositeOperation==='source-over'&&s.time===180;
    v.calmN=true;result.calm=draw(135)===draw(45);v.calmN=false;
    DS.fxFreeze=true;result.freeze=draw(0)===draw(45);DS.fxFreeze=false;
    v.lite=true;result.lite=draw(45)===noon;v.lite=false;
    // 자동 절약 때는 밝기가 튀지 않고, 사용자가 효과를 끄면 밤색까지 꺼진다.
    v.lowFx=v.lite=true;
    var lowNight=draw(45);
    result.low=lowNight!==noon&&lowNight!==night&&red(120,62)>red(75,62)+45&&draw(135)===noon;
    DS.fxLite=function(){return true;};result.userLite=draw(45)===noon;
    DS.fxLite=function(){return false;};v.lowFx=v.lite=false;
    DS.ART='pixel';result.pixel=draw(45)===noon;DS.ART='lux';
    DS.gfxOpt.light=0;result.off=draw(45)===noon;DS.gfxOpt.light=1;
    v.sim.mode='scn';result.scene=draw(45)===noon;
    v.sim.mode='zone';v.pois=[fire];draw(45);var hot=red(56,54);fire.done=true;draw(45);result.rest=red(56,54)<hot-55;
    v.wetN=19*17;v.wet=new Uint8Array(v.wetN).fill(1);
    var moon=draw(45);DS.gfxOpt.water=0;var dry=draw(45);
    DS.gfxOpt.water=1;v.wet.fill(0);result.pond=moon!==dry&&draw(45)===dry;
    DS.G.view=null;result.other=draw(45)===noon;
    return result;
  });
  await demo.close();
  Object.keys(out).forEach(function(key){L.assert(out[key],key);});
};
