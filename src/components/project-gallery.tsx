import Image from "next/image";
import Link from "next/link";
import type { ProjectCardInfo, ProjectGallery, ProjectPhoto } from "@/lib/project-gallery";
import { PageHero, SiteShell } from "@/components/site-shell";

export function ProjectCard({ project }: { project: ProjectCardInfo }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-[0_25px_70px_rgba(54,37,20,0.10)]">
      <Link href={project.href} aria-label={`View ${project.name}`} className="relative block aspect-[5/4] overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px]">
        <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(min-width: 1280px) 575px, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-300 hover:scale-[1.02]" />
      </Link>
      <div className="flex flex-1 flex-col p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8c6a43]">{project.category}</p>
        <h3 className="mt-3 text-2xl font-semibold text-[#1f1a17]">{project.name}</h3>
        <p className="mt-4 flex-1 text-base leading-7 text-[#5b5148]">{project.summary}</p>
        <Link href={project.href} className="mt-6 inline-flex text-sm font-semibold text-[#8c6a43] transition hover:text-[#5f4528] focus-visible:underline">View project →</Link>
      </div>
    </article>
  );
}

function GalleryGrid({ photos }: { photos: ProjectPhoto[] }) {
  return (
    <div className={`grid items-start gap-6 ${photos.length === 1 ? "max-w-xl" : photos.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 xl:grid-cols-3"}`}>
      {photos.map((photo) => (
        <a href={photo.src} key={photo.src} target="_blank" rel="noopener noreferrer" aria-label={`View larger photo: ${photo.alt}`} className="block overflow-hidden rounded-[1.5rem] bg-white shadow-[0_18px_48px_rgba(54,37,20,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
          <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={photos.length > 2 ? "(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 1280px) 575px, (min-width: 640px) 50vw, 100vw"} className="h-auto w-full transition duration-300 hover:scale-[1.02]" />
          {photo.caption && <p className="relative bg-white px-5 py-4 text-sm font-medium text-[#5b5148]">{photo.caption}</p>}
        </a>
      ))}
    </div>
  );
}

export function ProjectGalleryPage({ project, relatedService }: { project: ProjectGallery; relatedService?: { href: string; name: string } }) {
  return (
    <SiteShell>
      <PageHero eyebrow={project.name} title={project.title} body={project.description} />
      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#8c6a43]" aria-label="Project navigation">
          <Link href="/projects" className="hover:underline">← All projects</Link>
          {relatedService && <Link href={relatedService.href} className="hover:underline">Explore {relatedService.name} services →</Link>}
        </nav>
        <a href={project.cover.src} target="_blank" rel="noopener noreferrer" aria-label={`View larger photo: ${project.cover.alt}`} className="relative mt-6 block aspect-[4/3] overflow-hidden rounded-[2rem] bg-white shadow-[0_25px_70px_rgba(54,37,20,0.10)] sm:aspect-[16/10]">
          <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(min-width: 1280px) 1180px, 100vw" preload className="object-cover" />
        </a>
        {project.photos.length > 0 && <section aria-label="Project photos" className="mt-10"><GalleryGrid photos={project.photos} /></section>}
        {project.progressPhotos && project.progressPhotos.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-6 text-3xl font-semibold tracking-tight text-[#1f1a17]">A look at the work in progress</h2>
            <GalleryGrid photos={project.progressPhotos} />
          </section>
        )}
        <section className="mt-16 flex flex-col gap-5 rounded-[2rem] bg-[#1f1a17] p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">Planning a project of your own?</h2>
            <p className="mt-3 text-[#ddd2c7]">Tell us about your home and what you have in mind.</p>
          </div>
          <Link href="/contact" className="shrink-0 self-start rounded-full bg-[#f3e0c6] px-7 py-3 text-center text-sm font-semibold text-[#1f1a17] transition hover:bg-[#f7e8d3]">Schedule a Consultation</Link>
        </section>
      </main>
    </SiteShell>
  );
}
