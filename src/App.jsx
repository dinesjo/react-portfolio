import { lazy, Suspense, useEffect, useLayoutEffect, useState, useSyncExternalStore } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import { SelectedWork, ArchivePreview, ProjectArchive } from "./components/ProjectsGrid";
import CaseStudy from "./components/CaseStudy";
import { featuredProjects, projects } from "./data/projects";
import { archiveHref, getPortfolioView, openDisclosuresForTarget } from "./utils/portfolioNavigation";

const PortfolioAssistant = lazy(() => import("./components/PortfolioAssistant"));
const caseProjects = [
  ...featuredProjects,
  ...projects.filter((project) => project.caseStudy && !featuredProjects.includes(project)),
];

function subscribeToHash(callback) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function getHash() {
  return window.location.hash;
}

function usePortfolioLocation() {
  const hash = useSyncExternalStore(subscribeToHash, getHash);

  const view = getPortfolioView(hash, featuredProjects);
  const detail = view.type === "case-study";
  const project = detail && caseProjects.find((item) => item.id === view.id);
  const targetId = detail ? "detail-title"
    : view.type === "archive" ? (view.id ? `project-${view.id}` : "projects")
    : view.type === "assistant" ? "assistant-page" : view.id;
  const title = detail ? project?.title || "Case study not found"
    : view.type === "archive" ? `${view.filter} projects`
    : view.type === "assistant" ? "Portfolio Q&A" : "";

  useLayoutEffect(() => {
    document.title = title ? `${title} | Linus Dinesjö` : "Linus Dinesjö | Computer Science Portfolio";
    // Let the browser restore a normal homepage load. For fragment routes the
    // target may have just mounted, or be inside the closed course record.
    if (!hash && !window.history.state?.returnTo) return;
    const target = document.getElementById(window.history.state?.returnTo || targetId)
      || document.getElementById("projects") || document.getElementById("home");
    if (!target) return;
    openDisclosuresForTarget(target);
    if (target.id === "detail-title" || target.id === "projects" || target.id === "assistant-page") {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else {
      target.scrollIntoView({ block: "start", behavior: "instant" });
    }
    // Changing a filter should leave keyboard focus on the active control.
    if (!document.activeElement?.closest(".archive-filters")) target.focus({ preventScroll: true });
  }, [hash, targetId, title]);
  return { view, project };
}

export default function App() {
  const { view, project } = usePortfolioLocation();
  const fromArchive = view.fromArchive || project?.priority !== 1;
  const [visitedAsk, setVisitedAsk] = useState(false);
  const asking = view.type === "assistant";
  useEffect(() => {
    if (asking) setVisitedAsk(true);
  }, [asking]);

  return (
    <>
      <a className="skip" href="#main" onClick={(event) => {
        event.preventDefault();
        document.getElementById("main").focus();
      }}>Skip to content</a>
      <Navbar page={view.type} />
      <main id="main" tabIndex={-1}>
        {view.type === "home" && <>
          <Hero />
          <SelectedWork />
          <ArchivePreview />
          <Experience />
          <Contact />
        </>}
        {view.type === "archive" && <ProjectArchive filter={view.filter} />}
        {view.type === "case-study" && (project ? (
          <CaseStudy key={project.id} project={project}
            backLabel={fromArchive ? "Back to projects" : "Back to selected work"}
            backHref={fromArchive ? archiveHref(view.filter, project.id) : `#project-${project.id}`}
            allHref={archiveHref()}
            nextProject={caseProjects[(caseProjects.indexOf(project) + 1) % caseProjects.length]}
          />
        ) : (
          <section className="section-shell py-16">
            <h1 className="editorial-title" id="detail-title" tabIndex={-1}>Case study not found.</h1>
            <a className="text-link" href={archiveHref()}>Browse all projects</a>
          </section>
        ))}
        {/* Keep the transcript when following a citation. No chat bundle or
            provider health request until a visitor opens the legacy link. */}
        {(asking || visitedAsk) && <div hidden={!asking} id="assistant-page" tabIndex={-1}>
          <Suspense fallback={<p role="status" className="section-shell py-16">Loading portfolio Q&amp;A…</p>}>
            <PortfolioAssistant />
          </Suspense>
        </div>}
      </main>
    </>
  );
}
