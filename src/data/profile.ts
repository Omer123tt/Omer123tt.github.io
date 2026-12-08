/* =====================================================================
   PERSONAL DATA — edit this file to update the whole website.
   Everything you see on the site (text, links, projects, certificates)
   comes from here. Images live in /public/images, the CV in /public/cv.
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
    "Every camera, sensor and smart meter on a network is another way in, and most are too small to run normal security software. I build intrusion detection that is light enough to run on them. My first paper, in press with Springer, detects attacks in IoT traffic with 99.89% accuracy using only 10 features.",
  email: "omekmhd@gmail.com",
  cv: "cv/Omer_Kamal_CV.pdf",
  photo: { hero: "images/omer-studio.jpg", about: "images/profile.jpg" },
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
      { name: "Ant Colony · Grey Wolf · PSO", usedIn: "Both research projects" },
      { name: "Random Forest, Logistic Regression", usedIn: "Springer paper" },
      { name: "1D-CNN, MLP", usedIn: "B.Tech major project" },
      { name: "Imbalanced data", usedIn: "CICIoT2023, 34 attack classes" },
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
      "Reached 99.89% on UNSW Bot-IoT with 10 features and 0.087 ms per sample",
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
      "Random Forest, Ant Colony Optimization and Grey Wolf Optimizer rank the traffic features independently. Only the features they agree on are kept, and Logistic Regression makes the decision.",
    result: "99.89% accuracy on UNSW Bot-IoT with 10 features and 0.087 ms per sample",
    details: [
      "IC2NS² 2026, Springer Lecture Notes in Networks and Systems (in press)",
      "With Raj Vikram, Mhamad Bakro and Hussein Dawod",
      "Accepted December 2025, presented January 2026",
    ],
    stack: ["Python", "scikit-learn", "Random Forest", "ACO", "GWO", "Logistic Regression"],
    repo: "https://github.com/Omer123tt",
  },
  {
    id: "dl",
    featured: true,
    figure: "pipeline",
    kind: "B.Tech major project",
    year: "2026",
    title: "Lightweight Deep Learning-Based IoT Intrusion Detection",
    summary:
      "Filter, embedded and swarm selectors (PSO, ACO, GWO) vote by Borda count to cut 39 features to 15, then a compact 1D-CNN classifies the traffic across 34 attack classes.",
    result: "90.7% accuracy and 89.4% weighted F1 across 34 classes on CICIoT2023",
    details: ["With Abubakar Yusuf, supervised by Dr. Raj Vikram", "Final report March 2026"],
    stack: ["Python", "1D-CNN", "PSO", "ACO", "GWO", "CICIoT2023"],
    repo: "https://github.com/Omer123tt",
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
  image?: string; // e.g. "images/certificates/palo-alto.jpg" — shows a preview when set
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
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Research" },
  { id: "experience", label: "Experience" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];
