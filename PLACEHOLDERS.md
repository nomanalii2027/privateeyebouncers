# Placeholders Requiring Owner Confirmation

Per the anti-slop and no-invented-facts standard, unverified numbers, claims, and unconfirmed specifics that previously appeared across the site have been hidden or removed rather than shipped as fabricated content. Fill in verified details below if you want them restored.

## 1. Hidden Stats Bar (`.peb-stats-bar` — currently `hidden` in `index.html` and `wp_posts` ID 34)
- `[METRIC_EVENTS_SECURED]`: Previously displayed as `150+ Mega Events Secured (PSL, Concerts & Festivals)`. Provide the verified event count.
- `[METRIC_CELEBRITIES_PROTECTED]`: Previously displayed as `50+ Celebrities & Sports Icons (Close Protection Detail)`. Provide the verified total count (or use the exact count of listed VIPs).
- `[METRIC_BOUNCERS_ROSTER]`: Previously displayed as `500+ Elite Trained Bouncers`. Provide the verified active personnel count.
- `[METRIC_INCIDENT_RATE]`: Previously displayed as `100% Incident-Free Record`. Confirm whether you want a verified safety record statement or prefer to keep this slot removed.

## 2. Personnel & Policy Specifics (removed from Overview & Standards)
- `[PERSONNEL_HEIGHT_BENCHMARK]`: Previously displayed as `6'2"+ benchmarks`. Confirm actual minimum height/physical requirement if used in hiring.
- `[CONFIDENTIALITY_NDA_POLICY]`: Previously displayed as `NDA backed`. Confirm whether written NDAs are standard for VIP bookings.
- `[TRAINING_CREDENTIALS]`: Previously displayed as `martial defense, crowd psychodynamics`. Provide verified training curriculum or certification names if applicable.
- `[RESPONSE_SLA]`: Previously displayed on Contact Us as `respond within 2 hours`. Confirm actual operations desk response-time SLA before displaying.

## 3. Unverified Venue & Hardware Claims (removed from Hero & Equipment page)
- `[VERIFIED_VENUE_CCTC]`: Previously displayed as `CCTC` in Hero Tagline 2 (`PNCA` and `Islamabad Eat` are verified by photos and the company profile PDF; confirm `CCTC` full name and event date if it should be listed).
- `[HARDWARE_BRAND_AND_SPECS]`: Previously displayed as `Garrett`, `Military-Grade Walkie-Talkie Radios`, `Live Event CCTV Command Van`, `6 to 18 pinpoint detection zones`, `40-60 patrons per minute`, `10 to 100+ units`, and `5-10 km clear range`. Provide exact verified hardware brands/models, unit counts, and technical specs if you want them shown.

## 4. Optional Trust Details (not currently shown)
- `[YEARS_IN_OPERATION]`: Founding year or years operating in Islamabad/Pakistan.
- `[SECURITY_LICENSE_REG]`: Company registration or security licensing number, if public.
- `[CLIENT_TESTIMONIALS]`: Verified client quotes with attribution (name, event/organization, date).

## 5. Contact Block & Team Page Placeholders (added in Phase 4)
- `[OPERATIONS_EMAIL]`: Official operations email for the sitewide Contact block (hidden until supplied).
- `[TEAM_PAGE_CONTENT]` (`team.html`, `team/index.html`, WordPress post ID `42` — **DO NOT deploy or link live until filled and consent is obtained**):
  - **Leadership**: Real names, designations (`CEO`, `IT Head`), and `600x600` square photos (`./wp-content/uploads/team/<name-slug>.jpg`).
  - **Supervisors**: Real names, designations, and `600x600` square photos.
  - **Bouncers Team**: Real names, designations, and `600x600` square photos.
  - **Consent**: Obtain written consent from each team member before publishing their name and photo.

## 6. JSON-LD `LocalBusiness` Optional Fields (Hero v2)
- `[JSONLD_STREET_ADDRESS]`: Physical office street address and postal code in Islamabad/Rawalpindi (omitted from JSON-LD until confirmed).
- `[JSONLD_OPENING_HOURS]`: Formal `openingHoursSpecification` (omitted until confirmed; page states 24/7 operations).
- `[JSONLD_PRICE_RANGE]`: `priceRange` (omitted).
- `[JSONLD_REVIEWS_RATING]`: `aggregateRating` / `review` (omitted; no unverified ratings).

## 7. Hero v3 CEO Message & Gallery Captions
- `[CEO_NAME_AND_PHOTO]`: Real name and portrait photo (`4:5`, `wp-content/uploads/team/<slug>.jpg`) for the Chief Executive Officer in the Home CEO Message section (`team.html` currently holds `Name` / `CE`). **In Stage B, keep `.peb-ceo-section` hidden with `.is-pending` until real name, photo, and approval are supplied.**
- `[CEO_MESSAGE_DRAFT]`: **DRAFT - needs CEO approval**:
  "Our job is simple. We keep you, your guests and your event safe. We plan each job with you before the day. Our guards stay calm, respectful and alert from the first guest to the last. We work in Islamabad, Rawalpindi and across Pakistan, at concerts, stage events, hotel and gala events, and for personal protection of public figures. Thank you for trusting us with your safety."
- `[GALLERY_CAPTIONS_CONFIRMED]`: All 6 captions in `#pebEditorialGallery` ("Our teams at work") use verified `AGENTS.md` titles and plain descriptions of what is visible (`PNCA Live Concert Squad`, `Stage Close Protection`, `Concert Barrier Watch`, `Hotel Ballroom Detail`, `Entry Screening Lanes`, `Red Carpet Cordon`). Confirm or refine any venue/event details if needed.
