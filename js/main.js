{
/* feature strip */
const N=39,K=15;
const cols=document.getElementById('cols'),count=document.getElementById('count');
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const h=[...Array(N)].map(()=>0.35+rnd()*0.65);
const keep=new Set([...h.keys()].sort((a,b)=>h[b]-h[a]).slice(0,K));
cols.innerHTML=h.map((v,i)=>`<span style="height:${Math.round(v*100)}%" class="${keep.has(i)?'k':'x'}"></span>`).join('');
const bars=[...cols.children];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const finish=()=>{cols.classList.add('done');bars.forEach((b,i)=>{if(!keep.has(i))b.style.height='10%'});count.textContent='39 → 15 features'};
const reset=()=>{cols.classList.remove('done');bars.forEach((b,i)=>b.style.height=Math.round(h[i]*100)+'%');count.textContent='39 features'};
const run=()=>{reset();if(reduce){finish();return}setTimeout(finish,900)};
document.getElementById('again').addEventListener('click',run);
if('IntersectionObserver' in window){const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){run();io.disconnect()}},{threshold:.4});io.observe(cols)}else finish();

/* content lists */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const skills=[["Security",["Intrusion detection","Network security","IoT security","Malware analysis","Threat detection","Cryptography"]],["Machine learning",["Feature selection","Metaheuristics (ACO, GWO, PSO)","Deep learning (1D-CNN, MLP)","Imbalanced data","scikit-learn","Model evaluation"]],["Programming and tools",["Python","C","C++","Java","SQL","Linux","Git and GitHub","Jupyter","Google Colab","VS Code"]]];
document.getElementById('sk').innerHTML=skills.map(([t,l])=>`<div><h3>${esc(t)}</h3><ul>${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');

const certs=[["Cybersecurity Professional Certificate","Palo Alto Networks","2024"],["Introduction to Cybersecurity Tools and Cyberattacks","IBM","2024"],["Network Security Fundamentals","Palo Alto Networks","2024"],["Cloud Security Fundamentals","Palo Alto Networks","2024"],["Malware Analysis programme, 40 hours","MNIT Jaipur","2025"],["Cloud Computing, Elite","NPTEL, IIT Kharagpur","2025"],["Systems Security sub-track","Internet Society","2026"]];
document.getElementById('certrows').innerHTML=certs.map(([a,b,c])=>`<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join('');

const projs=[["IoT SecureGuard","IIC, Sri Sathya Sai Institute, 2025."],["Online Voting System","Java, 2024."],["Bank Management System","C, 2024."],["Secure command-line meeting scheduler","2022 to 2023."]];
document.getElementById('projrows').innerHTML=projs.map(([a,b])=>`<article class="item"><h3>${esc(a)}</h3><p class="meta">${esc(b)}</p></article>`).join('');

/* audience switch */
const segs=[...document.querySelectorAll('.seg button')];
const setMode=m=>{document.body.dataset.mode=m;segs.forEach(x=>x.setAttribute('aria-pressed',x.dataset.m===m));try{localStorage.setItem('mode',m)}catch(e){}};
segs.forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.m)));
try{const m=localStorage.getItem('mode');if(m==='research'||m==='pro')setMode(m)}catch(e){}

/* copy email */
document.getElementById('copy').addEventListener('click',async()=>{const o=document.getElementById('copied');try{await navigator.clipboard.writeText('omekmhd@gmail.com');o.textContent='Address copied.'}catch(e){o.textContent='Copy is blocked here. The address is omekmhd@gmail.com.'}});

/* assistant: answers only from facts on this page */
const KB=[
 {k:["research","work on","study","topic","focus","what do"],a:"Omer works on lightweight intrusion detection for IoT networks: choosing a small set of traffic features so attacks can be detected cheaply on small devices."},
 {k:["paper","publication","springer","publish","ic2ns"],a:"He is first author of “A Lightweight and Adaptive Intrusion Detection Framework for IoT Using Smart Feature Selection”, IC2NS² 2026, Springer LNNS (in press). It reached 99.89% accuracy on UNSW Bot-IoT with 10 features, at 0.087 ms per sample."},
 {k:["project","final","cnn","ciciot","deep"],a:"His final-year project used CICIoT2023 with 34 attack classes. Filter, embedded and swarm selectors voted 39 features down to 15, and a 1D-CNN reached 90.7% accuracy and 89.4% weighted F1."},
 {k:["master","phd","study","admission","supervis","2027"],a:"He is applying for a research Master's starting in 2027, in IoT security, intrusion detection or related areas. Email omekmhd@gmail.com."},
 {k:["job","hire","role","work","available","employ","position"],a:"He is open to a first role in security operations or IoT security, and is building knowledge of GRC and ISO 27001. Email omekmhd@gmail.com."},
 {k:["skill","python","tool","language","program"],a:"Python, C, C++, Java, SQL and Linux; scikit-learn and deep learning (1D-CNN, MLP); feature selection with ACO, GWO and PSO; network and IoT security, malware analysis."},
 {k:["certif","palo","ibm","course"],a:"Palo Alto Networks Cybersecurity Professional Certificate plus network and cloud security fundamentals, IBM cybersecurity tools, a 40-hour malware analysis programme at MNIT Jaipur, NPTEL Cloud Computing (Elite) and the Internet Society Systems Security sub-track."},
 {k:["intern","experience","pinnacle"],a:"Cybersecurity intern at Pinnacle Labs, July to August 2025: threat detection, security analysis and incident response tasks."},
 {k:["gpa","cgpa","grade","degree","university","education","cgu"],a:"B.Tech in Computer Science and Engineering (IoT and Cybersecurity), C.V. Raman Global University, 2022 to 2026. CGPA 8.09/10, 10/10 in the final semester."},
 {k:["from","sudan","country","where"],a:"Omer is from Sudan and studied in India. He wants to help secure the connected systems that Sudan will rebuild on."},
 {k:["contact","email","reach","mail","cv"],a:"Email omekmhd@gmail.com, or use the Download CV button. LinkedIn and GitHub links are in the Contact section."},
 {k:["language","arabic","english","german"],a:"Arabic (native), English (fluent), German (basic)."}
];
const log=document.getElementById('log'),panel=document.getElementById('panel'),openB=document.getElementById('open'),q=document.getElementById('q');
const answer=t=>{const s=t.toLowerCase();let best=null,score=0;for(const e of KB){const n=e.k.filter(k=>s.includes(k)).length;if(n>score){score=n;best=e}}return best?best.a:"I don't have that on this page. Please email Omer at omekmhd@gmail.com."};
const say=t=>{if(!t.trim())return;log.insertAdjacentHTML('beforeend',`<div class="q">${esc(t)}</div><div class="a">${esc(answer(t))}</div>`);log.scrollTop=log.scrollHeight};
document.getElementById('sugg').innerHTML=["What is his research?","Is he open to a job?","Which certificates?","How to contact him?"].map(x=>`<button type="button">${x}</button>`).join('');
document.getElementById('sugg').addEventListener('click',e=>{if(e.target.tagName==='BUTTON')say(e.target.textContent)});
document.getElementById('askf').addEventListener('submit',e=>{e.preventDefault();say(q.value);q.value=''});
const toggle=o=>{panel.classList.toggle('open',o);openB.setAttribute('aria-expanded',o);if(o)q.focus()};
openB.addEventListener('click',()=>toggle(!panel.classList.contains('open')));
document.getElementById('close').addEventListener('click',()=>{toggle(false);openB.focus()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('open')){toggle(false);openB.focus()}});
}
