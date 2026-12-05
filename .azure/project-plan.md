# Project Plan

**Status**: Awaiting Integration
**Created**: 2026-12-01
**Mode**: NEW

---

## 1. Project Overview

**Goal**: Build a responsive meat-commerce platform with a location-aware customer storefront for catalog discovery, product and cut/weight selection, freshness details, cart, checkout, and order history, plus an admin dashboard for catalog, location inventory, and batch/lot management. Every module is designed to be independently testable.

**App Type**: SPA + API

**API Login**: Yes

**Mode**: NEW

**Deployment Plan**: No deployment plan found

Azure and the proposed TypeScript/React/PostgreSQL stack are planning defaults, not confirmed choices. Product names, launch region, currency, inventory ownership, fulfillment, delivery promise, and payment method/provider remain undecided. Use these as approval-time decisions; do not hard-code regional, tax, payment, or delivery assumptions.

---

## 2. Backend - Azure Functions

| Component | Technology |
|-----------|-----------|
| **Language** | TypeScript |
| **Runtime** | Node |
| **Framework** | Azure Functions |
| **Package Manager** | npm |
| **Test Runner** | Vitest |
| **Mocking Library** | vi.mock |
| **Test Command** | npm test --workspace=services/fresh-meat-commerce-api |
| **Orchestration** | docker-compose |

The API owns location serviceability, catalog and variant reads, location-specific availability, cart validation, order creation/history, product imagery references, and admin catalog/inventory/lot operations. Model products, purchasable weight/cut variants, locations, stock and inventory movements, lots/batches, and orders/order lines as separate testable domain modules. Validate availability and stock again when an order is submitted; do not treat a storefront availability response as a reservation.

Use PostgreSQL transactions for order and inventory state changes, and record inventory adjustments with their lot/location context. Use PostgreSQL text search and category filters for the initial catalog; no separate search service is proposed. Store product media in Blob Storage. Keep payment-provider and delivery-partner integrations out of the initial implementation until the operating model and providers are selected.

---

## 3. Frontend — Web App (Customer Storefront)

| Component | Technology |
|-----------|-----------|
| **Language** | TypeScript |
| **Framework** | React + Vite |
| **Package Manager** | npm |
| **Test Runner** | Vitest |
| **Mocking Library** | vi.mock |
| **Test Command** | npm test --workspace=services/fresh-meat-commerce-storefront |

The customer experience supports selecting a service location, browsing categories and search results, viewing product details and available weight/cut variants, checking location-specific availability and freshness information, managing a cart, completing the agreed checkout flow, and reviewing orders.

---

## 4. Frontend — Web App (Admin Dashboard)

| Component | Technology |
|-----------|-----------|
| **Language** | TypeScript |
| **Framework** | React + Vite |
| **Package Manager** | npm |
| **Test Runner** | Vitest |
| **Mocking Library** | vi.mock |
| **Test Command** | npm test --workspace=services/fresh-meat-commerce-admin |

The staff-facing dashboard supports product and variant maintenance, inventory visibility and adjustments by location, and batch/lot records. Keep stock changes auditable and validate lot dates and quantities against the launch market's confirmed operational and food-safety requirements.

---

## 5. Services Required

| Azure Service | Role in App | Environment Variable | Default Value (Local) | Classification |
|---------------|------------|---------------------|----------------------|----------------|
| Azure Static Web Apps | Host the customer storefront and admin SPA (one app per frontend) | — | Vite dev servers on localhost | Essential |
| Azure Functions | Host the TypeScript commerce API | `FUNCTIONS_WORKER_RUNTIME`, `AzureWebJobsStorage` | `node`, `UseDevelopmentStorage=true` | Essential |
| PostgreSQL (proposed: Azure Database for PostgreSQL Flexible Server) | Store catalog, variants, locations, availability, inventory movements, lots, and orders | `DATABASE_URL` | `postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@localhost:5432/fresh_meat` | Essential |
| Blob Storage | Store and serve product images; also provide the Functions host storage account | `STORAGE_CONNECTION_STRING` | `UseDevelopmentStorage=true` | Essential |

The Azure hosting and PostgreSQL product choices are provisional pending confirmation of the cloud and stack. Functions requires its associated storage account; the proposed Blob Storage account can serve both product media and `AzureWebJobsStorage`. Use local PostgreSQL and an Azure Storage-compatible emulator for development. Payment and delivery vendors are not selected or included as Azure services.

---

## 6. Prerequisites

### Run

| Tool | Service(s) | Installed | Version |
|------|------------|-----------|---------|
| Node.js (TypeScript runtime) | * | ✅ | v26.13.1 detected; confirm compatibility with the selected Azure Functions runtime before setup |
| npm | * | ✅ | 11.21.3 |
| Azure Functions Core Tools | commerce-api | ❓ | Not confirmed by scan |

### Debug

