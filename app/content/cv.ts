// Career facts for the About section on the landing page. The résumé button opens
// /public/Guillermo-Valdivia-Resume.pdf: to update it, replace that file and keep the same name.
// Keep this in step with your CV and LinkedIn.

export const ROLE = "Designer";

export const SUMMARY =
  "Designer in nonprofit development, designing fundraising websites, campaigns and donation pages. I own projects end to end, from user research and stakeholder reviews to the live build, and work across teams with senior leadership, communications and partnerships.";

export type Job = { title: string; org: string; place: string; dates: string; points: string[] };

export const EXPERIENCE: Job[] = [
  {
    title: "Corporate Partnerships Manager",
    org: "YAI Network",
    place: "New York, NY",
    dates: "Oct 2026 – Present",
    points: [
      "Design sponsor recognition across event websites so partners stay visible from first pitch to event day.",
      "Manage corporate partnerships with Waymo, Marsh and DailyPay, building on $234K in 2026 Central Park Challenge sponsorships (up 38%) and 15 of 15 golf outing sponsorships.",
      "Lead the $280K Give 2026 year-end campaign end to end, reaching 63,000+ donors and prospects across email and direct mail.",
    ],
  },
  {
    title: "Advancement Associate",
    org: "YAI Network",
    place: "New York, NY",
    dates: "Apr 2025 – Oct 2026",
    points: [
      "Led the Central Park Challenge website redesign end to end, from user research and stakeholder reviews to the live build; new donor revenue grew 42.6% year over year.",
      "Built a reusable campaign page system across seven pages, restructuring information architecture around user intent with custom HTML and CSS in GoFundMe Pro.",
      "Designed and launched the Kevin Carey Legacy Golf Outing website and rolled out one brand system across web, signage and print; raised $131K against a $125K goal.",
      "Project-managed the Give 2025 print and digital appeal and designed its donation page; revenue grew 7.6% to $270K.",
    ],
  },
  {
    title: "HCI Research Intern",
    org: "UKRI Textiles Circularity Centre (UCL)",
    place: "London, UK",
    dates: "Mar 2024 – Sep 2024",
    points: ["Defined functional requirements for a Digital Product Passport interface by synthesizing 24 user interviews and diary studies."],
  },
  {
    title: "Advancement & Communications Intern",
    org: "YAI Network",
    place: "New York, NY",
    dates: "Feb 2022 – Jul 2023",
    points: ["Built email and peer-to-peer campaigns in Mailchimp and GoFundMe Pro, and launched a 14-item merchandise line featuring YAI Arts artists."],
  },
  {
    title: "Research Assistant, Developmental Psychology",
    org: "NYU Grossman School of Medicine",
    place: "New York, NY",
    dates: "Sep 2021 – Jan 2022",
    points: ["Analyzed bilingual classroom audio on child language development for a 2022 publication on educational equity."],
  },
];

export const EDUCATION = [
  { degree: "MSc, Human-Computer Interaction", school: "University College London (UCL)" },
  { degree: "BA, Psychology, Minor in Digital Art & Design", school: "New York University (NYU)" },
];

export const SKILLS: { group: string; items: string[] }[] = [
  { group: "Design", items: ["UX Design", "UI Design", "Figma", "Wireframing", "Prototyping", "Information Architecture", "Design Systems", "Adobe Creative Suite", "Blender (3D)"] },
  { group: "Research", items: ["User Research", "User Interviews", "Diary Studies", "Personas", "Usability Testing (Think-Aloud)", "Stakeholder Reviews"] },
  { group: "Web & Data", items: ["HTML", "CSS", "Accessibility (WCAG 2.1)", "GoFundMe Pro (Classy)", "Mailchimp", "Salesforce", "Tableau"] },
  { group: "Collaboration", items: ["Cross-functional Collaboration", "Project Management", "Stakeholder Management", "Creative Briefs"] },
  { group: "Languages", items: ["English (native)", "Spanish (native)"] },
];

export const EMAIL = "guillermodvaldivia@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/guillermovaldiviae";
export const RESUME = "/Guillermo-Valdivia-Resume.pdf";
