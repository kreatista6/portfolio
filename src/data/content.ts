export interface TerminalLine {
  prefix: string;
  command: string;
  output: string;
}

export interface HeroContent {
  terminalLines: TerminalLine[];
  name: string;
  title: string;
  tagline: string;
  location: string;
}

export const heroContent: HeroContent = {
  terminalLines: [
    { prefix: "pravin@kernelsec:~$", command: " whoami", output: "> Praveen Choudhary — Independent Security Researcher" },
    { prefix: "pravin@kernelsec:~$", command: " cat focus.txt", output: "> Windows Kernel Vulnerability Research · Bug Bounty Hunting · OSINT" },
  ],
  name: "Praveen Choudhary",
  title: "Independent Security Researcher",
  tagline: "Windows Kernel Research · Bug Bounty Hunting · OSINT",
  location: "Ahmedabad, Gujarat, India",
};

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export const statsBar: Stat[] = [
  { value: 1, label: "CVE Published" },
  { value: 30, suffix: "+", label: "Orgs Disclosed To" },
  { value: 10, suffix: "+", label: "Bug Bounty Programs" },
  { value: 3, suffix: "+", label: "Years Active" },
];

export interface FeaturedResearch {
  cveId: string;
  title: string;
  vulnClass: string;
  program: string;
  severity: string;
  cvss: string;
  summary: string;
  timeline: { label: string; date: string }[];
  artifactPanel: string[];
  advisoryUrl: string;
}

export const featuredResearch: FeaturedResearch = {
  cveId: "CVE-2026-54107",
  title: "Use-After-Free / Race Condition — Windows Kernel (win32kfull.sys)",
  vulnClass: "Use-After-Free / Race Condition",
  program: "Microsoft Security Response Center (MSRC) — Windows Insider Preview Bounty Program",
  severity: "Critical",
  cvss: "TBD — confirm exact score from MSRC advisory before publishing",
  summary:
    "Identified and responsibly disclosed a use-after-free / race-condition vulnerability in win32kfull.sys, a core Windows kernel-mode GUI subsystem component. Confirmed and awarded under the Microsoft Windows Insider Preview Bounty Program.",
  timeline: [
    { label: "Reported", date: "TBD" },
    { label: "Confirmed by Microsoft", date: "TBD" },
    { label: "CVE Assigned", date: "CVE-2026-54107" },
    { label: "Public Writeup", date: "~Aug 13, 2026 (embargoed)" },
  ],
  artifactPanel: [
    "# Technical writeup & PoC embargoed until ~August 13, 2026",
    "# Check back for full kernel exploit breakdown",
    "# Vulnerability: win32kfull.sys — Use-After-Free / Race Condition",
    "# Bounty awarded under MSRC Windows Insider Preview Program",
    "# CVE-2026-54107",
  ],
  advisoryUrl: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-54107",
};

export interface HallOfFameEntry {
  name: string;
  detail?: string;
}

export const hallOfFame: HallOfFameEntry[] = [
  { name: "Microsoft (MSRC)", detail: "CVE-2026-54107 — Windows Insider Preview Bounty" },
  { name: "Google", detail: "Vulnerability Reward Program Hall of Fame" },
  { name: "Meta", detail: "WhatsApp services" },
  { name: "Cloudflare", detail: "Cloudflare-protected infrastructure" },
  { name: "DSCI", detail: "Data Security Council of India — responsible disclosure" },
  { name: "Flipkart", detail: "Responsible vulnerability disclosure" },
  { name: "HappyNumbers", detail: "P1-level critical vulnerability" },
  { name: "Australian Govt", detail: "Healthcare sector systems" },
  { name: "New Zealand Govt", detail: "Government web service" },
];

export const hallOfFameLogos: string[] = [
  "/images/halloffame/google.jpg",
  "/images/halloffame/dsci.jpg",
  "/images/halloffame/australia.png",
  "/images/halloffame/porsche.jpg",
  "/images/halloffame/singapore.png",
  "/images/halloffame/nebraska.png",
];

export type ActivityType = "HACK" | "CTF" | "CONF" | "WORK";

export interface ActivityEntry {
  type: ActivityType;
  name: string;
  venue: string;
  date: string;
  result?: string;
  link?: string;
}

export const activityLog: ActivityEntry[] = [
  { type: "CTF", name: "Calendly HackerOne CTF Challenge", venue: "Online", date: "2025", result: "Participant ($10K pool)" },
  { type: "HACK", name: "CDAC BOSS GNU/Linux 11 Bug Bounty", venue: "National level", date: "2026" },
  { type: "HACK", name: "Parul University Hackathon", venue: "On-campus", date: "2024" },
  { type: "HACK", name: "Parul University Hackathon", venue: "On-campus", date: "2025" },
];

export interface CommunityEntry {
  index: number;
  title: string;
  venue: string;
  year: string;
  description: string;
  link?: string;
}

export const communityConferences: CommunityEntry[] = [
  { index: 1, title: "BSides Ahmedabad", venue: "Ahmedabad", year: "TBD", description: "Attended", link: undefined },
  { index: 2, title: "SeaSecides Goa", venue: "Goa", year: "TBD", description: "Attended", link: undefined },
  { index: 3, title: "Nullcon Goa", venue: "Goa", year: "TBD", description: "Attended", link: undefined },
];