| Tool | Service(s) | Installed | Version |
|------|------------|-----------|---------|
| Docker Engine (local PostgreSQL and storage emulators) | commerce-api | ✅ | 29.7.2; daemon connection not confirmed |
| Docker Compose | commerce-api | ✅ | v5.4.0 |
| VS Code Azure Functions extension (`ms-azuretools.vscode-azurefunctions`) | commerce-api | ❓ | Not detected |
| Google Chrome | storefront, admin | ✅ | 158.0.8127.88 |

Double-check and install or enable every tool marked ❓ before running or debugging the project. Node.js was detected, but its version must be checked against the Functions runtime selected during setup. Start and verify the Docker daemon before using local emulators.

---

## 7. Design System & UI

**Component Library**: Fluent UI v9
**Style Direction**: Create a polished, mobile-first fresh-food storefront with warm off-white surfaces, deep green primary actions, and restrained paprika accents. Product cards emphasize clear cuts, weights, availability, and freshness; the admin workspace uses the same visual language with denser, scannable inventory tables.
**Typography**: Inter, system-ui

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#234F3E` | Forest-green purchase actions, selected navigation, and key links |
| `accent` | `#D97745` | Paprika highlights for promotions and low-stock emphasis |
| `surface` | `#FFF9F1` | Warm storefront page and product-card backgrounds |
| `text` | `#252823` | Product names, prices, order details, and admin table content |
| `muted` | `#706F68` | Supporting freshness, weight, and timestamp labels |
| `border` | `#E8DED0` | Product-card, form-field, and admin-table dividers |

### Pages

| Page | Route | Purpose | Layout |
|------|-------|---------|--------|
| Product Discovery | `/` | Choose a service location, browse categories, and find available products | `header, nav, hero, grid, card-list, footer` |
| Product Details | `/products/{slug}` | Review product, freshness, available weights/cuts, and add a variant to the cart | `header, main, two-column(media+meta), action-bar` |
| Cart & Checkout | `/cart` | Review quantities and continue through the checkout flow selected for launch | `header, main, split(form|card), actions` |
| Customer Orders | `/account/orders` | Review recent orders and their current status | `header, nav, main, card-list` |
| Location Inventory | `/admin/inventory` | Review and adjust product stock for a selected location | `header, sidebar, main, table, actions` |
| Batch & Lots | `/admin/batches` | Review lot dates, quantities, and operational status | `header, sidebar, main, filters, table, actions` |

### Sample Content

The following illustrative records define preview content only. Confirm product assortment, sourcing, weights, currency, prices, dates, and food-safety labels with the operator and launch-market requirements before using them as real catalog data.

Product Discovery — product:
| Product | Example pack | Illustrative price | Location status |
|---------|--------------|--------------------|-----------------|
| Chicken Breast (Boneless) | 500 g | ₹259 | Available |
| Chicken Curry Cut | 500 g | ₹189 | Available |
| Goat Curry Cut | 500 g | ₹449 | Limited |

Product Details — product variant:
| Product | Variant | Freshness details shown |
|---------|---------|-------------------------|
| Chicken Breast (Boneless) | 500 g · boneless | Chilled · packed-on and use-by values supplied by the selected lot |
| Chicken Breast (Boneless) | 1 kg · boneless | Chilled · availability rechecked for the selected location |
| Chicken Curry Cut | 500 g · curry cut | Chilled · packed-on and use-by values supplied by the selected lot |

Cart & Checkout — line item:
| Product | Variant | Quantity | Illustrative line total |
|---------|---------|----------|--------------------------|
| Chicken Breast (Boneless) | 500 g · boneless | 1 | ₹259 |
| Chicken Curry Cut | 500 g · curry cut | 1 | ₹189 |
| Cart summary | 2 items | 2 | ₹448 before delivery/tax policy is confirmed |

Customer Orders — order:
| Order | Items | Illustrative total | Status |
|-------|-------|--------------------|--------|
| ORD-26041 | Chicken Breast (Boneless), 500 g | ₹259 | Processing |
| ORD-26042 | Chicken Curry Cut, 500 g; Goat Curry Cut, 500 g | ₹638 | Ready for dispatch |
| ORD-26043 | Chicken Breast (Boneless), 1 kg | ₹518 | Delivered |

Location Inventory — product stock:
| Location | Product | On hand | Available | Status |
|----------|---------|---------|-----------|--------|
| Location A | Chicken Breast (Boneless), 500 g | 24 packs | 18 packs | In stock |
| Location A | Chicken Curry Cut, 500 g | 12 packs | 3 packs | Low stock |
| Location B | Goat Curry Cut, 500 g | 0 packs | 0 packs | Out of stock |

Batch & Lots — lot record:
| Lot | Product | Packed on | Use by | Quantity | Status |
|-----|---------|-----------|--------|----------|--------|
| LOT-2601-A | Chicken Breast (Boneless) | 2026-12-01 | 2026-12-04 | 18 packs | Active |
| LOT-2601-B | Chicken Curry Cut | 2026-12-01 | 2026-12-03 | 12 packs | Active |
| LOT-2601-C | Goat Curry Cut | 2026-11-30 | 2026-12-03 | 8 packs | Depleted |

