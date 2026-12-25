export interface Project {
  slug: string;
  title: string;
  visible: boolean;
  sample?: boolean;
  cover?: string;
  coverAlt?: string;
  type?: string;
  overview?: string;
  problem?: string;
  contribution?: string;
  architecture?: string;
  technologies?: string[];
  features?: string[];
  challenges?: string;
  learnings?: string;
  screenshots?: { src: string; alt: string }[];
  repository?: string;
  demo?: string;
}
export const catalogue: Project[] = [
  {
    slug: "ai-chatbot",
    title: "AI Chatbot",
    visible: true,
    type: "Full-stack application",
    cover: "/projects/chatbot.webp",
    coverAlt: "An abstract waveform of suspended blue glass bars",
    overview:
      "A chat application that streams answers as they’re generated and saves conversations so you can pick up where you left off.",
    problem:
      "Waiting for a full answer interrupts a conversation. Switching models or leaving the page can also make it difficult to find a previous exchange.",
    contribution:
      "I built the chat interface and Python API, added streaming responses and connected the conversation history to Supabase.",
    architecture:
      "The Next.js client sends a message and a model selection to FastAPI. The server streams text back through server-sent events. The client assembles the reply incrementally and keeps the thread in chat history.",
    technologies: ["Next.js", "TypeScript", "FastAPI", "PyTorch", "Supabase"],
    features: [
      "Switch between Buddy and NanoChat.",
      "Read replies as they arrive.",
      "Reopen, rename and delete saved conversations.",
    ],
    repository: "https://github.com/Tanmay-Ubhare/Chatbot",
  },
  {
    slug: "innovality-it",
    title: "Innovality IT",
    visible: true,
    type: "Website contribution",
    cover: "/projects/innovality.webp",
    coverAlt: "An abstract architectural study of overlapping glass plates",
    overview:
      "A redesign of the company’s contact page and a reorganisation of its product and solution pages.",
    contribution:
      "I worked on the contact page design and the way the site presents products and solutions. My changes are part of the company’s shared website repository.",
    architecture:
      "The website uses React and Next.js with TypeScript. Tailwind CSS provides the styling system.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    repository:
      "https://github.com/Innovality-IT-Private-Limited/Innovality-IT",
  },
  // Replace sample copy and links here, then remove sample: true.
  {
    slug: "jewellery-ai",
    title: "Jewellery AI",
    visible: true,
    sample: true,
    type: "AI & image processing",
    cover: "/projects/jewellery.webp",
    coverAlt: "Faceted cut glass suspended in blue light",
    overview:
      "An image-based jewellery search tool for exploring a collection by shape, material and design.",
    problem:
      "A shopper can recognise a design in a photograph but may struggle to describe the details in a search box.",
    contribution:
      "I built a photo upload flow and connected the results view to a visual search API.",
    technologies: ["Python", "FastAPI", "React", "Image Processing"],
    architecture:
      "A Python service extracts visual features from a reference photo. The client presents related pieces from the catalogue.",
    features: [
      "Upload a reference photo.",
      "Compare similar designs.",
      "Filter the results by material.",
    ],
    challenges:
      "Lighting and reflections can make two photos of the same piece look quite different.",
    learnings:
      "Showing the reference image alongside the results makes comparison easier.",
  },
  {
    slug: "advocate-diary",
    title: "Advocate Diary",
    visible: true,
    sample: true,
    type: "Industry project",
    cover: "/projects/advocate.webp",
    coverAlt: "A sculptural fan of translucent glass pages",
    overview:
      "A digital case diary that brings hearing dates, client notes and case files into a single workspace.",
    contribution:
      "I designed a daily schedule and connected case records to their upcoming hearings.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL"],
    architecture:
      "The application links clients, cases and hearing dates in a relational database. A calendar view organises entries by day.",
    features: [
      "Review the day’s hearings.",
      "Search by case or client.",
      "Keep notes with each case.",
    ],
  },
  {
    slug: "smart-classroom",
    title: "Smart Classroom",
    visible: true,
    sample: true,
    type: "Education technology",
    cover: "/projects/classroom.webp",
    coverAlt: "A three-dimensional lattice of optical glass blocks",
    overview:
      "A classroom dashboard for organising lessons, sharing resources and tracking assignments.",
    contribution:
      "I built the lesson overview and a shared resource library for students and teachers.",
    technologies: ["React", "Node.js", "Supabase"],
    architecture:
      "A React interface reads from a shared data store. Each course has a set of lessons, resources and assignment dates.",
    features: [
      "Browse course materials.",
      "Review upcoming deadlines.",
      "Organise resources by lesson.",
    ],
  },
];
export const projects = catalogue.filter((project) => project.visible);
