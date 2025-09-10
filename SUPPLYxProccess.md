# SupplyX — Full Two‑Layer Implementation Plan (Chat + Dynamic Dashboard)

This plan implements the complete, production‑minded flow you outlined: a right‑side **Chat** that escorts the user through every stage, and a center‑stage **Dynamic Dashboard** that morphs per step. It covers both **Single Project** execution and **Multi‑Project (Portfolio)** management, including supplier review, brochure/website ingestion, RFQ, contracts, payments → logistics visibility, and barcode‑driven defect handling.

---

## 1) Information Architecture

**Primary layers**
- **Project Space (Single Project)**: the full 12‑step lifecycle from file parsing to defects.
- **Portfolio Space (Multi‑Project)**: roll‑up KPIs, cross‑project chat, and alerts.

**Right‑side Chat (always visible)**
- Context‑aware, step‑aware assistant.
- Can execute actions (send RFQ, create PO, open defect ticket), explain tradeoffs, and summarize status.

**Navigation**
- Left sidebar: Projects list → Zones → Categories → Products.
- Center: Dynamic dashboard for the current step.
- Right: Chat panel with action buttons and explanations.

---

## 2) Single Project Flow — 12 Steps (Full)

Each step shows: **Goal | Key UI | Data captured | Integrations | Completion**

### 1. File Upload & Parsing
**Goal:** Ingest drawings/BOM/specs and extract items.
**UI:** Drag & drop → progress → “3,200 items in 12 categories” summary card; link to “View extracted items”.
**Data:** Files, detected categories, items, quantities, zones.
**Integrations:** OCR/LLM parsing; DWG/PDF parsers; Excel reader.
**Completion:** Items table populated; chat summarizes findings.

### 2. Key Elements Analysis
**Goal:** Validate against **local codes**, climate, project type.
**UI:** “Highlights” board (flags for code, humidity, fire, durability, etc.).
**Data:** Flags per item/category/zone.
**Integrations:** Code library, climate DB (static catalog initially).
**Completion:** All highlight checks run; chat explains risks + quick fixes.

### 3. Supplier & Manufacturer Review
**Goal:** Show matching suppliers per **category/product/zone** (and sub‑assemblies/parts).
**UI:** Supplier list with **Match %**, Price, Lead Time, Distance, Compliance badges; quick brochure thumbnails.
**Data:** Supplier matches, scoring factors, constraints (UL rating, humidity class, etc.).
**Integrations:** Internal supplier catalog; brochure/website ingestion (see §4).
**Completion:** At least one match per item/category/zone or fallback suggestion.

### 4. Supplier Comparison
**Goal:** Side‑by‑side evaluation.
**UI:** Comparison grid (Price | Lead | Quality | Reputation | Compliance). Chat: “A is 12% cheaper, B is 3 weeks faster.”
**Data:** Normalized vendor metrics; rationale traces.
**Integrations:** Vendor quality data, past performance.
**Completion:** Shortlist selected.

### 5. Sample Requests
**Goal:** Request samples for shortlisted products.
**UI:** “Request Sample” button; mini status chips (Requested/Shipped/Arrived).
**Data:** Sample order records.
**Integrations:** Supplier portal/email; optional tracking.
**Completion:** Samples requested or skipped.

### 6. RFQ (Bidding)
**Goal:** Collect firm quotes: Qty, Unit price, Lead, Payment terms.
**UI:** RFQ composer; status board per supplier.
**Data:** RFQ rounds, attachments, answers.
**Integrations:** Email/API to suppliers; reminders.
**Completion:** Quotes received; chat summarizes best options.

### 7. Supplier Selection
**Goal:** Decide per product/category/entire project.
**UI:** Selection matrix + approval button.
**Data:** Chosen suppliers and SKUs per scope (product/category/zone/project).
**Integrations:** None required.
**Completion:** Selections locked; handoff to contracting.

### 8. Digital Contract
**Goal:** Execute contracts efficiently.
**UI:** Contract preview; **DocuSign** link.
**Data:** Contract PDFs, signatures, terms.
**Integrations:** DocuSign/Adobe Sign.
**Completion:** Contract signed → unlock payments.

### 9. Funds Transfer (Escrow)
**Goal:** Secure deposit and manage disbursements.
**UI:** Payment panel (Escrow on/off, deposit %); status “Funds in escrow”.
**Data:** Payment records, escrow status.
**Integrations:** Payment/escrow provider.
**Completion:** **Deposit confirmed** → triggers logistics setup.

### 10. Production & Delivery Status
**Goal:** Live production timeline.
**UI:** Progress bar per supplier (e.g., 45% complete); ETA cards.
**Data:** Milestones, completion %, issues.
**Integrations:** Supplier portal/API (manual update fallback).
**Completion:** All POs reach “Ready to ship”.

### 11. Shipment Tracking
**Goal:** End‑to‑end logistics visibility.
**UI:** Map + leg chips (Pickup → Export → In‑Transit → Customs → Delivered); ETA.
**Data:** Tracking numbers, events, docs (BOL, packing list).
**Integrations:** DHL/UPS/freight forwarders.
**Completion:** All shipments delivered to site.

