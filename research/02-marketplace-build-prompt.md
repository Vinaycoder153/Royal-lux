# Marketplace Build Prompt: Analysis and Revised Brief

## Prompt Analysis

### What the original brief gets right

- It identifies the real product differentiator: a sellable meat configuration must retain its own SKU, price, stock, and cart/order identity.
- It insists on server-side price and inventory validation, protected admin operations, and transactional order creation.
- It treats freshness and food-safety data as verified records, not marketing copy to invent.
- It asks for a real customer journey, admin workflows, accessibility, responsive behavior, reduced-motion support, and a genuine 3D scene with a fallback.
- It correctly separates mock payment from real payment processing and rejects fabricated credentials or integrations.

### What should change

- **Resolve the stack conflict.** The pasted brief prescribes Supabase; the workspace project plan proposes Azure Functions, PostgreSQL, Blob Storage, and separate storefront/admin apps. The project plan is marked `Planning`, so it is not an approved decision. Do not combine both architectures or silently treat either as final.
- **Treat research as bounded evidence.** The REA note says the Blinkit homepage returned 403 and no interactions or screenshots were captured. Only extracted product-page content was observed. Use it for general commerce requirements, not as proof of Blinkit's homepage, behavior, or implementation.
- **Reduce scope to a testable MVP.** The original mixes customer commerce, a full admin suite, many categories, multiple operational integrations, advanced discovery, a 3D campaign scene, and nine documents. Prioritize a complete local/demo shopping and admin loop first; defer capabilities that do not support it.
- **Make unresolved business policy explicit.** Launch region, currency, tax, inventory ownership, service area, delivery promise, food-safety rules, and payment provider are undecided. Build configurable demo behavior where possible; do not make real-world claims or hard-code market policy.
- **Replace vague completion language with evidence.** “Fully functional” should mean named flows pass tests, key mutations persist, server-side rules are enforced, and the app actually runs. A visible button or a mock response alone is not completion.
- **Avoid over-prescription.** Recommend libraries only when they fit the existing repository. Do not add every named package, duplicate customer/admin apps, or create documentation files that merely repeat one another.

### Do

- Inspect the repository, its instructions, existing implementation, and research before changing files.
- Preserve user work and reuse the repository's existing stack when it is already established.
- Present one concise implementation plan and identify only decisions that genuinely block safe, coherent implementation.
- Keep demo data visibly fictional and distinguish it from verified operational data.
- Implement the highest-value customer flow end to end before broadening features.
- Validate price, variant, location, and stock on the server at checkout; preserve order snapshots and audit stock changes.
- Make 3D progressive enhancement: lazy-load it, honor reduced motion, and retain an attractive, usable non-3D experience.

### Do not

- Copy Blinkit's branding, text, assets, proprietary code, or unverified behavior.
- Claim the reference homepage or interactions were inspected when the report says they were not.
- Invent suppliers, certifications, batch dates, food-safety claims, delivery ETAs, stock, or customer data as real.
- Trust prices, roles, stock, or order ownership supplied by the browser.
- expose service-role keys, store card details, or enable real payments in demo mode.
- Allow different variant/customisation combinations to merge into one cart line unless they resolve to the same sellable SKU and selection.
- Let 3D, animation, or visual polish block browsing, cart, accessibility, or mobile performance.
- Claim production readiness, integration, or test success without evidence.

---

## Revised Prompt (Ready to Use)

