// playwright-cli run-code --filename=scripts/check-disclosures.browser.js
async (page) => {
  const base = page.url().split("#")[0];
  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const check = async (details) => {
    const summary = details.locator("summary");
    if (await details.evaluate((node) => node.open)) await summary.click();
    await summary.press("Enter");
    assert(await details.evaluate((node) => node.open), "Enter did not open the disclosure");
    await summary.press("Space");
    assert(await details.evaluate((node) => !node.open && document.activeElement === node.querySelector("summary")),
      "Space did not close the disclosure and preserve focus");
  };
  await page.goto(base + "#experience");
  await page.locator("#experience").waitFor();
  for (const details of await page.locator(".education-disclosure").all()) await check(details);
  for (const details of await page.locator(".education-disclosure").all()) {
    await details.locator("summary").press("Enter");
    const course = (code) => details.locator(".education-list > li").filter({ hasText: code });
    const security = course("DD2395");
    assert(await security.isVisible() && !await security.locator("a").count(), "DD2395 shows an unrelated project");
    assert(!/authentication and access/i.test(await security.innerText()), "Project copy leaked into the course");
    const project = course("DD2497").getByRole("link", { name: /course project.*S3K Interrupt Capabilities/i });
    assert(await project.getAttribute("href") === "#project-s3k-interrupts", "Missing DD2497 course project");
    await details.locator("summary").press("Space");
  }
  const year = await page.locator(".education-year").last().getAttribute("id");
  await page.goto(base + "#" + year);
  await page.locator(`#courses[open] #${year}`).waitFor();
  assert(await page.evaluate((id) => document.activeElement.id === id, year), "Year link did not move focus");
  await page.goto(base + "#projects");
  await page.locator(".archive-row").first().waitFor();
  await check(page.locator(".archive-row").first());
  const id = await page.locator(".archive-row").last().getAttribute("id");
  await page.goto(base + "#" + id);
  await page.locator(`#${id}[open]`).waitFor();
  assert(await page.evaluate((target) => document.activeElement.id === target, id), "Archived project link did not move focus");
  await page.goto(base);
  return { disclosures: "passed", keyboard: "passed", sourceNavigation: "passed" };
}
