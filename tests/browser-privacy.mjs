import {chromium} from "playwright";
import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {readFile} from "node:fs/promises";
const port=18796,base="http://127.0.0.1:"+port;
const server=spawn("python3",["-m","http.server",String(port),"--bind","127.0.0.1"],{stdio:"ignore"});
let browser;
try {
  for(let i=0;i<100;i++){try{if((await fetch(base)).ok)break}catch{}await new Promise(r=>setTimeout(r,50))}
  browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
  const page=await browser.newPage({viewport:{width:390,height:844},acceptDownloads:true,serviceWorkers:"block"});
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.route("**/*",r=>r.request().url().startsWith(base)||r.request().url().startsWith("blob:")?r.continue():r.abort());
  await page.goto(base+"/index.html?category=abc");
  await page.waitForFunction(()=>document.getElementById("categories").querySelector("[data-category-btn=abc]"));
  assert.equal(await page.locator("#ageMode").inputValue(),"2-3");
  assert.equal(await page.locator('[data-category-btn="abc"]').isVisible(),false);
  assert.equal(await page.locator("#cards-abc").count(),0);
  await page.locator('[data-age="3-5"]').click();
  await page.locator('[data-category-btn="abc"]').click();
  assert.ok(await page.locator("#cards-abc .tile").count()>0);
  await page.locator('[data-age="2-3"]').click();
  assert.equal(await page.locator("#cards-abc").count(),0);
  assert.equal(await page.locator('[data-category-btn="abc"]').isVisible(),false);
  page.on("dialog",d=>d.accept());
  const downloaded=page.waitForEvent("download");
  await page.locator("#backupExport").click();
  const backup=JSON.parse(await readFile(await (await downloaded).path(),"utf8"));
  assert.deepEqual(backup,{app:"FirstStep96",version:2,lang:"en",age:"2-3"});
  await page.locator("#backupImport").setInputFiles({name:"tampered.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify({...backup,age:"3-5",childName:"synthetic"}))});
  await page.waitForFunction(()=>document.getElementById("backupStatus").textContent.includes("not a FirstStep96"));
  assert.equal(await page.locator("#ageMode").inputValue(),"2-3");
  assert.deepEqual(errors,[]);
  console.log("PASS browser deep-link restriction, age switch, minimal backup, tampered-file rejection");
}finally{if(browser)await browser.close();server.kill()}
