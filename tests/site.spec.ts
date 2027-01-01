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

test("agent changes nothing until a person approves, and can be undone", async ({ page }) => {
  await page.goto("/");
  const demo = page.locator("#demo");
  const status = demo.getByRole("status");
  const ask = async (text: string) => {
    await demo.getByRole("textbox").fill(text);
    await demo.getByRole("button", { name: "Ask", exact: true }).click();
    await expect(demo.getByText(`“${text}”`)).toBeVisible();
  };
  const count = async (text: string) => {
    await ask(text);
    await expect(status).toHaveText(/found\. Nothing was changed/);
    return Number((await status.innerText()).match(/[\d,]+/)![0].replace(",", ""));
  };

  const drafts = await count("How many linen drafts are there?");
  expect(drafts).toBeGreaterThan(0);

  await ask("Publish all linen drafts");
  await demo.getByRole("button", { name: "Reject" }).click();
  await expect(status).toHaveText("Rejected. Nothing was changed.");
  expect(await count("Count linen drafts")).toBe(drafts);

  await ask("Publish all linen drafts");
  await demo.getByRole("button", { name: "Approve" }).click();
  await expect(status).toBeFocused();
  expect(await count("Count linen drafts")).toBe(0);

  await ask("Move linen shirts to draft");
  await demo.getByRole("button", { name: "Approve" }).click();
  await demo.getByRole("button", { name: "Undo" }).click();
  await expect(status).toHaveText(/Waiting for your approval/);
  expect(await count("Count linen drafts")).toBe(0);
});

test("agent refuses work it has no tool for", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Delete every wool scarf" }).click();
  await expect(page.locator("#demo").getByRole("status")).toContainText("I have no tool for that");
  await expect(page.getByRole("button", { name: "Approve" })).toHaveCount(0);
});

for (const [name, reply, planner] of [
  ["uses a valid plan from the on-device model", '{"action":"count","item":"Scarf"}', "on-device AI model"],
  ["ignores an invalid plan from the on-device model", '{"action":"update","item":"Everything","to":"Gone"}', "built-in rules"],
]) {
  test(name, async ({ page }) => {
    await page.addInitScript((text) => {
      Object.defineProperty(window, "LanguageModel", {
        value: {
          availability: async () => "available",
          create: async () => ({ prompt: async () => text, destroy() {} }),
        },
      });
    }, reply);
    await page.goto("/");
    const demo = page.locator("#demo");
    await demo.getByRole("textbox").fill("How many scarves do we have?");
    await demo.getByRole("button", { name: "Ask", exact: true }).click();
    await expect(demo.getByRole("status")).toHaveText(/found\. Nothing was changed/);
    await expect(demo).toContainText(`Planned by ${planner === "built-in rules" ? "" : "your browser’s "}${planner}`);
  });
}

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
