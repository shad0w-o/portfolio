import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section>
      <h2>Selected work</h2>
      {projects.map(({ name, line, live, github }) => (
        <article key={name}>
          <div className="project-heading">
            <h3>{name}</h3>
            <a target="_blank" rel="noopener noreferrer" href={live} aria-label={`${name} live demo`}>live</a>
            <a target="_blank" rel="noopener noreferrer" href={github} aria-label={`${name} source on GitHub`}>github</a>
          </div>
          <p>{line}</p>
        </article>
      ))}
    </section>
  );
}
