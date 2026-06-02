import assert from "node:assert/strict";
import test from "node:test";

import {
  calculateProgressStats,
  findContinueLesson,
} from "../src/lib/progress/progress.mjs";

const lessons = [
  { id: "lesson-1", moduleTitle: "Modulo A", title: "Clase 1" },
  { id: "lesson-2", moduleTitle: "Modulo A", title: "Clase 2" },
  { id: "lesson-3", moduleTitle: "Modulo B", title: "Clase 3" },
];

test("progress stats count completed classes and percentage", () => {
  const stats = calculateProgressStats(lessons, {
    "lesson-1": { status: "completed" },
    "lesson-2": { status: "in_progress" },
  });

  assert.equal(stats.completedLessons, 1);
  assert.equal(stats.inProgressLessons, 1);
  assert.equal(stats.totalLessons, 3);
  assert.equal(stats.percentComplete, 33);
});

test("continue lesson prefers in-progress lessons, then first pending lesson", () => {
  const current = findContinueLesson(lessons, {
    "lesson-2": { status: "in_progress" },
  });
  const next = findContinueLesson(lessons, {
    "lesson-1": { status: "completed" },
    "lesson-2": { status: "completed" },
  });

  assert.equal(current.id, "lesson-2");
  assert.equal(next.id, "lesson-3");
});
