
# Portfolio Content Update and Résumé Integration

Update my existing portfolio website with the professional information provided below and the attached résumé PDF.

This is a content integration and refinement task, not a complete website redesign.

## 1. Preserve the existing design

Preserve the existing:

- Three.js and React Three Fiber experience.
- Interactive 3D glass sculpture.
- Custom WebGL materials and shaders.
- GSAP and ScrollTrigger animations.
- Lenis smooth scrolling.
- Vertical scrolling experience.
- Existing typography and color palette.
- Project transitions and individual project pages.
- Responsive layouts.
- Premium visual identity.
- Contact form functionality.

Maintain the current design quality. Avoid generic AI-generated layouts, unnecessary gradients, excessive cards, decorative badges, emojis, and visual clutter.

Do not modify any of my external project repositories.

## 2. Personal information

- **Name:** Tanmay Ubhare
- **Professional title:** Full-Stack Developer
- **Specialization:** Full-Stack Development & Applied AI
- **Location:** Mumbai, Maharashtra, India
- **Email:** tanmayubhare11012006@gmail.com
- **GitHub:** https://github.com/Tanmay-Ubhare
- **LinkedIn:** https://www.linkedin.com/in/tanmay-ubhare/

Do not display my personal phone number on the main portfolio.

## 3. Hero section

**Name:** Tanmay Ubhare

**Title:** Full-Stack Developer

**Description:**

Building software at the intersection of web development, artificial intelligence, and automation.

Keep the hero section minimal, visually impactful, and typography-driven. The existing 3D experience should remain the primary visual element.

Include functional links for:

- Explore Work
- Résumé
- GitHub
- LinkedIn

## 4. About section

Use the following content:

I'm Tanmay Ubhare, an Information Technology engineering student with hands-on experience in full-stack development, applied artificial intelligence, and database-driven applications.

My work spans responsive web applications, REST APIs, intelligent document processing, locally hosted language models, computer vision, and workflow automation. I primarily work with Python, TypeScript, React, Next.js, and FastAPI.

Through academic-industry collaborations, I have worked on software solutions in legal technology and enterprise financial automation, gaining practical experience with AI integration, frontend development, database architecture, and business workflows.

I also contribute to open-source projects, focusing on software accessibility, usability, and reliability.

Outside development, I enjoy gaming, exploring computer hardware, and experimenting with locally running AI models.

Present this content with a clean editorial layout. Do not make it look like a conventional résumé summary.

Do not create dedicated education or achievements sections on the main portfolio.

## 5. Technical skills

Organize skills into the following categories. Preserve the order of the first three categories because they correspond to the existing 3D glass sculpture layers.

### Frontend

- HTML5
- CSS3
- JavaScript
- TypeScript
- React.js
- Next.js
- Tailwind CSS
- Framer Motion
- Zustand

### Backend

- Python
- Node.js
- FastAPI
- Flask
- Express.js
- REST APIs
- Server-Sent Events

### Database & ORM

- PostgreSQL
- SQLite
- MongoDB
- MySQL
- Supabase
- Prisma ORM
- SQL

### AI & Machine Learning

- PyTorch
- OpenCV
- LangGraph
- LangChain
- Ollama
- LLM Integration
- Google Gemini
- LayoutLMv3
- EasyOCR
- Computer Vision
- Image Processing
- NumPy
- Pandas
- Matplotlib

### Development Tools & Deployment

- Git
- GitHub
- Linux
- VS Code
- Postman
- n8n
- Vercel
- Railway
- Cloudflare Workers
- Playwright

### Computer Science Fundamentals

- C
- Java
- Data Structures & Algorithms
- Object-Oriented Programming
- Operating Systems
- Computer Networks
- Database Management Systems

Avoid artificial skill percentages, proficiency bars, or invented experience levels.

## 6. Featured projects

Display the following six projects in this exact order.

Every project must have a concise homepage preview and a dedicated detailed project page.

Where applicable, individual project pages should include:

- Project overview
- Problem statement
- Proposed solution
- My contributions
- Key features
- System architecture
- Technology stack
- Project status
- Source code or relevant links

Do not render empty sections or unavailable links.

---

### Project 01 — AR Eliza

**Category:** Enterprise AI / Industry-Sponsored Project

