import { useEffect, useState } from "react";
import type { Project, Skill } from "../types";

type PortfolioState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; projects: Project[]; skills: Skill[] };

async function fetchJson<T>(file: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(`${import.meta.env.BASE_URL}${file}`, { signal });
  if (!response.ok) throw new Error(`Failed to fetch ${file}.`);
  return response.json();
}

export function usePortfolioData() {
  const [state, setState] = useState<PortfolioState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    Promise.all([
      fetchJson<Project[]>("projects.json", signal),
      fetchJson<Skill[]>("skills.json", signal),
    ])
      .then(([projects, skills]) => {
        if (!signal.aborted) setState({ status: "ready", projects, skills });
      })
      .catch((error) => {
        if (signal.aborted) return;
        console.error("Error fetching portfolio data:", error);
        setState({ status: "error" });
      });

    return () => controller.abort();
  }, [attempt]);

  const retry = () => {
    setState({ status: "loading" });
    setAttempt((current) => current + 1);
  };

  return { state, retry };
}
