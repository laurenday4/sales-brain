// Clicks through the demo and checks for console errors and outside network calls.
const {chromium}=require('playwright');const path=require('path');
const PAGE='file://'+path.join(path.resolve(__dirname,'..'),'index.html');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext()).newPage();
  const errs=[],reqs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  p.on('request',r=>{const u=r.url();if(!u.startsWith('file:')&&!u.includes('fonts.g'))reqs.push(u)});
  await p.goto(PAGE);await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(500);
  const counts=await p.textContent('#counts');
  await p.click('details[data-id="granola-demo-001"] > summary .co');await p.click('details[data-id="granola-demo-001"] [data-a=save]');await p.waitForTimeout(1200);
  const pushed=await p.textContent('details[data-id="granola-demo-001"] .status');
  await p.click('details[data-id="fathom-demo-002"] > summary .co');await p.fill('#ask-fathom-demo-002','shorter');await p.click('details[data-id="fathom-demo-002"] [data-a=ask]');await p.waitForTimeout(1200);
  const rew=await p.textContent('details[data-id="fathom-demo-002"] .status');
  await p.click('details[data-id="fathom-demo-002"] [data-a=undo]');await p.waitForTimeout(300);
  await p.click('details[data-id="granola-demo-003"] summary [data-a=skip]');await p.waitForTimeout(400);
  const toast=await p.textContent('#toastMsg');await p.click('#toastUndo');await p.waitForTimeout(400);
  await p.click('#checkSent');await p.waitForTimeout(1200);const sub=await p.textContent('#sub');
  console.log(JSON.stringify({counts,pushed,rew,toast,sub,errs,reqs},null,1));
  await b.close();if(errs.length||reqs.length)process.exit(1)})();
