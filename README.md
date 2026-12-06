<div align="center">
  <img src="docs/assets/royal-luxe-hero.svg" alt="Royal Luxe — premium fresh-food commerce" width="100%" />
  <br />
  <h1>ROYAL LUXE</h1>
  <h3>Freshness, delivered differently.</h3>
  <p><strong>A premium, meat-first quick-commerce experience for fresh cuts, seafood, everyday groceries and ready-to-cook favourites.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Project-Concept%20%2F%20MVP%20in%20development-123A2F?style=for-the-badge" alt="Project status" />
    <img src="https://img.shields.io/badge/Experience-3D%20%7C%20Responsive%20%7C%20Commerce-C6A56B?style=for-the-badge&labelColor=171916" alt="Experience" />
    <img src="https://img.shields.io/badge/Focus-Fresh%20Food%20%26%20Trust-A7B7A3?style=for-the-badge&labelColor=171916" alt="Focus" />
  </p>

  <p>
    <a href="#the-idea">The idea</a> ·
    <a href="#the-problem-worth-solving">The problem</a> ·
    <a href="#the-experience">The experience</a> ·
    <a href="#technology-direction">Technology</a> ·
    <a href="#roadmap">Roadmap</a>
  </p>
</div>

---

## The idea

**Royal Luxe is a proposed premium fresh-food marketplace built around a simple promise: make buying fresh food more convenient, more transparent and easier to customise.**

The experience brings fresh chicken, mutton, seafood, groceries, produce and ready-to-cook products into one carefully designed shopping journey. Its signature feature is a meat-first product experience where shoppers can choose supported cuts, weights and preparation preferences before adding an item to their basket.

Royal Luxe takes inspiration from the convenience of quick commerce and the presentation standards of premium food retail—while developing its own brand, interaction model and product experience.

> **Product principle:** luxury should make the experience clearer and more trustworthy, not make everyday shopping harder.

## The problem worth solving

Buying fresh food online involves more than finding a product and seeing a price. Customers may need to understand the cut, weight, preparation options, availability, handling information and delivery coverage before they feel comfortable ordering.

Many general-purpose shopping journeys are designed around standard packaged goods. A fresh-food specialist has an opportunity to make perishable products easier to understand and configure.

Royal Luxe is designed to explore that opportunity:

| Customer need | What Royal Luxe aims to provide |
|---|---|
| Find the right fresh-food product | Focused categories, useful search and curated collections |
| Choose the right meat configuration | Product-specific cut, weight and preparation options |
| Understand what is being purchased | Clear product details and administrator-managed batch information |
| Know whether an item can be delivered | Service-area and variant-level availability checks |
| Shop without friction | A clear basket, transparent order summary and guided checkout |
| Receive a consistent experience | Responsive design across desktop, tablet and mobile |

**The opportunity:** bring product choice, customisation and operational information together in one coherent fresh-food shopping experience.

These are product hypotheses to validate with real customers and fulfilment partners—not claims that every market or customer has the same problem.

## The experience

### 1. Discover

Explore fresh chicken, mutton, seafood, groceries, fruit and vegetables, and ready-to-cook collections. Search and category navigation help customers get to the right product quickly.

### 2. Customise

For products that support it, select a cut, weight and preparation preference. Each sellable configuration maps to a defined variant so that price and stock can be checked accurately.

### 3. Understand

View product descriptions, storage guidance and available batch or packing details entered by authorised operators. Only verified information should be displayed.

### 4. Order

Add configured products to the basket, review quantities and charges, choose an address and complete the MVP checkout using a clearly labelled test-payment flow.

### 5. Follow the order

Review order history and a status timeline. The MVP can use administrator-managed status updates; live driver location is a future integration, not an assumed capability.

## What makes it different

- **Meat-first commerce:** the product model gives cuts, weights and supported preparation preferences first-class treatment.
- **Variant-aware shopping:** product options, prices and stock are managed at the sellable-variant level.
- **Fresh-food information:** batch, packed-date, best-before and storage fields can be surfaced when supplied and verified by the operator.
- **Premium visual direction:** an editorial food-brand identity with selective 3D storytelling, not a distracting 3D-heavy catalogue.
- **Commerce that works:** interactions should connect to real application state and business rules, not just look clickable.

## Product scope

### Customer experience

- Home page and curated collections
- Location and service-area selection
- Product categories, search, filtering and sorting
- Product detail pages and image galleries
- Meat cut, weight and supported preparation selection
- Variant-aware cart and quantity controls
- Address selection and checkout flow
- Test or sandbox payment integration
- Order confirmation, history and status timeline

