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
  // 같은 칸에서 함께 뜬 피해와 회복을 첫 장과 튀어 오른 뒤에 다시 잰다.
  var hits=await page.evaluate(function () {
    var v=new DS.View(document.createElement('canvas')), log=[];
    v.W=320; v.H=568; v.k=2;
    v.float(5,5,'+87','#afa',{num:true,s:1.5,slow:true});
    v.float(5,5,'295','#fff',{num:true,s:1.5,pk:2.1});
    v.float(5,5,'91','#ffa',{num:true});
    [.02,.12,.16].forEach(function (dt) {
      v.drawFx(v.g,dt);
      var a=v.floats;
      log.push({labels:a.map(function (p) { return p.text; }).join('/'),
        y:a.map(function (p) { return Math.round(p.numY); }),
        free:a.every(function (p,i) {
          return a.slice(i+1).every(function (q) { return Math.abs(p.numY-q.numY)>=7; });
        })});
    });
    v.inset.top=130; v.floats=[];
    [98,63,37].forEach(function (n) { v.float(5,5,n,'#fff',{num:true,s:1.5}); });
    v.drawFx(v.g,.02);
    log.push({labels:v.floats.map(function (p) { return p.text; }).join('/'),
      edge:true, x:v.floats.map(function (p) { return p.numX; }),
      free:v.floats.every(function (p,i) {
        return (p.numY-p.numH/2)*v.k>=v.inset.top && v.floats.slice(i+1).every(function (q) {
          return Math.abs(p.numX-q.numX)>=(p.numW+q.numW)/2 || Math.abs(p.numY-q.numY)>=(p.numH+q.numH)/2;
        });
      })});
    return log;
  });
  hits.forEach(function (h) { L.assert(h.free&&h.labels===(h.edge?'98/63/37':'+87/295/91'),JSON.stringify(h)); });
  // 짧은 도감의 맨 윗줄에서 하니의 마지막 타격이 커진 뒤 밀려 올라가는 상황.
  const edge=await page.evaluate(()=>{
    const v=new DS.View(document.createElement('canvas'));
    v.cv.width=v.W=302;v.cv.height=v.H=145;v.k=1.39;v.cam={x:-20,y:9.8};
    function top(preview){
      v.skillPreview=preview;v.floats=[];
      const p=v.float(5,1,313,'#fff',{num:true,s:2,pk:2.5});
      p.ult=true;p.strikes=8;p.t=.28;
      v.drawFx(v.g,.04);
      return p.numY-v.cam.y-p.numH/2;
    }
    return [top(false),top(true)];
  });
  L.assert(edge[0]<0&&edge[1]>=1.99,'전장 밖 숫자는 그대로, 도감은 윗줄의 타수까지 보존');
};
