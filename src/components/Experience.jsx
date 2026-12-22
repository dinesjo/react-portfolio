import { FiArrowRight } from "react-icons/fi";
import { profile } from "../data/profile";
import { projectRecords } from "../data/projectRecords";
import Coursework from "./Coursework";
import "./Experience.css";

const professionalProjects = projectRecords.filter(
  (project) => project.context === "Professional" && project.organization,
);
const organizations = [...new Set(professionalProjects.map((project) => project.organization))];

function ProjectHistory({ organization }) {
  const projects = professionalProjects.filter((project) => project.organization === organization);

  return (
    <div className="experience-previous">
      <h3>{organization}</h3>
      <ul>
        {projects.map((project) => (
          <li key={project.id} className="experience-heading">
            <a
              className="experience-link"
              href={project.caseStudy ? `#/work/${project.id}` : `#project-${project.id}`}
            >
              {project.title} <FiArrowRight aria-hidden="true" />
            </a>
            <span>{project.date.replace(" - ", " – ")}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Experience() {
  const { employment, about } = profile;

  return (
    <>
      <section
        id="experience"
        tabIndex={-1}
        aria-labelledby="experience-title"
        className="experience-row section-shell"
      >
        <h2 className="editorial-title" id="experience-title">Experience<span>.</span></h2>
        <div>
          <div className="experience-heading">
            <h3>{employment.employer}</h3>
            <span>Current</span>
          </div>
          <p className="experience-focus">{employment.focusAreas.join(" · ")}</p>
          <p className="experience-scope">{employment.scope}</p>

          {organizations.map((organization) => (
            <ProjectHistory key={organization} organization={organization} />
          ))}
        </div>
      </section>

      <Coursework />

      <section
        id="about"
        tabIndex={-1}
        aria-labelledby="about-title"
        className="experience-row section-shell"
      >
        <h2 className="editorial-title" id="about-title">About<span>.</span></h2>
        <p className="experience-bio">{about}</p>
      </section>
    </>
  );
}
