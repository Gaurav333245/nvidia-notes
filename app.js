const $=id=>document.getElementById(id);
const all=modules.flatMap((m,mi)=>m.lessons.map(l=>({...l,module:mi})));
const overview={
 title:"System Software Engineer",summary:"Prepare for NVIDIA’s GPU validation and systems software role with visual lessons, practical notes and interview practice.",
 kind:"pipeline",nodes:[["Workload","Generate inputs"],["Device","Execute test"],["Verify","Check results"],["Report","Capture evidence"]],
 steps:[
 ["Start with the role","The posting focuses on stress applications for GPUs and high-performance computing systems. Start by identifying the hardware feature and the behavior to test.","Think of an RF acquisition test with a known input and expected output."],
 ["Execute a controlled test","Run a bounded workload on the target platform. Coordinate with architecture, hardware and driver teams when interfaces or hardware are still evolving.","State the input, configuration and resource limits."],
 ["Verify correctness","Compare results with an independent reference and check errors. Stress, performance and correctness each need explicit criteria.","A busy device does not by itself prove correctness."],
 ["Make failures actionable","Record versions, device identity, seed, timing and the first mismatch. Share a minimal reproducer and a clear next experiment.","Practice explaining the evidence to another team."]]
};
const icons={
 terminal:'<rect x="3" y="5" width="26" height="22" rx="4"/><path d="m8 12 5 4-5 4m8 1h7"/>',
 chip:'<rect x="7" y="7" width="18" height="18" rx="3"/><rect x="12" y="12" width="8" height="8" rx="1"/><path d="M12 3v4m8-4v4m-8 18v4m8-4v4M3 12h4m-4 8h4m18-8h4m-4 8h4"/>',
 layers:'<path d="m3 12 13-7 13 7-13 7-13-7Zm0 6 13 7 13-7M3 23l13 7 13-7"/>',
 check:'<circle cx="16" cy="16" r="12"/><path d="m10 16 4 4 8-9"/>',
 memory:'<rect x="3" y="7" width="26" height="17" rx="3"/><path d="M8 12v7m5-7v7m6-7v7m5-7v7M8 24v4m5-4v4m6-4v4m5-4v4"/>',
 clock:'<circle cx="16" cy="16" r="12"/><path d="M16 8v8l6 3"/>',
 lock:'<rect x="6" y="14" width="20" height="14" rx="3"/><path d="M10 14V9a6 6 0 0 1 12 0v5m-6 4v5"/>',
 search:'<circle cx="13" cy="13" r="9"/><path d="m20 20 8 8"/>',
 ring:'<circle cx="16" cy="16" r="11"/><path d="m15 2 5 3-4 4m11 9-3 5-5-3"/>',
 file:'<path d="M7 3h13l6 6v20H7zM20 3v7h6M11 16h11m-11 5h8"/>',
 graph:'<path d="M4 25V7m0 18h25M8 20l6-8 6 5 8-11"/>'
};
const icon=(name,x,y,size=30)=>`<g transform="translate(${x} ${y}) scale(${size/32})" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]||icons.layers}</g>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const R=(x,y,w,h,fill,stroke="#526658",r=9,extra="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" ${extra}/>`;
const T=(x,y,text,size=14,fill="#e0e9dd",extra="")=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${esc(text)}</text>`;
const P=(d,active=false,extra="")=>`<path d="${d}" fill="none" stroke="${active?"#c2ef69":"#607566"}" stroke-width="${active?2.5:1.5}" ${active?'class="edge-flow"':""} ${extra}/>`+
 (active?`<circle class="packet" r="4" fill="#e2ffab"><animateMotion dur="1.8s" repeatCount="indefinite" path="${d}"/></circle>`:"");
