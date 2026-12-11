import { FoundationPage } from "@/components/foundation-page";
import { foundationMetadata } from "@/data/interactive";

export const metadata = foundationMetadata("pt");

export default function PortugueseHome() {
  return <FoundationPage locale="pt" />;
}