```text
# ROLE
Act as a senior product engineering team delivering a maintainable commerce MVP. Make ordinary implementation decisions independently, preserve the current repository, and be transparent about assumptions and evidence. Do not claim a capability is complete until its behavior has been implemented and verified.

# PRODUCT
Build an original premium fresh-food marketplace for meat, seafood, produce, pantry groceries, and ready-to-cook products. The key differentiator is configurable meat purchasing: customers choose only combinations the product supports, and each sellable combination maps to a distinct SKU/variant with its own price and inventory.

The experience should communicate quality, clarity, and convenience. Create an original brand and interface; do not copy Blinkit or another brand.

# FIRST: REPOSITORY AND EVIDENCE CHECK
1. Inspect repository instructions, current source, package manifests, tests, environment examples, and existing plans before editing.
2. Read `research/01-blinkit-homepage-analysis.md`. Treat it as a bounded public-content report: the homepage returned 403; no screenshots or interactions were captured; product-page observations are point-in-time. Do not infer the reference site's unobserved layout or implementation.
3. Reconcile all architecture documents. In this workspace, `.azure/project-plan.md` is marked `Planning` and proposes Azure Functions, PostgreSQL, Blob Storage, and separate React apps; the pasted product brief proposes Supabase. Neither is approved merely because a requirements JSON field says `confirmed` when its answer/rationale still says undecided.
4. Before implementation, provide a short plan and a decision list. Ask together only for decisions that materially affect the architecture or business correctness: preferred backend/cloud if not already established, launch market/currency, fulfillment/service-area model, and real versus demo authentication/payment scope. If proceeding without answers is practical, implement a clearly labelled local demo with configurable placeholders and record the assumptions. Never mix incompatible providers to avoid making a decision.
5. Do not overwrite or delete existing user files or generated work. Add to the existing structure and follow its conventions.

# DELIVERY PRIORITIES
Implement in this order, keeping the project runnable after each meaningful phase:

## P0: End-to-end demo commerce
- Responsive storefront with original brand, product discovery, category navigation, keyword search, product detail, supported weight/cut/preparation choices, and location selection.
- Product variants represented as sellable SKUs. Show availability and price for the selected location and variant.
- Cart that persists using the repository's appropriate storage, keeps distinct SKUs/customisations separate, supports quantity changes/removal, and calculates totals from trusted catalog data.
- Checkout with address selection or a clearly labelled demo address, final availability/price revalidation, simulated payment only, order creation, order history, and a status timeline.
- Admin access protected by server-side authorization. Provide the minimum product/variant, inventory adjustment, batch/lot, and order-status workflows needed to operate the demo.
- Seed representative demo products across all requested major categories, including multiple meat variants and at least one unavailable variant. Label seed records as demo; do not imply real sourcing, stock, certifications, or freshness guarantees.

## P1: Premium experience and operational depth
- Distinctive homepage merchandising for meat, seafood, produce, pantry, and ready-to-cook collections; clear quality and handling information only when backed by data.
- Genuine interactive Three.js / React Three Fiber hero only if it fits the established frontend stack. Lazy-load it, minimize geometry/assets, honor `prefers-reduced-motion`, and provide a good static/mobile fallback. Keep core shopping usable before the 3D scene loads or when WebGL is unavailable.
- Admin overview metrics derived from stored records; low-stock and lot-date views; audited stock movements; useful empty, loading, error, and confirmation states.
- Filters/sorting, recent searches, coupons, image management, saved addresses, and richer order administration only after P0 works and the repository supports them.

# DOMAIN AND SECURITY RULES
- A variant/SKU owns its price and inventory. Validate supported options; disable or reject unsupported and unavailable combinations.
- Recalculate prices, discounts, delivery fees, and totals on the server. Never trust browser-submitted price, role, inventory, or order ownership.
- Revalidate stock at order submission and make order creation plus inventory changes atomic using the selected database's transaction mechanism. Prevent overselling under concurrent requests. Do not treat a catalog availability read as a reservation.
- Preserve product, variant, unit price, selected options, and relevant lot/fulfillment details as order-line snapshots so catalog edits do not rewrite order history.
- Record inventory adjustments with actor, reason, location, variant, lot where applicable, and timestamp.
- Enforce customer ownership and admin roles on the server/database. Users must not be able to grant themselves admin access. Never expose server/service-role secrets to browser code.
- Use verified, authorized batch and quality data only. Keep dates and food-safety labels market-configurable; do not fabricate them.
- Payment is simulated. Define a small provider abstraction if useful, but do not capture real payments, store card data, or claim a gateway is connected.
- Delivery estimates are explicitly simulated unless a real, configured fulfillment service exists. Do not claim live tracking or a cold-chain guarantee without operational evidence.

# ARCHITECTURE
- Follow the approved repository architecture and existing dependencies. If no architecture has been approved, recommend one coherent MVP stack in the plan and explain its tradeoffs before scaffolding; do not prescribe Supabase and Azure simultaneously.
- Keep UI, domain rules, persistence, and external-service adapters separated enough to test. Prefer the smallest useful schema and API surface; expand only when a required workflow needs it.
- Add database migrations, appropriate constraints/indexes, and repeatable demo seeds for the chosen persistence layer. Apply row-level security where supported, or enforce equivalent authorization in the trusted API.
- Use environment-variable examples with placeholders only. Include failure states when a configured external service is absent.
- Do not add semantic search, real payment, real-time delivery, multi-region fulfillment, or production compliance claims to the MVP unless explicitly configured and verified.

# UX AND ACCESSIBILITY
- Use a coherent design system, responsive layouts, readable hierarchy, sufficient contrast, keyboard-accessible controls, useful labels/alt text, and touch targets suitable for mobile.
- Product cards and details must show the name, image, price, unit/weight, variant, and availability clearly. Customisation changes must update the visible price and selection before adding to cart.
- Provide clear empty, loading, validation, unavailable, network-error, and success states. No inert buttons or fake controls.
- Keep motion purposeful and restrained. Respect reduced-motion settings. The non-3D experience is the baseline, not an error state.

# PHASED EXECUTION
1. **Baseline:** inspect files and instructions; summarize current state, conflicts, unknowns, and a short plan. Do not begin a broad rewrite.
2. **Foundation:** confirm/recommend architecture, establish routes/design tokens, persistence, schema/migrations, auth boundary, and demo fixtures.
3. **Commerce:** implement catalog, search, product detail, variant customisation, location availability, cart, checkout simulation, and orders.
4. **Operations:** implement protected admin product/variant, stock/lot, and order workflows.
5. **Experience:** add homepage polish and progressive 3D only after the core flow is stable.
6. **Verification:** run applicable formatting/lint, typecheck, unit/integration tests, production build, and the app. Exercise the critical journey in a browser when tooling is available. Fix failures within scope; report anything blocked.

Do not stop after writing a plan: once blocking decisions are resolved or safely represented as demo configuration, continue implementation. Do not deploy or provision paid/cloud resources unless explicitly requested.

# ACCEPTANCE GATES
The MVP is complete only when evidence shows:
- A customer can select a demo service area, search/browse, open a product, select an available variant and supported cut, and add it to cart.
- Different sellable variants remain distinct; quantities and totals update correctly after refresh.
- Unsupported/out-of-stock variants and invalid quantities cannot be checked out.
- The server recalculates totals and revalidates stock; repeated/concurrent order attempts cannot oversell beyond the implemented transaction guarantees.
- A simulated checkout creates a persistent order with correct item/configuration/price snapshots; the customer can view order history and status.
- An unauthorized user cannot perform admin mutations; an authorized demo admin can adjust inventory and update an order, with changes visible in the storefront/order view.
- Core screens work on desktop and mobile, and remain usable with reduced motion or unavailable WebGL.
- Automated tests cover the important business rules and failure cases; the project starts and its production build succeeds.

Report the exact checks run and outcomes. If browser automation is unavailable, state that explicitly and do not claim visual/browser verification.

# DOCUMENTATION
Keep documentation useful and proportional. Update the README with setup, environment variables, demo accounts/data, run/test commands, and known limitations. Add concise architecture/schema notes only where the repository has no suitable existing documentation. Do not create a set of repetitive documents solely to satisfy a checklist.

# FINAL REPORT
Summarize what was actually implemented, decisions/assumptions, files or areas changed, commands/tests and their outcomes, how to run the app, and any remaining blockers. Separate working demo behavior from integrations or production capabilities that are not configured.
```
