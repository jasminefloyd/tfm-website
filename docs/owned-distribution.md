# Digital Factory: owned distribution launch

## Review/merge and deployment
1. Review the changes and Vercel preview of this branch. Run `npm ci`, `npm run build`, `node --test tests/distro.test.js`, and `node tests/foundry-calculator.cjs`.
2. Deploy the approved main branch through the existing Vercel project. The two new static entry points are `/digital-factory/home-daycare-tax-kit/` and `/digital-factory/ai-agent-release-kit/`; both are linked in the existing catalog. Existing Maker Margin and Rental Property routes remain intact.
3. On production verify HTTP 200, canonical URLs, mobile viewport, free worksheet/checklist downloads and Gumroad target/price from the public listing. The demo example is fictional and no live transaction is needed.
4. Connect an existing consent-managed GA4/GTM property if available. The repository did not contain an existing GA4 or GTM identifier. Do not hardcode a guessed measurement ID. The new JavaScript pushes four named events to `window.dataLayer`: `tool_start`, `tool_complete`, `sample_download`, `gumroad_outbound_click`. Create matching GA4 event tags with product_id, utm_source, utm_medium, utm_campaign, utm_content; no calculation values, entered choices or identifiers. Do not separately send the same events from gtag and GTM. Use GTM preview on staging and verify DebugView for non-QA test events. Use an isolated test property or mark QA traffic and exclude it in reporting. The `utm_source=qa` or `qa=1` query suppresses these local events; this is not a substitute for analytics-property filters.
5. Submit `https://www.floydmethod.com/sitemap.xml` to the correct Search Console property; inspect the two URLs and request indexing. A submitted URL does not guarantee indexing.
6. Confirm Gumroad view, checkout and order reports independently of outbound clicks. Only launch outreach after production and attribution checks. Preserve direct checkout links and current prices. Do not enable Discover.
7. Monitor seven days from verified launch. Compare relevant visits, tool completions, checkout clicks, verified orders and revenue, not impressions alone.

## Acceptance checks and limitations
- Unit tests cover full-year shared example (11.42%), part-year (20%), mixed and exclusive use, zero usage, invalid numerical inputs and the assessment's unverified-evidence semantics.
- Desktop 1440×1000 and mobile 390×844 browser smoke tests: navigation, local calculations, invalid input, reset, downloadable worksheet, five scenarios, unsafe selection feedback, restart, UTM retention, QA event suppression, responsive width, no JavaScript errors and existing tool routes.
- Actual IRS 2026 Form 8829 Part I supports the shared/exclusive math and availability-day denominator. Tool does not determine individual eligibility, income limits, expense method preference or actual deductions. Multiple homes or changing areas need a separate computation.
- All practice-agent decisions remain unverified until the user's actual system is tested; no certification claim.
- Product details and prices match the verified catalog as of Dec 26; no fictitious reviews or testimonials. The preview blocks are clearly labeled illustrative, not paid-workbook screenshots.
- GA4/GTM configuration and live production verification still required. No public campaign was launched in preparing this branch.
