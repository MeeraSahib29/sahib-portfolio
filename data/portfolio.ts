export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    tag: string;
  }[];
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  score: string;
  status: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  company: string;
  role: string;
  location: string;
  period: string;
  responsibilities: string[];
  tools: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  period: string;
  description: string;
  tools: string[];
  image: string;
  imageAlt: string;
  hasCaseStudy: boolean;
  /**
   * Configure your live Figma prototype, GitHub repository, or case study URLs here.
   * Leave empty ("") while links are pending; the UI handles unconfigured links gracefully
   * without inventing external URLs.
   */
  projectUrl: string;
  caseStudyUrl: string;
  caseStudy: {
    overview: string;
    challenge: string;
    approach: string;
    deliverables: string[];
    uxPrinciples: string[];
  };
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  /**
   * Optional path to a certificate image or PDF in /public/certificates/.
   * Leave empty ("") until uploaded.
   */
  assetPath: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "layout"
    | "globe"
    | "smartphone"
    | "layers"
    | "search"
    | "monitor"
    | "palette"
    | "code";
}

export interface SocialLink {
  id: "linkedin" | "behance" | "github";
  label: string;
  /**
   * Replace empty string with your actual profile URL when ready.
   */
  url: string;
  placeholderLabel: string;
}

export const SITE_CONFIG = {
  brandLogo: "MOHAMED MEERA SAHIB",
  fullName: "Mohamed Meera Sahib A",
  availabilityLabel: "Available for new opportunities",
  roleLabel: "UI/UX Designer & Frontend Developer",
  heroTagline: "Designing digital experiences that feel effortless.",
  heroDescription:
    "I'm a creative UI/UX Designer and Frontend Developer passionate about crafting intuitive, accessible, and visually engaging digital experiences. I combine thoughtful design with technical knowledge to transform ideas into meaningful products.",
  location: "Ramanathapuram, Tamil Nadu, India.",
  email: "sahibmohamed2002@gmail.com",
  phone: "+91 8903358065",
  resumePath: "/resume.pdf",
  resumeDownloadName: "Mohamed_Meera_Sahib_A_Resume.pdf",
  /**
   * High-resolution studio-refined profile portrait.
   */
  portraitImage: "/images/portrait.jpg",
  footerTagline:
    "Crafting meaningful digital experiences with creativity and purpose.",
};

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "education", label: "Education", href: "#education" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "certificates", label: "Certificates", href: "#certificates" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const HERO_FLOATING_BADGES = [
  { label: "Figma", detail: "UI & Prototyping" },
  { label: "UI/UX Design", detail: "Human-Centered" },
  { label: "Frontend Development", detail: "Clean Code" },
  { label: "Adobe XD", detail: "Interaction Flows" },
];

