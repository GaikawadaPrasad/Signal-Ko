export interface NavItem {
  label: string;
  href: string;
}

// Complete multi-page top navigation matching Signal-and-Ko-website (2).html + dedicated routes
export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Why S&K", href: "/why" },
  { label: "Services", href: "/services" },
  { label: "Creators", href: "/creators" },
  { label: "Our Work", href: "/work" },
  { label: "Testimonials", href: "/testimonials" },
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

export interface CanonicalServiceItem {
  slug: string;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  visualConcept: string;
}

export const CANONICAL_SERVICES: CanonicalServiceItem[] = [
  {
    slug: "brand-strategy-positioning",
    index: "01",
    title: "Brand Strategy & Positioning",
    summary:
      "Define who you are, what you stand for, and how to stand out distinctively in the market.",
    deliverables: [
      "Brand positioning",
      "Audience understanding",
      "Brand identity strategy",
      "Competitive landscape",
      "Brand messaging",
    ],
    visualConcept: "Abstract brand identity composition",
  },
  {
    slug: "branding-creative-direction",
    index: "02",
    title: "Branding & Creative Direction",
    summary:
      "Translate brand strategy into distinctive visual identities and creative experiences.",
    deliverables: [
      "Visual identity",
      "Creative concepts",
      "Art direction",
      "Brand guidelines",
      "Campaign visuals",
    ],
    visualConcept: "Typography & creative direction systems",
  },
  {
    slug: "influencer-creator-marketing",
    index: "03",
    title: "Influencer & Creator Marketing",
    summary:
      "Connect brands with relevant creators to build authentic relationships, awareness, and engagement.",
    deliverables: [
      "Creator identification",
      "Campaign collaborations",
      "Creator outreach",
      "Campaign coordination",
      "Performance reporting",
    ],
    visualConcept: "Curated creator studio & casting",
  },
  {
    slug: "digital-marketing",
    index: "04",
    title: "Digital Marketing",
    summary:
      "Goal-oriented digital marketing initiatives that strengthen online presence and reach the right audiences.",
    deliverables: [
      "Digital campaign strategy",
      "Online brand visibility",
      "Paid campaign planning",
      "Audience targeting",
      "Performance analysis",
    ],
    visualConcept: "Digital campaign screens & signal clarity",
  },
  {
    slug: "social-media-marketing",
    index: "05",
    title: "Social Media Marketing",
    summary:
      "Build consistent social media identities and meaningful relationships with communities.",
    deliverables: [
      "Social media strategy",
      "Content planning",
      "Platform positioning",
      "Community engagement",
      "Performance tracking",
    ],
    visualConcept: "Editorial social media framing",
  },
  {
    slug: "content-strategy-storytelling",
    index: "06",
    title: "Content Strategy & Storytelling",
    summary:
      "Turn brand ideas into compelling stories and content audiences understand, remember, and connect with.",
    deliverables: [
      "Content strategy",
      "Brand storytelling",
      "Copywriting",
      "Creative content concepts",
      "Editorial planning",
    ],
    visualConcept: "Scripts, storyboards & narrative flow",
  },
  {
    slug: "campaign-planning-execution",
    index: "07",
    title: "Campaign Planning & Execution",
    summary:
      "Bring ideas to life through structured campaign planning, creative coordination, and execution.",
    deliverables: [
      "Campaign concepts",
      "Campaign planning",
      "Creative coordination",
      "Launch execution",
      "Campaign reporting",
    ],
    visualConcept: "Structured production coordination",
  },
  {
    slug: "brand-partnerships-collaborations",
    index: "08",
    title: "Brand Partnerships & Collaborations",
    summary:
      "Create relevant collaborations bringing brands, creators, and businesses together around shared opportunities.",
    deliverables: [
      "Partnership strategy",
      "Brand collaborations",
      "Creator partnerships",
      "Co-marketing opportunities",
      "Collaboration coordination",
    ],
    visualConcept: "Distinct brands aligning around shared signal",
  },
  {
    slug: "marketing-strategy-growth",
    index: "09",
    title: "Marketing Strategy & Growth",
    summary:
      "Identify marketing opportunities and develop strategic approaches aligned with business objectives.",
    deliverables: [
      "Growth strategy",
      "Market opportunity analysis",
      "Audience acquisition planning",
      "Marketing roadmaps",
      "Performance optimisation",
    ],
    visualConcept: "Upward strategic growth architecture",
  },
  {
    slug: "personal-branding-founder-visibility",
    index: "10",
    title: "Personal Branding & Founder Visibility",
    summary:
      "Help founders and professionals build distinctive personal brands and communicate expertise with confidence.",
    deliverables: [
      "Personal brand positioning",
      "Founder storytelling",
      "LinkedIn branding",
      "Content strategy",
      "Professional visibility",
    ],
    visualConcept: "Editorial founder voice & authority",
  },
];

