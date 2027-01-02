// 부적 없이 성공률이 절반 이하인 강화. 저장된 판정을 마지막 망치질에서 드러낸다.
// 장비 그림은 가방의 것을 그대로 쓴다. 불티에도 게임 난수를 쓰지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var blows = [390, 1010, 2130], last = blows[2];
DS.forgeFire = function (box, res, reveal) {
  var anvil = box.querySelector('.anvil'), icon = DS.iconCanvas('gear', res.from.id);
  var cv = document.createElement('canvas'), c = cv.getContext('2d');
  var calm = DS.calmFx(), start = performance.now(), frame, count = 0;
  cv.width = 640; cv.height = 300; cv.setAttribute('aria-hidden','true');
  anvil.insertBefore(cv, anvil.firstChild);
  box.classList.add('hot');
  if (calm) box.classList.add('quiet');
  var line = box.querySelector('.fr');
  line.setAttribute('role','status');
  line.textContent = '+' + res.from.enh + ' → +' + (res.from.enh + 1);
  c.scale(2,2); c.imageSmoothingEnabled = false;
  function clamp(t) { return Math.max(0, Math.min(1, t)); }
  function fill(a, color) {
    c.fillStyle = color; c.beginPath();
    for (var i = 0; i < a.length; i += 2) c.lineTo(a[i],a[i+1]);
    c.closePath(); c.fill();
  }
  function light(x, y, w, h, col) {
    c.save(); c.translate(x,y); c.scale(w,h);
    var p = c.createRadialGradient(0,0,0,0,0,1); p.addColorStop(0,col); p.addColorStop(1,'transparent');
    c.fillStyle = p; c.fillRect(-1,-1,2,2); c.restore();
  }
  function strip(y,h,colors) {
    var p = c.createLinearGradient(0,y,0,y+h);
    colors.forEach(function (v,i) { p.addColorStop(i/(colors.length-1),v); }); return p;
  }
  var steel = strip(101,39,['#ffcd84','#9f6870','#464058','#211c31','#71617b']);
  var head = strip(-19,39,['#fff1bf','#af8e75','#59475b','#222039','#624334','#e79740']);
  function strike(d, power) {
    // 오른쪽에서 휘두르는 망치의 자루를 축으로 삼는다. 내려찍고 나면 튀어 올라 뒤로 빠진다.
    if (d < -490 || d > 260) return;
    var lift = d < 0 ? 1 - Math.pow(clamp(1+d/490),3) : Math.sin(clamp(d/260)*1.5);
    c.save(); c.globalAlpha = clamp((490+d)/135)*clamp((260-d)/140);
    c.translate(287,67); c.rotate(.135 + lift * .55); c.translate(-127,0);
    fill([0,-7,144,-6,144,6,0,7], '#492330');
    fill([0,-5,145,-5,145,-1,0,1], '#c26c39');
    for (var j=0;j<5;j++) fill([55+j*13,-6,59+j*13,-6,55+j*13,6,51+j*13,6], '#ffbb52');
    fill([-23,-19,19,-19,25,-13,25,13,19,20,-22,20,-26,14,-26,-14], head);
    fill([-16,-16,12,-16,18,-10,18,9,11,15,-16,15,-20,9,-20,-10], '#282234');
    fill([-13,0,-1,-12,11,0,-1,12], '#f8c875');
    fill([-8,0,-1,-8,6,0,-1,8], '#803d28');
    c.fillStyle = '#fff1bb'; c.fillRect(-21,17,40,2);
    light(0,19,41,12,'rgba(255,155,35,'+power+')'); c.restore();
  }
  function burst(dt, final, blue) {
    if (dt < 0 || dt > 720) return;
    var t = dt / 720, k = final ? 1.4 : .82;
    c.save(); c.globalAlpha = 1 - t;
    for (var i = 0; i < (final ? 52 : 26); i++) {
      var vx = ((i*73)%113 - 56) * 4.9 * k, vy = (42+(i*47)%175) * k;
      var x = 160 + t*vx, y = 70 - t*vy + 147*t*t;
      c.lineWidth = i%3 ? 1.3 : 2.1;
      c.strokeStyle = i%4 === 0 ? '#fffbd2' : blue ? '#68f9ff' : i%2 ? '#ff8844' : '#ffda79';
      c.beginPath(); c.moveTo(x,y); c.lineTo(x+vx*.041,y+(.041*(294*t-vy))); c.stroke();
    }
    c.restore();
  }
  function gear(y, size) {
    if (icon) c.drawImage(icon,-size/2,y-size/2,size,size);
    else fill([0,y-size/2,size*.4,y,0,y+size/2,-size*.4,y],'#ffcc78');
  }
  function draw(time) {
    var d = time-last, fin = d >= 0, win = fin && res.ok, snap = fin && !win && !res.kept;
    var t = clamp(d/620), wave = 1-Math.pow(1-t,3), impact = 0, i;
    for (i=0;i<blows.length;i++) if (time>=blows[i]) impact=clamp(1-(time-blows[i])/220);
    c.fillStyle='#0f101e'; c.fillRect(0,0,320,150);
    var heat = fin ? win ? '#23839d' : snap || res.big ? '#7c2230' : '#324466' : '#b34b26';
    light(160,95,220,121,heat);
    // 두 기둥과 화로, 아래로 길게 비친 모루
    for (var side=-1;side<=1;side+=2) {
      c.save(); c.translate(160,0); c.scale(side,1);
      fill([89,0,119,0,88,102,73,102],'#211829');
      fill([110,0,113,0,87,95,85,95],'#83503b');
      for(i=0;i<6;i++) {
        c.fillStyle=fin&&!win?'#352432':'#a94221'; c.fillRect(100+10*i,98-i*2,5,34);
        c.fillStyle=fin&&!win?'#68444c':'#ffbe54'; c.fillRect(100+10*i,102-i*2,5,3);
      }
      c.restore();
    }
    fill([0,118,320,118,320,150,0,150], '#191425');
    light(160,135,138,20,heat);
    fill([79,100,234,100,223,113,181,120,186,131,210,136,210,141,110,141,110,136,134,131,139,120,102,114],steel);
    c.fillStyle='#ffc88e'; c.fillRect(97,99,125,2);
    light(160,98,104,6,win?'#8effff':'#ffc44b');
    if (!fin) {
      for(i=0;i<22;i++) {
        var age=((time+i*151)%1150)/1150;
        c.fillStyle=i%3?'#fb913b':'#ffe2a5'; c.globalAlpha=1-age;
        c.fillRect(49+(i*53)%218+Math.sin(i+age*5)*8,98-age*95,1.7,3);
      }
      c.globalAlpha=1;
    }
    c.save(); c.translate(160,0);
    var y = 68 + impact*6 - wave*9;
    if (snap) {
      // 같은 그림을 실제로 갈라 왼쪽과 오른쪽 파편이 반대 방향으로 떨어지게 한다.
      for (side=-1;side<=1;side+=2) {
        c.save(); c.translate(side*26*wave,61-16*Math.sin(t*Math.PI)+t*36); c.rotate(side*.69*wave);
        c.beginPath(); c.moveTo(-4,-34);c.lineTo(6,-4);c.lineTo(-5,4);c.lineTo(5,36);
        c.lineTo(side*48,36); c.lineTo(side*48,-34); c.closePath(); c.clip();
        c.globalAlpha=1-.62*t; gear(0,65); c.restore();
      }
    } else {
      if (win) {
        c.save(); c.translate(0,y); c.rotate(t*.38);
        for(i=0;i<16;i++) {
          c.rotate(Math.PI/8);
          fill([0,0,-7,-67,0,-(i%2?99:76),7,-67],'rgba(142,255,250,.19)');
        }
        c.restore();
        light(0,y,90,84,'#6dfaff');
      } else if (!fin) light(0,y,76,57,'#ffb143');
      if (fin && res.big) { y += wave*9; c.translate(Math.sin(t*40)*5*(1-t),0); }      // 8.9.86 대실패: 떨며 한 단계 가라앉는다
      gear(y,win ? 65+wave*13 : fin && res.big ? 65-wave*9 : 65);
      if (fin && res.big) {
        for (i=0;i<3;i++) { c.globalAlpha=wave*(1-i*.28); fill([-54,y-26+i*17,-44,y-26+i*17,-49,y-15+i*17],'#ff8a78'); fill([44,y-26+i*17,54,y-26+i*17,49,y-15+i*17],'#ff8a78'); }
        c.globalAlpha=1;
      } else if (fin && res.kept) {
        c.strokeStyle='#abcfff'; c.lineWidth=2; c.beginPath(); c.arc(0,y,40,0,Math.PI*2); c.stroke();
      }
    }
    c.restore();
    for(i=0;i<blows.length;i++) {
      strike(time-blows[i],(i+1)/3);
      burst(time-blows[i],i===2,win);
    }
    c.globalAlpha=impact; light(160,71,134,36,'#ffefab'); light(160,68,63,60,'#fffde1'); c.globalAlpha=1;
    if (!fin) for (i=0;i<3;i++) {
      var a=128+32*i;
      fill([a,124,a+6,130,a,136,a-6,130],time>=blows[i]?'#ffdf91':'#100e18');
    }
  }
  function run() {
    if (!box.isConnected) return;
    var time = calm ? last+900 : performance.now()-start;
    if (!calm && count < blows.length && time >= blows[count]) {
      while (count < blows.length && time >= blows[count]) count++;
      DS.ui.A('punch');
    }
    draw(time);
    // 장착 추천이 열리며 모루가 작은 한 줄로 바뀌기 전에 마지막 불티까지 보여 준다.
    if (time < last+720) frame=requestAnimationFrame(run);
    else reveal();
  }
  run();
  return function () { cancelAnimationFrame(frame); };
};
})();
