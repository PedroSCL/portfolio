import type { ReactNode } from "react";
import { copy } from "@/content";
import { hand, serif } from "../fonts";
import { themeScript } from "../theme";
import "../style.css";

export default function PortugueseLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={copy.pt.lang} className={`${serif.variable} ${hand.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
