(function(root){
"use strict";
const groups=Object.freeze(["animals","fruits","vegetables","food","colours","shapes","body","family","home","clothes","transport","weather"]);
const all=Object.freeze([...groups,"dayNight","feelings","opposites","counting","abc","urdu","arabic","habits","safety"]);
const languages=Object.freeze(["en","ur","ar"]);
function language(value){return languages.includes(value)?value:null}
function age(value){return value==="2-3"||value==="3-5"?value:null}
function categoriesForAge(value){return value==="3-5"?all.slice():value==="2-3"?groups.slice():[]}
function categoryAllowed(value,cat){return categoriesForAge(value).includes(cat)}
function parseBackup(text){
 if(typeof text!=="string"||text.length>4096)return null;
 try{const b=JSON.parse(text);if(!b||Array.isArray(b)||b.app!=="FirstStep96"||!language(b.lang)||!age(b.age))return null;
 const keys=Object.keys(b).sort().join(",");
 if(b.version===2&&keys==="age,app,lang,version")return {lang:b.lang,age:b.age};
 if(b.version===1&&keys==="age,app,lang,savedAt,version"&&typeof b.savedAt==="string"&&b.savedAt.length<=32&&Number.isFinite(Date.parse(b.savedAt)))return {lang:b.lang,age:b.age};
 return null;}catch{return null;}
}
function makeBackup(lang,mode){if(!language(lang)||!age(mode))throw Error("Invalid preferences");return {app:"FirstStep96",version:2,lang,age:mode}}
function audioData(value){return typeof value==="string"&&value.length<=8000000&&/^data:audio\/ogg;codecs=opus;base64,[A-Za-z0-9+/]+=*$/.test(value)&&value.length%4===0?value:""}
function photoData(value){return typeof value==="string"&&value.length<=2000000&&/^data:image\/webp;base64,[A-Za-z0-9+/]+=*$/.test(value)&&value.length%4===0?value:""}
function assetKey(value){return typeof value==="string"&&/^[a-z0-9][a-z0-9-]{0,100}$/.test(value)}
function localVoice(voices,locale){const lang=String(locale).toLowerCase(),prefix=lang.split("-")[0];const local=voices.filter(v=>v.localService===true);return local.find(v=>String(v.lang).toLowerCase()===lang)||local.find(v=>String(v.lang).toLowerCase().split("-")[0]===prefix)||null}
const api=Object.freeze({language,age,categoriesForAge,categoryAllowed,parseBackup,makeBackup,audioData,photoData,assetKey,localVoice});
root.FirstStep96Privacy=api;if(typeof module!=="undefined")module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
