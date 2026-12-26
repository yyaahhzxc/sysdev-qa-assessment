# SysDEV QA Assessment Test

SAMAHAN Systems Development | Ateneo de Davao University

## Overview

A web-based QA screening app for SAMAHAN Systems Development applicants (A.Y. 2026–2027).

The assessment has two parts:
1. **Interactive Sandbox**: Explore three simulated sites across Desktop, Tablet (`768px`), and Mobile (`375px`) viewports to find 18 intentional defects within 30 minutes.
2. **GitHub Issue Simulator**: Draft 3 bug reports using the provided Markdown template, attach screenshots, and export the final summary to PDF.

Progress and the countdown timer persist in `localStorage` so an accidental refresh does not reset the session.

---

## Features

- **Simulated Sites**:
  - **Tab 1: SysDEV Website** (`src/components/sites/SysDEVOrgPage.tsx`): org landing page with working navigation drawer, section scrolling, and workshop search.
  - **Tab 2: Merch Site** (`src/components/sites/SysDEVMerchSite.tsx`): catalog and cart calculator with inline feedback.
  - **Tab 3: GA Registration** (`src/components/sites/SysDEVAssemblyForm.tsx`): event registration form with working reset and role dropdowns.
- **Viewport Switcher**: Desktop (full width), Tablet (`768px`), and Mobile (`375px`).
- **Right-Click Reporting**: Context menu to log defects directly on elements after reproducing them.
- **Issue Simulator**: Markdown editor with template copy/insert, safe formatted preview, screenshot attachments, edit/delete, and unique ticket IDs.
- **Final Report**: Score breakdown (base, speed bonus, and +100 full sweep), per-site bug list, rendered tickets, and print-to-PDF layout.

---

## Bug Registry (Answer Key)

### Tab 1: SysDEV Website
| ID | Bug Title | Category | Description |
|---|---|---|---|
| 1 | Calendar Link Redirects to LinkedIn | Validation / State | "View Full Calendar" opens linkedin.com instead of an events calendar. |
| 2 | Mobile Menu Button Overlaps Search Input | Layout / CSS | In Mobile view, the hamburger button sits on top of the search input. |
| 3 | Clipped Workshop Card Title | Layout / CSS | Multi-line workshop title is trapped in a fixed-height container with hidden overflow. |
| 4 | Officer Card Overlaps Adjacent Column | Layout / CSS | The 3rd officer card (Gabriel Lim) spills over the 4th card on Desktop and Tablet. |
| 5 | Newsletter Accepts Non-AdDU Email | Validation / State | Newsletter form accepts personal emails instead of requiring `@addu.edu.ph`. |
| 6 | Stretched Hero Community Photo | Layout / CSS | Hero photo uses a fixed height without `object-fit: cover`. |

### Tab 2: Merch Site
| ID | Bug Title | Category | Description |
|---|---|---|---|
| 7 | Cart Quantity Allows Negative Values | Logic / Calculation | Varsity Jacket decrement button allows negative quantities and lowers the subtotal. |
| 8 | Promo Code SYSDEV50 Adds ₱50 Instead of Deducting | Logic / Calculation | Applying `SYSDEV50` adds `+₱50.00` instead of subtracting it. |
| 9 | Wrong Product Image for Lanyard | Layout / CSS | Woven Lanyard card displays a wallet photo. |
| 10 | Free Shipping Threshold Not Applied | Logic / Calculation | ₱150.00 delivery fee stays charged even when subtotal exceeds ₱1,500.00. |
| 11 | Embroidery Option Price Extra-Zero Error | Logic / Calculation | Selecting custom embroidery changes Varsity Jacket unit price to ₱12,000.00. |
| 12 | Cart Badge Jumps by +3 on Lanyard Add | Logic / Calculation | Clicking "Add to Cart" or "+" on the lanyard increments both its quantity and the navbar badge by +3. |

### Tab 3: GA Registration
| ID | Bug Title | Category | Description |
|---|---|---|---|
| 13 | Non-Developer Filter Includes Developer Roles | Logic / Calculation | Selecting "Non-Developer Role" still lists Developer roles in Specific Role. |
| 14 | Student ID Accepts Invalid Format | Validation / State | Checking Student ID accepts non-numeric values or wrong digit counts. |
| 15 | Mobile Header Event Details Row Overflows | Layout / CSS | In Mobile view, the header event details row (venue, date, and time) disables wrapping and overflows. |
| 16 | Form Submits Without Required Consent | Validation / State | Form submits with a confirmation banner even when required consent is unchecked. |
| 17 | Emails Match Indicator Ignores Mismatch | Validation / State | "Emails match!" shows after blur whenever both inputs are non-empty, even if mismatched. |
| 18 | Dropdown Chevron Missing Right Padding | Layout / CSS | Select dropdown chevrons sit flush against the right edge of the input. |

---

## Development

Requirements: Node.js 18+ and npm.

- Install: `npm install`
- Dev server: `npm run dev`
- Typecheck: `npx tsc --noEmit`
- Build: `npm run build`
- Deploy (GitHub Pages): `npm run deploy`
