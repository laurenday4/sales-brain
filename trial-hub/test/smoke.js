const {chromium}=require('playwright');
const path=require('path');const ROOT=path.resolve(__dirname,'..');const PAGE='file://'+path.join(ROOT,'index.html');const SHOTS=require('fs').mkdtempSync(path.join(require('os').tmpdir(),'trialhub-smoke-'));
(async()=>{
  const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:900},deviceScaleFactor:2});const p=await ctx.newPage();
  const errs=[];p.on('pageerror',e=>errs.push('pageerror: '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
  const reqs=[];p.on('request',r=>{const u=r.url();if(!u.startsWith('file:')&&!u.includes('fonts.g'))reqs.push(u)});
  await p.goto(PAGE);await p.waitForTimeout(600);
  const shot=async n=>p.screenshot({path:path.join(SHOTS,n+'.png'),fullPage:false});
  const out={};
  for(const tab of ['prio','todo','trial','validation','closing','inbound','opps','updates']){
    await p.click(`.tab[data-tab=${tab}]`);await p.waitForTimeout(200);
    out[tab]={count:await p.textContent(`#n-${tab}`),rows:await p.locator('#view .row, #view .it, #view .co-row, #view .uper').count()};
    if(['prio','todo','trial','opps','updates'].includes(tab))await shot(tab);
  }
  out.strip=(await p.textContent('#strip')).replace(/\s+/g,' ').trim();
  // open a live trial
  await p.click('.tab[data-tab=trial]');await p.click('.row[data-id="D-1001"] .sum');await p.waitForTimeout(200);await shot('trial-detail');
  // add a to-do on that deal
  await p.fill('#todo-D-1001','Share coverage report');await p.press('#todo-D-1001','Enter');await p.waitForTimeout(300);
  out.todoAdded=await p.locator('text=Share coverage report').count();
  // follow-up editor on Ostara (validation tab)
  await p.click('.tab[data-tab=validation]');await p.click('.row[data-id="D-1004"] .sum');await p.waitForTimeout(200);
  out.followupEditor=await p.locator('[data-fubody]').count();await shot('followup');
  await p.click('[data-redraft]').catch(()=>{});
  // stage move with size estimate (opps)
  await p.click('.tab[data-tab=opps]');await p.waitForTimeout(200);
  out.moveRows=await p.locator('[data-advice]').count();
  await p.click('[data-advice]');await p.waitForTimeout(900);
  out.afterMove=await p.textContent('#view');out.afterMove=out.afterMove.includes('Simulated CRM update')||out.afterMove.includes('Every deal is in the right stage');
  // close-lost flow on the close-out row
  await p.click('.co-row [data-closelost]');await p.waitForTimeout(200);
  await p.selectOption('select[name=tier1]','No decision');await p.waitForTimeout(150);
  await p.selectOption('select[name=tier2]','Went dark');await p.waitForTimeout(150);
  await p.fill('input[name=ghost]','whole company');await p.press('input[name=ghost]','Tab');await p.selectOption('select[name=reengage]','Yes');await p.waitForTimeout(150);
  await p.fill('input[name=rdate]','2027-06-01');await shot('close-lost');
  await p.click('[data-lostform] button[type=submit]');await p.waitForTimeout(900);
  out.reengageRows=await p.locator('tr[data-re]').count();
  // refresh + link intercept
  await p.click('#refreshBtn');await p.waitForTimeout(1500);out.sync=await p.textContent('#syncLine');
  await p.click('.tab[data-tab=prio]');
  // persistence across reload, then reset
  await p.reload();await p.waitForTimeout(500);out.persistedReengage=(await p.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('trialhub-demo-v1')).reengage).length));
  await p.click('#demoReset');await p.click('#demoReset');await p.waitForTimeout(700);
  out.afterReset=(await p.evaluate(()=>localStorage.getItem('trialhub-demo-v1')))===null?'cleared':'seeded-again';
  // mobile
  const m=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});m.on('pageerror',e=>errs.push('mobile: '+e.message));
  await m.goto(PAGE);await m.waitForTimeout(500);await m.screenshot({path:path.join(SHOTS,'mobile.png')});
  console.log(JSON.stringify({out,errs,external_requests:reqs},null,1));await b.close()})();
