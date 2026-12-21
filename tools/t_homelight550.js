// 첫 화면 하늘과 해밀의 장식은 화면 안에서만 움직이고 길과 시설에 영향을 주지 않는다.
'use strict';
module.exports=async function (p,shot,L) {
  var A=L.assert;
  await p.emulateMedia({reducedMotion:'no-preference'});
  await p.waitForSelector('#s-title.tsc .hm-sky i');
  function sky() {
    return p.evaluate(function () {
      var host=document.querySelector('#s-title'), sky=host.querySelector('.hm-sky'), lamp=sky.firstElementChild;
      return [host.querySelectorAll('.hm-sky').length,sky.children.length,getComputedStyle(lamp).animationName,getComputedStyle(sky).pointerEvents,
        sky.getBoundingClientRect().bottom<host.querySelector('.title-bottom').getBoundingClientRect().top,host.scrollWidth<=host.clientWidth+1].join('/');
    });
  }
  await L.sleep(900); var title=await sky();
  A(title==='1/8/hm-rise/none/true/true','하늘과 단추가 겹치지 않는다 '+title);
  await L.sleep(1100); await shot('home_sky');
  await p.emulateMedia({reducedMotion:'reduce'});
  A(await sky()==='1/8/none/none/true/true','움직임 줄이기에서 풍등 정지');
  await p.emulateMedia({reducedMotion:'no-preference'});
  await L.newGame(p,{cls:'inf',name:'김가람'}); await L.closeAll(p);
  await p.evaluate(function () { DS.enterZone('haemil'); });
  await p.waitForFunction(function () { return DS.G.view&&DS.G.view._homeLight; },null,{timeout:10000});
  await L.sleep(2900); await shot('home_town');
  var test=await p.evaluate(function () {
    var v=DS.G.view, before=v.map.season, time=v.time, calm=v.calmN, lite=v.lite, low=v.lowFx, art=DS.ART;
    var g=document.createElement('canvas').getContext('2d'), seen=[], bases=[], cached=true, i;
    var roads=JSON.stringify([v.map.rows,v.map.pois]);
    g.drawImage=function (src,x) { if(src===v._homeLight.sheet) seen.push(x); };
    function draw(t) { seen=[]; v.time=t; v.drawAmbient(g,0); return seen.join(','); }
    try {
      for(i=0;i<4;i++) {
        v.map.season=i; draw(0);
        var old=v._homeLight.sheet;
        bases.push(old.toDataURL()); draw(1); cached=cached&&v._homeLight.sheet===old;
      }
      v.calmN=false; v.lite=false; v.lowFx=false; var moved=draw(0)!==draw(.5);
      v.calmN=true; var still=draw(0)===draw(.5);
      v.calmN=false; v.lite=true; var small=draw(0)===draw(.5);
      v.lite=false; DS.ART='pixel'; var pixel=draw(0)===draw(.5);
      return [new Set(bases).size,cached,seen.length,moved,still,small,pixel,roads===JSON.stringify([v.map.rows,v.map.pois])];
    } finally { DS.ART=art; v.calmN=calm; v.lite=lite; v.lowFx=low; v.map.season=before; draw(time); }
  });
  A(test.join('/')==='4/true/5/true/true/true/true/true','사계절 그림 재사용, 감속과 가벼운 모드에서 정지, 길 보존 '+test);
};
