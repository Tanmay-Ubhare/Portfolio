import { test, before, after } from "node:test";
import { strict as assert } from "node:assert";
import { chromium } from "playwright-core";
import { resolve } from "node:path";
import { existsSync, mkdirSync } from "node:fs";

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
    if (m.type() === "error") {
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
  await shot(p, "work-phone");
  await p.locator(".project-copy a").first().click();
  await p.waitForURL("**/projects/ai-chatbot/");
  await shot(p, "case-phone");
  await p.goto(base + "/#contact");
  await p.evaluate(() => document.getElementById("contact").scrollIntoView());
  await shot(p, "contact-phone");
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
  await p.getByRole("link", { name: "Explore Database skills" }).click();
  await p.waitForTimeout(1350);
  await p
    .locator(".chosen")
    .getByText("PostgreSQL")
    .waitFor({ state: "visible" });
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
  await p.locator(".passage").waitFor({ state: "visible", timeout: 3000 });
  await p.waitForURL("**/projects/ai-chatbot/");
  await p.locator(".passage").waitFor({ state: "hidden", timeout: 4500 });
  await shot(p, "detail");
  assert.equal(await p.locator("h1").innerText(), "AI CHATBOT");
  await p.locator("[data-return]").click();
  await p.waitForURL(base + "/");
  await p.locator(".passage").waitFor({ state: "hidden", timeout: 4500 });
  await shot(p, "back");
  assert.ok(
    Math.abs((await p.locator("#ai-chatbot").boundingBox()).y - 768 * 0.18) <
      30,
  );
  await p.locator(".cover").first().click();
  await p.waitForURL("**/projects/ai-chatbot/");
  await p.locator(".passage").waitFor({ state: "hidden", timeout: 4500 });
  for (let n = 0; n < 5; n++) {
    const next = p.locator(".next-project");
    const url = await next.getAttribute("href");
    await next.click();
    await p.waitForURL(base + url, { timeout: 8000 });
    await p.locator(".passage").waitFor({ state: "hidden", timeout: 4500 });
    assert.ok(await p.locator("h1").isVisible());
  }
  await p.goto(base + "/resume/");
  assert.equal(await p.locator("h1").count(), 1);
  await p.emulateMedia({ media: "print" });
  await shot(p, "resume");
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
    await p.mouse.click(w * 0.62, h * 0.45);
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