export const ABOUT_DATA = {
  eyebrow: "Identity Registry",
  heading: "Merging design empathy with engineering precision.",
  profileDescription:
    "Creative and detail-oriented UI/UX Designer with a background in Computer Science and Engineering. Experienced in user-centered design, graphic design, wireframing, prototyping, and frontend development. Passionate about creating responsive, intuitive, and accessible interfaces.",
  availability: "Open to UI/UX & Frontend Roles",
  pillars: [
    "User-centered research & usability flows",
    "Responsive wireframing & high-fidelity prototyping",
    "Accessible, hierarchy-driven visual systems",
    "Frontend implementation with clean HTML, CSS & JS",
  ],
  softSkills: [
    "Communication",
    "Team Management",
    "Problem-Solving",
    "Creativity",
    "Time Management",
    "Adaptability",
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ui-ux",
    title: "UI/UX Design",
    subtitle: "Core product thinking, usability, and interface craft",
    items: [
      { name: "User Interface Design", tag: "Visual Systems" },
      { name: "User Experience Design", tag: "User Flows" },
      { name: "Wireframing", tag: "Structure" },
      { name: "Prototyping", tag: "Interactive" },
      { name: "UX Writing", tag: "Microcopy" },
      { name: "Usability Testing", tag: "Validation" },
      { name: "Accessibility", tag: "Inclusive UI" },
      { name: "Visual Design", tag: "Hierarchy" },
    ],
  },
  {
    id: "design-tools",
    title: "Design Tools",
    subtitle: "Software used for vector graphics, UI systems, and motion",
    items: [
      { name: "Figma", tag: "Primary UI" },
      { name: "Adobe XD", tag: "Prototypes" },
      { name: "Inkscape", tag: "Vector" },
      { name: "Canva", tag: "Creatives" },
      { name: "Framer", tag: "Interactive" },
      { name: "Adobe Illustrator", tag: "Brand Assets" },
    ],
  },
  {
    id: "development",
    title: "Development",
    subtitle: "Technical stack bridging visual design to production code",
    items: [
      { name: "HTML5", tag: "Semantic" },
      { name: "CSS3", tag: "Responsive" },
      { name: "JavaScript", tag: "Interactivity" },
      { name: "Python", tag: "Backend / Logic" },
      { name: "SQL", tag: "Database" },
    ],
  },
  {
    id: "other-tools",
    title: "Other Tools",
    subtitle: "Workflow, version control, deployment, and data environment",
    items: [
      { name: "Visual Studio Code", tag: "Editor" },
      { name: "GitHub", tag: "Version Control" },
      { name: "Vercel", tag: "Deployment" },
      { name: "Oracle Database", tag: "Data Systems" },
      { name: "MS Office", tag: "Documentation" },
    ],
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: "me-cse",
    period: "2025 – 2027",
    degree: "M.E. Computer Science and Engineering",
    institution: "Mohamed Sathak Engineering College",
    score: "CGPA: 9.14 / 10",
    status: "Currently Enrolled",
    highlights: [
      "Currently enrolled in M.E. Computer Science and Engineering to strengthen technical skill.",
    ],
  },
  {
    id: "be-cse",
    period: "2020 – 2024",
    degree: "B.E. Computer Science and Engineering",
    institution: "Mohamed Sathak Engineering College",
    score: "CGPA: 8.66 / 10",
    status: "First Class with Distinction",
    highlights: [
      "Specialized in Web Engineering, Data Structures, Software Engineering, and Database Management Systems.",
    ],
  },
  {
    id: "hsc",
    period: "2019 – 2020",
    degree: "HSC",
    institution: "Islamiah Matriculation Higher Secondary School",
    score: "68.3%",
    status: "Higher Secondary",
    highlights: ["Bio Maths group (Biology, Chemistry, Physics, Mathematics)."],
  },
  {
    id: "sslc",
    period: "2017 – 2018",
    degree: "SSLC",
    institution: "Islamiah Matriculation Higher Secondary School",
    score: "88.6%",
    status: "Secondary School",
    highlights: [
      "Strong academic foundation across mathematics, science, and Social Science.",
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "gen2k",
    index: "EXPERIENCE 01",
    company: "Gen2K Conglomerate",
    role: "Graphic Designer Intern",
    location: "Kilakarai, Ramanathapuram",
    period: "April 2026 – May 2026",
    responsibilities: [
      "Designed social media creatives, posters, branding assets, and digital graphics.",
      "Applied typography, color theory, and visual hierarchy.",
      "Collaborated with the design team on marketing visuals.",
    ],
    tools: ["Typography", "Color Theory", "Visual Hierarchy", "Brand Assets"],
  },
  {
    id: "duhzine",
    index: "EXPERIENCE 02",
    company: "Duhzine IT Solutions",
    role: "UI/UX Designer Intern",
    location: "Chennai",
    period: "December 2025 – March 2026",
    responsibilities: [
      "Designed responsive mobile and desktop wireframes using Figma.",
      "Assisted in UX case study development.",
      "Analyzed user flows and interaction patterns to identify usability issues.",
    ],
    tools: ["Figma", "Wireframing", "UX Case Studies", "Usability Analysis"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "skin-clinic-ui",
    index: "PROJECT 01",
    title: "SKIN CLINIC WEBSITE UI",
    category: "UI/UX Design | Internship Project",
    period: "Feb 2026",
    description:
      "Designed a multipage skin clinic website in Figma, including Home, About, Services, Gallery, Testimonials, and Contact pages. Created high-fidelity layouts and interactive prototypes with a structured treatment section and appointment booking flow.",
    tools: ["Figma"],
    image: "/projects/skin-clinic.png",
    imageAlt: "Skin Clinic Website UI multipage design mockup in Figma",
    hasCaseStudy: true,
    projectUrl:
      "https://www.behance.net/gallery/245769301/Skin-Clinic-Website-UI",
    caseStudyUrl: "",
    caseStudy: {
      overview:
        "A calm, trust-centric multipage web interface tailored for a dermatology and skincare clinic, balancing editorial aesthetics with friction-free appointment booking.",
      challenge:
        "Healthcare and clinic sites often overwhelm visitors with dense treatment lists and buried booking CTAs, reducing trust and patient conversion.",
      approach:
        "Structured six cohesive pages (Home, About, Services, Gallery, Testimonials, Contact) with clear visual hierarchy, categorized treatment cards, and an intuitive step-by-step booking flow.",
      deliverables: [
        "6-page high-fidelity UI design system in Figma",
        "Structured treatment discovery cards and trust sections",
        "Interactive appointment booking prototype",
      ],
      uxPrinciples: [
        "Visual Hierarchy",
        "Consistent Brand Palette",
        "Guided Booking Flow",
      ],
    },
  },
  {
    id: "login-ux-redesign",
    index: "PROJECT 02",
    title: "LOGIN PAGE UX ANALYSIS & UI REDESIGN",
    category: "UX Research & UI Design",
    period: "Feb 2026",
    description:
      "Analyzed an existing login interface and identified usability issues related to visual hierarchy, user flow, and input clarity. Redesigned the interface using Fitts's Law and Hick's Law to improve CTA visibility and simplify the login experience.",
    tools: ["Figma"],
    image: "/projects/login-redesign.jpg",
    imageAlt: "Login Page UX Analysis and UI Redesign comparison mockup",
    hasCaseStudy: true,
    projectUrl:
      "https://www.behance.net/gallery/245767177/UX-Issues-Case-Study-Reddit-Login-Page",
    caseStudyUrl: "",
    caseStudy: {
      overview:
        "A focused UX audit and high-fidelity redesign of a cluttered authentication screen aimed at eliminating hesitation and input friction.",
      challenge:
        "The original login screen suffered from weak visual hierarchy, competing secondary links, ambiguous field labels, and a low-contrast primary CTA.",
      approach:
        "Applied Hick's Law to prune unnecessary choices and Fitts's Law to size and position the primary sign-in target along the user's natural eye-scan path.",
      deliverables: [
        "Heuristic usability audit of the original screen",
        "Simplified authentication user flow",
        "High-contrast, accessible Figma redesign",
      ],
      uxPrinciples: ["Fitts's Law", "Hick's Law", "Input Field Clarity"],
    },
  },
  {
    id: "near-go-app",
    index: "PROJECT 03",
    title: "NEAR GO — RESPONSIVE EVENT APP",
    category: "Mobile App UI/UX | Capstone Project",
    period: "Jun 2025",
    description:
      "Designed a mobile event discovery application that helps users explore and book local events. Created user flows for event discovery, event details, booking confirmation, and profile screens.",
    tools: ["Figma"],
    image: "/projects/near-go.jpg",
    imageAlt: "Near GO Responsive Mobile Event App screens mockup",
    hasCaseStudy: true,
    projectUrl:
      "https://www.behance.net/gallery/229318607/Near-Go-Event-Explorer-App-UI",
    caseStudyUrl: "",
    caseStudy: {
      overview:
        "A mobile-first local event discovery and ticketing experience designed for effortless browsing, detail scanning, and instant seat booking.",
      challenge:
        "Local event platforms often fragment discovery and ticket checkout across confusing tabs, making spontaneous event attendance tedious.",
      approach:
        "Mapped end-to-end mobile user flows covering discovery feeds, detailed event previews, streamlined ticket confirmation, and personal profile management.",
      deliverables: [
        "End-to-end mobile user flow architecture",
        "High-fidelity discovery, details, booking & profile screens",
        "Interactive Figma mobile prototype",
      ],
      uxPrinciples: [
        "Mobile Thumb-Zone Ergonomics",
        "Progressive Disclosure",
        "Modern Typography",
      ],
    },
  },
  {
    id: "greenbites-landing",
    index: "PROJECT 04",
    title: "GREENBITES — ORGANIC FOOD APP LANDING PAGE",
    category: "UI/UX Design | GUVI Course Project",
    period: "Oct 2024",
    description:
      "Designed a responsive organic food landing page with Home, About, Products, Testimonials, and Contact sections. Focused on intuitive navigation, UX microcopy, and clear CTAs.",
    tools: ["Figma"],
    image: "/projects/greenbites-hd.png",
    imageAlt: "GreenBites Organic Food App Landing Page mockup",
    hasCaseStudy: true,
    projectUrl:
      "https://www.behance.net/gallery/229314227/GreenBites-Organic-Food-App-Landing-Page-UI",
    caseStudyUrl: "",
    caseStudy: {
      overview:
        "A fresh, conversion-oriented landing experience for an organic food brand built as part of GUVI's UI/UX Design certification coursework.",
      challenge:
        "Communicating product freshness, trust, and quick ordering without cluttering the landing page or diluting primary CTAs.",
      approach:
        "Crafted focused UX microcopy, scannable product showcases, social proof testimonials, and clean responsive section spacing.",
      deliverables: [
        "Responsive landing page layout (Home, About, Products, Testimonials, Contact)",
        "UX microcopy & CTA hierarchy refinement",
        "Visual design system in Figma",
      ],
      uxPrinciples: ["UX Microcopy", "Clear CTA Contrast", "Clean Navigation"],
    },
  },
  {
    id: "gamified-pwd-learning",
    index: "PROJECT 05",
    title: "GAMIFIED APP LEARNING BY PWDs",
    category: "Final Year Project | Full Stack Development",
    period: "Apr 2024",
    description:
      "Developed a text-to-speech language learning application using HTML, CSS, JavaScript, Python, and Django. Integrated gamification, personalization, and community features.",
    tools: ["HTML", "CSS", "JavaScript", "Python", "Django"],
    image: "/projects/gamified-pwd.png",
    imageAlt: "Gamified Text-to-Speech Language Learning App for PWDs mockup",
    hasCaseStudy: false,
    projectUrl:
      "https://github.com/MeeraSahib29/GAMIFIED-LEARNING-APP-FOR-PWDs.git",
    caseStudyUrl: "",
    caseStudy: {
      overview:
        "An inclusive B.E. CSE final-year full-stack web platform empowering Persons with Disabilities (PWDs) to learn languages through text-to-speech synthesis and motivating game loops.",
      challenge:
        "Standard language apps rarely prioritize assistive audio feedback, personalized pacing, and low-friction accessibility for learners with disabilities.",
      approach:
        "Engineered a Django + HTML/CSS/JS application combining TTS audio playback, XP/streak gamification, adaptive user preferences, and a supportive community space.",
      deliverables: [
        "Full-stack Django web application with TTS integration",
        "Gamified progress tracking & personalization settings",
        "Feedback-driven iterative accessibility refinements",
      ],
      uxPrinciples: [
        "Inclusive Accessibility",
        "Motivational Gamification",
        "Feedback-Driven Iteration",
      ],
    },
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "mastering-figma",
    title: "Mastering Figma",
    issuer: "GUVI",
    category: "UI/UX Design Tooling",
    assetPath: "/certificates/mastering-figma.png",
  },
  {
    id: "chatgpt-naan-mudhalvan",
    title: "ChatGPT",
    issuer: "GUVI / Naan Mudhalvan",
    category: "AI & Productivity",
    assetPath: "/certificates/chatgpt.png",
  },
  {
    id: "intro-to-cloud",
    title: "Introduction to Cloud",
    issuer: "Powered by IBM",
    category: "Cloud Foundations",
    assetPath: "/certificates/intro-to-cloud.png",
  },
  {
    id: "javascript-guvi",
    title: "JavaScript",
    issuer: "GUVI",
    category: "Frontend Development",
    assetPath: "/certificates/javascript.png",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "Human-centered digital interfaces crafted around clarity, visual hierarchy, and measurable usability.",
    iconName: "layout",
  },
  {
    id: "website-design",
    title: "Website Design",
    description:
      "Modern multipage and landing-page web experiences tailored for storytelling, trust, and conversion.",
    iconName: "globe",
  },
  {
    id: "mobile-app-ui",
    title: "Mobile App UI Design",
    description:
      "Intuitive iOS and Android screen flows built around ergonomic touch zones and clear user journeys.",
    iconName: "smartphone",
  },
  {
    id: "wireframing-prototyping",
    title: "Wireframing & Prototyping",
    description:
      "Low-to-high fidelity Figma wireframes and clickable prototypes to validate flows early.",
    iconName: "layers",
  },
  {
    id: "ux-research",
    title: "UX Research",
    description:
      "Heuristic reviews, user flow analysis, and usability audits grounded in Fitts's and Hick's laws.",
    iconName: "search",
  },
  {
    id: "responsive-web-design",
    title: "Responsive Web Design",
    description:
      "Fluid layouts engineered to adapt seamlessly across desktop, laptop, tablet, and mobile viewports.",
    iconName: "monitor",
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    description:
      "Brand posters, social media creatives, and cohesive digital graphics guided by color theory.",
    iconName: "palette",
  },
  {
    id: "frontend-development",
    title: "Frontend Development",
    description:
      "Translating Figma designs into semantic, accessible, and responsive code with modern web tech.",
    iconName: "code",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/mohamed-meera-sahib-b810552b2/",
    placeholderLabel: "LinkedIn Profile",
  },
  {
    id: "behance",
    label: "Behance",
    url: "https://www.behance.net/mohamedsahib07",
    placeholderLabel: "Behance Portfolio",
  },
  {
    id: "github",
    label: "GitHub",
    url: "https://github.com/MeeraSahib29",
    placeholderLabel: "GitHub Profile",
  },
];
