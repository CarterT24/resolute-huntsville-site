import { ProjectGalleryPage } from "@/components/project-gallery";
import { kitchenRemodels } from "@/lib/project-gallery";
import { pageMetadata } from "@/lib/site-seo";
import { kitchenService } from "@/lib/remodel-services";

export const metadata = pageMetadata("/projects/kitchen-remodels", kitchenRemodels.cover);

export default function KitchenRemodelsPage() {
  return <ProjectGalleryPage project={kitchenRemodels} relatedService={kitchenService} />;
}
