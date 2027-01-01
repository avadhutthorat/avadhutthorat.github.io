import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("loads without errors, broken images or sideways scrolling", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
  page.on("pageerror", (e) => problems.push(e.message));
  page.on("response", (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));

  await page.goto("/");
  for (const image of await page.locator("main img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  expect(problems).toEqual([]);
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`has no accessibility violations in ${colorScheme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    await page.goto("/");
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}

test("every section link has a target and the resume downloads", async ({ page, request }) => {
  await page.goto("/");
  const hashes = await page.locator('a[href^="#"]').evaluateAll((links) => links.map((l) => l.getAttribute("href")!));
  for (const hash of new Set(hashes)) await expect(page.locator(hash)).toHaveCount(1);
  const resume = await request.get((await page.getByRole("link", { name: "Download resume" }).getAttribute("href"))!);
  expect(resume.ok()).toBe(true);
  expect((await resume.body()).subarray(0, 5).toString()).toBe("%PDF-");
});

test("catalog searches all products but renders only a few rows", async ({ page }) => {
  await page.goto("/");
  const demo = page.locator("#demo");
  await expect(demo.getByRole("status")).toHaveText("10,000 matches");
  expect(await demo.getByRole("listitem").count()).toBeLessThan(20);

  await demo.getByRole("region").evaluate((el) => el.scrollTo(0, el.scrollHeight));
  await expect(demo.getByRole("button", { name: /^AT-10000/ })).toBeVisible();

  await demo.getByRole("searchbox").fill("linen navy");
  await expect(demo.getByRole("status")).not.toHaveText("10,000 matches");
  for (const row of await demo.getByRole("listitem").all()) await expect(row).toContainText(/Linen .*, Navy/);

  await demo.getByRole("searchbox").fill("zzz");
  await demo.getByRole("button", { name: "Clear search" }).click();
  await expect(demo.getByRole("status")).toHaveText("10,000 matches");
});

test("product status can be changed", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "AT-00001: Draft" }).click();
  await expect(page.getByRole("button", { name: "AT-00001: Pending" })).toBeVisible();
});

test("theme choice survives a reload", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const before = await background();
  await page.getByRole("button", { name: /theme/ }).click();
  await expect.poll(background).not.toBe(before);
  const dark = await background();
  await page.reload();
  expect(await background()).toBe(dark);
});

test("mobile menu opens, navigates and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "The menu button only appears on small screens");
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.locator("#menu").getByRole("link", { name: "Projects" }).click();
  await expect(page.locator("#menu")).toBeHidden();
  await expect(page.getByRole("heading", { name: "Projects" })).toBeInViewport();
});
