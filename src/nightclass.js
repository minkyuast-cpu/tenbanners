// 지난 대의 답과 이번 답이 만난 자리 (다음 세대의 갈림길). 읽기와 그림은 저장을 바꾸지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function B(k, t) { return DS.say(k, t); }
function H(t) { return DS.say('hero', t); }
function W(w, t) { return { w: w, t: t }; }
// <ep NIGHT> 원고에서 온다 (tools/ep2src.js). 손으로 고치지 않는다
var NIGHT = {
    titles: { 3: '억쇠와 억쇠', 13: '하룻밤 더', 24: '빵 반쪽', 29: '지난 대의 발자국' },
    questions: {
      3: {
        a: '지난 대의 억쇠는 어귀에서 등을 켰다. 저쪽 억쇠에게는 뭐라고 할까?',
        b: '지난 대의 억쇠는 우리와 걸었다. 저쪽 억쇠에게는 뭐라고 할까?'
      },
      13: {
        a: '지난 대에는 요리사가 첫 밤을 섰다. 저쪽 마루의 밤은 누가 설까?',
        b: '지난 대에는 우리가 하룻밤씩 들렀다. 저쪽 마루의 밤은 누가 설까?'
      },
      24: {
        a: '지난 대에는 다 괜찮다고 했다. 이번 보리에게는 뭐라고 할까?',
        b: '지난 대에는 화났다고 말했다. 이번 보리에게는 뭐라고 할까?'
      }
    },
    scripts: {
      3: {
        aa: ['어귀에 큰 등이 둘이 되었다. 억쇠와 억쇠가 마주 앉았다.', B('bargan', '형씨도 산 졌슈?'), B('bargan', '졌쥬. 형씨는 무슨 산 졌슈?')],
        ab: ['저쪽 억쇠가 지게를 지고 따라나섰다. 어귀의 억쇠가 손을 흔들었다.', B('bargan', '걷다가 힘들면 와유. 여기 앉을 자리 있슈.'), '앉은 자리가 연못만 하게 파여 있었다.'],
        ba: ['저쪽 억쇠가 우리 동네 어귀에 앉았다. 등에 불을 켜고 콧노래를 불렀다.', B('bargan', '나는 걷고, 형씨는 앉고. 그럼 됐쥬.'), '걷던 억쇠가 가끔 와서 옆에 앉았다. 땅이 두 번 울렸다.'],
        bb: ['억쇠 둘이 짐을 반씩 나눠 졌다. 너무 가벼워서 둘 다 웃었다.', B('bargan', '우리 저 배도 질까유?'), '통통배가 산을 두 개 넘었다. 물 한 방울 없이.']
      },
      13: {
        aa: ['저쪽 요리사도 국자를 들었다. 두 나라의 국자가 짠 부딪쳤다.', B('king', '저 나라는 국이 싱겁다더구나.'), '이튿날부터 불침번끼리 국을 바꿔 먹었다.'],
        ab: ['맹주가 저쪽 왕릉 벽에 이름을 적었다. 지난 대는 안 해 본 일이다.', B('king', '손이 떨리느냐? 짐도 첫 밤에는 떨었다.'), '왕은 말하다가 잠들었다. 첫 밤은 길었다. 별이 많았다.'],
        ba: ['저쪽 신하들이 차례를 정했다. 우리 차례는 없었다. 조금 서운했다.', B('king', '심심하면 놀러 오너라. 자는 짐을 구경시켜 주마.'), '구경은 재미있었다. 코 고는 소리가 두 나라 말이었다.'],
        bb: ['벽에 적을 자리가 모자라 이름을 작게 썼다. 지난 대 이름 옆이었다.', B('king', '이 이름, 아느냐? 하루도 안 빠졌느니라.'), '맹주는 그 이름을 손끝으로 한 번 짚었다.']
      },
      24: {
        aa: ['저쪽 보리가 울었다. 울면서 빵을 먹었다.', W('저쪽 보리', '왜 이렇게 쉽게 받아 줘요?'), H('저희 집안이 대대로 그렇습니다.'), '빵 부스러기가 바닥에 떨어졌다. 소가 와서 먹었다.'],
        ab: ['저쪽 보리가 눈을 동그랗게 떴다. 그리고 빵을 받았다.', W('저쪽 보리', '화난 거 맞아요? 빵이 큰 쪽인데요?'), H('화난 것과 배고픈 것은 다릅니다.'), '둘은 화난 얼굴로 나란히 앉아 먹었다. 먹다가 웃었다.'],
        ba: ['저쪽 보리는 혼날 준비를 하고 있었다. 어깨가 귀까지 올라갔다.', W('저쪽 보리', '…그게 다예요?'), H('네. 다입니다. 드십시오.'), '어깨가 천천히 내려왔다. 빵은 그다음에 먹었다.'],
        bb: ['저쪽 보리가 고개를 끄덕였다. 도망가지 않았다.', W('저쪽 보리', '언제쯤 괜찮아져요?'), H('지난번에는 사흘 걸렸다고 들었습니다.'), '사흘째 아침, 상에 수저가 하나 늘었다.']
      }
    },
    // 29화 도입에 붙는 세 줄. 첫 줄은 3화의 답, 둘째 줄은 13화의 답, 셋째 줄은 24화의 답으로 고른다. (night 표시는 지금 코드가 단다)
    end29: {
      3: { a: '뒤를 돌아보았다. 전민동 어귀의 큰 등이 여기서도 보였다.', b: '길에 지게 자국이 깊게 남아 있었다. 그 자국만 따라 걸었다.' },
      13: { a: '왕릉 앞에 국자 하나가 꽂혀 있었다. 손잡이가 반질반질했다.', b: '왕릉 벽에 이름이 빽빽했다. 맨 윗줄은 지난 대의 글씨였다.' },
      24: {
        a: W('빵집 주인 보리', '나는 그때 그냥 받아 주더라. 그래서 나도 그냥 받아 줘.'),
        b: W('빵집 주인 보리', '나한테 화났다고 말해 줬어. 그래서 안 도망갔지. 참 고맙더라.')
      }
    }
  };
