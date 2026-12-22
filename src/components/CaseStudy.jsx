import { FaGithub } from "react-icons/fa";
import {
  FiArrowLeft, FiArrowRight, FiArrowUpRight, FiCheckCircle, FiDatabase,
  FiEdit3, FiFileText, FiLock, FiMic, FiMonitor, FiServer, FiUserCheck,
} from "react-icons/fi";
import ProjectImageFrame from "./ProjectImageFrame";
import "./CaseStudy.css";

function StudyLinks({ links }) {
  if (!links.live && !links.github) return null;
  return (
    <div className="study-actions">
      {links.live && (
        <a href={links.live} target="_blank" rel="noopener noreferrer">
          {links.liveText || "Try the app"} <FiArrowUpRight aria-hidden="true" />
        </a>
      )}
      {links.github && (
        <a href={links.github} target="_blank" rel="noopener noreferrer">
          <FaGithub aria-hidden="true" /> View source
        </a>
      )}
    </div>
  );
}

function StudyHeader({ project }) {
  const { caseStudy: study } = project;
  return (
    <header className="study-intro">
      <div className="study-heading">
        <h1 id="detail-title" tabIndex={-1}>{project.title}</h1>
        <p>{study.subtitle}</p>
        <StudyLinks links={project.links} />
      </div>
      <figure>
        <ProjectImageFrame
          project={project}
          displayImageSrc={project.imageFull}
          frameClassName="study-image"
          imageClassName="block h-auto w-full"
          imageSizes="(min-width: 1440px) 680px, (min-width: 960px) 50vw, calc(100vw - 32px)"
        />
        <figcaption>{study.imageCaption}</figcaption>
      </figure>
      <dl className="study-facts">
        <div><dt>Role</dt><dd>{study.role}</dd></div>
        <div><dt>Period</dt><dd>{project.date}</dd></div>
        <div><dt>Tools</dt><dd>{project.technologies.join(" · ")}</dd></div>
      </dl>
    </header>
  );
}

const workflowIcons = [FiMic, FiFileText, FiEdit3, FiCheckCircle];

function DiaryWorkflow({ steps }) {
  return (
    <ol className="study-flow">
      {steps.map((text, index) => {
        const Icon = workflowIcons[index];
        return (
          <li key={text}>
            {Icon && <Icon aria-hidden="true" />}
            {text}
          </li>
        );
      })}
    </ol>
  );
}

function Architecture() {
  // Direct browser sign-in and API-backed data requests take different paths.
  return (
    <div className="study-architecture" aria-hidden="true">
      <div><FiMonitor />Blazor</div>
      <FiArrowRight />
      <div><FiLock />Supabase Auth</div>
      <FiArrowRight />
      <div><FiUserCheck />Session</div>
      <div><FiMonitor />Blazor</div>
      <FiArrowRight />
      <div><FiServer />ASP.NET API</div>
      <FiArrowRight />
      <div><FiDatabase />Supabase</div>
    </div>
  );
}

function CommandExample({ command }) {
  return (
    <div className="study-command" aria-hidden="true">
      {[...command].map((key, index) => <kbd key={index}>{key}</kbd>)}
      <FiArrowRight />
      <span>Change inner word</span>
    </div>
  );
}

function Benchmark({ rows, caption }) {
  return (
    <table className="study-benchmark">
      <caption>{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Approach</th>
          <th scope="col">Verdict accuracy</th>
          <th scope="col">Median response time</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.approach}>
            <th scope="row">{row.approach}</th>
            <td>
              {row.accuracy}
              <span className="study-meter" aria-hidden="true">
                <span style={{ width: row.accuracy }} />
              </span>
            </td>
            <td>{row.medianLatency}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function StudySection({ section }) {
  return (
    <section className="study-chapter">
      <h2>{section.title}</h2>
      <div>
        {section.command && <CommandExample command={section.command} />}
        {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {section.workflow ? <DiaryWorkflow steps={section.points} /> : section.points && (
          <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>
        )}
        {section.comparison && <Benchmark rows={section.comparison} caption={section.comparisonCaption} />}
        {section.architecture && <Architecture />}
      </div>
    </section>
  );
}

export default function CaseStudy({ project, nextProject, backHref, backLabel, allHref }) {
  const { result, sections } = project.caseStudy;
  return (
    <article className="study-page section-shell" aria-labelledby="detail-title">
      <a href={backHref} className="study-link"><FiArrowLeft aria-hidden="true" /> {backLabel}</a>
      <StudyHeader project={project} />
      {result && (
        <div className="study-result">
          <strong>{result.value}</strong>
          <div>
            <b>{result.label}</b>
            <p>{result.context}</p>
          </div>
        </div>
      )}
      {sections.map((section) => <StudySection key={section.title} section={section} />)}
      <footer className="study-end">
        <a href={allHref} className="study-link"><FiArrowLeft aria-hidden="true" /> All projects</a>
        {nextProject && (
          <a href={`#/work/${nextProject.id}`} className="study-link">
            <span>Next case study<strong>{nextProject.title}</strong></span>
            <FiArrowRight aria-hidden="true" />
          </a>
        )}
      </footer>
    </article>
  );
}