**Subtitle:** Privacy-focused AI invoice automation system

**Duration:** September 2025 – December 2025

**Industry sponsor:** Innovality IT Private Limited

**Overview:**

An on-premises accounts receivable automation system that combines optical character recognition, locally hosted language models, structured data validation, and SAP ERP integration to streamline financial document processing.

**Problem:**

Manual invoice processing requires repetitive data entry, document verification, information extraction, and reconciliation. Cloud-based AI services may also introduce confidentiality concerns when handling sensitive financial information.

**Solution:**

An intelligent document processing pipeline that extracts structured information from invoices, validates the extracted data, and synchronizes it with enterprise financial systems.

**My contributions:**

- Developed an event-driven invoice processing pipeline.
- Worked on OCR-based document processing and information extraction.
- Integrated locally hosted language models.
- Implemented validation workflows for extracted invoice information.
- Contributed to SAP ERP synchronization.

**Key features:**

- Automated invoice ingestion
- Optical character recognition
- AI-powered information extraction
- Structured data validation
- Local language model processing
- Event-driven automation
- SAP ERP integration
- On-premises processing

**Architecture:**

Invoice Ingestion → OCR and Document Understanding → Local LLM Processing → Structured Data Validation → SAP ERP Synchronization

**Technologies:**

Python, Llama 3, Ollama, LayoutLMv3, EasyOCR, SAP ERP.

**Repository:** Not publicly available. Do not show a source code button.

---

### Project 02 — AI Chatbot

**Category:** Personal Project / Full-Stack AI

**Subtitle:** Multi-model conversational AI platform

**Overview:**

A full-stack conversational AI application supporting locally hosted language models, real-time response streaming, persistent conversation history, and a modern responsive interface.

**Problem:**

Many AI chat applications depend entirely on external APIs, limiting control over model execution, customization, and data handling.

**Solution:**

A unified conversational interface connected to a Python backend that supports local language model inference, streamed responses, and persistent chat management.

**My contributions:**

- Developed the frontend chat application.
- Built the FastAPI backend.
- Implemented real-time response streaming.
- Integrated locally hosted PyTorch models.
- Implemented conversation management and message persistence.
- Integrated Supabase authentication and database functionality.

**Key features:**

- Real-time AI response streaming
- Local language model inference
- Multiple model selection
- Persistent conversation history
- Authentication
- Conversation search
- Rename and delete conversations
- Markdown rendering
- Syntax highlighting
- Configurable generation parameters
- Dark and light themes
- Responsive interface

**Supported model implementations:**

- Innocent Buddy
- NanoChat
- Story Creator

**Architecture:**

Next.js Frontend → FastAPI Backend → Local PyTorch Model Inference

FastAPI streams generated responses using Server-Sent Events, while Supabase manages authentication and conversation data.

**Technologies:**

Next.js 15, React, TypeScript, Tailwind CSS, Framer Motion, Zustand, Python, FastAPI, PyTorch, Supabase, SSE.

**GitHub:**

https://github.com/Tanmay-Ubhare/Chatbot

The repository README may describe an older Gemini and LangGraph implementation. Prioritize the actual current backend source code when describing the project. Do not claim that I trained the underlying models unless supported by the source code.

---

### Project 03 — Jewellery AI

**Category:** Applied AI / Image Processing

**Subtitle:** AI-powered jewellery image enhancement

**Overview:**

An automated AI-powered image processing workflow designed to transform jewellery photographs into professional product images while preserving original geometry, gemstone colors, and metallic appearance.

**Problem:**

Jewellery product photography often requires manual background removal and image enhancement. Conventional AI image processing tools may alter gemstone colors, metallic reflections, or jewellery geometry.

**Solution:**

An automated processing workflow that prepares jewellery photographs for professional product presentation while prioritizing visual fidelity and preservation of physical details.

**My contributions:**

- Developed an image upload and preview interface.
- Integrated automated background removal.
- Built image processing workflows using n8n.
- Integrated AI-powered image enhancement.
- Implemented original and processed image storage using Supabase.
- Worked on preserving gemstone colors, metal tones, and jewellery geometry.

**Key features:**

- Jewellery image upload
- Automated background removal
- Pure white or transparent background options
- AI-powered image enhancement
- Preservation of original geometry
- Preservation of gemstone colors and metal tones
- Original and processed image storage
- Image preview and comparison
- Automated processing workflows