Cart & Checkout — initial field values: service location: choose before checkout · delivery or pickup: confirm operating model · payment method: confirm before enabling payment capture.

---

## 8. Project Structure

```text
fresh-meat-commerce/
├── .azure/
│   ├── project-plan.md
│   └── .preview-temp/
├── .env.example
├── package.json
├── package-lock.json
├── tsconfig.base.json
├── services/
│   ├── fresh-meat-commerce-api/
│   │   ├── host.json
│   │   ├── package.json
│   │   ├── src/
│   │   │   ├── functions/
│   │   │   ├── domain/
│   │   │   ├── services/
│   │   │   └── repositories/
│   │   └── test/
│   ├── fresh-meat-commerce-storefront/
│   │   ├── package.json
│   │   ├── src/
│   │   └── test/
│   └── fresh-meat-commerce-admin/
│       ├── package.json
│       ├── src/
│       └── test/
├── packages/
│   └── contracts/
│       ├── package.json
│       └── src/
├── docker-compose.yml
└── migrations/
```

---

## 9. Route Definitions

All API errors use `{ "error": { "code": "...", "message": "...", "details": null } }`; validation failures return 422 and missing resources return 404. Request and response shapes below are high-level contracts to refine during implementation.

| # | Method | Path | Description | Request Body | Response Body | Status Codes |
|---|--------|------|-------------|-------------|--------------|-------------|
| 1 | GET | `/api/health` | API and essential dependency health | — | `{ status, services }` | 200, 503 |
| 2 | GET | `/api/locations?postalCode={value}` | Find locations and serviceability for an entered area | — | `{ locations: [{ id, name, serviceable }] }` | 200, 422 |
| 3 | GET | `/api/catalog?locationId={id}&category={slug}&q={term}` | Search and filter catalog for a location | — | `{ products: [{ id, slug, name, variants, availability }] }` | 200, 404 |
| 4 | GET | `/api/products/{slug}?locationId={id}` | Read product, variant, image, and freshness display data | — | `{ product, variants, availability }` | 200, 404 |
| 5 | POST | `/api/cart/validate` | Recheck variant availability and quantities before checkout | `{ locationId, items: [{ variantId, quantity }] }` | `{ items, subtotal, issues }` | 200, 422 |
| 6 | POST | `/api/orders` | Create an order using the checkout and payment flow confirmed for launch | `{ locationId, items, deliveryDetails, paymentSelection }` | `{ orderId, status, total }` | 201, 409, 422 |
| 7 | GET | `/api/account/orders` | List the current customer's orders | — | `{ orders: [{ id, createdAt, total, status }] }` | 200 |
| 8 | GET | `/api/account/orders/{orderId}` | Read order lines and current status | — | `{ order, items, statusHistory }` | 200, 404 |
| 9 | GET | `/api/admin/products` | List products and variants for catalog maintenance | — | `{ products }` | 200 |
| 10 | POST | `/api/admin/products` | Create a product with sellable variants and media references | `{ name, description, categoryId, variants }` | `{ product }` | 201, 422 |
| 11 | PATCH | `/api/admin/products/{productId}` | Update product or variant details | `{ name?, description?, variants? }` | `{ product }` | 200, 404, 422 |
| 12 | GET | `/api/admin/inventory?locationId={id}` | List current stock and availability by location | — | `{ locationId, items: [{ variantId, onHand, reserved, available }] }` | 200, 404 |
| 13 | POST | `/api/admin/inventory/adjustments` | Record an auditable stock adjustment tied to a location and lot | `{ locationId, lotId, variantId, quantityDelta, reason }` | `{ adjustment, inventory }` | 201, 404, 422 |
| 14 | GET | `/api/admin/lots?locationId={id}&status={value}` | Filter batch/lot records | — | `{ lots: [{ id, productId, packedOn, useBy, quantity, status }] }` | 200 |
| 15 | POST | `/api/admin/lots` | Record a product lot and its location, dates, and quantity | `{ locationId, productId, packedOn, useBy, quantity }` | `{ lot }` | 201, 422 |
| 16 | PATCH | `/api/admin/lots/{lotId}` | Update allowed lot metadata or operational status | `{ packedOn?, useBy?, quantity?, status? }` | `{ lot }` | 200, 404, 422 |

---

## 10. Next Steps

1. Review and approve this plan; before implementation, confirm the launch region/currency, inventory operating model, fulfillment/delivery promise, payment methods/provider, and whether Azure plus the proposed stack is acceptable.
2. Run **azure-project-scaffold** to create the approved services and frontend previews.
3. Run **azure-project-integrate** to create migrations, wire the frontend to live data, and smoke-test the backend.
4. Run **azure-debug-plan** → **azure-debug-generate** for local emulators and VS Code debugging.
5. Run the **azure-deploy** agent when the cloud choice and deployment requirements are confirmed.
