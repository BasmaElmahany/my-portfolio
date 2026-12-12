import { useState } from "react";
import "./App.css";
import { Contact } from "./components/Contact";
import { ErpShowcase } from "./components/erp/ErpShowcase";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { ProjectModal } from "./components/ProjectModal";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { usePortfolioData } from "./hooks/usePortfolioData";
import type { Project } from "./types";

function App() {
  const { state, retry } = usePortfolioData();
  const [selected, setSelected] = useState<Project | null>(null);

  const featured =
    state.status === "ready" ? state.projects.find((project) => project.featured) : undefined;

  const fallback =
    state.status === "error" ? (
      <div className="load-error" role="alert">
        <p>This section didn’t load. Check your connection and try again.</p>
        <button type="button" className="btn btn-quiet" onClick={retry}>
          Try again
        </button>
      </div>
    ) : (
      <p className="loading">Loading…</p>
    );

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />

      <main id="main">
        <Hero />
        <ErpShowcase onOpen={featured && (() => setSelected(featured))} />

        <section className="section" id="projects">
          <div className="wrap">
            <div className="section-heading">
              <h2>Projects</h2>
              <p>
                Each case study covers the problem, the backend, the frontend and the business rules.
              </p>
            </div>
            {state.status === "ready" ? (
              <Projects projects={state.projects} onOpen={setSelected} />
            ) : (
              fallback
            )}
          </div>
        </section>

        <section className="section section-tint" id="skills">
          <div className="wrap">
            <div className="section-heading">
              <h2>Core skills</h2>
            </div>
            {state.status === "ready" ? <Skills skills={state.skills} /> : fallback}
          </div>
        </section>

        <Contact />
      </main>

      {selected && (
        <ProjectModal key={selected.id} project={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}

export default App;
