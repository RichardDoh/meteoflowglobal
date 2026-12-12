import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const ARTICLE = "/news/dual-recognition-digital-tech-summit-2026-copenhagen";
const PAGES = ["/", "/about", "/services", "/partnerships", "/news", "/contact"];
const AGM = "/news/meteoflow-presents-to-danish-ambassador-gmet-agm";
const ROUTES = [...PAGES, ARTICLE, AGM, "/privacy", "/terms", "/accessibility"];

test.describe("routes and structure", () => {
  for (const route of ROUTES) {
    test(`${route} renders with one h1, a title, canonical and no overflow`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/MeteoFlow/);
      expect(await page.locator('link[rel="canonical"]').count()).toBe(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }

  test("primary navigation has exactly six pages plus the Partner With Us CTA", async ({ page, isMobile }) => {
    await page.goto("/");
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    const nav = page.getByRole("navigation", { name: isMobile ? "Mobile" : "Primary" });
    await expect(nav.getByRole("link")).toHaveText(["Home", "About Us", "Services", "Partnerships", "News & Media", "Contact", ...(isMobile ? ["Partner With Us"] : [])]);
    if (!isMobile) await expect(page.getByRole("banner").getByRole("link", { name: "Partner With Us" })).toBeVisible();
  });

  test("retired prototype routes redirect and are not published", async ({ request }) => {
    for (const [from, to] of [["/technology", "/services"], ["/platform", "/services"], ["/voice-demo", "/services"], ["/request-demo", "/contact"], ["/insights", "/news"], ["/company/about", "/about"]]) {
      const r = await request.get(from!, { maxRedirects: 0 });
      expect(r.status(), from).toBe(308);
      expect(r.headers().location, from).toContain(to);
    }
    expect((await request.get("/screenshots/warnings-light.webp")).status()).toBe(404);
    expect((await request.get("/api/demo-request", { failOnStatusCode: false })).status()).toBe(404);
  });

  test("no geographically restrictive or prototype marketing language", async ({ page }) => {
    for (const route of PAGES) {
      await page.goto(route);
      const text = await page.locator("body").innerText();
      for (const phrase of [/Founded in Ghana/i, /Ghanaian (weather )?(technology )?startup/i, /Built for Ghana/i, /voice demo/i, /screenshot/i, /working prototype/i, /request a demo/i]) {
        expect(text, `${route} ${phrase}`).not.toMatch(phrase);
      }
    }
  });

  test("unknown routes return the 404 page", async ({ page }) => {
    const res = await page.goto("/does-not-exist");
    expect(res?.status()).toBe(404);
  });

  test("every internal link resolves", async ({ page, request }) => {
    const seen = new Set<string>();
    for (const route of PAGES) {
      await page.goto(route);
      for (const href of await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href") || ""))) seen.add(href.split("#")[0]!.split("?")[0]!);
    }
    for (const href of seen) expect((await request.get(href)).status(), href).toBeLessThan(400);
  });
});

test.describe("recognition and news", () => {
  test("homepage shows both awards, the hero messaging and links to the story", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Empowering Weather.");
    await expect(page.getByText("Internationally Award-Winning Weather & Climate Innovation").first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "Recognized on the International Stage" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Challenge Winner Award" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "National Winner Award" })).toBeVisible();
    await expect(page.locator("main")).not.toContainText("€1,000"); // prize is not the homepage headline
    await page.getByRole("link", { name: "Explore Our Recognition" }).click();
    await expect(page).toHaveURL(new RegExp(ARTICLE));
  });

  test("article attributes GMet, links to the original and separates dates", async ({ page }) => {
    await page.goto(ARTICLE);
    await expect(page.getByRole("heading", { name: "Source: Ghana Meteorological Agency (GMet)" })).toBeVisible();
    const link = page.getByRole("link", { name: /Read the Official GMet Publication/ });
    await expect(link).toHaveAttribute("href", "https://www.meteo.gov.gh/news/ghanas-knust-team-wins-meteorological-innovation-challenge-at-denmarks-biggest-tech-summit/");
    await expect(page.getByText("Published on MeteoFlow")).toBeVisible();
    await expect(page.getByText("Original publication", { exact: true })).toBeVisible();
    await expect(page.locator("main")).toContainText("not awards to a registered company");
    const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).join("");
    expect(ld).toContain('"@type":"NewsArticle"');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /ngda-showcase-team\.jpg/);
  });

  test("newsroom lists the featured story and original coverage, and shows only used categories", async ({ page }) => {
    await page.goto("/news");
    await expect(page.getByRole("heading", { name: /Dual Recognition at Digital Tech Summit 2026/ })).toBeVisible();
    await expect(page.getByRole("list", { name: "Categories" }).getByRole("listitem")).toHaveText(["Awards & Recognition", "Events & Engagements"]);
    await expect(page.getByRole("heading", { name: "In the media" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Read original/ })).toHaveCount(6);
  });

  test("sitemap includes published news; robots exist", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain(ARTICLE);
    expect(sitemap).not.toContain("/technology");
    expect((await request.get("/robots.txt")).status()).toBe(200);
  });
});

