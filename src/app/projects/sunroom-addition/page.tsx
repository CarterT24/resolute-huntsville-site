import { ProjectGalleryPage } from "@/components/project-gallery";
import { sunroomAddition } from "@/lib/project-gallery";
import { pageMetadata } from "@/lib/site-seo";
import { additionService } from "@/lib/remodel-services";

export const metadata = pageMetadata("/projects/sunroom-addition", sunroomAddition.cover);

export default function SunroomAdditionPage() {
  return <ProjectGalleryPage project={sunroomAddition} relatedService={additionService} />;
}
