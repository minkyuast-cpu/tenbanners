// 전송을 중간에 세워 본다. 파일을 다 받은 뒤 로딩 화면을 흉내 내면 빈 화면을 잡지 못한다.
'use strict';
const fs = require('fs'), http = require('http');
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = f => page.evaluate(f);
  const html = fs.readFileSync(process.env.PAGE || require('url').fileURLToPath(page.url()));
  const first = 16 * 1024, middle = html.indexOf(Buffer.from('data:image/webp;base64,')) + 8192;
  A(middle > first && middle < html.length - first, '글꼴 뒤에 그림이 있다');
  let stream, loads = 0;
  const server = http.createServer((req, res) => {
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
    await shot('start');
    stream.write(html.subarray(first,middle));
    await page.waitForFunction(() => document.querySelector('#firstLight').innerText.includes('그림'));
    await page.emulateMedia({reducedMotion:'reduce'});
    A(await ev(() => !document.querySelector('#app') && !document.getElementById('firstLight').getAnimations({subtree:true}).length),
      '그림 파일을 받는 동안 움직임 줄이기가 적용된다');
    stream.write(html.subarray(middle,html.length-first));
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
    await shot('retry');
    await page.tap('#firstLight button');
    await page.waitForSelector('#btnNew');
    A(loads===3 && await ev(() => !document.getElementById('firstLight') && document.querySelectorAll('#btnNew').length===1), '다시 한 번 열고 첫 화면으로 돌아온다');
  } finally {
    if(stream) stream.destroy();
    server.close();
  }
};
