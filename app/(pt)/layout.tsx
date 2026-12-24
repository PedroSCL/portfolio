import type { ReactNode } from "react";
import { copy } from "@/content";
import { sans, serif } from "../fonts";
import "../style.css";

export default function PortugueseLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={copy.pt.lang} className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
