import { FoundationPage } from "@/components/foundation-page";
import { foundationMetadata } from "@/data/interactive";

export const metadata = foundationMetadata("en");

export default function EnglishHome() {
  return <FoundationPage locale="en" />;
}
