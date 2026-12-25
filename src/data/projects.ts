export interface Project {
  slug: string;
  title: string;
  visible: boolean;
  cover: string;
  coverAlt: string;
  type: string;
  subtitle: string;
  period?: string;
  partner?: string;
  overview: string;
  problem?: string;
  solution?: string;
  contributions?: string[];
  technologies: string[];
  features?: string[];
  models?: string[];
  architecture?: string[];
  note?: string;
  status?: string;
  planned?: boolean;
  repository?: string;
  links?: { label: string; url: string }[];
  demo?: string;
}

export const catalogue: Project[] = [
  {
    slug: "ar-eliza",
    title: "AR Eliza",
    visible: true,
    type: "Enterprise AI / Industry-Sponsored Project",
    subtitle: "Privacy-focused AI invoice automation system",
    cover: "/projects/ar-eliza.webp",
    coverAlt: "A cyan scanner turning a paper invoice into rows of data",
    period: "September 2025 – December 2025",
    partner: "Innovality IT Private Limited",
    overview: "An on-premises accounts receivable automation system that combines optical character recognition, locally hosted language models, structured data validation, and SAP ERP integration to streamline financial document processing.",
    problem: "Manual invoice processing requires repetitive data entry, document verification, information extraction, and reconciliation. Cloud-based AI services may also introduce confidentiality concerns when handling sensitive financial information.",
    solution: "An intelligent document processing pipeline that extracts structured information from invoices, validates the extracted data, and synchronizes it with enterprise financial systems.",
    contributions: [
      "Developed an event-driven invoice processing pipeline.",
      "Worked on OCR-based document processing and information extraction.",
      "Integrated locally hosted language models.",
      "Implemented validation workflows for extracted invoice information.",
      "Contributed to SAP ERP synchronization."
    ],
    features: [
      "Automated invoice ingestion",
      "Optical character recognition",
      "AI-powered information extraction",
      "Structured data validation",
      "Local language model processing",
      "Event-driven automation",
      "SAP ERP integration",
      "On-premises processing"
    ],
    architecture: [
      "Invoice Ingestion",
      "OCR and Document Understanding",
      "Local LLM Processing",
      "Structured Data Validation",
      "SAP ERP Synchronization"
    ],
    note: "Validated ledger and payment records sync with SAP ERP while the documents and models stay on premises.",
    technologies: [
      "Python",
      "Llama 3",
      "Ollama",
      "LayoutLMv3",
      "EasyOCR",
      "SAP ERP"
    ]
  },
  {
    slug: "ai-chatbot",
    title: "AI Chatbot",
    visible: true,
    type: "Personal Project / Full-Stack AI",
    subtitle: "Multi-model conversational AI platform",
    cover: "/projects/chatbot.webp",
    coverAlt: "Two overlapping blue glass speech bubbles with typing dots",
    overview: "A full-stack conversational AI application supporting locally hosted language models, real-time response streaming, persistent conversation history, and a modern responsive interface.",
    problem: "Many AI chat applications depend entirely on external APIs, limiting control over model execution, customization, and data handling.",
    solution: "A unified conversational interface connected to a Python backend that supports local language model inference, streamed responses, and persistent chat management.",
    contributions: [
      "Developed the frontend chat application.",
      "Built the FastAPI backend.",
      "Implemented real-time response streaming.",
      "Integrated locally hosted PyTorch models.",
      "Implemented conversation management and message persistence.",
      "Integrated Supabase authentication and database functionality."
    ],
    features: [
      "Real-time AI response streaming",
      "Local language model inference",
      "Multiple model selection",
      "Persistent conversation history",
      "Authentication",
      "Conversation search",
      "Rename and delete conversations",
      "Markdown rendering",
      "Syntax highlighting",
      "Configurable generation parameters",
      "Dark and light themes",
      "Responsive interface"
    ],
    models: [
      "Innocent Buddy",
      "NanoChat",
      "Story Creator"
    ],
    architecture: [
      "Next.js Frontend",
      "FastAPI Backend",
      "Local PyTorch Model Inference"
    ],
    note: "FastAPI streams tokens to the browser using Server-Sent Events. Supabase handles sign-in and stores conversations and messages.",
    technologies: [
      "Next.js 15",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Zustand",
      "Python",
      "FastAPI",
      "PyTorch",
      "Supabase",
      "SSE"
    ],
    repository: "https://github.com/Tanmay-Ubhare/Chatbot"
  },
  {
    slug: "jewellery-ai",
    title: "Jewellery AI",
    visible: true,
    type: "Applied AI / Image Processing",
    subtitle: "AI-powered jewellery image enhancement",
    cover: "/projects/jewellery.webp",
    coverAlt: "A teal gemstone set in a gold ring under studio lighting",
    overview: "An automated AI-powered image processing workflow designed to transform jewellery photographs into professional product images while preserving original geometry, gemstone colors, and metallic appearance.",
    problem: "Jewellery product photography often requires manual background removal and image enhancement. Conventional AI image processing tools may alter gemstone colors, metallic reflections, or jewellery geometry.",
    solution: "An automated processing workflow that prepares jewellery photographs for professional product presentation while prioritizing visual fidelity and preservation of physical details.",
    contributions: [
      "Developed an image upload and preview interface.",
      "Integrated automated background removal.",
      "Built image processing workflows using n8n.",
      "Integrated AI-powered image enhancement.",
      "Implemented original and processed image storage using Supabase.",
      "Worked on preserving gemstone colors, metal tones, and jewellery geometry."
    ],
    features: [
      "Jewellery image upload",
      "Automated background removal",
      "Pure white or transparent background options",
      "AI-powered image enhancement",
      "Preservation of original geometry",
      "Preservation of gemstone colors and metal tones",
      "Original and processed image storage",
      "Image preview and comparison",
      "Automated processing workflows"
    ],
    architecture: [
      "Image Upload",
      "n8n Workflow",
      "Background Removal and AI Enhancement",
      "Supabase Storage",
      "Processed Image Preview"
    ],
    technologies: [
      "Next.js",
      "React",
      "Python",
      "FastAPI",
      "Google Gemini",
      "remove.bg",
      "n8n",
      "Supabase Storage"
    ]
  },
  {
    slug: "advocate-diary",
    title: "Advocate Diary",
    visible: true,
    type: "LegalTech / Industry Project",
    subtitle: "AI-powered legal case management platform",
    cover: "/projects/advocate.webp",
    coverAlt: "A gavel on a leather diary with scales in the background",
    period: "January 2025 – April 2025",
    partner: "Yellow Cube and Just Chambers Lawyer Firm",
    overview: "A legal management platform combining advocate scheduling, case tracking, administrative workflows, and AI-assisted legal research into a unified application.",
    problem: "Law firms frequently manage court dates, client information, case records, and legal documents through disconnected systems, making coordination and information retrieval difficult.",
    solution: "A centralized digital workspace that organizes legal operations and provides AI-powered assistance for advocates and law firm administrators.",
    contributions: [
      "Focused primarily on frontend integration and UI/UX workflows.",
      "Developed responsive interfaces for legal case management.",
      "Contributed to advocate dashboards and scheduling interfaces.",
      "Integrated frontend interfaces with backend APIs and database-driven functionality.",
      "Collaborated with the development team on legal assistance workflows."
    ],
    features: [
      "Advocate diary",
      "Hearing calendar",
      "Case management",
      "Court record management",
      "AI-assisted legal research",
      "Legal document generation",
      "Landmark judgment tracking",
      "Task management",
      "Case allocation and transfer",
      "Administrator dashboard",
      "Advocate dashboard",
      "Document management",
      "Calendar synchronization"
    ],
    architecture: [
      "Next.js Application",
      "Backend API Routes",
      "PostgreSQL Database"
    ],
    note: "Advocates and administrators use separate views to manage clients, hearings, court records and documents.",
    technologies: [
      "Next.js 15",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Prisma ORM",
      "Tailwind CSS",
      "NextAuth.js"
    ]
  },
  {
    slug: "smart-classroom",
    title: "Smart Classroom",
    visible: true,
    type: "IoT / Computer Vision / Final-Year Project",
    subtitle: "Final-year project using facial recognition to automate classroom attendance",
    cover: "/projects/classroom.webp",
    coverAlt: "A camera module and single-board computer in an empty classroom",
    period: "2026 – 2027",
    overview: "My final-year project explores how a Raspberry Pi and facial recognition can record attendance and give faculty a central web dashboard for reviewing records.",
    problem: "Traditional classroom attendance methods consume lecture time, require manual record management, and may be susceptible to proxy attendance.",
    solution: "A camera-based attendance system designed to recognize enrolled students and automatically record attendance, allowing faculty members to access attendance information through a web dashboard.",
    features: [
      "Face detection and recognition",
      "Student registration and identification",
      "Automated attendance recording",
      "Raspberry Pi-based processing",
      "Centralized attendance records",
      "Faculty dashboard",
      "Attendance notifications"
    ],
    architecture: [
      "Camera Input",
      "Raspberry Pi",
      "Face Detection and Recognition",
      "Attendance Processing",
      "Centralized Database",
      "Web Dashboard and Notifications"
    ],
    technologies: [
      "Raspberry Pi",
      "Python",
      "Computer Vision",
      "Facial Recognition",
      "IoT",
      "Web Development"
    ],
    status: "Final-year academic project.",
    planned: true
  },
  {
    slug: "innovality-it",
    title: "Innovality IT",
    visible: true,
    type: "Corporate Website / Frontend Contribution",
    subtitle: "Corporate website redesign and frontend improvements",
    cover: "/projects/innovality.webp",
    coverAlt: "Geometric glass office towers reflecting the evening sky",
    overview: "I contributed to Innovality IT’s corporate site, redesigning its contact page, restructuring product and solution pages and updating shared frontend components.",
    contributions: [
      "Redesigned the contact page.",
      "Updated the website footer.",
      "Improved header and navigation components.",
      "Updated product and project card components.",
      "Restructured product, project, and solution pages.",
      "Updated dynamic product and project detail pages."
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS"
    ],
    repository: "https://github.com/Innovality-IT-Private-Limited/Innovality-IT",
    links: [
      {
        label: "Contact page and footer",
        url: "https://github.com/Innovality-IT-Private-Limited/Innovality-IT/commit/86fc6d185b1150f899d4adc8ad5b609b61e04e3f"
      },
      {
        label: "Product and solution pages",
        url: "https://github.com/Innovality-IT-Private-Limited/Innovality-IT/commit/d629692826abbd65818454d5e86bfb2b6c76b0f0"
      }
    ]
  }
];

export const projects = catalogue.filter((project) => project.visible);
