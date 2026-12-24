import type { ReactNode } from "react";
import { copy } from "@/content";
import { hand, serif } from "../fonts";
import "../style.css";

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={copy.en.lang} className={`${serif.variable} ${hand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
