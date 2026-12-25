import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiPlus } from "react-icons/fi";
import { LuBriefcase, LuGraduationCap, LuLayoutGrid, LuUser } from "react-icons/lu";
import { archivePreviews, featuredProjects, projects } from "../data/projects";
import { archiveHref, projectContexts } from "../utils/portfolioNavigation";
import { compareProjectRecency } from "../utils/projectOrdering";
import ProjectImageFrame, { ProjectThumbnail } from "./ProjectImageFrame";
import "./Projects.css";

const orderedProjects = [
  ...featuredProjects,
  ...projects.filter((project) => project.priority === 2).sort(compareProjectRecency),
  ...projects.filter((project) => project.priority === 3),
];

const contextIcons = {
  All: LuLayoutGrid,
  Professional: LuBriefcase,
  Personal: LuUser,
  Academic: LuGraduationCap,
};

function ContextIcon({ name }) {
  const Icon = contextIcons[name];
  return Icon ? <Icon className="context-icon" aria-hidden="true" /> : null;
}

function projectsIn(filter) {
  return filter === "All" ? orderedProjects : orderedProjects.filter((item) => item.context === filter);
}

function stackPreview(project) {
  return project.technologies.slice(0, 3).join(" · ");
}

// On Back, return to the exact preview link or reopen the originating project.
function rememberOrigin(event, returnTo = event.currentTarget.id) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  history.replaceState({ ...history.state, returnTo }, "");
}

function ProjectActions({ project, filter }) {
  const { id, title, links, caseStudy } = project;
  const from = filter ? `?filter=${filter}` : "";
  return (
    <div className="project-actions">
      {caseStudy && <a className="text-link" href={`#/work/${id}${from}`} onClick={(event) => rememberOrigin(event, `project-${id}`)}
        aria-label={`Read case study for ${title}`}>Read case study <FiArrowRight aria-hidden="true" /></a>}
      {links.live && <a className="text-link" href={links.live} target="_blank" rel="noopener noreferrer">
        {links.liveText || "Try it"}<span className="sr-only"> — {title}</span> <FiArrowUpRight aria-hidden="true" /></a>}
      {links.github && <a className="text-link" href={links.github} target="_blank" rel="noopener noreferrer">
        Source code<span className="sr-only"> for {title}</span> <FiArrowUpRight aria-hidden="true" /></a>}
    </div>
  );
}

export function ArchivePreview() {
  return (
    <section className="archive-preview section-shell" aria-labelledby="archive-heading">
      <div>
        <h2 className="editorial-title" id="archive-heading">Project archive<span>.</span></h2>
        <a id="browse-all" className="solid-link" href={archiveHref()} onClick={rememberOrigin}>
          Browse all {projects.length} projects <FiArrowRight aria-hidden="true" />
        </a>
        <nav className="archive-shortcuts" aria-label="Browse projects by context">
          {projectContexts.filter((name) => name !== "All").map((name) => (
            <a key={name} id={`browse-${name}`} href={archiveHref(name)} onClick={rememberOrigin}>
              <ContextIcon name={name} />
              <span>{name}</span>
              <strong>{projectsIn(name).length}<span className="sr-only"> projects</span></strong>
              <FiArrowRight aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
      <ul className="archive-gallery" aria-label="More projects">
        {archivePreviews.map((project) => (
          <li key={project.id}>
            <a id={`preview-${project.id}`} href={archiveHref("All", project.id)} onClick={rememberOrigin}>
              <span className="archive-thumbnail"><ProjectThumbnail project={project} /></span>
              <span>
                <span className="preview-title">{project.title}</span>
                <span className="sr-only">, {project.context} project, </span>
                <small title={`${project.context} project`}>
                  <ContextIcon name={project.context} />{stackPreview(project)}
                </small>
              </span>
              <FiArrowRight aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SelectedWork() {
  return (
    <section className="section-shell selected" id="featured" tabIndex={-1} aria-labelledby="work-heading">
      <header className="work-heading">
        <h2 className="editorial-title" id="work-heading">Selected work<span>.</span></h2>
        <a className="text-link" id="all-work" href={archiveHref()} onClick={rememberOrigin}>
          All {projects.length} projects <FiArrowUpRight aria-hidden="true" />
        </a>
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
            <p className="work-stack">{stackPreview(project)}</p>
            <ProjectActions project={project} />
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectRow({ project, filter }) {
  return (
    <details className="archive-row" id={`project-${project.id}`} tabIndex={-1}>
      <summary>
        <span className="archive-meta">
          <span className="archive-kind"><ContextIcon name={project.context} />{project.context}</span>
          <span className="archive-date">{project.date.replace(" - ", " – ")}</span>
        </span>
        <h2>{project.title}</h2>
        <span className="archive-tools">{stackPreview(project)}</span>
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
  const visible = projectsIn(filter);
  return (
    <section className="section-shell archive" id="projects" tabIndex={-1} aria-labelledby="archive-title">
      <a className="text-link" href="#featured"><FiArrowLeft aria-hidden="true" /> Selected work</a>
      <h1 className="editorial-title" id="archive-title">Project archive<span>.</span></h1>
      <nav aria-label="Filter projects" className="archive-filters">
        {projectContexts.map((name) => (
          <a key={name} href={archiveHref(name)} aria-current={name === filter ? "page" : undefined}>
            <ContextIcon name={name} />{name}
          </a>
        ))}
        <span role="status">
          {visible.length} {filter !== "All" && `${filter.toLowerCase()} `}{visible.length === 1 ? "project" : "projects"}
        </span>
      </nav>
      {visible.map((project) => <ProjectRow key={project.id} project={project} filter={filter} />)}
      <a className="archive-entry" href="#contact">Get in touch <FiArrowUpRight aria-hidden="true" /></a>
    </section>
  );
}
