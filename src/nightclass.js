// 밤 학교. 지난 대의 답과 이번 답이 만난 자리. 읽기와 그림은 저장을 바꾸지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var titles = {3:'밤에만 오는 학생',13:'이름을 빌리는 법',24:'의자 한 칸',29:'첫 숙제'};
var questions = {
  3:{a:'안내판 뒤에 바르간이 밤 학교 문을 냈다. 올해도 고개를 맡길까?',b:'지게를 푸니 책걸상이 나왔다. 바르간이 밤 학교에 갈 시간을 묻는다.'},
  13:{a:'왕이 깃대에 새긴 이름을 짚었다. “밤 학교 아이들이 이걸 베껴도 되느냐?”',b:'“내 노래를 들은 녀석이 글로도 써 달라는구나.” 왕이 깃대를 내민다.'},
  24:{a:'막내가 쓰던 의자를 밤 학교에서 빌려 달란다. 의자 없이 누가 결재할까?',b:'당번표 뒤에 의자 한 칸을 그려 보냈다. “밤 학교에 빌려주세요.” 누가 도장을 맡을까?'}
};
DS.nightAsk = function (n, old) { return ''; return old && questions[n] ? questions[n][old] : ''; };
function giant(t) { return DS.say('bargan',t); }
function king(t) { return DS.say('king',t); }
function boy(t) { return {w:'막내 대공',t:t}; }
function teacher(t) { return {w:'밤 학교 선생님',t:t}; }
// 줄 수는 본편의 같은 선택과 같다. 받은 것은 choice.js에서 한 번만 덧붙인다.
var scripts = {
  3:{
    aa:['낡은 안내판에 바르간이 등 하나를 더 달았다.',giant('앞은 길손 거고, 뒤는 학생 거야.'),giant('마지막 학생이 끈대서 새벽까지 기다렸어. 그게 나더라.')],
    ab:['바르간이 고갯길 팻말을 지게로 만들었다. 뒤엔 구구단이 빼곡했다.',giant('선생님이 칠판을 집에 가져가래.'),giant('아, 칠판에 쓴 걸?')],
    ba:['바르간이 지게를 거꾸로 박고 등불을 걸었다.',giant('여기 서서 길만 가르쳐 주면 되지? 그럼 양손이 다 비네.'),'그는 새끼손톱만 한 연필을 조심스레 집었다.'],
    bb:['바르간이 지게에 책상과 의자를 묶었다. 맨 위엔 조그만 신발 한 켤레.',giant('선생님도 모시고 가야지. 수업에 늦으면 큰일 나.'),teacher('자네 또 숙제 안 했지. 빙빙 돌지 말고 내려 줘.')]
  },
  13:{
    aa:['왕이 두 글자를 덧새겼다. 삐뚤어진 자리까지 꼭 닮았다.',king('밤 학교 첫 줄은 내 이름으로 해라.'),king('저만큼 삐뚤어도 왕 노릇은 한다고 써 주고.')],
    ab:['왕이 깃대에 사과 껍질을 감아 제 이름을 가렸다.',king('아무나 손가락으로 내 얼굴을 쿡쿡 찌르는 기분이더구나.'),'이튿날 학교에 사과가 왔다. 쪽지엔 「껍질은 돌려다오」.'],
    ba:['깃대에 마루를 새기는 동안 왕이 콧노래를 불렀다.',king('이제 저걸 읽을 줄 알면 누구든 날 부를 수 있느냐?'),'밤 학교에서 더듬더듬 첫 소절을 읽었다. 왕이 두 번이나 대답했다.'],
    bb:['왕이 답 대신 책상 밑에서 두 음을 흥얼거렸다.',teacher('이름을 꼭 안 써도 편지가 가요?'),king('문 앞에서 그렇게 불러 보렴. 내가 받으러 나가마.')]
  },
  24:{
    aa:[boy('도장은 또 제가 맡을게요. 의자는 가져가세요.'),'막내가 의자 밑을 가리켰다. 남몰래 새긴 키 자국이 여럿이었다.',boy('이젠 서서 해도 탁자 위가 다 보여요.'),'첫 결재로 학교에 의자를 보냈다. 발판까지 챙겨서.'],
    ab:[boy('제 차례에만 앉으면 돼요. 나머지 달엔 형들이 알아서 해요.'),'형들이 당번표를 받아 읽었다. 의자는 벌써 수레에 실려 있었다.',{w:'맏이',t:'야. 너 이번 달 당번인데?'},boy('그러니까 제가 보냈죠.')],
    ba:['막내가 당번표를 접어 주머니에 넣었다.',boy('올해 도장은 제가 맡죠. 형들은 한 사람씩 의자 다리를 좀 고쳐 줘요.'),'형들이 다리를 하나씩 달았다.',teacher('열한 개. 웬만해선 안 넘어지겠네.')],
    bb:['열두 형제가 다시 한 달씩 맡기로 했다. 첫날에 의자를 학교로 보냈다.',boy('교실 문이 좁아서 못 넣을걸요?'),{w:'이번 달 당번',t:'지난번에도 그래서 문을 뗐어.'},'학교에서 답이 왔다. 「이번엔 꼭 다시 달고 가세요.」']
  }
};
DS.nightClass = function (s, n) {
  return null;
  if (!s || !s.eg || s.eg.gen < 2 || !s.eg.c) return null;
  if (n === 29) {
    var a=DS.chPick(s,3), b=DS.chPick(s,13), c=DS.chPick(s,24);
    if (!a || !b || !c || !DS.CHOICE_IDS.every(function (id) { return DS.chOld(s,id) && s.eg.c[id]; })) return null;
    var lines=[
      a==='a' ? '문 앞까지 등불이 이어졌다. 마지막 불 아래, 바르간이 연필을 쥐고 있었다.' :
        '문 앞에 지게를 내려놓고 바르간이 앉았다. 무릎에 얹은 책상이 작았다.',
      b==='a' ? '「마루」를 수백 번 쓴 종이 뒷면에, 처음으로 다른 이름이 적혔다. 「해준아.」' :
        '아이의 이름을 왕의 가락에 실어 불러 봤다. 대답이 없었다.',
      giant(c==='a' ? '이 의자에 앉아서 다 썼어. 해준아. 그날 밧줄을 자른 건 나야.' :
        '열두 형제가 다 읽어 봤대. …해준아, 미안하다. 이 두 마디면 된대.')
    ];
    lines[0]={t:lines[0]}; lines[1]={t:lines[1]};
    lines.forEach(function (l,i) { l.night={n:29,pick:a+b+c,step:i,title:titles[29]}; });
    return {title:titles[29],lines:lines};
  }
  var old=DS.chOld(s,n), pick=DS.chPick(s,n);
  if (!s.eg.c[n] || !old || !pick || !scripts[n]) return null;
  return {title:titles[n],pick:pick,lines:scripts[n][old+pick].slice()};
};
DS.nightShot = function (s,n,k) {
  return {n:n,pick:k,title:DS.chOld(s,n)?titles[n]:DS.CHOICE_TXT[n][k].tag};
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
