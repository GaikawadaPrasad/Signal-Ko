export interface NavItem {
  label: string;
  href: string;
}

// PDF Page 1 — Exact 6 primary navigation items
export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Creators", href: "/creators" },
  { label: "Our Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

// AGENTS.md Rule 3: Official agency socials — LinkedIn and X only
export const OFFICIAL_SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/signal-ko/posts/",
    note: "Official LinkedIn (owner link pending)",
  },
  {
    label: "X",
    href: "https://x.com",
    note: "Official X (owner link pending)",
  },
];

export const WHATSAPP_CONTACT = {
  label: "WhatsApp",
  // display: "+91 891 958 0904",
  href: "https://wa.me/918919580904",
};

// PDF Page 3 — Complete 15-item Industries list
export const INDUSTRIES_WE_WORK_ACROSS: string[] = [
  "SaaS & Software",
  "AI & Emerging Technologies",
  "IT & Technology",
  "FinTech & Financial Services",
  "E-commerce & D2C",
  "Consumer & Lifestyle",
  "Healthcare & Wellness",
  "Education & EdTech",
  "Media & Entertainment",
  "Gaming",
  "Real Estate & Infrastructure",
  "Food & Beverage",
  "Travel & Hospitality",
  "Professional Services",
  "And many more.",
];

// PDF Pages 5–12 — Complete verbatim Founder Story (all paragraphs preserved without trimming or rewriting)
export const FOUNDER_STORY = {
  topLabelLeft: "SIGNAL & KO. / THE FOUNDER",
  topLabelRight: "04 — OUR STORY",
  heading: "MY JOURNEY AS FOUNDER.",
  supportingHeadline: "A BIG DREAM. A BOLD VISION.",
  tertiaryHeadline: "A JOURNEY STILL UNFOLDING.",
  salutation: "Hey, I'm Olpu Krishnaveni.",
  beginningTag: "01 / THE BEGINNING",
  openingParagraphs: [
    "21 years old. A B.Tech graduate. A girl from a middle-class background with dreams that have always been bigger than her circumstances.",
    "I didn't start with a big team, a fancy office, or years of industry experience. I started with curiosity, ideas, a laptop, a lot of questions, and an unshakable belief that I could build something of my own.",
  ],
  quoteLabel: "A PERSONAL BELIEF",
  quoteText: "“Great brands aren't just seen. They're remembered.”",
  middleTag: "02 / THE IDEA",
  middleParagraphs: [
    "I've always been fascinated by how brands become more than just businesses. How an idea becomes a story. How a story creates influence. And how the right strategy can turn a brand into something people recognise, remember, and connect with.",
    "That curiosity slowly became a bigger ambition.",
    "I began exploring the world of marketing, understanding audiences, studying brands, observing campaigns, connecting ideas, and thinking beyond what already existed. Every day became an opportunity to learn something, experiment with an idea, and get one step closer to the vision in my mind.",
  ],
  beliefHeading: "WHAT I BELIEVE IN.",
  beliefs: [
    { index: "01.", title: "Think Beyond the Ordinary." },
    { index: "02.", title: "Create With Purpose." },
    { index: "03.", title: "Build With Impact." },
  ],
  visionHeading: "THE VISION BEHIND SIGNAL & KO.",
  visionParagraphs: [
    "That's how Signal & Ko. began to take shape.",
    "Not just as an agency, but as an opportunity to bring together creativity, strategy, culture, communication, and influence — and turn them into meaningful growth for businesses.",
    "I believe every brand has a story worth telling. But not every story gets the attention it deserves. Sometimes, what a brand needs isn't simply more marketing. It needs a sharper perspective, a stronger idea, and a strategy that understands people.",
    "That's the kind of thinking I want to bring to the table.",
    "I'm still learning. Still experimenting. Still building. And I don't pretend to have all the answers. But I bring something I deeply believe in: the willingness to think differently, work relentlessly, and turn ideas into action.",
    "I'm not here just to build an agency. I'm here to build a point of view, a creative force, and a company that makes brands impossible to ignore.",
  ],
  closingLine: "THIS IS ONLY THE BEGINNING.",
  founderName: "Olpu Krishnaveni",
  founderRole: "FOUNDER, SIGNAL & KO.",
  founderTagline: "Make Your Brand Impossible to Ignore.",
};

export interface ServiceOffering {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  audience: "Brands" | "Creators";
}

export const SERVICES_LIST: ServiceOffering[] = [
  {
    index: "01",
    title: "Creator & Influencer Campaigns",
    summary:
      "End-to-end creator casting, briefing, cultural alignment, and campaign coordination built around audience trust rather than vanity metrics.",
    deliverables: [
      "Audience-matched creator shortlisting",
      "Creative angle and narrative framing",
      "Deliverable tracking and rollout coordination",
    ],
    audience: "Brands",
  },
  {
    index: "02",
    title: "Brand Positioning & Campaign Strategy",
    summary:
      "Clear strategic positioning for ambitious ventures and established companies ready to break out of category sameness.",
    deliverables: [
      "Category and audience signal mapping",
      "Campaign angle and messaging structure",
      "Launch and cultural rollout planning",
    ],
    audience: "Brands",
  },
  {
    index: "03",
    title: "Creative Direction & Social Storytelling",
    summary:
      "Editorial visual systems, short-form storytelling, and platform-native formats shaped to make brands recognizable in the feed.",
    deliverables: [
      "Campaign visual and editorial direction",
      "Creator brief and script frameworks",
      "Multi-platform format adaptation",
    ],
    audience: "Brands",
  },
  {
    index: "04",
    title: "Private Creator Network Curation",
    summary:
      "A private-by-default creator roster where talent shares rates, niches, and media kits confidentially until a genuine brand brief fits.",
    deliverables: [
      "Confidential profile and rate storage",
      "Curated brand-fit introductions",
      "Zero public scraping or unsolicited exposure",
    ],
    audience: "Creators",
  },
];

export interface WorkPlaceholder {
  id: string;
  index: string;
  title: string;
  industry: string;
  objective: string;
  platforms: string[];
  status: string;
}

// Non-negotiable rule: Zero fabricated proof
export const WORK_PLACEHOLDERS: WorkPlaceholder[] = [
  {
    id: "case-placeholder-01",
    index: "01",
    title: "Placeholder — Pending Owner Case Study",
    industry: "SaaS & Emerging Technology",
    objective: "Category launch and creator-led product storytelling",
    platforms: ["LinkedIn", "YouTube", "X"],
    status: "Awaiting genuine campaign data",
  },
  {
    id: "case-placeholder-02",
    index: "02",
    title: "Placeholder — Pending Owner Case Study",
    industry: "E-commerce & D2C",
    objective: "Multi-creator launch wave and conversion storytelling",
    platforms: ["Instagram", "YouTube Shorts"],
    status: "Awaiting genuine campaign data",
  },
  {
    id: "case-placeholder-03",
    index: "03",
    title: "Placeholder — Pending Owner Case Study",
    industry: "FinTech & Consumer Apps",
    objective: "Trust-led educational creator series",
    platforms: ["YouTube", "Instagram", "LinkedIn"],
    status: "Awaiting genuine campaign data",
  },
];
