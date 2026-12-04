export const CONTACT = {
  persons: "Archana Akul / Mukesh Akul",
  email: "contact@auditspherre.com",
  address:
    "B-607 Koldongri CHS, Sahar Road, Parsiwada, Near Solitaire Hotel, Andheri East, Mumbai, Maharashtra 400099",
  street: "B-607 Koldongri CHS, Sahar Road, Parsiwada, Near Solitaire Hotel, Andheri East",
  city: "Mumbai",
  region: "Maharashtra",
  postalCode: "400099",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Koldongri+CHS+Sahar+Road+Andheri+East+Mumbai",
};

export const EXCHANGES = [
  { code: "NSE", name: "National Stock Exchange of India" },
  { code: "BSE", name: "BSE Limited" },
  { code: "NCDEX", name: "National Commodity & Derivatives Exchange" },
  { code: "MSE", name: "Metropolitan Stock Exchange of India" },
  { code: "MCX", name: "Multi Commodity Exchange of India" },
];

export const SERVICES = [
  {
    id: "system-audits",
    letter: "A",
    title: "System Audits",
    short: "System Audits",
    summary:
      "Periodic and in-depth audits of your technology environment, aligned to exchange-mandated audit cycles.",
    teaser: [
      "Half-yearly and annual system audits",
      "IT infrastructure and network security",
      "IT General Controls (ITGC) review",
      "BCP and Disaster Recovery reviews",
    ],
    items: [
      "Half-yearly and annual system audits",
      "IT infrastructure and network security audits",
      "Review of IT General Controls (ITGC)",
      "Application and database security reviews",
      "Access management and privileged user reviews",
      "Business Continuity Planning (BCP) and Disaster Recovery (DR) reviews",
    ],
  },
  {
    id: "infrastructure",
    letter: "B",
    title: "IT Infrastructure & Data Centre Audits",
    short: "Infrastructure & Data Centre",
    summary: "Reviews of the physical and logical infrastructure that keeps your operations running.",
    teaser: [
      "Data centre security reviews",
      "Server and network configuration",
      "Backup and recovery management",
      "Monitoring and logging assessment",
    ],
    items: [
      "Data centre security and infrastructure reviews",
      "Server and network configuration reviews",
      "Backup and recovery management",
      "Physical and environmental security reviews",
      "Monitoring and logging mechanism assessment",
    ],
  },
  {
    id: "compliance",
    letter: "C",
    title: "Regulatory Compliance & Risk Assessment",
    short: "Compliance & Risk",
    summary:
      "Assessment against applicable SEBI guidelines and exchange circulars, backed by clear documentation.",
    teaser: [
      "SEBI guidelines and exchange circulars",
      "Regulatory compliance assessments",
      "Technology risk management reviews",
      "Audit documentation and reporting",
    ],
    items: [
      "Review of applicable SEBI guidelines and exchange circulars",
      "Regulatory compliance assessments",
      "Technology risk management reviews",
      "Internal IT control assessments",
      "Audit documentation and reporting",
    ],
  },
];

export const STEPS = [
  { title: "Understanding the environment", desc: "Understanding the client’s business operations, IT infrastructure and regulatory requirements." },
  { title: "Risk assessment", desc: "Identifying potential technology, operational and cyber security risks." },
  { title: "Audit planning", desc: "Defining the audit scope, objectives and assessment methodology." },
  { title: "Audit execution", desc: "Conducting detailed reviews, verification, testing and evidence collection." },
  { title: "Observation and reporting", desc: "Documenting audit findings, risk classifications and recommendations." },
  { title: "Remediation review", desc: "Reviewing corrective actions and supporting closure of identified observations." },
];

export const WHY_CHOOSE = [
  "Empanelment with all five major Indian stock and commodity exchanges",
  "Leadership by two CISA-qualified partners",
  "Specialised focus on financial market participants",
  "Understanding of exchange-specific audit requirements",
  "Structured audit methodology and documentation",
  "Focus on information security and regulatory compliance",
  "Professional, transparent and client-focused approach",
];

export const MISSION = [
  "Deliver independent, comprehensive and quality-driven audit services.",
  "Help organisations identify and mitigate IT and cyber security risks.",
  "Support clients in complying with regulatory and exchange requirements.",
  "Strengthen information security frameworks and technology governance.",
  "Build long-term relationships through integrity, transparency and technical expertise.",
];

// photo: path under public/, e.g. "/images/leadership/archana-akul.jpg". Leave "" to show initials instead.
export const PARTNERS: {
  initials: string;
  name: string;
  photo: string;
  tone: "rose" | "pale";
  focus: string[];
}[] = [
  {
    initials: "AA",
    name: "Archana Akul",
    photo: "",
    tone: "rose",
    focus: [
      "Certified Information Systems Auditor (CISA)",
      "System audits and IT assurance",
      "Regulatory compliance and audit documentation",
      "Technology risk and control assessments",
    ],
  },
  {
    initials: "MA",
    name: "Mukesh Akul",
    photo: "",
    tone: "pale",
    focus: [
      "Certified Information Systems Auditor (CISA)",
      "Information systems auditing",
      "IT governance and information security assessments",
      "System audit services",
    ],
  },
];

export const pad2 = (n: number) => String(n).padStart(2, "0");
