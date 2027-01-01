import Image from "next/image";
import CatalogDemo from "./components/CatalogDemo";
import Header from "./components/Header";
import { api, experiments, jobs, leadership, person, projects, skills } from "@/data/site";

const heading = "text-4xl font-bold tracking-tight md:text-5xl";

function Highlighted({ text }: { text: string }) {
  return text.split("**").map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

export default function Home() {
  return (
    <>
      <a href="#main" className="btn sr-only bg-marigold text-petrol focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20">
        Skip to content
      </a>
      <div id="top" />
      <Header />
      <main id="main">
        <section className="shell grid items-center gap-12 py-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <h1 className="text-[clamp(2.6rem,1.6rem+4vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.035em]">
              I build fast web apps, from interface to API.
            </h1>
            <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-muted md:text-xl">
              I&apos;m Avadhut Thorat, a full stack developer with 7+ years of experience. I work with
              React and TypeScript on the frontend, and Node.js, Express and PostgreSQL on the
              backend.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#contact" className="btn bg-marigold text-petrol hover:bg-[#ffc94d]">Get in touch</a>
              <a href={person.resume} download className="btn border border-control hover:bg-surface">Download resume</a>
            </div>
          </div>
          <CatalogDemo />
        </section>

        <section id="work" className="border-t border-line py-20 md:py-28">
          <div className="shell">
            <h2 className={heading}>Work</h2>
            <ol className="mt-12">
              {jobs.map((job) => (
                <li key={job.company} className="grid gap-5 border-t border-line py-10 md:grid-cols-[1fr_2fr] md:gap-12">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight">{job.company}</h3>
                    <p className="mt-1 text-muted">{job.about}</p>
                    <p className="mt-4 font-medium">{job.title}</p>
                    <p className="text-muted tabular-nums">{job.period}</p>
                  </div>
                  <ul className="grid max-w-[42rem] content-start gap-4 text-lg leading-relaxed">
                    {job.points.map((point) => (
                      <li key={point}><Highlighted text={point} /></li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <div className="grid gap-5 border-t border-line pt-10 md:grid-cols-[1fr_2fr] md:gap-12">
              <h3 className="text-2xl font-bold tracking-tight">Leadership</h3>
              <ul className="grid max-w-[42rem] content-start gap-4 text-lg leading-relaxed">
                {leadership.map((point) => (
                  <li key={point}><Highlighted text={point} /></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="projects" className="border-t border-line bg-surface py-20 md:py-28">
          <div className="shell">
            <h2 className={heading}>Projects</h2>
            <article className="mt-12 grid items-center gap-8 md:grid-cols-2 md:gap-12">
              <div>
                <h3 className="text-2xl font-bold tracking-tight">{api.title}</h3>
                <p className="mt-2 text-lg leading-relaxed">{api.description}</p>
                <ul className="mt-4 grid list-disc gap-2 pl-5 text-lg marker:text-control">
                  {api.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
                <p className="mt-4 text-muted">{api.stack}</p>
                <p className="mt-4"><a className="link inline-block py-2" href={api.code} aria-label={`View code: ${api.title}`}>View code</a></p>
              </div>
              <ul aria-label={`${api.title} routes`} className="rounded-2xl border border-line bg-bg px-4 py-2 font-mono text-[0.8rem] sm:px-6 sm:text-base">
                {api.routes.map(([method, path]) => (
                  <li key={method + path} className="flex gap-4 border-b border-line py-3 last:border-0">
                    <span className="w-16 shrink-0 font-bold">{method}</span>
                    <span className="min-w-0 break-words">{path}</span>
                  </li>
                ))}
              </ul>
            </article>
            <div className="mt-16 grid gap-12 md:grid-cols-2">
              {projects.map((project) => (
                <article key={project.title}>
                  <div className="flex aspect-[3/2] items-center justify-center overflow-hidden rounded-2xl border border-line bg-bg p-6">
                    <Image {...project.image} alt={project.alt} className="h-auto max-h-full w-auto max-w-full rounded-lg" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold tracking-tight">{project.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed">{project.description}</p>
                  <p className="mt-2 text-muted">{project.stack}</p>
                  <p className="mt-4 flex gap-6">
                    {project.demo && <a className="link py-2" href={project.demo} aria-label={`Open app: ${project.title}`}>Open app</a>}
                    <a className="link py-2" href={project.code} aria-label={`View code: ${project.title}`}>View code</a>
                  </p>
                </article>
              ))}
            </div>
            <h3 className="mt-20 text-2xl font-bold tracking-tight">Smaller experiments</h3>
            <ul className="mt-6">
              {experiments.map((item) => (
                <li key={item.title} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[1fr_2fr] sm:gap-12">
                  <a href={item.href} className="link justify-self-start py-1">{item.title}</a>
                  <span className="py-1 text-muted">{item.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="skills" className="border-t border-line py-20 md:py-28">
          <div className="shell">
            <h2 className={heading}>Skills</h2>
            <dl className="mt-12">
              {skills.map(([name, list]) => (
                <div key={name} className="grid gap-1 border-t border-line py-5 md:grid-cols-[1fr_2fr] md:gap-12">
                  <dt className="text-lg font-bold">{name}</dt>
                  <dd className="text-lg leading-relaxed text-muted">{list}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="contact" className="bg-marigold py-20 text-petrol md:py-28">
          <div className="shell">
            <h2 className={heading}>Have a role or a project in mind?</h2>
            <p className="mt-6">
              <a href={`mailto:${person.email}`} className="text-[clamp(1.15rem,0.6rem+2.6vw,2.25rem)] font-semibold underline decoration-2 underline-offset-8 outline-petrol hover:decoration-4">
                {person.email}
              </a>
            </p>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-lg font-semibold">
              {[["LinkedIn", person.linkedin], ["GitHub", person.github], ["CodeSandbox", person.codesandbox]].map(([name, href]) => (
                <li key={name}><a href={href} className="inline-block py-2 underline underline-offset-4 outline-petrol hover:decoration-2">{name}</a></li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