// </ep NIGHT>
DS.nightAsk = function (n, old) { return old && NIGHT.questions[n] ? NIGHT.questions[n][old] : ''; };
// 줄 수는 본편의 같은 선택과 같다. 받은 것은 choice.js에서 한 번만 덧붙인다.
DS.nightClass = function (s, n) {
  if (!s || !s.eg || s.eg.gen < 2 || !s.eg.c) return null;
  if (n === 29) {
    var picks = DS.CHOICE_IDS.map(function (id) { return DS.chPick(s, id); });
    if (picks.indexOf('') >= 0 || !DS.CHOICE_IDS.every(function (id) { return DS.chOld(s,id) && s.eg.c[id]; })) return null;
    var lines = DS.CHOICE_IDS.map(function (id, i) {
      var l = NIGHT.end29[id][picks[i]];
      l = typeof l === 'string' ? { t: l } : Object.assign(Object.create(Object.getPrototypeOf(l)), l);
      l.night = { n: 29, pick: picks.join(''), step: i, title: NIGHT.titles[29] };
      return l;
    });
    return { title: NIGHT.titles[29], lines: lines };
  }
  var old = DS.chOld(s, n), pick = DS.chPick(s, n), t = NIGHT.scripts[n];
  if (!s.eg.c[n] || !old || !pick || !t) return null;
  return { title: NIGHT.titles[n], pick: pick, lines: t[old + pick].slice() };
};
DS.nightShot = function (s,n,k) {
  return {n:n,pick:k,title:DS.chOld(s,n)?NIGHT.titles[n]:DS.CHOICE_TXT[n][k].tag};
};

