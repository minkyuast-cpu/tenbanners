// 들판과 전당의 양쪽 자리에서 기본기와 각성기를 실제로 쓴다. 시험 안에서만 상대와 거리를 고정한다.
'use strict';
module.exports=async (page,shot,L)=>{
  await L.newGame(page,{cls:'pike',hero:'gambit'});await L.closeAll(page);
  const roster=require('./afterstroke-roster');
  const result=await page.evaluate(roster=>{
    const D=DS,G=D.G,cv=document.createElement('canvas'),duelView=new D.View(cv);
    G.quiet=true;G.save.opt.cine='full';G.save.opt.speed=1;
    let fields=0,duels=0,inherited=0;
    const counts=[];
    const correction={
      merlin:['3.6','4.5'],
      luffy:['0.6,0.6,0.6,0.6,0.6','0.75,0.75,0.75,0.75,0.75'],
      brucelee:['0.5,0.5,0.5,0.5,1.4','0.6,0.6,0.6,0.6,1.8'],
      jotaro:['1.6','2.1'],
      sentry:['3.8','2.093,3.139'],
      tanosu:['2','1.154,1.732'],
      elasti:['1.6','2.1'],
      superman:['2.2','2.9'],
      harry:['0.791,0.791,0.791,1.74','0.625,0.625,0.625,0.625,0.625,1.874'],
      dio:['0.439,0.439,0.439,0.439,0.878','0.394,0.394,0.394,0.394,0.394,1.34'],
      allmight:['3.6','1.84,2.76'],
      phantom:['0.8,1.4','1,1.8'],
      cyclops:['1.276,1.559','0.901,0.901,1.802'],
      mori:['3.6','2.132,2.606'],
      toru:['2.2','2.9'],
      vegeta:['2.2','2.9'],
      narutto:['3','3.8'],
      huidong:['1.6','2'],
      po:['3.6','4.6'],
      nupi:['2.1','1.145,1.717'],
      toni:['2.2','2.9'],
      gonan:['3.2','4'],
      megumi:['2.2','2.9'],
      jjangi:['2.4','3.1'],
      kaido:['0.979,1.353','0.829,0.829,1.531'],
      nezuko:['0.888,1.332','1.134,1.7'],
      orochimaru:['2.5','3.2'],
      jiraiya:['2.2','2.9'],
      pito:['1.8','2.3'],
      nostradamus:['2','2.6'],
      johnny:['0.452,0.452,0.452,0.904','0.449,0.449,0.449,0.449,1.256'],
      mahito:['2.5','3.2'],
      hunk:['1.373,1.123','0.945,0.945,1.485'],
      dumbledore:['2.2','2.9'],
      jongin:['3.8','4.8'],
      sauron:['2.4','3.1'],
      luke:['1.2,1.2','1.5,1.5'],
      frieren:['0.624,0.624,0.624,0.624,1.497','0.548,0.548,0.548,0.548,0.548,0.548,1.865'],
      jeangrey:['3.6','4.5'],
      dooly:['2.2','2.9'],
      inumaki:['0.536,0.536,1.072','0.53,0.53,1.588'],
      endeavor:['0.519,0.519,0.519,0.935','0.526,0.526,0.526,0.526,1.158'],
      jogo:['0.433,0.433,0.433,0.867','0.514,0.514,0.514,1.336'],
      wanda:['0.618,0.618,0.927','0.616,0.616,0.616,1.109'],
      yamamoto:['0.438,0.438,0.438,0.876','2.7'],
      mcgonagall:['2.2','2.9'],
      magneto:['0.586,0.586,0.939','0.599,0.599,0.599,1.079'],
      tinker:['0.617,0.617,0.802','0.772,0.772,1.004'],
      snape:['1.03,1.03,1.441','1.265,1.265,1.77']
    };
    for(const {id,cls,version,after} of roster.filter(o=>!(D.sk2&&D.sk2.HERO[o.id])))for(const big of [false,true]){      // sk2 로 새로 설계한 영웅은 옛 몸짓을 쓰지 않는다 (tools/h_sk2.js · sk2film 이 본다)
      const base=D.wiUlt(id,big),w=D.WI[id];
      const spec=D.arenaSpec(G.save,'h');
      Object.assign(spec,{cls,ult:base,wiShow:id,wiShowA:big,name:w.n});
      // 전당 양쪽에서 같은 기술을 11단 기술 칸으로도 시전한다. 사용 비용과 재사용 시간은 전당 규칙대로 검사한다.
      const extra=version==='8.7.28'||after;
      for(const inherit of extra?[false,true]:[false])for(const lane of inherit?['A','B']:['field','A','B']){
        const key=inherit?D.ascUltSk(base):base,S=D.SKILLS[key];
        // 마법 보정은 연출을 등록한 뒤에 적용된다. 그림을 옮겨도 기존 세기를 그대로 지킨다.
        const expected=correction[id];
        if(expected&&S.eff.filter(e=>e.t==='dmg').map(e=>e.m).join()!==expected[+big])
          throw Error(key+' 마법 피해 보정');
        const field=lane==='field',right=lane==='B';
        let m,u,v,target;
        if(field){
          D.enterZone('windy');G.pause=true;
          m=G.sim;v=G.view;u=m.units.find(o=>o.hero);target=m.live('enemy')[0];
          Object.assign(u,{cls,ult:key,wiShow:id,wiShowA:big,name:w.n});
          u.auto=false;
          m.rand=D.rng(483);m.hunt=false;m.combat=true;v.trans=null;v.resize();
        }else{
          const d=D.arenaDuel(spec,spec,{seed:483,hall:true,live:right});
          m=d.sim;u=d[lane];target=d[right?'A':'B'];v=duelView;
          v.setScene(m,{rows:D.ARENA.map,theme:'highland',seed:39,pois:[],decor:[]});
          v.W=cv.width=256;v.H=cv.height=192;v.k=v.spd=1;v.cam={x:0,y:0};v.onScreen=()=>true;v.liveDuel=right;
        }
        const check=(ok,why)=>{if(!ok)throw Error([key,lane,why].join(' '));};
        target.hp=target.mhp=200000;u.hp=Math.ceil(u.mhp*.4);u.busy=0;
        u.cd={};u.gauge=u.uc=100;u.mmp=u.mp=999;
        const gap=S.rng?Math.max(S.rng[0],Math.min(S.rng[1],2)):1;
        m.moveTo(target,u.x+(right?-gap:gap),u.y);
        v.sfx=()=>{};v.lowFx=false;v.ema=.016;v.time=0;
        m.units.forEach(o=>v.vu[o.id]=v.mkVu(o,true));
        m.drain();v.skClock();
        const aim=S.tg==='enemy'?target:S.tg==='tile'?{x:target.x,y:target.y}:S.tg==='dir'?{x:u.x+(right?-1:1),y:u.y}:null;
        if(inherit)u.skills=[key];
        const mana=D.skMpU(u,S),cost=m.skCost(u,S);
        check(m.cast(u,key,aim,!inherit),'시전');
        // 맨티스의 기본기는 첫 회복과 함께 자신을 포함한 동료의 행동력도 20 깎는다.
        const lull=base==='w_mantis'||base==='w_huatuo';
        if(inherit)check(mana>0&&u.mp===999-mana&&u.gauge===100-cost-(lull?20:0)&&u.cd[key]>0&&S.asx===base,'계승 기술 비용');
        let seen=0,hits=0;
        for(let i=0;i<=38;i++){
          if(i){m.t=i*.1;m.seqTick(.1);}
          const ev=m.drain();
          hits+=ev.filter(e=>e.t==='hit'&&e.by===u.id&&e.v>0).length;
          if(field&&(!i||ev.length||i%4===0))v.frame(.016,ev);
          else {v.time=m.t;v.skClock();v.handle(ev);v.skFrame(v.gdt);}
          if(!i){
            if(lull)check(ev.filter(h=>h.t==='gauge'&&h.id===u.id&&h.by===u.id).map(h=>h.v).join()==='-20','잠든 아군의 행동력');
            if(field){
              const names=v.floats.filter(f=>f.text.includes(S.name));
              check(names.length===1&&names[0].call,'같은 이름 한 번 '+names.map(f=>f.text));
            }
            const c=v.skLast[u.id];
            check(c&&c.e.sk===key,'첫 시전');
            check(c.id===base&&c.motionState&&D.SKFX[base].motion&&v.skfx.some(f=>f.a===c.motionState),'전용 그림');
          }
          if(ev.some(e=>e.t==='skill'&&e.sk===key))seen++;
        }
        check(seen===1&&!Object.keys(v.skSeq).length,'마무리');
        if(S.eff.some(e=>e.t==='dmg'))check(hits>0,'명중');
        if(after&&!field){
          const M=D.ultMotion,actor=v.vu[u.id],victim=v.vu[target.id];
          const traces=[];
          if(id==='jotaro')traces.push([victim,'snare']);
          if(id==='brucelee')traces.push([actor,'attire']);
          if(big&&id==='luffy')traces.push([victim,'cinder']);
          if(id==='superman')traces.push([actor,'attire'],[victim,'cinder']);
          if(id==='elasti')traces.push([actor,'attire'],[victim,'snare']);
          if(big&&['superman','tanosu','dio'].includes(id))traces.push([victim,'seam']);
          if(big&&(id==='tanosu'||id==='dio'))traces.push([actor,'attire']);
          if(['phantom','toru','mahito','hansolo','dumbledore','jiraiya','pito','gonan','megumi','jjangi','orochimaru'].includes(id)||big&&['hunk','todo','nupi','nezuko'].includes(id))traces.push([actor,'attire'],[victim,'snare']);
          if((id==='krillin'||id==='cyclops')&&big||id==='phantom')traces.push([actor,'attire'],[victim,'splinter']);
          if(id==='nostradamus')traces.push([actor,'attire'],[victim,'seam']);
          if(id==='nostradamus'&&big)traces.push([victim,'splinter']);
          if(id==='maitogai')traces.push([actor,'attire'],[victim,big?'snare':'seam']);
          if(id==='narutto'&&big)traces.push([victim,'snare']);
          if(id==='huidong')traces.push([actor,'attire'],[victim,'seam']);
          if(id==='huidong'&&big)traces.push([victim,'cinder']);
          if((id==='toni'||id==='vegeta')&&big)traces.push([victim,'seam']);
          if(id==='toni'||id==='vegeta'||id==='narutto'||id==='johnny'||id==='ulquiorra'&&big)traces.push([actor,'attire'],[victim,'cinder']);
          if(id==='skat')traces.push([actor,'attire'],[victim,big?'snare':'seam']);
          if(id==='luke')traces.push([actor,'attire']);
          if(id==='mikasa'||id==='sauron')traces.push([actor,'attire'],[victim,'seam']);
          if(id==='sauron'&&big)traces.push([victim,'snare']);
          if(id==='aki'||id==='dash'||big&&(id==='shrek'||id==='ttochi'))traces.push([actor,'attire'],[victim,'snare']);
          if((id==='gildong'&&big)||['nick','ghost','hyungseok'].includes(id))traces.push([actor,'attire'],[victim,'snare']);
          if(id==='quicksilver'||id==='douner')traces.push([actor,'attire'],[victim,'seam']);
          if(id==='zenitsu'&&big)traces.push([victim,'snare']);
          if(id==='dooly')traces.push([actor,'attire'],[victim,'spray']);
          if(id==='ribawi'||id==='catwoman'){
            traces.push([actor,'attire']);
            if(id==='ribawi'||big)traces.push([victim,'seam']);
          }
          if(id==='makima')traces.push([victim,'smudge']);
          if(id==='inumaki'||id==='reed'){
            traces.push([victim,'snare']);
            if(big)traces.push([victim,'seam']);
            if(id==='reed')traces.push([actor,'attire']);
          }
          if(id==='doraeng'&&big)traces.push([actor,'vow']);
          if(id==='tanjiro'&&big)traces.push([actor,'attire'],[victim,'cinder']);
          if(id==='gohan')traces.push([actor,'splinter'],[victim,'cinder']);
          if(id==='minato')traces.push([victim,'seam']);
          if(id==='robin')traces.push([victim,'splinter']);
          if(id==='yelena'||id==='kizaru'||id==='cassie'&&big)traces.push([victim,'snare']);
          if(big&&(id==='hisoka'||id==='kizaru'))traces.push([victim,'seam']);
          if(big&&id==='kizaru')traces.push([actor,'attire']);
          if(id==='endeavor')traces.push([victim,'cinder']);
          if(id==='mihawk'||id==='soro'||id==='endorsi'||id==='tanjiru')traces.push([actor,'attire'],[victim,'splinter']);
          if(id==='frankenstein'){
            const summoned=v.vu[v.skLast[u.id].shoal.raised];
            check(summoned&&summoned.u.owner===u.id,'소환수');
            traces.push([summoned,'attire']);
          }
          if(id==='daenerys')traces.push([actor,'splinter'],[victim,'cinder']);
          if(id==='neji'||id==='thing'&&big)traces.push([actor,'attire']);
          if(id==='heiter')traces.push([actor,'shelter']);
          if(id==='puss')traces.push([actor,'splinter']);
          if(['drogo','junghyuk','jogo','erwin','bucky'].includes(id))traces.push([victim,'splinter']);
          if(id==='bucky')traces.push([actor,'attire']);
          if(id==='tsuyu')traces.push([victim,'spray']);
          if(id==='hippocrates'&&big)traces.push([actor,'plate']);
          if(id==='frieza')traces.push([victim,'smudge']);
          if(id==='beida')traces.push([victim,big?'smudge':'snare']);
          if(id==='akaza')traces.push([victim,'snare']);
          if(id==='odysseus'||id==='sasuke'||['gangrim','youngi'].includes(id)&&big)traces.push([victim,'seam']);
          if(['gangrim','youngi'].includes(id))traces.push([victim,'snare']);
          if(id==='okoye'||id==='mumen')traces.push([actor,'attire']);
          if(id==='grut')traces.push([actor,'bark']);
          if(id==='sooyoung')traces.push([victim,'smudge']);
          if(id==='klintu'||id==='earhart'&&big)traces.push([victim,'seam']);
          if(id==='mera'||id==='jinbe'){
            traces.push([victim,'spray']);
            if(big)traces.push([victim,'snare']);
          }
          if(id==='saturn'||id==='brienne'||id==='grogu')traces.push([actor,'vow']);
          if(id==='saturn'||id==='kakashi'&&big)traces.push([actor,'attire']);
          if(id==='akai'){
            traces.push([victim,'seam'],[victim,'smudge']);
            if(big)traces.push([actor,'splinter']);
          }
          if(id==='doflamingo')traces.push([victim,'snare'],[victim,'splinter']);
          if(id==='hook')traces.push([victim,'seam']);
          if(id==='sakura'||id==='magneto'||id==='rocklee')traces.push([victim,'splinter']);
          if(id==='nobara'||id==='judy')traces.push([victim,'snare']);
          if(id==='agwi'||id==='light')traces.push([victim,big?'smudge':'snare']);
          if(id==='yoriichi')traces.push([actor,'attire']);
          if(id==='tinker')traces.push([victim,'seam']);
          if(['quill','lancelot','popeye','jekyll','josuke'].includes(id)||id==='hannibal'&&big)traces.push([actor,'attire']);
          if(id==='hannibal'&&!big)check(!M.worn(v,actor,'attire'),'기본은 전격을 남기지 않는다');
          if(id==='panda'||id==='faust')traces.push([actor,'attire']);
          if(id==='denji'||id==='igris')traces.push([actor,'vow']);
          if(id==='spartacus'||id==='peggy')traces.push([actor,'rally']);
          if(id==='spartacus'&&big)traces.push([actor,'plate']);
          if(id==='hitsugaya')traces.push([victim,'smudge']);
          if(['sam','walker','ochako','sue','buzz'].includes(id))traces.push([actor,'vow']);
          if(['sengoku','shifu','yoda','koby','maul'].includes(id)||['sasuke','donquixote'].includes(id)&&big)traces.push([actor,'attire']);
          if(id==='shanks'||id==='dokja'||id==='kisame'&&big)traces.push([actor,'rally']);
          if(id==='kisame')traces.push([victim,'spray']);
          if(id==='wolvie'){
            traces.push([victim,'seam']);
            if(big)traces.push([actor,'attire']);
          }
          if(id==='redg'||id==='akainu')traces.push([actor,'attire']);
          if((id==='shoko'||id==='akainu')&&big)traces.push([actor,'plate']);
          if(id==='joker')traces.push([victim,'smudge']);
          if(id==='rukia'||id==='taku')traces.push([victim,'snare']);
          if(id==='grievous'||id==='rengoku')traces.push([actor,'attire']);
          if(id==='sinbi')traces.push([actor,'rally']);
          if(id==='rengoku'||id==='kara')traces.push([actor,'vow']);
          if(id==='usopp'||id==='ryuk')traces.push([victim,'seam']);
          if(id==='ryuk'&&big)traces.push([victim,'splinter']);
          if(id==='king')traces.push([actor,'rally']);
          if(id==='incredible'||id==='gandal')traces.push([actor,'attire']);
          if(id==='incredible'&&big)traces.push([actor,'plate']);
          if(id==='gandal')traces.push([actor,'vow']);
          if(id==='rai')traces.push([victim,'splinter']);
          if(id==='rocket')traces.push([victim,'cinder']);
          if(id==='trunks'){
            traces.push([actor,'attire']);
            if(big)traces.push([actor,'plate']);
          }
          if(id==='dende'||id==='hagrid')traces.push([actor,'rally']);
          if(id==='saruman'){
            traces.push([victim,'snare']);
            if(big)traces.push([victim,'seam']);
          }
          if(id==='orm')traces.push([victim,'spray']);
          if(big&&(id==='orm'||id==='hani'))traces.push([victim,'snare']);
          if(big&&id==='goni')traces.push([victim,'splinter']);
          if(id==='himmel'||id==='ppopa')traces.push([actor,'attire']);
          if(id==='himmel'||id==='pororo'||big&&id==='seolhwa')traces.push([actor,'vow']);
          if(id==='snape')traces.push([victim,big?'smudge':'snare']);
          if(big&&id==='kamo')traces.push([victim,'seam']);
          if(id==='garou')check(v.skfx.some(p=>p.k==='riftLock'&&p.a.target===victim.u.id&&p.mark),'터지기 전의 물살');
          if(id==='ichigo'||id==='crong')traces.push([actor,'attire']);
          if(id==='ichigo'||id==='byunggu')traces.push([actor,'vow']);
          if(id==='stark')traces.push([victim,'splinter']);
          if(id==='kaitokid')traces.push([victim,'smudge']);
          if(id==='mcgonagall')traces.push([victim,'snare']);
          if(id==='rak')traces.push([victim,big?'snare':'seam']);
          if(id==='wonder'||id==='stibu')traces.push([actor,'attire'],[actor,'vow']);
          if(id==='kate'||id==='khun')traces.push([victim,'snare']);
          if(big&&(id==='kate'||id==='khun'))traces.push([victim,'seam']);
          if(id==='colossus')traces.push([actor,'plate']);
          if(id==='recoverygirl')traces.push([actor,'pace']);
          if(id==='wednesday')traces.push([victim,'toxin']);
          if(id==='shuri'||id==='bam'||id==='chahaein')traces.push([victim,'splinter']);
          if(big&&id==='iida')traces.push([victim,'snare']);
          if(id==='sanji')traces.push([victim,'cinder']);
          if(id==='zatanna')traces.push([victim,'snare']);
          if(big&&id==='zatanna'||id==='hange')traces.push([victim,'seam']);
          if(big&&id==='sindbad')traces.push([victim,'spray']);
          if(id==='mystique'||id==='chrollo'||id==='beru')traces.push([victim,'smudge']);
          if(id==='jinwoo'||id==='byakuya'||id==='tien'||id==='nightking'||id==='frodo'||id==='rokki'||id==='naruto'){
            const gang=m.units.filter(o=>o.owner===u.id&&o.role==='summon');
            check(gang.length===(id==='tien'||id==='naruto'?(big?5:4):(big?3:2)),'소환된 검병 수');
            for(const o of gang)traces.push([v.vu[o.id],'attire']);
          }
          if(id==='brook'||id==='profx')traces.push([actor,'rally']);
          if(id==='chewie'||id==='gimli'||id==='joaquin'||id==='jessie')traces.push([actor,'attire']);
          if(id==='joaquin'||id==='tenten')traces.push([victim,'seam']);
          if(id==='jessie')traces.push([victim,'snare']);
          if(id==='darthvader')traces.push([victim,'smudge']);
          if(id==='yor')traces.push([victim,'splinter']);
          if(id==='shoto')traces.push([victim,'snare']);
          if(id==='katakuri')traces.push([actor,'plate'],[victim,'snare']);
          if(['jonsnow','kiyoung','sasha','oberyn'].includes(id))traces.push([victim,'snare']);
          if(id==='reiner'||id==='kiyoung'||big&&id==='jonsnow')traces.push([actor,'attire']);
          if(id==='sasha'&&big)traces.push([victim,'seam']);
          if(id==='oberyn')traces.push([victim,'splinter']);
          if(id==='bellatrix')traces.push([victim,'toxin']);
          if(id==='anya'||id==='olaf')traces.push([actor,'plate']);
          if(id==='batman'||big&&id==='williamtell')traces.push([victim,'seam']);
          if(big&&id==='batman'||id==='buggy')traces.push([actor,'attire']);
          if(id==='choibaedal'||id==='beast')traces.push([victim,'splinter']);
          if(id==='attuma'||id==='namor')traces.push([victim,'spray']);
          if((id==='attuma'||id==='namor')&&big||id==='buggy')traces.push([victim,'snare']);
          if(id==='dukchun'||id==='hooni')traces.push([actor,'vow']);
          if(id==='hooni')traces.push([actor,'attire']);
          if(id==='gamora')traces.push([victim,'splinter']);
          if(id==='schweitzer')traces.push([actor,'linkage']);
          if(id==='palpatine')traces.push([victim,'smudge']);
          if(id==='nelson')traces.push([victim,'snare']);
          if(id==='yoruichi'||id==='nelson'&&big)traces.push([victim,'seam']);
          if(id==='yuta')traces.push([actor,'attire'],[actor,'vow']);
          if(id==='galadriel')traces.push([actor,'prism']);
          if(id==='yamamoto')traces.push([victim,'splinter']);
          if(id==='doom'||id==='boba'&&big)traces.push([victim,'seam']);
          if(id==='akua')traces.push([victim,'spray']);
          if(big&&['doom','akua','shangchi'].includes(id))traces.push([victim,'snare']);
          if(id==='sabo'||id==='carol')traces.push([victim,'cinder']);
          if(id==='sabo'||id==='dpool'||big&&id==='carol')traces.push([victim,'seam']);
          if(id==='wanda')traces.push([victim,'splinter']);
          if(big&&(id==='tsunade'||id==='leorio'))traces.push([actor,'vow']);
          if(id==='unohana')traces.push([actor,'vow']);
          if(id==='tatsumaki'||id==='sera')traces.push([victim,'smudge']);
          if(big&&(id==='mantis'||id==='huatuo'))traces.push([actor,'plate']);
          if(['elssa','kurt','fern','mantis','huatuo','dooly','catwoman'].includes(id))traces.push([victim,'snare']);
          if(id==='flash'||big&&(id==='renji'||id==='fern'))traces.push([victim,'seam']);
          if(id==='donkey')traces.push([actor,'attire']);
          if(id==='madara'||big&&['law','legolas'].includes(id))traces.push([victim,'seam']);
          if(['donkey','law','legolas','tailung'].includes(id)||big&&id==='madara')traces.push([victim,'snare']);
          if(id==='woody')traces.push([victim,big?'snare':'seam']);
          if(id==='mustang')traces.push([victim,'cinder']);
          if(id==='hermione'){
            traces.push([victim,'snare']);
            if(big)traces.push([victim,'seam']);
          }
          for(const [who,slot] of traces)check(!!M.worn(v,who,slot),'남은 효과 '+slot);
          for(const who of [actor,victim]){
            const pen=cv.getContext('2d');
            pen.save();pen.translate(100-who.x*16,96-who.y*16);
            v.drawUnit(pen,who);pen.restore();
          }
          m.result='win';
          for(const [who,slot] of traces)check(!M.worn(v,who,slot),'종료 뒤 '+slot);
        }else if(extra&&!field){
          const actor=v.vu[u.id],worn=D.ultMotion.worn(v,actor);
          const expected=big||['hector','raven','chopper','gandalf'].includes(id);
          check(!!worn===expected,'일대일 남은 강화');
          const pen=cv.getContext('2d');
          pen.save();pen.translate(100-actor.x*16,96-actor.y*16);
          v.drawUnit(pen,actor);
          pen.restore();
          m.result='win';
          check(!D.ultMotion.worn(v,actor),'결투 종료');
        }
        if(inherit){inherited++;continue;}
        counts.push(hits);
        if(field)fields++;else duels++;
      }
    }
    const kept=roster.filter(o=>!(D.sk2&&D.sk2.HERO[o.id]));
    return {fields,duels,inherited,errors:D.skfx.stat.err,counts,n:kept.length,nx:kept.filter(o=>o.version==='8.7.28'||o.after).length};
  },roster);
  console.log('hits',result.counts.join(','));
  // 명부는 311명(계승까지 보는 이 295명). sk2 로 새로 설계한 영웅을 뺀 만큼 한 사람에 들판 2회 · 전당 4회 · 계승 4회씩 준다
  L.assert(roster.length===311&&roster.filter(o=>o.version==='8.7.28'||o.after).length===295,'명부 311명과 계승 295명');
  L.assert(result.fields===2*result.n&&result.duels===4*result.n&&result.inherited===4*result.nx&&!result.errors,'들판 '+result.fields+'회, 전당 양쪽 '+result.duels+'회와 계승 '+result.inherited+'회 (sk2 를 뺀 '+result.n+'명)');
};
