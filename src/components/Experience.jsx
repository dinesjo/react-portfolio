import { FiArrowRight } from "react-icons/fi";
import { profile } from "../data/profile";
import { projectRecords } from "../data/projectRecords";
import Coursework from "./Coursework";
import "./Experience.css";

function EmployerHistory({ employer, roles }) {
  const projects = projectRecords.filter((project) => project.organization === employer);

  return (
    <div className="experience-previous">
      <h3>{employer}</h3>
      <ul className="experience-roles">
        {roles.map(({ title, period, description }) => (
          <li key={title}>
            <div className="experience-heading">
              <h4>{title}</h4>
              <span>{period}</span>
            </div>
            <p className="experience-scope">{description}</p>
          </li>
        ))}
      </ul>
      <div className="experience-projects">
        <span>Projects at {employer}</span>
        {projects.map((project) => (
          <a key={project.id}
            className="experience-link"
            href={project.caseStudy ? `#/work/${project.id}` : `#project-${project.id}`}
          >
            {project.title} <FiArrowRight aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  const { employment, role, previousEmployers, about, interests } = profile;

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
            <span>{employment.start} – Present</span>
          </div>
          <p className="experience-focus">{role}</p>
          <p className="experience-scope">{employment.dailyWork}</p>
          <p className="experience-scope">{employment.scope}</p>

          {previousEmployers.map(({ employer, roles }) => (
            <EmployerHistory key={employer} employer={employer} roles={roles} />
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
        <div className="experience-bio">
          <p>{about}</p>
          <p>{interests}</p>
        </div>
      </section>
    </>
  );
}
