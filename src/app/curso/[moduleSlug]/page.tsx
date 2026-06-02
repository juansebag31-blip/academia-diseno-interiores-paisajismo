import { AcademyApp } from "@/components/academy-app";

export default async function ModulePage({
  params,
}: {
  params: Promise<{ moduleSlug: string }>;
}) {
  const { moduleSlug } = await params;
  return <AcademyApp section="curso" moduleSlug={moduleSlug} />;
}
