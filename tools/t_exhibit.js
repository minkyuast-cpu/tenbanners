// 한 저장으로 위인 도감, 각성 미리 보기, 기술 구경과 복귀를 잇는다.
// EXHIBIT_ALL=1 이면 열 병과의 두 모습과 실제 그림의 가장자리도 검사한다.
'use strict';
module.exports=async function(p,shot,L) {
  const ev=(f,x)=>p.evaluate(f,x), A=L.assert, wait=L.sleep;
  const tap=async sel=>{await p.locator(sel).first().tap({timeout:8000});await wait(350);};
  await ev(()=>{DS.prologueOff=true; DS.loginGate=null;});
  await tap('#btnNew');await tap('[data-c="arc"]');
  A(await ev(()=>document.querySelector('#goNew').innerText.includes('궁병')),'출발 단추에 고른 병과 표시');
  await shot('pick');
  await L.newGame(p,{cls:'arc',hero:'jumong'});await L.closeAll(p);
  await ev(()=>DS.wiDexOpen());await wait(850);
  const card='[data-wiid="jumong"]';
  const geometry=()=>ev(()=>{
    const sb=document.querySelector('.dxhall .sb'), bottom=sb.getBoundingClientRect().bottom;
    const all=[...sb.querySelectorAll('.wicard:not([hidden])')].filter(c=>c.offsetWidth>0);
    const first=all[0], art=first.querySelector('canvas');
    return [all.length,art.width,art.clientWidth,Math.floor(bottom-first.getBoundingClientRect().bottom),
      sb.scrollWidth-sb.clientWidth,Math.floor(first.getBoundingClientRect().top)];
  });
  const dims=await geometry();
  A(dims[0]===await ev(()=>DS.WI_LIST.filter(w=>w.cls==='arc').length)&&dims[1]===await ev(()=>devicePixelRatio>1?160:128)&&dims[2]>=60&&dims[3]>=-1&&dims[4]<=1,'첫 줄 크기와 아래 여백 '+JSON.stringify(dims));
  await shot('gallery');
  // 마을의 플레이 시간은 도감이 열려 있는 동안에도 흐른다.
  const save=()=>ev(()=>{const {time,...progress}=DS.G.save;return JSON.stringify(progress);});
  const before=await save();
  const form=async(aw)=>{
    const st=await ev(aw=>{
      const face=document.querySelector('.exhibit-face'), c=face.querySelector('.wipor canvas');
      return [c.width,!!face.querySelector('[data-form-wi="'+aw+'"][aria-pressed=true]'),
        face.querySelector('.form-skill').textContent.includes(DS.SKILLS[DS.wiUlt('jumong',!!aw)].name),
        face.scrollWidth-face.clientWidth,face.querySelector('[data-form-wi]').offsetHeight,
        face.querySelector('small').textContent.includes(aw?DS.WI.jumong.at:DS.WI.jumong.t)];
    },aw);
    A(st[0]===384&&st[1]&&st[2]&&st[3]<=1&&st[4]>=40&&st[5],'미리 보기 '+aw+' '+st);
  };
  await tap(card);await form(0);await shot('base');
  await tap('[data-form-wi="1"]');await form(1);await shot('awakened');
  await tap('.widet [data-show-wi]');
  A(await ev(()=>document.querySelector('.skill-room .sr-line').innerText.includes(DS.WI.jumong.sk.aw.name)),'각성 필살기로 바로 연결');
  await shot('skill');await tap('.skill-room [data-sr="close"]');await form(1);
  await tap('[data-form-wi="0"]');await form(0);
  await tap('.widet [data-show-wi]');
  A(await ev(()=>document.querySelector('.skill-room .sr-line').innerText.includes(DS.WI.jumong.sk.name)),'기본 필살기로 바로 연결');
  await tap('.skill-room [data-sr="close"]');await tap('[data-wiback]');
  const angle=Number(process.env.TURN)||0, size=p.viewportSize();
  if (angle) {
    await p.setViewportSize({width:size.height,height:size.width});
    await ev(a=>DS.upright.fake(a),angle);await wait(600);
    A(await ev(a=>DS.upright.on()===a,angle),'가로에서도 세로 유지 '+angle);
  }
  await tap('[data-wiclass="fly"]');await wait(600);await tap('.wicard:visible');
  await tap('[data-form-wi="1"]');
  A(await ev(()=>document.querySelector('.exhibit-face.lit canvas').width===384),'비병의 탈것과 각성 전신');
  await shot('mount');
  if (angle) { await p.setViewportSize(size);await ev(()=>DS.upright.fake(0));await wait(550); }
  await tap('[data-wiback]');
  A(await save()===before,'미리 보기와 필살기 구경 후 진행 그대로');
  A(await ev(()=>{
    const opt=DS.G.save.opt, cine=opt.cine, force=DS.wiCutForce;
    try {
      opt.cine='full';DS.wiCutForce=true;
      const o=DS.wiCut({wi:{id:'jumong',k:'new'}});
      return o.querySelector('.wics').textContent==='궁병 · 한국 · 삼국' &&
        o.querySelector('.wicpor canvas').width===384;
    } finally {
      DS.wiCutEnd();opt.cine=cine;DS.wiCutForce=force;
    }
  }),'처음 만난 주몽의 전신과 출신 시대');
  if(!process.env.EXHIBIT_ALL)return;
  const n=await ev(()=>{
    const seen=new Set();
    for(const w of DS.WI_LIST)for(const aw of [false,true]){
      const name=DS.wiDressAdd(DS.dressName(DS.lookName(w.cls,6),{x:w.look.sx==='f'?'f':'m'}),w.id,aw);
      const c=DS.heroPlate(name,384), width=c.width;
      const pixels=c.getContext('2d').getImageData(0,0,width,width).data;
      let own=0,k=0;
      for(let y=0,i=0;y<width;y++)for(let x=0;x<width;x++,i+=4){
        if(pixels[i+3]<160)continue;
        if(!x||!y||x===width-1||y===width-1)throw Error(name+' 그림이 바깥에 닿음');
        own++;
        k=(Math.imul(k,31)+pixels[i]+pixels[i+1]*3+pixels[i+2]*7+i)|0;
      }
      if(width!==384||own<2000||seen.has(k))throw Error(name+' 그림 누락 또는 중복');
      seen.add(k);
      c.width=0;
    }
    return seen.size;
  });
  A(n===await ev(()=>2*DS.WI_LIST.length),'기본과 각성 전신 '+n+'장');
};
