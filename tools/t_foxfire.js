// 작은 부채로 돌아가거나 각성 여우 탈과 마지막 여우불이 빠지면 잡는다.
'use strict';
module.exports=async(p,shot,L)=>{
  const report=await p.evaluate(()=>{
    const c=document.createElement('canvas'),W=c.width=204,H=c.height=168,g=c.getContext('2d',{willReadFrequently:true});
    const row=[];
    // 한 송이에 한 덩어리로 보이는 색만 세고 경계의 작은 점은 뺀다.
    function pieces(key,a,V,f,color){
      g.clearRect(0,0,W,H);
      DS.skfx.KINDS[key].draw(g,{a,big:a.big,dur:a.end+.1},f,0,V,102,90);
      const data=g.getImageData(0,0,W,H).data,mask=new Uint8Array(W*H);
      let left=W,right=-1,n=0;
      for(let i=0;i<mask.length;i++){
        if(data[i*4+3]<200||!color(data[i*4],data[i*4+1],data[i*4+2],i%W,i/W|0))continue;
        mask[i]=1;left=Math.min(left,i%W);right=Math.max(right,i%W);
      }
      for(let i=0;i<mask.length;i++)if(mask[i]){
        const todo=[i];mask[i]=0;let count=0;
        while(todo.length){
          const j=todo.pop();count++;
          for(const k of [j-1,j+1,j-W,j+W])if(mask[k]){mask[k]=0;todo.push(k);}
        }
        if(count>5)n++;
      }
      return {n,width:Math.max(0,right-left+1)};
    }
    for(const big of [false,true])for(const mode of ['full','short','calm','auto','lite']){
      const a={big,n:2,at:.3,end:DS.SKILLS[DS.wiUlt('gumiho',big)].beats.at(-1)};
      const V={H:mode==='short'?104:122,k:1,calmN:mode==='calm',lowFx:mode==='auto',lite:mode==='lite',gclk:.4};
      const red=(r,g,b)=>r>185&&g<110&&b<130;
      const tails=pieces('foxFan',a,V,.55,red);
      const eyes=pieces('foxGather',a,V,.55,(r,g,b,x,y)=>r<130&&g>220&&b>225&&y<58);
      // 파란 테는 흰 심지 양편으로 갈라져 보인다. 가운데 구슬의 반짝임을 빼고 심지를 센다.
      const fire=pieces('foxWake',a,V,.53,(r,g,b,x,y)=>r>180&&g>223&&b>175&&(Math.abs(x-102)>6||y<75||y>95));
      const crop=mode==='short'&&['foxFan','foxGather','foxWake'].some(key=>pieces(key,a,V,.55,(r,g,b,x,y)=>y<28||y>131).n);
      a.cancel=true;
      const cancel=pieces('foxFan',a,V,.55,()=>true);
      row.push({big,mode,tails,eyes,fire,cancel,crop});
    }
    return row;
  });
  console.log(JSON.stringify(report));
  for(const {big,mode,tails,eyes,fire,cancel,crop} of report){
    const full=mode==='full'||mode==='short',name=(big?'각성 ':'기본 ')+mode;
    if(mode==='short')L.assert(!crop,name+' 짧은 도감 안에 귀와 여우불');
    L.assert(tails.n===9&&tails.width>=(big?138:113)*(full?1:.68),name+' 아홉 꼬리');
    L.assert(eyes.n===(big?2:0),name+' 구슬 위의 두 눈');
    L.assert(fire.n===(full?9:4)&&cancel.n===0,name+' 여우불과 중단');
  }
};
