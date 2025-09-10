# SupplyX Stage-by-Stage UI/UX Specifications

## Layout Architecture (Consistent Across All Stages)

```
┌─────────────────────────────────────────────────────────────┐
│ Top Bar: Project Breadcrumbs + Stage Chips                 │
├───────────┬─────────────────────────────────┬──────────────┤
│           │                                   │              │
│   Left    │      Center: Dynamic Dashboard   │    Right     │
│ Sidebar   │        (Stage-Specific)          │    Chat      │
│           │                                   │    Panel     │
│ Projects  │  • Cards                         │              │
│    ↓      │  • Tables                        │  Context-    │
│  Zones    │  • Grids                         │   Aware      │
│    ↓      │  • Maps                          │  Assistant   │
│ Categories│  • Charts                        │              │
│    ↓      │  • Forms                         │  Actions     │
│ Products  │                                   │  Buttons     │
│           │                                   │              │
└───────────┴─────────────────────────────────┴──────────────┘
```

## Stage 1: File Upload & Parsing

### Dashboard UI:
```
┌─────────────────────────────────────────┐
│     Drag & Drop Zone (Large Area)      │
│         📁 Drop Files Here              │
│    [PDF] [DWG] [Excel] [Images]        │
└─────────────────────────────────────────┘
                ↓ (After Upload)
┌─────────────────────────────────────────┐
│   ⚡ Processing...                      │
│   Progress Bar: ████████░░ 80%         │
└─────────────────────────────────────────┘
                ↓ (Complete)
┌─────────────────────────────────────────┐
│   ✅ 3,200 items in 12 categories      │
│   [View Extracted Items →]             │
└─────────────────────────────────────────┘
```

### Chat Interaction:
- **Bot:** "I found 3,200 items across 12 categories. Want a summary by zone or category?"
- **Actions:** [By Zone] [By Category] [View All]

---

## Stage 2: Key Elements Analysis

### Dashboard UI:
```
┌─────────────────────────────────────────┐
│        Highlights Board                 │
├─────────────────────────────────────────┤
│ ⚠️ Humidity Risk (2 items)             │
│ 🔥 Fire Rating Gap (1 item)            │
│ ♿ ADA Compliance (3 items)            │
│ ✅ Climate Compatible (All)            │
│ ⚠️ Local Code Issue (1 item)           │
└─────────────────────────────────────────┘
```

### Chat Interaction:
- **Bot:** "Two humidity risks flagged for wood veneer in Bathrooms. Swap to moisture-resistant options?"
- **Actions:** [View Alternates] [Apply Fixes] [Ignore]

---

## Stage 3: Supplier & Manufacturer Review

### Dashboard UI:
```
┌──────────────────────────────────────────────────┐
│ Supplier List (Granular View)                   │
├──────────────────────────────────────────────────┤
│ Category → Product → Part → Zone                │
├──────────────────────────────────────────────────┤
│ ┌────────────────────────────────────────────┐  │
│ │ 95% Match | Global Hospitality             │  │
│ │ Price: $$$ | Lead: 6w | Distance: 3000km   │  │
│ │ Badges: [UL] [CE] [ISO] [Brochure]        │  │
│ └────────────────────────────────────────────┘  │
│ ┌────────────────────────────────────────────┐  │
│ │ 92% Match | Premium Solutions              │  │
│ │ Price: $$ | Lead: 4w | Distance: 2000km    │  │
│ │ Badges: [UL] [Miami Project] [Brochure]    │  │
│ └────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────┘
```

### Chat Interaction:
- **Bot:** "I matched 6 suppliers for Lobby Lighting. Filter by lead ≤ 4 weeks?"
- **Actions:** [Apply Filter] [Show Brochures] [Compare Top 3]

---

## Stage 4: Supplier Comparison

