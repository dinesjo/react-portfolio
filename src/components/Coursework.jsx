import { FiArrowRight, FiArrowUpRight, FiMinus, FiPlus } from "react-icons/fi";
import {
  courseRelatedWork,
  courses,
  featuredCourses,
  getCoursesByYear,
  studyYears,
} from "../data/courses";
import { profile } from "../data/profile";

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
            {courseRelatedWork[course.code]?.map((related) => (
              <div key={related.id}>
                {highlights && <p className="education-note">{related.note}</p>}
                <a className="experience-link" href={`#project-${related.id}`}>
                  {related.title} <FiArrowRight aria-hidden="true" />
                </a>
              </div>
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
          <a className="experience-link" href="#/work/master-thesis-kgqa">
            Master’s thesis <FiArrowRight aria-hidden="true" />
          </a>
          <a className="experience-link" href="#/work/bachelor">
            Bachelor’s thesis <FiArrowRight aria-hidden="true" />
          </a>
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
