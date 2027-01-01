// 단독판 시험 창에서 시작해 별도 주소에 웹판을 띄운다. 실제 로그인·우편·서버 저장은 쓰지 않는다.
// node build.js && TARGET=web node build.js 후 tools/shot.js 로 실행한다.
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), crypto = require('crypto');
module.exports = async function(page, shot, L) {
  const A = L.assert, root = path.resolve(__dirname,'../../dist/web');
  const read = name => fs.readFileSync(path.join(root,name));
  const html = read('index.html').toString().replace(/<link rel="preload" [^>]*>|<script src="https:[^"]+"><\/script>/g,'');
  const version = /<!--tb-release:([\d.]+):/.exec(html)[1], base = version.split('.').map(Number);
  const refs = Array.from(html.matchAll(/"(packs\/[\w.]+)" integrity="sha256-([^"]+)"/g));
  const files = new Map();
  for (const [,file,digest] of refs) {
    const body = read(file);
    if (crypto.createHash('sha256').update(body).digest('base64') !== digest) throw Error(file);
    files.set(file,body);
  }
  A(files.size===refs.length && files.size>2 && html.length<100000,'작은 시작 문서와 파일별 무결성');
  const [tag, note] = refs.find(m => m[1].startsWith('packs/notes.'));
  function edition(n) {
    const v = [base[0],base[1],base[2]+n].join('.');
    const body = Buffer.from(files.get(note).toString().replace("DS.VERSION = '"+version+"'", "DS.VERSION = '"+v+"'"));
    const digest = crypto.createHash('sha256').update(body).digest();
    const name = 'packs/notes.' + digest.toString('hex').slice(0,20) + '.js';
    const link = '"'+name+'" integrity="sha256-'+digest.toString('base64')+'"';
    return {v, name, body, html:html.replace(tag,link).replace('tb-release:'+version+':','tb-release:'+v+':')};
  }
  const current = edition(0), next = edition(1), last = edition(2);
  let live = current, fault = '', requests = [], clock = 0, online = 0, hold, send;
  const server = http.createServer((req,res) => {
    const file = req.url.slice('/tenbanners/'.length);
    if (file==='park') return res.writeHead(200,{'Content-Type':'text/html'}).end('<title>test</title>');
    if (file.startsWith('manifest.webmanifest?clock=')) clock++;
    if (file === 'firebase-config.js') online++;
    const start = !file || file==='index.html', pkg = file.startsWith('packs/');
    let body;
    if (start) body = fault==='short' ? live.html.slice(0,-80) : live.html;
    else if (pkg) {
      requests.push(file);
      if (file===live.name && fault==='missing') return res.writeHead(404).end();
      body = file===live.name ? fault==='corrupt' ? '/* invalid */' : live.body : files.get(file);
    } else if (file==='launch-sw.js') body=read(file);
    else if (file==='firebase-config.js') body='';
    else if (file.startsWith('manifest.webmanifest')) body=read('manifest.webmanifest');
    if (body==null) return res.writeHead(404).end();
    res.writeHead(200,{'Content-Type': (start?'text/html':file.endsWith('.css')?'text/css':file.endsWith('.js')?'text/javascript':'application/manifest+json')+'; charset=utf-8',
      'Cache-Control': pkg && !fault ? 'max-age=600' : 'no-store'});
    if (file===hold) send=()=>res.end(body);
    else res.end(body);
  });
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  const url = 'http://127.0.0.1:'+server.address().port+'/tenbanners/';
  const ctx=page.context(), dev=await ctx.newCDPSession(page);
  async function load(path, expected) {
    requests=[];
    await page.goto(url+path,{waitUntil:'commit'});
    if (hold) {
      try {
        await page.waitForFunction(update=>{
          const el=document.querySelector('#firstLight');
          return el && (update ? el.innerText.includes('새 파일 1개') : el.parts>0);
        },live===next);
        const state=await page.evaluate(()=>[+document.querySelector('.fl-road').getAttribute('aria-valuenow'),
          !!document.querySelector('#btnNew'),document.querySelector('#firstLight').loaded]);
        A(state[0]>=1 && state[0]<97 && !state[1] && !state[2], '전송 중에 진행률이 보이고 게임은 대기 '+state[0]);
        await shot(live===next?'updating':'loading',{loading:true});
      } finally {
        hold=null;
        if (send) send();
        send=null;
      }
    }
    await page.waitForSelector('#btnNew',{timeout:12000});
    A(await page.evaluate(async()=>{
      const list=['400 14px "TB Body B"','600 14px "TB Body B"','600 16px "TB Title B"'];
      const sets=await Promise.all(list.map(font=>document.fonts.load(font,'게임')));
      await document.fonts.ready;
      return sets.every(faces=>faces.length>0&&faces.every(f=>f.status==='loaded'));
    }), '다운로드 후 게임 글꼴 표시');
    A(await page.evaluate(v=>DS.VERSION===v && !document.querySelector('#firstLight') &&
      !!DS.OnlineBE && DS.WI_LIST.length===390 && DS.blUrl(DS.BLN[0].replace(/_/g,'-')).length>0,expected.v), '열린 판 '+expected.v);
  }
  const keys=()=>page.evaluate(async()=> (await (await caches.open('tenbanners-packs-v1:/tenbanners/')).keys()).map(k=>k.url));
  try {
    hold=refs.find(m=>m[1].startsWith('packs/game.'))[1];
    await load('',current);
    await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
    A(await page.evaluate(()=>DS.BLN.length>0 && DS.BLN.every(n=>DS.blUrl(n.replace(/_/g,'-')).startsWith('data:image/webp;base64,'))), '모든 그림 이름과 내려받은 원본 연결');
    const saved = await keys();
    A(requests.length===files.size && saved.length===files.size+1, '첫 저장 때 중복 다운로드 없음 '+requests.length);
    A(saved.every(x=>x===url || x.startsWith(url+'packs/')), '게임 파일만 보관');
    await dev.send('Network.clearBrowserCache');
    await load('index.html',current);
    A(!requests.length, '일반 HTTP 캐시를 비워도 같은 판은 게임 파일 0개');
    await page.evaluate(()=>fetch('manifest.webmanifest?clock=1',{method:'HEAD',cache:'no-store'}));
    A(clock===1 && online>=2, '레이드 시계와 온라인 설정은 계속 서버에서 읽는다');
    await L.newGame(page,{cls:'inf',name:'바람'});
    // 8.9.14: 모두에게 가는 우편(새해 선물)이 살아 있으면 다음에 열 때 편지가 더해져 저장이 달라진다. 이미 받은 것으로 두고 대조한다.
    await page.evaluate(()=>{const s=DS.G.save;s.gotMail=(s.gotMail||[]).concat(DS.GIFT_MAIL.filter(g=>g.all).map(g=>g.id));DS.ui.persist();});
    // 실제 탭을 닫을 때의 마지막 자동 저장(위치·시간)까지 마친 다음부터 바이트 단위로 대조한다.
    await page.goto(url+'park');
    const save=await page.evaluate(()=>localStorage.getItem('tenbanners_v5'));
    A(!!save,'새 저장 만들기');
    live=next;
    for (fault of ['short','missing','corrupt']) {
      await load('',current);
      A(requests.length===(fault==='short'?0:1) && requests.every(n=>n===next.name),'불완전한 업데이트 보류 '+fault);
      A(await page.evaluate(s=>localStorage.getItem('tenbanners_v5')===s,save),'원래 저장 보존');
    }
    await ctx.setOffline(true);
    await load('',current);
    await page.tap('#btnCont');
    await page.waitForFunction(()=>DS.G.save && DS.G.sim && DS.G.save.name==='바람');
    await L.closeAll(page);
    await shot('offline');
    A(!requests.length,'연결이 끊겨도 이전 판으로 이어하기');
    await ctx.setOffline(false);
    fault='';
    hold=next.name;
    await load('',next);
    A(requests.length===1 && requests[0]===next.name,'바뀐 파일 하나만 받고 새 판으로 전환');
    live=current;
    await load('',next);
    A(!requests.length,'뒤늦게 온 옛 판으로 내려가지 않는다');
    live=last;
    await load('',last);
    const after = await keys();
    A(!after.includes(url+note) && after.includes(url+next.name) && after.includes(url+last.name), '지나간 파일 정리, 직전 판 보존');
    await dev.send('Network.clearBrowserCache');
    await ctx.setOffline(true);
    await load('index.html',last);
    A(!requests.length && await page.locator('#btnCont').count()===1,'새 판도 오프라인 이어하기');
  } finally {
    await ctx.setOffline(false);
    await dev.detach();
    server.close();
    if (server.closeAllConnections) server.closeAllConnections();
  }
};
