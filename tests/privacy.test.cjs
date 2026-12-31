const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),p=require("../privacy-guard.js");
test("child age restriction cannot be broadened by an invalid selection",()=>{assert.equal(p.categoriesForAge("2-3").length,12);assert.equal(p.categoriesForAge("3-5").length,21);assert.equal(p.categoryAllowed("2-3","abc"),false);assert.equal(p.categoryAllowed("__proto__","animals"),false);assert.equal(p.language("constructor"),null);});
test("new backup has only age and language; legacy preferences only",()=>{const b=p.makeBackup("ur","2-3");assert.deepEqual(Object.keys(b).sort(),["age","app","lang","version"]);assert.deepEqual(p.parseBackup(JSON.stringify(b)),{age:"2-3",lang:"ur"});assert.equal(p.parseBackup(JSON.stringify({...b,name:"child"})),null);assert.equal(p.parseBackup(JSON.stringify({...b,lang:"__proto__"})),null);assert.deepEqual(p.parseBackup(JSON.stringify({...b,version:1,savedAt:"2026-12-31T00:00:00.000Z"})),{age:"2-3",lang:"ur"});});
test("remote or injected media and nonlocal voice refused",()=>{assert.equal(p.audioData("https://remote.invalid/clip"),"");assert.equal(p.photoData('data:image/webp;base64,xxxx" onclick="bad'),"");assert.ok(p.audioData("data:audio/ogg;codecs=opus;base64,T2dnUw=="));assert.ok(p.photoData("data:image/webp;base64,UklGRg=="));assert.equal(p.assetKey("../bad"),false);assert.equal(p.localVoice([{lang:"en-US",localService:false}],"en-US"),null);const v={lang:"ur-PK",localService:true};assert.equal(p.localVoice([v],"ur-PK"),v)});
test("served app uses privacy guard and deep links do not force age",()=>{const html=fs.readFileSync("index.html","utf8"),app=fs.readFileSync("app.js","utf8");assert.ok(html.indexOf("privacy-guard.js?v=69")<html.indexOf("app.js?v=71"));assert.match(app,/if\(categoryAllowed\(wanted\)\)/);assert.doesNotMatch(app,/\$\("ageMode"\)\.value = "3-5";\s*applyAge/);assert.match(app,/privacy\.parseBackup/);assert.match(app,/privacy\.localVoice/);});

test("service worker excludes API, arbitrary versioned files, authorization and cross-origin URLs",()=>{
 const vm=require("node:vm"),handlers={};
 const ctx=vm.createContext({URL,Response,Set,Promise,self:{registration:{scope:"https://firststep.example/app/"},location:{origin:"https://firststep.example"},addEventListener:(n,fn)=>handlers[n]=fn}});
 vm.runInContext(fs.readFileSync("sw.js","utf8"),ctx);
 const kind=url=>ctx.assetType(url);
 assert.equal(kind("https://firststep.example/app/packs/audio/en/animals-cat.js?v=65"),"pack");
 assert.equal(kind("https://firststep.example/app/index.html?category=abc"),"navigation");
 assert.equal(kind("https://firststep.example/app/index.html?token=private"),null);
 for(const u of ["https://firststep.example/app/api/me?v=65","https://firststep.example/app/personal.html","https://firststep.example/other/packs/photos/a.js?v=65","https://evil.invalid/app/packs/photos/a.js?v=65","https://firststep.example/app/packs/photos/a.js?v=65&secret=x"])assert.equal(kind(u),null);
 let intercepted=false;
 handlers.fetch({request:new Request("https://firststep.example/app/app.js?v=71",{headers:{Authorization:"Bearer fake"}}),respondWith:()=>{intercepted=true}});
 assert.equal(intercepted,false);
});

test("footer has no score result line, keeps 96 and English slogan",()=>{const html=fs.readFileSync("index.html","utf8");assert.equal((html.match(/Accessibility 100/g)||[]).length,0);assert.equal((html.match(/Best Practices 100/g)||[]).length,0);assert.equal((html.match(/SEO 100/g)||[]).length,0);assert.ok(html.includes("Protected by 96"));assert.ok(html.includes("Your Data. Your Device. Your Control."));});
