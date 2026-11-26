/**
 * All site content lives here. Edit this file to update the portfolio —
 * no component changes are needed.
 */

export const site = {
  /** Public URL of the deployed site (used for SEO metadata). Set NEXT_PUBLIC_SITE_URL at build time. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://brhampalsingh.com",
  title: "Brhampal Singh — Marketing • Business • Growth",
  description:
    "Brhampal Singh is an aspiring Marketing & Business Development professional from Amritsar, India, pursuing an Integrated BBA + MBA (Marketing) at Guru Nanak Dev University.",
};

export const person = {
  name: "Brhampal Singh",
  firstName: "Brhampal",
  initials: "BS",
  role: "Aspiring Marketing & Business Development Professional",
  signature: "Marketing • Business • Growth",
  photo: "/brhampal-singh.jpg",
  photoSize: { width: 377, height: 490 },
  greeting: "Hello, I'm Brhampal.",
  headline: "I Turn Ideas Into Connections And Connections Into Growth.",
  description:
    "An aspiring Marketing & Business Development professional passionate about understanding people, building meaningful relationships and creating impactful business opportunities.",
  shortIntro: "Integrated BBA + MBA · Marketing · Guru Nanak Dev University",
  location: "Amritsar, India",
};

export const contact = {
  email: "brham0000@gmail.com",
  phoneDisplay: "+91 82848 58914",
  phoneHref: "+918284858914",
  /** WhatsApp uses the same number: country code + number, digits only. */
  whatsapp: "918284858914",
  github: "https://github.com/brham23",
  location: "Amritsar, Punjab, India",
  /**
   * Paste the full LinkedIn profile URL here once available, e.g. "https://www.linkedin.com/in/your-handle/".
   * While it is null, the site shows a neutral "profile coming soon" note instead of a link.
   */
  linkedin: "https://www.linkedin.com/in/brhampal-singh-a73a2a3aa/" as string | null,
  /**
   * Path to a resume PDF placed in /public (e.g. "/Brhampal-Singh-Resume.pdf").
   * The download button only appears once this is set.
   */
  resume: null as string | null,
  languages: ["English", "Punjabi", "Hindi", "German (Basic)"],
  headline: "Have An Opportunity? Let's Create Something Meaningful.",
  text: "Open to internships, marketing opportunities, professional collaborations and conversations about business growth.",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "interests", label: "Interests" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

/** Words in `paragraphs` wrapped in [[double brackets]] are highlighted on the page. */
export const about = {
  heading: ["More Than A Degree.", "A Mindset For Growth."],
  paragraphs: [
    "I'm Brhampal Singh, currently pursuing an [[Integrated BBA + MBA]] programme with a specialisation in [[Marketing]] at Guru Nanak Dev University, Amritsar.",
    "I am interested in understanding [[customer behaviour]], exploring [[market opportunities]], developing [[marketing strategies]] and building [[meaningful professional relationships]].",
    "I enjoy communication, collaboration and learning how businesses [[connect with people]] and create value.",
  ],
  facts: [
    { label: "Based in", value: "Amritsar, Punjab" },
    { label: "Studying", value: "Integrated BBA + MBA" },
    { label: "Specialisation", value: "Marketing" },
    { label: "Languages", value: "English, Punjabi, Hindi, German (Basic)" },
  ],
};

export type InterestVisualKey = "brand" | "product" | "bizdev" | "partnerships" | "crm" | "strategy";

export const interests: { title: string; text: string; visual: InterestVisualKey }[] = [
  {
    title: "Brand Management",
    text: "Shaping how a brand is seen, remembered and trusted — and keeping that story consistent at every touchpoint.",
    visual: "brand",
  },
  {
    title: "Product Marketing",
    text: "Connecting what a product does with what customers actually need, through clear positioning and messaging.",
    visual: "product",
  },
  {
    title: "Business Development",
    text: "Spotting opportunities, opening conversations and turning relationships into new avenues for growth.",
    visual: "bizdev",
  },
  {
    title: "Strategic Partnerships",
    text: "Building alliances where two organisations create more value together than either could alone.",
    visual: "partnerships",
  },
  {
    title: "Client Relationship Management",
    text: "Earning long-term trust through attentive service, honest communication and consistent follow-through.",
    visual: "crm",
  },
  {
    title: "Marketing Strategy",
    text: "Bringing research, audience insight and creativity together into a plan with a clear direction.",
    visual: "strategy",
  },
];

/** Competencies grouped by theme. No ratings or percentages — just the areas themselves. */
export const skillGroups = [
  {
    key: "people",
    title: "People",
    caption: "How I work with customers and colleagues",
    skills: ["Communication Skills", "Customer Interaction", "Relationship Building", "Team Coordination"],
  },
  {
    key: "market",
    title: "Market",
    caption: "How I understand audiences",
    skills: ["Consumer Behaviour", "Market Research", "Marketing Fundamentals"],
  },
  {
    key: "growth",
    title: "Growth",
    caption: "How I help brands reach people",
    skills: ["Product Promotion", "Brand Awareness", "Sales Support"],
  },
];

export const tools = [
  { name: "Canva", use: "Visual content & presentations" },
  { name: "MS Word", use: "Reports & documentation" },
  { name: "WordPress", use: "Website basics", level: "Basic" },
  { name: "Digital Marketing", use: "Online promotion fundamentals", level: "Basic" },
];

export type ProjectVisualKey = "research" | "promotion" | "behaviour" | "presentations";

export type Project = {
  slug: string;
  number: string;
  title: string;
  kicker: string;
  summary: string;
  points: string[];
  visual: ProjectVisualKey;
  /** Concepts this academic work draws on. */
  concepts: string[];
  /**
   * Case-study write-up. Leave a field as null until the real details are documented —
   * the page then shows a clearly labelled "to be added" note instead.
   */
  caseStudy: {
    context: string | null;
    approach: string | null;
    learnings: string | null;
  };
};

export const projects: Project[] = [
  {
    slug: "customer-market-research",
    number: "01",
    title: "Customer & Market Research",
    kicker: "Research",
    summary: "Listening to customers first — gathering their feedback and preferences to understand what a market really wants.",
    points: ["Customer surveys", "Feedback collection", "Understanding customer preferences"],
    visual: "research",
    concepts: ["Survey design", "Primary research", "Customer feedback", "Market understanding"],
    caseStudy: { context: null, approach: null, learnings: null },
  },
  {
    slug: "product-promotion",
    number: "02",
    title: "Product Promotion",
    kicker: "Promotion",
    summary: "Exploring how products are introduced to the right audience, and how marketing concepts shape a promotional plan.",
    points: ["Product promotion activities", "Marketing concepts", "Promotional strategies"],
    visual: "promotion",
    concepts: ["Promotion mix", "Target audience", "Brand messaging", "Marketing mix"],
    caseStudy: { context: null, approach: null, learnings: null },
  },
  {
    slug: "consumer-behaviour",
    number: "03",
    title: "Consumer Behaviour",
    kicker: "Insight",
    summary: "Studying why people buy what they buy — the preferences, motivations and decisions behind a purchase.",
    points: ["Customer buying behaviour", "Purchasing preferences", "Consumer insights"],
    visual: "behaviour",
    concepts: ["Buying decision process", "Customer motivation", "Purchase preferences", "Consumer insight"],
    caseStudy: { context: null, approach: null, learnings: null },
  },
  {
    slug: "marketing-presentations",
    number: "04",
    title: "Marketing Presentations",
    kicker: "Communication",
    summary: "Turning research and ideas into clear, structured stories — presented and written up together as a team.",
    points: ["Team collaboration", "Marketing presentations", "Project reports"],
    visual: "presentations",
    concepts: ["Business communication", "Storytelling", "Report writing", "Teamwork"],
    caseStudy: { context: null, approach: null, learnings: null },
  },
];

export const education = {
  institution: "Guru Nanak Dev University",
  city: "Amritsar",
  programme: "5-Year Integrated BBA + MBA Programme",
  specialisation: "Marketing",
  current: "MBA – First Year, Semester 7",
  /** The programme is ongoing: no stage is shown as a completed or awarded degree. */
  timeline: [
    {
      marker: "2023",
      title: "Joined the Integrated Programme",
      text: "Began the five-year Integrated BBA + MBA programme at Guru Nanak Dev University, Amritsar.",
      state: "past" as const,
    },
    {
      marker: "BBA",
      title: "BBA Component",
      text: "Undergraduate study of business foundations — management, economics, accounting and the principles of marketing.",
      state: "past" as const,
    },
    {
      marker: "Now",
      title: "MBA Component — First Year",
      text: "Currently in Semester 7, building on those foundations with postgraduate management study and a specialisation in Marketing.",
      state: "current" as const,
    },
    {
      marker: "Ahead",
      title: "Semesters 8–10",
      text: "Continuing the MBA component, with a deeper focus on marketing, brand and business strategy.",
      state: "future" as const,
    },
  ],
};

export const statement = {
  heading: "I Believe Great Marketing Starts With Understanding People.",
  text: "Every interaction is an opportunity to learn, every conversation can create a connection, and every idea has the potential to create value.",
};

export type CertificationStatus = "planned" | "learning" | "completed";

export type Certification = {
  name: string;
  provider: string;
  focus: string;
  status: CertificationStatus;
  /** Optional verification link — add once a certificate is earned. */
  credentialUrl?: string;
};

/**
 * Update `status` as each course progresses ("planned" → "learning" → "completed").
 * Only mark "completed" once the certificate has actually been issued.
 */
export const certifications: Certification[] = [
  { name: "Inbound Marketing", provider: "HubSpot Academy", focus: "Attracting and engaging customers", status: "planned" },
  { name: "Google Ads", provider: "Google Skillshop", focus: "Search and display advertising", status: "planned" },
  { name: "Salesforce CRM", provider: "Salesforce Trailhead", focus: "Customer relationship management", status: "planned" },
  { name: "Meta Blueprint", provider: "Meta", focus: "Social media marketing", status: "planned" },
  { name: "Microsoft Power BI", provider: "Microsoft", focus: "Data analysis and dashboards", status: "planned" },
];
