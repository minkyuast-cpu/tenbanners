// 같은 공격이라도 마지막 동작은 각자 정한다. 도감의 문구와 실제 안무를 한 줄에서 고친다.
// 행마다 기술 주인, 움직임, 손에서 나오는 것, 도감에서 볼 동작 순. 비워 둔 기술은 awaken.js의 원래 동작을 혼자 쓴다.
(function () {
'use strict';
var D=globalThis.DS, X=D.skfx, score=Object.create(null);
function set(id,path,prop,text) { score[id]={path:path,prop:prop,text:text}; }
// 보병
set('jeanne','relay','flag','동료마다 승리의 깃발 세우기');
set('gyebaek','sweep','blade','낮게 몸을 숙여 길게 베기');
set('liubei','bloom','leaf','세 잎에서 돋아나는 새순');
set('caesar','road','flag','지나온 길에 깃발 꽂기');
set('tanjiro','orbit','wave','발밑에서 물살 휘감기');
set('jonsnow','cage','ice','얼음 벽으로 에워싸기');
set('cheokjungyeong','burst','blade','검을 사방으로 뽑아내기');
set('seongdol','gate','shield','두 돌문을 닫고 빗장 걸기');
set('soro','wheel','blade','세 날을 맞물려 돌리기');
set('stibu','return','shield','튕겨 나온 방패 되받기');
set('gandal','rise','blade','땅에 묻힌 칼 세우기');
set('bucky','upper','fist','쇠주먹으로 올려 치기');
set('redg','roll','shield','방패를 굴려 밀어내기');
set('wolvie','rake','blade','나란히 세 줄 긋기');
set('mihawk','drop','blade','한 칼로 수직으로 가르기');
set('trunks','scissor','flame','두 불길로 양옆 치기');
set('himmel','plant','blade','칼을 세워 빛 퍼뜨리기');
set('ichigo','sweep','moon','땅에 닿게 휘두른 반달');
set('giyu','split','wave','물결을 두 갈래로 나누기');
set('rengoku','rise','flame','발끝부터 불길 일으키기');
set('junghyuk','cross','blade','한 번 더 돌아 엇베기');
set('igris','road','blade','칼을 줄지어 세우기');
set('hooni','burst','fist','여섯 방향으로 주먹 뻗기');
set('batman','burst','moon','어둠 속으로 흩어진 반달');
set('wonder','clap','shield','두 방패를 부딪쳐 울리기');
set('gimli','toss','axe','한 바퀴 던져 도끼 찍기');

// 비병
set('davinci','wheel','gear','톱니 셋 맞물려 돌리기');
set('icarus','rain','feather','타 버린 깃털 쏟아지기');
set('honggildong','visit','blade','적을 차례로 건너뛰며 베기');
set('daenerys','rake','flame','나란히 세 줄로 불 긋기');
set('peterpan','orbit','feather','깃털로 둥근 바람 일으키기');
set('thor','drop','hammer','벼락과 함께 망치 찍기');
set('jeongpyeonggu','road','kite','연달아 날아드는 연');
set('seonnyeo','bloom','feather','깃털 부채 펼치기');
set('aladdin','road','lamp','세 등불로 길 밝히기');
set('earhart','split','feather','양옆으로 빠지는 깃털');
set('narae','send','letter','맞은 적에게 편지 날리기');
set('ribawi','visit','feather','깃털로 한 자리씩 쓸기');
set('toni','drop','bolt','번개 한 줄기 내리꽂기');
set('sera','send','moon','달빛을 나누어 날리기');
set('joaquin','relay','feather','깃털로 내릴 자리 짚기');
set('johnny','burst','flame','한꺼번에 흩어지는 불씨');
set('vegeta','scissor','bolt','두 번개를 한곳에 모으기');
set('frieza','visit','star','적 사이를 튕기는 별');
set('ochako','float','stone','돌을 띄웠다 놓기');
set('mikasa','send','blade','칼날을 한꺼번에 날리기');
set('hitsugaya','relay','ice','지나간 자리마다 서리 꽂기');
set('mustang','clap','flame','불꽃 두 개로 불똥 튀기기');
set('pororo','bounce','ice','얼음 조각 통통 튀기기');
set('douner','visit','gear','한 칸씩 튕겨 가는 톱니');
set('beru','send','leaf','바람에 잎사귀 실어 보내기');
set('superman','drop','shield','하늘에서 방패로 찍기');
set('buzz','wheel','star','회전하는 세 별 착륙');
set('tinker','relay','star','발자국마다 별 심기');

// 해병
set('yisunsin','fleet','ship','양쪽 뱃전에서 일제 사격');
set('nelson','rain','stone','세 바위 차례로 떨구기');
set('jangbogo','send','ship','동료에게 배 띄우기');
set('wanggeon','pull','ship','배를 한곳에 모으기');
set('blackbeard','orbit','bomb','포탄으로 둘레 쓸기');
set('zhenghe','road','ship','돛단배 줄지어 보내기');
set('hook','return','anchor','던진 닻 잡아당기기');
set('sindbad','rise','ice','얼음 산 밀어 올리기');
set('popeye','upper','wave','주먹 끝으로 파도 올리기');
set('anyongbok','road','wave','물길 따라 파도 세우기');
set('haesol','beacon','tower','등대를 돌려 뱃길 밝히기');
set('nupi','clap','star','손뼉 사이로 별 터뜨리기');
set('hunk','upper','stone','바닥을 뒤집어 돌 띄우기');
set('ppopa','bounce','wave','두 번 튀어 오르는 파도');
set('namor','burst','spear','물 밖으로 솟구치는 창');
set('namora','pull','wave','물결을 소용돌이로 모으기');
set('thing','cage','stone','바위로 둘레를 막기');
set('jinbe','clap','wave','물살을 맞부딪쳐 터뜨리기');
set('akainu','rain','flame','세 줄기 불벼락 떨어뜨리기');
set('koby','plant','fist','주먹으로 땅 울리기');
set('alphonse','orbit','gear','톱니를 돌려 둥근 벽 세우기');
set('todo','clap','fist','양 주먹 부딪치기');
set('panda','pulse','drum','북을 두 번 울리기');
set('gildong','split','anchor','양옆으로 닻 던지기');
set('crong','roll','wave','물결 위로 구르기');
set('dooly','scissor','ice','양옆에서 빙산 맞물리기');
set('shrek','pulse','wave','두 겹으로 퍼지는 물살');
set('incredible','bloom','shield','방패를 부채처럼 펼치기');
set('chewie','pull','anchor','사방에서 닻을 끌어오기');

// 창병
set('zhaoyun','return','spear','던진 창을 돌려 받기');
set('zhangfei','pulse','spear','창자루 두 번 굴리기');
set('xiangyu','sweep','spear','창을 눕혀 크게 휘두르기');
set('achilles','rake','spear','세 갈래로 찔러 넣기');
set('gwonyul','toss','stone','머리 너머로 바위 던지기');
set('hector','gate','spear','두 문 사이를 창으로 막기');
set('lancelot','road','chain','사슬로 길을 묶기');
set('spartacus','split','chain','끊어진 사슬 날리기');
set('baram','furrow','leaf','창이 지난 길에 풀잎 솟기');
set('tanjiru','scissor','spear','양옆에서 창끝 모으기');
set('rokki','orbit','moon','반달 뒤로 몸을 숨기기');
set('akua','rake','wave','세 줄기 물살로 밀기');
set('mbaku','pulse','stone','두 번 산울림 일으키기');
set('shuri','split','bolt','두 갈래 전기 뻗기');
set('gambit','send','card','패를 넓게 던지기');
set('kaido','upper','flame','불꽃으로 올려 치기');
set('sabo','visit','flame','옮겨 붙는 불씨');
set('stark','sweep','axe','크게 한 바퀴 도끼 휘두르기');
set('byakuya','orbit','flower','꽃으로 둥근 칼바람 일으키기');
set('edward','rise','spear','발밑에서 창 세우기');
set('erwin','rake','flag','깃발 셋 치고 나가기');
set('jinwoo','cage','spear','창으로 울타리 세우기');
set('bam','road','flower','창끝 따라 꽃 피우기');
set('hyunsu','bloom','blade','칼날 펼쳐 감싸기');
set('robin','road','fist','줄지어 뻗는 주먹');
set('mando','plant','spear','창을 땅에 박아 울리기');
set('frodo','pull','ring','흩어진 고리 하나로 모으기');

// 궁병
set('genghis','visit','arrow','표적 사이를 꺾여 나는 화살');
set('jumong','sky','arrow','위로 쏜 화살 받아 쏘기');
set('williamtell','split','apple','화살에 갈라져 튀는 사과');
set('choemuseon','rain','bomb','잇달아 떨어지는 포탄');
set('link','return','arrow','시간을 거슬러 오는 화살');
set('yangmanchun','plant','arrow','꽂힌 화살이 땅을 울리기');
set('legolas','send','arrow','모든 표적에 화살 나눠 쏘기');
set('odysseus','cage','arrow','화살로 퇴로 막기');
set('youngi','bloom','ring','고리를 부채처럼 펼치기');
set('klintu','relay','bomb','표적마다 차례로 포탄 떨구기');
set('gonan','bounce','ball','두 번 튕겨 맞는 공');
set('kate','relay','arrow','하나씩 뒤따라 꽂히는 화살');
set('cyclops','road','flame','불씨로 사선 긋기');
set('yelena','cross','bolt','엇갈려 터지는 전기');
set('usopp','send','flame','불씨를 나눠 날리기');
set('krillin','rake','ring','고리 세 줄로 가르기');
set('fern','send','star','별을 한꺼번에 나눠 쏘기');
set('nobara','plant','hammer','한 점을 망치로 두드리기');
set('aki','return','bolt','다시 돌아오는 전기');
set('inumaki','visit','ring','표적을 건너뛰는 울림');
set('khun','visit','card','꺾여 날아가는 패');
set('huidong','send','wave','표적마다 물결 보내기');
set('goni','road','card','한 줄로 패 깔기');
set('judy','toss','star','크게 던져 별 꽂기');
set('catwoman','visit','moon','반달로 표적 차례로 긋기');
set('nick','return','card','던졌다 낚아채는 패');

// 승려
set('sunwukong','wheel','fist','세 주먹 빙글 돌려치기');
set('wusong','toss','fist','크게 뛰어 주먹 찍기');
set('samyeong','gate','fist','두 주먹으로 문 닫기');
set('luffy','rake','fist','주먹 세 줄로 밀기');
set('naruto','orbit','fist','주먹으로 원 그리기');
set('brucelee','cross','fist','엇갈리는 양손 연타');
set('ali','bounce','fist','두 번 튀어 들어가는 잽');
set('kenshiro','scissor','fist','양옆에서 한 점 찌르기');
set('bitna','chime','bell','큰 종을 쳐서 새벽 깨우기');
set('sanji','sweep','flame','낮게 불꽃 걷어차기');
set('pito','pulse','bolt','전기를 두 번 퍼뜨리기');
set('saita','drop','fist','위에서 한 주먹 내리꽂기');
set('shangchi','orbit','ring','양손에 고리 휘감기');
set('beast','visit','flower','적 사이에 꽃 흩뿌리기');
set('kurt','relay','moon','착지마다 반달 터뜨리기');
set('allmight','upper','star','별까지 올려 치기');
set('jotaro','relay','fist','주먹 발자국 남기기');
set('rocklee','relay','flower','착지한 곳마다 꽃 펼치기');
set('akaza','wheel','ice','얼음 세 쪽을 돌려치기');
set('nezuko','split','flame','불길을 두 발로 차 올리기');
set('yor','visit','spear','이리저리 건너뛰며 찌르기');
set('mori','sweep','wave','물결처럼 휘어 차기');
set('hyungseok','visit','fist','주먹으로 표적 건너뛰기');
set('ttochi','wheel','ball','공 세 개로 돌려차기');
set('po','pulse','leaf','두 번 숨 쉬는 나뭇잎');
set('tailung','rise','book','땅에서 솟는 비법서');
set('elasti','send','fist','여러 방향으로 주먹 뻗기');

// 신관
set('heojun','pages','book','약책을 펴 약초 날리기');
set('nightingale','lamp','lamp','다친 동료 곁에 등불 걸기');
set('huatuo','orbit','wing','주위를 도는 약빛 나비');
set('janggeum','supper','bowl','동료 앞에 따끈한 밥 놓기');
set('hippocrates','relay','vial','한 명씩 약병 기울이기');
set('seondeok','orbit','star','별을 돌려 밤하늘 열기');
set('leejema','wheel','vial','약병 셋으로 약 섞기');
set('schweitzer','rise','leaf','새잎을 부채처럼 펼치기');
set('chopper','send','vial','동료에게 약병 던지기');
set('onyu','garden','flower','동료가 선 자리에 꽃 피우기');
set('dokkaebi','rise','flower','꽃을 한 줄로 피우기');
set('grut','cage','leaf','잎으로 울타리 세우기');
set('doraeng','gate','star','두 문 사이로 별 띄우기');
set('sue','relay','shield','동료를 차례로 감싸기');
set('profx','send','book','책을 띄워 나눠 주기');
set('peggy','orbit','shoe','발맞춰 원 그리며 춤추기');
set('tsunade','plant','flower','땅을 짚어 꽃 피우기');
set('brook','pulse','bell','은종 두 번 울리기');
set('king','pulse','heart','두근두근 큰 심장 소리');
set('unohana','bloom','flower','손안에서 꽃 펼치기');
set('anya','send','nut','콩 한 줌 나눠 주기');
set('leorio','relay','heart','동료 곁에서 심장 뛰기');
set('dukchun','relay','letter','동료 이름표 나눠 주기');
set('sinbi','rain','coin','금화 비 내리기');
set('dokja','orbit','book','책장을 둥글게 돌리기');
set('genie','float','lamp','등잔을 띄웠다 받기');
set('olaf','rain','ice','눈구름에서 얼음 떨구기');
set('grogu','float','moon','떠올랐다 잠드는 반달');

// 법사
set('zhugeliang','furrow','flame','바람길 따라 불길 일으키기');
set('euljimundeok','flood','wave','물길을 모았다 터뜨리기');
set('jeongyakyong','gate','tower','두 성문 사이에 망루 세우기');
set('yoda','float','blade','칼을 띄웠다 잡기');
set('jeonwoochi','wheel','letter','종이 세 장 공중제비 돌리기');
set('curie','orbit','vial','약병을 원 궤도에 띄우기');
set('gandalf','plant','star','지팡이 끝에서 별 터뜨리기');
set('youngu','upper','ship','물 위로 배 들어 올리기');
set('toru','pull','star','별을 끌어모아 한 점 만들기');
set('elssa','gate','ice','얼음 성문 닫기');
set('reed','wheel','ring','맞물려 돌아가는 세 고리');
set('magneto','pull','gear','사방의 쇠붙이 끌어당기기');
set('sentry','drop','sun','한낮의 해 내리꽂기');
set('frieren','scissor','star','별 두 개를 맞부딪치기');
set('law','cross','ring','두 고리 자리 바꾸기');
set('shoto','cross','ice','교차하는 얼음 칼날');
set('megumi','cage','moon','반달 여섯으로 둘러싸기');
set('jogo','toss','flame','불덩이 높이 던져 찍기');
set('rukia','bloom','ice','얼음꽃 펼치기');
set('jongin','drop','flame','불기둥 한 줄기 꽂기');
set('rai','plant','bolt','땅을 두드리는 벼락');
set('gangrim','pull','letter','흩어진 종이 한곳에 모으기');
set('harry','upper','feather','깃털을 하늘로 띄우기');
set('hermione','plant','stone','돌을 땅에 박아 굳히기');
set('dumbledore','bloom','lamp','등불을 펼쳐 어둠 걷기');

// 사교
set('nostradamus','gate','moon','반달로 밤의 문 잠그기');
set('darthvader','upper','chain','사슬로 들어 올리기');
set('frankenstein','wheel','bolt','세 줄기 전기 휘감기');
set('wednesday','send','chain','표적마다 사슬 걸기');
set('gumiho','orbit','flame','두 불꽃으로 원 그리기');
set('medusa','road','stone','지나간 자리마다 돌 세우기');
set('jekyll','clap','vial','두 약병 맞부딪치기');
set('phantom','gate','flower','붉은 꽃으로 문 닫기');
set('muyeong','eclipse','sun','해를 삼켜 빛 거두기');
set('narutto','drop','moon','반달을 낫처럼 내리기');
set('tanosu','clap','ring','두 고리 하나로 합치기');
set('beida','burst','stone','사방으로 돌조각 튀기기');
set('doom','plant','moon','땅을 울리는 반달');
set('mystique','split','moon','둘로 갈라지는 달');
set('ghost','furrow','moon','반달 자국 찍고 사라지기');
set('light','drop','book','두꺼운 책으로 찍기');
set('dio','roll','gear','커다란 톱니 굴리기');
set('madara','rain','star','세 별을 잇달아 떨어뜨리기');
set('makima','scissor','chain','사슬로 양쪽 묶기');
set('mahito','rake','chain','세 줄 사슬 뻗기');
set('hisoka','wheel','card','세 장 공중에서 섞기');
set('sooyoung','return','flame','불길을 손으로 거두기');
set('frank','split','ring','두 쪽으로 고리 열기');
set('agwi','upper','card','밑에서 튕겨 올린 패');
set('joker','toss','card','패 한 장 높이 던져 꽂기');
set('snape','return','wing','돌아오는 빛나비');
set('sauron','cage','ring','고리를 세워 가두기');

// 기병
set('napoleon','toss','bomb','높이 쏘아 올린 포탄');
set('alexander','upper','spear','긴 창으로 걷어 올리기');
set('gwakjaeu','orbit','flag','깃발을 돌려 바람 일으키기');
set('lubu','scissor','axe','도끼날로 죄어 오기');
set('hannibal','cross','spear','엇갈려 두 번 찌르기');
set('ondal','return','stone','되돌아오는 산돌');
set('donquixote','wheel','spear','풍차처럼 창 돌리기');
set('dalma','return','moon','달빛으로 길 되짚기');
set('taku','return','wave','물살을 타고 돌아오기');
set('skat','split','stone','양옆으로 바위 밀기');
set('jjangi','return','star','별빛으로 물러나기');
set('cassie','split','star','양쪽으로 별 튕기기');
set('dpool','visit','axe','도끼로 한 명씩 찍기');
set('walker','road','shield','달린 길에 방패 놓기');
set('minato','visit','bolt','표적을 잇는 번개');
set('maitogai','split','fist','양쪽으로 주먹 지르기');
set('buggy','return','bomb','되돌아오는 폭탄');
set('zenitsu','cross','flame','엇갈리는 불길 가르기');
set('yoruichi','relay','bolt','길목마다 벼락 내리기');
set('denji','road','gear','길 위로 톱니 굴리기');
set('hani','split','shoe','양쪽으로 발 구르기');
set('rak','split','spear','양팔로 창 나눠 찌르기');
set('kiyoung','return','leaf','잎사귀로 돌아올 길 긋기');
set('flash','visit','shoe','발끝으로 표적 잇기');
set('woody','split','flag','깃발을 양옆으로 펼치기');
set('donkey','return','shoe','발자국 되짚기');
D.awakeScore=score;
if (!X || !X.Ctx) return;

// 소품은 9칸 안팎의 작은 도트 원화. 밝은 면(w), 바탕(o), 그늘(x), 다른 재료(+)로 그린다.
// 안 쓰는 소품은 만들지 않고 한 번 그린 것은 돌려 쓴다. 사람의 얼굴이나 복장 그림을 복사하지 않는다.
var white='#fffcdf',ink='#21182e',gold='#ffcf56',aqua='#6aefff',rose='#ff6b82',green='#8df1aa',lilac='#c497ff';
var clay='#ba5936',red='#b72d4f',blue='#3563ac',purple='#683781',pine='#197a68',wood='#754033';
var props=Object.create(null);
function art(id,c,d,b,rows) {
  props[id]={c:c,inks:{w:white,o:c,x:d,'+':b},rows:rows.split('/')};
}
art('blade',aqua,blue,gold,'....w/...wox/...wox/...wox/...wox/...wox/..+w+/.+++++++/....x/...+++');
art('spear',aqua,blue,rose,'....w/...wox/..wwoox/.wwwooxx/..owoxx/...+++/..+.o/..+.o/....o/....x');
art('axe',aqua,blue,clay,'....+/..o.+.o/.owoooxo/wwo++oxxx/.wo.+.ox/..o.+.o/....+/....+/....x');
art('hammer',aqua,blue,clay,'.wwwwwww/wooo+ooox/woox+ooox/.xxx+xxx/....+/....+/....+/...+++');
art('flag',rose,red,gold,'.+/.+oooo/.+wwooooo/.+ooowwox/.+xxxooox/.+...xxx/.+/.+/.+');
art('shield',aqua,blue,gold,'...+++/++++w++++/+woowxxx+/+woowxxx+/+ooowxxx+/.+oowxx+/.+oowxx+/..+owx+/...+w+');
art('anchor',aqua,blue,gold,'...ooo/...o.o/...+++/..oowoo/....w/o...w...o/oo..w..oo/.oowwwox/..xooox/....x');
art('ship',gold,wood,rose,'....+++/...w+/..ww+o/..ww+oo/.www+oox/....+/ooooooooo/.xoooxxx/..xxxxx');
art('wave',aqua,blue,'#99afff','....www/...wooow/..wo+..w/.woox/.woox..ww/wo+oowwo/oo+oooox/xxxxxxx');
art('tower',rose,red,'#bbf5ff','....o/...ooo/..xxxxx/...+w+/..xxxxx/...www/...ooo/..wwwww/..ooooo/.xxxxxxx');
art('moon',lilac,purple,aqua,'...ww+/..wo+/.wo+/.wo+/woox/woox...+/wooo+++/..ooooox/...xxxx');
art('sun',gold,clay,rose,'....+/.+..o..+/...ooo/..owwoo/+oowwooo+/..ooooo/...ooo/.+..o..+/....+');
art('star',gold,clay,rose,'....w/...owo/...owo/wooowooow/.oowwwoo/..owwox/..owxox/.oox.xox/.ox...xx');
art('ice',aqua,blue,lilac,'....w/...wox/..w+oox/.ww+ooox/.wo+ooxx/.oo+ooxx/..o+oxx/...+ox/....x');
art('flame','#ff9435',red,gold,'.....o/....oo/..o.ooo/..ooo+oo/.oo++woo/oo++ww+oo/oo+www+ox/.o+ww++x/..x+++x');
art('bolt',gold,clay,aqua,'....+www/...+wwo/..+wwo/..wwo/..wwoooo/....woo/...woo/..wo/..o');
art('bomb',rose,red,gold,'......+/....x+.w/...xx/..ooooo/.owwooxx/.owooxxx/.oooxxxx/..xxxxx/...xxx');
art('chain',lilac,purple,gold,'...wwwo/..ww..o/..o...x/..oo+xx/....+/..ww+oo/..o...x/..o..xx/..ooox');
art('stone','#ca9580',wood,gold,'...www/..woooo/.woooooo/woooo+oox/woo++ooxx/oo+ooxxxx/.ooxxxxx/..xxxxx');
art('ring',gold,clay,rose,'...ooo/.owwwooo/.ww...oo/ow.....ox/ow.....ox/oo.....xx/.oo...xx/.oooooxx/...xxx');
art('gear',aqua,blue,gold,'...www/.o.ooo.o/.wooooox/ooo+++ooo/ooo+.+oox/ooo+++oox/.oooooox/.o.xxx.x/...xxx');
art('fist','#ff9954',clay,rose,'..w.w.o/..owowoo/.woooooox/.ooooooox/wooxxooox/woooxooox/.xooxxxx/..++++++/..xxxxxx');
art('arrow',gold,clay,aqua,'....w/...www/..wwwoo/.wwwoooo/....o/....o/....o/..+.+.+/..+++++/..+.+.+');
art('feather',aqua,blue,lilac,'.....ww/....wwoo/...wwoo+/..wwoo+/..wwo+/..wo++/..o++/.+/+');
art('shoe',rose,red,gold,'..oooo/..o++o/..oowox/..ooowox/.oooxooox/.wwwwwwwx/.xxx.xxx');
art('kite',rose,purple,gold,'....o/..ooo++/ooooo++++/.+++wooo/..+++oo/...++o/....w/.....x/....x');
art('flower','#ff9dc6',red,gold,'...ooo/.w.owx.w/owwoowwox/oo++++ooo/.xo+w+ox/.wo+++oo/.oowwwoo/..x.ox.x/....x');
art('leaf',green,pine,gold,'......ooo/....oowwo/..oowowo/..ooowo/.oowwoo/.owooo/.woox/+');
art('heart',rose,red,'#ffb7cb','.oo...oo/owwo.oooo/ow+oooooo/oooooooox/.oooooox/..oooox/...oox/....x');
art('card',rose,red,gold,'.wwwwwww/.wowwwww/.wwwowww/.wwooxww/.wooooxw/.wwoxxww/.wwwxwww/.wwwwwow/.+++++++');
art('letter','#ffb2c7',red,gold,'wwwwwwwww/owwwwwwwo/woowwwoow/wwoxxxoww/wwox+xoww/wowwowwow/owwwwwwwo/ooooooooo');
art('book',green,pine,clay,'.www.www/wwwwowwww/wxxwowxxw/wwwwowwww/wxxwowxxw/wwwwowwww/oooowoooo/+++ooo+++');
art('vial',green,pine,gold,'...+++/...w.o/...w.o/..w...o/.woooooo/wwooo+oox/owo++ooox/.oooooox/..xxxxx');
art('bowl','#f28352',red,gold,'....w/..wwwww/.wwwwwww/+++++++++/ooooooooo/.wooowox/.woooox/..xxxx/..ooooo');
art('lamp',gold,clay,rose,'...ooo/...o.o/..xxxxx/.+++++++/..owwwo/..owwwo/..owowo/.+++++++/..xxxxx/....+');
art('bell',gold,clay,rose,'....+/...ooo/..wwooo/..woooox/..woooox/.owoooox/.oooooox/wwwwwwwoo/...xxx/....+');
art('drum',rose,red,gold,'..wwwww/.w+++++w/oowwwwwoo/xo+ooo+ox/xooo+ooox/xo+ooo+ox/+++++++++/.xxxxxxx');
art('coin',gold,clay,rose,'..wwwww/.wooooox/wooowooox/woowwwoox/woowowoox/ooowwwoox/oooowooox/.oooooox/..xxxxx');
art('nut',gold,wood,clay,'....oo/...owoo/..owoxo/..oxoo/..ooo/.ow+o/owo+oo/ooooox/.ooox');
art('apple',rose,red,green,'....x+++/..o.x+/owwo.ooo/owo+oooox/oooooooox/oooooooxx/.ooooxxx/.oox.xx');
art('ball',aqua,ink,blue,'...www/.wxwwwxw/.xowwwox/wwoxxxoww/wwwxxxwww/wwoxxxoww/.xowwwox/.wxwwwxw/...ww+');
art('wing','#e8a6ff',purple,aqua,'w.......w/woo...oow/owox.xowo/oooxwxooo/.++xwx++/.ooxwxoo/.o+.w.+o/.x.....x');
function stamp(k) {
  var a=props[k];
  if (a.img) return a.img;
  var cv=document.createElement('canvas'),g=cv.getContext('2d');
  cv.width=11; cv.height=12;
  for(var pass=0;pass<2;pass++) {
    for(var j=0;j<a.rows.length;j++) {
      var row=a.rows[j];
      for(var i=0;i<row.length;i++) {
        if(row[i]==='.') continue;
        g.fillStyle=pass ? a.inks[row[i]] : ink;
        if(pass) g.fillRect(i+1,j+1,1,1);
        else {g.fillRect(i,j+1,3,1);g.fillRect(i+1,j,1,3);}
      }
    }
  }
  return a.img=cv;
}

var PI=Math.PI, cos=Math.cos, sin=Math.sin, min=Math.min, max=Math.max, round=Math.round;
function sat(n){return min(1,max(0,n));}
function ease(n){n=sat(n);return n*(2-n);}
function icon(g,k,x,y,size,angle) {
  if(size<.08) return;
  var img=stamp(k);
  g.save();
  g.translate(round(x),round(y));
  if(angle) g.rotate(angle);
  g.scale(size,size);
  g.drawImage(img,-5.5,-6);
  g.restore();
}
function box(g,c,x,y,w,h) {
  g.fillStyle=c;
  g.fillRect(round(x),round(y),round(w),round(h));
}
function spark(g,c,x,y,r) {
  if (r<1) return;
  r=round(r);
  box(g,c,x-r,y-1,2*r+1,3);
  box(g,c,x-1,y-r,3,2*r+1);
  box(g,white,x-r+1,y,2*r-1,1);
  box(g,white,x,y-r+1,1,2*r-1);
}
// 한 번 긋고 안쪽에 하이라이트를 남긴다. 꼬리 끝은 가늘게, 앞은 무겁게.
function ribbon(g,c,x0,y0,x1,y1,bend,width) {
  var x=(x0+x1)/2,y=(y0+y1)/2-bend;
  g.beginPath();
  g.moveTo(x0,y0);g.quadraticCurveTo(x,y,x1,y1);
  g.lineCap='round';g.lineWidth=width+1;g.strokeStyle=ink;g.stroke();
  g.lineWidth=width;g.strokeStyle=c;g.stroke();
  g.lineWidth=max(.7,width*.32);g.strokeStyle=white;g.stroke();
}
function ring(g,c,x,y,r,h,w) {
  if(r<=0 || h<=0)return;
  g.beginPath();g.ellipse(x,y,r,h,0,0,PI*2);g.strokeStyle=c;g.lineWidth=w;g.stroke();
}
function pulse(g,c,x,y,t) {
  if (t<0 || t>=1)return;
  var r=3+28*ease(t);
  ring(g,ink,x,y,r,r*.45,4*(1-t));
  ring(g,c,x,y,r,r*.45,3*(1-t));
  ring(g,white,x,y,r-2,r*.45-1,1-t);
}
X.cadenceSetup=function(c,p,move) {
  // 첫 동작이 보일 시간을 남긴다. 전법은 길이 바뀌는 순간과 맞춰야 하므로 바로 그린다.
  p.move=move;p.dur=.86;
  p.lead=c.S.ride?0:c.qid? .19:c.S.tg==='multi'? .64: .44;
  p.t=-p.lead;
  p.links=[];
  // 마지막 박자에 실제로 기술이 닿은 화면 안의 상대만 잇는다. 혼자일 때는 발동 지점을 쓴다.
  var friends=c.S.side==='ally' || c.S.tg==='ally';
  function link(x,y,i,u){
    if(!u || (u.side===c.u.side)!==friends || u.id===c.u.id || p.links.length>=6)return;
    p.links.push([x,y]);
  }
  if(c.ids)c.hits(link);else c.who(friends,link);
  p.friends=friends;
};
X.cadenceMend=function(view,e,ally) {
  var c=view.skLast && view.skLast[e.id],p=c && c.awPiece;
  if(!p || !p.move || p.move.path!=='lamp' || p.t!==-p.lead || e.dark || e.ward) return;
  if(view.onScreen(ally.x,ally.y))p.lit=[ally.x,ally.y];
};
var poses={
  back:'return rake scissor cross road sky send',spin:'orbit sweep wheel split visit',
  sink:'rise pull plant furrow garden gate cage upper',hop:'drop bounce toss roll fleet burst',
  shake:'clap pulse chime'
};
X.cadencePose=function(c,p,ready) {
  var path=p.move.path,pose='rise',a=p.angle;
  for(var k in poses) if((' '+poses[k]+' ').indexOf(' '+path+' ')>=0) pose=k;
  var d=pose==='hop'? .39:pose==='spin'? .32:.26;
  c.at(p.lead+.09,function(){
    if(ready() && !p.route) c.pose(pose,d,pose==='hop'?6:pose==='shake'?1.5:3,cos(a),sin(a));
  });
  if(pose==='back'||pose==='hop'||path==='upper'||path==='sweep')c.at(p.lead+(path==='upper'? .29:.26),function(){
    if(ready() && !p.route)c.lunge(cos(a),sin(a));
  });
};
// 전법의 실제 경로는 awaken.js가 그린다. 각자 들고 간 물건만 그 위에 얹는다.
X.cadenceRoute=function(g,p,x,y,f) {
  var q=ease((f-.1)*1.5),k=p.move.prop,split=p.form==='ride_split',i;
  if(split) {
    for(i=-1;i<=1;i+=2)icon(g,k,x-p.dy*i*23*q,y+p.dx*i*23*q,1.25,Math.atan2(p.dy,p.dx)+i*q);
  } else if(p.form==='ride_turn'||p.form==='ride_bait'){
    var route=p.route,t=(p.form==='ride_turn'?1-q:q)*(route.length-1),j=min(route.length-2,Math.floor(t)),r=t-j;
    icon(g,k,8+16*(route[j][0]*(1-r)+route[j+1][0]*r),5+16*(route[j][1]*(1-r)+route[j+1][1]*r),1.45,-q*PI*2);
  } else icon(g,k,x,y-12,1.65*ease(f*4),sin(f*PI*2)*.4);
};

// 여러 사람이 있는 기술은 쏘기, 차례로 남기기, 직접 건너가기의 박자를 달리한다.
// 도감에선 두 동료가 있고, 실전에 혼자 나가면 주인공 혼자 받는다.
function company(g,p,x,y,f,k,c,act) {
  var sx=x+p.ax,sy=y+p.ay,q=ease(f*2.1),n=p.links.length,i,a,b,d,r,z,xx,yy;
  var lastX=sx,lastY=sy;
  if(act==='lamp') {
    a=p.lit ? p.lit[0]*16+8 : sx;
    b=p.lit ? p.lit[1]*16+5 : sy;
    var h=ease((f-.06)*1.85);
    xx=sx+(a-sx)*h; yy=sy-17*h+(b-sy)*h-21*sin(h*PI);
    if(h===1) {
      ring(g,gold,a,b+4,12,4,1.5);
      for(i=-1;i<=1;i+=2)ribbon(g,gold,a,b-12,a+i*10,b+2,0,1.3);
    }
    icon(g,k,xx,yy,1.85,sin(f*PI*3)*.21);
    spark(g,white,xx,yy,2+q*2);
    return;
  }
  if(act==='pages'){
    // 약책이 열리면 종이가 날리고 양쪽에서 약초가 따라간다.
    // 허준이 이미 펴 둔 책 위에서 시작한다.
    ring(g,green,sx,sy-24,5+13*q,3+5*q,1.5);
    for(i=-1;i<=1;i+=2){
      box(g,green,sx+i*(4+13*q)-2,sy-26-7*sin(PI*q),5,8);
      box(g,white,sx+i*(4+13*q)-2,sy-26-7*sin(PI*q),4,6);
    }
  }
  if(act==='supper') {
    d=max(0,1-f*3);
    box(g,ink,sx-13,sy-6+d*7,26,4);
    box(g,clay,sx-12,sy-6+d*7,24,2);
    icon(g,k,sx,sy-13+d*7,1.7);
  }
  for(i=0;i<(n||1);i++){
    a=n?p.links[i][0]*16+8:x;
    b=n?p.links[i][1]*16+5:y;
    if(act==='visit'){
      d=sat((f-.05)*1.32*(n||1)-i);
      if(d<=0)break;
      xx=lastX+(a-lastX)*d;yy=lastY+(b-lastY)*d;
      if(d<1 || i===n-1 || !n){
        ribbon(g,c,lastX,lastY,xx,yy,6,3);
        icon(g,k,xx,yy-4,1.65,Math.atan2(b-lastY,a-lastX)+PI/2);
      } else spark(g,c,a,b,3);
      lastX=a;lastY=b;
    } else if(act==='relay'||act==='garden'){
      d=ease((f-i*.068)*2.8);
      if(!d)continue;
      var garden=act==='garden';
      xx=a;yy=b-14+(garden?24:-23)*(1-d);
      if(garden)box(g,pine,a-1,yy,2,18*d);
      icon(g,k,xx,yy,d*1.4,garden?d*.6:0);
      if(d===1)spark(g,c,a,b+3,4*(1-f));
    } else {
      var page=act==='pages',bowl=act==='supper';
      d=sat((f-(page||bowl? .18:0)-i*.033)*(page||bowl?2.3:1.95));
      if(!d)continue;
      var off=page||bowl||p.friends?15:2;
      xx=sx+(a-sx)*d;yy=sy-off+(b-sy)*d-(page?10*(1-d):0)-(bowl?10:16)*sin(d*PI);
      if(!p.light && d<1)ribbon(g,page?green:c,xx-(a-sx)*.25,yy-(b-sy)*.25+3,xx,yy,2,1.6);
      z=page?d*PI*2:bowl||p.friends?sin(PI*d)*.32:Math.atan2(b-sy,a-sx)+PI/2;
      icon(g,page?'leaf':k,xx,yy,1.34,page||k!=='letter'?z:0);
      if(d===1){
        if(bowl)for(r=-1;r<=1;r+=2)box(g,white,xx+r*3+sin(f*15),yy-8-(f-.5)*10,1,4);
        else spark(g,page?green:c,xx+5,yy-5,4);
      }
    }
  }
}
function landmark(g,p,x,y,f,k,c,act) {
  var i,j,a,b,d,r,q=ease((f-.09)*2.15),u=sat((f-.43)*2),z=sin(f*PI);
  if(act==='gate') {
    // 문짝 양쪽의 틈을 남겨 두었다가 마지막에 빗장을 걸어 잠근다.
    for(i=-1;i<=1;i+=2){
      a=x+i*(10+18*(1-q));
      box(g,ink,a-11,y-20,22,30);
      box(g,wood,a-9,y-18,18,26);
      for(j=-1;j<=1;j++)box(g,clay,a+j*6-2,y-17,4,24);
      for(j=0;j<2;j++){
        box(g,ink,a-10,y-15+j*18,20,4);
        box(g,gold,a-8,y-14+j*18,2,2);box(g,gold,a+6,y-14+j*18,2,2);
      }
      box(g,blue,a-12,y-22,24,3);
      box(g,aqua,a-8,y-24,17,2);
    }
    if(u) {
      box(g,ink,x-17,y-8,34*u,6);box(g,gold,x-16,y-7,32*u,3);
      icon(g,k,x,y-5,ease(u*2)*1.7);
    }
    if(q>.9)pulse(g,gold,x,y+7,u);
  } else if(act==='beacon'){
    a=f*PI*2-PI*.75;
    ring(g,aqua,x,y+5,27*q,9*q,2);
    for(i=-1;i<=1;i+=2){
      b=x+cos(a)*36*i;d=y-14+sin(a)*18*i;
      ribbon(g,gold,x,y-14,b,d,0,3);
      spark(g,gold,b,d,4);
    }
    icon(g,k,x,y-7,2.25*q);
    spark(g,white,x,y-13,4);
  } else if(act==='fleet'){
    // 배 두 척이 양옆으로 벌어지며 실제로 쏜 줄을 향해 포문을 연다.
    var dx=cos(p.angle),dy=sin(p.angle),ox=x+p.ax,oy=y+p.ay;
    for(i=-1;i<=1;i+=2){
      a=ox+i*dy*19*q;b=oy-i*dx*19*q;
      ribbon(g,aqua,ox,oy,a,b,4,2);
      icon(g,k,a,b,1.85);
      for(j=0;j<2;j++) {
        d=sat((f-.25-.16*j)*2.35);
        if(!d)continue;
        var tx=a+(x-a)*d,ty=b+(y-b)*d-13*sin(PI*d);
        if(d<1){ribbon(g,gold,tx-dx*11,ty-dy*11,tx,ty,2,2);icon(g,'bomb',tx,ty,.85);}
        else spark(g,gold,x,y,9*z);
      }
    }
  } else if(act==='chime'){
    a=x+sin(f*PI*4)*5;
    for(i=0;i<2;i++)pulse(g,gold,x,y+4,(f-.18-i*.29)*1.9);
    icon(g,k,a,y-15,2.5*ease(f*6),sin(f*PI*4)*.4);
    icon(g,'hammer',x-25+13*Math.abs(sin(PI*f*2)),y-12,1.35,1.12);
    spark(g,gold,a-8,y-10,6*Math.abs(sin(PI*f*2)));
  } else if(act==='eclipse'){
    // 해를 가린 뒤 빠져나온 빛만 원래 자리로 돌아온다.
    a=x+(1-q)*35;b=y-12;
    icon(g,k,x,b,2.4);
    g.beginPath();g.arc(a,b,10,0,2*PI);g.fillStyle=ink;g.fill();
    ring(g,q===1?gold:lilac,a,b,10,10,1.6);
    if(u)for(i=-1;i<=1;i+=2){
      d=sin(PI*u)*16;
      var xx=x+p.ax*u,yy=b+(p.ay+12)*u;
      ribbon(g,lilac,x,b,xx,yy+i*d,d*i,2);
      spark(g,rose,xx,yy+i*d,4);
    }
  } else if(act==='sky'){
    a=x+p.ax;b=y+p.ay;
    if(f<.43){
      d=f/.43;
      ribbon(g,gold,a,b,a,b-42*sin(d*PI),0,1.5);
      icon(g,k,a,b-42*sin(d*PI),1.85,d>.63?(d-.63)*3*(p.angle+PI/2):0);
    } else {
      d=ease((f-.43)*2.8);
      ribbon(g,gold,a,b,a-p.ax*d,b-p.ay*d,0,4);
      icon(g,k,a-p.ax*d,b-p.ay*d,1.85,p.angle+PI/2);
      if(d===1)spark(g,white,x,y,10*z);
    }
  } else if(act==='flood'){
    r=(1-q)*31+u*u*42;
    for(i=-1;i<=1;i+=2){
      a=x+i*r;
      ribbon(g,aqua,x+i*r*.3,y,a,y,10,4);
      icon(g,k,a,y-7,2,i*(1-u)*.8);
    }
    if(u)pulse(g,aqua,x,y,u);
  }
}
function strike(g,p,x,y,f,k,c,act) {
  var i,a,b,d,r,dx=cos(p.angle),dy=sin(p.angle),sg=p.sign,face=p.angle+PI/2;
  var s=sat((f-.10)*1.9),q=ease(s),v=sat((f-.6)*2.5),z=sin(f*PI);
  var sx=x+p.ax,sy=y+p.ay;
  if(act==='road'||act==='furrow'||act==='rake'||act==='return'){
    if(act==='return'){
      d=f<.43 ? ease(f/.43) : 1-ease((f-.43)*2);
      a=sx-p.ax*d;b=sy-p.ay*d-12*sin(PI*d);
      ribbon(g,c,a-10*dx*(f<.43?1:-1),b-10*dy*(f<.43?1:-1),a,b,3,3);
      icon(g,k,a,b,1.9,f*PI*2+face);
    } else if(act==='rake'){
      for(i=-1;i<=1;i++){
        d=ease(s*1.5-Math.abs(i)*.33);
        a=sx-p.ax*d+dx*(d*38-21)+dy*i*10;
        b=sy-p.ay*d+dy*(d*38-21)-dx*i*10;
        ribbon(g,c,a-26*dx*z,b-26*dy*z,a,b,0,3);
        icon(g,k,a,b,1.23,face);
      }
    } else {
      ribbon(g,c,sx,sy,sx-p.ax*q,sy-p.ay*q,0,2);
      for(i=1;i<=3;i++){
        d=ease(f*3.6-.6*i); if(!d)continue;
        a=sx-p.ax*i/3;b=sy-p.ay*i/3;
        if(act==='furrow') {
          ribbon(g,c,a,b+6,a+sg*7*d,b+6-22*d,3,3);
          icon(g,k,a+sg*7*d,b+6-22*d,1.5*d,sg*.32);
        } else icon(g,k,a,b-4-18*(1-d),1.35*d,k==='blade'?PI:0);
      }
    }
  } else if(act==='sweep'||act==='cross'||act==='scissor'||act==='split'||act==='clap'){
    var split=act==='split',cross=act==='cross',sweep=act==='sweep';
    for(i=-1;i<=1;i+=2){
      d=sweep?ease(s*1.3):cross?ease((f-(i>0? .34:.04))*2.4):q;
      var r0=split?0:cross||sweep?-28:30;
      var span=split?28:cross||sweep?56:-28;
      r=r0+span*d;
      var start=r0+span*max(0,d-(.28+z*.52));
      a=x+i*r;b=y+(cross?r*.65:sweep?r*r*.014-8:0);
      ribbon(g,c,x+i*start,y+(cross?start*.65:sweep?start*start*.014-8:0),a,b,sweep?11:0,5);
      icon(g,k,a,b,1.65,sweep?PI*(2*d-1):i*(split?1:-1)*1.36);
      if(sweep)break;
    }
    if(q>.8)spark(g,white,x,y,8*(1-v));
    if(act==='clap')pulse(g,c,x,y,v);
  } else if(act==='rise'||act==='rain'){
    for(i=-1;i<=1;i++) {
      d=sat(f*2.65-(1+i)*.41);
      if(!d)continue;
      a=x+i*15;b=y+(act==='rain'?-44*(1-d*d):16-36*ease(d))+(i===0?-5:2);
      ribbon(g,c,a,b+(act==='rain'?-18:18),a,b,0,3);
      icon(g,k,a,b,1.6*d);
      if(d===1)spark(g,c,a,y+4,4);
    }
  } else if(act==='plant'||act==='drop'||act==='upper'||act==='float'){
    var up=act==='upper';
    d=up?q:act==='float'?sin(s*PI):act==='plant'?1-s*s*s:1-s*s;
    b=y+(up?10:-3)-(up?35:act==='drop'?46:26)*d;
    ribbon(g,c,x,b,x,(up?y+10:b-18*z),0,5);
    icon(g,k,x,b,2.15,act==='plant'&&k==='arrow'?PI:0);
    if(v)pulse(g,c,x,y+3,v);
  } else if(act==='roll'||act==='bounce'||act==='toss'){
    var hop=act==='roll'?0:act==='bounce'?Math.abs(sin(PI*2*s))*20:sin(PI*s)*29;
    a=x+(s-1)*sg*41;b=y-hop;
    ribbon(g,c,a-sg*13,b-1,a,b,act==='roll'?0:4,3);
    icon(g,k,a,b,2.1,sg*s*2*PI);
    if(v)pulse(g,c,x,y+4,v);
  } else if(act==='pulse'){
    for(i=0;i<2;i++)pulse(g,c,x,y+3,(f-.13-i*.32)*2.2);
    icon(g,k,x,y-8,1.45+Math.abs(sin(f*PI*3))*.8);
  } else if(act==='bloom'){
    for(i=-2;i<=2;i++){
      a=i*ease(f*1.9)*.61;
      ribbon(g,c,x,y+4,x+sin(a)*22,y+4-cos(a)*22,0,2);
      icon(g,k,x+sin(a)*23,y+4-cos(a)*23,1.44*q,a);
    }
  } else {
    var wheel=act==='wheel',orbit=act==='orbit',cage=act==='cage',pull=act==='pull',n=wheel?3:orbit?2:6;
    r=wheel?13:orbit?25:cage?36-18*q:pull?33-30*q:3+30*q;
    if(orbit||wheel||cage)ring(g,c,x,y,r,r*.68,1.5);
    for(i=0;i<n;i++){
      a=i*2*PI/n+(cage?0:orbit?f*PI*2:wheel?-f*PI*3:pull?q*2.35:-PI/2);
      d=r+(pull?11:-10);
      if(!p.light)ribbon(g,c,x+cos(a-.4)*d,y+sin(a-.4)*d*.68,x+cos(a)*r,y+sin(a)*r*.68,0,2);
      icon(g,k,x+cos(a)*r,y+sin(a)*r*.68,wheel||orbit?1.7:1.3,cage?0:wheel?-a:orbit?sin(2*a)*.6:a+PI/2);
    }
    if(pull && v)pulse(g,c,x,y,v);
  }
}
X.cadenceDraw=function(g,p,x,y,f) {
  var act=p.move.path,k=p.move.prop,c=props[k].c;
  g.save();
  try {
    g.imageSmoothingEnabled=false;
    if(/^(send|visit|relay|lamp|supper|pages|garden)$/.test(act)) company(g,p,x,y,f,k,c,act);
    else if(/^(gate|beacon|fleet|chime|eclipse|sky|flood)$/.test(act)) landmark(g,p,x,y,f,k,c,act);
    else strike(g,p,x,y,f,k,c,act);
    if(!p.light && f>.28) {
      var r=6+15*ease((f-.28)*1.7);
      for(var i=-1;i<=1;i+=2)spark(g,c,x+r*i,y-3-i*6,3*sin(PI*f));
    }
  } finally {g.restore();}
};
})();
