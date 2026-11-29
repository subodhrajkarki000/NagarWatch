import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">' +
  '<rect width="512" height="512" rx="96" fill="#2563eb"/>' +
  '<text x="256" y="256" font-size="180" font-family="Arial" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="central">NW</text>' +
  '</svg>';

await mkdir("public", { recursive: true });

for (const size of [192, 512]) {
  await sharp(Buffer.from(svg))
    .resize(size, size)
    .png()
    .toFile("public/pwa-" + size + "x" + size + ".png");

  console.log("Created " + size + "x" + size + " icon");
}