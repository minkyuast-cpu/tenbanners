// 멀리 볼 때, 화면 끝에 설 때, 먼저 뜬 외침이 사라질 때에도 그려진 글자를 직접 잰다.
module.exports = async function (page,shot,L) {
  await page.evaluate(function () { return document.fonts.ready.then(function () {}); });
  var r=await page.evaluate(function () {
    var v=new DS.View(document.createElement('canvas')), out=[], old=DS.txLog;
    v.cv.width=v.W=320; v.cv.height=v.H=568; v.inset={top:110,bottom:160};
    v.sel='a'; v.vu.a={x:5,y:5,dying:-1,u:{id:'a',name:'가람',side:'ally',role:'cmd'}};
    v.sim={combat:true};
    function run(k,x,y) {
      v.k=k; v.cam.x=88-x/k; v.cam.y=88-y/k;
      v.floats=[];
      v.float(5,5,'방패 치기','#fff',{call:true}).t=.21;
      v.float(5,5,'보호막 깨짐','#ffa').t=.08;
      v.float(5,5,'되치기','#ffa').t=.03;
      var rows=[];
      DS.txLog=function (text,cx,cy,w) { rows.push({text:text,x:cx,y:cy,w:w}); };
      v.drawText(v.g,0);
      var separate=rows.every(function (a,i) {
        return rows.slice(i+1).every(function (b) {
          return Math.abs(a.x-b.x)>(a.w+b.w)/2+5 || Math.abs(a.y-b.y)>=16;
        });
      });
      var inside=rows.every(function (a) {
        return a.x-a.w/2>=0 && a.x+a.w/2<=320 && a.y>=120 && a.y<=398;
      });
      var before=rows.map(function (a) { return [a.text,Math.round(a.x),Math.round(a.y)]; });
      v.floats.shift(); rows=[];
      v.drawText(v.g,0);
      var stable=rows.slice(0,2).every(function (a,i) { return Math.abs(a.y-before[i+1][2])<1; });
      out.push({k:k,rows:before,ok:separate&&inside&&stable&&rows.length===3&&before.length===4});
    }
    try { run(1.1,150,270); run(2.4,160,285); run(1.2,13,188); run(1.3,300,160); }
    finally { DS.txLog=old; }
    return out;
  });
  r.forEach(function (s) { L.assert(s.ok,JSON.stringify(s)); });
};
