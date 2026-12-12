import type { Project } from "../types";
import { formatPeriod } from "../formatPeriod";

type ProjectCardProps = {
  project: Project;
  onOpen: (project: Project) => void;
};

const visibleTech = 3;

function StackRow({ side, items }: { side: "frontend" | "backend"; items: string[] }) {
  if (items.length === 0) return null;
  const hidden = items.length - visibleTech;

  return (
    <div className="stack-row" data-tone={side}>
      <dt>{side === "frontend" ? "Frontend" : "Backend"}</dt>
      <dd>
        {items.slice(0, visibleTech).join(", ")}
        {hidden > 0 && <span className="stack-more"> +{hidden} more</span>}
      </dd>
    </div>
  );
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article className="project-card">
      <p className="project-meta">
        <span>{project.category}</span>
        {project.period && <span>{formatPeriod(project.period)}</span>}
      </p>
      <h3>{project.title}</h3>
      <p className="project-summary">{project.summary}</p>

      <dl className="stack">
        <StackRow side="frontend" items={project.stack.frontend} />
        <StackRow side="backend" items={project.stack.backend} />
      </dl>

      <div className="project-actions">
        <button
          type="button"
          className="btn btn-quiet"
          aria-label={`View case study: ${project.title}`}
          onClick={() => onOpen(project)}
        >
          View case study
        </button>
        {project.link && (
          <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
            {project.linkLabel || "Visit project"}
          </a>
        )}
      </div>
    </article>
  );
}
