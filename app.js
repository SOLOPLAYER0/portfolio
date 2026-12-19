/* Edit your projects here. Add a repo link to any project: repo:"https://github.com/SOLOPLAYER0/..." */
const GH="https://github.com/SOLOPLAYER0", MAIL="shashankpratush@gmail.com";
const PROJECTS=[
{id:"vinxa",tags:["GenAI","NLP"],name:"VINXA: AI Meeting Intelligence",stat:"real time",
 text:"A voice-controlled assistant that listens to live meetings and turns them into action items, decisions, risks and proactive suggestions. Retrieval gives it memory of earlier context, and it writes the meeting report for you.",
 flow:["Wake word + live speech","Deepgram transcription","LLM reasoning + RAG memory","Actions, decisions, risks","PostgreSQL + report"],stack:["Python","FastAPI","Groq","Deepgram","RAG","PostgreSQL","Supabase"],repo:GH+"/VinxaDevice"},
{id:"signal",tags:["Backend"],name:"Signal Clone: Real-Time Messaging",stat:"WebSockets",
 text:"A real-time chat platform with one-to-one and group conversations, contacts, delivery and read receipts, typing indicators, reactions and online presence.",
 flow:["Next.js client","REST + JWT auth","FastAPI routers","WebSocket events","SQLAlchemy + SQLite"],stack:["Next.js","TypeScript","FastAPI","SQLAlchemy","SQLite","WebSockets","JWT"],repo:GH+"/signal-clone"},
{id:"search",tags:["Vision"],name:"Smart Object Search",stat:"under 30 ms",
 text:"Search live video by typing what you want or by giving an image. Detections are embedded, normalised and indexed, then ranked by cosine similarity. Works with webcam, USB and RTSP/IP cameras.",
 flow:["Camera stream","YOLOv8 detects objects","CLIP embeds each crop","SQLite index","Top-k cosine match"],stack:["PyTorch","YOLOv8","CLIP","OpenCV","CUDA","SQLite"],repo:GH+"/object-tracker"},
{id:"voice",tags:["GenAI","NLP"],name:"AI Desktop Voice Assistant",stat:"9 workflows",
 text:"Controls the desktop by voice. An 11-branch rule router handles deterministic actions, and open questions go to Llama 3.1 8B grounded with retrieval over personal notes. Built end to end, solo.",
 flow:["Speech to text","Rule router","RAG over notes","Llama 3.1 8B on Groq","Text to speech"],stack:["Python","Sentence-Transformers","Groq","PyAutoGUI"],repo:GH+"/desktop-voice-assistant"},
{id:"product",tags:["GenAI","Vision"],name:"Product Description Generator",stat:"image to copy",
 text:"Upload a product photo and get titles, taglines, features and use cases, with control over style, tone and length. Output is validated against a schema.",
 flow:["React upload","FastAPI","BLIP caption","LangChain + LLM","Pydantic validation"],stack:["React","FastAPI","LangChain","BLIP","Hugging Face"],repo:GH+"/product-description-generator"},
{id:"recapture",tags:["Vision"],name:"Screen-Recapture Detector",stat:"~94% val. accuracy",
 text:"Tells whether an image is an original or a photo of a screen. Four experiments on augmentation and fine-tuning closed much of the gap between training and validation.",
 flow:["Input image","Augmentation","Fine-tuned MobileNetV2","Original or recaptured"],stack:["PyTorch","MobileNetV2","Transfer learning"],repo:GH+"/Spot-Screen-Image"},
{id:"imdb",tags:["NLP"],name:"IMDB Sentiment Analysis",stat:"91% test accuracy",
 text:"LSTM, BiLSTM and GRU models trained and benchmarked on IMDB reviews, compared side by side in a live app with confidence scores.",
 flow:["Movie review","LSTM, BiLSTM, GRU","Confidence scores","Streamlit app"],stack:["PyTorch","LSTM","GRU","Streamlit"],repo:GH+"/sentiment-analysis-imdb"}];
