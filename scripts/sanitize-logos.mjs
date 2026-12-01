/**
 * Sanitizes all SVG files in public/logos/ at build time using DOMPurify's SVG
 * profile. This prevents contributed SVG logos containing <script> elements or
 * event-handler attributes from executing JavaScript on the site's origin when
 * the file is opened directly.
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import DOMPurify from "isomorphic-dompurify";

const LOGOS_DIR = new URL("../public/logos/", import.meta.url).pathname;

const SVG_CONFIG = {
  USE_PROFILES: { svg: true, svgFilters: true },
  ADD_TAGS: ["use"],
};

const files = readdirSync(LOGOS_DIR).filter((f) => f.endsWith(".svg"));

let sanitized = 0;
for (const file of files) {
  const filePath = join(LOGOS_DIR, file);
  const original = readFileSync(filePath, "utf8");
  const clean = DOMPurify.sanitize(original, SVG_CONFIG);
  if (clean !== original) {
    writeFileSync(filePath, clean, "utf8");
    console.warn(`[sanitize-logos] Rewrote ${file} (content changed)`);
    sanitized++;
  }
}

console.log(
  `[sanitize-logos] Checked ${files.length} SVG(s), rewrote ${sanitized}.`
);
