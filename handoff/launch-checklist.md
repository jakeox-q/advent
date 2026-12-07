# Launch checklist (Advent Games)

Updated 3 December 2026. Owner in brackets.

## Before switching the domain
- [ ] Fresh product re-import, created oldest first so "Date, new to old" is right (Ben)
- [ ] Full order history imported (only 13 sample AS- orders, tagged `migration-test`, are in so far), then spot-check a customer login shows their past orders (Ben, then Jake)
- [ ] Pre-release games held as preorders until their street date: release date rule in the sync, and Namiji / Braided Skies set to 4 Dec now (Ben, see ben-questions.md item 2). Until that's live, Dean holds any orders for them.
- [ ] Archive the 8 Shopify test orders in Starshipit (Orders > select all > Actions > Archive (will not re-import)): #1072, #1066, #1065, #1064, #1063, #1062-2, #1053-3, #1052-2 (Jake, check with Ben first)
- [ ] Decide what happens to the middleware test orders in Shopify (#1059 to #1072, tagged `middleware-test-orders`) so they don't sit in Dean's order list (Ben / Dean)

## Launch
- [ ] DNS: point adventgames.com.au and www to Shopify, add both in Settings > Domains, set www.adventgames.com.au as primary (Ben)
- [ ] Remove the storefront password: Online Store > Preferences (Jake / Dean)
- [ ] **m.adventgames.com.au (old AShop mobile site, indexed in Google):** Ben adds DNS `m` CNAME → `shops.myshopify.com`; we add m.adventgames.com.au in Shopify Settings > Domains set to redirect to the primary domain. Shopify then 301s every m. URL to the same path on www, where Sophie's old-URL redirects take over. Check a few indexed m. URLs end on the right page; if AShop's mobile paths differ from desktop, add redirects for those patterns.
- [ ] Redirects from the old site (pages and old images) (Sophie)
- [ ] Quick check on the live domain: home, a collection with filters, a product, search dropdown, cart, checkout to the payment step, account login

## Straight after launch
- [ ] **Google & YouTube app** (Jake, with store owner approval if asked):
  1. Install Google & YouTube from the Shopify App Store
  2. Connect Google with the account that has Merchant Center 5880970487 (data@qagency login)
  3. Choose that **existing** Merchant Center, not "create new"
  4. It should confirm www.adventgames.com.au as verified and claimed (the old site's `google-site-verification` tag is in the theme head, PATCH 47)
  5. Skip Google Ads / Performance Max unless Dean wants paid ads
  6. Expect a few days of Google product review; first-sync warnings (barcodes, stock states) are normal
- [ ] Google Search Console: submit https://www.adventgames.com.au/sitemap.xml
- [ ] Analytics: confirm GA4 is recording on the new site (old site used G-40LCY8L6ZM)
- [ ] Meeplewatch: send them the feed URL, https://www.adventgames.com.au/collections/all?view=feed&page=1 (works once the password is off)
- [ ] Starshipit: Dean prints his first real label and checks the tracking lands on the Shopify order and Shopify's shipping email goes out
- [ ] Google Business Profile: Dean finishes setup (skip the Merchant Center "verify your website" step), sends us the "Ask for reviews" link, we add a "Leave us a Google review" button next to the Facebook reviews

## Apps and trials
- [ ] Starshipit: 30-day trial from 1 Dec; Dean picks a plan (Starter is cheapest at his volume) (Dean)
- [ ] ShipTuner (the $10 metro rate): check the trial end and plan (Dean)
- [ ] Searchanise: trial only, not being used. **After launch:** uninstall it and delete the "Advent build (Searchanise test)" theme #161269940416 so Dean isn't charged (Jake approved 3 Dec)

## After launch (tracked, not blocking)
- [ ] Ben's sync tags `new-arrival`, `new-preorder`, `coming-soon`; then we switch Just Arrived / New to Preorder / Coming Soon to them (they use the old AShop categories until then)
- [ ] Release dates: middleware holds embargoed games as preorders until the street date and clears the ETA on arrival (Ben)
- [ ] BugHerd items tagged `post-launch`, incl. #49 awards row, #37 award families, #15 rank sort, #21 game type