**Architecture:**

Image Upload → n8n Workflow → Background Removal and AI Enhancement → Supabase Storage → Processed Image Preview

**Technologies:**

Next.js, React, Python, FastAPI, Google Gemini, remove.bg, n8n, Supabase Storage.

**Repository:** Not publicly available.

Do not describe this project as a visual search engine, jewellery recommendation system, or e-commerce marketplace.

---

### Project 04 — Advocate Diary

**Category:** LegalTech / Industry Project

**Subtitle:** AI-powered legal case management platform

**Duration:** January 2025 – April 2025

**Industry partners:** Yellow Cube and Just Chambers Lawyer Firm

**Overview:**

A legal management platform combining advocate scheduling, case tracking, administrative workflows, and AI-assisted legal research into a unified application.

**Problem:**

Law firms frequently manage court dates, client information, case records, and legal documents through disconnected systems, making coordination and information retrieval difficult.

**Solution:**

A centralized digital workspace that organizes legal operations and provides AI-powered assistance for advocates and law firm administrators.

**My contributions:**

- Focused primarily on frontend integration and UI/UX workflows.
- Developed responsive interfaces for legal case management.
- Contributed to advocate dashboards and scheduling interfaces.
- Integrated frontend interfaces with backend APIs and database-driven functionality.
- Collaborated with the development team on legal assistance workflows.

**Key features:**

- Advocate diary
- Hearing calendar
- Case management
- Court record management
- AI-assisted legal research
- Legal document generation
- Landmark judgment tracking
- Task management
- Case allocation and transfer
- Administrator dashboard
- Advocate dashboard
- Document management
- Calendar synchronization

**Architecture:**

Next.js Application → Backend API Routes → PostgreSQL Database

The application organizes advocate records, client information, court hearings, legal documents, and administrative workflows through role-specific interfaces.

**Technologies:**

Next.js 15, React, TypeScript, Node.js, PostgreSQL, Prisma ORM, Tailwind CSS, NextAuth.js.

**Repository:** Confidential industry project.

Clearly distinguish my individual contributions from the functionality developed by the overall team.

---

### Project 05 — Smart Classroom

**Category:** IoT / Computer Vision / Final-Year Project

**Subtitle:** Automated classroom attendance using facial recognition

**Duration:** 2026 – 2027

**Overview:**

An IoT-based classroom attendance system that combines facial recognition, Raspberry Pi hardware, and a centralized web dashboard to automate student attendance recording.

**Problem:**

Traditional classroom attendance methods consume lecture time, require manual record management, and may be susceptible to proxy attendance.

**Solution:**

A camera-based attendance system designed to recognize enrolled students and automatically record attendance, allowing faculty members to access attendance information through a web dashboard.

**Planned system features:**

- Face detection and recognition
- Student registration and identification
- Automated attendance recording
- Raspberry Pi-based processing
- Centralized attendance records
- Faculty dashboard
- Attendance notifications

**Architecture:**

Camera Input → Raspberry Pi → Face Detection and Recognition → Attendance Processing → Centralized Database → Web Dashboard and Notifications

**Technologies:**

Raspberry Pi, Python, Computer Vision, Facial Recognition, IoT, Web Development.

**Status:** Final-year academic project.

Do not claim that every proposed feature has been completed. Do not introduce unrelated classroom management features, assignment tracking, lesson sharing, or learning management functionality.

---

### Project 06 — Innovality IT

**Category:** Corporate Website / Frontend Contribution

**Subtitle:** Corporate website redesign and frontend improvements

**Overview:**

Contributed to the Innovality IT corporate website by redesigning the contact page, restructuring product and solution pages, and improving reusable frontend components.

**My contributions:**

- Redesigned the contact page.
- Updated the website footer.
- Improved header and navigation components.
- Updated product and project card components.
- Restructured product, project, and solution pages.
- Updated dynamic product and project detail pages.

**Technologies:**

Next.js, React, TypeScript, Tailwind CSS.

**Repository:**

https://github.com/Innovality-IT-Private-Limited/Innovality-IT

**Verified contributions:**

Contact page and footer redesign:

https://github.com/Innovality-IT-Private-Limited/Innovality-IT/commit/86fc6d185b1150f899d4adc8ad5b609b61e04e3f