export const BRAND_CAPABILITY_SLUGS = [
  "brand-strategy-positioning",
  "branding-creative-direction",
  "influencer-creator-marketing",
  "digital-marketing",
  "content-strategy-storytelling",
  "campaign-planning-execution",
  "brand-partnerships-collaborations",
  "personal-branding-founder-visibility",
] as const;

export const BRAND_SEGMENTS = [
  { title: "Startups", desc: "From early ideas to market-ready brands." },
  { title: "Businesses", desc: "Growing businesses ready for their next chapter." },
  { title: "Tech & SaaS", desc: "Technology, AI, and innovative digital products." },
  { title: "Founders", desc: "Personal branding and executive visibility." },
  { title: "Consumer Brands", desc: "Lifestyle, fashion, beauty, and retail." },
  { title: "Emerging Ventures", desc: "New ideas across regional and global markets." },
];

export const BRAND_PROCESS_STEPS = [
  { num: "01", title: "Discovery", desc: "Understand your brand, goals, audience, and challenges." },
  { num: "02", title: "Strategy", desc: "Develop the right approach around business objectives." },
  { num: "03", title: "Creative Direction", desc: "Shape messaging, creative concepts, and campaign angles." },
  { num: "04", title: "Execution", desc: "Bring agreed strategy and deliverables to life." },
  { num: "05", title: "Review & Growth", desc: "Measure performance and refine future initiatives." },
];

export const CREATOR_NICHES = [
  "Tech & AI Creators",
  "Lifestyle Creators",
  "Beauty & Fashion",
  "Business & Finance",
  "Food & Travel",
  "Education & Careers",
  "Marketing & Branding",
  "Fitness & Wellness",
  "Gaming & Entertainment",
  "Photography & Videography",
  "Personal Branding",
  "Other Niches",
];

export const CREATOR_OPPORTUNITIES = [
  {
    index: "01",
    title: "Sponsored Content",
    desc: "Paid posts and videos shaped around a brand’s goal and your authentic voice.",
  },
  {
    index: "02",
    title: "LinkedIn Collaborations",
    desc: "Thought-led founder and creator perspectives built for professional feeds.",
  },
  {
    index: "03",
    title: "Product Launches",
    desc: "Join launch campaigns for ambitious software and consumer products.",
  },
  {
    index: "04",
    title: "Brand Partnerships",
    desc: "Recurring collaborations grounded in audience alignment and shared values.",
  },
  {
    index: "05",
    title: "UGC Campaigns",
    desc: "Native creator-produced storytelling crafted for brand channels.",
  },
  {
    index: "06",
    title: "Long-term Collaborations",
    desc: "Sustained partnerships rewarding deeper narrative craft over multiple campaigns.",
  },
];

export const CREATOR_PROCESS_STEPS = [
  { num: "01", title: "Register", desc: "Share your profile privately (no minimum followers required)." },
  { num: "02", title: "Profile Review", desc: "Our team reviews your niche, voice, and audience privately." },
  { num: "03", title: "Brand Matching", desc: "We identify relevant campaign opportunities that fit." },
  { num: "04", title: "Collaboration", desc: "We align openly on expectations, timelines, and terms." },
  { num: "05", title: "Create & Deliver", desc: "Execute campaigns smoothly in your own creative voice." },
];

