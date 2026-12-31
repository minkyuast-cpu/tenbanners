// 위인의 실제 머리 좌표에서 눈동자와 안경의 중심을 잰다. 색점이 눈 밖에 남는 경우도 검사한다.
'use strict';
module.exports = async (page, shot, L) => {
  const r = await page.evaluate(() => {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 128;
    const g = cv.getContext('2d'), book = JSON.stringify(DS.WI);
    const fail = [], centers = [[32.8, 26.1], [40.2, 25.9]];
    function spec(id, wa) {
      const name = DS.wiDressAdd(DS.lookName(DS.WI[id].cls, 6), id, wa).split('#');
      return DS.artSpecOf(name[0], '', name[1]).S;
    }
    let n = 0;
    for (const w of DS.WI_LIST) for (const wa of [false, true]) {
      const s = spec(w.id, wa);
      for (const pose of ['', 'atk', 'cast', 'hit']) {
        g.clearRect(0, 0, 128, 128);
        DS.artHuman(g, Object.assign({}, s, {pose, step:0}));
        if (!g.getTransform().isIdentity) fail.push([w.id, wa, pose]);
        n++;
      }
    }
    // 최종 화면의 축소와 테두리 처리가 들어가기 전에 캔버스에 실제로 칠한 타원의 중심을 기록한다.
    const begin = g.beginPath, ellipse = g.ellipse, fill = g.fill;
    let dots, point;
    g.beginPath = function () { point = null; begin.call(this); };
    g.ellipse = function (x,y,rx,ry,...rest) {
      point = {x,y,rx,ry,m:this.getTransform()};
      ellipse.call(this,x,y,rx,ry,...rest);
    };
    g.fill = function (...args) {
      if (point) dots.push({...point, color:this.fillStyle});
      fill.apply(this,args);
    };
    function draw(id, wa, pose = '', act = '', age = '') {
      const s = Object.assign(spec(id,wa), {pose, age, step:0});
      if (act) s.act = DS.heroActSpec(s, act);
      dots = [];
      DS.artHuman(g, s);
      if (s.eyeStyle || s.eyeOrigins) fail.push([id,'state']);
      return dots;
    }
    function check(id, wa, col, expected, pose, act, age) {
      // 등 뒤 그림자의 눈도 같은 보라색이다. 화면 축이 아닌 고개 기준으로 얼굴 안쪽만 센다.
      const a = act ? DS.heroActSpec(spec(id,wa),act) : {lean:0,nod:0};
      const bend = age === 'elder' ? .15 : 0;
      const [dx, lean, turn] = pose === 'hit' ? [-1.6,-.17,-.12] : pose === 'atk' ? [1.2,.12,.06] : [0,pose === 'cast' ? -.05 : 0,bend*.4];
      const head = new DOMMatrix().translate(31+dx,51).rotate((lean+bend+a.lean)*180/Math.PI)
        .translate(0,-14).translate(bend ? 1.2 : 0,bend ? 1.4 : 0).rotate((turn+a.nod)*180/Math.PI).translate(-31,-37).inverse();
      const found = draw(id, wa, pose, act, age).filter(p => p.color === col)
        .map(p => head.multiply(p.m).transformPoint(p)).filter(q => q.x > 23 && q.x < 45 && q.y > 18 && q.y < 34);
      if (found.length !== expected) fail.push([id, wa, pose, act, age, col, found.length, expected]);
      return found;
    }
    for (const wa of [false,true]) {
      const col = wa ? '#b08aff' : '#6a9aff';
      for (const act of ['still','hold','draw']) {
        const a = DS.heroActSpec(spec('jinwoo',wa),act);
        check('jinwoo', wa, col, 2, '', act).forEach((q,i) => {
          if (i > 1) return;
          const [x,y] = centers[i];
          if (Math.abs(q.x - x - a.look) > .02 || Math.abs(q.y - y) > .6*a.eye)
            fail.push(['gaze', wa, act, q.x,q.y]);
        });
      }
      for (const mode of [['hit'], ['cast'], ['', 'blink'], ['', '', 'elder']]) check('jinwoo',wa,col,0,...mode);
      check('jinwoo', wa, col, 2, 'atk', '', 'elder');
      check('sasuke',wa,'#d02030',1);
      check('kakashi',wa,'#e04a4a',wa ? 1 : 0);
      for (const [id, count] of [['batman',0],['cyclops',0],['kakashi',wa ? 2 : 1],['unohana',wa ? 2 : 0],['zenitsu',wa ? 0 : 2]]) {
        const base = draw(id,wa).filter(p => p.color === '#2a2030' && (p.ry === 3 || p.ry === 3.3) && (p.rx === 2.05 || p.rx === 2.05*.8));
        if (base.length !== count) fail.push([id,wa,base.length,count]);
      }
      const lenses = draw('harry',wa).filter(p => p.ry === 3.65);
      if (lenses.length !== 2 || lenses.some((p,i) => p.x !== centers[i][0] || p.y !== centers[i][1])) fail.push(['frames',wa]);
    }
    return {n, fail, unchanged: book === JSON.stringify(DS.WI)};
  });
  L.assert(r.n === 390*2*4 && !r.fail.length && r.unchanged, '눈동자와 가면, 감은 눈, 안경 '+JSON.stringify(r));
};
