import type { CSSProperties } from "react";
import type { FlowNode, LayerKind } from "../types";

const kindLabel: Record<LayerKind, string> = {
  frontend: "Frontend",
  backend: "Backend",
  rule: "Rule",
  data: "Data",
  service: "Service",
};

export function FlowDiagram({ nodes }: { nodes: FlowNode[] }) {
  return (
    <ol className="flow" aria-label="How the system fits together">
      {nodes.map((node, index) => (
        <li key={node.label} style={{ "--order": index } as CSSProperties}>
          <div className="flow-node" data-tone={node.kind}>
            <small>{kindLabel[node.kind]}</small>
            <strong>{node.label}</strong>
            <span>{node.note}</span>
          </div>
          {index < nodes.length - 1 && <i className="flow-link" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}
