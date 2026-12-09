import { Suspense } from "react";
import Contact, { ContactFallback } from "@/components/Contact";
import Footer, { FooterFallback } from "@/components/Footer";
import Hero, { HeroFallback } from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import { ProjectsFallback } from "@/components/Projects";
import Tools from "@/components/Tools";
import { client } from "@/tina/__generated__/client";
import { ProjectCardData } from "@/types/ProjectTypes";

async function TinaHero() {
  const { data, errors } = await client.queries.about({
    relativePath: "about.md",
  });

  if (errors?.length) {
    throw new Error(
      `Failed to load about from Tina: ${errors.map((error) => error.message).join(", ")}`,
    );
  }

  return <Hero about={data.about} />;
}

async function TinaFooter() {
  const { data, errors } = await client.queries.about({
    relativePath: "about.md",
  });

  if (errors?.length) {
    throw new Error(
      `Failed to load about from Tina: ${errors.map((error) => error.message).join(", ")}`,
    );
  }

  return <Footer about={data.about} />;
}

async function TinaContact() {
  const { data, errors } = await client.queries.about({
    relativePath: "about.md",
  });

  if (errors?.length) {
    throw new Error(
      `Failed to load about from Tina: ${errors.map((error) => error.message).join(", ")}`,
    );
  }

  return <Contact about={data.about} />;
}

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
      <main className="wrap">
        <Suspense fallback={<HeroFallback />}>
          <TinaHero />
        </Suspense>
        <Tools />
        <Suspense fallback={<ProjectsFallback />}>
          <TinaProjects />
        </Suspense>
        <Suspense fallback={<ContactFallback />}>
          <TinaContact />
        </Suspense>
      </main>
      <Suspense fallback={<FooterFallback />}>
        <TinaFooter />
      </Suspense>
    </>
  );
}
