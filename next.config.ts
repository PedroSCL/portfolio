import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Recorta o rosto da foto original e gera duas versões pequenas em WebP.
async function preparePhoto() {
  const source = path.join(process.cwd(), "public", "img_portflolio.jpg");
  const out = path.join(process.cwd(), "public", "optimized");
  await mkdir(out, { recursive: true });
  await Promise.all([160, 320].map((size) =>
    sharp(source)
      .extract({ left: 175, top: 20, width: 470, height: 470 })
      .resize(size, size)
      .webp({ quality: 80 })
      .toFile(path.join(out, `me-${size}.webp`)),
  ));
}

export default async function config(phase: string): Promise<NextConfig> {
  if (phase === PHASE_PRODUCTION_BUILD || phase === PHASE_DEVELOPMENT_SERVER) {
    await preparePhoto();
  }
  return {
    output: "export",
    basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
    trailingSlash: true,
    poweredByHeader: false,
  };
}