const CASE={
signal:["Chat has to feel instant, but the database still has to be the source of truth.","REST handles persistent data and WebSockets carry live events, with JWT protecting both and automatic reconnection on the client.","One-to-one and group chats with receipts, typing indicators, reactions and presence. Backend on Render, frontend on Vercel, documented with HLD, LLD, schema and API contracts."],
vinxa:["Decisions and risks from a meeting get lost in the notes.","Live speech is transcribed, an LLM with retrieval over earlier context pulls out what matters, and a wake word starts voice control.","Action items, decisions, risks and suggestions as the meeting happens, stored in PostgreSQL and compiled into a report."],
search:["Finding something in hours of video means watching it.","YOLOv8 finds the objects, CLIP puts crops and queries in one embedding space, and a top-k cosine search ranks the matches.","Under 30 ms retrieval across webcam, USB and RTSP/IP streams."],
voice:["Voice assistants are either rigid command runners or free chat, and mixing the two breaks reliability.","An 11-branch router sends known actions to deterministic tools and everything else to an LLM grounded in personal notes.","9 desktop workflows controlled by voice, with grounded answers."],
product:["Writing listing copy for every product photo is slow and inconsistent.","BLIP captions the image, LangChain prompts an LLM with the chosen style, tone and length, and Pydantic enforces the output shape.","Titles, taglines, features and use cases from one upload, validated against a schema."],
recapture:["A photo of a screen can pass as an original image.","A fine-tuned MobileNetV2 with augmentation, refined over four experiments to narrow the train and validation gap.","About 94% validation accuracy."],
imdb:["Which recurrent architecture reads review sentiment best?","LSTM, BiLSTM and GRU models trained on the same IMDB data and compared side by side.","91% test accuracy, shown with confidence scores in a live app."]};
const $=s=>document.querySelector(s), el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* soft light that follows the cursor, and lights up card borders */
const glow=$("#glow");
addEventListener("pointermove",e=>{if(e.pointerType==="touch"||calm)return;glow.style.opacity=1;glow.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;
 document.querySelectorAll(".lit").forEach(c=>{const r=c.getBoundingClientRect();c.style.setProperty("--x",e.clientX-r.left+"px");c.style.setProperty("--y",e.clientY-r.top+"px")})});
document.documentElement.addEventListener("pointerleave",()=>glow.style.opacity=0);

/* terminal */
const form=$("#tf");
if(form){const out=$("#out"),inp=$("#ti"),hist=[];let h=0;
 const say=(x,c)=>{const d=el("div",c,x);out.append(d);out.scrollTop=out.scrollHeight};
 const C={help:()=>"about      who I am\nskills     what I work with\nprojects   list projects\nopen <id>  open a project\ncontact    how to reach me\ngithub     my code\nclear      clear the screen",
  about:()=>"Final-year B.Tech CSE (AI/ML), Bennett University.\nCGPA 9.31. I build ML systems from model to interface.",
  skills:()=>"Python C++ Java JavaScript SQL C\nPyTorch scikit-learn XGBoost CNN LSTM Transformers\nLLMs RAG LangChain Hugging Face Prompting\nYOLOv8 CLIP BLIP OpenCV\nFastAPI Pydantic Groq OpenAI Deepgram Docker\nPostgreSQL Supabase MySQL SQLite",
  projects:()=>PROJECTS.map(p=>p.id.padEnd(11)+p.name).join("\n"),
  contact:()=>MAIL,
  github:()=>{open(GH,"_blank","noopener");return GH},
  "sudo hire shashank":()=>"Permission granted. Send the offer to "+MAIL};
 function run(raw){const v=raw.trim().toLowerCase();if(!v)return;hist.push(raw);h=hist.length;say("$ "+raw,"you");
  if(v==="clear")return out.replaceChildren();
  if(v.startsWith("open ")){const p=PROJECTS.find(p=>p.id===v.slice(5).trim());if(p){location.href="projects.html#"+p.id;return}return say("No project with that id. Type: projects")}
  say(Object.hasOwn(C,v)?C[v]():"Command not found. Type: help")}
 form.onsubmit=e=>{e.preventDefault();run(inp.value);inp.value=""};
 inp.onkeydown=e=>{if(e.key==="ArrowUp"&&h>0){e.preventDefault();inp.value=hist[--h]}if(e.key==="ArrowDown"){h=Math.min(h+1,hist.length);inp.value=hist[h]||""}};
 document.querySelectorAll("[data-run]").forEach(b=>b.onclick=()=>run(b.dataset.run));
 addEventListener("keydown",e=>{if(e.key==="/"&&document.activeElement!==inp){e.preventDefault();inp.focus()}});
 say("Type help, or tap a command below. Press / to jump here.")}

/* selected work on the home page */
const top3=$("#top3");
if(top3)for(const p of PROJECTS.slice(0,3)){const a=el("a","card lit");a.href="projects.html#"+p.id;a.append(el("strong",null,p.stat),el("h3",null,p.name),el("p",null,p.stack.slice(0,4).join(", ")));top3.append(a)}

