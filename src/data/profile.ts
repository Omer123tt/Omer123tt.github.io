/* =====================================================================
   PERSONAL DATA — edit this file to update the whole website.
   Everything you see on the site (text, links, projects, certificates)
   comes from here. Images live in /images, the CV in /cv (top-level folders).
   ===================================================================== */

export const profile = {
  name: "Omer Kamal",
  fullName: "Omer Kamal Mohammed Abdalrhman",
  title: "IoT Security Researcher",
  titleInline: "IoT security researcher",
  subtitle: "Intrusion detection · Machine learning for security · GRC",
  status: "Open to a research Master's (2027) and entry-level cybersecurity roles",
  location: "Odisha, India · from Sudan",
  headline: "Security small enough to fit.",
  intro:
    "Every camera, sensor and smart meter on a network is another way in, and most are too small to run normal security software. I build intrusion detection that is light enough to run on them. My first paper, in press with Springer, classifies IoT traffic with 99.89% accuracy and 93.45% macro F1 using only 10 features.",
  email: "omekmhd@gmail.com",
  cv: "/cv/Omer_Kamal_CV.pdf",
  // hero: full photo (link previews, structured data); avatar: the 48px picture in the hero.
  photo: { hero: "/images/omer-studio.jpg", avatar: "/images/omer-avatar.webp", about: "/images/profile.webp" },
  socials: {
    linkedin: "https://www.linkedin.com/in/omer-kamal-mohammed-abdalrhman-773986204",
    github: "https://github.com/Omer123tt",
  },
  siteUrl: "https://omer123tt.github.io",
  /* Contact form: create a free access key at https://web3forms.com and paste it
     here. While it is empty, the form opens the visitor's email app instead. */
  web3formsKey: "",
};

export const about = {
  paragraphs: [
    "I'm a Computer Science and Engineering graduate (IoT and Cybersecurity) from C.V. Raman Global University in Bhubaneswar, India, class of 2026. I finished with a CGPA of 8.09 and a 10/10 in my final semester, on a full academic scholarship from 2024.",
    "My research asks a practical question: which few traffic measurements really separate attacks from normal traffic? If a detector only needs those, it can run on devices with very little memory and power. I combine swarm optimisation and machine learning to find them.",
    "I grew up in Sudan and was the only Sudanese student among the international students at my university. Much of what gets rebuilt at home will run on cheap connected devices, and I want to help keep them safe. Next I want to bring detection work into how organisations manage risk, through GRC and ISO 27001.",
  ],
  philosophy: "Small devices deserve real security.",
  facts: [
    { label: "Degree", value: "B.Tech CSE (IoT & Cybersecurity), CGU, 2026" },
    { label: "Research", value: "Lightweight IoT intrusion detection" },
    { label: "Interests", value: "IDS, ML for security, GRC & ISO 27001" },
    { label: "Languages", value: "Arabic (native), English (fluent), German (basic)" },
  ],
};

export type SkillGroup = { name: string; note?: string; items: { name: string; usedIn?: string }[] };

export const skills: SkillGroup[] = [
  {
    name: "Security",
    items: [
      { name: "Intrusion detection (IDS)", usedIn: "Springer paper, B.Tech major project" },
      { name: "IoT security", usedIn: "IoT SecureGuard, research" },
      { name: "Threat detection", usedIn: "Pinnacle Labs internship" },
      { name: "Incident response", usedIn: "Pinnacle Labs internship" },
      { name: "Malware analysis", usedIn: "MNIT Jaipur 40-hour programme" },
      { name: "Network security", usedIn: "Palo Alto Networks certificates" },
      { name: "Cloud security", usedIn: "Palo Alto Networks, NPTEL" },
    ],
  },
  {
    name: "Machine learning",
    items: [
      { name: "Feature selection", usedIn: "Consensus selection, Borda voting" },
      { name: "Ant Colony · Grey Wolf · PSO", usedIn: "ACO and GWO in both projects; PSO in the B.Tech project (tried in the paper)" },
      { name: "Random Forest, Logistic Regression", usedIn: "Springer paper" },
      { name: "1D-CNN, MLP", usedIn: "B.Tech major project" },
      { name: "Imbalanced data", usedIn: "CICIoT2023, 34 traffic classes" },
      { name: "Model evaluation", usedIn: "Accuracy, weighted F1, latency" },
    ],
  },
  {
    name: "Programming & tools",
    items: [
      { name: "Python", usedIn: "All research work" },
      { name: "scikit-learn", usedIn: "Springer paper" },
      { name: "C · C++", usedIn: "Bank Management System" },
      { name: "Java", usedIn: "Online Voting System" },
      { name: "SQL" },
      { name: "Linux · Git · GitHub" },
      { name: "Jupyter · Colab · VS Code" },
    ],
  },
  {
    name: "Governance",
    note: "Currently learning",
    items: [
      { name: "GRC fundamentals" },
      { name: "ISO 27001" },
      { name: "Anticorruption", usedIn: "UNITAR courses" },
      { name: "Sustainability reporting", usedIn: "UNITAR / UNCTAD" },
    ],
  },
];

