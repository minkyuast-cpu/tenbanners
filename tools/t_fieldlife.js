// 들판 열두 곳의 작은 동물은 걷기만 해도 반응하고, 전투와 이동 규칙에는 끼지 않는다.
'use strict';
module.exports=async function (p,shot,L) {
  await p.emulateMedia({reducedMotion:'no-preference'});
  await L.newGame(p,{cls:'inf',name:'김가람'}); await L.closeAll(p);
  await p.evaluate(function () { DS.enterZone('dawn'); });
  await L.sleep(450); await shot('dawn');
  var result=await p.evaluate(function () {
    var actual=DS.G.view, g=document.createElement('canvas').getContext('2d'), before=JSON.stringify(DS.G.save);
    var low=actual.lowFx, lite=actual.lite, art=DS.ART, freeze=DS.fxFreeze;
    var all=Object.keys(DS.ZONES).filter(function(id){return !DS.ZONES[id].town;});
    var errors=[];
    try {
      actual.lowFx=actual.lite=false;
      actual.drawAmbient(g,0);
      if (!actual._fieldLife || actual._fieldLife.map!==actual.map) errors.push('첫 들판');
      g.canvas.width=g.canvas.height=180;
      var blank=g.canvas.toDataURL();
      all.forEach(function (id) {
        var z=DS.buildZone(id), old=JSON.stringify([z.rows,z.pois,z.spawns]);
        var v=Object.create(actual), entry=DS.zoneEntry(z), u={x:entry.x,y:entry.y,dying:-1};
        v.sim={mode:'zone'}; v.vu={me:u}; v.sel='me'; v.map=z; v.theme=z.theme; v.time=1;
        v.k=1; v.W=v.H=180; v.cam={x:u.x*16-80,y:u.y*16-80};
        function draw() {
          g.clearRect(0,0,180,180); g.save(); g.translate(-v.cam.x,-v.cam.y);
          v.drawFieldLife(g); g.restore(); return g.canvas.toDataURL();
        }
        var first=draw(), home=v._fieldLife, a=home.sites[0];
        if (first===blank || a.start!==null) errors.push(id+' 들머리');
        if (home.sites.some(function(q) { return z.spawns.some(function(m) {
          return (q.x-m.x)*(q.x-m.x)+(q.y-m.y)*(q.y-m.y)<9;
        }); })) errors.push(id+' 몬스터와 겹침');
        u.x=a.x-1; u.y=a.y; draw(); v.time+=.29;
        var mid=draw();
        if (a.start!==1 || a.vx<0 || (!a.vx && !a.vy) || mid===first || mid===blank) errors.push(id+' 반응');
        v.time=15; draw();
        if (a.start===null || home!==v._fieldLife) errors.push(id+' 화면 안에서 다시 나타남');
        v.cam.x+=500; draw();
        if (a.start!==null) errors.push(id+' 돌아오기');
        if (old!==JSON.stringify([z.rows,z.pois,z.spawns])) errors.push(id+' 지도 변경');
        if (id==='dawn') {
          v.cam.x-=500;
          v.sim.combat=true; draw(); v.sim.combat=false;
          v.sim.mode='town'; draw(); v.sim.mode='zone';
          v.calmN=true; draw(); v.calmN=false;
          v.lite=true; draw(); v.lite=false;
          v.lowFx=true; draw(); v.lowFx=false;
          DS.fxFreeze=true; draw(); DS.fxFreeze=freeze;
          DS.ART='pixel'; draw(); DS.ART=art;
          if (a.start!==null) errors.push('전투와 가벼운 모드에서 멈춤');
        }
      });
      return [all.length,errors,JSON.stringify(DS.G.save)===before];
    } finally { actual.lowFx=low; actual.lite=lite; DS.ART=art; DS.fxFreeze=freeze; }
  });
  L.assert(result[0]===12 && !result[1].length && result[2],'들판 동물과 지도, 저장 유지 '+JSON.stringify(result));
};
