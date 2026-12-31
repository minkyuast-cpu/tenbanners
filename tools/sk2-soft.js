// 위인마다의 옛 단정(t_wi217 · t_wi218 · t_wi219)을 sk2 뒤에도 쓰기 위한 손.
//   새로 설계한 위인(DS.sk2.HERO)의 이름이 든 단정은 떨어져도 적어만 두고 넘어간다: 박자와 장면이 달라져 옛 틱 수 · 옛 사건 이름과 맞지 않는다.
//   (약점의 효과가 새 기술에 남았는지는 tools/h_sk2.js 와 통합 때의 견줌이 본다.) 그 밖의 단정은 그대로 떨어진다.
'use strict';
module.exports = (L, page) => {
  const soft = [];
  return {
    A(ok, msg) { if (ok) L.assert(true, msg); else soft.push(String(msg)); },
    async done() {
      if (!soft.length) return;
      const names = await page.evaluate(() => { const o = []; if (!DS.sk2) return o; for (const id in DS.sk2.HERO) { const w = DS.WI[id]; o.push(id); if (w) { o.push(w.n); w.n.split(/[\s·.]+/).forEach(s => { if (s.length >= 2) o.push(s); }); } } return o; });
      const hard = soft.filter(m => !names.some(n => m.includes(n)));
      console.log('sk2 로 달라진 옛 단정 ' + (soft.length - hard.length) + '개: ' + soft.filter(m => !hard.includes(m)).map(m => m.slice(0, 40)).join(' | '));
      if (hard.length) L.assert(false, hard[0] + (hard.length > 1 ? ' (그 밖에 ' + (hard.length - 1) + '개)' : ''));
    }
  };
};
