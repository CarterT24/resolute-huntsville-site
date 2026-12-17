import { RemodelServicePage } from "@/components/remodel-service-page";
import { additionService } from "@/lib/remodel-services";
import { pageMetadata } from "@/lib/site-seo";

export const metadata = pageMetadata(additionService.href, additionService.project.cover);

export default function HomeAdditionsPage() {
  return <RemodelServicePage service={additionService} />;
}
