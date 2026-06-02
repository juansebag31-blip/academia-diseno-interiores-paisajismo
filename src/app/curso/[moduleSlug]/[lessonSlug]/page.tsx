import { AcademyApp } from "@/components/academy-app";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ moduleSlug: string; lessonSlug: string }>;
}) {
  const { moduleSlug, lessonSlug } = await params;
  return <AcademyApp section="clase" moduleSlug={moduleSlug} lessonSlug={lessonSlug} />;
}
