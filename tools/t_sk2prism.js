// 시연의 타격 기록과 화면에 실제로 생긴 조각을 나란히 비교한다.
'use strict';
module.exports = async function (page, shot, L) {
  const out = await page.evaluate(() => {
    const D=DS, X=D.skfx, K=D.sk2, fail=[], rows=[];
    function ok(x, name) { if(!x) fail.push(name); }
    const cv=document.createElement('canvas'), g=cv.getContext('2d'), w={time:1}, pen=K.paint(g,w);
    ok(pen!==g,'기본 명암');
    for(const mode of [{lite:true},{lowFx:true},{calmN:true},{fxK:.55}])
      ok(K.paint(g,mode)===g,'절약 '+JSON.stringify(mode));
    g.fillStyle='#cd5247';g.strokeStyle='#ceb560';g.lineWidth=3;
    for(let i=0;i<25;i++){
      pen.beginPath();pen.rect(0,0,30,30);pen.fill();pen.stroke();
    }
    ok(pen.left===0 && g.fillStyle==='#cd5247' && g.strokeStyle==='#ceb560' && g.lineWidth===3,'제한과 색 복원');
    ok(K.paint(g,w).left===0 && K.paint(g,{time:2}).left===40,'다음 프레임');
    const save=JSON.stringify(D.G.save), err=X.stat.err;
    for(const id of ['nupi','kizaru']) for(const big of [false,true]) {
      const sid=D.wiUlt(id,big), S=D.SKILLS[sid], hero=D.WI[id];
      const s=D.skillSample(hero.cls,hero,sid,true), m=s.sim, u=m.byId[m.heroId], v=new D.View(cv);
      v.setScene(m,{rows:s.rows,theme:'grass',seed:61,season:1,pois:[],decor:[]});
      v.onScreen=()=>true;v.trans=v.focus=null;v.sfx=()=>{};
      v.W=cv.width=320;v.H=cv.height=242;
      const seen=new Set(), hits=[], beats=[];
      for(let i=-10;i<61;i++){
        m.update(.04);
        if(i===0)ok(s.cast(),sid+' 시전');
        const ev=m.drain();
        for(const e of ev){
          if(e.t==='beat' && e.id===u.id){beats.push(i);hits.push([]);}
          if(e.t==='hit' && e.by===u.id && hits.length)hits.at(-1).push(e.id);
        }
        v.frame(.04,ev);
        for(const p of v.skfx)if(/^(kz_|np_)/.test(p.k))seen.add(p);
      }
      const all=k=>[...seen].filter(p=>p.k===k), count=k=>all(k).length;
      ok(beats.length===S.beats.length && hits.every(a=>a.length),sid+' 박자와 적중');
      if(id==='kizaru'){
        const rays=all('kz_beam');
        ok(rays.length===2 && rays.every((r,i)=>r.pts.length===hits[i].length+1 && r.pts.length>=5),sid+' 빠진 적');
        if(rays.length===2){
          const [a,b]=rays;
          ok(!a.back && b.back && JSON.stringify(b.pts.slice(1).reverse())===JSON.stringify(a.pts.slice(1)),sid+' 반대 순서');
          ok(a.pts.at(-1)===b.pts[0] && b.land[0]===u.x && b.land[1]===u.y,sid+' 연결과 착지');
        }
        ok(count('kz_sword')===+big && count('kz_heel')===+big,sid+' 각성 동작');
        ok(v.vu[u.id].skp?.k!=='light' && v.vu[u.id].alpha===1,sid+' 잔상 해제');
      } else {
        ok(S.name===(big?'갤럭시 임팩트':'사랑의 주먹'),sid+' 기술 이름');
        ok(count('np_ball')===(big?8:5),sid+' 포탄');
        ok(count('np_fist')===(big?2:1) && count('np_front')===(big?2:1),sid+' 두 주먹');
        ok(all('np_fist').every((p,i)=>p.wind>0 && p.big===(big && i===1)),sid+' 준비와 결정타');
        ok(count('np_surge')===+big && all('np_front').filter(p=>p.pull).length===+big,sid+' 응축과 충격파');
      }
      ok(!v.skfx.some(p=>seen.has(p)),sid+' 회수');
      rows.push([sid,beats,hits.map(a=>a.length)]);
    }
    ok(JSON.stringify(D.G.save)===save && X.stat.err===err,'저장 불변과 그리기 오류');
    return {rows,fail};
  });
  console.log(JSON.stringify(out.rows));
  L.assert(!out.fail.length,'같은 적중 수와 왕복, 착지, 포탄과 충격파, 명암 한도 '+out.fail.join(' / '));
};
