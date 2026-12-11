import type { ReactNode } from "react";
import { PortfolioDocument, portfolioDocumentMetadata } from "@/components/portfolio-document";

export const metadata = portfolioDocumentMetadata;

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <PortfolioDocument lang="en">{children}</PortfolioDocument>;
}
