import Image from "next/image";
import { profile, experience, contributions } from "@/data/profile";
import { projects } from "@/data/projects";
import { Arrow, Label, External } from "@/components/ui/Elements";
import Navbar from "@/components/Navbar";
import Backdrop from "@/components/three/Backdrop";
import { Skills, StackLinks, CopyEmail } from "@/components/Interactions";
import ContactForm from "@/components/ContactForm";
import Motion from "@/components/Motion";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/",
  profile.name + " — " + profile.specialization,
  profile.introduction,
);

function Hero() {
  return (
    <section id="intro" aria-labelledby="name" className="hero frame">
      <div className="hero-copy">
        <Label>{profile.role}</Label>
        <h1 id="name" aria-label={profile.name}>
          {profile.name.split(" ").map((word) => (
            <span key={word}>
              <b>{word}</b>
            </span>
          ))}
        </h1>
        <p>{profile.introduction}</p>
        <div className="hero-links flex items-center">
          <a className="action magnetic" href="#work">
            Explore Work <Arrow direction="down" />
          </a>
          <a className="textlink magnetic" href={profile.resume}>
            Résumé <Arrow direction="right" />
          </a>
          <div className="hero-social flex">
            <External href={profile.github}>GitHub</External>
            <External href={profile.linkedin}>LinkedIn</External>
          </div>
        </div>
      </div>
      <StackLinks />
      <div className="hero-foot flex items-center justify-between">
        <a className="scroll-cue flex items-center" href="#about">
          <svg
            aria-hidden="true"
            width="16"
            height="34"
            viewBox="0 0 16 34"
            stroke="currentColor"
            fill="none"
          >
            <path d="M8 0v32m-6-7 6 7 6-7" strokeWidth="1.5" />
          </svg>
          Scroll to explore
        </a>
        <div className="counter flex items-center" aria-label="Section 1 of 6">
          01 <i /> <span>06</span>
        </div>
      </div>
    </section>
  );
}
function About() {
  return (
    <section
      className="section frame about"
      id="about"
      aria-labelledby="about-title"
    >
      <h2 id="about-title">
        <Label>About</Label>
      </h2>
      <p className="statement reveal">
        {profile.statement[0]} <em>{profile.statement[1]}</em>
      </p>
      <div className="grid-layout">
        <div className="bio">
          {profile.about.map((s) => (
            <p key={s}>{s}</p>
          ))}
        </div>
        <dl>
          {[
            ["Location", profile.location],
            ["Focus", profile.specialization],
          ].map(([k, v]) => (
            <div className="flex justify-between" key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
function SelectedWork() {
  return (
    <section
      className="section frame work"
      id="work"
      aria-labelledby="work-title"
    >
      <h2 className="display reveal" id="work-title">
        Selected <em>work</em>
      </h2>
      {projects.map((p, i) => (
        <article key={p.slug} id={p.slug} className="project grid-layout">
          <div className="project-copy">
            <div className="small">
              0{i + 1} / {p.type}
            </div>
            <h3>{p.title}</h3>
            <p>{p.subtitle}</p>
            <ul className="stack flex flex-wrap">
              {p.technologies.slice(0, 4).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="flex items-center gap-8 flex-wrap">
              <a
                className="textlink emphasis"
                data-project={p.slug}
                href={"/projects/" + p.slug + "/"}
              >
                View project <Arrow direction="right" />
              </a>
              {p.repository && (
                <External href={p.repository}>Source code</External>
              )}
            </div>
          </div>
          <a
            className="cover"
            aria-label={"View " + p.title}
            data-project={p.slug}
            href={"/projects/" + p.slug + "/"}
            tabIndex={-1}
          >
            <Image
              loading={i === 0 ? "eager" : "lazy"}
              src={p.cover}
              width={1344}
              height={840}
              alt={p.coverAlt}
            />
          </a>
        </article>
      ))}
    </section>
  );
}
function Experience() {
  return (
    <section
      id="experience"
      className="section frame experience"
      aria-labelledby="experience-title"
    >
      <h2 className="display reveal" id="experience-title">
        Experience
      </h2>
      {experience.map((item) => (
        <details key={item.org}>
          <summary>
            <span className="small">{item.period}</span>
            <h3>{item.org}</h3>
            <span>{item.role}</span>
            <i className="plus" />
          </summary>
          <div className="entry">
            <p className="small">{item.location}</p>
            <p>{item.details}</p>
            {item.mentors && <p>Mentors include {item.mentors}.</p>}
            <span>{item.tech.join(" / ")}</span>
          </div>
        </details>
      ))}
      <section id="open-source" className="source" aria-labelledby="source-title">
        <h2 className="display reveal" id="source-title">
          Open <em>source</em>
        </h2>
        {contributions.map((item) => (
          <a
            className="contribution"
            key={item.url}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="small">
              #{item.pr} / {item.status}<br />{item.date}
            </span>
            <h3>{item.name}</h3>
            <p>
              <strong>{item.title}</strong>
              {item.description}
              <span>{item.tech}</span>
            </p>
            <Arrow />
          </a>
        ))}
      </section>
    </section>
  );
}
function Contact() {
  return (
    <section
      className="frame contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-grid">
        <div className="contact-left">
          <Label>Contact</Label>
          <h2 className="display reveal" id="contact-title">
            Let’s Build{" "}
            <br />
            <em>Something.</em>
          </h2>
          <p className="contact-description">{profile.contact}</p>
          <CopyEmail />
          <div className="social flex flex-wrap">
            <External href={profile.linkedin}>LinkedIn</External>
            <External href={profile.github}>GitHub</External>
            <External href={profile.resume}>Résumé</External>
          </div>
        </div>
        <ContactForm />
      </div>
      <footer className="flex items-center justify-between">
        <span>© {profile.name}</span>
        <a className="textlink" href="#intro">
          Back to top <Arrow direction="top" />
        </a>
      </footer>
    </section>
  );
}
export default function Home() {
  return (
    <>
      <Backdrop />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <section
          className="section frame skills"
          id="skills"
          aria-labelledby="skills-title"
        >
          <h2 id="skills-title">
            <Label>Technical skills</Label>
          </h2>
          <Skills />
        </section>
        <SelectedWork />
        <Experience />
        <Contact />
      </main>
      <Motion />
    </>
  );
}