Product and solution page restructuring:

https://github.com/Innovality-IT-Private-Limited/Innovality-IT/commit/d629692826abbd65818454d5e86bfb2b6c76b0f0

Do not present the entire company website as my independently developed project. Clearly identify it as a website contribution.

## 7. Professional experience

Present experience in reverse chronological order using the existing website design.

### Innovality IT Private Limited

**Role:** Industry-Sponsored Project Developer

**Duration:** September 2025 – December 2025

**Location:** Navi Mumbai, Maharashtra

Worked on AR Eliza, an on-premises AI-powered accounts receivable automation system designed to automate invoice processing and integrate validated financial information with SAP ERP.

**Responsibilities:**

- Invoice automation and document processing.
- OCR and structured data extraction.
- Local language model integration.
- Schema validation workflows.
- Enterprise ERP integration.
- Corporate website frontend improvements.

**Technologies:**

Python, Ollama, Llama 3, LayoutLMv3, EasyOCR, SAP ERP, Next.js, React, TypeScript.

### Yellow Cube — Just Chambers Lawyer Firm

**Role:** Full-Stack Development Intern

**Duration:** January 2025 – April 2025

**Location:** Navi Mumbai, Maharashtra

Collaborated on the development of an AI-powered legal assistant platform that simplifies case management, hearing schedules, legal research, and administrative operations for advocates and law firms.

**Responsibilities:**

- Frontend development and integration.
- Responsive UI/UX implementation.
- Advocate dashboard development.
- Case management interfaces.
- Calendar and task management workflows.
- Backend API integration.
- Database-driven application functionality.

**Technologies:**

Next.js 15, React, TypeScript, Node.js, PostgreSQL, Prisma ORM, Tailwind CSS.

**Academic mentor:** Dr. Vaishali Khairnar.

**Industry mentor:** Mr. Parambodh Jain.

Use the attached résumé to resolve any inconsistencies in role titles and dates. Do not invent employment history or seniority.

Do not create separate experience entries for Yellow Cube and Advocate Diary. They refer to the same industry collaboration.

## 8. Open-source contributions

Create a dedicated open-source contribution section using the existing visual design.

### Mass AI Atlas

**Pull request:** #62

**Status:** Merged

**Date:** October 24, 2026

**Title:** Improved Events Page Accessibility

**Description:**

Updated inline link styling to ensure hyperlinks remain distinguishable without relying solely on color.

**Contributions:**

- Updated the events page generation script.
- Regenerated the static events page.
- Removed an outdated accessibility test exception.
- Validated changes through Playwright accessibility testing.
- Resolved seven affected link elements across three CSS selectors.

**Technologies:** JavaScript, CSS, Playwright, Web Accessibility.

**Pull request:**

https://github.com/holzerjm/mass-ai-atlas/pull/62

### Playlist Archiver for Spotify

**Pull request:** #28

**Status:** Merged

**Date:** October 25, 2026

**Title:** Prevented Unnecessary Spotify API Requests

**Description:**

Fixed an edge case in playlist copying where an empty track batch could trigger an unnecessary Spotify API request.

**Contributions:**

- Identified an issue during queue processing.
- Added conditional validation before Spotify API requests.
- Prevented unnecessary empty-batch operations.
- Resolved GitHub Issue #24.

**Technologies:** Python, REST APIs, Debugging.

**Pull request:**

https://github.com/caret-collective/Playlist-Archiver-for-Spotify/pull/28

Both contributions have been verified as authored by my GitHub account and merged into their respective upstream repositories.

Do not list forked repositories as independently developed projects or contributions without evidence of actual submitted work.

## 9. Custom résumé page

I will provide my actual résumé as an attached PDF.

Do not simply embed the PDF in an iframe or create a generic PDF viewer.

Create a fully designed, native résumé webpage at `/resume` that takes the actual information from my attached résumé and presents it using the portfolio's existing visual language.

### Design requirements

- Match the portfolio's typography, colors, spacing, and visual identity.
- Use a refined, professional editorial layout.
- Use subtle motion and transitions where appropriate.
- Maintain the premium aesthetic of the main website.
- Keep the résumé readable, structured, and easy to scan.
- Avoid excessive decorative elements.
- Avoid using a conventional white A4 document as the webpage layout.
- Provide responsive layouts for mobile, tablet, and desktop.
- Reuse existing navigation, design tokens, buttons, and components where appropriate.
- The résumé page should feel like an extension of the portfolio, not a separate template.

