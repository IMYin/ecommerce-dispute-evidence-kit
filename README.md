# E-Commerce Dispute & Carrier Evidence Kit

Open JSON Schemas, a zero-dependency Stripe (`<= 4.5 MB` / Mastercard `<= 19 pages`) PDF pre-flight CLI, UPS 7-photo (incl. Box Manufacturer's Certificate) & FedEx deadline checklists, and strictly non-accusatory Gorgias macros for high-AOV Shopify hardware merchants.

Maintained by [VeriClaim](https://vericlaim.hippoinv.com/) · [HippoInv Labs](https://hippoinv.com/) (`owen@hippoinv.com`).

> Online interactive tools without installing Node:
> - **Stripe & MC 19-Page Local PDF Pre-Flight**: [`vericlaim.hippoinv.com/tools/stripe-dispute-pdf-preflight`](https://vericlaim.hippoinv.com/tools/stripe-dispute-pdf-preflight)
> - **UPS 7-Photo & FedEx Deadline Calculator + Gorgias Macro**: [`vericlaim.hippoinv.com/tools/ups-fedex-claim-checklist`](https://vericlaim.hippoinv.com/tools/ups-fedex-claim-checklist)

---

## Verified 2026 Card-Network & Carrier Specifications

| Channel / Rule | Filing & Cutoff Window | Hard Evidence Cap | Critical Edge Cases |
| :--- | :--- | :--- | :--- |
| **Visa Reason Code 13.3** (*Defective / Not as Described*) | 120d filing · 30d VROL (Stripe typically 7–21d cutoff) | Static docs only (no audio, video, or external URLs) | **Mythbuster:** Visa Compelling Evidence 3.0 (CE 3.0) applies **ONLY to Visa 10.4** card-absent fraud — **NOT Visa 13.3**. |
| **Visa VAMP (2026 Threshold)** | Monthly combined TC40 fraud + TC15 disputes | **Excessive drops to `1.5%` (150 bps) eff. 1 April 2026** | Accusing genuine buyers over AI-photo false flags triggers avoidable 13.3 disputes. |
| **Mastercard Reason Code 4853** | 120 calendar days filing · 45 calendar days representment | **`<= 19 pages`** combined PDF via Stripe | Uploading 20+ pages throws `dispute_evidence_page_limit_exceeded`. |
| **Stripe Disputes API** | **1 formal submission** (immutable after submit) | **`<= 4.5 MB` total** · **1 file per category slot** | Multiple images per slot overwrite/fail; stitch static keyframes cleanly into 1 concise PDF. |
| **PayPal SNAD** (*Significantly Not as Described*) | Earlier of **30d delivery / 180d payment**; **10d reply** · 20d Inquiry | Static Resolution Center proof | **Excluded from PayPal Seller Protection**: tracking alone loses SNAD; resolve or lock return offer inside the 20-day Inquiry window. |
| **UPS Damage Claims** | **60 days** post-delivery (9 months US Carmack interstate baseline) | **7 required photos** incl. bottom circular **BMC stamp** | Buyer discarding the carton before review (8–10 business days) causes immediate denial. |
| **FedEx Damage Claims** | **60 calendar days from shipment date** (US) · **21 days delivery** (Intl) | Box exterior, inner dunnage, damage & serial photos | Strictly no repair or discard before FedEx inspection or written waiver. |

---

## Quick Start: Local PDF Pre-Flight CLI

Requires Node.js >= 18 (zero third-party dependencies).

```bash
node bin/preflight.mjs --help
node bin/preflight.mjs ./dispute-pack.pdf ./photo.jpg
```

Exit code `0` means the files fit within Stripe `<= 4.5 MB` (`4,718,592` bytes) and Mastercard `<= 19 pages` with zero raw video files or external PDF `/URI` links detected.

---

## Repository Layout

- [`schemas/stripe-visa-13-3.schema.json`](schemas/stripe-visa-13-3.schema.json) — JSON Schema (Draft 2020-12) mapping Stripe dispute slots & objective non-accusatory capture outcomes
- [`schemas/ups-fedex-claim.schema.json`](schemas/ups-fedex-claim.schema.json) — JSON Schema validating UPS 7-photo slots (incl. BMC stamp) & FedEx ship-date / delivery deadlines
- [`bin/preflight.mjs`](bin/preflight.mjs) — Client-side/CLI validator for PDF byte count, `/Type /Page` page count, video rejection, and `/URI` external-link checks
- [`macros/gorgias-85-15-non-accusatory.md`](macros/gorgias-85-15-non-accusatory.md) — BIPA-safe (`audio: false`, no biometrics), zero-accusation Gorgias templates preserving a prepaid standard return fallback
