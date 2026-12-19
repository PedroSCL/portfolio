import { Notebook } from "../notebook";
import { metadataFor } from "../metadata";

export const metadata = metadataFor("en");

export default function Page() {
  return <Notebook locale="en" />;
}
