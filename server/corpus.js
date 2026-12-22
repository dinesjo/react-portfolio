import { courseRelatedWork, courses, studyYears } from "../src/data/courses.js";
import { profile } from "../src/data/profile.js";
import { projectRecords } from "../src/data/projectRecords.js";

function joinList(items) {
  return items?.length ? items.join(", ") : "Not specified";
}

function projectLifecycle(project) {
  if (project.isDecommissioned) return "decommissioned";
  if (/present/i.test(project.date)) return "ongoing";
  return "completed or historical";
}

function publicProjectLinks(project) {
  return Object.entries(project.links ?? {})
    .filter(([key, value]) => (key === "live" || key === "github") && value)
    .map(([key, value]) => `${key === "live" ? project.links.liveText || "Try the app" : "Source code"}: ${value}`);
}

function buildProfileChunk() {
  return {
    id: "profile:linus-dinesjo",
    title: profile.name,
    type: "profile",
    href: "#home",
    keywords: [
      profile.name,
      profile.role,
      profile.location,
      "KTH",
      "computer science",
      "graduate",
      "graduation",
      profile.employment.employer,
      ...profile.employment.focusAreas,
      ...profile.previousEmployers.flatMap(({ employer, roles }) => [employer, ...roles.map(({ title }) => title)]),
      "master's thesis",
      "contact",
      "email",
      "GitHub",
      "LinkedIn",
    ],
    text: [
      `Name: ${profile.name}.`,
      `Current job title: ${profile.role} at ${profile.employment.employer} since ${profile.employment.start}.`,
      `Headline: ${profile.headline}`,
      `Public summary: ${profile.summary}`,
      `About: ${profile.about} ${profile.interests}`,
      `Degree: ${profile.education.degree} (${profile.education.programme}), ${profile.education.period}.`,
      `Education: graduated from ${profile.education.institution} in ${profile.education.graduation.toLowerCase()}. All listed KTH courses are ${profile.education.courseworkStatus}; individual grades are not published.`,
      `Current employer: ${profile.employment.employer}. Current work: ${joinList(profile.employment.focusAreas)}.`,
      `Current work context: ${profile.employment.description}`,
      `Current work scope: ${profile.employment.scope}`,
      `Day-to-day work at ${profile.employment.employer}: ${profile.employment.dailyWork}`,
      ...profile.previousEmployers.flatMap(({ employer, roles }) =>
        roles.map(({ title, period, description }) =>
          `Previous role at ${employer}: ${title} (${period}). ${description}`)),
      `Location: ${profile.location}.`,
      `Public contact: ${profile.contact.email}; GitHub ${profile.contact.github}; LinkedIn ${profile.contact.linkedin}.`,
    ].join("\n"),
  };
}

function buildProjectChunk(project) {
  const links = publicProjectLinks(project);
  const visibility = project.isPrivate
    ? "private project with only this public summary available"
    : "publicly described project";

  return {
    id: `project:${project.id}`,
    title: project.title,
    type: "project",
    href: `#project-${project.id}`,
    keywords: [
      project.id,
      project.title,
      project.category,
      project.context,
      ...project.technologies,
      ...project.methods,
      ...(project.isPrivate ? ["private", "work"] : []),
      ...(projectLifecycle(project) === "ongoing" ? ["current", "ongoing"] : []),
    ],
    text: [
      `Project: ${project.title}.`,
      project.organization ? `Organization: ${project.organization}.` : "",
      `Context: ${project.context}. Category: ${project.category}. Dates: ${project.date}.`,
      `Lifecycle: ${projectLifecycle(project)}. Visibility: ${visibility}.`,
      `Summary: ${project.description}`,
      project.featuredDescription ? `Additional published summary: ${project.featuredDescription}` : "",
      `Technologies: ${joinList(project.technologies)}.`,
      `Methods and focus areas: ${joinList(project.methods)}.`,
      project.highlights?.length
        ? `Published highlights: ${project.highlights.join("; ")}.`
        : "",
      project.statusNote ? `Status note: ${project.statusNote}` : "",
      project.caseStudy ? [
        `Case study overview: ${project.caseStudy.subtitle}`,
        `Case study role: ${project.caseStudy.role}.`,
        project.caseStudy.result ? `Published result: ${project.caseStudy.result.value}; ${project.caseStudy.result.label}; ${project.caseStudy.result.context}.` : "",
        ...project.caseStudy.sections.flatMap((section) => [
          `${section.title}: ${(section.paragraphs || []).join(" ")}`,
          ...(section.points || []),
          section.comparisonCaption ? `Benchmark scope: ${section.comparisonCaption}.` : "",
          ...(section.comparison || []).map((row) =>
            `${row.approach}: verdict accuracy ${row.accuracy}; median end-to-end response time ${row.medianLatency}.`
          ),
        ]),
      ].filter(Boolean).join("\n") : "",
      links.length ? `Public links: ${links.join("; ")}.` : "",
      project.isPrivate
        ? "Boundary: do not infer confidential responsibilities or implementation details beyond this published text."
        : "",
    ]
      .filter(Boolean)
      .join("\n"),
  };
}

function buildCourseChunk(year) {
  const yearCourses = courses.filter((course) => course.year === year);
  const courseLines = yearCourses.map((course) => {
    const details = [
      course.optional ? "elective" : "",
      course.featuredNote ? `highlighted coursework, position ${course.featuredOrder}` : "",
      course.featuredNote ? `portfolio note: ${course.featuredNote}` : "",
      ...(courseRelatedWork[course.code] ?? []).map((related) =>
        `published related work: ${related.title} (#project-${related.id}); connection: ${related.note}`
      ),
    ].filter(Boolean);
    return `- ${course.code}: ${course.name}${details.length ? ` (${details.join("; ")})` : ""}`;
  });

  return {
    id: `courses:year-${year}`,
    title: `KTH coursework — study year ${year}`,
    type: "course",
    href: `#courses-year-${year}`,
    keywords: [
      "KTH",
      "course",
      "courses",
      "coursework",
      "education",
      `study year ${year}`,
      ...yearCourses.flatMap((course) => [
        course.code,
        course.name,
        course.featuredNote ?? "",
      ]),
    ].filter(Boolean),
    text: [
      `KTH computer science coursework for study year ${year}.`,
      `Status: all listed courses in this study year are ${profile.education.courseworkStatus}. Linus graduated from KTH in ${profile.education.graduation.toLowerCase()}. Individual grades are not published.`,
      ...courseLines,
    ].join("\n"),
  };
}

export const portfolioChunks = [
  buildProfileChunk(),
  ...projectRecords.map(buildProjectChunk),
  ...studyYears.map(buildCourseChunk),
];

export const corpusStats = {
  sourceCount: portfolioChunks.length,
  projectCount: projectRecords.length,
  courseCount: courses.length,
  lastUpdated: profile.education.recordUpdated,
};
