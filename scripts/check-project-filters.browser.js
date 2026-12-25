// playwright-cli run-code --filename=scripts/check-project-filters.browser.js
async (page) => {
  const base = page.url().split("#")[0];
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  await page.goto(base + "#/projects");
  await page.locator(".archive-row").first().waitFor();
  const rows = page.locator(".archive-row");
  const inventory = await rows.evaluateAll((elements) => elements.map((row) => ({
    id: row.id,
    context: row.querySelector(".archive-kind").textContent,
    title: row.querySelector("h2").textContent,
    stack: row.querySelector(".archive-tools").textContent,
  })));
  const filters = page.locator(".archive-filters");
  const active = filters.locator('[aria-current="page"]');
  const checkIcons = async (labels) => {
    assert(await labels.evaluateAll((items) => items.length > 0 && items.every((item) => {
      const icon = item.querySelector('.context-icon[aria-hidden="true"]');
      return icon && icon.getBoundingClientRect().width > 0 && getComputedStyle(icon).transform === "none";
    })), "Expected a visible, stationary category icon with a separate text label");
  };
  await checkIcons(filters.getByRole("link"));
  await checkIcons(rows.locator(".archive-kind"));
  const select = async (label) => {
    await filters.getByRole("link", { name: label, exact: true }).click();
    await active.filter({ hasText: label }).waitFor();
    const ids = await rows.evaluateAll((elements) => elements.map((row) => row.id));
    const expected = inventory.filter(({ context }) => context === label || label === "All");
    assert(ids.length && ids.join() === expected.map(({ id }) => id).join(), `Wrong order or set for ${label}`);
  };
  for (const name of ["Personal", "Professional", "All", "Academic"]) await select(name);
  const study = page.locator(".archive-row").filter({ has: page.locator('a[href^="#/work/"]') }).first();
  const id = await study.getAttribute("id");
  const visit = async () => {
    await study.locator('a[href^="#/work/"]').click();
    await page.locator("#detail-title").waitFor();
    assert(await page.evaluate(() => document.activeElement?.id === "detail-title"), "Case heading lost focus");
  };
  const checkReturn = async () => {
    const row = page.locator(`#${id}[open]`);
    await row.waitFor();
    assert(await active.innerText() === "Academic", "Filter reset on return");
    assert(await row.evaluate((node) => node === document.activeElement), "Project row lost focus");
    assert(await row.evaluate((node) => node.getBoundingClientRect().top >= document.querySelector(".masthead").offsetHeight - 1),
      "Returned row is obscured by the sticky header");
  };
  await study.locator("summary").click();
  await checkIcons(study.locator(".archive-kind"));
  await visit();
  await page.goBack();
  await checkReturn();
  await visit();
  await page.locator(".study-page > .study-link").click();
  await checkReturn();
  await page.reload();
  await checkReturn();
  await page.goto(base);
  await page.locator("#browse-all").waitFor();

  const backToLink = async (link) => {
    await page.goBack();
    await link.waitFor();
    assert(await link.evaluate((node) => node === document.activeElement &&
      node.getBoundingClientRect().top >= document.querySelector(".masthead").offsetHeight - 1),
      `Back lost focus or hid the link behind navigation: ${await link.innerText()}`);
  };
  const shortcuts = await page.locator(".archive-shortcuts a").all();
  await checkIcons(page.locator(".archive-shortcuts a, .archive-gallery a"));
  assert(shortcuts.length === new Set(inventory.map((entry) => entry.context)).size, "Missing a category shortcut");
  for (const link of [page.locator("#all-work"), page.locator("#browse-all"), ...shortcuts]) {
    const filter = shortcuts.includes(link) ? await link.locator(":scope > span").innerText() : "All";
    const amount = inventory.filter(({ context }) => context === filter || filter === "All").length;
    assert(Number((await link.innerText()).match(/\d+/)?.[0]) === amount, `Wrong count for ${filter}`);
    await link.click();
    await active.filter({ hasText: filter }).waitFor();
    assert(await rows.count() === amount, `Wrong results from ${filter} shortcut`);
    await backToLink(link);
  }
  const seen = new Set(await page.locator(".work-pairs article").evaluateAll((cards) => cards.map((card) => card.id)));
  const previews = await page.locator(".archive-gallery a").all();
  assert(previews.length, "Missing archive preview");
  for (const link of previews) {
    const id = (await link.getAttribute("id")).replace("preview-", "project-");
    const entry = inventory.find((item) => item.id === id);
    assert(entry && !seen.has(id), `Unknown or duplicate project preview: ${id}`);
    seen.add(id);
    assert((await link.textContent()).includes(entry.title) && await link.locator("small").innerText() === entry.stack,
      `Mismatched preview for ${id}`);
    assert((await link.locator(".sr-only").textContent()).includes(entry.context), `Missing accessible category for ${id}`);
    await link.press("Enter");
    const row = page.locator(`#${id}[open]`);
    await row.waitFor();
    assert(await row.evaluate((node) => node === document.activeElement), `Could not focus ${id}`);
    await backToLink(link);
  }
  return { projects: inventory.length, previews: previews.length, filters: "passed", returnLinks: "passed" };
}
