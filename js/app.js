"use strict";
const C=window.HOOPOE;let lang=localStorage.getItem("hoopoe-lang")||"en";
const $=id=>document.getElementById(id);const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T={en:{tabs:["Guide","Compare","Places & threats","ID helper","Size check","Sighting log","Quiz & data"],src:"Source",search:"Search places, threats, actions…",all:"All",place:"Places",threat:"Threats",action:"Actions",empty:"No matches. Try another word.",clue:"Which bird is this clue describing?",check:"Check size",cm:"Estimated length (cm)",log:"Log a sighting",date:"Date",where:"Place (required)",kind:"Kind",count:"Count (1–50)",add:"Add to log",quiz:"Quiz — 8 questions",score:"Score quiz",best:"Best score",exp:"Export my data (JSON)",imp:"Import JSON",erase:"Erase all my data",del:"Delete",kinds:{seen:"Seen",heard:"Heard (oop-oop)",feeding:"Feeding / probing",nest:"At a nest cavity",photo:"Photographed"}},
bn:{tabs:["গাইড","তুলনা","জায়গা ও হুমকি","শনাক্তকরণ","আকার যাচাই","দর্শন লগ","কুইজ ও ডেটা"],src:"উৎস",search:"জায়গা, হুমকি, কাজ খুঁজুন…",all:"সব",place:"জায়গা",threat:"হুমকি",action:"কাজ",empty:"কিছু পাওয়া যায়নি। অন্য শব্দ চেষ্টা করুন।",clue:"এই সূত্র কোন পাখির?",check:"আকার যাচাই",cm:"আনুমানিক দৈর্ঘ্য (সেমি)",log:"দর্শন লগ করুন",date:"তারিখ",where:"জায়গা (আবশ্যক)",kind:"ধরন",count:"সংখ্যা (১–৫০)",add:"লগে যোগ করুন",quiz:"কুইজ — ৮টি প্রশ্ন",score:"স্কোর দেখুন",best:"সেরা স্কোর",exp:"আমার ডেটা রপ্তানি (JSON)",imp:"JSON আমদানি",erase:"আমার সব ডেটা মুছুন",del:"মুছুন",kinds:{seen:"দেখা গেছে",heard:"শোনা গেছে (উপ-উপ)",feeding:"খাচ্ছে / মাটি খুঁড়ছে",nest:"বাসার গর্তে",photo:"ছবি তোলা হয়েছে"}}};
const t=()=>T[lang];const num=n=>lang==="bn"?C.toBnDigits(n):String(n);
let tab=0;
function renderTabs(){$("tabs").innerHTML=t().tabs.map((x,i)=>`<button type="button" data-i="${i}" class="${i===tab?"on":""}">${esc(x)}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=+b.dataset.i;render();});
 $("lang").textContent=lang==="en"?"বাংলা":"English";
 $("sub").textContent=lang==="en"?"The cinnamon bird with the fan crest — resident in Bangladesh, first nest confirmed at Satchari in 2016. Offline, bilingual, source-labelled.":"ঝুঁটিওয়ালা দারুচিনি পাখি — বাংলাদেশে আবাসিক, প্রথম বাসা নিশ্চিত হয় সাতছড়িতে ২০১৬ সালে। অফলাইন, দ্বিভাষিক, উৎস-চিহ্নিত।";}
function guide(){$("main").innerHTML=C.FACTS.map(f=>`<article class="card"><p>${esc(lang==="bn"?f.bn:f.en)}</p><p class="src">${t().src}: ${esc(f.src)}</p></article>`).join("");}
function compare(){$("main").innerHTML=C.BIRDS.map(b=>`<article class="card ${b.kind}"><h2>${esc(lang==="bn"?b.bn:b.en)}</h2><p class="sci">${esc(b.sci)}</p><p>${esc(lang==="bn"?b.notebn:b.note)}</p></article>`).join("");}
function topics(){$("main").innerHTML=`<div class="bar"><input id="q" type="search" placeholder="${esc(t().search)}" aria-label="search"><select id="k"><option value="all">${t().all}</option><option value="place">${t().place}</option><option value="threat">${t().threat}</option><option value="action">${t().action}</option></select></div><div id="list"></div>`;
 const draw=()=>{const r=C.searchTopics($("q").value,$("k").value);$("list").innerHTML=r.length?r.map(x=>`<article class="card"><span class="tag">${esc(t()[x.kind])}</span><h2>${esc(lang==="bn"?x.bn:x.en)}</h2><p>${esc(lang==="bn"?x.dbn:x.d)}</p></article>`).join(""):`<p class="card">${t().empty}</p>`;};
 $("q").oninput=draw;$("k").onchange=draw;draw();}
function idhelper(){$("main").innerHTML=`<p class="card">${t().clue}</p>`+C.CLUES.map((c,i)=>`<article class="card"><p>${num(i+1)}. ${esc(lang==="bn"?c.qbn:c.q)}</p><div class="row">${["hoopoe","kingfisher","woodpecker","myna"].map(id=>{const b=C.BIRDS.find(x=>x.id===id);return`<button type="button" class="pick" data-i="${i}" data-id="${id}">${esc(lang==="bn"?b.bn:b.en)}</button>`;}).join("")}</div><p class="res" id="r${i}"></p></article>`).join("");
 document.querySelectorAll(".pick").forEach(b=>b.onclick=()=>{const ok=C.CLUES[+b.dataset.i].a===b.dataset.id;$("r"+b.dataset.i).textContent=ok?(lang==="bn"?"✓ ঠিক!":"✓ Correct!"):(lang==="bn"?"✗ আবার ভাবুন — সূত্রটি আবার পড়ুন।":"✗ Not quite — re-read the clue.");});}
function size(){$("main").innerHTML=`<article class="card"><label>${t().cm}<input id="cm" type="number" value="28" min="5" max="80"></label><button id="go" type="button">${t().check}</button><p id="out" role="status"></p></article>`;
 $("go").onclick=()=>{const r=C.sizeClass($("cm").value);$("out").textContent=r.error||(lang==="bn"?r.labelbn:r.label);};}
function getLog(){try{return JSON.parse(localStorage.getItem("hoopoe-log")||"[]");}catch{return[];}}
function logView(){const log=getLog();$("main").innerHTML=`<article class="card"><h2>${t().log}</h2><label>${t().date}<input id="d" type="date"></label><label>${t().where}<input id="p" type="text" placeholder="Satchari / village lawn"></label><label>${t().kind}<select id="k">${C.LOG_KINDS.map(k=>`<option value="${k}">${esc(t().kinds[k])}</option>`).join("")}</select></label><label>${t().count}<input id="n" type="number" value="1" min="1" max="50"></label><button id="add" type="button">${t().add}</button><p id="e" class="err" role="alert"></p></article>`+
 (log.length?log.map((e,i)=>`<article class="card"><p><strong>${esc(e.place)}</strong> · ${esc(lang==="bn"?C.toBnDigits(e.date):e.date)} · ${esc(t().kinds[e.kind]||e.kind)} · ×${num(e.count)}</p><button type="button" class="del" data-i="${i}">${t().del}</button></article>`).join(""):`<p class="card">${lang==="bn"?"এখনো কোনো দর্শন লগ হয়নি।":"No sightings logged yet."}</p>`);
 $("add").onclick=()=>{const e={date:$("d").value,place:$("p").value.trim(),kind:$("k").value,count:Number($("n").value)};
  const errs=C.validateLog(e,new Date().toISOString().slice(0,10));
  if(errs.length){$("e").textContent=(lang==="bn"?"ভুল: ":"Please fix: ")+errs.join(", ");return;}
  const l=getLog();l.unshift(e);localStorage.setItem("hoopoe-log",JSON.stringify(l));logView();};
 document.querySelectorAll(".del").forEach(b=>b.onclick=()=>{const l=getLog();l.splice(+b.dataset.i,1);localStorage.setItem("hoopoe-log",JSON.stringify(l));logView();});}
function quizData(){const best=localStorage.getItem("hoopoe-best");
 $("main").innerHTML=`<article class="card"><h2>${t().quiz}</h2>${best?`<p>${t().best}: ${num(best)}/${num(8)}</p>`:""}`+
 C.QUIZ.map((q,i)=>`<fieldset><legend>${num(i+1)}. ${esc(lang==="bn"?q.qbn:q.q)}</legend>${(lang==="bn"?q.obn:q.o).map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}</fieldset>`).join("")+
 `<button id="score" type="button">${t().score}</button><p id="out" role="status"></p></article>
 <article class="card"><button id="exp" type="button">${t().exp}</button> <label class="file">${t().imp}<input id="imp" type="file" accept="application/json"></label>
 <p><input id="eraseword" placeholder="DELETE" aria-label="type DELETE"> <button id="erase" type="button">${t().erase}</button></p><p id="de" class="err"></p></article>`;
 $("score").onclick=()=>{const ans=C.QUIZ.map((_,i)=>{const s=document.querySelector(`input[name=q${i}]:checked`);return s?+s.value:-1;});
  const s=C.scoreQuiz(ans);const b=Math.max(s,Number(localStorage.getItem("hoopoe-best")||0));localStorage.setItem("hoopoe-best",b);
  $("out").textContent=`${num(s)}/${num(8)} · ${t().best}: ${num(b)}/${num(8)}`;};
 $("exp").onclick=()=>{const blob=new Blob([JSON.stringify({app:"hoopoe-bd",log:getLog(),best:localStorage.getItem("hoopoe-best")},null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="hoopoe-bd-data.json";a.click();URL.revokeObjectURL(a.href);};
 $("imp").onchange=async()=>{try{const data=JSON.parse(await $("imp").files[0].text());
   if(data.app!=="hoopoe-bd"||!Array.isArray(data.log))throw new Error("bad file");
   const today=new Date().toISOString().slice(0,10);
   if(data.log.some(e=>C.validateLog(e,today).length))throw new Error("invalid entries");
   localStorage.setItem("hoopoe-log",JSON.stringify(data.log));if(data.best)localStorage.setItem("hoopoe-best",data.best);quizData();
  }catch(err){$("de").textContent=String(err.message||err);}};
 $("erase").onclick=()=>{if($("eraseword").value!=="DELETE"){$("de").textContent=lang==="bn"?"নিশ্চিত করতে DELETE লিখুন।":"Type DELETE to confirm.";return;}
  localStorage.removeItem("hoopoe-log");localStorage.removeItem("hoopoe-best");quizData();};}
function render(){renderTabs();[guide,compare,topics,idhelper,size,logView,quizData][tab]();}
$("lang").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("hoopoe-lang",lang);render();};
render();
