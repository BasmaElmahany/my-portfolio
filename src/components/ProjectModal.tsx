import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { CaseBlock, Project } from "../types";
import { formatPeriod } from "../formatPeriod";
import { FlowDiagram } from "./FlowDiagram";
import { RichText } from "./RichText";
import { Tabs } from "./Tabs";
import type { TabItem } from "./Tabs";

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
};

type View = "overview" | "backend" | "frontend" | "rules";

const views: readonly TabItem<View>[] = [
  { id: "overview", label: "Overview" },
  { id: "backend", label: "Backend", tone: "backend" },
  { id: "frontend", label: "Frontend", tone: "frontend" },
  { id: "rules", label: "Business rules", tone: "rule" },
];

const order = (value: number) => ({ "--order": value }) as CSSProperties;

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>("overview");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const changeView = (next: View) => {
    setView(next);
    bodyRef.current?.scrollTo({ top: 0 });
  };

  // Every way of closing goes through the dialog, so focus returns to the card.
  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="modal-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="modal-frame">
        <header className="modal-head">
          <button type="button" className="modal-close" onClick={close}>
            Close
          </button>
          <p className="project-meta">
            <span>{project.type}</span>
            {project.period && <span>{formatPeriod(project.period)}</span>}
          </p>
          <h2 id="modal-title">{project.title}</h2>
          <Tabs name="case" label="Case study" items={views} active={view} onChange={changeView} />
        </header>

        <div
          className="modal-body"
          ref={bodyRef}
          role="tabpanel"
          id="case-panel"
          aria-labelledby={`case-tab-${view}`}
          tabIndex={0}
        >
          <div className="stagger" key={view}>
            {view === "overview" ? (
              <Overview project={project} />
            ) : (
              <>
                {view !== "rules" && project.stack[view].length > 0 && (
                  <TagList items={project.stack[view]} tone={view} />
                )}
                {project[view].map((block, index) => (
                  <Block key={block.title} block={block} position={index + 1} />
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}

function Overview({ project }: { project: Project }) {
  return (
    <>
      <section className="case-problem">
        <h3>Problem solved</h3>
        <p>{project.problem}</p>
      </section>
      <section style={order(1)}>
        <h3>How it fits together</h3>
        <FlowDiagram nodes={project.flow} />
      </section>
      <section style={order(2)}>
        <h3>What it does</h3>
        <p>{project.details}</p>
        <ul className="feature-list">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        {project.link && (
          <a className="btn btn-primary" href={project.link} target="_blank" rel="noreferrer">
            {project.linkLabel || "Visit project"}
          </a>
        )}
      </section>
    </>
  );
}

function TagList({ items, tone }: { items: string[]; tone?: string }) {
  return (
    <ul className="tags" data-tone={tone}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Block({ block, position }: { block: CaseBlock; position: number }) {
  return (
    <section style={order(position)}>
      <h3>{block.title}</h3>
      {block.text && (
        <p>
          <RichText text={block.text} />
        </p>
      )}
      {block.points && (
        <ul className="points">
          {block.points.map((point) => (
            <li key={point}>
              <RichText text={point} />
            </li>
          ))}
        </ul>
      )}
      {block.tags && <TagList items={block.tags} />}
      {block.table && (
        <table>
          <thead>
            <tr>
              {block.table.head.map((cell) => (
                <th key={cell} scope="col">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, index) => (
                  <td key={index} data-label={block.table?.head[index]}>
                    <span>
                      <RichText text={cell} />
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
