
import { Suspense } from "react";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import { ProjectsFallback } from "@/components/Projects";
import type { ProjectCardData } from "@/components/Projects";
import Tools from "@/components/Tools";
import { client } from "@/tina/__generated__/client";

async function TinaProjects() {
  const { data, errors } = await client.queries.projectConnection({
    first: 100,
  });

  if (errors?.length) {
    throw new Error(
      `Failed to load projects from Tina: ${errors.map((error) => error.message).join(", ")}`,
    );
  }

  const projects: ProjectCardData[] = (
    data.projectConnection.edges ?? []
  ).flatMap((edge) => (edge?.node ? [edge.node] : []));

  return <Projects projects={projects} />;
}

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Tools />
      <Suspense fallback={<ProjectsFallback />}>
        <TinaProjects />
      </Suspense>
      <Contact/>
    </>
  );
}
