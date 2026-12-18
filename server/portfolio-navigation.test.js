import assert from "node:assert/strict";
import test from "node:test";
import { getPortfolioView, targetsBelowHero } from "../src/utils/portfolioNavigation.js";

test("fragments for content below the hero require the full home page", () => {
  for (const hash of ["#featured", "#projects", "#project-snuskoll", "#courses-carousel", "#courses-year-1", "#assistant", "#contact"]) {
    assert.equal(targetsBelowHero(hash), true, hash);
  }
});

test("the top of the page and case-study routes can defer the lower sections", () => {
  for (const hash of ["", "#", "#home", "#/work/snuskoll", "#/work/"]) {
    assert.equal(targetsBelowHero(hash), false, hash || "(empty)");
  }
  assert.equal(getPortfolioView("#/work/snuskoll").type, "case-study");
});