export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skills: SkillCategory[] = [
  {
    category: "Offensive",
    skills: [
      "Windows Kernel Vulnerability Research",
      "Web App Penetration Testing",
      "XSS · SQLi · RCE · IDOR",
      "OSINT & Attack Surface Mapping",
      "Reverse Engineering (Ghidra)",
      "Active Directory Attacks",
    ],
  },
  {
    category: "Defensive",
    skills: [
      "Vulnerability Assessment",
      "Digital Evidence Analysis",
      "Incident Response",
      "Security Auditing",
    ],
  },
  {
    category: "Tooling",
    skills: [
      "Burp Suite · Nmap · Metasploit",
      "Wireshark · Nikto · Hydra",
      "OWASP ZAP",
      "Ghidra (headless kernel analysis)",
      "Semgrep (custom driver triage)",
    ],
  },
  {
    category: "Cloud & Infra",
    skills: [
      "Azure Security (AZ-500)",
      "AWS (foundational)",
      "Cloud Architecture (ICCA)",
      "Network Security",
    ],
  },
];

export interface ExperienceEntry {
  role: string;
  org: string;
  location: string;
  dateRange: string;
  bullets: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: "Bug Bounty Hunter (Freelance)",
    org: "Independent Security Researcher",
    location: "Remote",
    dateRange: "2023 — Present",
    bullets: [
      "Identified and responsibly disclosed Critical/High/Medium vulnerabilities across 30+ organizations",
      "Specialized in Windows kernel research (win32kfull.sys, tcpip.sys) and OWASP Top 10 web app testing",
      "Recognized by Google, Microsoft (MSRC), Meta, Flipkart, and government agencies",
    ],
  },
  {
    role: "Cyber Security Intern",
    org: "Amroha Police Cyber Cell",
    location: "On-site",
    dateRange: "Jun 2025 — Jul 2025",
    bullets: [
      "Assisted cybercrime investigations through technical analysis and digital evidence examination",
      "Contributed to cybersecurity awareness workflows within the cyber cell",
    ],
  },
  {
    role: "Student Coordinator",
    org: "Parul University — Training & Placement Cell",
    location: "Vadodara, Gujarat",
    dateRange: "Feb 2024 — Mar 2025",
    bullets: [
      "Coordinated communication between students and corporate recruiters during placement drives",
      "Managed training initiatives; awarded Best Lead Coordinator",
    ],
  },
];

export interface EducationEntry {
  degree: string;
  org: string;
  location: string;
  dateRange: string;
}

export const education: EducationEntry[] = [
  {
    degree: "BCA — Cyber Security & Forensics",
    org: "Parul University",
    location: "Vadodara, Gujarat",
    dateRange: "2023 — 2026",
  },
  {
    degree: "Advanced Diploma in Computer Applications (Grade A)",
    org: "NICT — National Institute of Computer Technology",
    location: "Gujarat",
    dateRange: "2022",
  },
  {
    degree: "HSC — Commerce",
    org: "Gujarat Board",
    location: "Gujarat",
    dateRange: "2022",
  },
];

export interface Certification {
  name: string;
  issuer: string;
}

export const certifications: Certification[] = [
  { name: "eJPTv2", issuer: "eLearnSecurity Junior Penetration Tester" },
  { name: "ICCA", issuer: "INE Certified Cloud Associate" },
  { name: "AZ-500", issuer: "Microsoft Certified: Azure Security Engineer Associate" },
];

export interface CertificateRecord {
  id: string;
  name: string;
  issuer: string;
  date: string;
  image?: string;
  badge?: string;
  credentialId?: string;
  verifyUrl?: string;
}

export const certificates: CertificateRecord[] = [
  {
    id: "icca",
    name: "INE Certified Cloud Associate (ICCA)",
    issuer: "INE — Cloud Associate",
    date: "2024",
    image: "/images/icca cloud.png",
    verifyUrl:
      "https://certs.ine.com/5c06c50e-fba0-40f3-a4c3-89d22f2a1185#acc.xMwCRhek",
  },
  {
    id: "ejpt",
    name: "eJPTv2 — Junior Penetration Tester",
    issuer: "INE Security — Offensive",
    date: "2024",
    image: "/images/ejpt.png",
    verifyUrl:
      "https://certs.ine.com/fb693819-796e-4406-a379-5be9f2fc1454#acc.X0Sa4fJj",
  },
  {
    id: "az500",
    name: "AZ-500 — Azure Security Engineer",
    issuer: "Microsoft Learn — Azure",
    date: "2024",
    image: "/images/azure.png",
    verifyUrl:
      "https://learn.microsoft.com/api/credentials/share/en-us/Praveenchoudhary-9623/CBFB20ED7EEE7B72?sharingId=8A61055D8CD6B234",
  },
];

export interface ContactContent {
  email: string;
  github: string;
  linkedin: string;
  blog: string;
  location: string;
  pgpFingerprint: string | null;
  resumeUrl: string | null;
}

export const contact: ContactContent = {
  email: "x06p1ga@gmail.com",
  github: "https://github.com/Pravin761",
  linkedin: "https://www.linkedin.com/in/pravin-choudhary-b9515b29a/",
  blog: "https://medium.com/@pravin1214choudhary",
  location: "Ahmedabad, Gujarat, India",
  pgpFingerprint: null,
  resumeUrl: null,
};