### Admin experience

- Product and category management
- Product variant and option configuration
- Product image management
- Variant-level stock management
- Batch and date information management
- Order review and status updates
- Basic operational dashboard

### MVP boundaries

The first release should stay deliberately focused: one configured service area, a curated demonstration catalogue, administrator-managed inventory, simulated delivery estimates and test payments. Multi-city fulfilment, live logistics, real payment settlement and advanced AI features belong in later phases after the core journey is reliable.

## A look at the intended visual experience

The visual language combines **royal emerald, warm ivory, restrained champagne accents, premium food photography and carefully staged 3D elements**. The 3D experience should create a memorable first impression while keeping product discovery and checkout lightweight.

### Recommended motion captures

When the application UI is implemented, record short, real screen captures and place them in `docs/media/`. These are the most useful README GIFs to create:

| Suggested asset | What the GIF should show | Recommended length |
|---|---|---:|
| `hero-3d-showcase.gif` | A slow orbit around the emerald delivery object, with a few floating ingredient elements and a subtle camera move | 5–7 sec |
| `meat-customiser.gif` | Select a meat product, switch cut/weight options, and show the chosen variant and price updating | 6–9 sec |
| `shopping-journey.gif` | Search → product detail → add to basket → quantity update → checkout summary | 8–12 sec |
| `admin-inventory.gif` | Update a variant's stock or batch details and show the saved state in the admin view | 6–9 sec |
| `mobile-experience.gif` | A short mobile walkthrough of category browsing, product selection and the cart | 6–8 sec |

**Capture guidance:** use real application interactions, not a fabricated prototype. Keep each GIF focused on one story, crop out browser clutter, use a consistent viewport, and avoid flashing or rapid camera movement. Prefer a compressed MP4/WebM for longer demos; use GIF for short loops. Aim for a modest file size (ideally under 5 MB per GIF) and provide a static poster image where possible.

Suggested media layout:

```text
docs/
├── assets/
│   └── royal-luxe-hero.svg
└── media/
    ├── hero-3d-showcase.gif
    ├── meat-customiser.gif
    ├── shopping-journey.gif
    ├── admin-inventory.gif
    └── mobile-experience.gif
```

Add the GIFs to the repository only after the relevant workflows exist and have been captured. Do not leave broken image references in the README.

## Technology direction

The planned stack is selected to support a responsive commerce interface, selective 3D storytelling and a maintainable backend. Exact versions and dependencies should be confirmed in the project lockfile.

| Layer | Planned technology | Responsibility |
|---|---|---|
| Web application | React, Vite, TypeScript | Responsive customer and admin interfaces |
| Styling | Tailwind CSS and reusable design tokens | Consistent visual system |
| 3D experience | Three.js, React Three Fiber, Drei | Interactive hero and selected product visuals |
| Motion | GSAP and/or Motion | Scroll storytelling and UI transitions |
| Application state | Zustand | Cart and client-side interaction state |
| Server data | TanStack Query | Fetching, caching and mutation state |
| Backend | Supabase | Authentication, database and file storage |
| Data | PostgreSQL | Products, variants, inventory and orders |
| Validation | Zod | Input and data-shape validation |
| Testing | Vitest, React Testing Library, Playwright | Unit, component and end-to-end checks |

Libraries should be added only when they solve a real need. Avoid loading multiple animation or component libraries that duplicate the same functionality.

## System at a glance

```mermaid
flowchart TD
    C[Customer] --> UI[Responsive React storefront]
    A[Administrator] --> AD[Protected admin dashboard]
    UI --> AUTH[Authentication and access control]
    AD --> AUTH
    UI --> API[Validated application operations]
    AD --> API
    API --> DB[(PostgreSQL / Supabase)]
    API --> ST[Product image storage]
    DB --> CAT[Products and variants]
    DB --> INV[Inventory and batches]
    DB --> ORD[Cart and orders]
    ORD --> TRACK[Order status timeline]
```

### Core data concepts

- **Product:** the customer-facing item, such as Chicken Breast.
- **Variant:** a sellable configuration, such as 500 g Boneless.
- **Inventory:** the available quantity for a specific variant and fulfilment location.
- **Batch:** traceability and date information associated with stock.
- **Cart item:** a selected variant, quantity and supported customisation.
- **Order item:** a purchase-time snapshot of product name, variant, quantity and price.

Keeping these concepts separate helps prevent incorrect stock handling, accidental cart merging and historical order details changing when a catalogue item is edited.

## Engineering principles

