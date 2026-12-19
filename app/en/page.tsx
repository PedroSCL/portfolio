import { Home } from "../page-content";
import { metadataFor } from "../metadata";

export const metadata = metadataFor("en");

export default function Page() {
  return <Home locale="en" />;
}
