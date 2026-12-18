export function focusSection(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const href = event.currentTarget.getAttribute("href");
  if (!href?.startsWith("#") || href.startsWith("#/")) return;
  const target = document.getElementById(href.slice(1));
  target?.focus({ preventScroll: true });
}

export function getPortfolioView(hash) {
  if (hash.startsWith("#/work/")) return { type: "case-study", id: hash.slice(7) };
  return { type: "home" };
}

// Whether a URL fragment names something on the home page below the hero, such
// as a section, project, or course year. Case-study routes are separate views.
export function targetsBelowHero(hash) {
  return /^#(?!home$|\/)./.test(hash);
}

export function openDisclosuresForTarget(target) {
  const ancestors = [];
  let disclosure = target.closest("details");
  while (disclosure) {
    ancestors.unshift(disclosure);
    disclosure = disclosure.parentElement?.closest("details");
  }
  ancestors.forEach((element) => {
    element.open = true;
    // Animated disclosures finish synchronously before callers scroll or focus.
    element.dispatchEvent(new Event("portfolio:open-disclosure"));
  });
}
