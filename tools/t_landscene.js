// 8.5.0 멈춘 별들의 땅 (scene6b.js): 21~26화의 이야기가 저마다 제 바탕 앞에서 흐르고, 별이 켜지는 줄에서 바뀐다
'use strict';
module.exports = async (page, shot, L) => {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a);
  await L.newGame(page, { cls: 'inf', name: '시험' }); await L.closeAll(page);
  const W = { 21: ['icewood', 'rain'], 22: ['hatrail', 'gone'], 23: ['bigmarket', 'lit'], 24: ['skyroad', 'lit'], 25: ['doorwood', 'lit'], 26: ['ribtown', 'bloom'] };
  const c = await ev(W => { const out = {}; for (const id in W) { const s = DS.scn(+id), ls = s.outro, a = DS.landPic(+id, false, s.intro), b0 = DS.landPic(+id, true, ls.slice(0, 1)), b1 = DS.landPic(+id, true, ls); out[id] = [a.indexOf('land_' + W[id][0]) >= 0, b0.indexOf('land_' + W[id][0]) >= 0 && b0.indexOf(W[id][1]) < 0, b1.indexOf('land_' + W[id][0]) >= 0 && b1.indexOf(W[id][1]) >= 0]; } return out; }, W);
  A(Object.values(c).every(x => x.every(Boolean)), '여섯 화의 바탕과 바뀌는 줄 ' + JSON.stringify(c));
  // 느린 기기에서도 한 장이 오래 걸리지 않는다 · 좁은 화면과 넓은 화면
  for (const [w, h] of [[390, 844], [320, 568], [1024, 640]]) { const m = await ev(([W, w, h]) => { const r = []; for (const id in W) for (const l of [{}, { [W[id][1]]: 1 }]) { const e = DS.scenePic('land_' + W[id][0], l, { w, h }); r.push(e && e.querySelector('canvas') ? Math.round(e._ms) : -1); } return r; }, [W, w, h]); A(m.every(x => x >= 0 && x < 1500), w + 'x' + h + ' 열두 장 그리는 시간(ms) ' + m.join()); }
  // 실제 이야기 창
  for (const id of [22, 26]) { await ev(id => { DS.G.quiet = false; DS.G.save.opt.cine = 'full'; const s = DS.scn(id); DS.ui.story(s.intro, function () {}, s.name); }, id); await L.sleep(2600); await shot('story_' + id);
    A(await ev(k => [...document.querySelectorAll('.ov.story s6-pic')].some(e => e.getAttribute('k') === 'land_' + k && e.querySelector('canvas')), W[id][0]), id + '화 이야기 뒤에 제 바탕이 걸린다'); await L.skipStory(page, 60); await L.closeAll(page); await L.sleep(300); }
};
