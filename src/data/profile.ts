export const profile = {
  name: "Tanmay Ubhare",
  role: "Full-Stack Developer",
  introduction:
    "I build web applications and AI-powered tools with TypeScript and Python.",
  statement:
    "I enjoy understanding how things work, then building something with that knowledge.",
  about: [
    "I'm Tanmay, an Information Technology engineering student based in Maharashtra, India. I work across frontend, backend and AI-powered applications, exploring how different technologies can come together to solve practical problems.",
    "Outside development, I'm interested in gaming, computer hardware and experimenting with AI models.",
  ],
  location: "Maharashtra, India",
  education: "B.E. Information Technology",
  college: "Terna Engineering College",
  interests: "Software Engineering / AI / Gaming",
  github: "https://github.com/Tanmay-Ubhare",
  linkedin: "https://www.linkedin.com/in/tanmay-ubhare/",
  email: "tanmay@example.com",
  resume: "/resume/",
};
export const directory = [
  [
    "Frontend",
    [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  ],
  ["Backend", ["Python", "Node.js", "FastAPI", "Flask", "REST APIs"]],
  ["Database", ["PostgreSQL", "MongoDB", "MySQL", "Supabase", "Prisma"]],
  ["AI & ML", ["LangGraph", "LLM Integration", "OCR", "Image Processing"]],
  ["Tools", ["Git", "GitHub", "VS Code", "n8n", "Postman"]],
] as const;
export const contributions = [
  {
    name: "Mass AI Atlas",
    pr: 62,
    description:
      "I underlined links on the events page so readers can identify them without relying on colour.",
    url: "https://github.com/holzerjm/mass-ai-atlas/pull/62",
    status: "Merged",
  },
  {
    name: "Playlist Archiver for Spotify",
    pr: 28,
    description:
      "I added a check for empty batches to prevent unnecessary Spotify API requests when copying a playlist.",
    url: "https://github.com/caret-collective/Playlist-Archiver-for-Spotify/pull/28",
    status: "Merged",
  },
];
export const experience = [
  {
    org: "Innovality IT",
    period: "Sep 2025",
    role: "Website contributor",
    details:
      "I redesigned the contact page and reorganised the solutions and product pages.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    visible: true,
  },
  {
    org: "Yellow Cube",
    period: "Sample",
    role: "Developer",
    details:
      "Sample entry for your role, responsibilities and dates at Yellow Cube.",
    tech: [],
    sample: true,
    visible: true,
  },
  {
    org: "Advocate Diary",
    period: "Sample",
    role: "Industry project",
    details:
      "A case management interface for organising hearings and client notes.",
    tech: ["Next.js", "TypeScript"],
    sample: true,
    visible: true,
  },
  {
    org: "Terna Engineering College",
    period: "Education",
    role: "Information Technology student",
    details:
      "Bachelor of Engineering in Information Technology at Terna Engineering College, Navi Mumbai.",
    tech: [],
    visible: true,
  },
];
