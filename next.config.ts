import type { NextConfig } from "next";

export default {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
} satisfies NextConfig;
