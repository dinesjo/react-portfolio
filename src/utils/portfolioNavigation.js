export const projectContexts = ["All", "Professional", "Personal", "Academic"];

export function archiveHref(filter = "All", projectId) {
  const params = new URLSearchParams();
  if (filter !== "All") params.set("filter", filter);
  if (projectId) params.set("project", projectId);
  const query = params.toString();
  return query ? `#/projects?${query}` : "#/projects";
}

// Hash routes also work on static hosts. Only accept published filter names.
export function getPortfolioView(hash, featured = []) {
  const [path, query] = hash.split("?");
  const params = new URLSearchParams(query);
  const filter = projectContexts.includes(params.get("filter")) ? params.get("filter") : "All";
  if (path.startsWith("#/work/")) {
    return { type: "case-study", id: path.slice(7), filter, fromArchive: params.has("filter") };
  }
  if (path === "#/projects" || path === "#projects") {
    return { type: "archive", filter, id: params.get("project") };
  }
  if (path.startsWith("#project-")) {
    const id = path.slice(9);
    if (!featured.some((item) => item.id === id)) return { type: "archive", filter: "All", id };
  }
  if (path === "#assistant") return { type: "assistant" };
  return { type: "home", id: path.slice(1) || "home" };
}

export function openDisclosuresForTarget(target) {
  for (let node = target.closest("details"); node; node = node.parentElement?.closest("details")) {
    node.open = true;
  }
}
