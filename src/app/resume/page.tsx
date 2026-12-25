import Link from "next/link";
import { profile, experience, directory, contributions } from "@/data/profile";
import { projects } from "@/data/projects";
import { Arrow } from "@/components/ui/Elements";
import { PrintResume } from "@/components/Interactions";
export const metadata = { title: "Resume" };
export default function Resume() {
  return (
    <main className="resume" id="main">
      <nav className="flex items-center justify-between">
        <Link prefetch={false} href="/" className="textlink">
          <Arrow direction="back" />
          Portfolio
        </Link>
        <PrintResume />
      </nav>
      <article>
        <h1>{profile.name}</h1>
        <p>
          {profile.role} · {profile.location}
        </p>
        <div className="flex flex-wrap gap-x-6 resume-links">
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
          {profile.email && !profile.email.endsWith("@example.com") && (
            <a href={"mailto:" + profile.email}>{profile.email}</a>
          )}
        </div>
        <h2>Experience & education</h2>
        {experience
          .filter((x) => x.visible && !x.sample)
          .map((x) => (
            <section key={x.org}>
              <h3>
                {x.org} · {x.role}
              </h3>
              <p>
                {x.period !== "Education" ? x.period + " · " : ""}
                {x.details}
              </p>
            </section>
          ))}
        <h2>Selected work</h2>
        {projects
          .filter((x) => !x.sample)
          .map((p) => (
            <section key={p.slug}>
              <h3>
                {p.repository ? <a href={p.repository}>{p.title}</a> : p.title}
              </h3>
              <p>{p.contribution || p.overview}</p>
            </section>
          ))}
        <h2>Open source</h2>
        {contributions.map((p) => (
          <section key={p.pr}>
            <h3>
              <a href={p.url}>
                {p.name} · #{p.pr}
              </a>
            </h3>
            <p>{p.description}</p>
          </section>
        ))}
        <h2>Technical skills</h2>
        {directory.map(([title, list]) => (
          <p key={title}>
            <strong>{title}</strong> · {list.join(", ")}
          </p>
        ))}
      </article>
    </main>
  );
}
