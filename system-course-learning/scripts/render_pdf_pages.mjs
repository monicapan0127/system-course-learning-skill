#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);

function usage() {
  console.error(
    "Usage: node render_pdf_pages.mjs <pdf-path> <pages> <output-dir> [scale]\n" +
      "Example: node render_pdf_pages.mjs ../input.pdf 3,6-8 .tmp/rendered-pages 1.5"
  );
  process.exit(2);
}

function parsePages(spec) {
  const pages = new Set();
  for (const part of spec.split(",")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if (trimmed.includes("-")) {
      const [start, end] = trimmed.split("-").map((x) => Number.parseInt(x, 10));
      if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end < start) {
        throw new Error(`Invalid page range: ${trimmed}`);
      }
      for (let page = start; page <= end; page += 1) pages.add(page);
    } else {
      const page = Number.parseInt(trimmed, 10);
      if (!Number.isInteger(page) || page < 1) throw new Error(`Invalid page: ${trimmed}`);
      pages.add(page);
    }
  }
  return [...pages].sort((a, b) => a - b);
}

if (process.argv.length < 5) usage();

const pdfPath = path.resolve(process.argv[2]);
const pageSpec = process.argv[3];
const outputDir = path.resolve(process.argv[4]);
const scale = process.argv[5] ? Number.parseFloat(process.argv[5]) : 1.5;

if (!fs.existsSync(pdfPath)) throw new Error(`PDF not found: ${pdfPath}`);
if (!Number.isFinite(scale) || scale <= 0) throw new Error(`Invalid scale: ${process.argv[5]}`);

let createCanvas;
try {
  ({ createCanvas } = require("@napi-rs/canvas"));
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  const cause = error?.cause instanceof Error ? error.cause.message : "";
  const nativeBindingMissing =
    message.includes("Cannot find native binding") ||
    cause.includes("@napi-rs/canvas-win32") ||
    cause.includes("skia.win32");
  console.error("Node PDF renderer unavailable.");
  if (nativeBindingMissing) {
    console.error("Reason: missing @napi-rs/canvas Windows native binding, such as @napi-rs/canvas-win32-x64-msvc.");
  } else {
    console.error(`Reason: cannot load @napi-rs/canvas. ${message}`);
  }
  console.error("Fallback: use text-extracted pages, an installed alternate renderer, or request screenshots for visual-dependent pages.");
  process.exit(3);
}

let pdfjsPath;
try {
  pdfjsPath = require.resolve("pdfjs-dist/legacy/build/pdf.mjs");
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error("Node PDF renderer unavailable.");
  console.error(`Reason: cannot load pdfjs-dist. ${message}`);
  console.error("Fallback: use text extraction or request screenshots for visual-dependent pages.");
  process.exit(3);
}

const pdfjs = await import(pathToFileURL(pdfjsPath).href);

fs.mkdirSync(outputDir, { recursive: true });

const pdf = await pdfjs.getDocument({ url: pdfPath, disableWorker: true }).promise;
const pages = parsePages(pageSpec);

for (const pageNumber of pages) {
  if (pageNumber > pdf.numPages) {
    console.warn(`Skipping page ${pageNumber}: PDF has only ${pdf.numPages} pages`);
    continue;
  }
  const page = await pdf.getPage(pageNumber);
  const viewport = page.getViewport({ scale });
  const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
  const context = canvas.getContext("2d");
  await page.render({ canvasContext: context, viewport }).promise;
  const outPath = path.join(outputDir, `page-${String(pageNumber).padStart(3, "0")}.png`);
  fs.writeFileSync(outPath, canvas.toBuffer("image/png"));
  console.log(outPath);
}
