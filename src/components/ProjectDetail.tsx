import { projects, type Project } from "../data";
import ProjectCarousel from "./ProjectCarousel";

function DetailList({ title, items, large = false }: { title: string; items: string[]; large?: boolean }) {
  return (
    <div>
      <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">{title}</h3>
      <ul className={`space-y-3 leading-relaxed text-neutral-300 ${large ? "text-[17px]" : "text-[14px]"}`}>
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-neutral-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ExternalLink({ href, children }: { href?: string; children: string }) {
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noreferrer" className="block text-neutral-200 transition-colors hover:text-white">
      {children} <span className="text-neutral-500">↗</span>
    </a>
  );
}

export default function ProjectDetail({ project, onNavigate }: { project: Project; onNavigate: (id: string) => void }) {
  const isUnigress = project.id === "unigress";
  const index = projects.findIndex((item) => item.id === project.id);
  const next = projects[(index + 1) % projects.length];
  return (
    <section className="project-detail-page relative z-10 px-5 pb-16 pt-8 sm:px-8 md:pb-24 md:pt-10 lg:px-12">
      <div className="mx-auto max-w-[1500px]">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 transition-colors hover:text-white"
        >
          ← Back to projects
        </button>
        <ProjectCarousel project={project} />
        <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
          {project.category || "Project preview"}
        </div>

        <header className="mt-6 flex flex-col justify-between gap-5 border-b border-white/10 pb-10 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
              {[project.category, project.year].filter(Boolean).join(" · ")}
            </div>
            <h1 className="mt-3 max-w-5xl text-[clamp(3rem,8vw,8rem)] font-light leading-[0.88] tracking-[-0.06em] text-neutral-100">
              {project.name}
            </h1>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">Project detail</span>
        </header>

        <section className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-10">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">Project dossier</h2>
              <dl className="mt-6 space-y-5">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">Role</dt>
                  <dd className="mt-2 text-[15px] text-neutral-200">{project.role}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">Technologies</dt>
                  <dd className="mt-3 flex flex-wrap gap-4">
                    {project.technologies.map((technology) => (
                      <span key={technology.name} title={technology.name} className="inline-flex items-center text-neutral-300">
                        <svg viewBox="0 0 24 24" className={`${isUnigress ? "h-7 w-7" : "h-5 w-5"} fill-current`} aria-label={technology.name}>
                          <path d={technology.path} />
                        </svg>
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">Links</dt>
                  <dd className="mt-3 space-y-2 text-[14px]">
                    <ExternalLink href={project.liveUrl}>Live demo</ExternalLink>
                    <ExternalLink href={project.githubUrl}>GitHub repository</ExternalLink>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <p className={`project-detail-text leading-[1.35] text-neutral-100 ${isUnigress ? "text-[clamp(1.15rem,2vw,1.75rem)]" : "text-[clamp(1.5rem,3vw,2.5rem)]"}`}>{project.description}</p>

            <div className="mt-16 space-y-14 border-t border-white/10 pt-10">
              <div>
                <h2 className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">Problem it solves</h2>
                <p className={`project-detail-text max-w-3xl leading-relaxed text-neutral-300 ${isUnigress ? "text-[18px]" : "text-[16px]"}`}>{project.problem}</p>
              </div>
              <DetailList large={isUnigress} title="Role & contributions" items={[project.role, ...project.contributions]} />
              <DetailList large={isUnigress} title="Key features" items={project.keyFeatures} />
              <DetailList large={isUnigress} title="Challenges & solutions" items={project.challenges} />
            </div>
          </div>
        </section>

        {next && next.id !== project.id && (
          <button
            type="button"
            onClick={() => onNavigate(next.id)}
            className="mt-20 flex w-full items-center justify-between border-t border-white/10 pt-8 text-left transition-colors hover:text-white"
          >
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">Next project</span>
              <span className="mt-2 block text-3xl font-light tracking-[-0.04em] text-neutral-200">{next.name}</span>
            </span>
            <span className="text-2xl">↗</span>
          </button>
        )}
      </div>
    </section>
  );
}
