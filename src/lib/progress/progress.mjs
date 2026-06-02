export function calculateProgressStats(lessons, progress) {
  const completedLessons = lessons.filter((lesson) => progress[lesson.id]?.status === "completed").length;
  const inProgressLessons = lessons.filter((lesson) => progress[lesson.id]?.status === "in_progress").length;
  const totalLessons = lessons.length;

  return {
    completedLessons,
    inProgressLessons,
    totalLessons,
    percentComplete: totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100),
  };
}

export function findContinueLesson(lessons, progress) {
  return (
    lessons.find((lesson) => progress[lesson.id]?.status === "in_progress") ??
    lessons.find((lesson) => progress[lesson.id]?.status !== "completed") ??
    lessons[0]
  );
}
