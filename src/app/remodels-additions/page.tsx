import { pageMetadata } from "@/lib/site-seo";
import { PageHero, SiteShell } from "@/components/site-shell";
import { ProjectCard } from "@/components/project-gallery";
import { bathroomRemodels, kitchenRemodels, sunroomAddition } from "@/lib/project-gallery";
import Link from "next/link";
import { remodelServices } from "@/lib/remodel-services";

export default function RemodelsPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Remodels & Additions"
        title="Home remodels and additions in Huntsville, AL."
        body="Thoughtful renovations and additions that improve the way your home looks, feels, and functions. We focus on careful planning and a finished result that feels seamless and lasting."
      />
      <main className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <section className="space-y-6 text-lg leading-8 text-[#5b5148]">
            <p>
              Remodel work requires more than good design ideas. It requires communication, decision-making, sequencing, and attention to detail so the finished space feels intentional instead of pieced together.
            </p>
            <p>
              Whether the goal is more space, better flow, or a more refined finished product, we approach remodels with the same care and discipline we bring to custom homes.
            </p>
          </section>
          <section className="rounded-[1.75rem] border border-[#e6dac9] bg-[#fcfaf6] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#8c6a43]">Common project types</p>
            <ul className="mt-6 space-y-4 text-base leading-7 text-[#5b5148]">
              <li>• Major interior remodels</li>
              {remodelServices.map((service) => (
                <li key={service.href}>• <Link href={service.href} className="font-semibold text-[#8c6a43] underline decoration-[#d9c7af] underline-offset-4 hover:text-[#5f4528] focus-visible:underline">{service.name} →</Link></li>
              ))}
              <li>• Updates that improve comfort, performance, and livability</li>
            </ul>
          </section>
        </div>
        <section className="mt-16">
          <h2 className="mb-8 text-3xl font-semibold tracking-tight text-[#1f1a17] sm:text-4xl">Explore renovation project photos</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[kitchenRemodels, bathroomRemodels, sunroomAddition].map((project) => <ProjectCard key={project.href} project={project} />)}
          </div>
        </section>
      </main>
    </SiteShell>
  );
}

export const metadata = pageMetadata("/remodels-additions");
