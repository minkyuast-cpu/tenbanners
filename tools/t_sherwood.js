// 활시위와 과녁의 빈 가운데, 같은 적일 때만 갈라지는 두 쪽을 실제 그림에서 확인한다.
'use strict';
module.exports=async(p,shot,L)=>{
  const report=await p.evaluate(()=>{
    const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});
    const W=cv.width=224,H=cv.height=164,M=DS.ultMotion.solo.robinhood,K=DS.skfx.KINDS;
    function image(draw){
      g.clearRect(0,0,W,H);g.save();draw();g.restore();
      const bytes=g.getImageData(0,0,W,H).data;
      let pixels=0,top=H,bottom=-1,red=0,core=0,above=0,below=0,left=W;
      for(let i=0;i<W*H;i++){
        const x=i%W,y=i/W|0,j=4*i;
        if(bytes[j+3]<140)continue;
        pixels++;top=Math.min(top,y);bottom=Math.max(bottom,y);left=Math.min(left,x);
        if(bytes[j]>166&&bytes[j+1]<94)red++;
        if(Math.hypot(x-152,y-84)<8)core++;
        if(bytes[j]>144&&bytes[j+1]>192&&bytes[j+2]<117){
          if(y<58)above++;
          if(y>110)below++;
        }
      }
      return {pixels,height:bottom-top+1,red,core,above,below,left};
    }
    const rows=[];
    for(const big of [false,true])for(const mode of ['full','lite','auto','calm']){
      const beats=DS.SKILLS[DS.wiUlt('robinhood',big)].beats;
      const a={big,id:1,x:9,y:4,n:0,beats,at:0},fx={a,side:1,dur:beats.at(-1)+.47};
      const v={gclk:.4*beats[0],vu:{},cam:{y:29},lite:mode==='lite',calmN:mode==='calm',lowFx:mode==='auto'};
      const paint=k=>image(()=>K[k].draw(g,fx,.35,0,v,72,86));
      const tree=paint('oakTree'),bow=paint('oakDraw');
      v.gclk=.95*beats[0];const loose=paint('oakDraw');
      a.cancel=true;
      rows.push({big,mode,tree,bow,loose,cancel:paint('oakDraw').pixels+paint('oakTree').pixels});
    }
    const sights=[false,true].map(aw=>image(()=>M.scene(g,{aw,h:.7,pulse:0,tx:152,ty:86})));
    const splits=[false,true].map(chase=>image(()=>M.draw(g,{landing:[152,84],axis:0,chase},.64,{})));
    return {rows,sights,splits};
  });
  for(const {big,mode,tree,bow,loose,cancel} of report.rows){
    const name=(big?'각성 ':'기본 ')+mode;
    L.assert(!cancel&&(mode==='full'?tree.pixels>1900:!tree.pixels),name+' 떡갈나무와 중단');
    L.assert(bow.height>=(mode==='full'?58:35)&&(mode==='calm'?bow.left===loose.left:bow.left+6<loose.left),name+' 시위를 당겼다 놓기');
  }
  const [basic,aim]=report.sights,[same,chase]=report.splits;
  L.assert(!basic.red&&aim.red>520&&!aim.core,'각성 과녁 안의 적이 보임');
  L.assert(same.above>12&&same.below>12&&!chase.above&&!chase.below,'같은 적일 때만 초록 깃이 위아래로 갈라짐');
};
