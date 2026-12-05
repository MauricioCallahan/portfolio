import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync, readFileSync } from "node:fs";
import { resumeSections } from "../src/data/resume.ts";
import { pdfHref } from "../src/lib/site.ts";
import { getActiveResumeEntry, shouldExploreResume } from "../src/lib/resume.ts";
import { projects } from "../src/data/projects.ts";

test("each project maps to its existing resume anchor and has usable shared details", () => {
  const entries = resumeSections.flatMap(section => section.entries).filter(entry => entry.projectHref);
  assert.equal(projects.length, entries.length);
  assert.equal(new Set(projects.map(project => project.resumeEntryId)).size, projects.length);
  for (const project of projects) {
    const entry = entries.find(entry => entry.id === project.resumeEntryId);
    assert.ok(entry);
    assert.equal(entry.projectHref, `/projects#${project.slug}`);
    for (const image of ["cover.png"]) assert.ok(existsSync(new URL(`../public/images/projects/${project.slug}/${image}`, import.meta.url)), `${project.slug}/${image}`);
    assert.ok(project.title && project.tagline && project.intro && project.technologies.length);
    assert.match(project.repo, /^https:\/\/github\.com\//);
    assert.ok(project.sections.length);
    for (const section of project.sections) {
      assert.ok(section.title && section.paragraphs.length && section.paragraphs.every(paragraph => paragraph.trim()));
    }
  }
});

test("resume overview and details share unique entries in the PDF's order", () => {
  const entries = resumeSections.flatMap(section => section.entries);
  assert.deepEqual(resumeSections.map(section => section.id), ["education", "experience", "projects", "activities", "skills"]);
  assert.deepEqual(entries.map(entry => entry.id), [
    "miami-university", "jpmorgan-chase", "peer-career-coach", "promptling",
    "riven-market", "pose-detection", "shpe-president", "technical-skills",
  ]);
  assert.equal(new Set(entries.map(entry => entry.id)).size, entries.length);
  for (const entry of entries) {
    assert.ok(entry.title && entry.summary && entry.bullets.length);
    if (entry.projectHref) assert.ok(projects.some(project => entry.projectHref === `/projects#${project.slug}`));
  }
  const pdf = readFileSync(new URL(`../public${pdfHref}`, import.meta.url));
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
});

test("active entry tracks boundaries, large jumps, reverse scrolling, and the last entry", () => {
  const positions = offset => [
    { id: "first", top: 1000 - offset, bottom: 1600 - offset },
    { id: "middle", top: 1700 - offset, bottom: 2300 - offset },
    { id: "last", top: 2400 - offset, bottom: 3000 - offset },
  ];
  assert.equal(getActiveResumeEntry([], 1000), undefined);
  for (const [offset, expected] of [
    [0, "first"], [1349, "first"], [1350, "middle"], [1900, "middle"],
    [2000, "last"], [3000, "last"], [1900, "middle"], [1350, "middle"], [1349, "first"], [0, "first"],
  ]) {
    assert.equal(getActiveResumeEntry(positions(offset), 1000), expected, `scroll offset ${offset}`);
  }
  assert.equal(getActiveResumeEntry([{ id: "only", top: 1500, bottom: 2000 }], 800), "only");
});

test("the overview slides aside before the first section reaches its bottom edge", () => {
  // Short overview: the usual three-quarter-screen trigger applies.
  assert.equal(shouldExploreResume(700, 400, 800), false);
  assert.equal(shouldExploreResume(600, 400, 800), true);
  // Tall overview: slide out while the section is still below it.
  assert.equal(shouldExploreResume(850, 776, 800), true);
  assert.equal(shouldExploreResume(900, 776, 800), false);
});
