import { SystemMap } from "./SystemMap";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="hero-role">Head of Development &amp; Programming Department</p>
          <h1>Building government digital systems, smart dashboards and AI‑integrated solutions</h1>
          <p className="hero-lead">
            Full-stack software engineer specialized in .NET, Angular, React and Flutter. Developed
            and delivered 12+ software projects for Minya Governorate, from ERP systems and workflow
            automation to mobile and GIS-related platforms.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View projects
            </a>
            <a className="btn btn-quiet" href="#erpgeneric">
              Explore ERPGeneric
            </a>
          </div>
          <p className="hero-place">Advanced Geospatial Intelligence Complex, Minya Governorate</p>
        </div>
        <SystemMap />
      </div>
    </section>
  );
}
