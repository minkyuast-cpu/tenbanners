// node check.js NN [show]   화 하나를 검사한다 · node check.js all  모두
const fs=require('fs'),path=require('path'),D=path.join(__dirname,'ep')+'/';
const NAME={inf:'킹기태',cav:'썽기원',fly:'김썬규',mar:'쥬신형',pike:'앗민',arc:'이앙기',cle:'황대웅',mon:'짱규창',mag:'이밍규',sha:'킹태곤'};
const TEN=Object.keys(NAME), FOUND={cle:2,arc:3,cav:4,mag:5,mon:6,pike:7,mar:9,fly:11,sha:13};
const mk=(k,o,x)=>Object.assign({k},o,x||{});
const V=(l,x)=>Object.assign(l,x||{});
const env={V, H:(t,x)=>mk('H',{w:'{hero}',t},x), C:(c,t,a,x)=>mk('C',a==null?{w:'가주/'+NAME[c],c,t}:{w:'가주/'+NAME[c],c,t,a},x), G:(t,x)=>mk('G',{w:'선대 단톡방',t},x), P:t=>mk('P',{w:'선대 {prev}',t}),
 B:(c,t,x)=>mk('B',{w:'['+c+']',c,t},x), W:(w,t,c)=>mk('W',{w,t,c}), M:t=>mk('M',{w:'전장 메모',t}), X:(ch,l,x)=>Object.assign(typeof l==='string'?{k:'n',t:l}:l,{ch},x||{}),
 pic:(p,l,x)=>Object.assign(typeof l==='string'?{k:'n',t:l}:l,{pic:p,layer:x||{}}), fx:(f,l)=>Object.assign(typeof l==='string'?{k:'n',t:l}:l,{fx:f}), card:(n,r,l)=>Object.assign(typeof l==='string'?{k:'n',t:l}:l,{card:[n,r]}),
 parcel:(p,l)=>Object.assign(typeof l==='string'?{k:'n',t:l}:l,{parcel:p}), A:(c,t,x)=>mk('A',{w:'선대 '+NAME[c],c,t},x), Own:(o,x)=>mk('Own',{w:'선대 (맹주 집)',t:o.inf,own:o},x), S:(s,t,x)=>mk('S',{t,souls:s==='all'?TEN:s==='own'?['own']:s},x), TEN};
function load(f){const names=Object.keys(env);return new Function(...names,'return '+fs.readFileSync(f,'utf8').replace(/^\s*(\/\/[^\n]*\n\s*)*/,''))(...names.map(n=>env[n]));}
const BAD=[[/[—–]/,'줄표'],[/위력/,'위력'],[/대장(?!간|장)/,'대장'],[/교회/,'교회'],[/만두/,'만두'],[/장부|빚을|빚이|밑동/,'곁가지 설정'],[/첫 맹주/,'첫 맹주'],[/해준|나루(?!터)|두레|배표|스물여덟|물에 비친|물속 전민|거울길|줄기/,'버린 이야기'],[/바르간|그록|헤론|토르막|피핀|볼코|샤라|오르벨|하겐|바실|벨마르|일바|카르단|로엔|모르가|글라시아|이그나르/,'옛 이름']];
let bad=0;
function texts(l){if(typeof l==='string')return [l];const o=[];['t','a','heir','gone'].forEach(k=>typeof l[k]==='string'&&o.push(l[k]));if(l.own)TEN.forEach(k=>o.push(l.own[k]===undefined?'(없음:'+k+')':l.own[k]));return o;}
function one(n,show){const f=D+n+'.js';if(!fs.existsSync(f)){console.log(n,'없음');return;}let o;try{o=load(f);}catch(e){console.log(n,'문법 오류',e.message);bad++;return;}
 const id=+n, say=(m)=>{console.log(' !',n,m);bad++;};
 const parts=Array.isArray(o)?{lines:o}:o;
 for(const k in parts){const L=parts[k];if(!Array.isArray(L))continue;
  L.forEach((l,i)=>{ if(!l)return say(k+' '+i+' 빈 줄 값'); texts(l).forEach(t=>{const s=t.replace(/\{hero\}/g,'김유신').replace(/김철수/g,'[김철수]');if([...s].length>60)say(k+' '+i+' '+[...s].length+'자: '+t);BAD.forEach(([r,m])=>{if(r.test(t))say(k+' '+i+' '+m+': '+t);});if(/없음:/.test(t))say(k+' '+i+' Own 에 '+t);});
   if(id>=1&&id<=32&&l.k==='A'&&FOUND[l.c]&&id<FOUND[l.c])say(k+' '+i+' 아직 못 찾은 시조 '+NAME[l.c]);
   if(id>=1&&id<13&&l.k==='A'&&l.c==='inf'&&!l.house)say(k+' '+i+' 킹기태는 13화까지 빈자리 줄(house)에만');
   if(id>=1&&id<32&&(l.k==='A'||l.k==='S')&&/앉(?!으|지|아 있지)/.test(l.t))say(k+' '+i+' 시조가 앉는다? '+l.t);
   if(id>=1&&id<=31&&![17,20,28,30,31].includes(id)&&texts(l).some(t=>/교대/.test(t)))say(k+' '+i+' 「교대」는 정한 화에만: '+l.t);
   if(l.whole&&id!==32&&id!==33)say(k+' '+i+' whole 은 32화부터');});
  const PIC=['starsTwenty','tenSun','redEyes','riverUp','skyWorlds','giantWalk','doorHill','manStanding','lakeSky','stillBlast','sandTower','twoTowers','twoSeats','helmetOpen','pushingHand','oneLine','stairTwelve','runningHills'];L.forEach((l,i)=>{if(l&&l.pic&&!PIC.includes(l.pic))say(k+' '+i+' 없는 그림 '+l.pic);if(l&&l.fx&&!['shake','flash','dark','hush'].includes(l.fx))say(k+' '+i+' 없는 효과 '+l.fx);if(l&&l.k==='G'&&id>20&&id<32)say(k+' '+i+' 21~31화 단톡방 금지');if(l&&l.parcel)say(k+' '+i+' 옛 그림(parcel) 금지');});
  const cnt=L.filter(l=>!(l&&(l.ch&&/b|-$/.test(l.ch)||l.house||l.ferry&&!/l/.test(l.ferry)))).length;console.log(n,k,'한 판에 보이는 줄 '+cnt,'(모두 '+L.length+')');
  if(show){console.log('['+k+']');L.forEach(l=>console.log(typeof l==='string'?'   '+l:(l.w?l.w+': ':'   ')+l.t+(l.own?' 〔열 벌〕':'')+(l.ch?' 〔'+l.ch+'〕':'')+(l.house?' 〔'+l.house+' 맹주〕':'')+(l.other?' 〔다른 맹주〕':'')+(l.ferry?' 〔ferry '+l.ferry+'〕':'')+(l.pic?' 〈'+l.pic+' '+JSON.stringify(l.layer)+'〉':'')+(l.fx?' ['+l.fx+']':'')+(l.card?' 【'+l.card.join(' · ')+'】':'')+(l.souls?' 《'+l.souls.join()+(l.whole?' 성한':'')+'》':'')));}
 }}
const a=process.argv[2],show=process.argv[3]==='show';(a==='all'?fs.readdirSync(D).filter(f=>/\.js$/.test(f)).map(f=>f.slice(0,-3)):[a]).forEach(n=>one(n,show));console.log(bad?bad+'곳을 고쳐야 한다':'OK');
