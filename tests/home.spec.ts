import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const HOME = "/portfolio/";
const LAPTOP = { width: 1280, height: 800 };
const PHONE = { width: 375, height: 667 };

// Animations fade content in, so the checks run with reduced motion unless a test says otherwise.
test.use({ contextOptions: { reducedMotion: "reduce" } });

async function noSidewaysScroll(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
}

/** Scroll through the page so every fade-in section has appeared. */
async function revealAll(page: Page) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    for (let y = 0; y < document.body.scrollHeight; y += 300) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
  });
  await page.waitForTimeout(900);
}

for (const [name, size] of Object.entries({ laptop: LAPTOP, phone: PHONE })) {
  test(`${name}: name and target role are on the first screen, with no sideways scrolling`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto(HOME);
    await expect(page.getByRole("heading", { level: 1, name: "Jishnu Mukherjee" })).toBeInViewport();
    await expect(page.getByText("Looking for an AI automation internship").first()).toBeInViewport();
    await noSidewaysScroll(page);
    await revealAll(page);
    await noSidewaysScroll(page);
  });

  for (const [id, title] of [
    ["tshirt", "Staple Cut T-shirt store"],
    ["group", "Student tutoring booking"],
    ["portfolio", "This portfolio website"],
  ]) {
    test(`${name}: the submitted link #${id} opens on its article`, async ({ page }) => {
      await page.setViewportSize(size);
      await page.goto(`${HOME}#${id}`);
      const heading = page.getByRole("heading", { level: 3, name: title });
      await expect(heading).toBeVisible();
      await page.waitForTimeout(1500);
      await expect(heading).toBeInViewport();
    });
  }
}

test("articles: facts, links and review issues are all there", async ({ page }) => {
  await page.goto(HOME);
  for (const id of ["tshirt", "group", "portfolio"]) {
    const card = page.locator(`#${id}`);
    for (const label of ["Task", "What I built", "What I checked", "What peer feedback changed", "Finished and planned"]) {
      if (id === "group" && label === "What I built") continue;
      await expect(card.getByText(label, { exact: true })).toBeVisible();
    }
  }
  const group = page.locator("#group");
  await expect(group.getByText("My part", { exact: true })).toBeVisible();
  await expect(group.getByText("My teammate's part", { exact: true })).toBeVisible();
  await expect(page.locator("#portfolio")).toContainText("AI Development Intern at BEUMER Group");
  await expect(page.locator("#tshirt .issue-links a")).toHaveCount(3);
  await expect(page.locator("#group .issue-links a")).toHaveCount(2);
  await expect(page.locator("#portfolio .issue-links a")).toHaveCount(3);
  for (const [id, repo] of [
    ["tshirt", "IS117-brand-studio"],
    ["group", "IS117-group-business"],
    ["portfolio", "portfolio"],
  ]) {
    const code = page.locator(`#${id}`).getByRole("link", { name: "Code" });
    await expect(code).toHaveAttribute("href", `https://github.com/JishnuMukh/${repo}`);
    expect((await code.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(40);
  }
});

test("the home page and Layout A show the same article text", async ({ page }) => {
  const read = async (path: string) => {
    await page.goto(path);
    return page
      .locator("article .facts dd p")
      .evaluateAll((els) => els.map((e) => (e.textContent || "").replace(/\s+/g, " ").trim()));
  };
  const home = await read(HOME);
  expect(home.length).toBeGreaterThan(20);
  expect(home).toEqual(await read("/portfolio/layout-a/"));
});

test("case studies open from the home page and link back", async ({ page }) => {
  await page.goto(HOME);
  await page.getByRole("link", { name: /Read the case study/ }).first().click();
  await expect(page).toHaveURL(/\/portfolio\/work\/robotics-scouting-app\/$/);
  await expect(page.getByRole("heading", { level: 1, name: "Robotics Scouting Application" })).toBeVisible();
  for (const slug of ["pathwise", "hand-gesture-controller"]) {
    const res = await page.goto(`/portfolio/work/${slug}/`);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "The problem" })).toBeAttached();
  }
});

test("every local link, image and file on the home page loads", async ({ page, request }) => {
  await page.goto(HOME);
  const urls = await page.evaluate(() =>
    [
      ...Array.from(document.querySelectorAll("a[href]"), (a) => (a as HTMLAnchorElement).href),
      ...Array.from(document.images, (i) => i.src),
    ].filter((u) => u.startsWith(location.origin)),
  );
  expect(urls.length).toBeGreaterThan(8);
  for (const u of new Set(urls.map((x) => x.split("#")[0]))) expect((await request.get(u)).status(), u).toBe(200);
});

test("résumé: the PDF downloads and no phone number is on any page", async ({ page, request }) => {
  await page.goto(HOME);
  const link = page.getByRole("link", { name: "Download résumé (PDF)" }).first();
  const file = await request.get(new URL((await link.getAttribute("href")) || "", page.url()).href);
  expect(file.status()).toBe(200);
  expect((await file.body()).subarray(0, 5).toString()).toBe("%PDF-");
  for (const path of ["", "resume/", "work/robotics-scouting-app/"]) {
    await page.goto(HOME + path);
    expect(await page.locator("body").innerText()).not.toMatch(/\b\d{3}[-. ]\d{3}[-. ]\d{4}\b/);
  }
});

test("keyboard: the skip link is first and moves focus to the content", async ({ page }) => {
  await page.goto(HOME);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeFocused();
});

test("phone menu: opens, closes with Escape, and its IS117 link reaches the projects", async ({ page }) => {
  await page.setViewportSize(PHONE);
  await page.goto(HOME);
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.click();
  await expect(page.locator("#mobile-menu")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-menu")).toBeHidden();
  await menu.click();
  await page.locator("#mobile-menu").getByRole("link", { name: /IS117/ }).click();
  await expect(page.getByRole("heading", { level: 2, name: "IS117 projects" })).toBeInViewport();
});

test("no page errors with motion on", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "no-preference" });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(`http://127.0.0.1:${process.env.PORT || "4173"}${HOME}`);
  await revealAll(page);
  expect(errors).toEqual([]);
  await context.close();
});

for (const path of ["", "work/pathwise/"]) {
  test(`accessibility: no automatic violations on /${path}`, async ({ page }) => {
    await page.goto(HOME + path);
    await revealAll(page);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
  });
}
