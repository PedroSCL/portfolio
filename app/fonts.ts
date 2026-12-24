import { Source_Sans_3, Source_Serif_4 } from "next/font/google";

export const serif = Source_Serif_4({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-serif",
});

export const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
});
