import { ProjectGalleryPage } from "@/components/project-gallery";
import { shadyLane } from "@/lib/project-gallery";
import { pageMetadata } from "@/lib/site-seo";

export const metadata = pageMetadata("/projects/shady-lane", shadyLane.cover);

export default function ShadyLanePage() {
  return <ProjectGalleryPage project={shadyLane} />;
}
