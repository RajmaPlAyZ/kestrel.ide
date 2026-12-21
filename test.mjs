import { chromium } from "playwright";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const browser = await chromium.launch(
  process.platform === "win32" ? { channel: "msedge" } : {},
);
try {
  const p = await browser.newPage({ reducedMotion: "reduce" });
  p.setDefaultTimeout(3000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("requestfailed", (r) => errors.push(r.url()));
  for (const width of [1366, 390, 320, 768, 1024]) {
    await p.setViewportSize({ width, height: 850 });
    for (const page of ["index", "docs", "releases"]) {
      await p.goto(pathToFileURL("dist/" + page + ".html").href);
      await p.evaluate(() => document.fonts.ready);
      if (width === 1366) {
        const root = pathToFileURL("dist/").href;
        for (const url of await p.locator("a[href]").evaluateAll((links) =>
          links.map((link) => link.href).filter((url) => url.startsWith("file:")),
        )) assert(url.startsWith(root), page + " links outside the site: " + url);
      }
      if (width === 1366 || width === 390)
        await p.screenshot({ path: page + width + ".local.png" });
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        page + width,
      );
      assert(
        await p.evaluate(() =>
          Array.from(document.images).every((img) => img.naturalWidth),
        ),
      );
      if (page === "docs") {
        await p.keyboard.press("Control+k");
        await p.fill("input", "F9");
        assert((await p.locator("aside a").count()) > 1);
        await p.fill("input", "xyz_no_result");
        assert(await p.isVisible("#empty"));
      } else if (page === "index") {
        if (width < 731) {
          await p.click("#menu");
          assert(await p.isVisible("nav"));
        }
        for (const expected of ["OpenCode", "Antigravity", "Antigravity"]) {
          await p.click("#team .btn");
          assert.equal(await p.innerText("#team strong"), expected);
        }
        assert.equal(await p.innerText("#team .roundSteps [aria-pressed=true]"), "1. Lead");
        await p.click(".sessions button:nth-child(2)");
        assert((await p.innerText(".source")).includes("greet.test.ts"));
        await p.click(".sessions button:last-child");
        assert((await p.innerText(".source")).includes("PASS"));
        await p.click(".comparison button:last-child");
        assert((await p.locator(".comparison strong").count()) === 3);
        await p.click(".comparison button:first-child");
        assert((await p.locator(".comparison strong").count()) === 2);
        await p.locator(".tour summary").nth(2).click();
        await p.click(".demo button");
        await p.click(".keys button:last-child");
        assert.equal(await p.locator(".screen").getAttribute("data-mode"), "5");
        assert(await p.locator(".demo div").last().isVisible());
      } else assert((await p.locator(".file").count()) >= 4);
    }
    console.log(width, "OK");
  }
  await p.goto(pathToFileURL("dist/index.html").href);
  assert.equal(
    await p.locator(".bot").evaluate((el) => el.getAnimations().length),
    0,
  );
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.goto(pathToFileURL("dist/index.html").href);
  await p.waitForTimeout(1200);
  await p.mouse.move(500, 340);
  await p.mouse.wheel(0, 600);
  await p.waitForTimeout(900);
  assert(
    await p.locator(".bot").evaluate((el) => el.getAnimations().length > 0),
  );
  await p.click(".sessions button:nth-child(2)");
  await p.waitForTimeout(100);
  assert(
    await p
      .locator(".source pre")
      .evaluate((el) => parseFloat(getComputedStyle(el).opacity) < 1),
  );
  await p.waitForTimeout(600);
  assert.equal(
    await p
      .locator(".source pre")
      .evaluate((el) => getComputedStyle(el).opacity),
    "1",
  );
  console.log(errors);
  assert(await p.evaluate(() => scrollY > 0));
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
