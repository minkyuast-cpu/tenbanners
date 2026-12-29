// 새해 첫 종 · 일반과 真 중 한 벌만. 강화 단계와 무관하게 획득 기록을 확인한다.
(function(D){
'use strict';
var P=D.bellNotice,keys=['pouch','truepouch'];
function id(rare){return 'heavy.'+keys[rare?1:0];}
function mark(rare){return 'raid:bell2027'+(rare?'true':'');}
keys.forEach(function(key,i){
  Object.defineProperty(D.UNIQ.heavy,key,{value:{
    n:P.name(i),def:.65,res:.65,hp:-2,bound:true,from:mark(i),x:{hpm:.1,pouch:P.gold(i,0)},
    lore:'첫 종이 울릴 때 매듭을 맸다. 품 안은 묵직해졌고, 그날부터 심장 뛰는 소리가 가늘어졌다.'
  },enumerable:false});
});
function has(s,rare){return !!(s&&s.chars&&D.legFound(s,id(rare)));}
function grant(s,rare){
  if(!s||!s.chars||!s.gear||has(s)||has(s,true))return false;
  var item=id(rare),drop=D.lootPut(s,item,{at:'새해 첫 종 토벌'});
  if(!drop||drop.sold)return false;
  s.lootGot[mark(rare)]=1;s.lock[item]=1;
  return true;
}
D.bellGift={id:id(false),trueId:id(true),has:has,grant:grant};
})(DS);
