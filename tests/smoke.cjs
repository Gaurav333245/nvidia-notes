const fs=require("node:fs");
const vm=require("node:vm");
const assert=require("node:assert/strict");
class Element{
 constructor(){this.children=[];this.style={};this.dataset={};this.value="";this.classList={add(){},remove(){},toggle(){}};this.tagName="DIV";}
 append(...x){this.children.push(...x)}
 replaceChildren(...x){this.children=x}
 setAttribute(k,v){this[k]=v}
 addEventListener(k,fn){this["on"+k]=fn}
 querySelectorAll(){return []}
 focus(){}
}
const nodes=new Map(),get=id=>{if(!nodes.has(id))nodes.set(id,new Element());return nodes.get(id)};
const document={getElementById:get,createElement(){return new Element()},addEventListener(){},body:new Element(),activeElement:new Element()};
const location={hash:""};
const window={innerWidth:1200,matchMedia(){return {matches:false,addEventListener(){}}},addEventListener(){},scrollTo(){}};
const ctx=vm.createContext({document,window,location,history:{pushState(a,b,h){location.hash=h}},localStorage:{getItem(){return null},setItem(){}},setInterval(){return 1},clearInterval(){},setTimeout(){return 1},clearTimeout(){},console});
vm.runInContext(fs.readFileSync("course.js","utf8"),ctx);
vm.runInContext(fs.readFileSync("foundations.js","utf8"),ctx);
vm.runInContext(fs.readFileSync("rapid.js","utf8"),ctx);
vm.runInContext(fs.readFileSync("rapid-ui.js","utf8"),ctx);
vm.runInContext(fs.readFileSync("app.js","utf8"),ctx);
const run=s=>vm.runInContext(s,ctx);
assert.equal(get("title").textContent,"System Software Engineer");
assert.equal(run("total"),34);
for(let i=0;i<34;i++){
 run("open("+i+")");
 assert.ok(get("title").textContent);
 assert.equal(run("Boolean(worked[all[index].title] && references[all[index].source])"),true);
 assert.ok(run("current().notes.length")>=3);
 assert.equal(run("Boolean(foundations[current().title].intro && foundations[current().title].terms.length >= 3 && foundations[current().title].example.length && foundations[current().title].trap)"),true);
 assert.equal(get("foundation").hidden,false);
 assert.match(get("below").innerHTML,/End-of-lesson interview check/);
 assert.equal(run("current().questions.length"),2);
 for(let s=0;s<4;s++){
  run("step="+s+";renderStep()");
  assert.match(get("scene").innerHTML,/<svg /);
  assert.ok(get("cueDetail").textContent);
 }
 get("play").onclick();
 assert.equal(get("playText").textContent,"Pause");
 run("stop()");
}
run("done=new Set([0,1]);nav()");
assert.equal(get("percent").textContent,"6%");
const md=run("notesMarkdown()");
assert.match(md,/Virtual memory & page faults/);
assert.match(md,/Manufacturing diagnostics/);
assert.match(md,/JR2030549/);
assert.equal((md.match(/#### Start from the basics/g)||[]).length,34);
assert.equal((md.match(/#### End-of-lesson rapid-fire questions/g)||[]).length,34);
assert.equal((md.match(/#### Worked example/g)||[]).length,34);
console.log("Passed: 34 lessons, 136 walkthrough steps, references, notes export, progress and playback.");

assert.equal(run("rapidBank.length"),222);
assert.equal(run("new Set(rapidBank.map(x=>x.id)).size"),222);
assert.equal(run("rapidBank.every(x=>x.q && x.a && x.follow && x.reply)"),true);
assert.match(md,/Rapid-fire interview bank/);
console.log("Passed: 222 rapid-fire questions and follow-ups.");