/* projects page */
const list=$("#list");
if(list){for(const p of PROJECTS){const a=el("article","proj lit");a.id=p.id;a.dataset.tags=p.tags.join(" ");
  const hd=el("div","phead");hd.append(el("h2",null,p.name),el("span","stat",p.stat));
  const fl=el("ol","flow");fl.setAttribute("aria-label","How it works");p.flow.forEach(s=>fl.append(el("li",null,s)));
  const ac=el("div","acts"),ch=el("div","chips");p.stack.forEach(s=>ch.append(el("span","chip",s)));
  const bt=el("div","chips"),run=el("button","btn","Trace the pipeline");let timers=[];
  run.onclick=()=>{timers.forEach(clearTimeout);const L=[...fl.children];L.forEach(x=>x.classList.remove("on"));
   timers=L.map((x,i)=>setTimeout(()=>{L.forEach(y=>y.classList.remove("on"));x.classList.add("on")},i*550))};
  bt.append(run);if(p.repo){const r=el("a","btn alt","View code");r.href=p.repo;r.target="_blank";r.rel="noopener";bt.append(r)}
  ac.append(ch,bt);const cs=el("dl","case");["Problem","Approach","Result"].forEach((k,i)=>{const d=el("div");d.append(el("dt",null,k),el("dd",null,CASE[p.id][i]));cs.append(d)});a.append(hd,el("p",null,p.text),cs,fl,ac);list.append(a)}
 const f=$("#filters");["All","Backend","Vision","GenAI","NLP"].forEach((t,i)=>{const b=el("button","chip",t);b.setAttribute("aria-pressed",!i);
  b.onclick=()=>{[...f.children].forEach(x=>x.setAttribute("aria-pressed",x===b));[...list.children].forEach(a=>a.hidden=t!=="All"&&!a.dataset.tags.includes(t))};f.append(b)});
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()}

/* resume button appears once resume.pdf is uploaded */
if(document.querySelector(".cv"))fetch("resume.pdf",{method:"HEAD"}).then(r=>{if(r.ok&&(r.headers.get("content-type")||"").includes("pdf"))document.querySelectorAll(".cv").forEach(b=>b.hidden=false)}).catch(()=>{});

/* fireflies, behind the content */
(function(){
 if(calm)return;
 const c=el("canvas");c.id="flies";c.setAttribute("aria-hidden","true");document.body.prepend(c);
 const x=c.getContext("2d");let W,H,F,id,on=true,last=0,FLY="230,255,150";const readFly=()=>{FLY=getComputedStyle(document.documentElement).getPropertyValue("--fly").trim()||FLY};readFly();addEventListener("themechange",readFly);
 try{on=localStorage.getItem("flies")!=="off"}catch{}
 function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
  F=Array.from({length:Math.min(46,W/24|0)},()=>({x:Math.random()*W,y:Math.random()*H,a:Math.random()*6.3,s:.008+Math.random()*.018,r:1+Math.random()*1.4,p:Math.random()*6.3}))}
 function frame(t){const dt=Math.min(t-last,50);last=t;x.clearRect(0,0,W,H);
  for(const f of F){f.a+=(Math.random()-.5)*.16;f.x=(f.x+Math.cos(f.a)*f.s*dt+W)%W;f.y=(f.y+Math.sin(f.a)*f.s*dt+H)%H;
   const o=.15+.75*Math.max(0,Math.sin(t/900+f.p)),g=x.createRadialGradient(f.x,f.y,0,f.x,f.y,f.r*7);
   g.addColorStop(0,`rgba(${FLY},${o})`);g.addColorStop(.2,`rgba(${FLY},${o*.45})`);g.addColorStop(1,`rgba(${FLY},0)`);
   x.fillStyle=g;x.beginPath();x.arc(f.x,f.y,f.r*7,0,7);x.fill()}
  id=requestAnimationFrame(frame)}
 const b=el("button","chip");b.type="button";
 function set(v){on=v;cancelAnimationFrame(id);x.clearRect(0,0,W,H);b.textContent=v?"Fireflies on":"Fireflies off";b.setAttribute("aria-pressed",v);
  if(v)id=requestAnimationFrame(t=>{last=t;frame(t)});try{localStorage.setItem("flies",v?"on":"off")}catch{}}
 b.onclick=()=>set(!on);const li=el("li");li.append(b);$("nav ul").append(li);
 addEventListener("resize",size);size();set(on);
})();

/* hero illustration: a text query picks out an object */
(function(){const box=$("#qs");if(!box)return;
 const Q=[["something to drink from","mug"],["something to type on","laptop"],["something to read","book"],["something green and alive","plant"]];
 let timer;
 function pick(i){document.querySelectorAll(".ob").forEach(o=>o.classList.toggle("hit",o.dataset.o===Q[i][1]));
  [...box.children].forEach((b,j)=>b.setAttribute("aria-pressed",i===j));$("#ans").textContent=`"${Q[i][0]}" matches the ${Q[i][1]}.`}
 Q.forEach((q,i)=>{const b=el("button","chip",q[0]);b.type="button";b.onclick=()=>{clearInterval(timer);pick(i)};box.append(b)});
 pick(0);if(!calm){let n=0;timer=setInterval(()=>pick(n=(n+1)%Q.length),3200)}})();

/* copy the email address, for visitors without a mail app */
(function(){const b=$("#copy");if(!b)return;
 b.onclick=()=>{const done=t=>{b.textContent=t;setTimeout(()=>b.textContent="Copy email",2000)};
  (navigator.clipboard?navigator.clipboard.writeText(MAIL):Promise.reject()).then(()=>done("Copied"),()=>done("Select and copy the address"))}})();
