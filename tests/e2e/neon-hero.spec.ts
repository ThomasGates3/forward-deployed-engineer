import { test, expect } from "@playwright/test";

// Guards for the neon minimalism restyle: one h1, head tags intact, no em dashes, no label above
// titles, no glowing-button chrome, working nav and project links, no sideways scroll.

test("head tags and the single h1 are intact", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveText("Thomas Gates III");
  await expect(page).toHaveTitle("Thomas Gates III | Forward Deployed Engineer");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://portfolio.gatestech.solutions");
});

test("no em dashes and no empty booking button", async ({ page }) => {
  await page.goto("/");
  const text = await page.locator("body").innerText();
  expect(text).not.toContain("—");
  await expect(page.getByText("Book a short intro")).toHaveCount(0);
});

test("hero: subject, neon line, floor reflection, CTA", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero-subject")).toBeVisible();
  await expect(page.locator(".hero-line")).toBeVisible();
  await expect(page.locator(".hero-reflection")).toHaveCount(1);
  await expect(page.getByTestId("hero-cta")).toHaveAttribute("href", "#gallery");
  await expect(page.locator(".eyebrow")).toHaveCount(0);
});

test("seven project cards with real links", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".lobby-card")).toHaveCount(7);
  for (const id of ["iam-policy-generator", "product-contextualizer", "speed-to-lead", "doc-qa", "ops-copilot", "evals", "ticket-classifier"]) {
    const a = page.getByTestId(`try-${id}`);
    const href = (await a.getAttribute("href"))!;
    if (href.startsWith("http")) await expect(a).toHaveAttribute("target", "_blank");
    else expect(href).toBe(`/tools/${id}`);
  }
  for (const id of ["doc-qa", "ops-copilot", "evals"]) await expect(page.locator(`#${id}`)).toHaveCount(1);
});

test("nav links are 44px tall and 14px+; no sideways scroll", async ({ page }) => {
  await page.goto("/");
  for (const a of await page.locator('nav[aria-label="Primary"] a').all()) {
    const { size, h } = await a.evaluate((e) => ({ size: parseFloat(getComputedStyle(e).fontSize), h: e.getBoundingClientRect().height }));
    expect(size).toBeGreaterThanOrEqual(14);
    expect(h).toBeGreaterThanOrEqual(44);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test("reduced motion: hero still renders", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero-subject")).toBeVisible();
  expect(await page.locator(".hero-title").evaluate((e) => getComputedStyle(e).animationName)).toBe("none");
});
