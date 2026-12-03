/* ==========================================================
   Omer Kamal: Portfolio scripts
   ========================================================== */

/* ---------------- SETTINGS: edit these ---------------- */
const CONFIG = {
  email: "omekmhd@gmail.com",
  linkedin: "https://www.linkedin.com/in/omer-kamal-mohammed-abdalrhman-773986204",
  github: "https://github.com/Omer123tt",
};

/* ---------------- PROJECTS: edit / add here ----------------
   Pictures live in images/projects/. To add real photos or screenshots,
   copy them there and list them in photos: [...] */
const PROJECTS = [
  {
    id: "paper", cat: "research security", label: "Springer publication · first author",
    title: "Lightweight IoT Intrusion Detection with Consensus Feature Selection",
    icon: "fa-shield-halved", ph: "linear-gradient(135deg,#22d3ee,#2563eb 55%,#1e1b4b)",
    summary: "Random Forest, Ant Colony and Grey Wolf rank IoT traffic features; only the features they agree on are kept, and Logistic Regression detects attacks.",
    details: [
      "Published at IC2NS² 2026, Springer Lecture Notes in Networks and Systems (in press); accepted Dec 2025, presented Jan 2026.",
      "Co-authors: Raj Vikram, Mhamad Bakro and Hussein Dawod.",
      "Evaluated on the UNSW Bot-IoT dataset.",
      "Designed to be small and fast enough for edge and IoT devices.",
    ],
    impact: "99.89% accuracy with only 10 features and 0.087 ms per sample.",
    tags: ["Python", "scikit-learn", "Random Forest", "ACO", "GWO", "Logistic Regression", "Bot-IoT"],
    photos: ["images/projects/paper-1.svg", "images/projects/paper-2.svg"],
  },
  {
    id: "dl", cat: "research security", label: "B.Tech major project · deep learning",
    title: "Lightweight Deep Learning-Based IoT Intrusion Detection",
    icon: "fa-brain", ph: "linear-gradient(135deg,#a855f7,#6366f1 50%,#0e7490)",
    summary: "Filter, embedded and swarm selectors (PSO, ACO, GWO) vote by Borda count to cut 39 features to 15, then a compact 1D-CNN classifies 34 attack classes.",
    details: [
      "Dataset: CICIoT2023 with 34 attack classes.",
      "Multi-stage feature selection combined by Borda voting: 39 → 15 features.",
      "Compact 1D-CNN classifier for low-cost deployment.",
      "Team project with Abubakar Yusuf, supervised by Dr. Raj Vikram; final report March 2026.",
    ],
    impact: "90.7% accuracy and 89.4% weighted F1 across 34 classes.",
    tags: ["Python", "1D-CNN", "PSO", "ACO", "GWO", "CICIoT2023"],
    photos: ["images/projects/dl-1.svg", "images/projects/dl-2.svg"],
  },
  {
    id: "secureguard", cat: "security", label: "IoT security project",
    title: "IoT SecureGuard",
    icon: "fa-house-signal", ph: "linear-gradient(135deg,#14b8a6,#0e7490 55%,#0f172a)",
    summary: "An IoT security project presented at IIC, Sri Sathya Sai Institute, in 2025.",
    details: ["Project on protecting connected IoT devices, presented at IIC, Sri Sathya Sai Institute (2025)."],
    impact: "Applied IoT security work outside the research lab.",
    tags: ["IoT", "Security", "2025"],
    photos: ["images/projects/secureguard-1.svg"],
  },
  {
    id: "intern", cat: "security", label: "Internship · Pinnacle Labs",
    title: "Threat Detection & Incident Response Tasks",
    icon: "fa-user-shield", ph: "linear-gradient(135deg,#f472b6,#7c3aed 55%,#0f172a)",
    summary: "Practical tasks and projects in threat detection, security analysis and incident response during a four-week virtual internship.",
    details: ["Cybersecurity internship at Pinnacle Labs, July to August 2025.", "Certificate awarded with commendable performance (ID PL/2025/JULP1/304)."],
    impact: "Hands-on practice on the defensive side of security.",
    tags: ["Threat detection", "Security analysis", "Incident response"],
    photos: ["images/projects/intern-1.svg"],
  },
  {
    id: "voting", cat: "software", label: "Java application",
    title: "Online Voting System",
    icon: "fa-check-to-slot", ph: "linear-gradient(135deg,#60a5fa,#2563eb 55%,#0f172a)",
    summary: "A Java voting application built in March and April 2024.",
    details: ["Built in Java, March to April 2024."],
    impact: "Practice in object-oriented design and data integrity.",
    tags: ["Java", "OOP"],
    photos: ["images/projects/voting-1.svg"],
  },
  {
    id: "bank", cat: "software", label: "C application",
    title: "Bank Management System",
    icon: "fa-building-columns", ph: "linear-gradient(135deg,#34d399,#0e7490 55%,#0f172a)",
    summary: "A bank management program written in C, October to December 2024.",
    details: ["Built in C, October to December 2024."],
    impact: "Practice in low-level programming and record handling.",
    tags: ["C", "File handling"],
    photos: ["images/projects/bank-1.svg"],
  },
  {
    id: "scheduler", cat: "software security", label: "Command-line tool",
    title: "Secure Command-Line Meeting Scheduler",
    icon: "fa-terminal", ph: "linear-gradient(135deg,#94a3b8,#334155 55%,#0f172a)",
    summary: "A command-line meeting scheduler with security in mind, December 2022 to January 2023.",
    details: ["Built December 2022 to January 2023."],
    impact: "An early project combining programming and security basics.",
    tags: ["CLI", "Security"],
    photos: ["images/projects/scheduler-1.svg"],
  },
  {
    id: "volunteer", cat: "community", label: "Volunteering · Sudan",
    title: "Community Education, COVID-19 & Flood Relief",
    icon: "fa-hand-holding-heart", ph: "linear-gradient(135deg,#fbbf24,#b45309 55%,#0f172a)",
    summary: "Volunteer work in Sudan with the Maarif Organization and local community groups.",
    details: ["Community education volunteer, March to July 2019.", "COVID-19 support with the Maarif Organization, March to August 2020.", "Flood relief with the Maarif Organization, August to September 2020."],
    impact: "Support for families and students during hard years in Sudan.",
    tags: ["Community", "Relief work", "Education"],
    photos: ["images/projects/volunteer-1.svg"],
  },
];