export const WHY_DIFFERENTIATORS = [
  {
    title: "Strategy First, Execution Second",
    desc: "Understand audience, objectives, positioning, and challenges before producing content or launching campaigns.",
  },
  {
    title: "Creativity With Purpose",
    desc: "Creativity must communicate clearly, build cultural relevance, and serve business goals.",
  },
  {
    title: "The Right People, Not Just More People",
    desc: "Assemble creators, designers, marketers, and specialists matched specifically to each brief.",
  },
  {
    title: "One Connected Approach",
    desc: "Align brand identity, storytelling, and creator partnerships under one unified direction.",
  },
  {
    title: "Results Over Vanity Metrics",
    desc: "Measure progress against agreed objectives—not inflated impressions alone.",
  },
  {
    title: "A Partnership Mindset",
    desc: "Operate as an extension of your team with transparent timelines and clear communication.",
  },
];

export const WHY_SEQUENCE_STEPS = [
  { index: "01", title: "Understand the brand", desc: "Listen first to goals, audience, and context." },
  { index: "02", title: "Identify the opportunity", desc: "Find where the brand can stand apart." },
  { index: "03", title: "Build the creative direction", desc: "Shape the core narrative, voice, and visual system." },
  { index: "04", title: "Bring the right team together", desc: "Match creators and specialists to the brief." },
  { index: "05", title: "Execute and measure", desc: "Deliver cleanly and track against agreed objectives." },
  { index: "06", title: "Refine and grow", desc: "Carry verified learnings into the next campaign." },
];

export const MARQUEE_INDUSTRIES = [
  "Technology & AI",
  "SaaS & Startups",
  "Finance & FinTech",
  "E-commerce",
  "Healthcare & Wellness",
  "Education & EdTech",
  "Lifestyle & Consumer",
  "Professional Services",
];

export const CORE_VALUES = [
  { title: "Clarity over complexity", desc: "Straightforward communication and clear expectations." },
  { title: "Creativity with intention", desc: "Every creative choice supports a clear purpose." },
  { title: "Transparency in partnerships", desc: "Honest scope, realistic timelines, and clear ownership." },
  { title: "Quality over quantity", desc: "Thoughtful collaborations rather than noise." },
  { title: "Continuous learning", desc: "Staying curious and adapting quickly to audience culture." },
  { title: "Respect for every collaboration", desc: "Valuing brands, creators, and partners equally." },
];

export interface WorkPlaceholder {
  id: string;
  index: string;
  title: string;
  industry: string;
  categoryTags: string[];
  objective: string;
  approach: string;
  platforms: string[];
  status: string;
}

// Non-negotiable rule: Zero fabricated proof (clearly labelled example case formats)
export const WORK_PLACEHOLDERS: WorkPlaceholder[] = [
  {
    id: "case-example-01",
    index: "01",
    title: "Example Campaign 01 — Creator-Led Product Launch",
    industry: "B2B Software · LinkedIn",
    categoryTags: ["linkedin", "brand"],
    objective:
      "Sample format showing how Signal & Ko. plans positioning, creator casting, and multi-post LinkedIn storytelling.",
    approach:
      "Illustrative brief and creative direction layout; verified client work and metrics replace samples once cleared.",
    platforms: ["LinkedIn"],
    status: "Example Format",
  },
  {
    id: "case-example-02",
    index: "02",
    title: "Example Campaign 02 — Creator Partnership Series",
    industry: "Consumer Brand · Social",
    categoryTags: ["social", "brand"],
    objective:
      "Sample structure showing how niche creators introduce a brand through short-form storytelling and audience-fit formats.",
    approach:
      "Illustrative casting and content delivery workflow; live campaign figures are published only with client approval.",
    platforms: ["YouTube", "Instagram"],
    status: "Example Format",
  },
  {
    id: "case-example-03",
    index: "03",
    title: "Example Campaign 03 — Founder & Brand Narrative",
    industry: "Thought Leadership · LinkedIn",
    categoryTags: ["linkedin", "social"],
    objective:
      "Sample campaign blueprint pairing executive voice direction with selected industry creators.",
    approach:
      "Illustrative narrative roadmap showing brief scope, platform mix, and reporting structure before publication.",
    platforms: ["LinkedIn", "Social Media"],
    status: "Example Format",
  },
];
