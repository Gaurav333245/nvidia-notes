// Rapid-fire notebook and timed rehearsal.
let rapidGroup="All topics",rapidQuery="",rapidRevealed=new Set(),rapidMastered=new Set(),rapidSession=null,rapidTimer=null;
try{
 const stored=JSON.parse(localStorage.getItem("systems-study-rapid-mastered")||"[]");
 if(Array.isArray(stored))rapidMastered=new Set(stored);
}catch(e){}
const reportLinks=[
 ["PCIe team candidate report","https://leetcode.com/discuss/post/8510550/nvidia-interview-experience-senior-syste-vr87/"],
 ["System Software Engineer candidate report","https://www.oahelper.in/interview-experience/Mzc5NA"],
 ["Memory hierarchy question report","https://www.glassdoor.co.uk/Interview/Define-memory-hierarchy-in-OS-QTN_7841244.htm"],
 ["GPU firmware candidate report","https://www.jointaro.com/interviews/companies/nvidia/experiences/systems-software-engineer-bengaluru-october-1-2024-no-offer-neutral-8322faa9/"]
];
function stopRapid(){clearInterval(rapidTimer);rapidTimer=null;rapidSession=null;}
function openRapid(hash=true){
 stop();stopRapid();index=-2;document.body.classList.add("rapid-mode");
 $("search").value="";$("crumb").textContent="Rapid-fire bank";
 $("kicker").textContent="Interview practice · Systems software";
 $("title").textContent="Rapid-fire interview bank";
 $("summary").textContent="Practice short answers and follow-up questions across memory, C/C++, operating systems, hardware and validation.";
 nav();renderRapid();
 if(hash&&location.hash!=="#/rapid-fire")history.pushState(null,"","#/rapid-fire");
 window.scrollTo({top:0,behavior:"instant"});
}
function rapidFiltered(){
 return rapidBank.filter(x=>(rapidGroup==="All topics"||x.group===rapidGroup)&&
 (!rapidQuery||(x.q+" "+x.a+" "+x.follow+" "+x.reply).toLowerCase().includes(rapidQuery.toLowerCase())));
}
function renderRapid(){
 const box=$("below");
 box.innerHTML=`<section class="section">
 <div class="rapid-banner"><div><div class="small-label">Practice mode</div><h2>${rapidBank.length} questions · ${rapidGroups.length} topics</h2>
 <p>Answer aloud before revealing the explanation. Mark a question mastered only when you can answer its follow-up.</p></div>
 <button class="primary" id="startMock">Start 90-second mock</button></div>
 <div class="rapid-filters"><label>Topic<select id="rapidGroup"><option>All topics</option>${rapidGroups.map(([g])=>`<option>${esc(g)}</option>`).join("")}</select></label>
 <label>Search questions<input id="rapidSearch" type="search" placeholder="Try TLB, DMA, volatile…"></label></div>
 <div class="rapid-meta"><span id="rapidCount"></span><span id="rapidProgress"></span></div>
 <div id="rapidList" class="qa-list"></div></section>
 <section class="section"><div class="source-box"><h3>Interview report sources</h3><p>These public, anonymous reports informed the topic selection. They describe different teams and do not establish a fixed interview script. The practice answers here are original.</p>
 <ul>${reportLinks.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener noreferrer">${esc(t)} ↗</a></li>`).join("")}</ul></div></section>`;
 $("rapidGroup").value=rapidGroup;$("rapidSearch").value=rapidQuery;
 $("rapidGroup").onchange=e=>{rapidGroup=e.target.value;renderRapidList()};
 $("rapidSearch").oninput=e=>{rapidQuery=e.target.value;renderRapidList()};
 $("startMock").onclick=startRapidMock;renderRapidList();
}
function renderRapidList(){
 const list=$("rapidList"),items=rapidFiltered();
 $("rapidCount").textContent=items.length+" questions";
 $("rapidProgress").textContent=rapidMastered.size+" / "+rapidBank.length+" mastered";
 list.innerHTML=items.map(x=>{
  const i=rapidBank.indexOf(x),shown=rapidRevealed.has(x.id),mastered=rapidMastered.has(x.id);
  return `<article class="qa-card rapid-card"><div class="rapid-tag">${esc(x.group)} · Q${number(i+1)}</div>
  <h3>${esc(x.q)}</h3><button class="text-link" data-reveal="${i}" aria-expanded="${shown}">${shown?"Hide answer":"Reveal answer"} ↓</button>
  ${shown?`<div class="rapid-answer"><p>${esc(x.a)}</p><strong>Follow-up</strong><p>${esc(x.follow)}</p><p>${esc(x.reply)}</p>
  <button class="secondary" data-master="${i}">${mastered?"✓ Mastered · Undo":"Mark mastered"}</button></div>`:""}</article>`;
 }).join("")||'<p class="section-lead">No matching questions.</p>';
 list.querySelectorAll("[data-reveal]").forEach(b=>b.onclick=()=>{const id=rapidBank[+b.dataset.reveal].id;rapidRevealed.has(id)?rapidRevealed.delete(id):rapidRevealed.add(id);renderRapidList()});
 list.querySelectorAll("[data-master]").forEach(b=>b.onclick=()=>{
  const id=rapidBank[+b.dataset.master].id;rapidMastered.has(id)?rapidMastered.delete(id):rapidMastered.add(id);
  try{localStorage.setItem("systems-study-rapid-mastered",JSON.stringify([...rapidMastered]))}catch(e){}
  renderRapidList();
 });
}
function startRapidMock(){
 stopRapid();
 const pool=rapidFiltered().slice();
 if(!pool.length){toast("Choose a topic with questions first");return}
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 rapidSession={questions:pool.slice(0,10),pos:0,reveal:false,known:0,deadline:Date.now()+90000};
 renderRapidMock();rapidTimer=setInterval(tickRapid,250);
}
function tickRapid(){
 if(!rapidSession)return;
 const left=Math.max(0,Math.ceil((rapidSession.deadline-Date.now())/1000));
 if(!left){finishRapid(true);return}
 if($("rapidClock"))$("rapidClock").textContent=left+"s left";
}
function renderRapidMock(){
 const s=rapidSession,x=s.questions[s.pos];
 $("below").innerHTML=`<section class="section"><div class="rapid-banner"><div><div class="small-label">Timed mock</div>
 <h2>Question ${s.pos+1} of ${s.questions.length}</h2></div><b id="rapidClock"></b></div>
 <article class="qa-card rapid-card"><div class="rapid-tag">${esc(x.group)}</div><h3>${esc(x.q)}</h3>
 ${s.reveal?`<div class="rapid-answer"><p>${esc(x.a)}</p><strong>Follow-up</strong><p>${esc(x.follow)}</p><p>${esc(x.reply)}</p></div>
 <div class="footer-actions"><button class="secondary" id="miss">Needs practice</button><button class="primary" id="knew">I knew both →</button></div>`:
 '<button class="primary" id="revealMock">Reveal answer</button>'}</article>
 <button class="text-link" id="endMock">End mock</button></section>`;
 tickRapid();
 if(s.reveal){
  $("miss").onclick=()=>advanceRapid(false);$("knew").onclick=()=>advanceRapid(true);
 }else $("revealMock").onclick=()=>{s.reveal=true;renderRapidMock()};
 $("endMock").onclick=()=>finishRapid(false);
}
function advanceRapid(known){
 const s=rapidSession;if(!s)return;
 if(known)s.known++;s.pos++;s.reveal=false;
 if(s.pos>=s.questions.length)finishRapid(false);else renderRapidMock();
}
function finishRapid(timeout){
 const s=rapidSession;if(!s)return;
 clearInterval(rapidTimer);rapidTimer=null;rapidSession=null;
 $("below").innerHTML=`<section class="section"><div class="rapid-banner"><div><div class="small-label">Mock results</div>
 <h2>${s.known} answers confident</h2><p>${s.pos} of ${s.questions.length} questions rated. ${timeout?"Time expired.":"Session ended."} This is a self-assessment.</p></div></div>
 <div class="qa-list">${s.questions.map(x=>`<details class="qa-card"><summary>${esc(x.q)}</summary><p>${esc(x.a)}</p><p>${esc(x.follow)} ${esc(x.reply)}</p></details>`).join("")}</div>
 <button class="primary" id="backBank">Return to bank</button></section>`;
 $("backBank").onclick=renderRapid;
}