1. **Server-trusted pricing:** never trust a price supplied by the browser; revalidate prices and availability before order creation.
2. **Variant-level stock:** validate inventory for the exact selected SKU/configuration.
3. **Secure access:** enforce customer ownership and administrator permissions in backend policies and server-side operations, not only in the UI.
4. **Honest product information:** display batch, date, source and certification information only when it is provided and verified.
5. **Progressive 3D:** lazy-load 3D assets, respect reduced-motion settings and provide a useful static fallback for unsupported or low-powered devices.
6. **Mobile-first usability:** the core shopping journey must remain excellent when 3D is disabled.
7. **Test before claiming:** a feature is complete only after its expected interaction has been tested.

## Roadmap

The project is intended to grow in deliberate stages:

- [ ] **Foundation:** inspect the repository, confirm requirements and establish the architecture.
- [ ] **Royal visual system:** brand tokens, typography, responsive components and art direction.
- [ ] **3D storefront:** optimised hero scene, visual storytelling and graceful fallbacks.
- [ ] **Discovery:** homepage, categories, search and product listings.
- [ ] **Meat customisation:** variants, weights, supported options and clear pricing.
- [ ] **Shopping engine:** persistent cart, quantity controls and price/stock validation.
- [ ] **Backend:** authentication, database migrations, storage and access policies.
- [ ] **Checkout and orders:** test payment flow, order creation and order history.
- [ ] **Admin operations:** catalogue, inventory, batches and order-status management.
- [ ] **Quality and launch:** responsive, accessibility, security and performance testing.

Update this checklist as work is completed and verified. Do not mark planned features as finished prematurely.

## The future we are building toward

Once the core marketplace is validated, Royal Luxe could expand into a broader fresh-food commerce platform:

- **Recipe-to-basket:** turn a recipe into a pre-filled ingredient basket.
- **Conversational shopping:** help customers find products and build a basket using natural language.
- **Personalised collections:** useful recommendations based on consented shopping preferences.
- **Multilingual experience:** support English and regional languages such as Kannada and Hindi.
- **Multi-zone operations:** manage service areas, fulfilment locations and local stock.
- **Operational intelligence:** demand forecasting, stock alerts and expiry-aware inventory workflows.
- **Traceability experience:** provide appropriate product and batch information throughout the customer journey.
- **Logistics integrations:** connect to delivery partners and real-time tracking when operationally available.

The long-term ambition is not simply to sell more products online. It is to build a trusted digital layer between customers, fresh-food suppliers and local fulfilment operations.

## Getting started

> **Development note:** commands and environment variables below reflect the planned React + Vite + Supabase setup. Adjust them to match the actual repository configuration.

### Prerequisites

- Node.js LTS
- npm (or the package manager selected by the repository)
- A Supabase project for backend-connected development

### Install and run

```bash
# Clone your repository
git clone <YOUR_REPOSITORY_URL>
cd <YOUR_PROJECT_DIRECTORY>

# Install dependencies
npm install

# Start the local development server
npm run dev
```

### Environment configuration

Create a local `.env` file based on `.env.example`:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Only public client configuration belongs in frontend-exposed `VITE_` variables. **Never put a Supabase service-role key, payment secret or other private credential in a browser bundle.** Keep secrets in a trusted server-side environment or managed function secrets.

If the backend is not configured yet, use clearly labelled demo data and demo checkout. Do not imply that real payments, live delivery or production inventory are connected.

## Responsible product operations

Fresh meat, seafood and other perishable products require careful sourcing, hygienic handling, suitable storage and transport, accurate date/lot records and clear customer information. A software interface cannot substitute for those operational controls. Before any commercial launch, validate the relevant food-business licensing, food-safety, packaging, cold-chain, consumer-protection and payment requirements for the target market with qualified local professionals and the applicable authorities.

## Contributing

Contributions are welcome as the project becomes ready for collaboration. Before opening a pull request:

1. Describe the problem and intended change.
2. Keep UI components accessible and responsive.
3. Preserve server-side validation and access controls.
4. Add or update tests for changed behaviour.
5. Run the repository's lint, type-check, test and build scripts.
6. Include screenshots or a short capture for significant UI changes.

## Project status

Royal Luxe is a product concept and MVP build direction. The feature list and technology choices in this README describe the intended product; they should not be interpreted as proof that every feature or integration is already implemented. Update the status, screenshots, GIFs and checklist as working functionality is delivered.

---

<div align="center">
  <h3>ROYAL LUXE</h3>
  <p><em>Premium choices. Clear information. A fresher way to shop.</em></p>
  <sub>Designed as a fresh-food commerce experience with quality, convenience and trust at its centre.</sub>
</div>
