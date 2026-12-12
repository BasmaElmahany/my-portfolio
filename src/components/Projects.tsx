import { useState } from "react";
import type { Project } from "../types";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";

type ProjectsProps = {
  projects: Project[];
  onOpen: (project: Project) => void;
};

const all = "All";

export function Projects({ projects, onOpen }: ProjectsProps) {
  const [filter, setFilter] = useState(all);
  const filters = [all, ...new Set(projects.flatMap((project) => project.groups))];
  const inGroup = (group: string) =>
    group === all ? projects : projects.filter((project) => project.groups.includes(group));
  const shown = inGroup(filter);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((group) => (
          <button
            key={group}
            type="button"
            aria-pressed={group === filter}
            onClick={() => setFilter(group)}
          >
            {group} <span>{inGroup(group).length}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {shown.length} projects shown
      </p>

      {/* The key remounts the grid so the cards stagger in again for each filter. */}
      <div className="projects-grid" key={filter}>
        {shown.map((project, index) => (
          <Reveal key={project.id} order={index % 3}>
            <ProjectCard project={project} onOpen={onOpen} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
