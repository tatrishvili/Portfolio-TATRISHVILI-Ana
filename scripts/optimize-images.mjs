import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(__dirname, "../src/images");
const OUT = path.join(SRC, "optimized");

const FILES = [
  "utopia-logos.jpg",
  "utopia-charte-graphique.jpg",
  "utopia-pictogrammes.jpg",
  "utopia-mockups.jpg",
  "Accueil-bubble.png",
  "Catalogue-bubble.png",
  "Reservation-bubble.png",
  "Contact-bubble.png",
  "Dataviz303.png",
  "Festival-mmi.png",
  "Stickers-arcade.png",
  "polaroids.png",
  "camera.png",
  "island.jpg",
  "moodboard.png",
];

await mkdir(OUT, { recursive: true });

for (const file of FILES) {
  const input = path.join(SRC, file);
  const output = path.join(OUT, file.replace(/\.(png|jpe?g)$/i, ".webp"));
  await sharp(input)
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(output);
  const { size } = await stat(output);
  console.log(`${file} -> ${path.basename(output)} (${(size / 1024).toFixed(0)} Ko)`);
}
console.log("done");
