import assert from "node:assert/strict";
import { test } from "node:test";
import { getEntrySide, isActivePath, recordPath, getPreviousPath } from "../src/lib/navigation.ts";

test("navigation highlights the current section, including project details", () => {
  assert.equal(isActivePath("/", "/"), true);
  assert.equal(isActivePath("/about", "/about"), true);
  assert.equal(isActivePath("/projects/fire", "/projects"), true);
  assert.equal(isActivePath("/projects/fire", "/"), false);
  assert.equal(isActivePath("/projects-archive", "/projects"), false);
  assert.equal(isActivePath("/missing", "/about"), false);
});

test("a page enters from the side of the tab the visitor came from", () => {
  assert.equal(getEntrySide(null, "/experience"), "left");
  assert.equal(getEntrySide("/", "/experience"), "left");
  assert.equal(getEntrySide("/about", "/experience"), "left");
  assert.equal(getEntrySide("/projects", "/experience"), "right");
  assert.equal(getEntrySide("/projects/fire", "/experience"), "right");
  assert.equal(getEntrySide("/contact", "/experience"), "right");
  assert.equal(getEntrySide("/missing", "/experience"), "left");
});

test("recording paths keeps the previous distinct path", () => {
  recordPath("/contact");
  recordPath("/experience");
  recordPath("/experience");
  assert.equal(getPreviousPath(), "/contact");
});
