export type SocialLink = {
  label: string;
  href: string;
};

export type WorkHighlight = {
  label: string;
  description: string;
  href?: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  bullets: readonly string[];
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

export const sectionNav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
] satisfies SectionNavItem[];

export const site = {
  firstName: "Varattaya",
  lastName: "Panyachotchuang",
  name: "Varattaya Panyachotchuang",
  description:
    "Software Developer — fullstack experience with NestJS, React, Next.js, Rails, and TypeScript.",
  heroEyebrow: "Portfolio",
  headline: "Software Developer",
  heroLead:
    "I build scalable fullstack systems with NestJS, React, Next.js, and Rails — and I care most about clean backend architecture that ships in the real world.",
  aboutTitle: "About",
  about:
    "Fullstack Developer with 2 years of hands-on experience building and maintaining scalable web applications using NestJS, Express.js, React, Next.js, Ruby on Rails, and TypeScript. Experienced in developing RESTful APIs, implementing backend services, and building responsive frontend applications with clean, maintainable code. Strong collaborator with experience working closely with product owners and domain experts to deliver practical software solutions. Passionate about backend development and eager to contribute to high-impact, production-ready systems.",
  experienceTitle: "Experience",
  experience: [
    {
      role: "Backend Developer",
      company: "TTB (TMBThanachart Bank PCL) — Odd-e (Thailand) Co., Ltd.",
      period: "Sep 2025 – Present",
      bullets: [
        "Worked as a Backend Developer on a banking web application supporting cheque-based deposit and withdrawal transactions",
        "Developed and maintained microservices using NestJS, following scalable and modular architecture principles",
        "Implemented business logic for cheque processing, including transaction validation",
        "Integrated services within a microservice ecosystem, ensuring reliable inter-service communication",
      ],
    },
    {
      role: "Software Developer",
      company: "BMA Training Platform (Bangkok) — Odd-e (Thailand) Co., Ltd.",
      period: "Apr 2025 – Jul 2025",
      bullets: [
        "Developed a full-stack school management web application using Ruby on Rails, covering student enrollment and learning modules",
        "Built both frontend and backend components, integrating features such as course registration and user roles",
        "Gathered system requirements directly from domain experts in education to ensure the system matched real-world teaching processes",
        "Translated requirements into detailed wireframes and functional features in collaboration with the development team",
      ],
    },
    {
      role: "Software Developer",
      company: "FoodBank (Bangkok) — Odd-e (Thailand) Co., Ltd.",
      period: "Nov 2024 – Mar 2025",
      bullets: [
        "Developed a full-stack web application for managing food donations and distributions to underprivileged communities, using React and Express.js",
        "Designed and implemented user interface components and RESTful API endpoints",
        "Gained hands-on experience with Argo CD for continuous delivery and deployment pipelines",
        "Provided on-site support during the initial launch phase, assisting clients with system setup and troubleshooting",
      ],
    },
    {
      role: "Software Developer",
      company:
        "Silpakorn University Application — Odd-e (Thailand) Co., Ltd.",
      period: "Nov 2024",
      bullets: [
        "Contributed to a student support web application designed to improve campus service accessibility",
        "Focused on backend development and debugging using Go (Golang)",
        "Wrote unit and integration tests to ensure code quality and prevent regressions",
        "Collaborated with the backend team to identify bugs, troubleshoot services, and maintain system stability",
      ],
    },
    {
      role: "Software Developer (Internship)",
      company: "Odd-e (Thailand) Co., Ltd.",
      period: "Jun 2024 – Oct 2024",
      bullets: [
        "Developed a full-stack internal Worklog application using Ruby on Rails, handling both frontend views and backend logic",
        "Designed and implemented a platform web application for posting and finding part-time jobs using Next.js and Express.js",
        "Collaborated with mentors and team members through agile practices and code reviews",
        "Gained hands-on experience in full-stack development and real-world product design",
      ],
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
      items: ["Tailwind", "CSS", "CSS3"],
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
      label: "TTB Cheque Banking Services",
      description:
        "Backend microservices in NestJS for cheque-based deposit and withdrawal flows in a banking platform.",
    },
    {
      label: "BMA Training Platform",
      description:
        "Full-stack Ruby on Rails school management app for enrollment, courses, and role-based learning workflows.",
    },
    {
      label: "FoodBank Distribution Platform",
      description:
        "React + Express.js app for food donation and distribution, with Argo CD delivery and on-site launch support.",
    },
    {
      label: "Silpakorn University Campus App",
      description:
        "Backend contributions in Go with unit and integration tests for student support services.",
    },
    {
      label: "Worklog & Part-time Jobs Platform",
      description:
        "Rails Worklog app and a Next.js + Express.js platform for posting and finding part-time jobs.",
    },
  ] as WorkHighlight[],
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
  contactLead:
    "Open to collaborations and interesting backend & fullstack problems.",
  contactCtaLabel: "Email me",
  contactEmail: "varattaya.panyachotchuang@gmail.com",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ] satisfies SocialLink[],
};
