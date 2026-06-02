import { AcademyApp } from "@/components/academy-app";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  return <AcademyApp section="proyectos" projectId={projectId} />;
}