### 12. Defect Management
**Goal:** Rapid issue capture and resolution.
**UI:** **Scan barcode** (box/pallet/item) → auto‑open item/order page → “Report Defect” modal with photos.
**Data:** Defect tickets, severity, resolution path (replace/repair/credit), claims.
**Integrations:** Supplier RMA; Logistics claims for transit damage.
**Completion:** Ticket resolved and tracked in KPIs.

---

## 3) Supplier & Manufacturer Review — Details You Requested
- **Granularity:** Category → Product → **Part/Sub‑assembly** → **Zone/Area of building**.
- **Project ratios:** e.g., `chairs:rooms = 4:1`, auto‑expand per zone and highlight variances vs. BOM.
- **Same‑area projects:** ranking boosts for suppliers proven in similar climate/code regions.
- **Brochures & websites:** suppliers upload PDFs/links; **AI reads & extracts** attributes/images and attaches products for selection.
- **Visual previews:** product images/3D swatches appear in context (material board / room preview) before RFQ.

---

## 4) Brochure / Website / Catalog Ingestion (Simple, Powerful)
- Upload **PDF brochures** or paste **product page URLs**.
- System extracts: name, SKU, dimensions, materials/finishes, certifications, images.
- Attach extracted SKUs to supplier profiles and expose them in Supplier Review & Comparison screens.

---

## 5) Logistics Handoff on Deposit → Shipment Visibility
- **Trigger:** Deposit confirmed.
- **Action:** Generate and send POs to logistics partner; create initial **tracking ID**.
- **Dashboard:** Logistics tab shows map, legs, ETA, and documents; Portfolio receives alerts for delays/overruns.

---

## 6) Barcode‑Driven Defects
- **Codes on Box/Pallet/Item/Order** with `{order_id, po_id, supplier_id, item_id, lot/batch}`.
- **On scan:** deep‑link opens the exact item/order page; user adds photos/notes; immediate routing to supplier and, if relevant, logistics claim flow.

---

## 7) Multi‑Project (Portfolio) Layer
**What you see**
- **Portfolio Dashboard:** Project | Stage (Parsing/RFQ/Production/Shipping/Delivered) | Budget vs Actual | On‑time %.
- **Cross‑Project Chat:** “Compare Tel Aviv vs Miami timelines and risk.”
- **Alerts:** delays, cost variance, defect spikes; filter by supplier/region.
- **Global vs Local agents:** each project has its agent; the portfolio has a supervisor agent for roll‑ups.

---

## 8) Roles & Permissions (Simple)
- **Admin/Owner:** all projects, financials, contracts.
- **Project Manager:** single project control incl. RFQs, contracts, POs, logistics.
- **Supplier/Factory:** view RFQs/POs; update production/shipping; receive defects.
- **Logistics Partner:** read POs; update milestones & tracking.

---

## 9) Core Data (Minimal List for Build)
- **Project, Zone, Item (category/spec/qty/zone), Supplier, SupplierProduct, SupplierMatch, RFQ, Quote, Selection, Contract, Payment/Escrow, PurchaseOrder, Shipment (+Events), DefectTicket, RMA/Claim.**

---

## 10) Events & Automations (Key)
- `DepositConfirmed` → create POs, open logistics, start tracking.
- `ShipmentEvent` → update map/ETA; raise delay alerts.
- `BarcodeScanned` → open item/order page with prefilled defect form.

---

## 11) KPIs (Project & Portfolio)
- Cost planned vs actual; lead variance; on‑time %; defect rate by supplier; mean time to resolution; change‑order impact.

---

## 12) UI Snapshot (Per Step)
- **Top:** project breadcrumbs + stage chips.
- **Center:** step‑specific board (items table, supplier list, comparison grid, RFQ board, contract viewer, production bars, logistics map, defect tickets).
- **Right:** chat with actionable suggestions and one‑click steps.
- **Left:** project/zone/category tree.

---

## 13) Delivery Sequence (Not an MVP—just order of implementation)
1) Single‑project “Upload → Review → RFQ → Selection → Contract → Payment”
2) Deposit trigger → Logistics visibility
3) Barcode scan → Defect ticket & routing
4) Portfolio dashboard + cross‑project chat & alerts

> This is the full plan presented clearly and simply, without over‑engineering. It keeps all the capabilities you asked for (supplier review with brochures/website ingestion, logistics visibility after deposit, barcode‑driven defects) and shows exactly how chat and dashboard work together in both the project and portfolio layers.



---

## 14) Chat Interactions — Step‑by‑Step (What the user sees & says)

For each stage, the right‑side chat proactively proposes next actions, accepts natural‑language requests, and confirms results. Each item shows **Bot → User → System Action → Confirmation**.

### 1. File Upload & Parsing
- **Bot:** “I found 3,200 items across 12 categories. Want a summary by zone or category?”
- **User:** “Show Lobby lighting only.”
- **Action:** Filter Items table to *Zone=Lobby, Category=Lighting*.
- **Confirm:** “245 lighting items in Lobby displayed. Compare suppliers now?”