### Dashboard UI:
```
┌─────────────────────────────────────────────────────┐
│           Comparison Grid                           │
├────────┬──────────┬──────────┬──────────┬─────────┤
│        │ Supplier A│ Supplier B│ Supplier C│        │
├────────┼──────────┼──────────┼──────────┼─────────┤
│ Price  │ $125,000 │ $118,000 │ $132,000 │         │
│ Lead   │ 6 weeks  │ 4 weeks  │ 8 weeks  │         │
│ Quality│ ★★★★☆    │ ★★★★★    │ ★★★★☆    │         │
│ Rep    │ 95%      │ 92%      │ 88%      │         │
└────────┴──────────┴──────────┴──────────┴─────────┘
```

### Chat Interaction:
- **Bot:** "Supplier A is 11% cheaper; Supplier B is 3 weeks faster. Generate summary PDF?"
- **Actions:** [Export PDF] [Select Suppliers] [Request Samples]

---

## Stage 5: Sample Requests

### Dashboard UI:
```
┌────────────────────────────────────────┐
│        Sample Status Board             │
├────────────────────────────────────────┤
│ Product A: [Request] → Requested ✓    │
│ Product B: [Request] → Shipped 🚚     │
│ Product C: [Request] → Arrived 📦     │
└────────────────────────────────────────┘
```

### Chat Interaction:
- **Bot:** "Request samples from the top 2?"
- **Actions:** [Request All] [Skip Samples] [Select Specific]

---

## Stage 6: RFQ (Bidding)

### Dashboard UI:
```
┌────────────────────────────────────────┐
│         RFQ Composer                   │
├────────────────────────────────────────┤
│ Recipients: 5 suppliers selected       │
│ Quantities: From BOM                   │
│ Terms: Net-30                         │
│ Delivery: Oct 1-15                    │
│ [Send RFQ]                            │
├────────────────────────────────────────┤
│         Status Board                   │
│ Supplier A: Sent ✓                    │
│ Supplier B: Sent ✓                    │
│ Supplier C: Viewed 👁️                 │
│ Supplier D: Responded 📬              │
└────────────────────────────────────────┘
```

### Chat Interaction:
- **Bot:** "Ready to send RFQ to 5 suppliers with quantities from BOM?"
- **Actions:** [Send Now] [Customize Terms] [Add Attachments]

---

## Stage 7: Supplier Selection

### Dashboard UI:
```
┌────────────────────────────────────────┐
│       Selection Matrix                 │
├────────────────────────────────────────┤
│ ✅ Supplier A - Furniture (Best Price) │
│ ✅ Supplier B - Lighting (Fastest)     │
│ ⭕ Supplier C - Fixtures (Backup)     │
│                                        │
│ [Lock Selections] [Approve & Continue] │
└────────────────────────────────────────┘
```

### Chat Interaction:
- **Bot:** "3 quotes received. Want best total landed cost or earliest delivery?"
- **Actions:** [Optimize Cost] [Optimize Speed] [Manual Select]

---

## Stage 8: Digital Contract

### Dashboard UI:
```
┌────────────────────────────────────────┐
│      Contract Preview                  │
├────────────────────────────────────────┤
│ 📄 Contract_SupplierA_2024.pdf        │
│ 📄 Contract_SupplierB_2024.pdf        │
│                                        │
│ [Send to DocuSign] [Download]         │
└────────────────────────────────────────┘
```

### Chat Interaction:
- **Bot:** "Generating DocuSign envelopes for selected suppliers."
- **Actions:** [Send for Signature] [Review First] [Edit Terms]

---

## Stage 9: Funds Transfer (Escrow)

### Dashboard UI:
```
┌────────────────────────────────────────┐
│        Payment Panel                   │
├────────────────────────────────────────┤
│ Method: [✓] Escrow [ ] Direct         │
│ Deposit: 30% ($375,000)               │
│ Status: ⏳ Pending                     │
│                                        │
│ [Initiate Transfer]                   │
├────────────────────────────────────────┤
│ ✅ Funds in Escrow                    │
└────────────────────────────────────────┘
```

### Chat Interaction:
- **Bot:** "All contracts signed. Collect 30% deposit now?"
- **Actions:** [Via Escrow] [Direct Payment] [Payment Schedule]

