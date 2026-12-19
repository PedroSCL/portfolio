import { Notebook } from "../notebook";
import { metadataFor } from "../metadata";

export const metadata = metadataFor("pt");

export default function Page() {
  return <Notebook locale="pt" />;
}
