import { projects } from "../data/portfolioData";

function ProjectCard({ project }) {
  return (
    <div className="group rounded-xl border border-line bg-surface overflow-hidden hover:border-teal/60 transition-colors">
      <div className="aspect-video bg-surface-raised flex items-center justify-center font-mono text-xs text-muted">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <span>Add a screenshot for {project.title}</span>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-ink group-hover:text-teal transition-colors">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-muted leading-relaxed">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-surface-raised px-2.5 py-1 font-mono text-xs text-amber-dim"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-5 flex gap-4 font-mono text-sm">
          <a href={project.liveUrl} className="text-teal hover:underline">
            Live site ↗
          </a>
          {/* <a href={project.codeUrl} className="text-muted hover:text-ink">
            Source ↗
          </a> */}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-sm text-amber-dim mb-3">03. Work</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-12">
          Selected projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