test.describe("event media", () => {
  test("every image on media pages loads (no broken links)", async ({ page }) => {
    for (const route of ["/", "/about", "/news", ARTICLE, AGM]) {
      await page.goto(route);
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } });
      await page.waitForLoadState("networkidle").catch(() => {});
      const broken = await page.locator("img").evaluateAll((imgs) => imgs.filter((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth === 0 && getComputedStyle(i).display !== "none").map((i) => (i as HTMLImageElement).currentSrc));
      expect(broken, route).toEqual([]);
    }
  });

  test("videos never autoplay, are silent, load only on request and then play", async ({ page, request }) => {
    await page.goto("/about");
    await expect(page.locator("video")).toHaveCount(0); // nothing loads until requested
    const play = page.getByRole("button", { name: /^Play video: Meeting Hon\. Samuel Nartey George/ });
    await expect(play).toBeVisible();
    await play.click();
    const v = page.locator("video").first();
    await expect(v).toBeVisible();
    expect(await v.evaluate((el: HTMLVideoElement) => ({ muted: el.muted, controls: el.controls }))).toEqual({ muted: true, controls: true });
    await expect(v).toHaveAttribute("aria-label", /without sound/);
    for (const src of ["/media/gmet-agm-ambassador-presentation.mp4", "/media/gmet-agm-group-photograph.mp4", "/media/gmet-agm-minister-visit.mp4"]) {
      const r = await request.get(src);
      expect(r.status(), src).toBe(200);
      expect(r.headers()["content-type"]).toContain("video/mp4");
    }
  });

  test("gallery filters and lightbox are keyboard accessible", async ({ page }) => {
    await page.goto("/news#gallery");
    const gallery = page.locator("#gallery");
    const filters = gallery.getByRole("group", { name: "Filter by engagement" });
    await filters.getByRole("button", { name: "GMet AGM" }).click();
    await expect(gallery.getByRole("button", { name: /^Open (photo|video):/ })).toHaveCount(4);
    await filters.getByRole("button", { name: "All engagements" }).click();
    await expect(gallery.getByRole("button", { name: /^Open (photo|video):/ })).toHaveCount(11);
    const first = gallery.getByRole("button", { name: /^Open photo: .*Challenge Winner at the NGDA showcase/ });
    await first.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("1 of 11");
    await page.keyboard.press("ArrowRight");
    await expect(dialog).toContainText("2 of 11");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(first).toBeFocused();
  });

  test("the Accra story is published with its gallery and no partnership claim", async ({ page }) => {
    await page.goto(AGM);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Minister Sam George");
    await expect(page.getByRole("link", { name: /Read original.*Tina News GH/ })).toHaveAttribute("href", /tiktok\.com\/@tina_news_gh/);
    await expect(page.getByRole("heading", { name: "In pictures" })).toBeVisible();
    await expect(page.locator("main")).toContainText("does not represent a partnership, endorsement or commitment");
  });

  test("homepage shows the Copenhagen-to-Accra journey", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "From Copenhagen to Accra." })).toBeVisible();
    await expect(page.getByRole("link", { name: "Read the Accra story" })).toHaveAttribute("href", AGM);
    await expect(page.getByRole("link", { name: /Footage: Tina News GH/ })).toBeVisible();
  });
});

test.describe("atmospheric visual system", () => {
  test("home hero shows the poster immediately and offers a motion control", async ({ page }) => {
    await page.goto("/");
    const poster = page.locator('img[src*="hero-"]').filter({ visible: true }).first();
    await expect(poster).toBeVisible();
    const btn = page.getByRole("button", { name: /Pause motion/ });
    await expect(btn).toBeVisible();
    await btn.click();
    await expect(page.getByRole("button", { name: /Play motion/ })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("html")).toHaveClass(/motion-paused/);
    await expect(page.getByText(/Illustrative/).filter({ visible: true }).first()).toBeVisible();
  });

  test("reduced motion keeps the static poster and never starts WebGL", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.waitForTimeout(3500);
    await expect(page.locator("section canvas").first()).toHaveCSS("opacity", "0");
  });

  test("the WebGL engine exists only on the homepage", async ({ page }) => {
    for (const route of ["/about", "/services", "/partnerships", "/news", "/contact"]) {
      await page.goto(route);
      await expect(page.locator("canvas"), route).toHaveCount(0);
    }
  });

  test("each primary page has its own hero visual", async ({ page }) => {
    const seen = new Set<string>();
    for (const route of ["/about", "/partnerships"]) {
      await page.goto(route);
      const src = await page.locator("header img").filter({ hasNot: page.locator(".mf-logo-light, .mf-logo-dark") }).evaluateAll((imgs) => imgs.map((i) => (i as HTMLImageElement).getAttribute("src") || "").filter((s) => s.includes("visuals")));
      expect(src.length, route).toBeGreaterThan(0);
      seen.add(src[0]!);
    }
    expect(seen.size).toBe(2);
  });
});