### Content requirements

Extract all relevant information from the supplied PDF, including:

- Personal information
- Professional summary
- Education
- Industry experience and projects
- Technical skills
- Personal projects
- Relevant academic details
- Contact information

Preserve all factual details, dates, scores, project names, and qualifications from the original résumé.

Education and academic scores should appear on the résumé page only, not as dedicated sections on the main portfolio.

Do not invent qualifications, certifications, employment history, academic scores, or accomplishments.

### Résumé functionality

Include:

- A button to download the original attached résumé PDF.
- A print-friendly version of the custom résumé page.
- A functional print or Save as PDF button.
- A return-to-portfolio link.
- Clickable GitHub, LinkedIn, and email links.

Store the original PDF inside `public/resume/` with an appropriate filename.

Implement proper print CSS so that the printed résumé:

- Uses a clean white background.
- Has readable dark text.
- Excludes navigation, decorative 3D elements, animations, and interactive controls.
- Maintains appropriate page margins.
- Avoids clipped text and awkward page breaks.

The webpage version should prioritize premium design, while the printable version should prioritize professional readability and ATS-friendly structure.

## 10. Contact section

**Heading:** Let's Build Something.

**Description:**

I'm interested in software engineering, full-stack development, and applied AI opportunities. Whether you're looking to collaborate on a project, discuss technology, or connect professionally, feel free to reach out.

**Contact links:**

- Email: tanmayubhare11012006@gmail.com
- GitHub: https://github.com/Tanmay-Ubhare
- LinkedIn: https://www.linkedin.com/in/tanmay-ubhare/

Preserve the existing contact form and its backend functionality.

Do not introduce new backend services unnecessarily.

## 11. Project visuals and architecture diagrams

Preserve the existing artistic project covers where suitable.

For AR Eliza, create a matching original project cover consistent with the current abstract glass visual language.

For individual project pages:

- Build clean architecture diagrams using native webpage elements, SVG, or CSS.
- Ensure diagrams follow the same colors and typography as the portfolio.
- Use actual project workflows described in this prompt.
- Do not fabricate product screenshots, dashboard interfaces, or project demos.
- Do not introduce stock images unrelated to the projects.

If actual screenshots are unavailable, use abstract visual representations or architecture diagrams instead.

## 12. Implementation requirements

Inspect the existing codebase before modifying anything.

Relevant files currently include:

- `src/data/profile.ts`
- `src/data/projects.ts`
- `src/app/resume/page.tsx`
- `src/app/globals.css`
- `src/app/projects/[slug]/`
- `public/projects/`
- `public/resume/`

Use the existing centralized data structures whenever possible.

- Replace all placeholder project and personal information.
- Remove corrected `sample: true` flags.
- Add AR Eliza to the project catalogue.
- Maintain unique project slugs.
- Ensure project navigation works with the new project order.
- Remove sample entries and unused placeholder content.
- Replace the placeholder email address.
- Hide unavailable source code and demo buttons.
- Keep external project repositories unchanged.
- Do not add unnecessary dependencies.
- Preserve existing accessibility features.
- Preserve WebGL fallback and reduced-motion support.
- Ensure mobile performance remains acceptable.
- Preserve Cloudflare Workers deployment compatibility.
- Update sitemap, SEO metadata, Open Graph metadata, and structured data.

## 13. Final verification

After implementation:

1. Run linting.
2. Run TypeScript type checking.
3. Run the production build.
4. Run existing automated tests.
5. Verify all project detail routes.
6. Verify the new résumé page.
7. Verify résumé download and print functionality.
8. Verify GitHub, LinkedIn, email, and pull request links.
9. Test desktop, tablet, and mobile layouts.
10. Verify contact form functionality.
11. Check for animation regressions and layout shifts.
12. Ensure no placeholder content remains.

Fix any issues discovered during verification.

The final result should look like a carefully designed professional developer portfolio, not a generic AI-generated portfolio or résumé template.

Prioritize authenticity, visual consistency, accurate content, and professional presentation.
