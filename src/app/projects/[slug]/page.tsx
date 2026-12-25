import Link from "next/link";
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
  return {
    title: p.title,
    description: p.overview,
    robots: p.sample ? { index: false } : undefined,
    openGraph: {
      title: p.title,
      description: p.overview,
      images: p.cover ? [p.cover] : [],
    },
  };
}
export default async function ProjectPage({ params }: Context) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const p = projects[index];
  if (!p) notFound();
  const next = projects[(index + 1) % projects.length];
  return (
    <main className="frame detail" id="main">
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
            <Label>{p.sample ? "Sample project copy" : p.type}</Label>
            <h1 className="display">{p.title}</h1>
            <p className="lead">{p.overview}</p>
            <ul className="stack flex flex-wrap">
              {p.technologies?.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          {p.cover && (
            <Image
              className="detail-image"
              alt={p.coverAlt || ""}
              width={1344}
              height={840}
              src={p.cover}
              priority
            />
          )}
        </div>
        <div className="detail-text">
          {[
            ["The problem", p.problem],
            ["My contribution", p.contribution],
            ["Architecture", p.architecture],
            ["Challenges", p.challenges],
            ["What I learned", p.learnings],
          ].map(
            ([heading, text]) =>
              text && (
                <section key={heading}>
                  <h2>{heading}</h2>
                  <p>{text}</p>
                </section>
              ),
          )}
          {p.features?.length && (
            <section>
              <h2>Features</h2>
              <ul>
                {p.features.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>
          )}
          {p.screenshots?.map((shot) => (
            <Image
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              width={1440}
              height={900}
            />
          ))}
          <div className="flex flex-wrap gap-8">
            {p.repository && (
              <External className="emphasis" href={p.repository}>
                Source code
              </External>
            )}
            {p.demo && <External href={p.demo}>Live demo</External>}
          </div>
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
