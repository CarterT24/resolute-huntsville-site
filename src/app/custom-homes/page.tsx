import { pageMetadata } from "@/lib/site-seo";
import Image from "next/image";
import Link from "next/link";
import { PageHero, SiteShell } from "@/components/site-shell";
import { ProjectCard } from "@/components/project-gallery";
import { espalierDriveCard, shadyLane } from "@/lib/project-gallery";

export default function CustomHomesPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Custom Homes"
        title="Custom homes in Huntsville, built around the way you live."
        body="Planning a custom home in Huntsville, Madison, or North Alabama? Our goal is to create a home that reflects your priorities, your property, and the quality, comfort, and durability that matter for years to come."
      />
      <main className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <section className="space-y-6 text-lg leading-8 text-[#5b5148]">
            <p>
              Every custom home starts with understanding the client, the property, and the priorities that matter most. We believe the process should feel grounded, thoughtful, and well-led from the beginning.
            </p>
            <p>
              That means clear conversations, disciplined planning, and building with the kind of care that creates a home you can be proud of for years.
            </p>
          </section>
          <section className="overflow-hidden rounded-[1.75rem] border border-[#e6dac9] bg-white shadow-[0_20px_50px_rgba(60,41,19,0.06)]">
            <div className="relative aspect-[5/4]">
              <Image
                src="/images/espalier-rear.jpg"
                alt="Rear exterior of a custom home by Resolute Homes"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </section>
        </div>

        <section className="mt-16 rounded-[1.75rem] border border-[#e6dac9] bg-[#fcfaf6] p-8 sm:p-10">
          <h2 className="text-3xl font-semibold tracking-tight text-[#1f1a17] sm:text-4xl">Build a custom home on your land</h2>
          <div className="mt-5 max-w-3xl space-y-4 text-base leading-7 text-[#5b5148] sm:text-lg">
            <p>Whether you already own a lot or are still exploring property in the Huntsville area, the homesite is a key part of planning a custom build. Access, slope, utility availability, drainage, and the relationship between the house and the land can all shape the design and budget.</p>
            <p>Bring existing house plans if you have them, or begin with your priorities. We can discuss the intended space, floor plan, construction scope, and high-performance goals before moving into detailed planning.</p>
          </div>
          <div className="mt-7 flex flex-wrap gap-5 text-sm font-semibold">
            <Link href="/contact" className="rounded-full bg-[#1f1a17] px-6 py-3 text-white transition hover:bg-[#342c27]">Schedule a Consultation</Link>
            <Link href="/high-performance" className="self-center text-[#8c6a43] hover:underline">Explore high-performance building →</Link>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="mb-8 text-3xl font-semibold tracking-tight text-[#1f1a17] sm:text-4xl">Explore our custom homes</h2>
          <div className="grid gap-8 sm:grid-cols-2">
            {[espalierDriveCard, shadyLane].map((project) => <ProjectCard key={project.href} project={project} />)}
          </div>
        </section>

        <div className="mt-12 rounded-[1.75rem] border border-[#e6dac9] bg-[#fcfaf6] p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#8c6a43]">What to expect</p>
          <ul className="mt-6 space-y-4 text-base leading-7 text-[#5b5148]">
            <li>• Clear early-stage project conversations</li>
            <li>• Guidance through planning and scope alignment</li>
            <li>• Craftsmanship-focused execution</li>
            <li>• Communication that keeps the project moving</li>
            <li>• A finished home built for comfort, durability, and daily life</li>
          </ul>
        </div>
      </main>
    </SiteShell>
  );
}

export const metadata = pageMetadata("/custom-homes");
