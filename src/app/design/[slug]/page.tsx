import { Suspense } from "react";
import { notFound } from "next/navigation";
import DesignProjectDetail from "../../../components/DesignProjectDetail";
import { readProjectsForRender } from "../../../lib/projects-store";

export default function DesignProjectPage({ params }: PageProps<"/design/[slug]">) {
  return (
    <Suspense fallback={null}>
      <DesignProjectContent params={params} />
    </Suspense>
  );
}

async function DesignProjectContent({
  params,
}: {
  params: PageProps<"/design/[slug]">["params"];
}) {
  const { slug } = await params;
  const { design } = await readProjectsForRender();
  const project = design.find((item) => item.slug === slug);

  if (!project) notFound();

  const otherProjects = design.filter((item) => item.slug !== project.slug).slice(0, 3);

  return <DesignProjectDetail project={project} otherProjects={otherProjects} />;
}
