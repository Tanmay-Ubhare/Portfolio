import { test, before, after } from "node:test";
import { strict as assert } from "node:assert";
import { chromium } from "playwright-core";
import { resolve } from "node:path";
import { existsSync, mkdirSync, readFileSync } from "node:fs";

import { setup } from "../scripts/local-db.mjs";
import { receive } from "../worker/index.mjs";
const { DB, db } = setup();
const root = resolve("out");
const base = "https://portfolio.test";
const captures = process.env.CAPTURES;
if (captures) mkdirSync(captures, { recursive: true });
const errors = [];
let browser;
before(async () => {
  assert.ok(existsSync(root + "/index.html"), "Run npm run build first.");
  browser = await chromium.launch({
    executablePath: process.env.CHROME_BIN || "/usr/bin/chromium",
    headless: true,
    args: ["--enable-unsafe-swiftshader"],
  });
});
after(async () => {
  await browser?.close();
  db.close();
});
async function visit(
  width,
  height,
  link = "/",
  reducedMotion = "no-preference",
  touch = false,
) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    reducedMotion,
    hasTouch: touch,
    isMobile: touch,
  });
  // Serve the actual export directly from disk, including fonts, shaders,
  // route payloads and split JS bundles. Tests require no external network.
  await ctx.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== base) return route.abort();
    if (url.pathname === "/api/contact") {
      const req = route.request();
      const response = await receive(
        new Request(req.url(), {
          method: req.method(),
          headers: req.headers(),
          body: req.postData(),
        }),
        DB,
      );
      return route.fulfill({
        status: response.status,
        contentType: "application/json",
        body: await response.text(),
      });
    }
    let path = resolve(root, "." + decodeURIComponent(url.pathname));
    if (!path.startsWith(root)) return route.abort();
    if (url.pathname.endsWith("/")) path += "/index.html";
    if (!existsSync(path)) {
      errors.push("Missing export " + url.pathname);
      return route.fulfill({ status: 404 });
    }
    return route.fulfill({ path });
  });
  const page = await ctx.newPage();
  page.on("pageerror", (err) => {
    errors.push(err.message);
    console.error(err.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error" || m.text().includes("THREE.Clock")) {
      errors.push(m.text());
      console.error(m.text());
    }
  });
  await page.goto(base + link);
  await page.evaluate(() => document.fonts.ready);
  return page;
}
async function shot(page, name) {
  if (captures)
    await page.screenshot({
      path: resolve(captures, name + ".png"),
      timeout: 30000,
    });
}
const close = (p) => p.context().close();
test("responsive hero, accessible sections and keyboard menu", async () => {
  const p = await visit(1440, 900, "/", "reduce");
  for (const [width, height] of [
    [1440, 900],
    [1366, 768],
    [1920, 1080],
    [2560, 1440],
    [1024, 768],
    [768, 1024],
    [430, 932],
    [390, 844],
    [360, 800],
  ]) {
    await p.setViewportSize({ width, height });
    await p.waitForTimeout(110);
    await shot(p, "hero-" + width);
    const result = await p.evaluate(() => {
      const box = (s) => document.querySelector(s).getBoundingClientRect();
      return [
        document.documentElement.scrollWidth,
        box(".hero-links").bottom,
        box(".hero-foot").top,
        box(".hero-copy").right,
        document.querySelectorAll("canvas").length,
      ];
    });
    console.log(width, result);
    assert.equal(result[0], width);
    assert.ok(result[1] < result[2]);
    assert.ok(result[3] <= width);
    assert.equal(result[4], 0);
  }
  await p.getByRole("button", { name: "Menu" }).click();
  await p.getByRole("navigation").waitFor({ state: "visible" });
  await shot(p, "menu");
  assert.ok(
    await p
      .locator(".nav a")
      .evaluateAll((links) =>
        links.every((a) => a.getBoundingClientRect().right <= innerWidth),
      ),
  );
  await p.keyboard.press("Escape");
  await p.getByRole("navigation").waitFor({ state: "hidden" });
  await p.locator(".toggle").click();
  await p.locator("#nav a[href='#work']").click();
  await p.waitForURL("**/#work");
  await p.locator(".cover img").first().evaluate((img) => img.decode());
  await shot(p, "work-phone");
  await p.locator(".project-copy a").first().click();
  await p.waitForURL("**/projects/ar-eliza/");
  await shot(p, "case-phone");
  await p.goto(base + "/#contact");
  await p.evaluate(() => document.getElementById("contact").scrollIntoView());
  await shot(p, "contact-phone");
  await close(p);
});
test("underwater gallery supports touch, keyboard, and reduced motion", async () => {
  const p = await visit(390, 844, "/", "reduce", true);
  const items = await p.locator(".project").evaluateAll((rows) => rows.map((row) => row.id));
  const current = p.locator(".gallery-controls a");
  for (const slug of items) {
    assert.equal(await current.getAttribute("href"), "#" + slug);
    await p.getByRole("button", { name: "Next exhibit" }).tap();
  }
  await current.focus();
  await p.keyboard.press("ArrowLeft");
  assert.equal(await current.getAttribute("href"), "#innovality-it");
  await p.keyboard.press("ArrowRight");
  await current.tap();
  await p.waitForURL("**/#ar-eliza");
  await p.getByRole("button", { name: "Issued" }).tap();
  assert.match(await p.locator(".invoice output").innerText(), /12 Sep 2025/);
  await p.getByRole("button", { name: "White", exact: true }).tap();
  assert.equal(await p.locator(".ring.white").count(), 1);
  assert.equal(await p.locator(".workflow").count(), items.length);
  await p.getByRole("button", { name: "Case 038" }).tap();
  assert.match(await p.locator("#advocate-diary output").innerText(), /Court 5/);
  await p.getByRole("button", { name: "Identify" }).tap();
  assert.match(await p.locator("#smart-classroom output").innerText(), /Registered student/);
  await p.getByRole("button", { name: "Projects", exact: true }).tap();
  assert.match(await p.locator("#innovality-it output").innerText(), /Project details/);
  await close(p);
});
test("expanded artwork, workflow, depth stops and surface return", async () => {
  const p = await visit(1366, 768, "/?quality=fallback");
  await p.waitForTimeout(900);
  const open = p.getByRole("button", { name: "Expand AR Eliza" });
  await open.click();
  const modal = p.getByRole("dialog");
  await modal.getByRole("button", { name: "Issued" }).click();
  assert.match(await modal.locator("output").innerText(), /12 Sep 2025/);
  await p.waitForTimeout(500);
  await shot(p, "expanded");
  await p.keyboard.press("Escape");
  await modal.waitFor({ state: "hidden" });
  assert.equal(await open.evaluate((el) => document.activeElement === el), true);
  await open.click();
  await modal.getByRole("button", { name: "Next exhibit" }).click();
  await modal.getByRole("button", { name: "Replay sample" }).click();
  await modal.getByRole("link", { name: "View project" }).click();
  await p.waitForURL("**/projects/ai-chatbot/");
  await p.locator("html.travelling").waitFor({ state: "hidden" });
  assert.equal(await p.locator(".detail h1").innerText(), "AI CHATBOT");
  await p.goto(base + "/?quality=fallback");
  await p.waitForTimeout(500);
  await p.locator(".depth-scale a[href='#contact']").click();
  await p.waitForFunction(() => document.querySelector(".reading").textContent === "1000 m");
  await p.locator("footer a[href='#intro']").click();
  await p.locator("html.surfacing").waitFor({ state: "visible", timeout: 3000 });
  await p.waitForFunction(() => scrollY < 1 && document.activeElement.id === "intro");
  assert.equal(await p.locator(".reading").innerText(), "0 m");
  await close(p);
});
test("compact depth menu and reduced motion exhibit", async () => {
  const p = await visit(390, 844, "/", "reduce", true);
  await p.getByRole("button", { name: "Expand AR Eliza" }).tap();
  await shot(p, "expanded-phone");
  await p.getByRole("button", { name: "Close exhibit" }).tap();
  await p.locator(".depth-compact").tap();
  await p.locator("#depth-menu a[href='#skills']").tap();
  await p.waitForURL("**/#skills");
  assert.ok(Math.abs((await p.locator("#skills").boundingBox()).y) < 2);
  await p.locator("footer a[href='#intro']").tap();
  await p.waitForURL("**/#intro");
  assert.equal(await p.locator("html.surfacing").count(), 0);
  await close(p);
});
test("WebGL disabled, skills, experience, contact, project details and resume", async () => {
  const p = await visit(1366, 768, "/?quality=fallback", "no-preference", true);
  await p.waitForTimeout(1450);
  assert.equal(await p.locator("canvas").count(), 0);
  await p.locator(".hero-links a").first().click();
  await p.waitForTimeout(1600);
  await shot(p, "work");
  assert.ok(Math.abs((await p.locator("#work").boundingBox()).y) < 8);
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForTimeout(350);
  await p.locator("#skill-2").click();
  await p.waitForTimeout(1350);
  await p
    .locator(".chosen")
    .getByText("PostgreSQL")
    .waitFor({ state: "visible" });
  assert.equal(
    await p.locator(".chosen .skill-example a").getAttribute("href"),
    "/projects/advocate-diary/",
  );
  await shot(p, "skills");
  await p.locator("summary").first().click();
  await p.locator("details[open]").waitFor();
  await p.evaluate(() => document.getElementById("contact").scrollIntoView());
  await p.waitForTimeout(1000);
  await shot(p, "contact");
  await p.locator(".contact-form button").click();
  assert.equal(await p.locator(".contact-form input:invalid").count(), 2);
  await p.getByLabel("Your name").fill("Test visitor");
  await p.getByLabel("Email address").fill("demo@example.com");
  await p
    .getByLabel("Message", { exact: true })
    .fill("Hello, can we discuss the chatbot?");
  await p.locator(".contact-form button").click();
  await p.locator(".message-received").waitFor({ timeout: 6000 });
  assert.equal(
    db
      .prepare("SELECT name FROM contact_messages WHERE email=?")
      .get("demo@example.com").name,
    "Test visitor",
  );
  await p.getByText("Write another message").click();
  await p.locator(".project-copy a").first().click();
  await p.locator("html.travelling").waitFor({ state: "visible", timeout: 3000 });
  await p.waitForURL("**/projects/ar-eliza/");
  await p.locator("html.travelling").waitFor({ state: "hidden", timeout: 4500 });
  assert.equal(await p.locator(".detail article").evaluate((node) => getComputedStyle(node).animationName), "none");
  assert.equal(await p.locator(".detail h1").evaluate((heading) => document.activeElement === heading), true);
  await shot(p, "detail");
  assert.equal(await p.locator("h1").innerText(), "AR ELIZA");
  await p.locator("[data-return]").click();
  await p.waitForURL(base + "/");
  await p.locator("html.travelling").waitFor({ state: "hidden", timeout: 4500 });
  assert.equal(await p.locator("#ar-eliza .project-copy a").first().evaluate((link) => document.activeElement === link), true);
  await shot(p, "back");
  assert.ok(
    Math.abs((await p.locator("#ar-eliza").boundingBox()).y - 768 * 0.18) <
      30,
  );
  await p.locator(".cover").first().click();
  await p.waitForURL("**/projects/ar-eliza/");
  await p.locator("html.travelling").waitFor({ state: "hidden", timeout: 4500 });
  for (const slug of ["ai-chatbot", "jewellery-ai", "advocate-diary", "smart-classroom", "innovality-it", "ar-eliza"]) {
    const next = p.locator(".next-project");
    const url = await next.getAttribute("href");
    assert.equal(url, "/projects/" + slug + "/");
    await next.click();
    await p.waitForURL(base + url, { timeout: 8000 });
    await p.locator("html.travelling").waitFor({ state: "hidden", timeout: 4500 });
    assert.ok(await p.locator("h1").isVisible());
  }
  await p.goto(base + "/resume/");
  assert.equal(await p.locator("h1").count(), 1);
  await p.emulateMedia({ media: "print" });
  assert.equal(await p.locator(".resume nav").isVisible(), false);
  await shot(p, "resume");
  await close(p);
});
test("published content, links, original download and printable résumé", async () => {
  const p = await visit(1280, 800, "/", "reduce");
  const links = (selector) => p.locator(selector).evaluateAll(
    (items) => items.map((a) => a.getAttribute("href")),
  );
  const github = "https://github.com/Tanmay-Ubhare";
  const linkedin = "https://www.linkedin.com/in/tanmay-ubhare/";
  const email = "mailto:tanmayubhare11012006@gmail.com";
  assert.deepEqual(await links(".hero-links a"), ["#work", "/resume/", github, linkedin]);
  assert.deepEqual(await links("#contact a:not(footer a)"), [email, linkedin, github, "/resume/"]);
  assert.deepEqual(await links(".contribution"), [
    "https://github.com/holzerjm/mass-ai-atlas/pull/62",
    "https://github.com/caret-collective/Playlist-Archiver-for-Spotify/pull/28",
  ]);
  assert.equal(await p.locator("details").count(), 2);
  assert.equal(await p.locator(".project").count(), 6);
  assert.equal(await p.locator(".skill").count(), 6);
  assert.doesNotMatch(await p.locator("main").textContent(), /sample copy|@example\.com|CGPA|\+91/i);
  await p.locator(".hero-links a[href='/resume/']").click();
  await p.waitForURL(base + "/resume/");
  assert.deepEqual(await links(".resume-links a:not([href^='tel'])"), [email, github, linkedin]);
  for (const score of ["7.0/10", "70.90%", "86.60%"]) {
    assert.ok(await p.getByText(score).isVisible());
  }
  // Chrome sends downloads outside Playwright's isolated route handler.
  // Fetch the link target within the page to check the actual export bytes.
  const pdf = await p.locator("a[download]").evaluate(async (a) => {
    const response = await fetch(a.href);
    return Array.from(new Uint8Array(await response.arrayBuffer()));
  });
  assert.deepEqual(Buffer.from(pdf), readFileSync("public/resume/tanmay-ubhare.pdf"));
  await p.evaluate(() => { window.print = () => { window.printCalled = true; }; });
  await p.locator(".resume-actions button").click();
  assert.equal(await p.evaluate(() => window.printCalled), true);
  for (const width of [1440, 768, 360]) {
    await p.setViewportSize({ width, height: 900 });
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
    await shot(p, "resume-" + width);
  }
  if (captures) await p.pdf({ format: "A4", path: resolve(captures, "resume.pdf") });
  await close(p);
});
test("live WebGL scene at desktop and mobile sizes", async () => {
  for (const [w, h] of [
    [1200, 750],
    [390, 844],
  ]) {
    const p = await visit(w, h, w > 700 ? "/?quality=high" : "/?quality=low");
    await p.locator(".ocean.live canvas").waitFor({ timeout: 30000 });
    await p.waitForTimeout(1600);
    await shot(p, "live-" + w);
    await p.mouse.move(w * 0.6, h * 0.4);
    await p.getByRole("button", { name: "Next exhibit" }).click();
    assert.equal(await p.locator(".gallery-controls a").getAttribute("href"), "#ai-chatbot");
    await p.waitForTimeout(250);
    assert.equal(await p.locator("canvas").count(), 1);
    if (w > 700) {
      for (const id of ["about", "skills", "work", "experience", "contact"]) {
        await p.evaluate(
          (id) => document.getElementById(id).scrollIntoView(),
          id,
        );
        await p.waitForTimeout(1750);
        await shot(p, "live-" + id);
      }
    }
    await close(p);
  }
});
test("no missing assets or browser errors", () => assert.deepEqual(errors, []));
