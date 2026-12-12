import type { Skill } from "../types";
import { Reveal } from "./Reveal";

export function Skills({ skills }: { skills: Skill[] }) {
  return (
    <div className="skills">
      {skills.map((skill, index) => (
        <Reveal key={skill.id} order={index % 2} className="skill">
          <h3>{skill.title}</h3>
          <p>{skill.items.join(", ")}</p>
        </Reveal>
      ))}
    </div>
  );
}
