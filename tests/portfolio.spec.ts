import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// The earlier class layouts, kept live. The current home page is tested in home.spec.ts.
// The same checks run against both layouts: the content must be the same and only the order differs.
const layouts = [
  { key: "a", path: "/portfolio/layout-a/", firstSection: "projects" },
  { key: "b", path: "/portfolio/layout-b/", firstSection: "about" },
];

const GITHUB = "https://github.com/JishnuMukh";
const LINKEDIN = "https://www.linkedin.com/in/jishnumukh/";
const GROUP_REPO = "https://github.com/JishnuMukh/IS117-group-business";
const TSHIRT_REPO = "https://github.com/JishnuMukh/IS117-brand-studio";

async function noSidewaysScroll(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
}

for (const layout of layouts) {
  test.describe(`Layout ${layout.key.toUpperCase()}`, () => {
    test("S1: name and role are readable without scrolling, on a laptop and a phone", async ({ page }) => {
      for (const size of [
        { width: 1280, height: 800 },
        { width: 375, height: 667 },
      ]) {
        await page.setViewportSize(size);
        await page.goto(layout.path);
        const name = page.getByRole("heading", { level: 1, name: "Jishnu Mukherjee" });
        await expect(name).toBeInViewport();
        await expect(page.getByText("looking for an AI automation internship").first()).toBeInViewport();
        await expect(page.getByText("I'm planning an AI agent that triages customer requests")).toBeInViewport();
        await noSidewaysScroll(page);
      }
    });

    test("S2: group card keeps my part apart from my teammate's and links to the group repository", async ({
      page,
    }) => {
      await page.goto(layout.path);
      const card = page.locator("#group");
      await expect(card.getByText("My part", { exact: true })).toBeVisible();
      await expect(card.getByText("My teammate's part", { exact: true })).toBeVisible();
      await expect(card.getByText("Both versions are live and an outside classmate tried both.")).toBeVisible();
      const code = card.getByRole("link", { name: "Code" });
      await expect(code).toHaveAttribute("href", GROUP_REPO);
      const box = await code.boundingBox();
      expect(box?.height ?? 0).toBeGreaterThanOrEqual(40);
      await page.getByRole("link", { name: "View projects" }).click();
      await expect(page.locator("#projects")).toBeInViewport();
    });

    test("S3: T-shirt card shows the problem, the choice, a real check result and both live links", async ({
      page,
    }) => {
      await page.goto(layout.path);
      const card = page.locator("#tshirt");
      for (const label of [
        "Who it was for",
        "Task",
        "Two options and my choice",
        "What I checked",
        "What peer feedback changed",
        "Finished and planned",
      ]) {
        await expect(card.getByText(label, { exact: true })).toBeVisible();
      }
      await expect(card).toContainText("$56 total");
      await expect(card.getByRole("link", { name: "Live store" })).toHaveAttribute(
        "href",
        "https://jishnumukh.github.io/IS117-brand-studio/",
      );
      await expect(card.getByRole("link", { name: "Live Version A" })).toHaveAttribute(
        "href",
        "https://jishnumukh.github.io/IS117-brand-studio/tee.html",
      );
      await expect(card.getByRole("link", { name: "Live Version B" })).toHaveAttribute(
        "href",
        "https://jishnumukh.github.io/IS117-brand-studio/version-b.html",
      );
      await expect(card.getByRole("link", { name: "Code" })).toHaveAttribute("href", TSHIRT_REPO);
    });

    test("S4: résumé, GitHub and LinkedIn links are present and the résumé opens", async ({ page }) => {
      await page.goto(layout.path);
      const profiles = page.locator("#resume-and-profiles");
      await expect(profiles.getByRole("link", { name: "GitHub profile" })).toHaveAttribute("href", GITHUB);
      await expect(profiles.getByRole("link", { name: "LinkedIn profile" })).toHaveAttribute("href", LINKEDIN);
      await profiles.getByRole("link", { name: /Résumé/ }).click();
      await expect(page).toHaveURL(/\/portfolio\/resume\/$/);
      await expect(page.getByRole("heading", { level: 2, name: "Experience" })).toBeVisible();
      await expect(page.getByText("Vice President, FRC Team 75 RoboRaiders")).toBeVisible();
    });

    test("quick links: résumé, GitHub and LinkedIn are in the first screen, on a laptop and a phone", async ({
      page,
    }) => {
      for (const size of [
        { width: 1280, height: 800 },
        { width: 375, height: 667 },
      ]) {
        await page.setViewportSize(size);
        await page.goto(layout.path);
        const quick = page.getByRole("list", { name: "Résumé and profiles, quick links" });
        await expect(quick.getByRole("link", { name: "Résumé" })).toBeInViewport();
        await expect(quick.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", GITHUB);
        await expect(quick.getByRole("link", { name: "GitHub" })).toBeInViewport();
        await expect(quick.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", LINKEDIN);
        await expect(quick.getByRole("link", { name: "LinkedIn" })).toBeInViewport();
        await noSidewaysScroll(page);
      }
    });

    test("card links: each card shows its links before its write-up", async ({ page }) => {
      await page.goto(layout.path);
      for (const id of ["tshirt", "group", "portfolio"]) {
        const card = page.locator(`#${id}`);
        const links = await card.locator(".card-links").boundingBox();
        const facts = await card.locator(".facts").boundingBox();
        expect(links?.y ?? Infinity).toBeLessThan(facts?.y ?? 0);
      }
    });

    test("card links: each card's links fit in two rows on a laptop", async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto(layout.path);
      for (const id of ["tshirt", "group", "portfolio"]) {
        const box = await page.locator(`#${id} .card-links`).boundingBox();
        expect(box?.height ?? Infinity).toBeLessThanOrEqual(110);
      }
    });

    test("peer review issues: each card links its review issues", async ({ page }) => {
      await page.goto(layout.path);
      const base = {
        tshirt: "https://github.com/JishnuMukh/IS117-brand-studio/issues/",
        group: "https://github.com/JishnuMukh/IS117-group-business/issues/",
        portfolio: "https://github.com/JishnuMukh/portfolio/issues/",
      };
      const expected: Record<string, string[]> = { tshirt: ["4", "5", "6"], group: ["2", "5"], portfolio: ["1", "2", "3"] };
      for (const id of ["tshirt", "group", "portfolio"]) {
        const links = page.locator(`#${id} .issue-links a`);
        await expect(links).toHaveCount(expected[id].length);
        for (const [i, n] of expected[id].entries()) {
          await expect(links.nth(i)).toHaveAttribute("href", `${base[id as "tshirt" | "group" | "portfolio"]}${n}`);
        }
      }
    });

    test("S5: portfolio card names the role and the posting, and links its code and live layouts", async ({
      page,
    }) => {
      await page.goto(layout.path);
      const card = page.locator("#portfolio");
      for (const label of [
        "Who it is for",
        "Role and a task from a real posting",
        "Two options and my choice",
        "What I checked",
        "What peer feedback changed",
        "Finished and planned",
      ]) {
        await expect(card.getByText(label, { exact: true })).toBeVisible();
      }
      await expect(card).toContainText("AI Development Intern at BEUMER Group");
      await expect(card.getByRole("link", { name: "Code" })).toHaveAttribute(
        "href",
        "https://github.com/JishnuMukh/portfolio",
      );
      await expect(card.getByRole("link", { name: "Live Layout A" })).toHaveAttribute(
        "href",
        "https://jishnumukh.github.io/portfolio/layout-a/",
      );
      await expect(card.getByRole("link", { name: "Live Layout B" })).toHaveAttribute(
        "href",
        "https://jishnumukh.github.io/portfolio/layout-b/",
      );
    });

    test("order: the first section matches the layout", async ({ page }) => {
      await page.goto(layout.path);
      const ids = await page.locator("main > section").evaluateAll((els) => els.map((e) => e.id));
      const expected =
        layout.key === "a"
          ? ["projects", "about", "resume-and-profiles", "source-and-contact"]
          : ["about", "resume-and-profiles", "projects", "source-and-contact"];
      expect(ids).toEqual(expected);
      expect(ids[0]).toBe(layout.key === "a" ? "projects" : "about");
    });

    test("privacy: no phone number, street address or private reflection on the page", async ({ page }) => {
      await page.goto(layout.path);
      const text = (await page.locator("body").innerText()).toLowerCase();
      expect(text).not.toMatch(/\b\d{3}[-. ]\d{3}[-. ]\d{4}\b/);
      expect(text).not.toContain("career reflection");
    });

    test("phone width: 375 px has no sideways scrolling", async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto(layout.path);
      await noSidewaysScroll(page);
    });

    test("keyboard: the skip link is first and the first Tab stops are the page links", async ({ page }) => {
      await page.goto(layout.path);
      await page.keyboard.press("Tab");
      await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page.locator("#main")).toBeFocused();
      await page.goto(layout.path);
      await page.keyboard.press("Tab");
      await page.keyboard.press("Tab");
      await expect(page.getByRole("link", { name: /Switch to Layout/ }).first()).toBeFocused();
    });

    test("accessibility: no automatic violations", async ({ page }) => {
      await page.goto(layout.path);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  });
}

test("both layouts show the same case-study text and links", async ({ page }) => {
  const read = async (path: string) => {
    await page.goto(path);
    const cards = await page.locator("article.card").evaluateAll((els) =>
      els.map((e) => ({
        text: (e as HTMLElement).innerText.replace(/\s+/g, " ").trim(),
        links: Array.from(e.querySelectorAll("a")).map((a) => a.getAttribute("href")),
      })),
    );
    return cards.sort((x, y) => x.text.localeCompare(y.text));
  };
  expect(await read("/portfolio/layout-a/")).toEqual(await read("/portfolio/layout-b/"));
});

test("the layout switch links work and lead back to the home page", async ({ page }) => {
  await page.goto("/portfolio/layout-a/");
  await page.getByRole("link", { name: /Switch to Layout B/ }).first().click();
  await expect(page).toHaveURL(/\/portfolio\/layout-b\/$/);
  await expect(page.locator("main")).toHaveAttribute("data-layout", "b");
  await page.getByRole("link", { name: "Go to the current home page" }).first().click();
  await expect(page).toHaveURL(/\/portfolio\/$/);
  await expect(page.getByRole("heading", { level: 2, name: "IS117 projects" })).toBeAttached();
});

test("résumé page: readable on a phone, no phone number, links home", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/portfolio/resume/");
  await noSidewaysScroll(page);
  const text = (await page.locator("body").innerText()).toLowerCase();
  expect(text).not.toMatch(/\b\d{3}[-. ]\d{3}[-. ]\d{4}\b/);
  await page.getByRole("link", { name: "Back to portfolio" }).click();
  await expect(page).toHaveURL(/\/portfolio\/$/);
});

test("résumé page: no automatic accessibility violations", async ({ page }) => {
  await page.goto("/portfolio/resume/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("record: how far down the first project starts in each layout", async ({ page }, info) => {
  const out: Record<string, Record<string, number>> = {};
  for (const layout of layouts) {
    out[layout.key] = {};
    for (const size of [
      { name: "laptop", width: 1280, height: 800 },
      { name: "phone", width: 375, height: 667 },
    ]) {
      await page.setViewportSize({ width: size.width, height: size.height });
      await page.goto(layout.path);
      out[layout.key][size.name] = await page.locator("#tshirt").evaluate((e) => Math.round(e.getBoundingClientRect().top + window.scrollY));
    }
  }
  console.log("FIRST_PROJECT_TOP_PX", JSON.stringify(out));
  expect(out.a.laptop).toBeLessThan(out.b.laptop);
  expect(info.project.name).toBe("chromium");
});
