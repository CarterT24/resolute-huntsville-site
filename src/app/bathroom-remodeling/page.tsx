import { RemodelServicePage } from "@/components/remodel-service-page";
import { bathroomService } from "@/lib/remodel-services";
import { pageMetadata } from "@/lib/site-seo";

export const metadata = pageMetadata(bathroomService.href, bathroomService.project.cover);

export default function BathroomRemodelingPage() {
  return <RemodelServicePage service={bathroomService} />;
}
