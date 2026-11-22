/**
 * All site content lives here. Edit this file to update the portfolio —
 * no component changes are needed.
 */

export const site = {
  /** Public URL of the deployed site (used for SEO metadata). Set NEXT_PUBLIC_SITE_URL at build time. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://brhampalsingh.com",
  title: "Brhampal Singh | Aspiring Marketing & Business Development Professional",
  description:
    "Portfolio of Brhampal Singh, an aspiring Marketing, Brand Management and Business Development professional pursuing an Integrated BBA + MBA (Marketing) at Guru Nanak Dev University, Amritsar.",
};

export const person = {
  name: "Brhampal Singh",
  firstName: "Brhampal",
  initials: "BS",
  role: "Aspiring Marketing & Business Development Professional",
  photo: "/brhampal-singh.jpg",
  headline: "Building Connections. Understanding Markets. Creating Business Growth.",
  intro: [
    "I am Brhampal Singh, an aspiring Marketing and Business Development professional currently pursuing an Integrated BBA + MBA programme at Guru Nanak Dev University, Amritsar.",
    "I am interested in understanding customer behaviour, developing marketing strategies, building meaningful professional relationships and contributing to business growth.",
  ],
};

export const contact = {
  email: "brham0000@gmail.com",
  phoneDisplay: "+91 82848 58914",
  phoneHref: "+918284858914",
  location: "Amritsar, Punjab, India",
  hometown: "Jandiala Guru, Amritsar, Punjab, India",
  /**
   * Paste the full LinkedIn profile URL here once available, e.g. "https://www.linkedin.com/in/your-handle/".
   * While it is null, the site shows a neutral "profile coming soon" note instead of a link.
   */
  linkedin: null as string | null,
  /**
   * Path to a resume PDF placed in /public (e.g. "/Brhampal-Singh-Resume.pdf").
   * The download button only appears once this is set.
   */
  resume: null as string | null,
  languages: ["English", "Punjabi", "Hindi", "German (Basic)"],
  closing:
    "Open to learning opportunities, internships and entry-level opportunities in Marketing, Business Development and Corporate Strategy.",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "expertise", label: "Expertise" },
  { id: "projects", label: "Projects" },
  { id: "learning", label: "Learning" },
  { id: "contact", label: "Contact" },
];

export const about = {
  lead: "I am drawn to the point where customers, brands and business growth meet — understanding why people choose what they choose, and helping organisations respond with clarity.",
  paragraphs: [
    "My interest lies in marketing and business development: how products are positioned, how brands earn awareness, and how lasting client relationships turn into sustainable growth. Through my academic work I have engaged directly with customers — collecting feedback, observing preferences and learning how genuine conversation shapes trust.",
    "I enjoy studying consumer behaviour and applying it to practical questions of product promotion and brand awareness. Working in teams on presentations and project reports has strengthened my communication, coordination and ability to contribute to shared goals.",
    "I am now looking to bring this curiosity and discipline into a corporate environment, where I can keep learning from experienced professionals and grow into a dependable contributor to marketing and business development teams.",
  ],
  highlights: [
    { title: "Customer-first thinking", text: "Interest in how people discover, compare and choose products." },
    { title: "Relationship building", text: "Comfortable with customer interaction and professional conversation." },
    { title: "Team contribution", text: "Experienced in collaborative presentations and project reports." },
    { title: "Learning mindset", text: "Eager to learn and grow within a structured corporate setting." },
  ],
};

export const education = {
  institution: "Guru Nanak Dev University, Amritsar",
  programme: "Integrated BBA + MBA Programme",
  duration: "5-Year Integrated Programme",
  specialisation: "Marketing",
  status: "In progress",
  current: "MBA – First Year (Semester 7)",
  phases: [
    { name: "BBA component", detail: "Undergraduate business foundations", current: false },
    { name: "MBA component", detail: "Currently in First Year · Semester 7", current: true },
  ],
  summary:
    "A five-year integrated management programme combining undergraduate business foundations with postgraduate management study, with a specialisation in Marketing.",
  focus: ["Marketing Management", "Consumer Behaviour", "Market Research", "Business Communication"],
};