if (typeof document === 'undefined') return;
// 두 갈래를 작은 그림으로 한 번 더 구분한다. 같은 그림은 장면이 넘어가도 같은 뜻이다.
var marks={
  3:['M12 2v3M7 6h10l2 13H5zM9 14l3-5 3 5-3 3zM8 22h8','M7 3l3 18M17 3L14 21M4 6h16M6 11h12M4 16h16'],
  13:['M3 21l2-6L17 3q4-1 4 4L9 19zM14 6l4 4M5 15l4 4','M9 17V6l11-3v12M9 17a3 3 0 1 1-3-3h3M20 15a3 3 0 1 1-3-3h3'],
  24:['M5 8l1 5h12l1-5-4 2-3-6-3 6zM6 17h12M10 20h4','M21 11a9 9 0 0 0-16-5L3 9m0-5v5h5m-5 4a9 9 0 0 0 16 5l2-3m0 5v-5h-5']
};
DS.nightIcon=function(n,k){
  return '<svg aria-hidden="true" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" d="'+marks[n][k==='b'?1:0]+'"/></svg>';
};
function path(d,c) {return '<path d="'+d+'" fill="'+c+'"/>';}
function line(d,c,w) {return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+(w||1)+'" stroke-linecap="round" stroke-linejoin="round"/>';}
function disk(x,y,r,c) {return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';}
function place(x,y,s,art) {return '<g transform="translate('+x+' '+y+') scale('+s+')">'+art+'</g>';}
function repeat(n,f){var out='';for(var i=0;i<n;i++)out+=f(i);return out;}
function text(x,y,t,c,size){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-size="'+size+'" font-weight="700">'+t+'</text>';}
var serial=0;
DS.nightArt=function(n,k,step,asking){
  var id='nc'+(++serial), sky='url(#'+id+'s)', glow='url(#'+id+'g)', ink='#16172a', gold='#ffde91', dark='#0b1121';
  var end=n===29, pack=n===3?k==='b':end&&k[0]==='b', song=n===13?k==='b':end&&k[1]==='b';
  var c=n===3?'#b76152':n===13?'#327f91':n===24?'#776598':'#525d8c';
  var a='<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+
    '<defs><linearGradient id="'+id+'s" x2="0" y2="1"><stop stop-color="#070d25"/><stop offset=".45" stop-color="'+c+'"/><stop offset=".68" stop-color="#ffbc84"/></linearGradient>'+
    '<radialGradient id="'+id+'g"><stop stop-color="#fff9b2"/><stop offset=".35" stop-color="#ffac45" stop-opacity=".68"/><stop offset="1" stop-color="#ff7c32" stop-opacity="0"/></radialGradient></defs>';
  function lamp(x,y,s) {
    return place(x,y,s,disk(0,0,90,glow)+line('M-9-28Q0-54 9-28','#f2bb78',3)+path('M-26-19L-14-31H14L26-19Z M-23 26H23L17 36H-17Z',ink)+
      path('M-21-18H21L18 24H-18Z','#ffb048')+path('M-13-18H13L11 24H-11Z','#ffeb9c')+
      line('M-21-18L-18 25M-11-18L-9 25M11-18L9 25M21-18L18 25','#8d4b2a',2)+
      '<g class="nc-light">'+disk(0,4,52,glow)+path('M0-9Q-13 12 0 15Q10 11 0-9','#fffbe4')+'</g>'+line('M-19-23H19M-15 30H15',gold,1.5));
  }
  function rack(x,y,s){
    return place(x,y,s,line('M-31-48L-19 52M31-48L18 52M-36-32H36M-34-8H34M-40 24H40','#46242a',8)+
      line('M-32-48L-20 50M30-48L17 52M-36-35H36M-40 21H40','#d4945f',2)+
      path('M-31 17L-26-13Q-19-40 0-25Q20-38 26-13L32 17Z','#315361')+
      path('M-30 9L-10-18Q10-19 30 13L30 17H-30Z','#253447')+
      line('M-25-15Q-1 8 26-14M-27 0Q0 20 29 1M-4-25L-8 16M3-25L9 16','#eeb96e',3)+
      path('M-2-25Q-36-41-12-41L0-30Q25-56 17-32L4-25L16-9L-1-20L-16-13Z','#df6247'));
  }
  function apple(x,y,s) {
    return place(x,y,s,path('M0-14C-35-33-28 13-12 21L0 19L9 22C25 18 35-33 0-14','#a7223e')+
      path('M0-14C-35-33-25 11-10 12Q8 11 19-15Q12-21 0-14','#e34140')+
      line('M-17-4Q-16-12-10-12','#ffb282',4)+line('M0-12Q1-21-5-28','#552834',3)+path('M-2-20Q3-36 21-31Q13-15-2-20','#89b474'));
  }
  // 산 사이로 켜진 창들. 창틀과 탁자는 그대로 두고 대답에 따라 소품을 바꾼다.
  a+=path('M0 0H400V400H0Z',sky)+repeat(49,function(i){return disk((i*59)%400,(i*i*7+13*i)%158,.4+(i%3)*.35,'#ffeacc');})+
    disk(258,129,88,glow)+disk(258,129,33,'#ffdf99')+
    path('M0 110L100 177L159 150L222 185L324 131L400 135V300H0Z','#5e4962')+
    path('M0 168L110 203L182 187L263 204L400 134V300H0Z','#333450')+
    path('M0 184L61 166L225 245L338 186L400 164V400H0Z','#1f243e')+
    repeat(18,function(i){return place(i*24,228-Math.abs(i-9)*4-(i%3)*8,.7+i%2*.3,path('M-19-12L0-24L19-12H15V19H-15V-12Z',ink)+path('M-8-8H-3V-3H-8Z M0-8H5V-3H0Z',i%3?gold:'#c4755e'));})+
    path('M0 215L130 245L263 232L400 216V400H0Z',dark);
  if(n!==3){
    a+=path('M0 0H400V45H0Z M0 0H75V300H0Z M325 0H400V300H325Z M100 0H113V280H100Z M287 0H300V280H287Z M0 94H400V103H0Z M0 201H400V209H0Z',ink)+
      line('M113 104V201H287M287 104V200','#be7752',2)+path('M0 320L69 248H331L400 320V400H0Z','#4f2b31')+
      line('M67 251H333M47 272H353M25 295H375M1 325H399M87 383L138 252M315 383L262 252','#281d2a',3);
  }
  if(n===3){
    a+=path('M0 315L112 254L238 231L400 279V400H0Z','#342131')+
      path('M109 248L166 231L226 232L199 260L226 300L177 350H141L175 302L164 267L206 237Z','#ba5041')+
      line('M151 232L206 237L175 265L193 303L155 345','#ffc772',3)+
      path('M0 280L109 265L170 286L246 250L400 227V400H0Z',ink)+
      line('M103 267L173 282L244 249L400 225','#c98052',3);
    if(!pack){
      a+=path('M185 288L188 129H201L198 288ZM169 145V137H251V145Z','#301f29')+
        line('M188 285L191 131M172 138H251','#f4b968',2)+line('M234 140V159',ink,2)+lamp(234,192,.91)+
        path('M117 198L137 181H205V213H137Z','#603535')+line('M119 198L138 182H205V211H138Z','#d6975d',2)+text(165,203,'전민동','#ffe7ad',14);
    } else a+=rack(205,218,1.18)+lamp(147,253,.67);
    if (!asking && !pack) a+=lamp(150,250,.57);
    a+=repeat(5,function(i){return lamp(312+i*15,211-i*4,.18);});
  }
  if(n===13){
    a+=path('M168 186L151 139L179 154L200 119L220 154L249 139L232 186Z','#ac6938')+
      path('M165 169L151 139L180 156L200 119L220 156L249 139L235 169Z',gold)+
      path('M190 156L200 138L210 156L200 169Z','#b83146')+line('M168 177H232','#ffebaa',4);
    a+='<g transform="rotate(-7 200 212)">'+path('M37 195H355V234H37Z','#5c2e31')+path('M37 198H355V226H37Z','#9b5537')+
      line('M45 198H350M132 201V230M139 201V230M261 201V230M268 201V230','#ffbe67',3)+
      (k==='a'?text(199,222,'마 루','#fff2bf',24):line('M153 215Q177 190 199 212T246 210','#ffb080',2))+'</g>';
    if(song) a+=(asking?'':line('M232 246C300 225 282 205 203 199S123 222 180 232S253 215 237 191','#e44f3c',7))+
      '<g class="nc-notes">'+path('M235 174V145L256 139V165H252V147L239 151V174Z',gold)+disk(231,173,6,gold)+disk(248,165,6,gold)+'</g>';
    a+=lamp(120,240,.58)+apple(241,258,1.18);
  }
  if(n===24){
    var shared=k==='b';
    a+=path('M151 276V132L163 120H237L249 132V276H237V241H163V276Z','#73403a')+
      path('M164 131H236V212H164Z','#982f41')+line('M158 273V131L166 124H234L242 131V273M156 215H244M151 232H249',gold,3)+
      path('M174 158L187 165L200 143L213 165L226 158L218 187H182Z',shared?'#763542':'#ffc966')+
      path('M99 212H116V262H99Z M284 212H301V262H284Z',ink)+lamp(108,188,.6)+lamp(292,188,.6);
    if(shared) a+=repeat(12,function(i){var v=i*Math.PI/6;return place(200+97*Math.cos(v),228+48*Math.sin(v),1,path('M-9-16H9V12L0 19L-9 12Z',i?'#fff0bc':'#ca3945')+disk(0,-10,2,ink)+line('M-1-4V9M3-4V6','#91432e',2));});
    else a+=path('M155 249H246L255 267H145Z','#a35838')+path('M145 267H255V281H145Z','#652f32')+line('M145 267H255',gold,2);
  }
  if(end){
    a+=pack?rack(119,208,.76):lamp(124,192,.82);
    a+=lamp(284,227,.58)+path('M94 289L138 223H265L320 290L317 307H88Z','#8d513e')+
      path('M131 281L160 204L262 218L240 297Z','#ffdfa2')+
      repeat(5,function(i){return line('M'+(170-i*4)+' '+(219+i*11)+'l67 10','#b47b52');});
    if(song)a+=apple(142,241,.65);
    else a+=path('M166 165H242V196H166Z','#633634')+text(204,186,'마 루',gold,17);
    if(k[2]==='b') a+=repeat(12,function(i){return disk(139+i*11,300,3,gold);});
    else a+=path('M107 304L121 310L131 298L141 310L155 304L151 318H111Z',gold);
    if(step===2)a+='<g transform="rotate(9 190 254)">'+text(190,259,'해준아','#422437',18)+'</g>';
    a+='<g class="nc-pencil">'+path('M222 267L224 252L233 257Z','#ffe7a5')+
      path('M222 267L223 261L226 262Z',ink)+line('M229 254L278 165','#30192b',9)+line('M228 251L275 166',gold,2)+
      line('M269 176L274 179','#c97549',5)+'</g>';
  }
  return a+'<g class="nc-dust">'+repeat(20,function(i){return disk((i*73)%390,(i*101)%172+119,i%3*.53+.5,'#ffde99');})+'</g></svg>';
};
})();
