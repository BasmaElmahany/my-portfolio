export type LayerKind = "frontend" | "backend" | "rule" | "data" | "service";

export type FlowNode = {
  kind: LayerKind;
  label: string;
  note: string;
};

/** One titled part of a case study. Text may contain `code` in backticks. */
export type CaseBlock = {
  title: string;
  text?: string;
  points?: string[];
  tags?: string[];
  table?: { head: string[]; rows: string[][] };
};

export type Project = {
  id: number;
  title: string;
  type: string;
  period?: string;
  category: string;
  featured?: boolean;
  summary: string;
  details: string;
  features: string[];
  technologies: string[];
  link?: string;
  linkLabel?: string;
  groups: string[];
  stack: { frontend: string[]; backend: string[] };
  problem: string;
  flow: FlowNode[];
  backend: CaseBlock[];
  frontend: CaseBlock[];
  rules: CaseBlock[];
};

export type Skill = {
  id: number;
  title: string;
  items: string[];
};
