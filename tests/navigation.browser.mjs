// With the app on 127.0.0.1:3000, run with Playwright available via NODE_PATH.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch({
  channel: "msedge",
  headless: true,
  // Headless mode hides the scrollbar by default, masking layout shifts.
  ignoreDefaultArgs: ["--hide-scrollbars"],
});

try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));

  // Below 768px the links live in a popover menu: open it before measuring or clicking them.
  const menu = page.getByRole("button", { name: "Menu" });
  const openMenu = async () => {
    const isOpen = await page.locator(".navbar-links").evaluate((list) => list.matches(":popover-open"));
    if (!isOpen && await menu.isVisible()) await menu.click();
  };

  const aligned = async () => { await openMenu(); await page.waitForFunction(() => {
    const list = document.querySelector(".navbar-links");
    const active = list.querySelector('a[aria-current="page"]');
    const highlight = getComputedStyle(list, "::before");
    const transform = new DOMMatrixReadOnly(highlight.transform);
    return list.hasAttribute("data-highlight") && active &&
      Math.abs(transform.m41 - active.offsetLeft) < 1 &&
      Math.abs(transform.m42 - active.offsetTop) < 1 &&
      Math.abs(parseFloat(highlight.width) - active.offsetWidth) < 1 &&
      Math.abs(parseFloat(highlight.height) - active.offsetHeight) < 1;
  }); };

  const navBounds = () => page.evaluate(() =>
    [...document.querySelectorAll(".navbar, .navbar-links a")].map((element) => {
      const { x, width, height } = element.getBoundingClientRect();
      return { x, width, height };
    }));

  for (const width of [1280, 1100, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("http://127.0.0.1:3000");
    await page.evaluate(() => document.fonts.ready);
    await aligned();
    const initialBounds = await navBounds();
    await page.evaluate(() => {
      window.navDocument = document;
      window.navElement = document.querySelector("body > nav");
      window.footerElement = document.querySelector("body > footer");
      window.navTransitions = [];
      window.pageArrivals = 0;
      document.addEventListener("animationstart", (event) => {
        if (event.animationName === "page-arrive") window.pageArrivals++;
      });
      document.querySelector(".navbar-links").addEventListener("transitionrun", (event) => {
        window.navTransitions.push(event.propertyName);
      });
    });
    const nav = page.getByRole("navigation", { name: "Main navigation" });
    for (const label of ["About Me", "Experience", "Projects", "Home"]) {
      await nav.getByRole("link", { name: label, exact: true }).click();
      await page.waitForFunction((text) =>
        document.querySelector('.navbar-links a[aria-current="page"]')?.textContent === text, label);
      await aligned();
      assert.deepEqual(await navBounds(), initialBounds,
        "navbar and all links should keep their position and size on long and short pages");
      assert.equal(await page.evaluate(() => window.navDocument === document), true,
        "navigation should preserve the shared highlight across pages");
      assert.equal(await page.evaluate(() =>
        window.navElement === document.querySelector("body > nav") &&
        window.footerElement === document.querySelector("body > footer")), true,
      "the navbar and footer should persist outside the page fade");
    }
    assert.ok(await page.evaluate(() => window.pageArrivals >= 4),
      "new page content should fade in on each navigation");
    await page.goBack();
    await page.waitForURL("**/projects");
    await aligned();
    await page.goForward();
    await page.waitForURL("http://127.0.0.1:3000/");
    await aligned();
    assert.ok(await page.evaluate(() => window.navTransitions.includes("transform")),
      "the highlight should slide between navigation items");
  }

  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto("http://127.0.0.1:3000/about");
  await menu.click();
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".navbar-links").evaluate((list) => list.matches(":popover-open")), false,
    "Escape should close the mobile menu");
  assert.equal(await page.evaluate(() => document.activeElement.textContent), "Menu",
    "closing the mobile menu should return focus to its button");
  await menu.click();
  await page.locator('.navbar-links a[href="/projects"]').click();
  await page.waitForURL("**/projects");
  assert.equal(await page.locator(".navbar-links").evaluate((list) => list.matches(":popover-open")), false,
    "choosing a link should close the mobile menu");
  assert.ok(await page.locator(".navbar").evaluate((nav) => nav.getBoundingClientRect().height < 80),
    "the mobile navbar should fit on one row");

  // Old project pages redirect to their pop-up on /projects.
  await page.goto("http://127.0.0.1:3000/projects/riven-market");
  await page.waitForURL("**/projects#riven-market");
  const riven = page.locator('dialog[data-project="riven-market"]');
  await riven.waitFor({ state: "visible" });
  assert.equal(await riven.evaluate((dialog) => dialog.open && dialog.contains(document.activeElement)), true,
    "an old project link should open its pop-up with focus inside it");
  await page.keyboard.press("Escape");
  await riven.waitFor({ state: "hidden" });
  // The dialog's close event arrives a task after it hides, so wait for the address to follow.
  await page.waitForFunction(() => location.hash === "");
  const details = page.getByRole("button", { name: "Promptling details" });
  await details.click();
  const promptling = page.locator('dialog[data-project="promptling"]');
  await promptling.waitFor({ state: "visible" });
  assert.equal(await page.evaluate(() => location.hash), "#promptling");
  await promptling.getByRole("button", { name: "Close" }).click();
  await promptling.waitFor({ state: "hidden" });
  assert.equal(await details.evaluate((button) => button === document.activeElement), true,
    "closing a pop-up should return focus to its Details button");
  await aligned();
  assert.equal(await page.locator('.navbar-links a[aria-current="page"]').textContent(), "Projects");
  await page.setViewportSize({ width: 1280, height: 900 });
  await aligned();

  await page.evaluate(() => {
    document.querySelector('.navbar-links a[href="/projects"]').click();
    requestAnimationFrame(() => document.querySelector('.navbar-links a[href="/about"]').click());
  });
  await page.waitForURL("**/about");
  await aligned();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Home", exact: true }).focus();
  await page.keyboard.press("Enter");
  await page.waitForURL("http://127.0.0.1:3000/");
  await aligned();

  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(await page.locator(".navbar-links").evaluate((list) =>
    getComputedStyle(list, "::before").transitionDuration), "0s");
  await page.getByRole("navigation").getByRole("link", { name: "About Me" }).click();
  await page.waitForURL("**/about");
  await aligned();
  assert.equal(await page.locator(".page-transition").evaluate((content) =>
    getComputedStyle(content).animationName), "none");

  await page.goto("http://127.0.0.1:3000/missing");
  await page.waitForFunction(() => !document.querySelector(".navbar-links").hasAttribute("data-highlight"));
  assert.deepEqual(errors, []);
  console.log("Transition checks passed: desktop, mobile menu, history, nested routes, resize, rapid navigation, keyboard, page fades, reduced motion, and unmatched routes.");
} finally {
  await browser.close();
}
