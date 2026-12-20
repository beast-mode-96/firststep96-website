"use strict";const $=id=>document.getElementById(id);
const data={animals:[["Cat","🐱"],["Dog","🐶"],["Lion","🦁"],["Elephant","🐘"]],
fruits:[["Apple","🍎"],["Banana","🍌"],["Mango","🥭"],["Orange","🍊"]],
colours:[["Red","🔴"],["Blue","🔵"],["Green","🟢"],["Yellow","🟡"]],
counting:[["One","1"],["Two","2"],["Three","3"],["Four","4"],["Five","5"]],
abc:[["A","A"],["B","B"],["C","C"],["D","D"]],urdu:[["Alif","ا"],["Bay","ب"],["Pay","پ"],["Tay","ت"]]};
const langs={en:"en-US",ur:"ur-PK",ar:"ar-SA"};
function speak(name){$("spoken").textContent=name;
 if(!("speechSynthesis" in window))return;const u=new SpeechSynthesisUtterance(name);
 u.lang=langs[$("language").value];u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}
function show(cat){const box=$("cards");box.innerHTML="";data[cat].forEach(([name,pic])=>{
 const b=document.createElement("button");b.type="button";b.className="tile";
 b.innerHTML="<span></span>";b.firstChild.textContent=pic;b.append(document.createTextNode(name));
 b.addEventListener("click",()=>speak(name));box.appendChild(b)})}
Object.keys(data).forEach(cat=>{const b=document.createElement("button");b.type="button";
 b.textContent=cat[0].toUpperCase()+cat.slice(1);b.addEventListener("click",()=>show(cat));
 $("categories").appendChild(b)});
$("unlockBtn").addEventListener("click",()=>{const answer=prompt("Parent lock: what is 3 + 4?");
 if(answer==="7"){$("parentPanel").hidden=false;$("spoken").textContent="Parent area unlocked."}
 else $("spoken").textContent="Still locked."});
$("lockBtn").addEventListener("click",()=>{$("parentPanel").hidden=true});
show("animals");
