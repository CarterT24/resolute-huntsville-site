import { pageMetadata } from "@/lib/site-seo";
import { PageHero, SiteShell } from "@/components/site-shell";
import Link from "next/link";

export default function HighPerformancePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="High-Performance Building"
        title="High-performance homes in Huntsville, AL."
        body="A thoughtfully built home should do more than look beautiful. We approach new custom homes and major renovations with comfort, durability, moisture management, and energy efficiency in mind."
      />
      <main className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-2">
          {[
            "Greater comfort in every season",
            "Improved energy efficiency",
            "Healthier indoor air",
            "Durability-focused decisions that reduce avoidable issues over time",
          ].map((item) => (
            <div key={item} className="rounded-[1.75rem] border border-[#e6dac9] bg-[#fcfaf6] p-8 text-base leading-7 text-[#5b5148]">
              {item}
            </div>
          ))}
        </div>
        <div className="mt-12 max-w-4xl text-lg leading-8 text-[#5b5148]">
          <p>
            We believe a home should not only look beautiful on move-in day. It should continue to deliver comfort, performance, and peace of mind over the long haul. That mindset shapes the way we think about details, materials, and how a home comes together as a complete system.
          </p>
        </div>
        <section className="mt-16">
          <h2 className="text-3xl font-semibold tracking-tight text-[#1f1a17] sm:text-4xl">What goes into a high-performance home?</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {[
              { title: "Air sealing and insulation", body: "A continuous air barrier and thoughtful insulation strategy help limit unwanted air movement and heat transfer. Planning the details around openings and transitions is an important part of the discussion." },
              { title: "Moisture management", body: "North Alabama's humid climate makes drainage, drying potential, and water control important considerations for the roof, walls, foundation, and transitions between materials." },
              { title: "Ventilation and mechanical systems", body: "The building enclosure, heating and cooling design, and ventilation approach should be considered together. Comfort and indoor air quality depend on more than the equipment alone." },
              { title: "Windows, orientation, and comfort", body: "Window selection, placement, shading, and the site's orientation influence natural light and comfort. The right choices depend on the property, floor plan, and homeowner's priorities." },
            ].map((item) => (
              <article key={item.title} className="rounded-[1.75rem] border border-[#e6dac9] bg-[#fcfaf6] p-7">
                <h3 className="text-xl font-semibold text-[#1f1a17]">{item.title}</h3>
                <p className="mt-3 leading-7 text-[#5b5148]">{item.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl leading-7 text-[#5b5148]">Every project has different needs. Performance goals, construction assemblies, materials, and budget should be aligned during planning rather than treated as a fixed package or an unsupported savings guarantee.</p>
          <div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold">
            <Link href="/contact" className="rounded-full bg-[#1f1a17] px-6 py-3 text-white transition hover:bg-[#342c27]">Schedule a Consultation</Link>
            <Link href="/custom-homes" className="self-center text-[#8c6a43] hover:underline">Explore custom homes →</Link>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}

export const metadata = pageMetadata("/high-performance");
