import type { ReactNode } from "react";
import { localPath } from "@/data/site";

export default function LegacyLayout({ children }: { children: ReactNode }) {
  return <>
    <link rel="stylesheet" href={localPath("/motion.css")} media="(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)" />
    {children}
  </>;
}
