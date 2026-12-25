import { FiArrowRight, FiArrowUpRight, FiMinus, FiPlus } from "react-icons/fi";
import {
  courseProjects,
  courses,
  featuredCourses,
  getCoursesByYear,
  studyYears,
} from "../data/courses";
import { profile } from "../data/profile";
import { projectRecords } from "../data/projectRecords";

const theses = [
  { label: "Master’s thesis", id: "master-thesis-kgqa" },
  { label: "Bachelor’s thesis", id: "bachelor" },
];

function CourseList({ entries, highlights = false }) {
  return (
    <ul className="education-list">
      {entries.map((course) => (
        <li key={course.code}>
          <div className="education-code">
            {course.code}
            {highlights && <span>Year {course.year}</span>}
          </div>
          <div>
            <p>
              {course.name}
              {course.optional && <em> (elective)</em>}
            </p>
            {highlights && <p className="education-note">{course.featuredNote}</p>}
            {courseProjects[course.code]?.map(({ id, title, label }) => (
              <a key={id} className="education-project" href={`#project-${id}`}>
                <span className="education-project-label">{label}</span>
                <span className="education-project-title">{title} <FiArrowRight aria-hidden="true" /></span>
              </a>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

function CourseSummary({ children }) {
  return (
    <summary>
      {children}
      <FiPlus aria-hidden="true" />
      <FiMinus aria-hidden="true" />
    </summary>
  );
}

export default function Coursework() {
  const { institution, degree, programme, period } = profile.education;

  return (
    <section
      id="courses-carousel"
      tabIndex={-1}
      aria-labelledby="coursework-title"
      className="experience-row section-shell"
    >
      <h2 className="editorial-title" id="coursework-title">Education<span>.</span></h2>
      <div>
        <div className="experience-heading">
          <h3>{institution}</h3>
          <span>{period}</span>
        </div>
        <p className="experience-focus">{degree}</p>
        <p className="experience-scope" lang="sv">{programme}</p>
        <div className="education-theses">
          {theses.map(({ label, id }) => (
            <a key={id} href={`#/work/${id}`}>
              <span>{label}</span>
              <strong>{projectRecords.find((project) => project.id === id).title}</strong>
              <FiArrowRight aria-hidden="true" />
            </a>
          ))}
        </div>
        <details className="education-disclosure">
          <CourseSummary>Course highlights</CourseSummary>
          <CourseList entries={featuredCourses} highlights />
        </details>
        <details id="courses" tabIndex={-1} className="education-disclosure">
          <CourseSummary>All {courses.length} completed courses</CourseSummary>
          {studyYears.map((year) => (
            <section
              key={year}
              id={`courses-year-${year}`}
              tabIndex={-1}
              aria-labelledby={`courses-year-${year}-title`}
              className="education-year"
            >
              <div className="experience-heading">
                <h4 id={`courses-year-${year}-title`}>Year {year}</h4>
                <a
                  className="experience-link"
                  href={`https://www.kth.se/student/kurser/program/CDATE/20212/arskurs${year}?l=en`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on KTH <FiArrowUpRight aria-hidden="true" />
                </a>
              </div>
              <CourseList entries={getCoursesByYear(year)} />
            </section>
          ))}
        </details>
      </div>
    </section>
  );
}
