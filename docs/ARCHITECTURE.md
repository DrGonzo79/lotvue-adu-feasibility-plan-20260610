# Architecture — Lotvue

## Architecture principles
1. Accuracy before automation.
2. Rule provenance must be visible and versioned.
3. Every verdict needs a confidence score and human-review fallback.
4. Start with three cities; design for jurisdiction modules.

## System components
- Web app: Next.js or simple React app for address intake, payment, and report viewing.
- API: FastAPI/Node service for geocoding, parcel lookup, zoning lookup, calculations, and report generation.
- Database: Postgres + PostGIS for parcel geometry, zoning districts, and report records.
- Object storage: generated PDFs, map images, source snapshots.
- Worker queue: report generation, map rendering, manual review tasks.
- Admin console: rule management, exception notes, report review, customer support.
- Observability: verdict audit logs, rule version IDs, calculation traces, reviewer decisions.

## Data sources
- Parcel geometry: Regrid or county GIS open data.
- Maps/measurements: Google Maps/Mapbox for approximate measurement and imagery context.
- Zoning boundaries: city GIS portals, municipal zoning APIs where available, manually normalized rule tables.
- Costs: city-level construction cost assumptions, ADU type multipliers, contingency ranges.
- Rent: rental comps from public/partner datasets, manually reviewed ranges in MVP.

## AI/model strategy
AI is a copilot, not the source of truth.
- Use LLMs to parse zoning documents into draft structured rules.
- Require human review before rules become active.
- Use retrieval over jurisdiction-specific rule sources for customer-facing explanations.
- Use deterministic geometry/rule checks for verdicts.
- Use LLMs to generate readable report explanations from calculation traces.
- Block high-confidence claims unless backed by active rule version + source URL + calculation trace.

## MVP technical path
1. Create jurisdiction config format: setbacks, max size, lot coverage, parking, ADU types, exceptions.
2. Build manual report template in markdown/PDF.
3. Implement address → parcel → zoning district lookup for first city.
4. Add calculation engine and confidence scoring.
5. Add Stripe checkout and customer report portal.
6. Add admin review workflow before every report is released.

## Observability and risk controls
- Store every input, rule source, rule version, and calculation output.
- Add “not legal advice / planning confirmation required” language.
- Flag cases with overlays, missing parcel geometry, historic districts, hillside/fire zones, HOA ambiguity, easements, or multifamily edge cases.
- Track false positives, false negatives, refunds, and customer corrections by jurisdiction.
