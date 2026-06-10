# Product Requirements Document — Lotvue

## Product promise
Give a homeowner a clear, address-specific ADU feasibility report in minutes, with enough confidence to decide whether to pursue architects, contractors, financing, or permits.

## ICP
- Homeowners in ADU-permissive cities with spare yard/garage space.
- Household income sufficient for $75K–$300K construction consideration.
- Motivated by rental income, multigenerational housing, aging parents, adult children, or property value.
- Low tolerance for zoning research and high fear of wasting money.

## Jobs-to-be-done
1. When I am considering an ADU, I want to know whether my lot qualifies so I can avoid wasting thousands.
2. When a contractor/realtor mentions ADU potential, I want an independent quick read before I commit.
3. When I have a buildable lot, I want the next steps, likely cost, and likely rental upside.

## MVP scope
### Must-have
- Address intake with city coverage gate.
- Parcel lookup and normalized property summary.
- Zoning district and ADU rule lookup for supported cities.
- Setback/lot-coverage calculations with visible assumptions.
- ADU type eligibility matrix.
- Buildability verdict: Green / Yellow / Red with confidence.
- Cost and rental estimate range.
- PDF/shareable report.
- Human review queue for uncertain cases.
- Checkout for $149 report.

### Should-have
- Map mockup with approximate buildable envelope.
- Contractor lead opt-in.
- “Ask a planner” paid add-on.
- Report revision notes and homeowner Q&A.

### Not in MVP
- Fully automated nationwide zoning engine.
- Permit submission.
- Contractor bidding marketplace.
- Financing underwriting.

## Data model
- `User`: contact, consent flags, role.
- `Address`: raw input, geocode, jurisdiction, parcel id.
- `Parcel`: lot size, geometry, structures, assessed use, owner-occupied inference.
- `Jurisdiction`: city/county/state, rule source URLs, effective dates.
- `ZoningRule`: district, ADU types, setbacks, lot coverage, height, parking, owner occupancy, exceptions.
- `FeasibilityRun`: inputs, rule version, calculations, confidence, reviewer, status.
- `Report`: verdict, constraints, recommendations, PDF URL, payment id.
- `Lead`: contractor category, homeowner opt-in, property readiness, payout status.

## Success metrics
- ≥5% visitor-to-paid-report conversion in supported local campaigns.
- First 20 reports sold before full automation.
- Report delivery under 24 hours during concierge phase; under 10 minutes when automated.
- <5% material correction rate after customer review.
- ≥25% of buildable reports opt into contractor referral.
- ≥$25 blended lead revenue per paid report by month 6.

## Pricing
- Free: ADU feasibility quiz / coverage check.
- Frontend: $149 standard report; test $99–$299 by city and urgency.
- Add-on: $99 human planner review.
- Continuity: $20/month zoning-change and project tracker.
- B2B: $50 qualified contractor lead; white-label pricing for real estate/listing partners.
