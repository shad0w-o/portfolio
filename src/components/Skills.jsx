import { skillGroups } from "../data/skills.js";
import styles from "../styles/Skills.module.css";

export default function Skills() {
  return (
    <section>
      <h2>Tools I use</h2>
      <dl className={styles.groups}>
        {skillGroups.map(({ label, skills }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
