// 400 × 440 필름 한 장씩 변환한다. 전체 화면 묶음이나 저장 원본을 파일로 옮기지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function key(p,i) { return (p[i]>>3)<<10 | (p[i+1]>>3)<<5 | p[i+2]>>3; }
// 앞·가운데·끝에서 공통 색을 골라 인물이 움직여도 배경색이 흔들리지 않게 한다.
function palette(draw) {
  var count=new Uint32Array(32768), i;
  [0,0.48,0.89,1].forEach(function(q){
    var p=draw(q);
    for(var j=0;j<p.length;j+=8) count[key(p,j)]++;
  });
  var bins=[], list=[];
  for(i=0;i<count.length;i++) if(count[i]) list.push([(i>>10)*8+4,((i>>5)&31)*8+4,(i&31)*8+4,count[i]]);
  function add(items) {
    var min=[256,256,256],max=[0,0,0],n=0,idx=0,d=-1;
    items.forEach(function(c){
      n+=c[3]; for(var j=0;j<3;j++) { min[j]=Math.min(min[j],c[j]); max[j]=Math.max(max[j],c[j]); }
    });
    for(var j=0;j<3;j++) if(max[j]-min[j]>d) { idx=j; d=max[j]-min[j]; }
    bins.push({items:items,idx:idx,n:n,score:d*Math.sqrt(n)});
  }
  add(list);
  while(bins.length<256) {
    var k=0;
    for(i=1;i<bins.length;i++) if(bins[i].score>bins[k].score) k=i;
    if(!bins[k].score) break;
    var b=bins.splice(k,1)[0], a=b.items, acc=0;
    a.sort(function(x,y){return x[b.idx]-y[b.idx];});
    for(i=0;i<a.length-1 && acc<b.n/2;i++) acc+=a[i][3];
    add(a.slice(0,i)); add(a.slice(i));
  }
  var colors=new Uint8Array(768);
  bins.forEach(function(b,i){
    for(var j=0;j<3;j++) {
      var sum=0;
      b.items.forEach(function(c){ sum+=c[j]*c[3]; });
      colors[3*i+j]=Math.round(sum/b.n);
    }
  });
  var cache=new Int16Array(32768); cache.fill(-1);
  function index(p,i) {
    var v=key(p,i);
    if(cache[v]>=0) return cache[v];
    var d=1e9,best=0;
    for(var j=0;j<bins.length;j++) {
      var r=p[i]-colors[j*3],g=p[i+1]-colors[j*3+1],b=p[i+2]-colors[j*3+2],z=r*r+g*g+b*b;
      if(z<d) {d=z;best=j;}
    }
    cache[v]=best; return best;
  }
  return { colors:colors, index:index };
}
// GIF의 LZW 코드. 사전이 가득 차면 지우고, 255바이트씩 끊어 적는다.
function image(p, index, delay) {
  var bytes=[33,249,4,4,delay,0,0,0,44,0,0,0,0,144,1,184,1,0,8,0], pos=bytes.length-1;
  var dict=new Map(), next=258, width=9, bits=0, n=0;
  function send(code) {
    bits|=code<<n; n+=width;
    while(n>=8) {
      if(bytes[pos]===255) {pos=bytes.length;bytes.push(0);}
      bytes[pos]++; bytes.push(bits&255); bits>>>=8; n-=8;
    }
  }
  send(256);
  var prefix=index(p,0);
  for(var i=4;i<p.length;i+=4) {
    var c=index(p,i), k=(prefix<<8)|c, joined=dict.get(k);
    if(joined!==undefined) { prefix=joined; continue; }
    send(prefix);
    if(next===(1<<width)&&width<12) width++;
    if(next<4096) dict.set(k,next++);
    else {send(256);dict.clear();width=9;next=258;}
    prefix=c;
  }
  send(prefix);
  if(next===(1<<width)&&width<12) width++;
  send(257);
  if(n) { if(bytes[pos]===255) bytes.push(1); else bytes[pos]++; bytes.push(bits&255); }
  bytes.push(0);
  return new Uint8Array(bytes);
}
DS.reelGif=function (draw, progress, done) {
  var pal, parts=[], i=0, n=44;
  function frame() {
    if(!progress(Math.round(i*100/n))) return;
    try {
      if(!pal) {
        pal=palette(draw);
        parts=['GIF89a',new Uint8Array([144,1,184,1,247,0,0]),pal.colors,new Uint8Array([33,255,11]),'NETSCAPE2.0',new Uint8Array([3,1,0,0,0])];
      }
      parts.push(image(draw(i/(n-1)),pal.index,i===n-1?72:9));
    } catch (x) { done(null); if(DS.DEBUG) throw x; return; }
    if(++i<n) setTimeout(frame,0);
    else { parts.push(new Uint8Array([59])); done(new Blob(parts,{type:'image/gif'})); }
  }
  setTimeout(frame,0);
};
})();