/* ======================================================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

document.getElementById("year").textContent = new Date().getFullYear();

/* ---------------- Navbar ---------------- */
const nav = $("#nav"), burger = $("#burger"), navLinks = $("#navLinks"), toTop = $("#toTop");
burger.addEventListener("click", () => { burger.classList.toggle("open"); navLinks.classList.toggle("open"); });
$$("#navLinks a").forEach((a) => a.addEventListener("click", () => { burger.classList.remove("open"); navLinks.classList.remove("open"); }));
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 40);
  toTop.classList.toggle("show", window.scrollY > 700);
  let current = "";
  $$("section[id]").forEach((s) => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  $$("#navLinks a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
});
toTop.addEventListener("click", () => window.scrollTo({ top: 0 }));

/* ---------------- Typing effect ---------------- */
const roles = [
  "IoT Security Researcher",
  "Intrusion Detection · Machine Learning",
  "Springer first author",
  "Cybersecurity graduate",
];
(function type(i = 0, j = 0, del = false) {
  const el = $("#typed"), word = roles[i];
  el.textContent = word.slice(0, j);
  if (!del && j === word.length) return setTimeout(() => type(i, j, true), 1800);
  if (del && j === 0) return setTimeout(() => type((i + 1) % roles.length, 0, false), 300);
  setTimeout(() => type(i, j + (del ? -1 : 1), del), del ? 35 : 70);
})();

/* ---------------- Reveal + counters + skill bars ---------------- */
$$(".bar").forEach((b) => { const f = document.createElement("i"); f.className = "fill"; b.appendChild(f); });
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("visible");
    $$(".bar", e.target).forEach((b) => ($(".fill", b).style.width = b.dataset.w + "%"));
    io.unobserve(e.target);
  });
}, { threshold: 0.12 });
$$(".reveal").forEach((el) => io.observe(el));

const countIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.count, suf = el.dataset.suffix || "";
    let start = null;
    const step = (t) => {
      start ??= t;
      const p = Math.min((t - start) / 1600, 1);
      const dec = +(el.dataset.dec || 0); el.textContent = (target * (1 - Math.pow(1 - p, 3))).toFixed(dec) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    countIO.unobserve(el);
  });
}, { threshold: 0.5 });
$$("[data-count]").forEach((el) => countIO.observe(el));

/* ---------------- Energy-grid background canvas ---------------- */
(function bg() {
  const c = $("#bg-canvas"), ctx = c.getContext("2d");
  let w, h, pts;
  const init = () => {
    w = c.width = innerWidth; h = c.height = innerHeight;
    const n = Math.min(70, Math.floor((w * h) / 22000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3 }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    pts.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 140) { ctx.strokeStyle = `rgba(34, 211, 238,${0.12 * (1 - d / 140)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      }
      ctx.fillStyle = i % 5 === 0 ? "rgba(59, 130, 246,.7)" : "rgba(34, 211, 238,.5)";
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2); ctx.fill();
    });
    requestAnimationFrame(draw);
  };
  addEventListener("resize", init);
  init();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) draw();
})();

/* ---------------- Projects + photo attach ---------------- */
const store = {
  get(id) { try { return JSON.parse(localStorage.getItem("proj_" + id) || "[]"); } catch { return []; } },
  set(id, arr) {
    try { localStorage.setItem("proj_" + id, JSON.stringify(arr)); return true; }
    catch { alert("Browser storage is full. For many photos, put them in images/projects/ and list them in js/main.js."); return false; }
  },
};
// Upload buttons only show when previewing locally (not to website visitors)
const canUpload = location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);
const allPhotos = (p) => [...p.photos, ...store.get(p.id)];

// Shrink uploaded photos so they fit in browser storage
function compress(file, max = 1280) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => {
      const img = new Image();
      img.onload = () => {
        const s = Math.min(1, max / Math.max(img.width, img.height));
        const cv = document.createElement("canvas");
        cv.width = img.width * s; cv.height = img.height * s;
        cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
        res(cv.toDataURL("image/jpeg", 0.8));
      };
      img.onerror = rej; img.src = r.result;
    };
    r.onerror = rej; r.readAsDataURL(file);
  });
}
function pickPhotos(project) {
  const inp = document.createElement("input");
  inp.type = "file"; inp.accept = "image/*"; inp.multiple = true;
  inp.onchange = async () => {
    const added = [];
    for (const f of inp.files) { try { added.push(await compress(f)); } catch {} }
    if (added.length && store.set(project.id, [...store.get(project.id), ...added])) { renderProjects(); openModal(project.id); }
  };
  inp.click();
}

const placeholder = (p, big) =>
  `<div class="p-placeholder" style="--ph:${p.ph}"><div><i class="fa-solid ${p.icon}"></i><small>${big ? "No photos yet. Click “Add photos” to attach" : "Project photos coming soon"}</small></div></div>`;

function renderProjects() {
  $("#projectsGrid").innerHTML = PROJECTS.map((p) => {
    const ph = allPhotos(p);
    return `
    <article class="project reveal visible" data-cat="${p.cat}">
      <div class="p-media" data-open="${p.id}">
        ${ph.length ? `<img src="${ph[0]}" alt="${p.title}" loading="lazy" />` : placeholder(p)}
        ${ph.length > 1 ? `<span class="p-count"><i class="fa-solid fa-images"></i> ${ph.length}</span>` : ""}
        ${canUpload ? `<button class="p-upload" data-upload="${p.id}" title="Attach photos"><i class="fa-solid fa-camera"></i></button>` : ""}
      </div>
      <div class="p-body">
        <span class="p-cat">${p.label}</span>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="p-impact"><i class="fa-solid fa-star"></i> ${p.impact}</div>
        <button class="p-more" data-open="${p.id}">View details <i class="fa-solid fa-arrow-right"></i></button>
      </div>
    </article>`;
  }).join("");
  applyFilter();
}
let filter = "all";
function applyFilter() { $$(".project").forEach((el) => el.classList.toggle("hide", filter !== "all" && !el.dataset.cat.split(" ").includes(filter))); }
$$("#filters .chip").forEach((b) => b.addEventListener("click", () => {
  $$("#filters .chip").forEach((x) => x.classList.remove("active"));
  b.classList.add("active"); filter = b.dataset.filter; applyFilter();
}));
$("#projectsGrid").addEventListener("click", (e) => {
  const up = e.target.closest("[data-upload]");
  if (up) { e.stopPropagation(); return pickPhotos(PROJECTS.find((p) => p.id === up.dataset.upload)); }
  const op = e.target.closest("[data-open]");
  if (op) openModal(op.dataset.open);
});

const modal = $("#projectModal");
function openModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  const local = store.get(p.id);
  const gallery = [
    ...p.photos.map((src) => `<div class="g-item"><img src="${src}" alt="${p.title} photo" loading="lazy" /></div>`),
    ...local.map((src, i) => `<div class="g-item"><img src="${src}" alt="${p.title} photo" /><button class="g-del" data-del="${i}" title="Remove"><i class="fa-solid fa-trash"></i></button></div>`),
  ];
  $("#modalGallery").innerHTML = gallery.length ? gallery.join("") : placeholder(p, true);
  $("#modalBody").innerHTML = `
    <span class="p-cat">${p.label}</span>
    <h3>${p.title}</h3>
    <p>${p.summary}</p>
    <ul style="margin:0 0 16px 18px;list-style:disc;color:var(--text-2)">${p.details.map((d) => `<li style="margin:6px 0">${d}</li>`).join("")}</ul>
    <div class="p-impact" style="margin-bottom:16px"><i class="fa-solid fa-star"></i> <strong>Impact:</strong> ${p.impact}</div>
    <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
    ${canUpload ? `<button class="btn btn-primary btn-sm" id="modalAdd"><i class="fa-solid fa-camera"></i> Add photos</button>` : ""}`;
  if (canUpload) $("#modalAdd").onclick = () => pickPhotos(p);
  $$("[data-del]", modal).forEach((b) => (b.onclick = () => {
    const arr = store.get(p.id); arr.splice(+b.dataset.del, 1); store.set(p.id, arr); renderProjects(); openModal(p.id);
  }));
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
}
/* Lightbox: click a gallery photo to see it full size; arrows / swipe to move */
const lb = document.createElement("div");
lb.className = "lightbox";
lb.innerHTML = '<button class="lb-btn lb-close" aria-label="Close">&times;</button><button class="lb-btn lb-prev" aria-label="Previous">&#8249;</button><img alt="" /><button class="lb-btn lb-next" aria-label="Next">&#8250;</button><span class="lb-count"></span>';
document.body.appendChild(lb);
let lbList = [], lbIdx = 0;
const lbShow = (i) => { lbIdx = (i + lbList.length) % lbList.length; $("img", lb).src = lbList[lbIdx]; $(".lb-count", lb).textContent = `${lbIdx + 1} / ${lbList.length}`; };
const lbClose = () => lb.classList.remove("open");
$("#modalGallery").addEventListener("click", (e) => {
  const img = e.target.closest(".g-item img");
  if (!img || e.target.closest("[data-del]")) return;
  lbList = $$("#modalGallery .g-item img").map((x) => x.src);
  lbShow(lbList.indexOf(img.src)); lb.classList.add("open");
});
$(".lb-prev", lb).onclick = (e) => { e.stopPropagation(); lbShow(lbIdx - 1); };
$(".lb-next", lb).onclick = (e) => { e.stopPropagation(); lbShow(lbIdx + 1); };
$(".lb-close", lb).onclick = lbClose;
lb.addEventListener("click", (e) => { if (e.target === lb) lbClose(); });
let lbX = null;
lb.addEventListener("touchstart", (e) => (lbX = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => { if (lbX === null) return; const dx = e.changedTouches[0].clientX - lbX; if (Math.abs(dx) > 40) lbShow(lbIdx + (dx < 0 ? 1 : -1)); lbX = null; });
document.addEventListener("keydown", (e) => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "ArrowRight") lbShow(lbIdx + 1);
  if (e.key === "ArrowLeft") lbShow(lbIdx - 1);
  if (e.key === "Escape") { e.stopImmediatePropagation(); lbClose(); }
}, true);
const closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); };
$("#modalClose").onclick = closeModal;
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeModal(); toggleChat(false); } });
renderProjects();

/* ---------------- Contact form → opens the visitor's email app ---------------- */
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const text = `Name: ${d.name}\nEmail: ${d.email}\nUniversity / Company: ${d.company || "-"}\nReason: ${d.reason}\n\n${d.message}`;
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Portfolio: " + d.reason)}&body=${encodeURIComponent(text)}`;
  const st = $("#formStatus"); st.className = "form-status ok";
  st.textContent = "✅ Your email app is opening with the message ready. Press Send there.";
});

/* ---------------- Chatbot (rule-based, no API key needed) ---------------- */
const KB = [
  { k: ["hi", "hello", "hey", "salam", "good morning", "good evening"], a: "Hello! 👋 I'm Omer's virtual assistant. Ask me about his research, publication, skills, projects or how to contact him." },
  { k: ["who", "about", "introduce", "yourself", "summary", "omer"], a: "Omer Kamal is an <b>IoT security researcher</b> and a 2026 B.Tech graduate in Computer Science and Engineering (IoT and Cybersecurity) from C.V. Raman Global University, India. He builds lightweight intrusion detection for IoT networks. <a href='#about'>More →</a>" },
  { k: ["research", "paper", "publication", "springer", "publish", "ic2ns", "author"], a: "📚 <b>First-author paper</b>, IC2NS² 2026, Springer LNNS (in press): consensus feature selection with Random Forest, Ant Colony and Grey Wolf, then Logistic Regression. <b>99.89% accuracy</b> on UNSW Bot-IoT with <b>10 features</b> and 0.087 ms per sample. <a href='#research'>Read more →</a>" },
  { k: ["project", "portfolio", "deep", "cnn", "ciciot", "major"], a: "🧪 Highlights: Springer IDS paper · deep-learning IDS on CICIoT2023 (39 → 15 features, 1D-CNN, 90.7% accuracy, 34 classes) · IoT SecureGuard · Java voting system · C bank system. <a href='#projects'>See all →</a>" },
  { k: ["skill", "tool", "python", "language", "programming", "java", "linux", "ml", "machine learning", "ai"], a: "🛠️ <b>Security:</b> IDS, IoT and network security, threat detection, malware analysis.<br>🧠 <b>ML:</b> feature selection, ACO/GWO/PSO, 1D-CNN, scikit-learn.<br>💻 <b>Code:</b> Python, C, C++, Java, SQL, Linux, Git. <a href='#skills'>Details →</a>" },
  { k: ["experience", "work", "intern", "pinnacle", "job"], a: "💼 <b>Undergraduate researcher</b>, CGU (2025 to Jan 2026)<br>🛡️ <b>Cybersecurity intern</b>, Pinnacle Labs (Jul to Aug 2025): threat detection, security analysis, incident response. <a href='#experience'>More →</a>" },
  { k: ["education", "degree", "study", "university", "cgpa", "gpa", "cgu", "scholarship"], a: "🎓 B.Tech CSE (IoT &amp; Cybersecurity), C.V. Raman Global University, 2022 to 2026. <b>CGPA 8.09</b>, 10/10 in the final semester, full academic scholarship. <a href='#education'>More →</a>" },
  { k: ["certif", "palo alto", "ibm", "course", "malware", "nptel"], a: "📜 Palo Alto Networks (Cybersecurity Professional, Network Security, Cloud Security), IBM cybersecurity tools, MNIT Jaipur malware analysis (40 h), NPTEL Cloud Computing (Elite), Internet Society Systems Security. <a href='#education'>See all →</a>" },
  { k: ["available", "hire", "open", "master", "phd", "opportunit", "supervis", "position"], a: "✅ Omer is applying for a <b>research Master's in 2027</b> and is open to <b>cybersecurity and IoT security roles</b>. <a href='#contact'>Get in touch →</a>" },
  { k: ["grc", "iso", "27001", "governance", "compliance"], a: "📋 Omer is learning <b>GRC and ISO 27001</b>, so that detection fits into how organisations manage risk." },
  { k: ["sudan", "from", "where", "country", "nationality"], a: "🇸🇩 Omer is from Sudan and studied in India. He wants to help secure the connected devices that rebuilding countries will rely on." },
  { k: ["speak", "arabic", "english", "german"], a: "🗣️ Arabic: native · English: fluent · German: basic." },
  { k: ["contact", "email", "mail", "reach", "linkedin", "github", "message"], a: `📧 <a href="mailto:${CONFIG.email}">${CONFIG.email}</a><br>🔗 <a href="${CONFIG.linkedin}" target="_blank" rel="noopener">LinkedIn</a> · <a href="${CONFIG.github}" target="_blank" rel="noopener">GitHub</a>` },
  { k: ["cv", "resume", "download"], a: "📄 <a href='cv/Omer_Kamal_CV.pdf' download>Download Omer's CV (PDF)</a>." },
  { k: ["thank", "thanks", "great", "awesome", "cool", "shukran"], a: "You're welcome! 😊 You can also message Omer directly from the <a href='#contact'>contact form</a>." },
];
const QUICK = ["Who is Omer?", "Research paper", "Projects", "Skills", "Is he available?", "Download CV", "Contact"];

const chat = $("#chat"), body = $("#chatBody");
function addMsg(html, who = "bot") { const m = document.createElement("div"); m.className = "msg " + who; m.innerHTML = html; body.appendChild(m); body.scrollTop = body.scrollHeight; }
function reply(text) {
  const q = text.toLowerCase();
  let best = null, score = 0;
  KB.forEach((item) => { const s = item.k.reduce((n, k) => n + (q.includes(k) ? k.length : 0), 0); if (s > score) { score = s; best = item; } });
  const t = document.createElement("div"); t.className = "msg bot typing"; t.innerHTML = "<i></i><i></i><i></i>"; body.appendChild(t); body.scrollTop = body.scrollHeight;
  setTimeout(() => {
    t.remove();
    addMsg(best ? best.a : `Good question! I don't have that answer yet, but Omer would love to tell you himself. 👉 <a href="#contact">Leave a message</a> or email <a href="mailto:${CONFIG.email}">${CONFIG.email}</a>.`);
  }, 650);
}
function send(text) { if (!text.trim()) return; addMsg(text.replace(/</g, "&lt;"), "user"); reply(text); }
let greeted = false;
function toggleChat(force) {
  const open = force ?? !chat.classList.contains("open");
  chat.classList.toggle("open", open); chat.setAttribute("aria-hidden", String(!open));
  $("#chatFab").innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-robot"></i><span class="fab-dot"></span>';
  if (open && !greeted) { greeted = true; addMsg("Hi there! 👋 I'm Omer's assistant. 🛡️ IoT security researcher · 📚 Springer first author · 🧠 ML for intrusion detection. What would you like to know?"); }
  if (open) setTimeout(() => $("#chatText").focus(), 300);
}
$("#chatQuick").innerHTML = QUICK.map((q) => `<button type="button">${q}</button>`).join("");
$("#chatQuick").addEventListener("click", (e) => { if (e.target.tagName === "BUTTON") send(e.target.textContent); });
$("#chatFab").onclick = () => toggleChat();
$("#chatClose").onclick = () => toggleChat(false);
$("#chatForm").addEventListener("submit", (e) => { e.preventDefault(); const i = $("#chatText"); send(i.value); i.value = ""; });
body.addEventListener("click", (e) => { if (e.target.matches("a[href^='#']")) toggleChat(false); });

/* ---------------- Photo protection (discourage saving) ---------------- */
document.addEventListener("contextmenu", (e) => { if (e.target.tagName === "IMG") e.preventDefault(); });
document.addEventListener("dragstart", (e) => { if (e.target.tagName === "IMG") e.preventDefault(); });

/* Research cards: "see in pictures" opens the matching project gallery */
document.querySelectorAll("[data-open-project]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); openModal(a.dataset.openProject); }));
