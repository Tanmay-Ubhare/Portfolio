import Link from "next/link";
import { origin, pageMetadata } from "@/lib/metadata";
import { projects } from "@/data/projects";
import { Arrow, External, Label, Mark } from "@/components/ui/Elements";
import Image from "next/image";
import { notFound } from "next/navigation";
type Context = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Context) {
  const { slug } = await params;
  const p = projects.find((item) => item.slug === slug);
  if (!p) return {};
  return pageMetadata("/projects/" + slug + "/", p.title, p.overview, p.cover);
}
export default async function ProjectPage({ params }: Context) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const p = projects[index];
  if (!p) notFound();
  const next = projects[(index + 1) % projects.length];
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.overview,
    image: origin + p.cover,
    url: origin + "/projects/" + slug + "/",
    author: { "@id": origin + "/#person" },
    keywords: p.technologies,
  };
  return (
    <main className="frame detail" id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <nav className="inner-nav flex items-center justify-between">
        <Link prefetch={false} href="/" aria-label="Tanmay Ubhare">
          <Mark />
        </Link>
        <a className="textlink" data-return={slug} href={"/#" + slug}>
          <Arrow direction="back" /> Selected work
        </a>
      </nav>
      <article>
        <div className="case-hero">
          <div className="case-title">
            <Label>{p.type}</Label>
            <h1 className="display">{p.title}</h1>
            <p className="lead">{p.overview}</p>
            {(p.period || p.partner) && (
              <p className="case-meta">
                {[p.period, p.partner].filter(Boolean).join(" · ")}
              </p>
            )}
            <ul aria-label="Technology stack" className="stack flex flex-wrap">
              {p.technologies.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <Image
            className="detail-image"
            alt={p.coverAlt}
            width={1344}
            height={840}
            src={p.cover}
            priority
          />
        </div>
        <div className="detail-text">
          {p.status && (
            <section>
              <h2>Status</h2>
              <p>{p.status}</p>
            </section>
          )}
          {p.problem && (
            <section>
              <h2>The problem</h2>
              <p>{p.problem}</p>
            </section>
          )}
          {p.solution && (
            <section>
              <h2>{p.planned ? "Proposed solution" : "The solution"}</h2>
              <p>{p.solution}</p>
            </section>
          )}
          {p.contributions && (
            <section>
              <h2>My contributions</h2>
              <ul>
                {p.contributions.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </section>
          )}
          {p.architecture && (
            <section className="architecture">
              <h2>{p.planned ? "Proposed architecture" : "System architecture"}</h2>
              <ol className="flow">
                {p.architecture.map((step, i, steps) => (
                  <li key={step}>
                    <span aria-hidden="true" className="small">0{i + 1}</span>
                    {step}
                    {i < steps.length - 1 && <Arrow direction="right" />}
                  </li>
                ))}
              </ol>
              {p.note && <p>{p.note}</p>}
            </section>
          )}
          {p.models && (
            <section>
              <h2>Supported models</h2>
              <p>{p.models.join(" · ")}</p>
            </section>
          )}
          {p.features && (
            <section>
              <h2>{p.planned ? "Planned features" : "Key features"}</h2>
              <ul className="features">
                {p.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </section>
          )}
          {(p.repository || p.demo || p.links?.length) && (
            <section>
              <h2>Links</h2>
              <div className="flex flex-col items-start gap-5">
                {p.repository && (
                  <External className="emphasis" href={p.repository}>
                    Source code
                  </External>
                )}
                {p.links?.map(({ label, url }) => (
                  <External key={url} href={url}>{label}</External>
                ))}
                {p.demo && <External href={p.demo}>Live demo</External>}
              </div>
            </section>
          )}
        </div>
      </article>
      {projects.length > 1 && (
        <a
          data-project={next.slug}
          data-art={next.cover}
          href={"/projects/" + next.slug + "/"}
          className="next-project block"
        >
          <span className="small">Next project</span>
          <span className="flex items-center justify-between">
            {next.title}
            <Arrow direction="right" />
          </span>
        </a>
      )}
    </main>
  );
}
