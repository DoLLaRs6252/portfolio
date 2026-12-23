import type { StaticImageData } from "next/image";

import bmaHomeSchools from "@/assets/work/bma/home-schools.png";
import bmaHomeSemesters from "@/assets/work/bma/home-semesters.png";
import bmaTeacherClassMenu from "@/assets/work/bma/teacher-class-menu.png";
import foodbankDonationsList from "@/assets/work/foodbank/donations-list.png";
import foodbankStockOverviewMap from "@/assets/work/foodbank/stock-overview-map.png";
import foodbankStockSummaryTable from "@/assets/work/foodbank/stock-summary-table.png";
import ttbOverview from "@/assets/work/ttb/overview.png";

export type SocialLink = {
  label: string;
  href: string;
};

export type WorkImage = {
  src: StaticImageData;
  alt: string;
};

export type WorkArchitecture = "pea-maintain-d" | "worklog-tempify";

export type WorkItem = {
  id: string;
  title: string;
  summary: string;
  stack: readonly string[];
  highlights: readonly string[];
  href?: string;
  /** Shown as thumbnails on the card and opened in a lightbox. */
  images?: readonly WorkImage[];
  /** Shown under each image in the lightbox, e.g. a confidentiality note. */
  imagesNote?: string;
  /** Inline diagram for projects that have no UI screenshots. */
  architecture?: WorkArchitecture;
};

export type ExperienceItem = {
  role: string;
  client: string;
  period: string;
  /** One-line impact drawn from existing portfolio copy. */
  impact: string;
  /** Matching Selected Work id, when this role has a featured project. */
  workId?: string;
};

export type HeroProofItem = {
  value: string;
  label: string;
};

export type EducationItem = {
  school: string;
  credential: string;
  period: string;
  /** Optional ink-stamp label shown beside the row, e.g. "Second-Class Honors". */
  stamp?: string;
};

export type SkillGroup = {
  label: string;
  items: readonly string[];
};

export type SectionNavItem = {
  href: string;
  label: string;
};

/** Set NEXT_PUBLIC_SITE_URL to the production domain so OG/canonical URLs are absolute. */
export const siteUrl: string =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export type ResumeLink = {
  label: string;
  href: string;
};

/** Served from public/; set to null to hide the download button. */
export const resume: ResumeLink | null = {
  label: "Download CV",
  href: "/Varattaya_Panyachotchuang_CV.pdf",
};

/** Short status shown in the hero, e.g. "Open to backend roles". */
export const availability: string | null = null;

export const sectionNav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
] satisfies SectionNavItem[];

export const sectionIds: readonly string[] = sectionNav.map((item) =>
  item.href.slice(1),
);

export function getSectionIndex(sectionId: string): string {
  const position = sectionNav.findIndex(
    (item) => item.href === `#${sectionId}`,
  );

  return String(position + 1).padStart(2, "0");
}

/** In-page id for a Selected Work card, e.g. "ttb-branch-banking" → "work-ttb-branch-banking". */
export function getWorkAnchorId(workId: string): string {
  return `work-${workId}`;
}

