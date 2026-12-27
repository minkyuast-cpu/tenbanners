// 필살기 한 쌍 = 이름표 기본 각성. 끝 숫자는 본타 횟수, 한 방(g/q)과 두 단계 강화(x/y)는 1/100초.
// 대조(승려 3번 부대, 레벨 -4/0/+4 각 8판) 16·28·32화 승리 17·24·24 → 15·24·23.
// 느린 광역 집중을 처음부터 오래 유지하면 16화에서 표적이 빠진다. 파이널 플래시는 예고 직후 한 번에 꽂는다.
// k는 이미 고유한 판정(분신·도약·시간 정지 등)과 박자를 그대로 쓴다.
(function (D) {
'use strict';
var book = [
// 보병
'kimyusin a3 b7 jeanne x22 y32 musashi k f2 gyebaek q9 g62 liubei i2 h3 caesar q6 g35 tanjiro r6 f12 jonsnow p2 s6',
'arthur s4 b12 cheokjungyeong q8 g46 seongdol p2 b6 soro a9 r27 stibu s6 a10 gandal p4 u8 bucky q18 f3 redg s3 b5',
'wolvie a8 r35 mihawk k f9 trunks r8 b13 himmel a6 b9 ichigo s4 p7 giyu q15 a10 rengoku a6 b12 junghyuk k b13',
'igris s4 b7 hooni r6 s12 batman a8 r15 wonder p3 s8 gimli s4 b10 shanks a3 b9 sasuke p2 u6 yoriichi a6 b12',
'yuta c6 u12 chahaein a8 b16 luke p2 r6 boromir y24 x42 brienne q4 g36 gamora q7 a7 puss q5 r9',
// 창병
'guanyu a3 b5 zhaoyun r6 a12 leonidas x17 y28 zhangfei q5 p2 xiangyu g36 g91 achilles k j64 gwonyul s6 p12 hector g35 g65',
'lancelot q8 r8 spartacus a6 s12 baram s6 a9 tanjiru a4 r10 rokki q15 p3 akua p3 s9 mbaku p2 b5 shuri c4 c9',
'gambit s5 d11 kaido c4 b7 sabo a8 b13 stark p2 b4 byakuya c12 a48 edward s6 b10 erwin a6 s8 jinwoo p4 d9',
'bam q7 a5 hyunsu a6 b8 robin r4 a16 mando s3 p5 frodo q3 g52 okoye q6 b4 oberyn a4 r12 katakuri s6 p9',
'maul r4 a10 renji a4 b7 orm p2 c5 endorsi q5 p2 saturn g55 g114 polnareff k j32 nightking p2 u6',
// 기병
'gwanggaeto s6 a15 napoleon g12 p3 alexander a4 b9 gwakjaeu q5 s3 lubu g32 g68 hannibal q4 q7 gangkamchan p2 c6 ondal q8 g41',
'donquixote q11 g48 mulan a2 s4 dalma a2 b5 taku q6 r4 skat g26 g63 jjangi r3 u7 cassie q15 p2 dpool r4 s12',
'walker q24 b4 minato r8 a16 maitogai q6 g58 buggy p2 d4 zenitsu q4 r6 yoruichi a8 r32 denji r10 a30 hani a3 b8',
'rak g28 g78 kiyoung q12 s4 flash a16 r80 woody q10 p3 donkey s3 a9 eomer s6 b10 drogo q5 b6 valkyrie k a8',
'mumen p2 b3 iida a6 r18 quicksilver r12 a36 dash a4 r14 jessie p2 s6 grievous r4 a16 kakashi q6 g25',
// 궁병
'genghis s3 d8 robinhood q18 f2 jangyeongsil s8 p20 jumong q8 g37 williamtell q12 g68 choemuseon p3 s9 link q6 g42 yangmanchun g41 g98',
'legolas r6 s12 odysseus p2 s6 nol k p3 youngi s6 b9 klintu p2 d6 gonan g34 g72 kate a4 s9 cyclops c6 u12',
'yelena q7 f2 usopp q12 p3 krillin s4 a12 fern r9 a24 nobara k b7 aki g43 b8 inumaki p3 u6 khun p2 s5',
'huidong q5 c5 goni s6 b10 judy q12 g38 catwoman r3 a9 nick q17 p2 riza q9 g55 hansolo q4 f5 sasha a4 p4',
'quill s4 c8 rocket s8 p16 greenarrow a5 f20 akai g62 g116 kamo q16 g44 haewonmaek a4 f12 tenten r12 d24',
// 비병
'davinci s8 p15 icarus g22 b5 honggildong r4 s8 daenerys c4 u6 peterpan x18 y35 thor q12 g64 jeongpyeonggu s6 a15 seonnyeo q8 s4',
'aladdin q12 s3 earhart a6 r12 narae p2 s5 ribawi r8 a25 toni c4 c10 sera s8 p10 sam q5 p3 joaquin a4 b7',
'johnny c8 b13 vegeta c5 g6 frieza r12 a30 ochako p2 g21 mikasa a8 r20 hitsugaya s4 p8 mustang s6 b11 pororo s3 p6',
'douner q9 s4 beru r4 a12 superman q5 g38 buzz r4 c8 tinker p3 s9 carol c4 u9 storm p3 c8 kara q9 b5',
'marco q11 p3 boba s6 b9 tatsumaki a8 c15 hange s8 d12 kaitokid r8 d10 gohan c6 u10 ulquiorra q14 g66',
// 수병
'yisunsin p2 s12 nelson c3 u6 jangbogo y25 x38 wanggeon q14 g42 blackbeard g33 p3 zhenghe q10 b4 hook a4 c6 sindbad q5 p4',
'popeye g22 g55 anyongbok s6 p8 haesol c4 a12 nupi g45 p2 hunk p2 b8 ppopa r8 a15 namor p2 c6 namora c3 u6',
'thing p2 b4 jinbe a6 b7 akainu s6 p16 koby a4 b6 alphonse p2 u6 todo s4 b5 panda r8 s15 gildong a6 r16',
'crong a4 s8 dooly q8 p3 shrek s3 c8 incredible q16 g57 chewie q19 b3 kizaru r9 a18 sengoku g33 g89 kisame c4 u8',
'attuma p2 s6 blackmanta c4 c10 captainhook p2 b4 tsuyu s6 p9 reiner a6 b9 colossus q11 g49 hagrid q9 s3',
// 법사
'sejong s4 u8 zhugeliang s8 c15 merlin q12 g24 euljimundeok k w jeongyakyong q5 p2 newton k d2 yoda q8 p3 jeonwoochi p2 s6',
'curie c4 d9 gandalf q16 g54 byeol p2 b7 youngu q8 g29 toru c5 p7 elssa p3 u6 reed q6 b4 magneto c6 u12',
'sentry g45 b6 frieren r10 f21 law q4 q9 shoto p2 s4 megumi q7 p3 jogo s8 b12 rukia q14 g41 jongin a4 b8',
'rai q9 g63 gangrim q9 p2 harry c8 f13 hermione q4 g16 dumbledore p2 c5 wanda s6 u12 jeangrey c3 b7 endeavor c8 u15',
'zatanna p2 b3 saruman s3 p6 mcgonagall q5 s4 denken a4 b7 mera p3 s7 yamamoto c8 g112 jiraiya a4 b6',
// 사교
'dracula c6 u9 faust p2 d6 nostradamus q8 p2 darthvader c6 u9 frankenstein q15 p3 wednesday p2 c4 gumiho d6 a9 medusa q12 r7',
'jekyll a10 r50 phantom p2 s6 muyeong a8 b13 narutto g32 c5 tanosu g44 p2 beida s3 a7 doom q9 u6 mystique p2 s4',
'ghost a4 r9 light g71 g119 dio r15 b31 madara g14 p2 makima q16 g54 mahito q12 c6 hisoka d2 d4 sooyoung s8 b10',
'frank q5 g25 agwi s3 b7 joker q19 b3 snape c6 b8 sauron q14 u5 orochimaru r4 a8 doflamingo r5 s10 chrollo q8 p4',
'douma d2 c6 palpatine c9 u18 bellatrix r6 c12 raven g42 s4 aura q12 p3 hela r4 s9 ryuk q8 g31',
// 승려
'sunwukong a8 r72 seosan x23 y44 wusong k b5 samyeong s3 b6 luffy r20 r100 naruto s4 a16 brucelee a10 b21 choibaedal k g76',
'ali k a100 kenshiro r12 b16 bitna p3 s8 sanji a6 b11 pito r4 c8 saita g95 g115 shangchi r5 a10 beast s4 b7',
'kurt r4 s6 allmight g54 p2 jotaro r12 b40 rocklee a8 b18 akaza r12 a32 nezuko p2 s6 yor a8 r25 mori g34 b5',
'hyungseok r4 a12 ttochi s6 p8 po q13 g92 tailung a8 b13 elasti p2 s5 sakura q11 g59 neji k r128 tigress s6 b10',
'shifu a10 r20 tien c4 c8 widow q14 s4 ran a3 b7 garou s8 a16 daewi p3 b9 gyomei f10 b15',
// 치유와 지원
'heojun m2 h5 nightingale h3 c6 huatuo i3 t4 janggeum i2 m5 hippocrates i2 m4 seondeok h2 t5 leejema h2 h4 simcheong t2 c4',
'schweitzer i2 m3 chopper i2 i4 onyu h3 h6 dokkaebi t2 t3 grut h2 c5 doraeng i2 i3 sue i2 h4 profx h3 c5',
'peggy x25 i2 tsunade h4 c8 brook y26 h4 king t2 t4 unohana i3 c6 anya i2 h3 leorio i2 m2 dukchun t2 h4',
'sinbi x35 i3 dokja i2 t5 genie h2 h3 olaf h3 h5 grogu i2 c4 heiter i2 t3 recoverygirl m3 m5 shoko t2 m6',
'mantis h2 c4 tamayo t3 t4 seolhwa i3 h4 byunggu m2 c5 galadriel t2 i4 dende m2 c3 josuke i3 h8'
];
var names = { j:'추격 찌르기', w:'물길 열기', f:'추격 연사', d:'시한 폭발', m:'위급 우선', r:'초고속', a:'가속 연타', b:'연타 후 일격', s:'점사', p:'여진', c:'채널링', u:'집중 폭발',
  g:'모아 치기', q:'속공', h:'지속 회복', t:'점점 큰 회복', i:'응급처치', x:'보호 먼저', y:'강화 먼저' };
function ms(n) { return Math.round(n*1000)/1000; }
function opening(e) {
  return e.t === 'cleanse' || e.t === 'wAloft' || e.t === 'taunt' || e.s === 'def' || e.s === 'shd';
}
function compose(s,code) {
  var kind=code[0], n=+code.slice(1), B=s.beats || [0], last=B.length-1;
  if (kind==='k') { s.tempo={kind:kind, name:'고유 동작'}; return; }
  if (kind==='w') {
    s.tempo={kind:kind,name:names.w,pieces:[1,1],count:1};
    s.desc='끌어당긴 뒤 자리를 떠나도 물길이 터진다. '+s.desc;
    return;
  }
  if(kind==='j') {
    var stab=s.eff.find(function(e){return e.t==='wFlurry';});
    s.beats=[n/100];
    s.tempo={kind:kind,name:names.j,pieces:[1+stab.n],count:1+stab.n,reach:stab.r};
    s.desc=names.j+' · '+s.beats[0]+'초. '+s.desc;
    return;
  }
  var buff=kind==='x'||kind==='y', single=kind==='g'||kind==='q', channel=kind==='c'||kind==='u';
  var type=s.eff.some(function(e){return e.t==='dmg';})?'dmg':'heal', heal=!buff && type==='heal';
  var groups=B.map(function(_,i){return s.eff.some(function(e){return e.t===type && (e.b||0)===i;});});
  var total=groups.filter(Boolean).length, finish=kind==='b' && total>1, j=0;
  // 같은 박자 안에서만 쪼갠다. 마지막에 몰아치는 기술은 끝 박자의 배율 전체를 한 방에 남긴다.
  var count=buff?2:single?1:n, pieces=groups.map(function(has){
    if(buff) return 2;
    if(!has) return 1;
    if(finish && j===total-1) return 1;
    var size=(count-(finish?1:0))/(total-(finish?1:0));
    return Math.round((++j)*size)-Math.round((j-1)*size);
  });
  var duration=single||buff?n/100:
    channel?Math.min(2.45,1.12+.087*n):
    kind==='r'?Math.min(1.14,.22+.018*n):
    kind==='a'?Math.min(1.38,.36+.038*n):
    kind==='d'?Math.min(2.28,.88+.098*n):
    kind==='f'?Math.min(1.75,.24+.073*n):
    kind==='s'?Math.min(1.75,.34+.086*n):
    kind==='p'?Math.min(1.97,.73+.14*n):
    heal?(kind==='i'?.26+.12*n:Math.min(2.3,.42+.29*n)):
    Math.max(B[last],Math.min(1.6,.59+.05*n));
  var start=groups.indexOf(true), wind=start>0?B[start-1]:0;
  if(wind) duration=Math.max(duration,wind+.15*(last-start+1));
  var done=0;
  s.beats=B.map(function(t,i){
    if(i<start || s.wi==='musashi' || s.wi==='mihawk' || s.wi==='newton') return t;
    if(finish && B[last]>0) return ms(t/B[last]*duration);
    if(!groups[i] || single || buff) return ms(duration*(i+1)/B.length);
    done+=pieces[i];
    var f=done/count;
    return ms(wind+(duration-wind)*(kind==='a'?f*(1.7-.7*f):f));
  });
  var label=names[kind], hint=label+' '+count+(heal?'회':'타');
  if(buff) hint=label+' · '+duration+'초 뒤 나머지 강화';
  else if(single) hint=kind==='q'?'속공 한 방':ms(duration+(s.fall?s.fall.delay:0))+'초 모아 한 방';
  else if(channel) hint=label+' '+duration.toFixed(1)+'초 · '+count+(heal?'회 회복':'타')+' (이동 시 중단)';
  else if(kind==='f') hint+=' · 쓰러지면 다음 적';
  else if(kind==='d') hint+=' · 처음 맞은 적을 따라감';
  else if(kind==='m') hint+=' · 체력 35% 이하면 먼저 크게';
  else if(kind==='p') hint+=' · 이동 가능';
  else if(kind==='i') hint+=' · 처음에 절반 이상';
  var t=s.tempo={kind:kind,fireOnLanding:s.wi==='nol',name:label,count:count,pieces:pieces,channel:channel,heal:heal,buff:buff};
  if(buff) {
    t.early=s.eff.map(function(e){return opening(e)===(kind==='x');});
    if(!t.early.some(Boolean)||t.early.every(Boolean)) throw Error(s.name+' 강화 순서');
  }
  // 본문 속 칼질·발사 횟수는 동작 수다. 동작당 여러 번 맞는 기술은 합계와 구별한다.
  var desc=s.desc.split(' 약점:');
  if(!heal && count>total && total>1) {
    desc[0]=desc[0].replace(/(두|세|네|다섯|여섯) 번(?!째)/g,'$1 차례');
    if(s.wi==='luffy') desc[0]=desc[0].replace('다섯 차례 모두','다섯 묶음으로 총');
  }
  if(!heal && s.eff.some(function(e){return e.t==='wDmgN'||e.t==='wTop'||e.t==='wMore';})) {
    hint=hint.replace('모아 한 방','후 첫 타').replace('속공 한 방','속공').replace(/(\d+)타/,'본타 $1회');
  }
  if(s.wi==='junghyuk' && s.wa) desc[0]=desc[0].replace('세 차례 내리긋고','세 차례에 걸쳐 열두 번 긋고');
  if(s.wi==='wusong' && s.wa) desc[0]=desc[0].replace('세 차례 때려','네 번 몰아치고 마지막 주먹까지');
  if(s.wi==='ali' && s.wa) desc[0]=desc[0].replace('손바닥 둘과 큰 주먹','백 번의 손바닥과 주먹');
  if(s.wi==='lubu') hint='모아 치기';
  s.desc=hint+'. '+desc.join(' 약점:');
}
book.forEach(function(row){
  var r=row.split(' ');
  for(var i=0;i<r.length;i+=3) {
    compose(D.SKILLS[D.wiUlt(r[i],false)],r[i+1]);
    compose(D.SKILLS[D.wiUlt(r[i],true)],r[i+2]);
  }
});

// 타격 수만큼 별도 기술을 예약하지 않는다. 다음 한 타의 시각과 누적 비중만 계산한다.
D.ultPart=function(Q) {
  var t=Q.tempo,i=Q.bi,n=t.pieces[i],j=Q.sub||0,k=t.kind;
  if(n<2) return null;
  var begin=i?Q.at[i-1]:0,end=Q.at[i],f=(j+1)/n,lo=j/n,hi=f;
  if(t.buff || t.heal) f=j/(n-1);
  if(k==='p' && !i) f=t.fireOnLanding?j/(n-1):.04+.96*j/(n-1);
  if(k==='j') {lo=0;hi=1;}
  if(k==='d' && n>1) f=j===0?.1:.75+.25*j/(n-1);
  if(k==='a') f=f*(1.65-.65*f);
  if(k==='s' && n>2) f=(j+1+3*Math.floor(j/3))/(n+3*Math.floor((n-1)/3));
  if(k==='b' && t.pieces.length===1 && j<n-1) f*=.62;
  if(k==='t'||k==='u'||(k==='b' && t.pieces.length===1)) { lo*=lo; hi*=hi; }
  if(k==='d') { lo=j?.16+.84*(j-1)/(n-1):0; hi=.16+.84*j/(n-1); }
  if(k==='p'||k==='i') { lo=j?.5+lo*.5:0; hi=.5+hi*.5; }
  return {at:begin+(end-begin)*f,lo:lo,hi:hi,first:j===0,more:j+1<n};
};
D.ultEffects=function(s,t,part) {
  if(t.kind==='j') {
    if(part.first) return s.eff.filter(function(e){return e.t==='dmg';});
    return [Object.assign({},s.eff.find(function(e){return e.t==='wFlurry';}),{n:1})];
  }
  return s.eff.filter(function(e,idx){
    if(t.buff) return t.early[idx]===part.first;
    if(t.heal) return e.t==='heal' || part.first;
    return e.t==='dmg' || !part.more;
  });
};
// 첫 회복 직전의 부상 정도를 기억해야 중간에 35%를 넘어도 총량이 바뀌지 않는다.
D.tempoHeal=function(o,v,amt) {
  var part=o.part, lo=part.lo, hi=part.hi;
  if(o.triage) {
    if(o.pools[v.id]==null) o.pools[v.id]=v.hp<=v.mhp*.35;
    if(o.pools[v.id]) { lo=part.first?0:.7+lo*.3; hi=.7+hi*.3; }
  }
  return Math.round(amt*hi)-Math.round(amt*lo);
};
// 추격은 사거리 안의 교전 상대만. 처치한 적과 가장 가까운 이에게 남은 몫만 보낸다.
D.tempoNext=function(sim,q,s) {
  var best=null,near=Infinity;
  sim.foes(q.u).forEach(function(v){
    var r=D.fpDist(q.u,v), d=D.fpDist(q.tgt,v);
    if(v.side==='neutral'||r<s.rng[0]||r>(q.tempo.reach||s.rng[1])||d>=near) return;
    best=v; near=d;
  });
  return best;
};
// 합동기 배율, 반사, 흡혈도 매 타마다 반올림하면 100타에서 오차가 커진다.
// 원래 박자와 대상별로 소수 잔량만 넘긴다. 하나의 계수가 바뀌어도 다른 값은 섞이지 않는다.
D.tempoRound=function(pool,key,x) {
  if(!pool) return x;
  x+=(pool[key]||0);
  var value=Math.round(x); pool[key]=x-value; return value;
};
})(DS);
