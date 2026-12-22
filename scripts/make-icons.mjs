// Draws the tab and phone icons from lib/brand.ts. Run: npm run icons
import { writeFile } from "node:fs/promises";
import sharp from "sharp";
import { mark } from "../lib/brand.ts";

const paths = `<path d="${mark.top}"/><path d="${mark.bottom}"/>`;
// the tab icon has no background, so it follows the browser's light or dark setting
await writeFile(
  "app/icon.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="2 2 28 28"><style>path{fill:${mark.light}}@media(prefers-color-scheme:dark){path{fill:${mark.dark}}}</style>${paths}</svg>\n`,
);
// the phone icon is a full square with the mark at 60% of its height; the phone rounds the corners
const box = 24 / 0.6;
const at = 16 - box / 2;
const square = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="${at} ${at} ${box} ${box}"><rect x="${at}" y="${at}" width="${box}" height="${box}" fill="${mark.light}"/><g fill="#fff">${paths}</g></svg>`;
await sharp(Buffer.from(square)).png().toFile("app/apple-icon.png");
