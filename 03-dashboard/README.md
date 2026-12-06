# Concrete Kingz Collection Desk

Open `index.html` in a modern desktop browser. No server, account, installation or internet connection is required. Keep this directory inside `NFT PROJECT TRACKER` so the relative links resolve.

## Review workflow

1. Search or filter artwork. The rejected archive is hidden by default.
2. Click artwork to inspect the original, dimensions, transparency information, checksum and automated observations.
3. Record a visual status and notes, then save. Reviews live in this browser's local storage; source images and the audit are never changed.
4. Export reviews regularly. Import a previous export to restore or merge reviews by artwork ID. Matching IDs in the import replace the corresponding local entries. Invalid imports are rejected as a whole.

The Genesis crew, trait lab and field notes show production plans. The displayed supply is 404 Genesis editions plus 2,096 main-collection editions, totaling 2,500. Review approval is not mint approval, technical clearance, game implementation or deployment.

## Data contract

- `../04-audit/catalog.js`: `window.CK_CATALOG = [...]`. Each artwork has `id`, `name`, `path` relative to the project root, optional `preview` and `original` URLs relative to this dashboard, `category`, `width`, `height`, `alpha`, `sha256`, `issues` array and `excluded` boolean. Existing `status` values are not treated as user visual approvals. The inspection viewer uses `original` when available, otherwise the catalog preview; it labels the distinction explicitly. Original dimensions refer to the source, not the smaller preview.
- `../02-design-data/design-data.js`: `window.CK_ROSTER = [...]` and `window.CK_TRAITS = [...]`.
- Roster: `id`, `name`, `source` (project-relative artwork path), `editions: {rare, ultraRare, legendary}`, `styles` (array in rarity order or keyed by the same names), and optional `ability`.
- Traits: `id`, `name`, `slot`, `rarity`, `description`, `status`.
- Review export: `schemaVersion: 1`, `collection: "concrete-kingz-s01"`, `exportedAt`, `reviews: [{id,status,notes,updatedAt}]`. Status is `needs-review`, `needs-fix` or `approved`. Unknown IDs, duplicate IDs, invalid timestamps and invalid statuses are rejected.

If browser storage is blocked, reviews remain in memory for the current page session and a warning appears. Export before closing the tab. Moving the dashboard or changing browsers can change the storage origin; use export/import to transfer reviews. Newly regenerated catalogs should retain stable artwork IDs.
