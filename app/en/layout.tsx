import type { ReactNode } from "react";
import { copy } from "@/content";
import "../style.css";

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={copy.en.lang}>
      <body>{children}</body>
    </html>
  );
}
