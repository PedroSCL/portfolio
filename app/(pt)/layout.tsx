import type { ReactNode } from "react";
import { PortfolioDocument, portfolioDocumentMetadata } from "@/components/portfolio-document";

export const metadata = portfolioDocumentMetadata;

export default function PortugueseLayout({ children }: { children: ReactNode }) {
  return <PortfolioDocument lang="pt-BR">{children}</PortfolioDocument>;
}
