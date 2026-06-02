declare module "*.mjs" {
  export const COURSE_MODULES: unknown;
  export const ALL_LESSONS: unknown;
  export function getCourseStats(): unknown;
  export function getModuleBySlug(slug: string): unknown;
  export function getLessonBySlugs(moduleSlug: string, lessonSlug: string): unknown;
  export function calculateProgressStats(lessons: unknown, progress: unknown): unknown;
  export function findContinueLesson(lessons: unknown, progress: unknown): unknown;
}
