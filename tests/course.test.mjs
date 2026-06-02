import assert from "node:assert/strict";
import test from "node:test";

import {
  COURSE_MODULES,
  getCourseStats,
  getLessonBySlugs,
  getModuleBySlug,
} from "../src/lib/course/catalog.mjs";

test("course catalog exposes 15 modules and 70 lessons", () => {
  const stats = getCourseStats();

  assert.equal(COURSE_MODULES.length, 15);
  assert.equal(stats.totalModules, 15);
  assert.equal(stats.totalLessons, 70);
});

test("course catalog keeps ordered lessons inside each module", () => {
  const firstModule = COURSE_MODULES[0];

  assert.equal(firstModule.slug, "fundamentos-del-diseno");
  assert.equal(firstModule.lessons[0].order, 1);
  assert.equal(firstModule.lessons[0].slug, "introduccion-al-diseno");
});

test("course helpers find modules and lessons by slug", () => {
  const courseModule = getModuleBySlug("paisajismo");
  const lesson = getLessonBySlugs("paisajismo", "introduccion-al-paisajismo");

  assert.equal(courseModule.title, "Paisajismo");
  assert.equal(lesson.title, "Introduccion al paisajismo");
});

test("every module has a recommended study video", () => {
  for (const courseModule of COURSE_MODULES) {
    assert.match(courseModule.video.url, /^https:\/\/www\.youtube\.com\/watch\?v=/);
    assert.match(courseModule.video.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//);
    assert.equal(courseModule.video.language, "es");
    assert.ok(courseModule.video.title.length > 5);
    assert.ok(courseModule.video.durationSeconds >= 180);
    assert.ok(courseModule.video.durationSeconds <= 900);
  }
});

test("every module has a unique visual reference", () => {
  const visualSources = COURSE_MODULES.map((courseModule) => courseModule.visual.src);

  assert.equal(new Set(visualSources).size, COURSE_MODULES.length);
  for (const courseModule of COURSE_MODULES) {
    assert.match(courseModule.visual.src, /^\/images\/modules\//);
    assert.ok(courseModule.visual.caption.includes(courseModule.title.split(" ")[0]));
  }
});

test("every module has professional study content and assessment", () => {
  const correctPositions = [];

  for (const courseModule of COURSE_MODULES) {
    assert.ok(courseModule.studyContent.summary.length > 180);
    assert.ok(courseModule.studyContent.learningGoals.length >= 3);
    assert.ok(courseModule.studyContent.keyConcepts.length >= 4);
    assert.ok(courseModule.studyContent.workflow.length >= 4);
    assert.ok(courseModule.studyContent.practice.length > 80);
    assert.ok(courseModule.studyContent.mistakes.length >= 3);
    assert.ok(courseModule.studyContent.deliverable.length > 40);

    assert.equal(courseModule.assessment.questions.length, 5);
    for (const question of courseModule.assessment.questions) {
      assert.ok(question.question.length > 30);
      assert.equal(question.options.length, 4);
      assert.ok(question.correctIndex >= 0);
      assert.ok(question.correctIndex < question.options.length);
      assert.ok(question.feedback.length > 40);
      correctPositions.push(question.correctIndex);

      const optionWordCounts = question.options.map((option) => option.split(/\s+/).length);
      assert.ok(Math.max(...optionWordCounts) - Math.min(...optionWordCounts) <= 10);
    }
  }

  assert.ok(new Set(correctPositions).size > 1);
  assert.notEqual(correctPositions.every((position) => position === 0), true);
});