export type TimelineItem = {
  date: string;
  kind: "Work" | "Research" | "Education" | "Volunteering";
  title: string;
  place: string;
  text: string;
  points?: string[];
};

/* Newest first */
export const timeline: TimelineItem[] = [
  {
    date: "Sep 2022 – Jun 2026",
    kind: "Education",
    title: "B.Tech Computer Science & Engineering (IoT & Cybersecurity)",
    place: "C.V. Raman Global University, Bhubaneswar",
    text: "CGPA 8.09/10, with 10/10 in the final semester. Taught in English.",
    points: [
      "Full academic scholarship from November 2024",
      "Major project: lightweight deep-learning IoT intrusion detection (March 2026)",
    ],
  },
  {
    date: "2025 – Jan 2026",
    kind: "Research",
    title: "Undergraduate Researcher, IoT Intrusion Detection",
    place: "C.V. Raman Global University · supervisor Dr. Mhamad Bakro",
    text: "Part-time research that led to a first-author Springer paper.",
    points: [
      "Designed consensus feature selection with Random Forest, Ant Colony and Grey Wolf",
      "Reached 99.89% accuracy and 93.45% macro F1 on UNSW Bot-IoT with 10 features, at 0.087 ms per 1,000 flows",
      "Wrote the paper and presented it at IC2NS² 2026 (January 2026)",
    ],
  },
  {
    date: "Jul – Aug 2025",
    kind: "Work",
    title: "Cybersecurity Intern",
    place: "Pinnacle Labs · virtual",
    text: "Four-week internship with practical tasks in threat detection, security analysis and incident response.",
    points: ["Certificate awarded with commendable performance (ID PL/2025/JULP1/304)"],
  },
  {
    date: "Mar 2020 – Sep 2020",
    kind: "Volunteering",
    title: "Volunteer, COVID-19 support and flood relief",
    place: "Maarif Organization, Sudan",
    text: "COVID-19 support from March to August 2020, then flood relief in August and September 2020.",
  },
  {
    date: "Mar – Jul 2019",
    kind: "Volunteering",
    title: "Community Education Volunteer",
    place: "Sudan",
    text: "Taught and supported learners in the local community.",
  },
];

