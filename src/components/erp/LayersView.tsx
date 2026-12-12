import { useState } from "react";
import type { CSSProperties } from "react";
import { layers } from "../../data/erpGeneric";
import { RichText } from "../RichText";

export function LayersView() {
  const [selectedId, setSelectedId] = useState("application");
  const selected = layers.find((layer) => layer.id === selectedId) ?? layers[0];

  return (
    <div className="split">
      <ol className="layer-stack stagger">
        {layers.map((layer, index) => (
          <li key={layer.id} style={{ "--order": index } as CSSProperties}>
            <button
              type="button"
              aria-pressed={layer.id === selected.id}
              onClick={() => setSelectedId(layer.id)}
            >
              <strong>{layer.name}</strong>
              <span>{layer.role}</span>
            </button>
          </li>
        ))}
      </ol>

      <div aria-live="polite">
        <div className="panel-detail" key={selected.id}>
          <h3>{selected.name}</h3>
          <ul className="points">
            {selected.holds.map((item) => (
              <li key={item}>
                <RichText text={item} />
              </li>
            ))}
          </ul>
          <p className="boundary">
            <strong>Boundary</strong>
            <RichText text={selected.boundary} />
          </p>
        </div>
      </div>
    </div>
  );
}
