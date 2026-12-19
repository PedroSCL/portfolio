import type { ReactNode } from "react";
import { copy } from "@/content";
import "../style.css";

export default function PortugueseLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={copy.pt.lang}>
      <body>{children}</body>
    </html>
  );
}
