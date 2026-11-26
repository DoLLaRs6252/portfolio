export type SocialLink = {
  label: string;
  href: string;
};

export type WorkItem = {
  title: string;
  summary: string;
  stack: readonly string[];
  highlights: readonly string[];
  href?: string;
};

export type ExperienceItem = {
  role: string;
  client: string;
  period: string;
};

export type EducationItem = {
  school: string;
  credential: string;
  period: string;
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

/** Put the PDF in public/ and set e.g. { label: "Download CV", href: "/cv.pdf" }. */
export const resume: ResumeLink | null = null;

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

export const site = {
  firstName: "Varattaya",
  lastName: "Panyachotchuang",
  name: "Varattaya Panyachotchuang",
  description:
    "Software Developer — fullstack experience with NestJS, React, Next.js, Rails, and TypeScript.",
  headline: "Software Developer",
  heroLead:
    "I build scalable fullstack systems with NestJS, React, Next.js, and Rails — and I care most about clean backend architecture that ships in the real world.",
  aboutTitle: "About",
  about:
    "Fullstack Developer with 2 years of hands-on experience building and maintaining scalable web applications using NestJS, Express.js, React, Next.js, Ruby on Rails, and TypeScript. Experienced in developing RESTful APIs, implementing backend services, and building responsive frontend applications with clean, maintainable code. Strong collaborator with experience working closely with product owners and domain experts to deliver practical software solutions. Passionate about backend development and eager to contribute to high-impact, production-ready systems.",
  experienceTitle: "Experience",
  experienceLead: "Odd-e (Thailand) Co., Ltd. — 2024 to present",
  experience: [
    {
      role: "Backend Developer",
      client: "TTB (TMBThanachart Bank PCL)",
      period: "Sep 2025 – Present",
    },
    {
      role: "Software Developer",
      client: "BMA Training Platform",
      period: "Apr 2025 – Jul 2025",
    },
    {
      role: "Software Developer",
      client: "FoodBank",
      period: "Nov 2024 – Mar 2025",
    },
    {
      role: "Software Developer",
      client: "Silpakorn University Application",
      period: "Nov 2024",
    },
    {
      role: "Software Developer (Internship)",
      client: "Odd-e (Thailand)",
      period: "Jun 2024 – Oct 2024",
    },
  ] satisfies ExperienceItem[],
  skillsTitle: "Skills",
  skillGroups: [
    {
      label: "Languages",
      items: ["Ruby", "JavaScript", "TypeScript", "Java"],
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
        "Elastic",
      ],
    },
  ] satisfies SkillGroup[],
  projectsTitle: "Selected work",
  work: [
    {
      title: "TTB Cheque Banking Services",
      summary:
        "Backend microservices in NestJS for cheque-based deposit and withdrawal flows in a banking platform.",
      stack: ["NestJS", "TypeScript", "Microservices"],
      highlights: [
        "Developed and maintained microservices using NestJS, following scalable and modular architecture principles",
        "Implemented business logic for cheque processing, including transaction validation",
        "Integrated services within a microservice ecosystem, ensuring reliable inter-service communication",
      ],
    },
    {
      title: "BMA Training Platform",
      summary:
        "Full-stack Ruby on Rails school management app for enrollment, courses, and role-based learning workflows.",
      stack: ["Ruby on Rails"],
      highlights: [
        "Built both frontend and backend components, integrating features such as course registration and user roles",
        "Gathered system requirements directly from domain experts in education to ensure the system matched real-world teaching processes",
        "Translated requirements into detailed wireframes and functional features in collaboration with the development team",
      ],
    },
    {
      title: "FoodBank Distribution Platform",
      summary:
        "React + Express.js app for managing food donations and distributions to underprivileged communities.",
      stack: ["React", "Express.js", "Argo CD"],
      highlights: [
        "Designed and implemented user interface components and RESTful API endpoints",
        "Gained hands-on experience with Argo CD for continuous delivery and deployment pipelines",
        "Provided on-site support during the initial launch phase, assisting clients with system setup and troubleshooting",
      ],
    },
    {
      title: "Silpakorn University Campus App",
      summary:
        "Student support web application designed to improve campus service accessibility.",
      stack: ["Go", "Testing"],
      highlights: [
        "Focused on backend development and debugging using Go (Golang)",
        "Wrote unit and integration tests to ensure code quality and prevent regressions",
        "Collaborated with the backend team to identify bugs, troubleshoot services, and maintain system stability",
      ],
    },
    {
      title: "Worklog & Part-time Jobs Platform",
      summary:
        "An internal Rails Worklog app and a Next.js + Express.js platform for posting and finding part-time jobs.",
      stack: ["Ruby on Rails", "Next.js", "Express.js"],
      highlights: [
        "Developed a full-stack internal Worklog application, handling both frontend views and backend logic",
        "Designed and implemented a platform web application for posting and finding part-time jobs",
        "Collaborated with mentors and team members through agile practices and code reviews",
      ],
    },
  ] satisfies WorkItem[],
  educationTitle: "Education",
  education: [
    {
      school: "Silpakorn University",
      credential: "B.Eng. in Computer Science",
      period: "2021 – 2025",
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
    "Open to collaborations and interesting backend & fullstack problems.",
  contactEmail: "varattaya.panyachotchuang@gmail.com",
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
