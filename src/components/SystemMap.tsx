import type { CSSProperties } from "react";

const clients = ["Angular", "React", "Flutter"];
const services = ["SQL Server", "AI and OCR", "IIS hosting"];
const rows = [30, 165, 300];

const frontPath = (y: number) => `M130 ${y + 25} C165 ${y + 25} 150 190 184 190`;
const backPath = (y: number) => `M296 190 C330 190 315 ${y + 25} 350 ${y + 25}`;

/** Hero illustration: the clients, API and services used across the projects. */
export function SystemMap() {
  return (
    <svg
      className="system-map"
      viewBox="0 0 480 380"
      role="img"
      aria-label="Angular, React and Flutter clients connect to a .NET Web API, which connects to SQL Server, AI and OCR services, and IIS hosting."
    >
      {rows.map((y, index) => (
        <g key={y} style={{ "--order": index } as CSSProperties}>
          <path className="line line-front" pathLength={1} d={frontPath(y)} />
          <path className="line line-back" pathLength={1} d={backPath(y)} />
          <path className="pulse" pathLength={1} d={frontPath(y)} />
          <path className="pulse pulse-back" pathLength={1} d={backPath(y)} />
        </g>
      ))}

      {clients.map((label, index) => (
        <g key={label} className="map-node node-front">
          <rect x="4" y={rows[index]} width="126" height="50" rx="8" />
          <text x="67" y={rows[index] + 31}>{label}</text>
        </g>
      ))}

      <g className="map-node node-core">
        <rect x="184" y="120" width="112" height="140" rx="10" />
        <text x="240" y="172">.NET</text>
        <text x="240" y="196">Web API</text>
        <text x="240" y="232" className="core-note">Rules</text>
      </g>

      {services.map((label, index) => (
        <g key={label} className="map-node node-back">
          <rect x="350" y={rows[index]} width="126" height="50" rx="8" />
          <text x="413" y={rows[index] + 31}>{label}</text>
        </g>
      ))}
    </svg>
  );
}
