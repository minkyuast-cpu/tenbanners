// 실제 게임을 멈추지 않고 별도 창의 작은 캔버스에서 덧그림만 살핀다.
module.exports=async function(page,shot,L) {
  var demo=await page.context().newPage();
  await demo.evaluate(function(){
    window.DS={View:function(){},G:{},fxLite:function(){return false;}};
    DS.View.prototype.drawAmbient=DS.View.prototype.drawWater=function(){};
  });
  for (var file of ['landlight','waterlight']) await demo.addScriptTag({path:require('path').join(__dirname,'../src',file+'.js')});
  var result=await demo.evaluate(function(){
    var v=DS.G.view=new DS.View(),c=document.createElement('canvas'); c.width=320;c.height=320;
    var g=c.getContext('2d'),blank=c.toDataURL();
    Object.assign(v,{W:320,H:320,k:1,mw:20,mh:20,cam:{x:0,y:0},theme:'grass',map:{rows:Array(20).fill('...f.....rf..f..M...')},sim:{mode:'zone'},wet:new Uint8Array(400).fill(1),wetN:400,lavaN:0});
    function draw(t,water){c.width=320;v.time=t;if(water)v.drawWater(g);else v.drawAmbient(g);return c.toDataURL();}
    var a=draw(1),b=draw(1,true),out={land:a!==blank&&a!==draw(4),water:b!==blank&&b!==draw(4,true)};
    v.calmN=true;out.calm=draw(1)===draw(6)&&draw(1,true)===draw(6,true);
    v.calmN=false;v.sel='a';v.vu={a:{u:{},x:2,y:3,dying:-1}};draw(8);v.vu.a.x+=.6;draw(8.1);
    out.steps=v._trail.list.length===1;draw(10);out.cleanup=!v._trail.list.length;
    v.lowFx=true;out.lite=draw(4)===blank&&draw(4,true)===blank;
    v.lowFx=false;DS.G.view=null;out.other=draw(4)===blank&&draw(4,true)===blank;
    return out;
  });
  await demo.close();
  Object.keys(result).forEach(function(k){L.assert(result[k],k);});
};
