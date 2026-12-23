// 돌아온 등불. 본편에서 직접 쓰는 세 기술만. 누구를 돕는지는 전투의 원래 판정 그대로 둔다.
(function () {
'use strict';
var DS=globalThis.DS;
var paths={
  mon_smite:['lamp','보호막','#ffda81'],
  cle_combo:['pulse','기 전하기','#83f2ca'],
  sha_drain:['thread','생기 나눔','#e5baff']
};
function on(s,u,id) {
  return !!(s && s.duet && s.mode==='scn' && u && !u.dead && u.role==='cmd' && u.side==='ally' &&
    !u.arena && u.skills && Object.prototype.hasOwnProperty.call(paths,id) && u.skills.indexOf(id)>=0);
}
DS.triageSkill=on;
function reach(s,u,id,v) {
  if (!v || v.dead || v.gone || v.veil || v.side!=='enemy' || !v.aggro || v._invT>s.t) return false;
  var r=DS.SKILLS[id].rng, d=DS.fpDist(u,v);
  return d>=r[0] && d<=r[1];
}
// 조준이 전투의 캐시를 바꾸지 않도록 읽기만 한다. 세 기술은 모두 네 칸 안 한 명에게 전한다.
function patient(s,u) {
  var v=s._mendScan(u,4);
  return v && v.role!=='shade' && !v.gone ? v : null;
}
function motive(s,id,p,v) {
  var hit=p && s.duet.hurt && s.duet.hurt[p.id];
  if (hit && hit.id===v.id && hit.until>=s.t) return '되갚기';
  if (id==='mon_smite' && (v.tags.indexOf('undead')>=0 || v.tags.indexOf('demon')>=0)) return '신성 ×1.5';
  if (id==='sha_drain' && v.st.poison) return '중독 ×1.25';
  return '';
}
// 동료를 방금 때린 적, 병과가 강한 적, 동료 바로 곁의 적 순서. 싸우던 적만 보며 추격하지 않는다.
DS.triagePlan=function (s,u,id,lock) {
  if (!on(s,u,id) || s.result || s.leader!==u.id) return null;
  var p=patient(s,u), best=null, low=Infinity, why='', i,v;
  if (!p && !lock) return null;
  var us=lock ? [s.byId[lock]] : s.units;
  for (i=0;i<us.length;i++) {
    v=us[i];
    if (!reach(s,u,id,v)) continue;
    var r=motive(s,id,p,v), score=DS.fpDist(p || u,v)-(r==='되갚기'?100:r?50:0);
    if (score<low) { low=score; best=v; why=r; }
  }
  if (!best) return null;
  return {id:id, who:u.id, tid:best.id, aid:p && p.id, why:why || (id==='cle_combo'?'세 번':'공격')};
};
DS.triageValid=function (s,u,o) {
  if (!on(s,u,o.id) || s.result || s.leader!==u.id || !reach(s,u,o.id,s.byId[o.tid])) return false;
  return !o.aid || patient(s,u)===s.byId[o.aid];
};
// 등불의 보호막은 이미 더 두꺼운 막이 있으면 늘지 않는다. 빗나간 손길이나 예상 수치만으로는 대사를 만들지 않는다.
function shield(v) { return v.buffs.shd ? v.buffs.shd.p : 0; }
DS.triageBeat=function (s,Q) {
  var u=Q.u, p=patient(s,u);
  if (!p || p===u || p.role!=='cmd') return null;
  return {p:p, hp:p.hp, sh:shield(p), start:s.ev.length, back:motive(s,Q.sk,p,Q.tgt)==='되갚기'};
};
DS.triageStory=function (s,Q,b) {
  var p=b.p, u=Q.u, hit, gave=false, lamp=Q.sk==='mon_smite';
  if (p.dead || u.dead || (lamp ? shield(p)<=b.sh : p.hp<=b.hp)) return;
  for (var i=b.start;i<s.ev.length;i++) {
    var e=s.ev[i];
    if (e.t==='hit' && e.by===u.id && e.id===Q.tgt.id && e.v>0) hit=e;
    if (e.t==='mend' && e.id===u.id && e.tid===p.id) gave=true;
  }
  if (gave && hit) DS.duetCover(s,u,p,Q.tgt,hit,b.back?'answer':paths[Q.sk][0]);
};

if (typeof document==='undefined') return;
var lit, bar;
DS.triageClear=function () {
  if (lit) { lit.classList.remove('giving'); lit.removeAttribute('data-give'); lit.removeAttribute('aria-description'); lit=null; }
  if (bar) { bar.remove(); bar=null; }
};
DS.triageShow=function (g,a,q) {
  var s=g.sim, f=q && s.byId[q.tid], p=q && s.byId[q.aid], path=paths[a.id];
  var chip=p && g.chipEls[p.id], key=q && [q.who,q.tid,q.aid,q.why,!!a.drag].join('/');
  a.help=q;
  if (g.view.aim) g.view.aim.help=q;
  if (a.hint===key && (!bar || bar.isConnected && (!lit || lit.isConnected))) return;
  DS.triageClear(); a.hint=key;
  if (!q) return;
  var esc=DS.ui.esc;
  if (chip) {
    lit=chip.el; lit.classList.add('giving'); lit.setAttribute('data-give',path[1]);
    lit.setAttribute('aria-description',f.name+' 공격, '+p.name+' '+path[1]);
  }
  bar=document.createElement('div'); bar.className='triage'; bar.setAttribute('role','status');
  bar.style.setProperty('--gift',path[2]);
  function face(v) {
    if (!v) return '';
    var spr=DS.unitSprite(v);
    return DS.ui.sprTag(esc(spr[0]),esc(spr[1] || ''),1.6,true);
  }
  bar.innerHTML=face(f)+'<div><small>'+q.why+'</small><b>'+esc(f.name)+'</b></div><i aria-hidden="true"></i>'+
    '<div><small>'+(p ? path[1]+' 예상' : '지원 없음')+'</small><b>'+esc(p ? p.name : '공격만')+'</b></div>';
  document.getElementById('bot').appendChild(bar); DS.ui.hydrate(bar);
  if (p) {
    var icon=DS.duetPortrait(bar,p,'right');
    if (icon) icon.className='px';
  }
};
// 칸 대신 사람을 따라간다. 붉은 조준쇠와 빛을 받는 쪽의 십자가는 색 없이도 구별된다.
DS.triageDraw=function (view,g,q) {
  var a=view.vu[q.who], b=view.vu[q.tid], c=view.vu[q.aid], col=paths[q.id][2];
  if (!a || !b) return;
  var near=DS.fpNear(b.u,a.u.x,a.u.y);
  function mark(v,color,help) {
    var x=(v.x+(help?0:near.x-v.u.x))*16+8,y=(v.y+(help?0:near.y-v.u.y))*16+7;
    var ax=a.x*16+8,ay=a.y*16+8;
    g.save();g.lineCap='round';
    for (var i=0;i<2;i++) {
      g.strokeStyle=i?color:'#101624'; g.lineWidth=i?1.1:2.6;
      if (a!==v) {
        g.beginPath();g.moveTo(ax,ay+4);
        g.quadraticCurveTo((x+ax)/2,(y+ay)/2+13,x,y+8);g.stroke();
      }
      g.beginPath();
      for (var j=0;j<4;j++) {
        var dx=j%2?-1:1,dy=j<2?-1:1;
        g.moveTo(x+dx*5,y+dy*9);g.lineTo(x+dx*9,y+dy*9);g.lineTo(x+dx*9,y+dy*5);
      }
      if (help) { g.moveTo(x-3,y+9);g.lineTo(x+3,y+9);g.moveTo(x,y+6);g.lineTo(x,y+12); }
      g.stroke();
    }
    g.restore();
  }
  mark(b,'#ff967d',false);if(c)mark(c,col,true);
};
})();