export type Project = {
  id: string;
  title: string;
  kind: string;
  year: string;
  summary: string;
  result?: string;
  details?: string[];
  stack: string[];
  repo?: string; // add a GitHub repository link when public
  live?: string; // add a live demo link if there is one
  figure?: "consensus" | "pipeline";
  featured?: boolean;
  /** Featured projects have a case-study page at /research/<slug>/ */
  slug?: string;
  /** Headline numbers shown on the project card and in its link preview. */
  stats?: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    id: "paper",
    featured: true,
    figure: "consensus",
    kind: "Springer LNNS · first author",
    year: "2026",
    title: "A Lightweight and Adaptive Intrusion Detection Framework for IoT Using Smart Feature Selection",
    summary:
      "Random Forest, Ant Colony Optimization and Grey Wolf Optimizer each propose traffic features; a feature is kept if at least two of the three choose it. Logistic Regression then decides on just those 10.",
    result: "99.89% accuracy and 93.45% macro F1 on UNSW Bot-IoT with 10 features, at 0.087 ms per 1,000 flows",
    details: [
      "IC2NS² 2026, Springer Lecture Notes in Networks and Systems (in press)",
      "With Raj Vikram, Mhamad Bakro and Hussein Dawod",
      "Accepted December 2025, presented January 2026",
    ],
    stack: ["Python", "scikit-learn", "Random Forest", "ACO", "GWO", "Logistic Regression"],
    // The original code was lost; the folder holds the write-up and the code status.
    repo: "https://github.com/Omer123tt/iot-ids-research/tree/main/paper-bot-iot",
    slug: "iot-ids",
    stats: [
      { value: "99.89%", label: "accuracy" },
      { value: "93.45%", label: "macro F1" },
      { value: "0.087 ms", label: "per 1,000 flows" },
    ],
  },
  {
    id: "dl",
    featured: true,
    figure: "pipeline",
    kind: "B.Tech major project",
    year: "2026",
    title: "A Lightweight Deep Learning-Based Intrusion Detection System for IoT Using Smart Feature Selection",
    summary:
      "On CICIoT2023, five feature-selection methods vote 39 traffic features down to 15, and a compact 1D-CNN classifies 34 traffic classes (benign plus 33 attack types).",
    result: "90.72% accuracy, 89.42% weighted F1 and 41.44% macro F1 across 34 classes on CICIoT2023",
    details: ["With Abubakar Yusuf, supervised by Dr. Raj Vikram", "Final report March 2026"],
    stack: ["Python", "1D-CNN", "MLP", "PSO", "ACO", "GWO", "CICIoT2023"],
    repo: "https://github.com/Omer123tt/iot-ids-research/tree/main/dl-ciciot2023",
    slug: "dl-ids",
    stats: [
      { value: "90.72%", label: "accuracy" },
      { value: "89.42%", label: "weighted F1" },
      { value: "41.44%", label: "macro F1" },
    ],
  },
  {
    id: "secureguard",
    kind: "IoT security",
    year: "2025",
    title: "IoT SecureGuard",
    summary: "An IoT security project on protecting connected devices, presented at IIC, Sri Sathya Sai Institute.",
    stack: ["IoT", "Security"],
  },
  {
    id: "voting",
    kind: "Java application",
    year: "2024",
    title: "Online Voting System",
    summary: "A voting application in Java with a focus on object-oriented design and keeping vote records consistent.",
    stack: ["Java", "OOP"],
  },
  {
    id: "bank",
    kind: "C application",
    year: "2024",
    title: "Bank Management System",
    summary: "Account and transaction records managed in C with file handling.",
    stack: ["C", "File handling"],
    repo: "https://github.com/Omer123tt/bank_management_system",
  },
  {
    id: "scheduler",
    kind: "Command-line tool",
    year: "2023",
    title: "Secure CLI Meeting Scheduler",
    summary: "A command-line meeting scheduler built with security basics in mind.",
    stack: ["CLI", "Security"],
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  group: "Security" | "Training";
  note?: string;
  credentialId?: string;
  image?: string; // e.g. "/images/certificates/palo-alto.jpg" — shows a preview when set
  url?: string; // verification link, if any
};

export const certificates: Certificate[] = [
  {
    title: "Systems Security sub-track",
    issuer: "Internet Society",
    date: "2026",
    group: "Security",
    note: "Training completed as part of the ISOC Fellowship programme.",
  },
  {
    title: "Malware Analysis programme (40 hours)",
    issuer: "MNIT Jaipur",
    date: "Aug – Sep 2025",
    group: "Security",
  },
  {
    title: "Cybersecurity Internship",
    issuer: "Pinnacle Labs",
    date: "Aug 2025",
    group: "Security",
    note: "Awarded with commendable performance.",
    credentialId: "PL/2025/JULP1/304",
  },
  {
    title: "Cloud Computing (Elite)",
    issuer: "NPTEL, IIT Kharagpur",
    date: "Oct 2025",
    group: "Security",
  },
  {
    title: "Cybersecurity Professional Certificate & Cybersecurity Foundation",
    issuer: "Palo Alto Networks",
    date: "Nov 2024",
    group: "Security",
  },
  {
    title: "Introduction to Cybersecurity Tools & Cyberattacks",
    issuer: "IBM",
    date: "Nov 2024",
    group: "Security",
  },
  {
    title: "Network Security Fundamentals",
    issuer: "Palo Alto Networks",
    date: "Jan 2024",
    group: "Security",
  },
  {
    title: "Cloud Security Fundamentals",
    issuer: "Palo Alto Networks",
    date: "Jan 2024",
    group: "Security",
  },
  {
    title: "Anticorruption (two courses)",
    issuer: "UNITAR",
    date: "Jan 2026",
    group: "Training",
  },
  {
    title: "SDG sustainability reporting",
    issuer: "UNITAR / UNCTAD",
    date: "Jan 2026",
    group: "Training",
  },
  {
    title: "Eco-innovation",
    issuer: "UNITAR / UNEP",
    date: "Jan 2026",
    group: "Training",
  },
  {
    title: "Governance, leadership, teamwork and entrepreneurship",
    issuer: "YALI",
    date: "Jan 2026",
    group: "Training",
  },
  {
    title: "Rural poverty and impact evaluation (five courses)",
    issuer: "FAO",
    date: "Jan 2026",
    group: "Training",
  },
];

export const achievements = [
  { title: "First-author paper, Springer LNNS", text: "IC2NS² 2026, accepted December 2025, in press." },
  { title: "Full academic scholarship", text: "C.V. Raman Global University, from November 2024." },
  { title: "10/10 SGPA in the final semester", text: "Graduated with a CGPA of 8.09." },
];

