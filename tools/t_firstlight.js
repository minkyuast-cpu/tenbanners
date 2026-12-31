// 전송을 중간에 세워 본다. 파일을 다 받은 뒤 로딩 화면을 흉내 내면 빈 화면을 잡지 못한다.
'use strict';
const fs = require('fs'), http = require('http');
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = f => page.evaluate(f);
  // 한 파일로 도착하는 단독판을 중간에 멈춘다. 웹판의 분할 전송은 t_webpacks에서 검사한다.
  const html = fs.readFileSync(page.url().startsWith('file:') ? require('url').fileURLToPath(page.url()) :
    require('path').resolve(__dirname, '../../dist/test.html'));
  const first = 16 * 1024, middle = html.indexOf(Buffer.from('data:image/webp;base64,')) + 8192;
  A(middle > first && middle < html.length - first, '글꼴 뒤에 그림이 있다');
  let stream, loads = 0;
  const read = () => ev(() => {
    const road = document.querySelector('#firstLight [role=progressbar]');
    const pct = +road.getAttribute('aria-valuenow');
    return {pct, match: road.firstElementChild.style.width === pct+'%' &&
      document.querySelector('.fl-count').textContent === pct+'%'};
  });
  const stopAt = html.indexOf(Buffer.from('</script>'),html.lastIndexOf(Buffer.from('.advance(9'),html.lastIndexOf(Buffer.from('.advance(97)'))-1))+9;
  const server = http.createServer((req, res) => {
    if (req.url === '/short') {
      res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});
      return res.end(html.subarray(0,stopAt));
    }
    if (req.url === '/launch-sw.js' || req.url === '/firebase-config.js') {
      res.writeHead(200, {'Content-Type':'text/javascript'});
      return res.end(fs.readFileSync(require('path').join(__dirname,'..','web_assets',req.url.slice(1))));
    }
    if (req.url !== '/') return res.writeHead(404).end();
    res.writeHead(200, {'Content-Type':'text/html; charset=utf-8','Content-Length':html.length,'Cache-Control':'no-store'});
    if (++loads > 1) return res.end(html);
    stream = res;
    res.write(html.subarray(0,first));
  });
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  try {
    const url = 'http://127.0.0.1:' + server.address().port + '/';
    await page.goto(url,{waitUntil:'commit'});
    await page.waitForSelector('#firstLight .fl-road .now');
    A(await ev(() => {
      const el=document.querySelector('#firstLight'), r=el.querySelector('svg').getBoundingClientRect();
      return !window.DS && el.innerText.includes('글꼴') && r.width>120 && r.height>60 &&
        el.scrollWidth<=innerWidth && el.querySelector('.fl-help').hidden;
    }), '처음 16KB만 와도 첫 그림과 진행 표시가 나온다');
    const initial = await read();
    A(initial.pct === 1 && initial.match, '첫 진행률');
    await shot('start',{loading:true});
    stream.write(html.subarray(first,middle));
    await page.waitForFunction(() => document.querySelector('#firstLight').innerText.includes('그림'));
    await page.emulateMedia({reducedMotion:'reduce'});
    A(await ev(() => !document.querySelector('#app') && !document.getElementById('firstLight').getAnimations({subtree:true}).length),
      '그림 파일을 받는 동안 움직임 줄이기가 적용된다');
    // 서로 다른 전송 위치에 멈춘 채 숫자와 막대를 읽는다. 글꼴을 다 받기 전과 저장을 기다릴 때도 시간이 숫자를 밀지 않는다.
    let offset = middle, prev = (await read()).pct;
    for (const goal of [14, 48, 73, 89]) {
      let end = -1;
      for (let pct=goal; pct<=goal+3 && end<0; pct++)
        end = html.indexOf(Buffer.from('.advance('+pct+')'),offset);
      const stop = html.indexOf(Buffer.from('</script>'),end)+9;
      A(end > offset && stop < html.length-first,'전송 지점 '+goal);
      stream.write(html.subarray(offset,stop));offset=stop;
      await page.waitForFunction(p => +document.querySelector('.fl-road').getAttribute('aria-valuenow') >= p, goal);
      const state=await read();
      A(state.match && state.pct>prev && state.pct<98,'진행률과 막대 '+state.pct);
      if(goal===73){
        await shot('game',{loading:true});
        await L.sleep(450);
        A((await read()).pct===state.pct && !await page.$('#btnNew'),'도착하지 않은 구간은 기다린다');
      }
      prev=state.pct;
    }
    stream.write(html.subarray(offset,html.length-first));
    await page.waitForFunction(() => document.querySelector('#firstLight').innerText.includes('게임을'));
    await page.emulateMedia({reducedMotion:'no-preference'});
    await L.sleep(1550);
    stream.end(html.subarray(html.length-first));
    await page.waitForSelector('#btnNew');
    A(await ev(() => !document.querySelector('#firstLight, #s-title.tin')), '기다린 뒤에는 제목 연출로 조작을 막지 않는다');
    await page.tap('#btnNew'); await page.waitForSelector('#goNew'); await page.evaluate(() => { DS.startDrawOff = true; });
    // 단독판이 데이터를 넘겨 주기 전까지는 로딩 상태를 유지한다.
    await page.addInitScript(() => {
      if (sessionStorage.getItem('retry')) return;
      sessionStorage.setItem('retry','1');
      window.claude={hot:{ready(fn){ window.resumeTitle=fn; }}};
    });
    await page.reload();
    A(await ev(() => !!window.resumeTitle && document.querySelector('#firstLight').innerText.includes('저장 기록') && !document.querySelector('#btnNew')), '단독판의 준비 신호를 기다린다');
    await page.waitForSelector('#firstLight button',{timeout:22000});
    A(await ev(() => {
      const b=document.querySelector('#firstLight button'), r=b.getBoundingClientRect();
      return r.height>=44 && r.bottom<=innerHeight && document.elementFromPoint(r.left+r.width/2,r.top+15)===b;
    }), '오래 멈추면 새로 불러올 수 있다');
    const stalled=await read();
    A(stalled.match && stalled.pct===98,'저장 대기 중에 완료로 보이지 않는다');
    await shot('retry');
    await page.tap('#firstLight button');
    await page.waitForSelector('#btnNew');
    A(loads===3 && await ev(() => !document.getElementById('firstLight') && document.querySelectorAll('#btnNew').length===1), '다시 한 번 열고 첫 화면으로 돌아온다');
    await page.goto(url+'short');
    A(await ev(() => typeof DS.boot==='function' && !document.querySelector('#btnNew') &&
      !document.querySelector('#firstLight').loaded && +document.querySelector('.fl-road').getAttribute('aria-valuenow')<97),
      '게임 파일이 도중에 끊기면 시작하지 않는다');
  } finally {
    if(stream) stream.destroy();
    server.close();
  }
};
