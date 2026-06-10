# CEO Review — Lotvue

## Brutal read
This is a strong idea, but only if we resist the fake-easy version. “AI tells you if your lot qualifies” sounds simple; zoning reality is a swamp. The business wins by being narrow, accurate, and trusted—not by hallucinating a national ADU answer machine.

## Premise challenge
The pain is real: $5K architect opinions and weeks of confusing research before a $100K+ decision. The willingness to pay should exist. The dangerous assumption is that homeowners will trust a lightweight SaaS verdict. Trust must come from visible sources, local specificity, conservative confidence, and human review.

## Wedge decision
Use the $149 address-specific report as the wedge. Do not build the marketplace first. Do not build nationwide first. Pick 3 high-demand ADU cities, manually produce first reports, and treat every edge case as product discovery.

## ICP decision
Target motivated owner-occupants, not casual real-estate browsers. The best buyer has a concrete property and a near-term reason: rental income, family housing, sale/listing, or contractor conversation.

## GTM critique
Community distribution is promising but fragile. Facebook group spam will backfire. The better play is education-first local content plus transparent sample reports. Bottom-of-funnel YouTube is underused here because homeowners want to see the exact workflow: address → parcel → setbacks → verdict.

## Economics critique
$149 works if report delivery is semi-automated or if contractor leads subsidize manual review. Concierge reports will be labor-heavy, but that is acceptable for validation. Contractor leads must be opt-in and high-quality or they will erode trust.

## Moat critique
No moat in “AI + zoning docs.” Moat comes from city modules, corrected edge cases, source provenance, local partner relationships, and the report format that homeowners actually understand.

## Architecture critique
The architecture must be deterministic around rule checks. LLMs can parse, summarize, and explain, but they cannot be the authority. Every customer-facing verdict needs a rule version, source citation, assumptions, confidence score, and human escalation path.

## Observability critique
This product needs auditability from day one. Track rule version, parcel source, calculation trace, reviewer notes, customer correction, refund, and whether the homeowner took a next step. If we cannot inspect wrong answers, we cannot scale safely.

## Improvements made after review
- Narrowed launch to 3 supported cities.
- Added human review and confidence scoring to MVP.
- Made AI/model strategy subordinate to deterministic rules.
- Added explicit kill criteria around correction rate and paid demand.
- Added channel plan weighted toward city-specific bottom-of-funnel content.
- Added trust/provenance requirements to PRD and architecture.

## Final call
Proceed to validation. This is not a “ship a chatbot” project; it is a high-trust local data product. If 20 homeowners pay for concierge reports and corrections stay low, build the city-module engine. If not, kill before building the marketplace fantasy.
