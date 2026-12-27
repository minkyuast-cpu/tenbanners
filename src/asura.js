// 고대신 김썬규 토벌. 추첨과 수령 자격은 레이드가 확인하고 여기는 해당 저장에 한 자루만 넣는다.
var DS = globalThis.DS = globalThis.DS || {};
(function (D) {
'use strict';
var id = 'sword.asura', sid = 'asura_dance', key = 'raid:sun1227';
var beats = [.25,.39,.51,.62,.72,1.08];
var skill = D.SKILLS[sid] = {
  name:'아수라파천무', mp:12, tick:55, cd:13, rng:[1,3], tg:'enemy', fx:'slash', ic:'asura',
  beats:beats, eff:beats.map(function (_,i) { return {t:'dmg',m:i===5?1.45:.38,b:i}; }).concat([{t:'gauge',v:-25,b:5}]),
  desc:'세 칸 안의 적 하나를 다섯 번 벤다(각 38%). 마지막 한 칼로 내려쳐 145% 피해를 주고 행동 게이지를 25 깎는다.'
};
var sword = {n:'아수라파천검',pow:1.4,crit:.12,spd:.08,bound:true,x:{nobrk:1,skill:sid},from:key,
  lore:'한빛탑 위로 검은 구름이 걷히자 칼 다섯 자루가 땅에 꽂혔다. 여섯 번째는 이미 내 손에 있었다.'};
// 식별자로 찾아 입고 강화할 수 있지만 전설 뽑기·상점·드롭 목록을 만드는 열거에는 들어가지 않는다.
Object.defineProperty(D.UNIQ.sword,'asura',{value:sword,enumerable:false});
function has(s) { return !!(s && s.chars && D.legFound(s,id)); }
function grant(s) {
  if (!s || !s.chars || !s.gear || has(s)) return false;
  var drop = D.lootPut(s,id,{at:'고대신 김썬규 토벌'});
  if (!drop || drop.sold) return false;
  s.lootGot[key] = 1;
  s.lock[id] = 1;
  return true;
}
function info(s) {
  var L = s && s.party && s.chars ? D.partyL(s) : 55, a = D.gearAt(D.gear(id),L);
  return {name:sword.n,skill:skill.name,
    stats:'공격력 +'+a.pow+' · 치명타 +'+Math.round(a.crit*100)+'% · 행동 회복 +'+Math.round(a.spd*100)+'% (Lv'+L+' 검 병과 기준)',
    level:L,pow:a.pow,crit:a.crit,spd:a.spd,
    extra:'강화 실패 시 파괴되지 않음 · 판매 및 제물 불가',
    cost:'마나 '+D.skMp(skill)+' · 기본 재사용 '+skill.cd+'초',
    desc:skill.desc};
}
D.asura = {id:id,sid:sid,grant:grant,has:has,info:info,preview:preview};

// 실전과 같은 기술 표·시계·연출. 공지에서도 열리므로 저장과 본편 시뮬레이션은 참조만 한다.
function preview() {
  var U = D.ui, a = info(D.G.save);
  var o = U.overlay('<div class="result asura-preview">'+U.navTitle('<h2>'+D.iconHtml('gear',id,{size:32})+' '+a.name+'</h2>')+
    '<div class="asura-stats"><span>공격력<b>+'+a.pow+'</b></span><span>치명타<b>+'+Math.round(a.crit*100)+'%</b></span><span>행동 회복<b>+'+Math.round(a.spd*100)+'%</b></span></div>'+
    '<p class="asura-note">Lv'+a.level+' 검 병과 기준 · 다른 병과는 수치 절반<br>'+a.extra+'</p>'+
    '<canvas class="px" aria-label="아수라파천무 여섯 연속 공격 시연"></canvas>'+
    '<p class="asura-name"><b>'+a.skill+'</b> · '+a.cost+'</p><p>'+a.desc+'</p>'+
    '<div class="bagtrade"><button class="btn gold" data-replay>다시 보기</button><button class="btn" data-close>닫기</button></div></div>','center');
  var cv = o.querySelector('canvas'), frame = 0;
  function replay() {
    cancelAnimationFrame(frame);
    var r = D.skillSample('inf',null,sid), v = new D.View(cv), last = performance.now(), fired = false;
    v.setScene(r.sim,{rows:r.rows,theme:'moon',seed:61,pois:[],decor:[]});
    v.focus = v.trans = null; v.skillPreview = true;
    var label = v.float;
    v.float = function (x,y,text,col,opt) {
      return opt && opt.num ? label.call(this,x,y,text,col,Object.assign({},opt,{s:1,pk:1.2,big:false})) : {};
    };
    function tick(now) {
      if (!o.isConnected) return;
      var dt = Math.max(0,Math.min(.05,(now-last)/1000)); last = now;
      if (v.W !== cv.clientWidth || v.H !== cv.clientHeight) v.resize();
      v.k0 = v.kb = v.k = v.W/176;
      v.cam.x = 0; v.cam.y = (144-v.H/v.k)/2;
      r.sim.update(dt);
      if (!fired && r.sim.t >= .4) { fired = true; r.cast(); }
      v.frame(dt,r.sim.drain());
      if (r.sim.t < 3.2) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  o.onclose = function () { cancelAnimationFrame(frame); };
  o.querySelector('[data-replay]').onclick = replay;
  replay();
  return o;
}

// 표적 둘레에 걸린 다섯 칼이 베는 박자마다 하나씩 사라지고 남은 자리에 한 자루가 떨어진다.
var X = D.skfx;
if (!X) return;
var gold = '#ffbc4c', red = '#ff4349', dark = '#381737', jade = '#63ffe3', white = '#fff9ce', pi = Math.PI;
function fill(g,color,pts) {
  g.fillStyle = color; g.beginPath(); g.moveTo(pts[0],pts[1]);
  for (var i=2;i<pts.length;i+=2) g.lineTo(pts[i],pts[i+1]);
  g.closePath(); g.fill();
}
function blade(g) {
  fill(g,dark,[0,0,-3,-10,-2,-20,-6,-23,-3,-23,-1,-22,-1,-28,1,-28,1,-22,3,-23,6,-23,2,-20,3,-10]);
  fill(g,red,[0,-1,-2,-10,-1.5,-20,1.5,-20,2,-10]);
  fill(g,white,[0,-1,-2,-10,-1.5,-20,-.5,-19]);
  fill(g,dark,[0,-6,-.5,-13,0,-19,1,-14]);
  fill(g,gold,[-5,-23,0,-21,5,-23,0,-18]);
  fill(g,jade,[0,-23,1.3,-21,0,-19,-1.3,-21]);
  g.fillStyle=gold; g.fillRect(-1,-28,2,2);
}
var ember='#ff641c',rim='#ffce51',coal='#11091e';
function cap(n){return Math.max(0,Math.min(1,n));}
function simple(v){return v.lite||v.lowFx||v.fxK<1||v.calmN;}
function glow(g,x,y,r,color){
  var grad=g.createRadialGradient(x,y,0,x,y,r);
  grad.addColorStop(0,color);grad.addColorStop(1,color.slice(0,7)+'00');
  g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2);
}
// 각 베기가 남긴 금을 따라 마지막 칼에만 지면이 들린다. 칸 판정은 계속 표적 하나다.
function fault(g,i,k,deep){
  var d=[.36,3.62,5.8,2.48,4.46,1.52,3.06,.01][i],s=1-(i%3)*.12;
  g.save();g.rotate(d);g.scale(s*k,1);
  fill(g,coal,[0,-4,16,-6,25,-3,29,-8,51,-4,32,-3,27,3,16,0,9,5,0,4]);
  fill(g,'#952532',[0,-3,15,-4,24,0,29,-6,46,-4,31,-4,26,2,14,-1,8,4,0,3]);
  fill(g,ember,[0,-2,15,-3,25,0,30,-5,44,-4,31,-4,25,1,14,-1,8,3,0,2]);
  fill(g,deep?white:rim,[0,0,14,-2.5,24,0,14,-1,9,1]);
  if(deep){
    fill(g,coal,[13,-3,18,-9,30,-14,20,-8,16,-2]);fill(g,rim,[14,-3,19,-9,25,-11,19,-8]);
    fill(g,coal,[22,0,36,6,45,5,33,8]);fill(g,ember,[24,0,35,6,32,6]);
  }
  g.restore();
}
function paint(key,layer,fn){
  X.kind(key,{L:layer,draw:function(g,p,f,time,V,x,y){
    g.save();
    try{fn(g,p,f,time,V,x,y);}finally{g.restore();}
  }});
}
paint('asuraRift',0,function(g,p,f,time,V,x,y){
  var a=p.track;if(a.cancel)return;
  var small=simple(V),t=a.end==null?0:cap((V.gclk-a.end)/.87);
  g.translate(a.x*16+8,a.y*16+13);
  g.globalAlpha*=cap(f*16)*cap((1-f)*8)*(1-t*t);
  if(!small)glow(g,0,0,118,'#060119f7');
  g.scale(1,.53);
  glow(g,0,0,small?37:67,small?'#1b0926ad':'#09031afb');
  if(!a.n)return;
  var finish=a.n===6;
  if(finish)glow(g,0,0,47,red);
  if(V.calmN)g.scale(.65,.65);
  for(var i=0;i<(finish?8:a.n);i++){
    var k=V.calmN?.86:finish?.7+.54*cap(t*6):.41+.28*cap((V.gclk-a.at[i])*5);
    fault(g,i,k,!small&&finish);
  }
});
function tongue(g,x,y,h,w,z){
  g.save();g.translate(x,y);g.scale(w,h);
  for(var j=0;j<3;j++){
    g.fillStyle=[red,ember,white][j];
    g.beginPath();g.moveTo(-1,0);
    g.bezierCurveTo(-1.9,-.42,.78+z,-.52,z,-1);
    g.bezierCurveTo(z+1.8,-.59,-.57,-.54,1,0);
    g.closePath();g.fill();g.scale(.64,.74);
  }
  g.restore();
}
paint('asuraHalo',1,function(g,p,f,time,V,x,y){
  var a=p.track;if(a.cancel||a.n===6)return;
  var small=simple(V),t=f*p.dur,u=cap(t*7),r=V.calmN?18:19+10*(1-u);
  g.translate(a.x*16+8,a.y*16+5);
  g.globalAlpha*=u;
  for(var i=a.n;i<5;i++){
    g.save();g.rotate(((i*2)%5)*pi*.4+pi*.2+(V.calmN?0:(1-u)*.52));
    g.translate(0,-r);g.scale(.64,.64);
    if(!small)glow(g,0,-9,20,'#ee203ed0');
    blade(g);g.restore();
  }
  if(a.n===5){
    var v=cap((t-beats[4])/(beats[5]-beats[4]));
    g.translate(0,V.calmN?-13:-18+24*Math.pow(v,5));g.scale(1.33,1.33);
    if(!small){glow(g,0,-12,30,'#f633149a');tongue(g,0,-15,21,6,Math.sin(t*12));}
    blade(g);
  }
});
// 칼날이 지나간 면은 안쪽부터 식는다. 잔상은 다음 베기까지 짧게만 유지한다.
function crescent(g,w,l,col){
  g.fillStyle=col;g.beginPath();g.moveTo(-l,-w*1.4);
  g.bezierCurveTo(-l*.43,w*1.22,l*.58,w*.83,l,-w*1.3);
  g.quadraticCurveTo(l*.19,-w*.12,-l,-w*1.4);g.fill();
}
paint('asuraEdge',1,function(g,p,f,time,V,x,y){
  var small=simple(V),calm=V.calmN,i=p.i;
  g.translate(x,y);
  if(!p.fin){
    g.globalAlpha*=1-f*f;
    g.rotate([.72,-.89,.29,-.46,.06][i]);
    if(i%2)g.scale(-1,1);
    var len=calm?16:20+12*(1-f)*(i===4?1.6:1);
    if(!calm)g.translate((f-.33)*11,-4*f);
    if(!small){
      glow(g,0,0,24,'#ff3616c9');
      crescent(g,10,len+6,coal);crescent(g,8,len+5,'#b81534');
      g.save();g.translate(0,5);crescent(g,3,len,rim);g.restore();
    }
    crescent(g,6,len+1,ember);crescent(g,3.5,len,white);
    if(!small){
      g.translate(len*(2*cap(f*3)-1),-4);g.rotate(-.81);
      fill(g,white,[-2,0,0,-11,1,-1,9,0,0,1,0,10,-1,1,-7,0]);
    }
    return;
  }
  var wave=calm?.6:cap(f*4),fade=cap((1-f)*1.65);
  g.globalAlpha*=fade;
  g.translate(0,7);
  if(!small)glow(g,0,-10,54,'#ff4500c7');
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    if(!small){
      fill(g,'#78143a',[0,0,6,-46,3,-38,1,-79,-1,-63,-2,-4]);
      fill(g,white,[0,0,1,-66,2,-24,4,-42,2,-6]);
    }
    for(var j=0;j<(small?2:5);j++){
      var u=calm?.33:cap((f-j*.028)*1.26);if(u<=0||u>=1)continue;
      var h=(small?14:[28,48,23,39,14][j]+s*(j%3-1)*8)*Math.sin(pi*Math.sqrt(u));
      var d=7+wave*(4+j*(small?8:7));
      g.save();g.globalAlpha*=small?.8:.82-.09*j;
      g.translate(d,(j%2?1:-1)*4);
      g.rotate(calm?0:.16+.1*j-.42*u);
      tongue(g,0,0,h,small?3:4.5,calm?0:1.75*Math.sin(u*9+3*j+s));
      if(!small)tongue(g,3,-h*.16,h*.34,1.7,1+Math.sin(8*u+s));
      g.restore();
      if(!small){
        g.save();g.translate(d*1.22,-2-(15+4*j)*Math.sin(pi*u));g.rotate(s*(u*5+j));
        fill(g,coal,[-3,0,0,-3,4,-1,1,4]);fill(g,rim,[-3,0,0,-3,4,-1,0,-1]);g.restore();
      }
    }
    g.restore();
  }
  if(!small){
    for(var k=0;k<23;k++){
      var q=(f+k*.317)%1,z=Math.sin(5*k),d0=15+22*Math.cos(k*11);
      g.save();g.translate(z*(13+34*q),-q*(42+d0));
      g.globalAlpha*=1-q*q;g.rotate(z*.7);
      fill(g,k%3?rim:white,[-.8,0,0,-2-k%6,.7,0,0,1]);g.restore();
    }
  }
  g.scale(calm?.84:1.2,calm?.95:1.46+.24*(1-wave));blade(g);
});
X.reg(sid,{tier:3,cast:function(c){
  c.pose('back',.25,3);
  var a=c.asura={x:c.cx,y:c.cy,n:0,at:[]};
  c.fx('asuraRift',{x:a.x,y:a.y,track:a,dur:beats[5]+.94});
  c.fx('asuraHalo',{x:a.x,y:a.y,track:a,dur:beats[5]+.09});
},cancel:function(c){
  if(c.asura)c.asura.cancel=true;
},beat:function(c,i,last){
  var x=c.cx,y=c.cy,a=c.asura;
  if(a){a.x=x;a.y=y;a.n=i+1;a.at[i]=c.V.gclk;if(last)a.end=c.V.gclk;}
  c.fx('asuraEdge',{x:x,y:y,i:i,fin:last,dur:last ? .84 : .21});
  if(!last){
    if(i===0||i===3)c.lunge().sfx('slash');
    if(i===4)c.pose('hop',.36,6);
    return;
  }
  if(!simple(c.V))c.spray(x,y,[gold,red,white],20,-pi/2,1.35,{spd:64,grav:140,life:.6,size:1.5});
  c.shake(.18).stop(.06).boom('quakeHit');
}});
})(DS);
