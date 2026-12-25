export const profile = {
  name: "Tanmay Ubhare",
  role: "Full-Stack Developer",
  specialization: "Full-Stack Development & Applied AI",
  introduction: "Building software at the intersection of web development, artificial intelligence, and automation.",
  statement: ["I'm Tanmay Ubhare, an Information Technology engineering student", "with hands-on experience in full-stack development, applied artificial intelligence, and database-driven applications."],
  about: [
    "My work spans responsive web applications, REST APIs, intelligent document processing, locally hosted language models, computer vision, and workflow automation. I primarily work with Python, TypeScript, React, Next.js, and FastAPI.",
    "Through academic-industry collaborations, I have worked on software solutions in legal technology and enterprise financial automation, gaining practical experience with AI integration, frontend development, database architecture, and business workflows.",
    "I also contribute to open-source projects, focusing on software accessibility, usability, and reliability.",
    "Outside development, I enjoy gaming, exploring computer hardware, and experimenting with locally running AI models."
  ],
  location: "Mumbai, Maharashtra, India",
  college: "Terna Engineering College",
  github: "https://github.com/Tanmay-Ubhare",
  linkedin: "https://www.linkedin.com/in/tanmay-ubhare/",
  email: "tanmayubhare11012006@gmail.com",
  resume: "/resume/",
  contact: "I'm interested in software engineering, full-stack development, and applied AI opportunities. Whether you're looking to collaborate on a project, discuss technology, or connect professionally, feel free to reach out."
};

export const directory = [
  [
    "Frontend",
    [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "Zustand"
    ]
  ],
  [
    "Backend",
    [
      "Python",
      "Node.js",
      "FastAPI",
      "Flask",
      "Express.js",
      "REST APIs",
      "Server-Sent Events"
    ]
  ],
  [
    "Database & ORM",
    [
      "PostgreSQL",
      "SQLite",
      "MongoDB",
      "MySQL",
      "Supabase",
      "Prisma ORM",
      "SQL"
    ]
  ],
  [
    "AI & Machine Learning",
    [
      "PyTorch",
      "OpenCV",
      "LangGraph",
      "LangChain",
      "Ollama",
      "LLM Integration",
      "Google Gemini",
      "LayoutLMv3",
      "EasyOCR",
      "Computer Vision",
      "Image Processing",
      "NumPy",
      "Pandas",
      "Matplotlib"
    ]
  ],
  [
    "Development Tools & Deployment",
    [
      "Git",
      "GitHub",
      "Linux",
      "VS Code",
      "Postman",
      "n8n",
      "Vercel",
      "Railway",
      "Cloudflare Workers",
      "Playwright"
    ]
  ],
  [
    "Computer Science Fundamentals",
    [
      "C",
      "Java",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Operating Systems",
      "Computer Networks",
      "Database Management Systems"
    ]
  ]
] as const;

export const contributions = [
  {
    name: "Mass AI Atlas",
    pr: 62,
    url: "https://github.com/holzerjm/mass-ai-atlas/pull/62",
    status: "Merged",
    date: "October 24, 2026",
    title: "Improved Events Page Accessibility",
    description: "I updated the events page generator and rebuilt the page so readers can identify links without relying on color alone. I fixed seven links across three CSS selectors, removed an outdated test exception and verified the changes with Playwright.",
    tech: "JavaScript, CSS, Playwright, Web Accessibility"
  },
  {
    name: "Playlist Archiver for Spotify",
    pr: 28,
    url: "https://github.com/caret-collective/Playlist-Archiver-for-Spotify/pull/28",
    status: "Merged",
    date: "October 25, 2026",
    title: "Prevented Unnecessary Spotify API Requests",
    description: "I traced an empty batch to the playlist copy queue and added a check before calling the Spotify API. The fix closed issue #24.",
    tech: "Python, REST APIs, Debugging"
  }
];

export const experience = [
  {
    slug: "ar-eliza",
    org: "Innovality IT Private Limited",
    role: "Industry-Sponsored Project Developer",
    period: "September 2025 – December 2025",
    location: "Navi Mumbai, Maharashtra",
    details: "I developed an event-driven pipeline for AR Eliza that reads invoices with OCR, extracts fields with a local language model and validates them against a schema before synchronizing records with SAP ERP. I also improved the company website’s frontend.",
    tech: [
      "Python",
      "Ollama",
      "Llama 3",
      "LayoutLMv3",
      "EasyOCR",
      "SAP ERP",
      "Next.js",
      "React",
      "TypeScript"
    ]
  },
  {
    slug: "advocate-diary",
    org: "Yellow Cube — Just Chambers Lawyer Firm",
    role: "Full-Stack Development Intern",
    period: "January 2025 – April 2025",
    location: "Navi Mumbai, Maharashtra",
    details: "At Yellow Cube, I worked with Just Chambers Lawyer Firm on Advocate Diary. I built responsive dashboards for advocates and connected case records, calendars and task views to database-backed APIs. The team also developed tools for hearing schedules, legal research and administration.",
    mentors: "Dr. Vaishali Khairnar (academic) and Mr. Parambodh Jain (industry)",
    tech: [
      "Next.js 15",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Prisma ORM",
      "Tailwind CSS"
    ]
  }
];
