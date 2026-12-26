import { projects, type Project } from "../data";
import ProjectCarousel from "./ProjectCarousel";

/** Renders a bulleted detail section on the project detail page. */
function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-4 font-mono text-[11.5px] uppercase tracking-[0.2em] text-white/65">{title}</h3>
      <ul className="space-y-3 text-[17px] leading-relaxed text-white/80">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-white/50" />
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
      {children} <span className="text-white/80">↗</span>
    </a>
  );
}

/** Full detail view for a single project with consistent typography and sizing. */
export default function ProjectDetail({ project, onNavigate }: { project: Project; onNavigate: (id: string) => void }) {
  const index = projects.findIndex((item) => item.id === project.id);
  const next = projects[(index + 1) % projects.length];
  return (
    <section className="project-detail-page relative z-10 px-5 pb-16 pt-8 sm:px-8 md:pb-24 md:pt-10 lg:px-12">
      <div className="mx-auto max-w-[1500px]">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="mb-3 font-mono text-[11.5px] uppercase tracking-[0.2em] text-white/65 transition-colors hover:text-white"
        >
          ← Back to projects
        </button>
        <ProjectCarousel project={project} />

        <header className="mt-8 flex flex-col justify-between gap-5 border-b border-white/10 pb-10 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-[11.5px] uppercase tracking-[0.2em] text-white/65">
              {[project.category, project.year].filter(Boolean).join(" · ")}
            </div>
            <h1 className="mt-3 max-w-5xl text-[clamp(3rem,8vw,8rem)] font-light leading-[0.88] tracking-[-0.06em] text-neutral-100">
              {project.name}
            </h1>
          </div>
          <span className="font-mono text-[11.5px] uppercase tracking-[0.18em] text-white/60">Project detail</span>
        </header>

        <section className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-10">
              <h2 className="font-mono text-[11.5px] uppercase tracking-[0.2em] text-white/60">Project dossier</h2>
              <dl className="mt-6 space-y-5">
                <div>
                  <dt className="font-mono text-[11.5px] uppercase tracking-[0.18em] text-white/60">Role</dt>
                  <dd className="mt-2 text-[15.5px] text-white/85">{project.role}</dd>
                </div>
                {project.startedAt && (
                  <div>
                    <dt className="font-mono text-[11.5px] uppercase tracking-[0.18em] text-white/60">Started</dt>
                    <dd className="mt-1.5 font-mono text-[13px] text-white/75">{project.startedAt}</dd>
                  </div>
                )}
                <div>
                  <dt className="font-mono text-[11.5px] uppercase tracking-[0.18em] text-white/60">Technologies</dt>
                  <dd className="mt-3 flex flex-wrap gap-4">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology.name}
                        title={technology.name}
                        className="inline-flex items-center opacity-90"
                        style={{ color: technology.color }}
                      >
                        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-label={technology.name}>
                          <path d={technology.path} />
                        </svg>
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11.5px] uppercase tracking-[0.18em] text-white/60">Links</dt>
                  <dd className="mt-3 space-y-2 text-[15px]">
                    <ExternalLink href={project.liveUrl}>Live demo</ExternalLink>
                    <ExternalLink href={project.githubUrl}>GitHub repository</ExternalLink>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <p className="project-detail-text text-[clamp(1.15rem,2vw,1.75rem)] leading-[1.35] text-neutral-100">{project.description}</p>

            <div className="mt-16 space-y-14 border-t border-white/10 pt-10">
              <div>
                <h2 className="mb-4 font-mono text-[11.5px] uppercase tracking-[0.2em] text-white/65">Problem it solves</h2>
                <p className="project-detail-text max-w-3xl text-[18px] leading-relaxed text-white/80">{project.problem}</p>
              </div>
              <DetailList title="Role & contributions" items={[project.role, ...project.contributions]} />
              <DetailList title="Key features" items={project.keyFeatures} />
              <DetailList title="Challenges & solutions" items={project.challenges} />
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
              <span className="block font-mono text-[11.5px] uppercase tracking-[0.2em] text-white/60">Next project</span>
              <span className="mt-2 block text-3xl font-light tracking-[-0.04em] text-neutral-200">{next.name}</span>
            </span>
            <span className="text-2xl">↗</span>
          </button>
        )}
      </div>
    </section>
  );
}
