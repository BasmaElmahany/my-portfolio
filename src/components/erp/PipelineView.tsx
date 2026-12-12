import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { pipeline } from "../../data/erpGeneric";
import { RichText } from "../RichText";

const stepDuration = 1800;
const last = pipeline.length - 1;

export function PipelineView() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const step = pipeline[index];

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      setIndex(index + 1);
      if (index + 1 >= last) setPlaying(false);
    }, stepDuration);
    return () => clearTimeout(timer);
  }, [playing, index]);

  const toggle = () => {
    if (!playing && index === last) setIndex(0);
    setPlaying(!playing);
  };

  return (
    <>
      <div className="panel-top">
        <p>Follow one command from the controller to the tenant’s schema and back.</p>
        <button type="button" className="btn btn-outline" onClick={toggle}>
          {playing ? "Pause" : "Play request"}
        </button>
      </div>

      <ol className="pipeline" style={{ "--progress": index / last } as CSSProperties}>
        {pipeline.map((item, position) => (
          <li key={item.name}>
            <button
              type="button"
              data-tone={item.kind}
              data-state={position < index ? "done" : undefined}
              aria-current={position === index ? "step" : undefined}
              onClick={() => {
                setPlaying(false);
                setIndex(position);
              }}
            >
              <i aria-hidden="true">{position + 1}</i>
              <span>{item.name}</span>
            </button>
          </li>
        ))}
      </ol>

      <div aria-live={playing ? "off" : "polite"}>
        <div className="pipeline-detail" data-tone={step.kind} key={index}>
          <h3>{step.title}</h3>
          <p>
            <RichText text={step.text} />
          </p>
        </div>
      </div>
    </>
  );
}
