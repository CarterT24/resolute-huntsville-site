import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import { remodelServices, type RemodelService } from "@/lib/remodel-services";
import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY, SITE_NAME, SITE_URL } from "@/lib/site-seo";

export function RemodelServicePage({ service }: { service: RemodelService }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${service.href}#service`,
    serviceType: service.name,
    name: service.name,
    description: service.intro,
    url: `${SITE_URL}${service.href}`,
    provider: { "@type": "GeneralContractor", "@id": `${SITE_URL}/#business`, name: SITE_NAME, url: SITE_URL },
    areaServed: [
      { "@type": "City", name: "Huntsville", containedInPlace: { "@type": "State", name: "Alabama" } },
      { "@type": "City", name: "Madison", containedInPlace: { "@type": "State", name: "Alabama" } },
    ],
  };

  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <main>
        <section className="border-b border-black/5 bg-[linear-gradient(180deg,#f8f3eb_0%,#f3ede3_100%)]">
          <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
            <Link href="/remodels-additions" className="inline-flex text-sm font-semibold text-[#8c6a43] hover:underline focus-visible:underline">← Remodels &amp; Additions</Link>
            <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div>
                <h1 className="text-4xl font-semibold tracking-tight text-[#1f1a17] sm:text-5xl lg:text-6xl">{service.heading}</h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5b5148]">{service.intro}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
                  <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-[#1f1a17] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#342c27]">Schedule a Consultation</Link>
                  <a href={`tel:${CONTACT_PHONE}`} className="text-sm font-semibold text-[#5b5148] hover:underline focus-visible:underline">{CONTACT_PHONE_DISPLAY}</a>
                </div>
              </div>
              <figure className="overflow-hidden rounded-[1.75rem] border border-[#e6dac9] bg-white shadow-[0_20px_50px_rgba(60,41,19,0.06)]">
                <Link href={service.project.href} aria-label={`View ${service.project.name} photos`} className="relative block aspect-[5/4] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px]">
                  <Image src={service.project.cover.src} alt={service.project.cover.alt} fill sizes="(min-width: 1280px) 570px, (min-width: 1024px) 45vw, 100vw" className="object-cover transition duration-300 hover:scale-[1.02]" preload />
                </Link>
                <figcaption className="px-5 py-4 text-sm leading-6 text-[#5b5148]">
                  {service.projectCaption} <Link href={service.project.href} className="font-semibold text-[#8c6a43] underline-offset-4 hover:underline">View project gallery →</Link>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
          <section className="grid gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-start">
            <div className="rounded-[1.75rem] border border-[#e6dac9] bg-[#fcfaf6] p-7 sm:p-9">
              <h2 className="text-2xl font-semibold tracking-tight text-[#1f1a17] sm:text-3xl">Projects we can discuss</h2>
              <ul className="mt-5 list-disc space-y-3 pl-5 text-base leading-7 text-[#5b5148] marker:text-[#8c6a43]">
                {service.scope.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-[#1f1a17] sm:text-4xl">{service.planningTitle}</h2>
              <div className="mt-6 space-y-5 text-base leading-8 text-[#5b5148] sm:text-lg">
                {service.planning.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <Link href="/process" className="mt-6 inline-flex text-sm font-semibold text-[#8c6a43] hover:underline focus-visible:underline">Learn about our building process →</Link>
            </div>
          </section>

          <section className="mt-16 border-t border-[#e6dac9] pt-12">
            <h2 className="text-3xl font-semibold tracking-tight text-[#1f1a17] sm:text-4xl">Questions to consider</h2>
            <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {service.questions.map(({ question, answer }) => (
                <div key={question}>
                  <dt className="text-lg font-semibold text-[#1f1a17]">{question}</dt>
                  <dd className="mt-3 text-base leading-7 text-[#5b5148]">{answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-16 flex flex-col gap-6 rounded-[2rem] bg-[#1f1a17] p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Let’s talk about your project.</h2>
              <p className="mt-3 max-w-xl text-[#ddd2c7]">Tell us about your home, where you are planning to build or remodel, and what matters most to you.</p>
            </div>
            <Link href="/contact" className="shrink-0 self-start rounded-full bg-[#f3e0c6] px-7 py-3 text-center text-sm font-semibold text-[#1f1a17] transition hover:bg-[#f7e8d3]">Schedule a Consultation</Link>
          </section>

          <nav aria-label="Related remodeling services" className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#8c6a43]">
            {remodelServices.filter((item) => item.href !== service.href).map((item) => <Link key={item.href} href={item.href} className="hover:underline focus-visible:underline">{item.name} →</Link>)}
            <Link href="/custom-homes" className="hover:underline focus-visible:underline">Custom Homes →</Link>
          </nav>
        </div>
      </main>
    </SiteShell>
  );
}
