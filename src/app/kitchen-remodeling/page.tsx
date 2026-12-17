import { RemodelServicePage } from "@/components/remodel-service-page";
import { kitchenService } from "@/lib/remodel-services";
import { pageMetadata } from "@/lib/site-seo";

export const metadata = pageMetadata(kitchenService.href, kitchenService.project.cover);

export default function KitchenRemodelingPage() {
  return <RemodelServicePage service={kitchenService} />;
}