export const services = [
  {
    title: "IoT intrusion detection prototypes",
    text: "Build and test detection models on public IoT datasets, sized for devices with little memory and power.",
  },
  {
    title: "Feature selection for security data",
    text: "Find the small set of traffic features that carries the signal, using swarm methods and model-based ranking.",
  },
  {
    title: "Security analysis support",
    text: "Threat detection, log and traffic review, and incident response tasks at an entry level.",
  },
  {
    title: "Research collaboration",
    text: "Experiments, evaluation and paper writing for IoT security and ML-for-security work.",
  },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "projects", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "governance", label: "GRC" },
  { id: "experience", label: "Experience" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

/* ---------------------------------------------------------------------
   PUBLICATION — shown on the paper's case-study page, with "Copy BibTeX"
   and Google Scholar tags. Fill in `abstract`, `pages` and `doi` when the
   book is out; the Springer button appears as soon as `doi` is set.
   --------------------------------------------------------------------- */
export const publication = {
  projectId: "paper",
  title: "A Lightweight and Adaptive Intrusion Detection Framework for IoT Using Smart Feature Selection",
  authors: ["Omer Kamal", "Raj Vikram", "Mhamad Bakro", "Hussein Dawod"], // as on the paper
  venue: "IC2NS² 2026",
  series: "Lecture Notes in Networks and Systems",
  publisher: "Springer",
  year: "2026",
  status: "In press",
  abstract: "", // paste the published abstract here
  pages: "",
  doi: "", // e.g. "10.1007/978-3-..."; adds the Springer link and DOI to the citation
  bibKey: "kamal2026lightweight",
};

/* ---------------------------------------------------------------------
   TAILORED LINKS — send https://omer123tt.github.io/?for=research to
   admissions committees and ?for=gulf to employers. The page leads with
   what that reader cares about. Section ids are in the order shown.
   --------------------------------------------------------------------- */
export const audiences = {
  default: {
    status: profile.status,
    cta: { label: "Read the research", href: "#projects" },
    order: ["about", "projects", "skills", "governance", "experience", "certificates", "services"],
  },
  research: {
    status: "Applying for a research Master's starting in 2027",
    cta: { label: "Read the paper", href: "/research/iot-ids/" },
    order: ["projects", "about", "experience", "skills", "certificates", "governance", "services"],
  },
  gulf: {
    status: "Open to entry-level cybersecurity and GRC roles in the Gulf",
    cta: { label: "See how I work with GRC", href: "#governance" },
    order: ["about", "governance", "skills", "experience", "projects", "certificates", "services"],
  },
} as const;
export type Audience = keyof typeof audiences;

/* ---------------------------------------------------------------------
   DETECTION → GOVERNANCE — how my technical work relates to ISO/IEC
   27001:2022 Annex A controls and NIST CSF 2.0. A study mapping, not a
   claim of certification.
   --------------------------------------------------------------------- */
export const governance = [
  {
    work: "Lightweight intrusion detection on IoT traffic",
    source: "Springer paper",
    iso: ["8.16 Monitoring activities", "8.20 Networks security"],
    nist: "DE.CM Continuous monitoring",
  },
  {
    work: "Classifying 34 traffic classes (33 attack types) in IoT traffic",
    source: "B.Tech major project",
    iso: ["5.25 Assessment and decision on information security events"],
    nist: "DE.AE Adverse event analysis",
  },
  {
    work: "Threat detection and incident response tasks",
    source: "Pinnacle Labs internship",
    iso: ["5.26 Response to information security incidents"],
    nist: "RS.MA Incident management",
  },
  {
    work: "Malware analysis (40-hour programme)",
    source: "MNIT Jaipur",
    iso: ["8.7 Protection against malware"],
    nist: "DE.AE Adverse event analysis",
  },
];

/* ---------------------------------------------------------------------
   HERO DEMO — a simulation, clearly labelled as one: synthetic flows and a
   toy rule. The feature names are the real Top-10 from the paper.
   --------------------------------------------------------------------- */
export const demo = {
  featuresAreReal: true,
  // The paper's final Top-10 (content/paper-case-study.md)
  features: ["dpkts", "spkts", "proto", "dur", "byte_rate", "flgs", "dbytes", "sbytes", "sum", "min"],
  attacks: ["DDoS", "DoS", "Reconnaissance"], // the three Bot-IoT attack families used in the paper
  devices: ["camera", "thermostat", "smart meter", "door lock", "sensor hub", "smart plug"],
};