export const competencies = [
  { title: "Marketing Fundamentals", text: "Core concepts of the marketing mix, segmentation, targeting and positioning." },
  { title: "Customer Relationship Management", text: "Building trust and long-term relationships through consistent engagement." },
  { title: "Consumer Behaviour", text: "Understanding the motivations and preferences that shape buying decisions." },
  { title: "Market Research", text: "Structured surveys and feedback collection to understand the market." },
  { title: "Customer Interaction", text: "Clear, courteous and attentive communication with customers." },
  { title: "Product Promotion", text: "Supporting promotional activities that bring products to the right audience." },
  { title: "Sales Support", text: "Assisting sales efforts through preparation, follow-up and coordination." },
  { title: "Brand Awareness", text: "Contributing to activities that build recognition and recall for a brand." },
  { title: "Business Communication", text: "Professional written and verbal communication, reports and presentations." },
  { title: "Team Coordination", text: "Working collaboratively towards shared deadlines and outcomes." },
];

export const technicalSkills = [
  { name: "MS Word", detail: "Documents, reports and formatting" },
  { name: "Canva", detail: "Presentations and promotional creatives" },
  { name: "WordPress", detail: "Basic", },
  { name: "Digital Marketing", detail: "Basic" },
  { name: "Typing Speed", detail: "35 WPM" },
];

export type Project = {
  title: string;
  area: string;
  summary: string;
  points: string[];
};

/**
 * Academic project areas based on coursework. Replace `summary`/`points` with specific
 * project details (context, approach, learnings) as case studies are documented.
 */
export const projects: Project[] = [
  {
    title: "Customer Survey & Market Research",
    area: "Market Research",
    summary: "Academic exposure to gathering and interpreting customer input as the starting point for marketing decisions.",
    points: ["Customer feedback collection", "Understanding customer preferences", "Basic market research"],
  },
  {
    title: "Product Promotion",
    area: "Promotion",
    summary: "Academic work on how products are introduced and communicated to their intended audience.",
    points: ["Academic exposure to product promotion", "Understanding promotional activities", "Application of marketing concepts"],
  },
  {
    title: "Consumer Behaviour Analysis",
    area: "Consumer Insight",
    summary: "Study of the factors that influence how customers evaluate and choose products.",
    points: [
      "Understanding customer buying behaviour",
      "Exploring purchasing preferences",
      "Applying consumer behaviour concepts",
    ],
  },
  {
    title: "Marketing Presentations",
    area: "Communication",
    summary: "Team-based academic work presenting marketing ideas and findings in a structured, professional format.",
    points: ["Team-based presentations", "Marketing project reports", "Communication and collaboration"],
  },
];

export const careerInterests = [
  { title: "Brand Management", text: "Shaping how a brand is perceived and keeping it consistent across every touchpoint." },
  { title: "Product Marketing", text: "Connecting product value to customer needs through positioning and messaging." },
  { title: "Business Development", text: "Identifying opportunities and relationships that open new avenues for growth." },
  { title: "Strategic Partnerships", text: "Building mutually beneficial alliances between organisations." },
  { title: "Corporate Marketing", text: "Supporting an organisation's reputation, communication and market presence." },
  { title: "Client Relationship Management", text: "Nurturing long-term client trust through reliable service and communication." },
];

export type CertificationStatus = "planned" | "in-progress" | "completed";

export type Certification = {
  name: string;
  provider: string;
  status: CertificationStatus;
  /** Optional verification link — add once a certificate is earned. */
  credentialUrl?: string;
};

/**
 * Update `status` as each course progresses. Only mark "completed" once the
 * certificate has actually been issued.
 */
export const certifications: Certification[] = [
  { name: "Google Digital Marketing", provider: "Google", status: "planned" },
  { name: "HubSpot Inbound Marketing", provider: "HubSpot Academy", status: "planned" },
  { name: "Google Ads", provider: "Google Skillshop", status: "planned" },
  { name: "Salesforce CRM", provider: "Salesforce Trailhead", status: "planned" },
  { name: "Microsoft Power BI", provider: "Microsoft", status: "planned" },
];