### 2. Key Elements Analysis
- **Bot:** “Two humidity risks flagged for wood veneer in Bathrooms. Swap to moisture‑resistant options?”
- **User:** “Propose local‑code compliant alternates under $120/unit.”
- **Action:** Generate shortlist with compliance badge + price filter.
- **Confirm:** “4 compliant alternates ready for review.”

### 3. Supplier & Manufacturer Review
- **Bot:** “I matched 6 suppliers for Lobby Lighting (Zone A). Filter by lead ≤ 4 weeks?”
- **User:** “Yes, and prioritize suppliers used in Miami projects.”
- **Action:** Re‑rank list with *similar‑area* boost.
- **Confirm:** “Top 3 updated. Want to preview brochures?”

### 4. Supplier Comparison
- **Bot:** “Supplier A is 11% cheaper; Supplier B is 3 weeks faster. Generate summary PDF?”
- **User:** “Create and attach to project files.”
- **Action:** Export comparison PDF, store in Files.
- **Confirm:** “Saved as *Lighting_Comparison_2025‑09‑09.pdf*.”

### 5. Sample Requests
- **Bot:** “Request samples from the top 2?”
- **User:** “Request and ship to site address on file.”
- **Action:** Send sample requests; add shipping details.
- **Confirm:** “Requested. ETA: Sep 16–18.”

### 6. RFQ (Bidding)
- **Bot:** “Ready to send RFQ to 5 suppliers with quantities from BOM?”
- **User:** “Send. Add payment terms Net‑30 and delivery window Oct 1–15.”
- **Action:** Dispatch RFQs with attachments; set reminder in 3 days.
- **Confirm:** “RFQs sent. I’ll notify when quotes arrive.”

### 7. Supplier Selection
- **Bot:** “3 quotes received. Want best total landed cost or earliest delivery?”
- **User:** “Optimize for earliest delivery under budget.”
- **Action:** Pick recommended supplier set; stage selection matrix.
- **Confirm:** “Suggested selection ready. Approve to proceed?”

### 8. Digital Contract
- **Bot:** “Generating DocuSign envelopes for selected suppliers.”
- **User:** “Send to purchasing@company.com and cc me.”
- **Action:** Create & send signature packets.
- **Confirm:** “Sent. I’ll update when signatures complete.”

### 9. Funds Transfer (Escrow)
- **Bot:** “All contracts signed. Collect 30% deposit now?”
- **User:** “Proceed via escrow.”
- **Action:** Open payment; await confirmation webhook.
- **Confirm:** “Deposit received. Triggering PO creation and logistics handoff.”

### 10. Production & Delivery Status
- **Bot:** “Factory A at 45% completion. Any issues to flag for QA?”
- **User:** “Require photo proof per lot.”
- **Action:** Add QA checkpoint; request photos.
- **Confirm:** “QA checkpoint added. I’ll surface photos here.”

### 11. Shipment Tracking
- **Bot:** “Tracking created: DHL 123‑456‑789. Show on map?”
- **User:** “Yes, and alert me if customs > 48h.”
- **Action:** Enable delay alert; display live route.
- **Confirm:** “Alert set. Current ETA: Sep 28.”

### 12. Defect Management
- **Bot:** “Scan a barcode to open the exact item.”
- **User:** *(scans)* “This has a finish scratch, medium severity.”
- **Action:** Open defect form prefilled; create ticket; notify supplier/logistics if transit damage likely.
- **Confirm:** “Ticket #D‑1042 created. Replacement ETA 7 days.”

---

## 15) Portfolio‑Level Chat Interactions

### Cross‑Project Status & Comparisons
- **User:** “Which projects are late against plan?”
- **Action:** Calculate schedule variance across all projects.
- **Confirm (Bot):** “Miami (–9 days), LA (–3 days). Tel Aviv on track.”

### KPI & Risk
- **User:** “Show defect rate by supplier last 90 days.”
- **Action:** Aggregate across projects; generate bar chart.
- **Confirm:** “Supplier B 3.2%, Supplier A 1.1%. Want details?”

### Ops Shortcuts
- **User:** “Send a reminder to all suppliers without RFQ responses.”
- **Action:** Bulk reminders; log activity.
- **Confirm:** “7 reminders sent; I’ll surface replies here.”

### Budget & Approvals
- **User:** “List POs awaiting my approval this week.”
- **Action:** Filter portfolio for pending approvals (this week).
- **Confirm:** “4 POs found. Open the first?”

---

## 16) Conversational Patterns (Design Notes)
- **Proactive prompts** after each state change (“Quotes arrived—ready to compare?”).
- **One‑click actions** embedded in messages (buttons: *Compare*, *Send RFQ*, *Approve*).
- **Natural language filters** (“under $120, lead < 4 weeks, Lobby only”).
- **Smart confirmations** that restate the action & outcome.
- **Follow‑ups** with timeboxed reminders (e.g., 48h RFQ nudge).

