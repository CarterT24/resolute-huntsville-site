import { ProjectGalleryPage } from "@/components/project-gallery";
import { kitchenRemodels } from "@/lib/project-gallery";
import { pageMetadata } from "@/lib/site-seo";

export const metadata = pageMetadata("/projects/kitchen-remodels", kitchenRemodels.cover);

export default function KitchenRemodelsPage() {
  return <ProjectGalleryPage project={kitchenRemodels} />;
}
