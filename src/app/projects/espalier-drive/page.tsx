import { pageMetadata } from "@/lib/site-seo";
import Image from "next/image";
import Link from "next/link";
import { PageHero, SiteShell } from "@/components/site-shell";

const gallery = [
  ["/images/espalier/FullSizeRender(5).jpg", "Rear elevation of the Espalier Drive white farmhouse"],
  ["/images/espalier/FullSizeRender.jpg", "Covered porch with timber ceiling and brick accents"],
  ["/images/espalier/FullSizeRender(3).jpg", "Front entry with natural wood posts and gabled porch"],
  ["/images/espalier/FullSizeRender(6).jpg", "Porch detail with brick steps and timber ceiling"],
  ["/images/espalier/FullSizeRender(8).jpg", "Angled view of the completed front porch and exterior"],
  ["/images/espalier/FullSizeRender(9).jpg", "Covered porch walkway with wood ceiling"],
  ["/images/espalier/FullSizeRender(10).jpg", "White kitchen cabinetry and cooktop detail"],
  ["/images/espalier/FullSizeRender(11).jpg", "Built-in mudroom cabinetry and bench"],
  ["/images/espalier/FullSizeRender(12).jpg", "Bathroom with white vanity and bathtub"],
  ["/images/espalier/FullSizeRender(13).jpg", "Vaulted living room with fireplace and built-in cabinets"],
  ["/images/espalier/FullSizeRender(15).jpg", "Open living room overlooking the entry and staircase"],
  ["/images/espalier/FullSizeRender(19).jpg", "Wide view of the custom kitchen and island"],
  ["/images/espalier/FullSizeRender(20).jpg", "Utility room with built-in cabinetry"],
  ["/images/espalier/FullSizeRender(18).jpg", "Custom kitchen with dark island and white cabinets"],
  ["/images/espalier/FullSizeRender(14).jpg", "Primary bathroom with freestanding tub and wood vanity"],
];

export default function EspalierDrivePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Project • Espalier Drive"
        title="A custom home built with warmth, detail, and long-term quality in mind."
        body="Espalier Drive reflects the kind of work we want Resolute Homes to be known for — thoughtful execution, refined finishes, and a finished product that feels both elevated and deeply livable."
      />
      <main className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <Link href="/projects" className="mb-7 inline-flex text-sm font-semibold text-[#8c6a43] hover:underline">← All projects</Link>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <section className="space-y-6 text-lg leading-8 text-[#5b5148]">
            <p>
              This project captures the balance we care about most: timeless design, high-end finish quality, and a home that feels strong, welcoming, and carefully built from the ground up.
            </p>
            <p>
              From the exterior presence to the interior detailing, Espalier Drive gives a clear picture of the craftsmanship and aesthetic direction we bring to custom home work.
            </p>
          </section>
          <section className="overflow-hidden rounded-[2rem] bg-white shadow-[0_25px_70px_rgba(54,37,20,0.10)]">
            <div className="relative aspect-[5/4]">
              <Image src="/images/espalier/FullSizeRender(2).jpg" alt="Espalier Drive exterior" fill sizes="(min-width: 1024px) 55vw, 100vw" preload className="object-cover" />
            </div>
          </section>
        </div>

        <section className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {gallery.map(([src, alt]) => (
            <a key={src} href={src} target="_blank" rel="noopener noreferrer" aria-label={`View larger photo: ${alt}`} className="block overflow-hidden rounded-[2rem] bg-white shadow-[0_25px_70px_rgba(54,37,20,0.10)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              <div className="relative aspect-[4/3]">
                <Image src={src} alt={alt} fill sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
            </a>
          ))}
        </section>
        <section className="mt-16">
          <h2 className="mb-6 text-3xl font-semibold tracking-tight text-[#1f1a17]">During construction</h2>
          <a href="/images/projects/espalier-drive/construction-progress.jpg" target="_blank" rel="noopener noreferrer" aria-label="View larger photo of Espalier Drive under construction" className="block max-w-xl overflow-hidden rounded-[2rem] bg-white shadow-[0_25px_70px_rgba(54,37,20,0.10)]">
            <Image src="/images/projects/espalier-drive/construction-progress.jpg" alt="Espalier Drive farmhouse during framing and exterior sheathing, before exterior finishes" width={1900} height={1425} sizes="(min-width: 768px) 575px, 100vw" className="h-auto w-full" />
          </a>
        </section>
        <section className="mt-16 flex flex-col gap-5 rounded-[2rem] bg-[#1f1a17] p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">Planning a custom home?</h2>
            <p className="mt-3 text-[#ddd2c7]">Tell us about your home and what you have in mind.</p>
          </div>
          <Link href="/contact" className="shrink-0 self-start rounded-full bg-[#f3e0c6] px-7 py-3 text-center text-sm font-semibold text-[#1f1a17] transition hover:bg-[#f7e8d3]">Schedule a Consultation</Link>
        </section>
      </main>
    </SiteShell>
  );
}

export const metadata = pageMetadata("/projects/espalier-drive");
