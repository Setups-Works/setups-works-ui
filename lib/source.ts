import { readFile } from "node:fs/promises";
import { join } from "node:path";

// The `/*turbopackIgnore*/` comment stops the bundler from tracing the whole folder: these pages are built ahead of time.
export const readSource = (path: string) => readFile(join(/*turbopackIgnore: true*/ process.cwd(), path), "utf8");
