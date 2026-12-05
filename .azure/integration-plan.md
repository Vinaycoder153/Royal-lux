# Integration Plan

**Status:** Partially Integrated - Local Frontends Ready
**Source:** `.azure/project-plan.md`

## Scaffolded Workspaces

| Workspace | Status | Validation |
|-----------|--------|------------|
| `packages/contracts` | Built | `tsc` |
| `services/fresh-meat-commerce-storefront` | Built | `tsc -b` + Vite production bundle |
| `services/fresh-meat-commerce-admin` | Built | `tsc -b` + Vite production bundle |
| `services/fresh-meat-commerce-api` | Built | `tsc` |

## Current Blockers

- Azure Functions Core Tools (`func`) is not installed or unavailable on `PATH`.
- PostgreSQL and Azurite emulators are not running; Docker readiness was not confirmed.
- No live API process is listening on `http://localhost:7071`.
- Frontend mock API seams remain in use until the Functions runtime and database are available.

## Integration Tasks

1. Create PostgreSQL migrations and seed data for locations, products, variants, stock, lots, and orders.
2. Replace storefront mock API wiring in `services/fresh-meat-commerce-storefront/src/api/index.ts` with the live Functions client.
3. Replace admin mock data with live inventory and lot API calls.
4. Wire the storefront and admin Vite development servers to the Functions API.
5. Add route coverage for the 16 endpoints declared in the project plan.
6. Run startup, health, catalog, cart, order, and admin smoke checks.

## Database Mapping

- `location` -> locations
- `product` -> products
- `variant` -> product_variants
- `inventory` -> inventory balances
- `lot` -> product_lots
- `order` -> orders
- `orderLine` -> order_lines
- `inventoryMovement` -> inventory_movements

## Local Dependencies

- PostgreSQL on port `5432`
- Azurite on ports `10000`-`10002`
- Functions API on port `7071`
- Storefront Vite server
- Admin Vite server
