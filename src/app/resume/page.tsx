import Link from "next/link";
import { profile, experience } from "@/data/profile";
import { Arrow, Label } from "@/components/ui/Elements";
import { PrintResume } from "@/components/Interactions";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  profile.resume,
  "Résumé",
  "Tanmay Ubhare’s education, industry projects and technical skills in full-stack development and applied AI.",
);

const skills = [
  ["Languages", "Python, JavaScript, Java, C, SQL, HTML, CSS"],
  ["Frameworks & libraries", "Next.js, React.js, Node.js, FastAPI, Flask, OpenCV, NumPy, Pandas, Matplotlib"],
  ["Databases & tools", "PostgreSQL, SQLite, Supabase, Git, GitHub, Linux, Vercel, Railway, n8n"],
  ["Core concepts", "Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Computer Networks"],
];

const industry = [
  {
    title: "AR Eliza",
    slug: "ar-eliza",
    organization: "Sponsored by Innovality IT Pvt. Ltd.",
    description: "Built an on-premises invoice automation system using Llama 3, Ollama, LayoutLMv3 and EasyOCR. Developed an event-driven pipeline for invoice ingestion, OCR, information extraction and schema validation. Integrated SAP ERP to synchronize validated ledger and payment records.",
  },
  {
    title: "Advocate Assistant Tool",
    slug: "advocate-diary",
    organization: "Just Chambers Lawyer Firm",
    description: "Helped develop a legal assistant for research, document generation and hearing management. Built case management interfaces for court, party and hearing information, and an advocate dashboard for tasks, case tracking, calendar synchronization and document access.",
  },
];

const personal = [
  {
    title: "AI-Powered Jewellery Image Enhancement",
    slug: "jewellery-ai",
    description: "Built a workflow that uses Gemini and Supabase to upload, process and store jewellery images.",
  },
  {
    title: "Smart Classroom Attendance System",
    slug: "smart-classroom",
    description: "Developed a Raspberry Pi–based IoT attendance system with automated tracking and a web dashboard.",
  },
];

export default function Resume() {
  return (
    <main className="resume frame" id="main">
      <nav className="inner-nav flex items-center justify-between flex-wrap gap-5" aria-label="Résumé">
        <Link prefetch={false} href="/" className="textlink">
          <Arrow direction="back" />
          Portfolio
        </Link>
        <div className="resume-actions flex items-center">
          <a className="textlink" href="/resume/tanmay-ubhare.pdf" download>
            Download PDF <Arrow direction="down" />
          </a>
          <PrintResume />
        </div>
      </nav>
      <article>
        <header className="resume-head">
          <Label>Résumé</Label>
          <h1 className="display">{profile.name.split(" ")[0]} <em>{profile.name.split(" ")[1]}</em></h1>
          <p>{profile.role} · {profile.location}</p>
          <address className="resume-links flex flex-wrap">
            <a href={"mailto:" + profile.email}>{profile.email}</a>
            <a href="tel:+917263896463">+91 7263896463</a>
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
          </address>
        </header>
        <section>
          <h2>Profile</h2>
          <p>
            Information Technology student with hands-on experience in full-stack development,
            applied AI and machine learning, and database-driven applications. I build web applications,
            AI document processing systems, REST APIs and data pipelines with Python, JavaScript,
            React and Next.js. I draw on data structures and algorithms, object-oriented programming,
            operating systems and computer networks to build practical software that scales.
          </p>
        </section>
        <section>
          <h2>Education</h2>
          <div>
            <div className="resume-row">
              <h3>{profile.college}, Navi Mumbai</h3>
              <span>2023 – 2027</span>
            </div>
            <p>Bachelor of Engineering (B.E.) in Information Technology</p>
            <dl className="scores flex flex-wrap">
              <div><dt>CGPA</dt> <dd>7.0/10</dd></div>
              <div><dt>HSC (PCM)</dt> <dd>70.90%</dd></div>
              <div><dt>SSC</dt> <dd>86.60%</dd></div>
            </dl>
          </div>
        </section>
        <section>
          <h2>Industry projects</h2>
          <div>
            {industry.map((item) => (
              <div className="resume-item" key={item.slug}>
                <div className="resume-row">
                  <h3><a href={"/projects/" + item.slug + "/"}>{item.title}</a></h3>
                  <span>{experience.find((job) => job.slug === item.slug)?.period}</span>
                </div>
                <strong>{item.organization}</strong>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2>Technical skills</h2>
          <dl className="resume-skills">
            {skills.map(([name, list]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{list}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2>Personal projects</h2>
          <div>
            {personal.map((item) => (
              <div className="resume-item" key={item.slug}>
                <h3><a href={"/projects/" + item.slug + "/"}>{item.title}</a></h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
