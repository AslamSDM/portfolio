import { getSideProjects } from "@/lib/side-projects";

const STATUS_LABELS: Record<string, string> = {
  idea: "Idea",
  active: "In progress",
  paused: "Paused",
  shipped: "Shipped",
};

export async function SideProjects() {
  const projects = await getSideProjects();
  if (projects.length === 0) return null;

  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold text-foreground mb-1">Side projects</h2>
      <p className="text-sm text-text-muted mb-3">
        I build these projects in my own time, and this list updates itself.
      </p>
      <div className="grid sm:grid-cols-2 gap-3">
        {projects.map((project) => {
          const card = (
            <>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-foreground group-hover:text-text-muted transition-colors">
                  {project.name}
                </h3>
                <span className="text-xs text-text-muted shrink-0 mt-1">
                  {STATUS_LABELS[project.status] ?? project.status}
                </span>
              </div>
              <p className="text-sm leading-[1.6] text-text-muted mt-1">{project.description}</p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {project.tags.map((tag) => (
                  <span key={tag} className="notion-pill text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </>
          );
          return project.url ? (
            <a
              key={project.slug}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block notion-card group"
            >
              {card}
            </a>
          ) : (
            <div key={project.slug} className="notion-card">
              {card}
            </div>
          );
        })}
      </div>
    </section>
  );
}
