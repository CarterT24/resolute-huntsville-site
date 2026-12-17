import { ProjectGalleryPage } from "@/components/project-gallery";
import { bathroomRemodels } from "@/lib/project-gallery";
import { pageMetadata } from "@/lib/site-seo";

export const metadata = pageMetadata("/projects/bathroom-remodels", bathroomRemodels.cover);

export default function BathroomRemodelsPage() {
  return <ProjectGalleryPage project={bathroomRemodels} />;
}