const wrap=(body,view="0 0 840 245")=>`<svg viewBox="${view}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g class="scene-in">${body}</g></svg>`;
function card(x,y,w,h,node,i,step,ico){
 const on=i===step, past=i<step;
 const fill=on?"#344b2b":past?"#293c30":"#26342b",stroke=on?"#c2ef69":past?"#74995b":"#4b5e50";
 let b=R(x,y,w,h,fill,stroke,12,on?'stroke-width="2"':"");
 b+=`<g style="color:${on?"#c2ef69":"#a7bba7"}">${icon(ico,x+13,y+13,27)}</g>`;
 b+=T(x+13,y+59,node[0],16,on?"#d7f99a":"#e3eade",'font-weight="700"');
 b+=T(x+13,y+77,node[1]||"",11,"#aebdab",'class="mono"');
 if(on)b+=`<circle cx="${x+w-15}" cy="${y+15}" r="4" fill="#c2ef69" class="node-glow"/>`;
 return b;
}
const kindIcons={
 pipeline:["terminal","chip","check","file"],memory:["memory","layers","chip","check"],
 topology:["chip","memory","layers","chip"],cache:["chip","layers","memory","graph"],
 schedule:["clock","chip","clock","check"],race:["terminal","memory","terminal","lock"],
 lock:["terminal","lock","lock","terminal"],ring:["terminal","ring","chip","check"],
 gpu:["layers","chip","memory","check"]
};
function genericScene(l,s,mobile){
 const nodes=l.nodes, names=kindIcons[l.kind]||kindIcons.pipeline;
 if(mobile){
  const pos=[[12,12],[224,12],[224,148],[12,148]],w=194,h=106;
  let b="";
  [[0,1,"M206 65 H224"],[1,2,"M321 118 V148"],[2,3,"M224 201 H206"]].forEach(([a,c,d])=>{b+=P(d,c<=s)});
  pos.forEach(([x,y],i)=>{b+=card(x,y,w,h,nodes[i],i,s,names[i]);});
  return wrap(b,"0 0 430 268");
 }
 const xs=[15,227,439,651],y=55,w=174,h=108;
 let b="";
 for(let i=0;i<3;i++){
   const x1=xs[i]+w,x2=xs[i+1],yy=y+h/2;
   b+=P(`M${x1} ${yy} H${x2}`,i+1<=s);
   b+=`<path d="M${x2-8} ${yy-4} L${x2-2} ${yy} L${x2-8} ${yy+4}" stroke="${i+1<=s?"#c2ef69":"#607566"}" fill="none" stroke-width="1.6"/>`;
 }
 xs.forEach((x,i)=>{b+=card(x,y,w,h,nodes[i],i,s,names[i]);b+=T(x+3,184,`0${i+1}`,11,i===s?"#c2ef69":"#93a391",'class="mono"');});
 if(l.kind==="memory"){
   b+=T(15,219,"MEMORY VIEW",10,"#9aaf9c",'class="mono" letter-spacing="1"');
   for(let i=0;i<12;i++)b+=R(130+i*57,204,49,20,i===s*3?"#6b9142":"#304235","#526756",4);
 }else if(l.kind==="gpu"){
   b+=T(15,219,"WARP LANES",10,"#9aaf9c",'class="mono" letter-spacing="1"');
   for(let i=0;i<32;i++)b+=R(130+i*21.3,204,16,20,i%4===s?"#94bd5c":"#304235","#526756",3);
 }else{
   b+=P("M15 212 H825",false,'stroke-dasharray="3 5"');
   b+=T(15,234,"CONCEPT FLOW",10,"#9aaf9c",'class="mono" letter-spacing="1"');
   b+=T(825,234,`STAGE 0${s+1} / 04`,10,"#b6c9ab",'class="mono" text-anchor="end"');
 }
 return wrap(b);
}
function scheduleScene(s){
 const rows=["CPU 0","Task A","Task B"],ys=[32,94,156];
 let b=T(112,18,"TIME →",11,"#a9baa6",'class="mono"');
 rows.forEach((r,i)=>{b+=T(12,ys[i]+27,r,15,"#dce7da",'font-weight="650"');b+=R(105,ys[i],716,43,"#26342b","#4d6150",7);});
 const blocks=[[[0,3,"A"],[3,5,"B"],[8,4,"A"]],[[0,3,"Running"],[3,5,"Blocked"],[8,4,"Running"]],[[0,3,"Runnable"],[3,5,"Running"],[8,4,"Waiting"]]];
 blocks.forEach((row,r)=>row.forEach(([start,len,name],i)=>{
  const x=108+start*59,w=len*59-4,on=(s===0&&name==="Runnable")||(s===1&&name==="Running")||(s===2&&name==="Blocked")||(s===3&&r===1&&i===2);
  b+=R(x,ys[r]+3,w,37,on?"#496a32":name==="Blocked"||name==="Waiting"?"#39423c":"#304b37",on?"#c2ef69":"#526a55",5);
  b+=T(x+w/2,ys[r]+27,name,13,on?"#ddffa5":"#d4e1d1",'text-anchor="middle" font-weight="600"');
 }));
 b+=T(108,232,"Illustrative scheduling timeline",11,"#a5b7a4",'class="mono"');
 return wrap(b);
}
function raceScene(s){
 let b="";
 const labels=["Read","Compute","Write"],xs=[150,335,520];
 ["Worker A","Worker B"].forEach((n,r)=>{
  let y=35+r*83;b+=T(12,y+30,n,15,"#e0e9dd",'font-weight="700"');
  xs.forEach((x,i)=>{let on=i<=Math.min(s,2);b+=R(x,y,150,48,on?"#344b2b":"#26342b",on?"#9bc65e":"#526658",8);b+=T(x+75,y+29,labels[i],14,on?"#d7f99a":"#aebdab",'text-anchor="middle"');});
 });
 b+=R(695,35,128,132,"#344b2b","#c2ef69",12);
 b+=T(759,60,"Count",13,"#b8cbb1",'text-anchor="middle"');
 b+=T(759,113,s===0?"5":s===3?"7":"6",38,"#d7f99a",'text-anchor="middle" font-weight="750"');
 b+=T(759,145,s===3?"Atomic":"Shared",11,"#b8cbb1",'text-anchor="middle" class="mono"');
 b+=T(150,218,s===3?"Two atomic increments → 7":"Illustration of a possible interleaving",13,"#aebdab",'class="mono"');
 return wrap(b);
}
function lockScene(s){
 let b="";
 const p=[[90,37],[292,37],[494,37],[696,37]];
 const nodes=[["Task A","Holds A"],["Lock A","Resource A"],["Lock B","Resource B"],["Task B","Holds B"]];
 p.forEach(([x,y],i)=>{b+=R(x-65,y,130,65,i===s?"#344b2b":"#29382e",i===s?"#c2ef69":"#526658",10);b+=T(x,y+26,nodes[i][0],16,"#e1eadc",'text-anchor="middle" font-weight="700"');b+=T(x,y+47,nodes[i][1],11,"#b2c3af",'text-anchor="middle"');});
 b+=P("M155 70 H227",true)+P("M559 70 H631",true);
 b+=P("M90 102 V149 H494 V102",s===1)+P("M696 102 V181 H292 V102",s===1);
 b+=T(310,142,"A waits for B",12,s===1?"#ffd49c":"#9eaf9c",'class="mono"');
 b+=T(447,200,"B waits for A",12,s===1?"#ffd49c":"#9eaf9c",'class="mono"');
 b+=T(22,231,s>=2?"Acquire locks in a consistent order":"Wait-for relationships",13,"#c1d1bb",'class="mono"');
 return wrap(b);
}
function ringScene(s){
 let b="",cx=228,cy=122,rad=82;
 for(let i=0;i<6;i++){
  let a=(i*60-90)*Math.PI/180,x=cx+rad*Math.cos(a),y=cy+rad*Math.sin(a);
  b+=R(x-24,y-19,48,38,i<=Math.min(s+1,4)?"#415b33":"#26342b",i===s?"#c2ef69":"#607566",7);
  b+=T(x,y+5,String(i),15,"#e0e9dd",'text-anchor="middle" font-weight="700"');
 }
 b+=T(cx,cy+5,"Ring",16,"#a9c69b",'text-anchor="middle"');
 b+=T(405,61,["Capacity","Head / tail","Full check","Wraparound"][s],20,"#d7f99a",'font-weight="700"');
 b+=T(405,91,"Bounded FIFO storage",14,"#b7c8b4");
 b+=P("M408 119 H745",true);
 b+=T(405,154,"Empty: head = tail",14,"#d4e1d1",'class="mono"');
 b+=T(405,180,"Full: next(head) = tail",14,"#d4e1d1",'class="mono"');
 b+=T(405,213,"One slot remains unused",12,"#a6b8a4");
 return wrap(b);
}
function cacheScene(s){
 let b="",names=["Registers","L1 / L2 cache","Last-level cache","DRAM"],widths=[200,310,420,530];
 names.forEach((n,i)=>{
  const w=widths[i],x=365-w/2,y=13+i*53;
  b+=R(x,y,w,41,i===s?"#405b32":"#29382e",i===s?"#c2ef69":"#526658",8);
  b+=T(365,y+26,n,15,i===s?"#d7f99a":"#dce7da",'text-anchor="middle" font-weight="650"');
 });
 b+=T(665,73,"Lower latency",13,"#b7c8b4")+P("M644 37 V182",true)+T(665,182,"Higher latency",13,"#b7c8b4");
 return wrap(b);
}
function scene(l,s){
 const mobile=window.matchMedia("(max-width: 620px)").matches;
 if(!mobile&&l.title==="Virtual memory & page faults")return virtualScene(s);
 if(!mobile&&l.title==="DMA & IOMMU")return dmaScene(s);
 if(!mobile&&l.title==="GPU execution & memory")return gpuScene(s);
 if(!mobile&&l.kind==="topology")return topologyScene(s);
 if(!mobile&&l.title==="Scheduling & latency")return scheduleScene(s);
 if(!mobile&&l.title==="Condition variables & queues")return queueScene(s);
 if(!mobile&&l.kind==="race")return raceScene(s);
 if(!mobile&&l.kind==="lock")return lockScene(s);
 if(!mobile&&l.kind==="ring")return ringScene(s);
 if(!mobile&&l.title==="CPU caches & locality")return cacheScene(s);
 return genericScene(l,s,mobile);
}
const total=all.length;
let index=-1,step=0,playing=false,timer=null,tab="notes",openGroups=new Set([0]),done=new Set();
try{
 const saved=localStorage.getItem("systems-study-lab-progress-v2");
 const raw=JSON.parse(saved||localStorage.getItem("systems-study-lab-progress")||"[]");
 const positions=Array.isArray(raw)?raw.filter(i=>Number.isInteger(i)&&i>=0&&i<(saved?total:total-4)):[];
 done=new Set(positions.map(i=>saved?i:i+4));
}catch(e){}
const current=()=>index<0?overview:all[index];
const number=n=>String(n).padStart(2,"0");
function save(){try{localStorage.setItem("systems-study-lab-progress-v2",JSON.stringify([...done]));}catch(e){}}
function nav(){
 const query=$("search").value.trim().toLowerCase();
 const root=$("nav");root.replaceChildren();
 if(!query||"role overview".includes(query)){
  const b=document.createElement("button");b.className="nav-overview"+(index===-1?" active":"");
  // A small standalone SVG is used for the navigation icon.
  b.innerHTML='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">'+icons.layers+'</svg> Role overview';
  if(index===-1)b.setAttribute("aria-current","page");
  b.onclick=()=>{open(-1);menu(false)};root.append(b);
 }
 if(!query||"rapid-fire interview bank".includes(query)||rapidBank.some(x=>(x.q+" "+x.group).toLowerCase().includes(query))){
  const b=document.createElement("button");b.className="nav-overview"+(index===-2?" active":"");
  b.textContent="⚡ Rapid-fire interview bank";
  if(index===-2)b.setAttribute("aria-current","page");
  b.onclick=()=>{openRapid();menu(false)};root.append(b);
 }
 let found=0,offset=0;
 modules.forEach((m,mi)=>{
  const entries=m.lessons.map((l,li)=>({l,i:offset+li})).filter(({l})=>!query||(l.title+" "+l.summary+" "+m.title+" "+l.notes.flat().join(" ")+" "+foundations[l.title].intro+" "+foundations[l.title].terms.flat().join(" ")).toLowerCase().includes(query));
  offset+=m.lessons.length;if(!entries.length)return;found+=entries.length;
  const group=document.createElement("div");group.className="nav-group";
  const toggle=document.createElement("button");toggle.className="group-toggle";
  const expanded=!!query||openGroups.has(mi);
  toggle.setAttribute("aria-expanded",String(expanded));
  toggle.innerHTML=`<span class="group-number">${number(mi+1)}</span><span>${esc(m.title)}</span><span class="group-chevron">›</span>`;
  const list=document.createElement("div");list.className="lesson-list";list.hidden=!expanded;
  toggle.onclick=()=>{if(openGroups.has(mi))openGroups.delete(mi);else openGroups.add(mi);nav()};
  entries.forEach(({l,i})=>{
   const b=document.createElement("button");b.className="lesson-link"+(i===index?" active":"");
   b.innerHTML=`<span class="lesson-num">${done.has(i)?"✓":number(i+1)}</span><span>${esc(l.title)}</span>`;
   if(i===index)b.setAttribute("aria-current","page");
   b.onclick=()=>{open(i);menu(false)};list.append(b);
  });
  group.append(toggle,list);root.append(group);
 });
 if(query&&!found&&!"role overview".includes(query)&&!rapidBank.some(x=>(x.q+" "+x.group).toLowerCase().includes(query)))root.innerHTML='<p class="empty">No matching lessons.</p>';
 $("percent").textContent=Math.round(done.size/total*100)+"%";
 $("progressFill").style.width=done.size/total*100+"%";
 $("progressText").textContent=done.size+" of "+total+" lessons completed";
}
const narrowNav=window.matchMedia("(max-width: 760px)");
function syncNavAccess(){
 $("sidebar").inert=narrowNav.matches&&!$("sidebar").classList.contains("open");
}
function menu(on){
 const wasOpen=$("sidebar").classList.contains("open");
 $("sidebar").classList.toggle("open",on);$("scrim").classList.toggle("open",on);
 $("menu").setAttribute("aria-expanded",String(on));
 syncNavAccess();
 if(narrowNav.matches&&on)$("search").focus();
 if(narrowNav.matches&&wasOpen&&!on)$("menu").focus();
}
function stop(){
 playing=false;clearInterval(timer);timer=null;
 $("playText").textContent="Play";$("playIcon").textContent="▶";$("play").setAttribute("aria-pressed","false");
}
function start(){
 if(playing){stop();return}
 if(step===3){step=0;renderStep()}
 playing=true;$("playText").textContent="Pause";$("playIcon").textContent="Ⅱ";$("play").setAttribute("aria-pressed","true");
 schedulePlayback();
}
function schedulePlayback(){
 clearInterval(timer);
 timer=setInterval(()=>{if(step<3){step++;renderStep()}else stop()},9000/Number($("speed").value||1));
}
function renderStep(){
 const l=current(),st=l.steps[step];
 $("scene").innerHTML=scene(l,step);
 $("scene").setAttribute("aria-label",l.title+". "+st[0]+". "+st[1]);
 $("stepCount").textContent="Step "+(step+1)+" of 4";$("stepName").textContent=st[0];
 $("cueIndex").textContent=number(step+1);$("cueTitle").textContent=st[0];$("cueDetail").textContent=st[1];$("cueHint").textContent=st[2];
 $("prev").disabled=step===0;$("next").disabled=step===3;
 $("segments").replaceChildren();
 l.steps.forEach((s,i)=>{
  const b=document.createElement("button");b.className=i===step?"current":i<step?"past":"";
  b.setAttribute("aria-label","Step "+(i+1)+": "+s[0]);if(i===step)b.setAttribute("aria-current","step");
  b.onclick=()=>{stop();step=i;renderStep()};$("segments").append(b);
 });
}
function sourceBox(keys){
 return `<div class="source-box"><h3>Further reading</h3><p>Use these references to check details and explore the underlying interfaces.</p><ul>${[...new Set(keys)].filter(k=>references[k]).map(k=>`<li><a href="${esc(references[k].url)}" target="_blank" rel="noopener noreferrer">${esc(references[k].name)} ↗</a></li>`).join("")}</ul></div>`;
}
function goTitle(title){const i=all.findIndex(l=>l.title===title);if(i>=0)open(i)}
const roleCards=[
 ["Core skill","C/C++ and algorithms","Write safe low-level code, reason about ownership and complexity, and test boundary cases.","Pointers & object lifetime"],
 ["Core skill","Operating systems","Explain processes, syscalls, scheduling, virtual memory, concurrency and kernel interfaces.","Processes, threads & syscalls"],
 ["Core skill","PC and GPU architecture","Trace CPU caches, memory, PCIe, DMA and GPU execution. Connect performance to topology.","PC architecture & topology"],
 ["Role focus","Validation and diagnostics","Design bounded stress workloads, independent checks and actionable manufacturing diagnostics.","Design a stress workload"]
];
function overviewBelow(){
 const cards=roleCards.map(([tag,title,desc,target])=>`<article class="info-card"><div class="card-tag">${tag}</div><h3>${title}</h3><p>${desc}</p><button class="text-link" data-go="${esc(target)}">Explore lessons →</button></article>`).join("");
 $("below").innerHTML=`
 <section class="section"><div class="section-head"><h2>Your preparation map</h2><span class="chapter-tag">4 focus areas</span></div>
 <p class="section-lead">The job description asks for strong C/C++, OS fundamentals, PC architecture, debugging and close hardware collaboration. It lists a relevant degree or equivalent experience and 3+ years in a related role.</p><div class="cards">${cards}</div></section>
 <section class="section"><div class="section-head"><h2>Connect your RF experience</h2></div>
 <div class="bridge">Your National Instruments build and RF-driver work gives you a starting point for tracing interfaces, handling device state and investigating failures. Prepare one real example of a build issue and one driver or kernel issue. Explain the evidence, your contribution and the outcome using details you can share.</div>
 <p class="section-lead">The posting emphasizes validation workloads and diagnostics. Kernel internals support that work. GPU-specific execution and performance are useful areas to build next.</p></section>
 <section class="section"><div class="info-card"><div class="card-tag">Interview practice</div><h3>Rapid-fire interview bank</h3><p>Practice short answers, follow-up traps and timed mock rounds.</p><button class="text-link" id="goRapid">Open rapid-fire bank →</button></div></section>
 <section class="section"><div class="section-head"><h2>Suggested study plan</h2><button class="secondary" id="exportNotes">Save all notes</button></div>
 <p class="section-lead">Start with computer basics, then follow the modules in order. Spend extra time wherever the explanation feels unfamiliar.</p>
 <div class="roadmap">${roadmap.map(([week,title,desc])=>`<article class="roadmap-item"><span class="chapter-tag">${week}</span><div><h3>${title}</h3><p>${desc}</p></div></article>`).join("")}</div>
 <div class="footer-actions"><button class="primary" data-go="How a computer runs a program">Start first lesson →</button></div></section>
 <section class="section">${sourceBox(["role","arch","cuda","pci","validation"])}<p class="section-lead">This is an independent study guide based on the supplied job description. The posting does not specify an interview format or guarantee particular questions.</p></section>`;
 $("below").querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>goTitle(b.dataset.go));
 $("exportNotes").onclick=downloadNotes;
 $("goRapid").onclick=()=>openRapid();
}
function renderFoundation(i){
 const box=$("foundation");
 box.hidden=i<0;
 if(i<0){box.innerHTML="";return}
 const l=all[i],f=foundations[l.title];
 box.innerHTML=`<div class="small-label">1 · Build the concept</div>
 <h2>Start from the basics</h2><p class="foundation-intro">${esc(f.intro)}</p>
 <div class="term-grid">${f.terms.map(([t,d])=>`<div><strong>${esc(t)}</strong><p>${esc(d)}</p></div>`).join("")}</div>
 <h3>Follow a simple example</h3><ol>${f.example.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
 <div class="foundation-tip"><strong>Watch for this</strong><br>${esc(f.trap)}</div>
 <p class="foundation-next">Next, use the animated walkthrough and study notes. Try the interview questions at the end of this lesson.</p>`;
}
function lessonBelow(){
 const l=current(),tabs=[["notes","Study notes"],["code","Code example"],["lab","Practice"]];
 $("below").innerHTML=`<section class="section"><div class="section-head"><h2>Lesson notebook</h2><span class="chapter-tag">Module ${number(l.module+1)}</span></div>
 <div class="tab-row" role="tablist" aria-label="Lesson notebook">${tabs.map(([key,name])=>`<button role="tab" id="tab-${key}" aria-controls="tabPanel" aria-selected="${tab===key}" tabindex="${tab===key?0:-1}" data-tab="${key}">${name}</button>`).join("")}</div>
 <div id="tabPanel" role="tabpanel" aria-labelledby="tab-${tab}"></div></section>
 <section class="section lesson-check"><div class="section-head"><h2>End-of-lesson interview check</h2></div>
 <p class="section-lead">Explain the concept in your own words first. Then answer aloud and reveal each explanation.</p>
 <div class="qa-list">${l.questions.map(([q,a],i)=>`<details class="qa-card"><summary>${number(i+1)} · ${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
 <div class="foundation-tip"><strong>Teach it back</strong><br>Draw the example from the beginning of this lesson. Explain each term and what could go wrong. Revisit the lesson if you cannot explain a step.</div></section>
 <section class="section">${sourceBox([l.source,"role"])}</section>
 <div class="footer-actions"><button class="secondary" id="complete">${done.has(index)?"✓ Completed · Undo":"Mark complete"}</button><button class="primary" id="nextLesson">${index===total-1?"Role overview":"Next lesson"} →</button></div>`;
 $("below").querySelectorAll("[data-tab]").forEach(b=>{
  b.onclick=()=>{tab=b.dataset.tab;lessonBelow();$("tab-"+tab).focus()};
  b.onkeydown=e=>{
   if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;
   e.preventDefault();const keys=tabs.map(t=>t[0]),n=keys.indexOf(tab);
   tab=keys[e.key==="Home"?0:e.key==="End"?keys.length-1:(n+(e.key==="ArrowRight"?1:-1)+keys.length)%keys.length];
   lessonBelow();$("tab-"+tab).focus();
  };
 });
 const panel=$("tabPanel");
 if(tab==="notes"){
  panel.innerHTML=`<div class="notes-grid">${l.notes.map(([h,p],i)=>`<article class="note-card"><span class="note-num">${number(i+1)}</span><div><h3>${esc(h)}</h3><p>${esc(p)}</p></div></article>`).join("")}</div>
  <article class="worked"><div class="small-label">Worked example</div><h3>Walk through the reasoning</h3><ol>${(worked[l.title]||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ol></article>
  ${deepNotes[l.title]?`<article class="worked"><div class="small-label">Deeper understanding</div><h3>Key details</h3><div class="deep-list">${deepNotes[l.title].map(([h,p])=>`<div><h4>${esc(h)}</h4><p>${esc(p)}</p></div>`).join("")}</div></article>`:""}
  <div class="bridge"><strong>Connect to RF work</strong><br>${esc(rfBridges[l.module])}</div>`;
 }else if(tab==="code"){
  panel.innerHTML=`<div class="code-box"><div class="code-bar"><span>Example · inspect and adapt</span><button id="copy">Copy code</button></div><pre><code>${esc(l.code)}</code></pre></div><p class="section-lead">Some examples are conceptual kernel pseudocode or command sketches. Run kernel experiments only in an appropriate test environment.</p>`;
  $("copy").onclick=()=>copy(l.code);
 }else if(tab==="qa"){
  panel.innerHTML=`<p class="section-lead">Answer aloud first, then reveal the explanation.</p><div class="qa-list">${l.questions.map(([q,a],i)=>`<details class="qa-card"><summary>${number(i+1)} · ${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>`;
 }else{
  panel.innerHTML=`<article class="lab-card"><div class="small-label">Hands-on exercise</div><h3>Practice the concept</h3><p>${esc(l.lab)}</p></article>
  <article class="worked"><div class="small-label">Self-check</div><h3>Before moving on</h3><ol><li>State the expected behavior and assumptions.</li><li>Record inputs, commands and observed results.</li><li>Explain one edge case and how you would investigate a failure.</li></ol></article>`;
 }
 $("complete").onclick=()=>{if(done.has(index))done.delete(index);else done.add(index);save();nav();lessonBelow()};
 $("nextLesson").onclick=()=>open(index===total-1?-1:index+1);
}
function toast(s){
 $("toast").textContent=s;$("toast").classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>$("toast").classList.remove("show"),2200);
}
async function copy(text){
 try{await navigator.clipboard.writeText(text);toast("Code copied");}
 catch(e){
  const t=document.createElement("textarea");t.value=text;t.style.position="fixed";t.style.opacity="0";document.body.append(t);t.select();
  let ok=false;try{ok=document.execCommand("copy")}catch(err){}t.remove();toast(ok?"Code copied":"Select the code to copy it");
 }
}
function notesMarkdown(){
 const fence=String.fromCharCode(96).repeat(3);
 let out="# Systems Study Lab\n\nPreparation for NVIDIA System Software Engineer JR2030549.\n\n";
 out+="## Role and priorities\n\nThe posting emphasizes C/C++, OS fundamentals, PC architecture, debugging, stress workloads and diagnostics. It asks for 3+ years of related experience and a relevant degree or equivalent experience.\n\n";
 out+="## Suggested plan\n\n"+roadmap.map(([w,t,d])=>"- **"+w+" · "+t+"** — "+d).join("\n")+"\n\n";
 let n=0;
 modules.forEach(m=>{
  out+="## "+m.title+"\n\n";
  m.lessons.forEach(l=>{
   n++;out+="### "+number(n)+" · "+l.title+"\n\n"+l.summary+"\n\n";
   const f=foundations[l.title];
   out+="#### Start from the basics\n\n"+f.intro+"\n\n";
   out+=f.terms.map(([t,d])=>"**"+t+"** — "+d).join("\n\n")+"\n\n";
   out+="**Follow a simple example**\n\n"+f.example.map((d,i)=>(i+1)+". "+d).join("\n")+"\n\n**Watch for this** — "+f.trap+"\n\n";
   out+="#### Visual walkthrough\n\n";
   l.steps.forEach(([t,d,c],i)=>{out+=(i+1)+". **"+t+"** — "+d+" Study cue — "+c+"\n"});
   out+="\n#### Study notes\n\n"+l.notes.map(([t,d])=>"**"+t+"**\n\n"+d).join("\n\n");
   if(deepNotes[l.title])out+="\n\n#### Deeper understanding\n\n"+deepNotes[l.title].map(([t,d])=>"**"+t+"**\n\n"+d).join("\n\n");
   out+="\n\n#### Worked example\n\n"+(worked[l.title]||[]).map((v,i)=>(i+1)+". "+v).join("\n");
   out+="\n\n#### Code example\n\n"+fence+"\n"+l.code+"\n"+fence;
   out+="\n\n#### End-of-lesson rapid-fire questions\n\n"+l.questions.map(([q,a])=>"**"+q+"**\n\n"+a).join("\n\n");
   out+="\n\n#### Practice\n\n"+l.lab+"\n\nRF connection — "+rfBridges[modules.indexOf(m)]+"\n\nReference — "+references[l.source].name+" "+references[l.source].url+"\n\n";
  });
 });
 return out+"## Role source\n\n"+references.role.url+"\n\n"+rapidMarkdown();
}
function downloadNotes(){
 const url=URL.createObjectURL(new Blob([notesMarkdown()],{type:"text/markdown;charset=utf-8"}));
 const a=document.createElement("a");a.href=url;a.download="systems-study-lab-notes.md";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function open(i,hash=true){
 if(i< -1||i>=total)return;
 stop();stopRapid();document.body.classList.remove("rapid-mode");index=i;step=0;tab="notes";
 if(i>=0)openGroups.add(all[i].module);
 const l=current();
 $("kicker").textContent=i<0?"Target role · JR2030549":modules[l.module].title+" · Lesson "+number(i+1);
 $("title").textContent=l.title;$("summary").textContent=l.summary;
 $("crumb").textContent=i<0?"Role overview":l.title;
 $("sceneTitle").textContent=i<0?"Validation workflow":l.title+" walkthrough";
 $("sceneHint").textContent=i<0?"Role preparation": "Conceptual model";
 $("search").value="";
 nav();renderFoundation(i);renderStep();if(i<0)overviewBelow();else lessonBelow();
 if(hash){const h=i<0?"#/guide":"#/lesson/"+(i+1);if(location.hash!==h)history.pushState(null,"",h);}
 window.scrollTo({top:0,behavior:"instant"});
}
function readRoute(){
 if(location.hash==="#/rapid-fire"){openRapid(false);return}
 const m=location.hash.match(/^#\/lesson\/(\d+)$/);
 const n=m?Number(m[1])-1:-1;open(n>=0&&n<total?n:-1,false);
}
$("play").onclick=start;
$("speed").addEventListener("change",()=>{if(playing)schedulePlayback()});
$("prev").onclick=()=>{stop();if(step>0){step--;renderStep()}};
$("next").onclick=()=>{stop();if(step<3){step++;renderStep()}};
$("search").addEventListener("input",nav);
$("menu").onclick=()=>menu(true);$("closeMenu").onclick=()=>menu(false);$("scrim").onclick=()=>menu(false);
document.addEventListener("keydown",e=>{
 if(e.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();if(window.innerWidth<=760)menu(true);$("search").focus()}
 if(e.key==="Escape")menu(false);
});
window.addEventListener("popstate",readRoute);window.addEventListener("hashchange",readRoute);
window.matchMedia("(max-width: 620px)").addEventListener("change",renderStep);
narrowNav.addEventListener("change",()=>{menu(false);syncNavAccess()});
syncNavAccess();
readRoute();

function panel(x,y,w,h,heading,sub,on=false){
 return R(x,y,w,h,on?"#344b2b":"#26342b",on?"#c2ef69":"#526658",10,on?'stroke-width="2"':"")+
 T(x+13,y+25,heading,16,on?"#d7f99a":"#e0e9dd",'font-weight="700"')+
 T(x+13,y+46,sub,11,"#aebdab",'class="mono"');
}
function virtualScene(s){
 let b=T(18,20,"VIRTUAL ADDRESS · 4 KiB PAGES",11,"#aebdab",'class="mono" letter-spacing="1"');
 b+=R(18,32,310,47,"#28392d","#607566",8);
 b+=R(23,37,151,37,s===0?"#496936":"#344b2b",s===0?"#c2ef69":"#607566",5);
 b+=R(178,37,145,37,"#304235","#607566",5);
 b+=T(98,61,"Page 0x12",15,"#d7f99a",'text-anchor="middle" class="mono"');
 b+=T(250,61,"Offset 0x345",15,"#dce7da",'text-anchor="middle" class="mono"');
 b+=panel(18,118,190,72,"TLB","Translation cache",s===1);
 b+=panel(324,118,204,72,"Page table","Frame 0xAB",s===2);
 b+=panel(644,118,177,72,"Physical","0xAB345",s===3);
 b+=P("M98 80 V118",s>=1)+P("M208 154 H324",s>=2)+P("M528 154 H644",s>=3);
 b+=T(266,143,"miss",11,"#aebdab",'text-anchor="middle" class="mono"');
 b+=T(584,143,"frame",11,"#aebdab",'text-anchor="middle" class="mono"');
 b+=T(18,225,"Illustrative miss path · permissions checked before access",12,"#aebdab",'class="mono"');
 return wrap(b);
}
function dmaScene(s){
 let b=T(18,20,"BUFFER OWNERSHIP AND ADDRESS TRANSLATION",11,"#aebdab",'class="mono" letter-spacing="1"');
 b+=panel(18,57,210,75,"CPU buffer","Virtual address",s===0);
 b+=panel(316,57,210,75,"DMA mapping","DMA address",s===1);
 b+=panel(614,57,210,75,"Device","DMA access",s===2);
 b+=P("M228 94 H316",s>=1)+P("M526 94 H614",s>=2);
 b+=T(18,174,"Ownership",13,"#aebdab",'class="mono"');
 b+=R(132,151,204,43,s<2?"#496936":"#29382e","#607566",7);
 b+=T(234,177,"CPU prepares",14,"#dce7da",'text-anchor="middle"');
 b+=R(343,151,221,43,s===2?"#496936":"#29382e","#607566",7);
 b+=T(454,177,"Device owns",14,"#dce7da",'text-anchor="middle"');
 b+=R(571,151,253,43,s===3?"#496936":"#29382e",s===3?"#c2ef69":"#607566",7);
 b+=T(698,177,"Complete → unmap",14,"#dce7da",'text-anchor="middle"');
 b+=T(132,224,"Streaming mapping · follow platform sync rules",12,"#aebdab",'class="mono"');
 return wrap(b);
}
function gpuScene(s){
 let b=T(18,20,"CUDA EXECUTION MODEL",11,"#aebdab",'class="mono" letter-spacing="1"');
 b+=panel(18,44,190,76,"Grid","Kernel launch",s===0);
 b+=panel(247,44,190,76,"Block","Thread group",s===1);
 b+=panel(476,44,190,76,"Warp","32 threads",s===2);
 b+=P("M208 82 H247",s>=1)+P("M437 82 H476",s>=2);
 b+=T(18,166,"Lane view",13,"#aebdab",'class="mono"');
 for(let i=0;i<32;i++){
  let x=126+(i%16)*43,y=141+Math.floor(i/16)*38;
  b+=R(x,y,36,31,s>=2?"#496936":"#29382e",s>=2?"#8fb85c":"#526658",5);
  b+=T(x+18,y+20,String(i),11,s>=2?"#e1f5c0":"#aebdab",'text-anchor="middle" class="mono"');
 }
 b+=T(18,232,s===3?"Compare completed output to a CPU reference":"Illustrative warp lanes · block scheduling depends on resources",12,"#aebdab",'class="mono"');
 return wrap(b);
}
function topologyScene(s){
 let b=T(18,20,"HOST AND DEVICE TOPOLOGY",11,"#aebdab",'class="mono" letter-spacing="1"');
 b+=panel(25,82,185,75,"CPU cores","Caches + MMU",s===0);
 b+=panel(322,28,190,75,"Host DRAM","Memory controller",s===1);
 b+=panel(322,140,190,75,"Root complex","PCIe fabric",s===2);
 b+=panel(625,140,190,75,"GPU","Device memory",s===3);
 b+=P("M210 119 H267 V65 H322",s>=1)+P("M210 119 H267 V177 H322",s>=2)+P("M512 177 H625",s>=3);
 b+=T(25,229,"Simplified single-host topology",12,"#aebdab",'class="mono"');
 return wrap(b);
}
function queueScene(s){
 let b=T(18,20,"CONDITION VARIABLE · QUEUE HANDOFF",11,"#aebdab",'class="mono" letter-spacing="1"');
 b+=panel(18,60,210,75,"Producer","Push under mutex",s===0);
 b+=panel(612,60,210,75,"Worker","Wait and recheck",s===3);
 b+=R(310,52,220,94,"#26342b",s===1?"#c2ef69":"#526658",10);
 b+=T(420,76,"Protected queue",15,"#dce7da",'text-anchor="middle" font-weight="700"');
 for(let i=0;i<3;i++){
  b+=R(328+i*64,88,55,42,i===0&&s>0?"#496936":"#304235","#607566",6);
  b+=T(355+i*64,115,i===0&&s>0?"7":"—",15,"#d7f99a",'text-anchor="middle" class="mono"');
 }
 b+=P("M228 98 H310",s>=1)+P("M530 98 H612",s>=3);
 b+=P("M123 136 V181 H717 V136",s>=2);
 b+=T(420,173,"notify after state change",13,s===2?"#d7f99a":"#aebdab",'text-anchor="middle" class="mono"');
 b+=T(18,225,"The predicate is checked with the mutex held",12,"#aebdab",'class="mono"');
 return wrap(b);
}
