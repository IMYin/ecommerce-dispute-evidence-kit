#!/usr/bin/env node
/**
 * Zero-dependency Stripe (<= 4.5 MB, 1 file/slot, no video/links) & Mastercard (<= 19 pages) PDF pre-flight checker.
 * Part of https://github.com/IMYin/ecommerce-dispute-evidence-kit (MIT)
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const MAX_BYTES = 4.5 * 1024 * 1024; // 4.5 MB
const MAX_MC_PAGES = 19;

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log(`Usage: node bin/preflight.mjs <file1.pdf> [file2.jpg ...]

Checks dispute evidence files locally before Stripe's single formal submission:
  - Total size <= 4.5 MB (${MAX_BYTES} bytes)
  - PDF page count <= ${MAX_MC_PAGES} pages (avoids Mastercard dispute_evidence_page_limit_exceeded)
  - Rejects raw video/audio extensions (.mp4/.mov/.webm/.m4a/.wav)
  - Flags PDF /URI external links & multiple image files per category slot

Online UI: https://vericlaim.hippoinv.com/tools/stripe-dispute-pdf-preflight`);
  process.exit(0);
}

let totalBytes = 0;
let totalPages = 0;
let imageCount = 0;
const issues = [];
const summary = [];

for (const fileArg of args) {
  const full = path.resolve(fileArg);
  const stat = await fs.stat(full);
  totalBytes += stat.size;
  const ext = path.extname(full).toLowerCase();

  if (/\.(mp4|mov|webm|m4v|avi|mp3|wav|m4a)$/i.test(ext)) {
    issues.push(`BLOCKED MEDIA (${path.basename(full)}): Card issuers do not play audio/video files. Distill keyframes into static PDF.`);
  } else if (/\.(png|jpe?g|webp|gif)$/i.test(ext)) {
    imageCount += 1;
    totalPages += 1;
  } else if (ext === '.pdf') {
    const buf = await fs.readFile(full);
    const latin = buf.toString('latin1');
    const pages = (latin.match(/\/Type\s*\/Page\b(?!s)/g) || []).length || 1;
    totalPages += pages;
    if (/\/URI\s*\(https?:/i.test(latin)) {
      issues.push(`EXTERNAL URI (${path.basename(full)}): Issuing banks ignore external HTTP links in evidence bundles.`);
    }
    summary.push(`${path.basename(full)}: ${pages}p (${(stat.size / 1024).toFixed(1)} KB)`);
  }
}

if (imageCount > 1) {
  issues.push(`MULTI-IMAGE SLOT (${imageCount} images): Stripe allows 1 file per category slot—merge images into a single PDF.`);
}
if (totalBytes > MAX_BYTES) {
  issues.push(`SIZE LIMIT EXCEEDED: ${(totalBytes / (1024 * 1024)).toFixed(2)} MB exceeds Stripe 4.50 MB cap.`);
}
if (totalPages > MAX_MC_PAGES) {
  issues.push(`PAGE LIMIT EXCEEDED: ${totalPages} pages exceeds Mastercard ${MAX_MC_PAGES}-page cap (dispute_evidence_page_limit_exceeded).`);
}

console.log(`Files checked: ${args.length} | Total Size: ${(totalBytes / (1024 * 1024)).toFixed(2)} MB | Pages: ${totalPages}`);
if (summary.length) console.log('PDF Breakdown:', summary.join(', '));

if (issues.length) {
  console.error('\nPRE-FLIGHT FAILED:');
  for (const i of issues) console.error(' -', i);
  process.exit(1);
}

console.log('\nPASS: Bundle fits Stripe <= 4.5 MB, Mastercard <= 19 pages, and static-only submission rules.');
