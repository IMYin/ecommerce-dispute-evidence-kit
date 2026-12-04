# Gorgias 85/15 Silent Triage & Non-Accusatory Verification Macros

Design principles:
1. **Silent 85/15 Triage**: Only route high-risk / high-AOV claims (`>= $150` + first-time buyer or keep-it refund request) to a 10-second rear-camera check. Approve trusted low-AOV orders untouched.
2. **Strictly Non-Accusatory Copy**: Never use words such as `fraud`, `fake`, `scam`, or `AI-generated` when messaging buyers—hostile accusations push legitimate customers directly into Visa 13.3 disputes (threatening Visa VAMP's `1.5%` threshold effective April 1, 2026).
3. **Zero Biometrics (BIPA / GDPR Safe)**: Camera capture sets `audio: false`, uses rear-facing packaging/serial framing only, avoids face recognition or precise GPS, and preserves a prepaid return fallback.

---

## Macro 1: Fast-Track Damage Replacement + Carrier Box Check (UPS / FedEx)

- **Trigger Condition**: High-AOV hardware (`>= $150`) reported as transit-damaged / DOA with refund-without-return request.
- **Internal Gorgias Tags**: `damage-claim`, `live-check-invited`, `carrier-box-hold`

```text
Subject: Fast-track replacement for Order #{{order.number}}

Hi {{customer.first_name}},

We are very sorry your item arrived damaged. To save you from re-boxing and shipping everything back right away, we set up a 10-second rear-camera fast check (no app install, audio off) so our warehouse can dispatch your replacement and file with the carrier immediately:

1. Outer shipping carton & barcode label (please hold the original box & foam for 5 days in case UPS/FedEx inspects the claim)
2. Internal cushioning plus the circular Box Manufacturer's Certificate (BMC) stamp on the carton bottom
3. A quick 3-second tilt showing the damaged hardware and serial number

Start 10s Fast-Track Check: https://vericlaim.hippoinv.com/verify?t={{ticket.id}}

Prefer not to use your camera? Just reply to this email and we will gladly send a prepaid return shipping label under our standard return policy.
```

---

## Macro 2: Gentle 24h Reminder & Standard Return Fallback

- **Trigger Condition**: Session status equals `Verification Link Sent` or `Link Opened (Capture Pending)` after 24 hours.
- **Internal Gorgias Tags**: `pending-standard-return`

```text
Subject: Quick options for Order #{{order.number}}

Hi {{customer.first_name}},

Just following up on Order #{{order.number}} so we can get this resolved smoothly for you. Whenever convenient, you have two quick options:

1. Use your 10-second fast-track check link (audio off, rear camera only) for an instant replacement without waiting on return transit: https://vericlaim.hippoinv.com/verify?t={{ticket.id}}
2. Reply "Send Return Label" and we will email your prepaid return label immediately so our team can inspect and refund as soon as the parcel scans in.
```
