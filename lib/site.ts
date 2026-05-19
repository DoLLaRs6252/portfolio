export type SocialLink = {
  label: string;
  href: string;
};

export type FeaturedLink = {
  label: string;
  href: string;
  description: string;
};

export type SectionNavItem = {
  href: string;
  label: string;
};

export const sectionNav = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
] satisfies SectionNavItem[];

export const site = {
  name: "Varattaya \nPanyachotchuang",
  description: "Portfolio — projects, background, and contact.",
  heroEyebrow: "Portfolio",
  headline: "Fullstack developer",
  subheadline: "",
  aboutTitle: "About",
  about:
    "Junior Fullstack Developer with 2 years of hands-on experience building scalable web applications using Ruby on Rails, React, Express.js, and Nest.js. Proficient in both frontend and backend development, writing clean, maintainable code. Skilled in gathering requirements from domain experts and translating them into practical software solutions. Strong collaborator with good communication skills, ready to contribute effectively in fast-paced work environments.",
  skillsTiTle: "Skills",
  skills: ["Ruby on Rails", "React", "Express.js", "Nest.js"],
  projectsTitle: "Selected work",
  contactTitle: "Contact",
  contactLead: "Open to collaborations and interesting problems.",
  contactCtaLabel: "Email me",
  contactEmail: "hello@example.com",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ] satisfies SocialLink[],
  featuredLinks: [
    {
      label: "Sample project",
      href: "https://nextjs.org/docs",
      description: "Replace with a real case study or repo link.",
    },
    {
      label: "Another highlight",
      href: "https://vercel.com/templates",
      description: "Short one-line summary of impact or tech.",
    },
  ] satisfies FeaturedLink[],
} as const;
