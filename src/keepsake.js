// 셋째 자리. 초월의 짝과 가계도에 이미 남겨 둔 두 사람을 그대로 쓴다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.thirdPath = function (pair, cls) {
  var a = DS.ASC[DS.ascKey(pair.slice(0,2).concat([cls]))];
  return a && pair.length >= 2 ? a : null;
};
DS.thirdShape = function (s) {
  if (s.tg === 'dir') return (s.fan ? '부채꼴 ' : s.dash ? '돌파 ' : '직선 ') + s.len + '칸';
  if (s.area === 'all') return '적 전체';
  if (s.area === 'ring') return '고리 2~3칸';
  if (s.area === 'cross') return '십자 3칸';
  if (s.area === 'disc5') return '내 둘레 원 11칸';
  if (s.fist) return '접근 연타';
  if (s.leap) return '도약 ' + s.rng[1] + '칸';
  return (s.tg === 'self' ? '내 둘레 ' : '반경 ') + s.area.slice(1) + '칸';
};
// 방향을 정하는 기술은 한 칸을 찍으면 즉시 나간다. 손을 놓기 전에도 실제 부채꼴과 적 수를 보여 준다.
DS.thirdDir = function (u,S) {
  return !!(u && u.tk && u.side==='ally' && u.role==='cmd' && !u.arena && !u.dead &&
    S && (S.asc || S.asx) && S.tg==='dir' && !S.ride && !S.ult && !S.item && S.side!=='ally');
};
DS.thirdAim = function (s,u,S,p) {
  if (!DS.thirdDir(u,S) || !p || !s.inb(p.x,p.y) || p.x===u.x && p.y===u.y) return null;
  var tiles=s.areaTiles(u,S,p.x,p.y);
  if (!tiles || !tiles.length) return null;
  var ids=s.victims(u,S,tiles).filter(function(v){return !v.gone;}).map(function(v){return v.id;});
  return {x:p.x,y:p.y,tiles:tiles,ids:ids};
};
// 이름이 같아도 명부의 흡수 기록과 필살기의 차례가 모두 맞을 때만 등장한다.
DS.thirdFriend = function (s,u,id) {
  if (!s || !u || !u.tk || !/^c[0-9]+$/.test(u.id) || !DS.ASC[u.tk] || !s.lin || !s.lin.P) return null;
  var h=s.chars[+u.id.slice(1)], sk=DS.SKILLS[id];
  if (!h || h.tk!==u.tk || !sk || !sk.asx || !Array.isArray(h.asU) || h.asU.length!==3) return null;
  var i=h.asU.indexOf(sk.asx);
  if (i<1 || h.asU.lastIndexOf(sk.asx)!==i) return null;
  var who=h.id===s.hero ? h : DS.bearer(s,h), p=who && s.lin.P[who.pid];
  if (!p || !Array.isArray(p.asIn) || p.asIn.length!==2 || !Array.isArray(p.as3)) return null;
  var old=s.lin.P[p.asIn[i-1]], name=p.as3[i];
  if (!old || old.st!=='fused' || old.into!==p.id || !old.fuAt || old.fuAt.asc!==h.tk ||
      DS.ASC[h.tk].cs.indexOf(old.fuAt.cls)<0 || typeof name!=='string' || !name) return null;
  return {slot:i,cls:old.fuAt.cls,name:name.slice(0,16),skill:sk.name,id:u.id};
};
var lines={
  inf:'방패에 손잡이를 하나 더 달았어. 그쪽 잡아.',
  cav:'말이 자꾸 옆으로 붙지? 내 안장 찾는 거야.',
  fly:'내려다보니까 정수리가 훤해. 투구 좀 써.',
  mar:'악! 물 튀긴 건 접니다! 실례했습니다!',
  pike:'네가 창끝을 봐. 난 뒤에서 자루를 잡을게.',
  arc:'한 발 남겨 뒀어. 너 활시위 놓는 소리 듣게.',
  cle:'발 좀 벌려. 그래야 내가 기대지.',
  mon:'기도가 자꾸 길어져요. 이제 세 사람 몫이라.',
  mag:'내가 주문을 잊다니. 네가 뒷줄 좀 읽어 봐.',
  sha:'겁먹지 마. 네 그림자가 셋인 건 원래 그래.'
};
if (typeof document==='undefined') return;
DS.thirdResult = function (f) {
  if (!f || !lines[f.cls]) return '';
  var esc=DS.ui.esc;
  return '<div class="third-line">'+DS.ui.sprTag(DS.lookName(f.cls,10),'',2)+'<div><b>'+esc(f.name)+' · '+esc(f.skill)+'</b><q>'+esc(lines[f.cls])+'</q></div></div>';
};
DS.thirdEcho = function (v,u,e) {
  var s=v.sim;
  if (!u || !u.tk || u.side!=='ally' || s!==DS.G.sim || s.mode!=='scn' || v!==DS.G.view || !DS.SKILLS[e.sk] || !DS.SKILLS[e.sk].asx) return;
  var f=DS.thirdFriend(DS.G.save,u,e.sk);
  if (!f) return;
  // 한 사람마다 첫 시전 한 번. 같은 기술이 여러 번 터져도 연출과 말이 겹치지 않는다.
  var key=u.id+'/'+f.slot, seen=s.thirdSeen || (s.thirdSeen={});
  if (seen[key]) return;
  seen[key]=true; s.thirdLast=f;
  if (!v.calmN) v.thirdLight={sim:s,f:f,start:v.time};
  return f.name;
};
DS.thirdDraw = function (v,g) {
  var a=v.thirdLight;
  if (!a) return;
  var f=a.f,t=(v.time-a.start)/1.65, b=v.vu[f.id];
  if (v.sim!==a.sim || !b || b.u.dead || t>=1 || t<0 || v.calmN) { v.thirdLight=null; return; }
  var sign=f.slot===1?-1:1, bloom=Math.min(1,t*5,(1-t)*3), col=sign<0?'#a7f9ea':'#ffdd98';
  var x=b.x*16+8,y=b.y*16+5, dx=sign*(6+10*bloom), dy=-9-Math.sin(t*Math.PI)*5;
  var spr=DS.spriteCanvas(DS.lookName(f.cls,10),null,{hd:1,flip:sign<0});
  if (!spr) return;
  g.save();g.translate(x,y);g.globalAlpha*=bloom*.9;g.strokeStyle=col;g.lineWidth=.8;
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(dx,6,dx,dy);g.stroke();
  g.translate(dx,dy);g.fillStyle='#142235';g.beginPath();g.arc(0,0,10,0,Math.PI*2);g.fill();g.stroke();
  var scale=18/Math.max(spr.width,spr.height);
  g.drawImage(spr,-spr.width*scale/2,-spr.height*scale/2,spr.width*scale,spr.height*scale);
  g.fillStyle=col;
  for(var j=0;j<3;j++){var ang=j*2.094+sign*t*2;g.fillRect(Math.cos(ang)*11-1,Math.sin(ang)*11-1,2,2);}
  g.restore();
};
})();
