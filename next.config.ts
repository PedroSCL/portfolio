import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const imageSizes = [120, 180, 240];
const deviceSizes = [360, 540, 720];

async function preparePortrait() {
  const source = path.join(process.cwd(), "public", "img_portflolio.jpg");
  const destination = path.join(process.cwd(), "public", "optimized");
  await mkdir(destination, { recursive: true });
  await Promise.all([...imageSizes, ...deviceSizes].map((width) =>
    sharp(source).rotate().resize({ width }).webp({ quality: 76 })
      .toFile(path.join(destination, `portrait-${width}.webp`)),
  ));
}

export default async function config(phase: string): Promise<NextConfig> {
  if (phase === PHASE_PRODUCTION_BUILD || phase === PHASE_DEVELOPMENT_SERVER) {
    await preparePortrait();
  }
  return {
    output: process.env.PORTFOLIO_NEXT_START === "1" ? undefined : "export",
    basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
    trailingSlash: true,
    images: { imageSizes, deviceSizes },
    poweredByHeader: false,
  };
}
