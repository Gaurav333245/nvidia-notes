const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const file=name=>path.join(__dirname,name);
const read=name=>fs.readFileSync(file(name),"utf8");
// Synchronize the runnable example into the offline lesson notebook.
let course=read("course.js");
const stress=read("examples/stress_harness.cpp").trimEnd();
const synced=course.replace(/^modules\[4\]\.lessons\[0\]\.code = .*;$/m,()=>"modules[4].lessons[0].code = "+JSON.stringify(stress)+";");
if(synced!==course){fs.writeFileSync(file("course.js"),synced);course=synced;}
let html=read("index.html");
html=html.replace('<link rel="stylesheet" href="styles.css">',()=>"<style>\n"+read("styles.css")+"\n</style>");
for(const name of ["course.js","foundations.js","rapid.js","rapid-ui.js","app.js"]){
 html=html.replace('<script src="'+name+'" defer></script>',"");
}
const safe=s=>s.replace(/<\/script/gi,"<\\/script");
html=html.replace("</body>",()=>"<script>\n"+safe(course)+"\n</script>\n<script>\n"+safe(read("foundations.js"))+"\n</script>\n<script>\n"+safe(read("rapid.js"))+"\n</script>\n<script>\n"+safe(read("rapid-ui.js"))+"\n</script>\n<script>\n"+safe(read("app.js"))+"\n</script>\n</body>");
fs.writeFileSync(file("systems-study-lab.html"),html);
// Export the same notebook as a readable Markdown document.
const app=read("app.js");
const exporter=app.slice(app.indexOf("function notesMarkdown(){"),app.indexOf("function downloadNotes(){"));
const markdown=vm.runInNewContext(course+"\n"+read("foundations.js")+"\n"+read("rapid.js")+"\nconst number=n=>String(n).padStart(2,'0');\n"+exporter+"\nnotesMarkdown();");
fs.writeFileSync(file("systems-study-notes.md"),markdown);
const rapid=vm.runInNewContext(read("rapid.js")+";rapidMarkdown()");
fs.writeFileSync(file("rapid-fire-notes.md"),rapid);
console.log("Built standalone HTML and Markdown notes, including rapid-fire-notes.md");
