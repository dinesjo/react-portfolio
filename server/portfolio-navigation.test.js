import assert from "node:assert/strict";
import test from "node:test";
import { projectRecords } from "../src/data/projectRecords.js";
import { portfolioChunks } from "./corpus.js";
import { archiveHref, getPortfolioView, projectContexts } from "../src/utils/portfolioNavigation.js";

const featured = projectRecords.filter((item) => item.priority === 1);

test("each project anchor and ASK citation opens its published home or archive entry", () => {
  for (const project of projectRecords) {
    const source = portfolioChunks.find((entry) => entry.id === `project:${project.id}`);
    const view = getPortfolioView(source.href, featured);
    assert.equal(view.type, featured.includes(project) ? "home" : "archive");
    assert.equal(view.id, featured.includes(project) ? `project-${project.id}` : project.id);
    assert.ok(projectContexts.includes(project.context));
    if (featured.includes(project)) assert.ok(project.caseStudy, project.id);
  }
});

test("archive routes retain the active filter and open the requested project on return", () => {
  for (const filter of projectContexts) {
    assert.deepEqual(getPortfolioView(archiveHref(filter, "vim")), { type: "archive", filter, id: "vim" });
    assert.deepEqual(getPortfolioView(`#/work/vim?filter=${filter}`),
      { type: "case-study", filter, id: "vim", fromArchive: true });
  }
  assert.equal(getPortfolioView("#/projects?filter=unknown").filter, "All");
  assert.equal(getPortfolioView("#/work/snuskoll").fromArchive, false);
  assert.equal(getPortfolioView("#projects").type, "archive");
});

test("keep education, section and opt-in assistant links addressable", () => {
  for (const id of ["home", "featured", "courses-carousel", "courses", "courses-year-4", "experience", "about", "contact"]) {
    assert.deepEqual(getPortfolioView(`#${id}`), { type: "home", id });
  }
  assert.equal(getPortfolioView("#assistant").type, "assistant");
});
