import { Home } from "../page-content";
import { metadataFor } from "../metadata";

export const metadata = metadataFor("pt");

export default function Page() {
  return <Home locale="pt" />;
}