export const site = {
  firstName: "Varattaya",
  lastName: "Panyachotchuang",
  name: "Varattaya Panyachotchuang",
  description:
    "Software Developer with 2+ years building production web systems in NestJS, React, Next.js, Ruby on Rails, Go, and TypeScript — including a year on a banking platform serving nearly 400 branches.",
  headline: "Software Developer",
  location: {
    city: "Bangkok",
    timeZone: "Asia/Bangkok",
    zoneLabel: "ICT",
  },
  /** Hero line under the headline; the last word cycles through these. */
  heroRotating: {
    prefix: "Building software for",
    words: ["banking", "utilities", "the public sector", "social impact"],
  },
  heroLead:
    "I build scalable software systems with NestJS, React, Next.js, and Rails — and I care most about clean backend architecture that ships in the real world.",
  /** Proof figures already stated in the portfolio copy. */
  heroProof: [
    { value: "nearly 400", label: "branches" },
    { value: "20,000", label: "users" },
    { value: "50", label: "districts" },
  ] satisfies HeroProofItem[],
  heroWorkCta: "Selected Work",
  heroWorkCtaHref: "#work",
  aboutTitle: "About",
  about:
    "Software Developer with over 2 years of hands-on experience building and maintaining web applications using NestJS, Express.js, React, Next.js, Ruby on Rails, and TypeScript, including a year on a production banking system. Experienced in developing RESTful APIs and comfortable owning features end-to-end: API contracts, business rules, error handling, and unit tests. Works closely with product owners, BAs, and domain experts to turn unclear requirements into shipped features.",
  experienceTitle: "Experience",
  /** Git-style label on the role that is still ongoing. */
  experienceCurrentBadge: "HEAD",
  experienceLead: "Software Developer at Odd-e (Thailand) Co., Ltd. — Jun 2024 to present",
  experience: [
    {
      role: "Software Developer",
      client: "PEA (Provincial Electricity Authority)",
      period: "Oct 2026 – Present",
      impact:
        "Vehicle maintenance module covering repair requests, scheduled maintenance, and major overhaul.",
      workId: "pea-maintain-d",
    },
    {
      role: "Backend Developer",
      client: "TTB (TMBThanachart Bank PCL)",
      period: "Sep 2025 – Aug 2026",
      impact:
        "Features across 7 NestJS microservices serving nearly 400 branches, owning the deposit flow.",
      workId: "ttb-branch-banking",
    },
    {
      role: "Software Developer",
      client: "BMA Training Platform",
      period: "Apr 2025 – Jul 2025",
      impact:
        "Release 1.0 serving 20,000 users, digitizing paper-based enrollment.",
      workId: "bma-training-platform",
    },
    {
      role: "Software Developer",
      client: "FoodBank (Bangkok)",
      period: "Nov 2024 – Mar 2025",
      impact:
        "Digitized food donation and distribution for 50 Bangkok districts.",
      workId: "foodbank-distribution",
    },
    {
      role: "Software Developer · Internship",
      client: "Worklog & Tempify (internal projects)",
      period: "Jun 2024 – Oct 2024",
      impact:
        "Internal manday-tracking platform and a marketplace for part-time jobs.",
      workId: "worklog-tempify",
    },
  ] satisfies ExperienceItem[],
  /** Scroll-driven ticker between About and Experience. */
  marqueeItems: [
    "NestJS",
    "React",
    "Next.js",
    "Ruby on Rails",
    "Go",
    "TypeScript",
    "PostgreSQL",
    "Microservices",
  ],
  skillsTitle: "Skills",
  /** Shown to mouse users only: tags in the Skills section can be dragged. */
  skillsHint: "Drag a tag — it springs back",
  skillGroups: [
    {
      label: "Languages",
      items: ["Ruby", "JavaScript", "TypeScript", "SQL"],
    },
    {
      label: "Familiar",
      items: ["Go", "Java"],
    },
    {
      label: "Frameworks",
      items: [
        "Ruby on Rails",
        "React",
        "Next.js",
        "Express.js",
        "NestJS",
        "Node.js",
      ],
    },
    {
      label: "Styling",
      items: ["Tailwind", "CSS"],
    },
    {
      label: "Databases",
      items: ["PostgreSQL", "MySQL", "MongoDB"],
    },
    {
      label: "Tools",
      items: [
        "Git",
        "Docker",
        "Postman",
        "Swagger",
        "Figma",
        "Argo CD",
        "Elasticsearch",
      ],
    },
    {
      label: "Practices",
      items: ["Agile / Scrum", "Unit & Integration Testing", "Code Review"],
    },
  ] satisfies SkillGroup[],
  projectsTitle: "Selected work",
  work: [
    {
      id: "pea-maintain-d",
      title: "PEA Maintain-D",
      summary:
        "Vehicle maintenance module in PEA’s fleet system, covering repair requests, scheduled maintenance, and major overhaul of utility vehicles.",
      stack: ["Next.js", "React", "TypeScript", "Go", "PostgreSQL"],
      highlights: [
        "Building the web app with Next.js, React, and TypeScript, and the API with Go and PostgreSQL",
        "Structured the API with ports and adapters so each domain stays independent",
      ],
      architecture: "pea-maintain-d",
    },
    {
      id: "ttb-branch-banking",
      title: "TTB Branch Banking System",
      summary:
        "A new in-house branch system replacing a legacy platform nearing contract expiry — saving the bank a costly license renewal, delivered against a hard deadline.",
      stack: ["NestJS", "TypeScript", "Microservices", "Jest"],
      highlights: [
        "Developed and maintained features across 7 NestJS microservices serving nearly 400 branches, owning the deposit flow",
        "Owned core cheque features end-to-end: branch deposit, clearing, manager’s and gift cheques, withdrawal, and cheque copying",
        "Shipped every feature with Jest unit tests covering success and error paths, plus the database migrations and role/permission seed data behind them",
      ],
      images: [
        {
          src: ttbOverview,
          alt: "Blurred overview of the TTB branch system: cash summary panels, a pending transactions table, and branch service shortcuts",
        },
      ],
      imagesNote: "Screens blurred for client confidentiality.",
    },
    {
      id: "bma-training-platform",
      title: "BMA Training Platform",
      summary:
        "Digitized paper-based enrollment for Bangkok Metropolitan Administration vocational training schools — Release 1.0 serving 20,000 users.",
      stack: ["Ruby on Rails", "LeSS"],
      highlights: [
        "Delivered Release 1.0 as a software developer in a Large-Scale Scrum (LeSS) environment",
        "Built Rails backend logic and views for student enrollment and learning modules",
        "Shaped requirement discovery through on-site observation with domain experts, turning their answers into wireframes and features",
      ],
      images: [
        {
          src: bmaHomeSemesters,
          alt: "BMA Training home page: hero banner and semester tabs showing open enrollment for term 2/2568",
        },
        {
          src: bmaHomeSchools,
          alt: "BMA Training home page: map of Bangkok marking each vocational school, with a school carousel below",
        },
        {
          src: bmaTeacherClassMenu,
          alt: "Teacher view of a course: menus for enrollment, attendance, scoring, evaluation, and career follow-up survey",
        },
      ],
    },
    {
      id: "foodbank-distribution",
      title: "FoodBank Distribution Platform",
      summary:
        "Digitized food donation and distribution for 50 Bangkok districts, replacing paper logs, stamp cards, and handwritten stock counts.",
      stack: ["React", "Express.js", "Argo CD"],
      highlights: [
        "Built beneficiary lists for vulnerable groups and stock in/out tracking",
        "Shipped releases through Argo CD",
        "Provided on-site support during launch, helping clients with setup and troubleshooting",
      ],
      images: [
        {
          src: foodbankDonationsList,
          alt: "FoodBank admin donations page: donor filters, date range, Excel download, and a paginated donor table",
        },
        {
          src: foodbankStockOverviewMap,
          alt: "FoodBank stock overview: Bangkok district map with the selected district highlighted beside the top five items received by vulnerable groups",
        },
        {
          src: foodbankStockSummaryTable,
          alt: "FoodBank stock summary table: items in, out, transferred, and remaining per product type and unit",
        },
      ],
    },
    {
      id: "worklog-tempify",
      title: "Worklog & Tempify",
      summary:
        "Internship projects: an internal manday-tracking platform and a marketplace for posting and finding part-time jobs.",
      stack: ["Ruby on Rails", "Next.js", "Express.js"],
      highlights: [
        "Worklog — manday tracking software in Ruby on Rails, covering frontend views and backend logic",
        "Tempify — designed and implemented a part-time job platform with Next.js and Express.js",
      ],
      architecture: "worklog-tempify",
    },
  ] satisfies WorkItem[],
  educationTitle: "Education",
  education: [
    {
      school: "Silpakorn University",
      credential: "B.Eng. in Computer Science · GPA 3.34",
      period: "2021 – 2025",
      stamp: "Second-Class Honors",
    },
    {
      school: "Debsirin School",
      credential: "High School — Sci-Math Program",
      period: "2018 – 2021",
    },
  ] satisfies EducationItem[],
  contactTitle: "Contact",
  contactHeadline: "Let’s talk",
  contactLead:
    "Open to collaborations and interesting backend and software engineering problems.",
  contactEmail: "varattaya.panyachotchuang@gmail.com",
  contactCopyLabel: "Copy email",
  contactCopiedLabel: "Copied",
  contactCopyFailedLabel: "Copy failed",
  notFoundTitle: "Page not found",
  notFoundLead: "This page doesn’t exist or has moved.",
  notFoundCta: "Back to home",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/DoLLaRs6252" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/varattaya-panyachotchuang-678545302/",
    },
  ] satisfies SocialLink[],
};
