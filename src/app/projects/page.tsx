import { pageMetadata } from "@/lib/site-seo";
import { PageHero, SiteShell } from "@/components/site-shell";
import { ProjectCard } from "@/components/project-gallery";
import { bathroomRemodels, espalierDriveCard, kitchenRemodels, shadyLane, sunroomAddition } from "@/lib/project-gallery";

export default function ProjectsPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Projects"
        title="Selected work that reflects the way we build."
        body="Explore a growing collection of custom home, remodel, and addition projects that show the craftsmanship, quality, and design sensibility behind Resolute Homes."
      />
      <main className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <h2 className="mb-8 text-3xl font-semibold tracking-tight text-[#1f1a17]">Custom homes</h2>
        <div className="grid gap-8 sm:grid-cols-2">
          {[espalierDriveCard, shadyLane].map((project) => <ProjectCard key={project.href} project={project} />)}
        </div>
        <section className="mt-16">
          <h2 className="mb-8 text-3xl font-semibold tracking-tight text-[#1f1a17]">Remodels &amp; additions</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[kitchenRemodels, bathroomRemodels, sunroomAddition].map((project) => <ProjectCard key={project.href} project={project} />)}
          </div>
        </section>
      </main>
    </SiteShell>
  );
}

export const metadata = pageMetadata("/projects");
