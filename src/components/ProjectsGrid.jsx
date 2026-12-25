import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiPlus } from "react-icons/fi";
import { featuredProjects, projects } from "../data/projects";
import { archiveHref, projectContexts } from "../utils/portfolioNavigation";
import { compareProjectRecency } from "../utils/projectOrdering";
import ProjectImageFrame from "./ProjectImageFrame";
import "./Projects.css";

const orderedProjects = [
  ...featuredProjects,
  ...projects.filter((project) => project.priority === 2).sort(compareProjectRecency),
  ...projects.filter((project) => project.priority === 3),
];

function ProjectActions({ project, filter }) {
  const { id, title, links, caseStudy } = project;
  const from = filter ? `?filter=${filter}` : "";
  function rememberProject(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // Restore the exact triggering project on browser Back, including an open archive row.
    history.replaceState({ ...history.state, returnTo: `project-${id}` }, "");
  }
  return (
    <div className="project-actions">
      {caseStudy && <a className="text-link" href={`#/work/${id}${from}`} onClick={rememberProject}
        aria-label={`Read case study for ${title}`}>Read case study <FiArrowRight aria-hidden="true" /></a>}
      {links.live && <a className="text-link" href={links.live} target="_blank" rel="noopener noreferrer">
        {links.liveText || "Try it"}<span className="sr-only"> — {title}</span> <FiArrowUpRight aria-hidden="true" /></a>}
      {links.github && <a className="text-link" href={links.github} target="_blank" rel="noopener noreferrer">
        Source code<span className="sr-only"> for {title}</span> <FiArrowUpRight aria-hidden="true" /></a>}
    </div>
  );
}

export function SelectedWork() {
  return (
    <section className="section-shell selected" id="featured" tabIndex={-1} aria-labelledby="work-heading">
      <header className="work-heading">
        <h2 className="editorial-title" id="work-heading">Selected work<span>.</span></h2>
        <a className="text-link" href={archiveHref()}>All projects <FiArrowUpRight aria-hidden="true" /></a>
      </header>
      <div className="work-pairs">
        {featuredProjects.map((project) => (
          <article tabIndex={-1} key={project.id} id={`project-${project.id}`} aria-labelledby={`title-${project.id}`}>
            <ProjectImageFrame project={project} frameClassName="work-art"
              imageClassName="block h-full w-full object-cover"
              imageSizes="(min-width: 1440px) 605px, (min-width: 760px) 46vw, calc(100vw - 40px)" />
            <p className="work-meta">{project.caseStudy.role}
              {project.isPrivate && " · Private"}</p>
            <h3 id={`title-${project.id}`}>{project.title}</h3>
            <p className="work-summary">{project.featuredDescription}</p>
            <p className="work-stack">{project.technologies.slice(0, 3).join(" · ")}</p>
            <ProjectActions project={project} />
          </article>
        ))}
      </div>
      <a className="archive-entry" href={archiveHref()}>
        Explore all {projects.length} projects <FiArrowRight aria-hidden="true" />
      </a>
    </section>
  );
}

function ProjectRow({ project, filter }) {
  return (
    <details className="archive-row" id={`project-${project.id}`} tabIndex={-1}>
      <summary>
        <span className="archive-kind">{project.context}</span>
        <h2>{project.title}</h2>
        <span className="archive-date">{project.date.replace(" - ", " – ")}</span>
        <FiPlus aria-hidden="true" />
      </summary>
      <div className="archive-body">
        <ProjectImageFrame project={project} frameClassName="work-art"
          imageClassName="block h-full w-full object-cover" imageSizes="(min-width: 760px) 350px, 90vw" />
        <div>
          {project.isPrivate && <p className="archive-status">Private project</p>}
          {project.isDecommissioned && <p className="archive-status">Decommissioned</p>}
          <p>{project.description}</p>
          {project.statusNote && <p>{project.statusNote}</p>}
          <p className="archive-stack">{project.technologies.join(" · ")}</p>
          <ProjectActions project={project} filter={filter} />
        </div>
      </div>
    </details>
  );
}

export function ProjectArchive({ filter }) {
  const visible = orderedProjects.filter((item) => filter === "All" || item.context === filter);
  return (
    <section className="section-shell archive" id="projects" tabIndex={-1} aria-labelledby="archive-title">
      <a className="text-link" href="#featured"><FiArrowLeft aria-hidden="true" /> Selected work</a>
      <h1 className="editorial-title" id="archive-title">All projects<span>.</span></h1>
      <nav aria-label="Filter projects" className="archive-filters">
        {projectContexts.map((name) => (
          <a key={name} href={archiveHref(name)} aria-current={name === filter ? "page" : undefined}>{name}</a>
        ))}
        <span role="status">{visible.length} projects</span>
      </nav>
      {visible.map((project) => <ProjectRow key={project.id} project={project} filter={filter} />)}
      <a className="archive-entry" href="#contact">Get in touch <FiArrowUpRight aria-hidden="true" /></a>
    </section>
  );
}
