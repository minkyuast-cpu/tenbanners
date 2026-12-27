// 두 개의 격리된 저장과 실제 전당 전송 경로를 잇는다. 전당 문서는 두 창 안에만 있다.
'use strict';
module.exports=async(p,shot,L)=>{
  const ctx=await p.context().browser().newContext({viewport:p.viewportSize(),hasTouch:true,isMobile:true});
  const b=await ctx.newPage(),errors=[];
  b.on('pageerror',e=>errors.push(e.message));
  await b.goto(p.url());
  async function setup(page,uid,al,x,other){
    await L.newGame(page,{cls:'inf',plain:true,name:'등불'});await L.closeAll(page);
    await page.exposeFunction('postRow',v=>other.evaluate(v=>{if(window.takeRow)takeRow(v);},v));
    await page.evaluate(({uid,al,x})=>{
      const D=DS,R=D.sunRaid,s=D.G.save;
      D.G.quiet=true;D.hallMock({me:uid,docs:{}});
      const h=s.chars[s.hero];h.L=h.ps.L=95;D.pSync(s);
      s.hall={v:1,c:D.hallSnap(s,'h')};s.hall.c.ul='ux_riposte';
      const docs=window.docs={[uid]:{v:1,al,c:s.hall.c}},subs=new Set();
      window.now=R.first+R.day+R.intro+1000;D.sunNet.now=()=>now;
      const doc=id=>({id,exists:!!docs[id],data:()=>docs[id]});
      const snapshot=()=>({docs:Object.keys(docs).map(doc)});
      window.refresh=()=>subs.forEach(f=>f(snapshot()));
      window.takeRow=({id,d})=>{docs[id]=d;refresh();};
      const db={doc:path=>path.split('/')[1],collection:()=>({where:()=>({
        get:async()=>snapshot(),onSnapshot(opt,cb,err){subs.add(cb);cb(snapshot());return ()=>subs.delete(cb);}
      })}),runTransaction:async fn=>{
        const result=await fn({get:async id=>doc(id),update(id,data){
          if(id!==uid)throw Error('다른 참가자 문서 쓰기');
          Object.assign(docs[id],data);
        }});
        refresh();await postRow({id:uid,d:docs[uid]});return result;
      }};
      const spawn=R.spawn,field=R.field,handle=D.View.prototype.handle;
      R.spawn=(day,t)=>({...spawn(day,t),x,y:6});
      window.labels=[];window.cues=[];
      R.field=cv=>{
        const board=field(cv),paint=board.paint,g=cv.getContext('2d'),fill=g.fillText;
        g.fillText=function(msg,x,y){labels.push([msg,x,y]);return fill.apply(this,arguments);};
        board.paint=a=>{window.frameNow=a;labels=[];paint(a);};return board;
      };
      D.View.prototype.handle=function(es){
        es.forEach(e=>{if(e.t==='skill'||e.t==='beat')cues.push(e.t+' '+e.sk);});
        return handle.apply(this,arguments);
      };
      D.OnlineBE={ts:()=>null};D.Online={st:'ready',uid,db};D.hallOpen();
    },{uid,al,x});
  }
  const tap=async(page,q)=>page.locator(q).last().tap({timeout:6500});
  const wait=(page,f)=>page.waitForFunction(f,null,{timeout:9500});
  async function join(page){
    await tap(page,'.hallov .sr-entry');await tap(page,'[data-join]');
    await wait(page,()=>window.frameNow&&frameNow.battle);
  }
  await Promise.all([setup(p,'alpha','하늘',7,b),setup(b,'bravo','바다',3,p)]);
  await join(p);await join(b);
  await wait(p,()=>frameNow.peers.length===1);
  const name=await p.evaluate(()=>labels.filter(x=>x[0]==='바다의'||x[0]==='등불'));
  L.assert(name.length===2&&name[0][0]==='바다의'&&name[0][2]<name[1][2],'지휘관 아래 같은 이름의 영웅 '+JSON.stringify(name));
  const own=()=>p.evaluate(()=>JSON.stringify([frameNow.fight.pack(),frameNow.u.dmg,frameNow.u.hp]));
  const start=await own();
  await tap(b,'[data-sun-skill="xinf_aegis"]');
  await wait(p,()=>cues.includes('skill xinf_aegis'));
  L.assert(await p.evaluate(()=>labels.some(l=>l[0]==='불괴의 방진')&&!docs.bravo.lv.sun.dmg),'피해가 없는 동료 방진의 실제 연출과 이름');
  await shot('shield');
  await p.evaluate(()=>{refresh();refresh();refresh();});
  await L.sleep(280);
  L.assert(await p.evaluate(()=>cues.filter(s=>s==='skill xinf_aegis').length===1)&&start===await own(),'중복 수신에도 한 번만, 내 수치 그대로');
  const advance=async n=>{
    await Promise.all([p,b].map(page=>page.evaluate(n=>{window.now=DS.sunRaid.first+DS.sunRaid.day+DS.sunRaid.intro+n;},n)));
    await L.sleep(170);
  };
  await advance(1950);
  await b.evaluate(()=>{frameNow.fight.me.uc=100;frameNow.fight.me.gauge=100;});
  await tap(b,'[data-sun-ult]');
  await wait(p,()=>cues.includes('skill ux_riposte'));
  await advance(2140);await shot('ultimate');
  L.assert(await p.evaluate(()=>labels.some(l=>l[0]==='강철 회오리')&&frameNow.p&&frameNow.p.hit>frameNow.time),'동료 필살기와 보스 장판 함께 표시');
  await advance(2570);await advance(3010);
  L.assert(await p.evaluate(()=>frameNow.u.dmg===0&&cues.filter(s=>s==='skill ux_riposte').length===1&&!DS.skfx.stat.err),'동료 필살기가 내 피해로 잡히지 않음');
  await tap(p,'.sr-room [data-close]');await L.sleep(400);await p.evaluate(()=>{window.frameNow=null;});
  await join(p);await L.sleep(400);
  L.assert(await p.evaluate(()=>cues.filter(s=>s==='skill ux_riposte').length===1),'재입장 시 지난 시전 반복 없음');
  L.assert(!errors.length,'상대 화면 오류 없음 '+JSON.stringify(errors));
  await ctx.close();
};
