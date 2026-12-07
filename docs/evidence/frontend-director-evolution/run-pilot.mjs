import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";

const [distPath, evidencePath, baselineJson] = process.argv.slice(2);
assert.ok(distPath && evidencePath && process.env.PILOT_TOOLS, "Usage: PILOT_TOOLS=/absolute/test-tools node run-pilot.mjs /catalog/dist /evidence [baseline/results.json]");
const tooling = createRequire(join(process.env.PILOT_TOOLS, "package.json"));
const { chromium: playwright } = tooling("playwright");
const { default: chromium } = tooling("@sparticuz/chromium");
const axe = tooling("axe-core");
const widths = [390, 768, 1440];
const labels = ["Visão geral", "Componentes", "Identidades", "Inteligência", "Arquitetura"];
const destinations = ["overview", "components", "themes", "intelligence", "architecture"];
const dist = resolve(distPath);
const evidence = resolve(evidencePath);
const baseline = baselineJson ? JSON.parse(await readFile(baselineJson, "utf8")) : undefined;
const report = { browser: "", dpr: 1, height: 900, reducedMotion: "reduce", widths, states: {}, failures: [], performance: [] };

await mkdir(evidence, { recursive: true });
const server = createServer(async (req, res) => {
  const pathname = new URL(req.url, "http://127.0.0.1").pathname;
  const type = pathname === "/" ? "text/html" :
    /^\/assets\/[\w.-]+\.js$/.test(pathname) ? "text/javascript" :
    /^\/assets\/[\w.-]+\.css$/.test(pathname) ? "text/css" : undefined;
  if (!type) {
    res.writeHead(pathname === "/favicon.ico" ? 204 : 404).end();
    return;
  }
  try {
    const contents = await readFile(join(dist, pathname === "/" ? "index.html" : pathname.slice(1)));
    res.writeHead(200, { "content-type": type, "cache-control": "no-store" }).end(contents);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((done, reject) => server.once("error", reject).listen(0, "127.0.0.1", done));
const origin = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  browser = await playwright.launch({ executablePath: await chromium.executablePath(), args: chromium.args });
  report.browser = browser.version();
  assert.equal(report.browser, "149.0.7827.0");
  const context = await browser.newContext({ viewport: { width: 390, height: 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  await context.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin === origin) return route.continue();
    if (url.hostname === "fonts.googleapis.com") return route.fulfill({ status: 200, contentType: "text/css", body: "" });
    return route.abort("blockedbyclient");
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });

  async function verify(label, fn) {
    try {
      await fn();
    } catch (error) {
      report.failures.push({ label, message: error.message });
    }
  }

  async function collect(width, name) {
    const key = `${width}/${name}`;
    const story = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      title: document.querySelector("h1")?.textContent,
      theme: document.querySelector("main")?.dataset.designTheme,
      assets: [...document.querySelectorAll("img,video,source,[poster]")].map(node =>
        [node.tagName, node.getAttribute("src"), node.getAttribute("srcset"), node.getAttribute("poster")]),
      logos: [...document.querySelectorAll(".brand")].map(node => [node.textContent, node.getAttribute("href")]),
      protectedCopy: document.querySelector(".content")?.textContent,
      fontImports: [...document.styleSheets].flatMap(sheet => Array.from(sheet.cssRules).flatMap(rule =>
        rule.type === CSSRule.IMPORT_RULE ? [rule.href] : [])),
    }));
    await page.screenshot({ path: join(evidence, `${width}-${name}.png`), animations: "disabled" });
    await page.addScriptTag({ content: axe.source });
    const violations = await page.evaluate(async () => (await window.axe.run()).violations
      .filter(item => ["critical", "serious"].includes(item.impact))
      .flatMap(item => item.nodes.map(node => `${item.id}: ${node.target.join(" ")}`)).sort());
    report.states[key] = { ...story, violations };
    await verify(`${key}: document overflow`, () => assert.equal(story.scrollWidth, story.width));
    if (baseline) {
      const previous = baseline.states[key];
      await verify(`${key}: assets, branding and copy`, () => {
        for (const field of ["title", "theme", "assets", "logos", "protectedCopy", "fontImports"]) {
          assert.deepEqual(story[field], previous[field], field);
        }
      });
      await verify(`${key}: no new critical or serious axe findings`, () =>
        assert.deepEqual(violations.filter(violation => !previous.violations.includes(violation)), []));
    }
  }

  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("about:blank");
    await page.goto(origin + "/#/overview");
    await page.getByRole("heading", { level: 1 }).waitFor();
    await page.evaluate(() => document.fonts.ready);
    const mobile = page.getByRole("navigation", { name: "Navegação móvel" });
    const desktop = page.getByRole("navigation", { name: "Navegação principal" });
    const nav = width === 390 ? mobile : desktop;
    const activeNav = await nav.evaluate(node => {
      const label = link => {
        const copy = link.cloneNode(true);
        copy.querySelectorAll('[aria-hidden="true"]').forEach(icon => icon.remove());
        return copy.textContent.trim();
      };
      return {
      links: Array.from(node.querySelectorAll("a"), link => [label(link), link.getAttribute("href")]),
      visible: node.clientWidth > 0,
      status: label(node.querySelector('[aria-current="page"]')),
      boxes: Array.from(node.querySelectorAll("a"), link => {
        const l = link.getBoundingClientRect();
        const nav = node.getBoundingClientRect();
        return [l.left, l.right, nav.left, nav.right];
      }),
      };
    });
    await verify(`${width}: existing navigation and current status`, async () => {
      assert.deepEqual(activeNav.links, labels.map((label, index) => [label, "#/" + destinations[index]]));
      assert.equal(activeNav.status, labels[0]);
      assert.equal(activeNav.visible, true);
      assert.equal(await (width === 390 ? desktop : mobile).isVisible(), false);
    });
    if (width === 390) {
      await verify("390: all five destinations initially visible without lateral scrolling", () =>
        assert.ok(activeNav.boxes.every(([left, right, navLeft, navRight]) => left >= navLeft && right <= navRight),
          JSON.stringify(activeNav.boxes)));
    }
    await collect(width, "overview");

    const initial = nav.getByRole("link", { name: labels[0] });
    await initial.focus();
    await page.keyboard.press("Tab");
    await verify(`${width}: keyboard focus and outline on Components`, async () => {
      const focused = await nav.getByRole("link", { name: labels[1] }).evaluate(node => ({
        focused: document.activeElement === node && node.matches(":focus-visible"),
        outline: getComputedStyle(node).outlineStyle,
        width: parseFloat(getComputedStyle(node).outlineWidth),
        bounds: node.getBoundingClientRect().toJSON(),
      }));
      assert.ok(focused.focused && focused.outline !== "none" && focused.width >= 2);
      assert.ok(focused.bounds.left >= 0 && focused.bounds.right <= width);
    });
    await page.screenshot({ path: join(evidence, `${width}-keyboard.png`), animations: "disabled" });
    await page.keyboard.press("Enter");
    await verify(`${width}: Components navigation`, async () => {
      await page.locator(".content h1").filter({ hasText: "Componentes" }).waitFor({ timeout: 3000 });
      assert.equal(new URL(page.url()).hash, "#/components");
      assert.equal(await nav.getByRole("link", { name: labels[1] }).getAttribute("aria-current"), "page");
    });
    const increment = page.getByRole("button", { name: "Testar interação" });
    await increment.click({ timeout: 3000 });
    await verify(`${width}: design button increments`, async () => assert.equal(await page.locator(".click-label strong").textContent(), "1"));
    await collect(width, "components");

    await nav.getByRole("link", { name: labels[2] }).click({ timeout: 3000 });
    const theme = page.getByRole("button", { name: /Atelier/ });
    await theme.click({ timeout: 3000 });
    await verify(`${width}: theme switching`, async () => {
      assert.equal(new URL(page.url()).hash, "#/themes");
      assert.equal(await page.locator("main").getAttribute("data-design-theme"), "atelier");
      assert.equal(await theme.getAttribute("aria-pressed"), "true");
    });
    await collect(width, "atelier");
  }

  const perf = await context.newPage();
  const session = await context.newCDPSession(perf);
  await session.send("Network.enable");
  await session.send("Network.setCacheDisabled", { cacheDisabled: true });
  await perf.addInitScript(() => {
    window.pilotVitals = { lcp: null, cls: 0 };
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) window.pilotVitals.lcp = entry.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.pilotVitals.cls += entry.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  for (let run = 1; run <= 3; run += 1) {
    await perf.goto("about:blank");
    await perf.goto(origin + "/#/overview", { waitUntil: "load" });
    await perf.evaluate(() => document.fonts.ready);
    await perf.waitForTimeout(750);
    const vitals = await perf.evaluate(() => window.pilotVitals);
    report.performance.push({ run, ...vitals });
    await verify(`performance ${run}: measures present`, () =>
      assert.ok(Number.isFinite(vitals.lcp) && vitals.lcp > 0 && Number.isFinite(vitals.cls)));
  }
  const median = metric => report.performance.map(entry => entry[metric]).sort((a, b) => a - b)[1];
  report.medians = { lcp: median("lcp"), cls: median("cls") };
  report.consoleErrors = errors;
  const knownErrors = baseline?.consoleErrors ?? [];
  await verify("no new console errors", () => assert.deepEqual(errors.filter(error => !knownErrors.includes(error)), []));
} catch (error) {
  report.failures.push({ label: "browser harness", message: error.stack });
} finally {
  await browser?.close();
  await new Promise(done => server.close(done));
}
await writeFile(join(evidence, "results.json"), JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify({ browser: report.browser, failures: report.failures, performance: report.performance, medians: report.medians }, null, 2));
process.exitCode = report.failures.length ? 1 : 0;