test.describe("brand and theme", () => {
  test("over dark heroes the header uses the white wordmark", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    await expect(page.locator("header img.mf-logo-dark").first()).toBeVisible();
    await expect(page.locator("header img.mf-logo-light").first()).toBeHidden();
  });

  test("logo swaps with theme and persists", async ({ page, isMobile }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/news");
    const light = page.locator("header img.mf-logo-light").first();
    const dark = page.locator("header img.mf-logo-dark").first();
    await expect(light).toBeVisible();
    await expect(dark).toBeHidden();
    const box = await light.boundingBox();
    expect(Math.abs(box!.width / box!.height - 560 / 95)).toBeLessThan(0.08);
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("button", { name: "Dark theme" }).filter({ visible: true }).first().click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(dark).toBeVisible();
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });

  test("system mode follows the operating system", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.locator('[aria-label="Colour theme"][data-ready]').first().waitFor({ state: "attached" });
    await page.emulateMedia({ colorScheme: "light" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });
});

test.describe("contact and enquiries", () => {
  test("partnership CTA opens the partnership tab", async ({ page }) => {
    await page.goto("/partnerships");
    await page.getByRole("link", { name: "Investment Opportunities" }).first().click();
    await expect(page.getByRole("tab", { name: "Investment" })).toHaveAttribute("aria-selected", "true");
  });

  test("validation errors are accessible", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("alert").first()).toContainText("Please correct");
    await expect(page.getByLabel(/^Full name/)).toHaveAttribute("aria-invalid", "true");
  });

  test("general, partnership and investment enquiries are really persisted", async ({ page }) => {
    await page.goto("/contact?topic=media");
    await expect(page.getByLabel(/^Enquiry category/)).toHaveValue("Media & press");
    await page.getByLabel(/^Full name/).fill("Test Visitor");
    await page.getByLabel(/^Email address/).fill("visitor@example.org");
    await page.getByLabel(/^Country/).fill("Denmark");
    await page.getByLabel(/^Subject/).fill("E2E test");
    await page.getByLabel(/^Message/).fill("Automated end-to-end test submission.");
    await page.getByRole("checkbox").check();
    await page.waitForTimeout(2600);
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("status")).toContainText(/reference is [A-F0-9-]{8}/);

    for (const kind of ["partnership", "investment"] as const) {
      await page.goto(`/contact?enquiry=${kind}`);
      await expect(page.getByRole("tab", { name: kind === "partnership" ? "Strategic partnership" : "Investment" })).toHaveAttribute("aria-selected", "true");
      await page.getByLabel(/^Full name/).fill("Partner Person");
      await page.getByLabel(/^Work email/).fill("p@example.org");
      await page.getByLabel(/^Organisation \*/).fill("Example Organisation");
      await page.getByLabel(/^Country/).fill("Kenya");
      await page.getByLabel(/^Organisation type/).selectOption(kind === "investment" ? "Investor or investment fund" : "Climate technology organisation");
      if (kind === "partnership") {
        await page.getByLabel(/^Area of interest/).selectOption("Inclusive weather communication");
        await page.getByLabel(/^Relevant MeteoFlow service/).selectOption("Weather Communication & Accessibility");
      } else {
        await page.getByLabel(/^Area of interest/).selectOption("All services / not sure yet");
      }
      await page.getByLabel(/^Preferred contact method/).selectOption("Email");
      await page.getByLabel(/^Your message/).fill("We would like to explore working together.");
      await page.getByRole("checkbox").check();
      await page.waitForTimeout(2600);
      await page.getByRole("button", { name: /Submit (partnership|investment) enquiry/ }).click();
      await expect(page.getByRole("status")).toContainText("received");
    }
  });

  test("API refuses cross-origin posts; security headers present", async ({ request }) => {
    expect((await request.post("/api/contact", { headers: { origin: "https://evil.example", "content-type": "application/json" }, data: {} })).status()).toBe(403);
    const r = await request.get("/");
    expect(r.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(r.headers()["x-powered-by"]).toBeUndefined();
  });
});

test.describe("accessibility (axe, WCAG 2.2 AA rules)", () => {
  for (const theme of ["light", "dark"] as const) {
    for (const route of [...PAGES, ARTICLE]) {
      test(`${route} in ${theme} theme has no violations`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
        await page.goto(route);
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(", ")}`)).toEqual([]);
      });
    }
  }
});