---

## Stage 10: Production & Delivery Status

### Dashboard UI:
```
┌────────────────────────────────────────┐
│     Production Timeline                │
├────────────────────────────────────────┤
│ Supplier A: ████████░░░░ 45% | ETA: 6w│
│ Supplier B: ██████░░░░░░ 32% | ETA: 7w│
│ Supplier C: ████████████ 58% | ETA: 5w│
│                                        │
│ [Request Photos] [Flag Issue]         │
└────────────────────────────────────────┘
```

### Chat Interaction:
- **Bot:** "Factory A at 45% completion. Any issues to flag for QA?"
- **Actions:** [Request Photos] [Schedule QA] [Continue]

---

## Stage 11: Shipment Tracking

### Dashboard UI:
```
┌────────────────────────────────────────┐
│         Logistics Map                  │
├────────────────────────────────────────┤
│     🏭 ----✈️---- 🚢 ----🚚---- 🏗️    │
│   Pickup  Export Transit Customs Site  │
│     ✓      ✓      ⚡      ○      ○    │
├────────────────────────────────────────┤
│ Tracking: DHL 123-456-789             │
│ ETA: Sep 28                           │
│ Documents: [BOL] [Packing] [Invoice]  │
└────────────────────────────────────────┘
```

### Chat Interaction:
- **Bot:** "Tracking created: DHL 123-456-789. Show on map?"
- **Actions:** [View Map] [Set Alerts] [Download Docs]

---

## Stage 12: Defect Management

### Dashboard UI:
```
┌────────────────────────────────────────┐
│      Barcode Scanner                   │
├────────────────────────────────────────┤
│         📷 Scan Barcode               │
│     Point at box/pallet/item          │
├────────────────────────────────────────┤
│      Recent Defects                    │
│ #D-1042: Scratch (In Progress)        │
│ #D-1041: Wrong Color (Resolved)       │
│ #D-1040: Damaged (RMA Issued)         │
└────────────────────────────────────────┘
```

### Chat Interaction:
- **Bot:** "Scan a barcode to open the exact item."
- **Actions:** [Activate Scanner] [Manual Entry] [View All Defects]

---

## Portfolio Dashboard

### Dashboard UI:
```
┌──────────────────────────────────────────────────┐
│              Portfolio Overview                  │
├──────────────────────────────────────────────────┤
│ Project      Stage        Budget    On-Time     │
│ Miami        Production   -2.3%     ✓           │
│ LA           RFQ          0%        ✓           │
│ Tel Aviv     Shipping     +1.2%     ⚠️ -3 days  │
├──────────────────────────────────────────────────┤
│ Global KPIs:                                    │
│ • On-Time: 94%                                  │
│ • Budget Variance: -0.7%                        │
│ • Defect Rate: 1.8%                            │
└──────────────────────────────────────────────────┘
```

### Chat Interactions:
- **User:** "Which projects are late?"
- **Bot:** "Miami (-9 days), LA (-3 days). Tel Aviv on track."
- **Actions:** [View Details] [Send Reminders] [Escalate]

---

## Chat Panel Design Principles

1. **Always Visible:** Right sidebar, 450px width
2. **Proactive:** Suggests next action after each state change
3. **One-Click Actions:** Embedded buttons in messages
4. **Natural Language:** Accepts filters like "under $120, lead < 4 weeks"
5. **Smart Confirmations:** Restates action & outcome
6. **Follow-ups:** Timeboxed reminders (48h RFQ nudge)

## Key UI/UX Patterns

1. **Progressive Disclosure:** Show more detail on demand
2. **Visual Hierarchy:** Important info larger/bolder
3. **Status Indicators:** Colors, icons, progress bars
4. **Inline Actions:** Buttons where decisions are made
5. **Contextual Help:** Chat explains complex items
6. **Batch Operations:** Select multiple, act on all
7. **Undo/Redo:** For critical actions
8. **Auto-Save:** Draft states preserved