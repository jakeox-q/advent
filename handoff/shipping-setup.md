# Shipping setup (30 November 2026)

## What Dean wants (CMS call, 26 November)
- Flat rates as now: $10 Sydney Metro, Gosford and Wollongong; $15 rest of Australia; free over $300; free Tuesday-night pickup in Chatswood.
- Orders handled in Shopify's own Orders screen, not a separate order system.
- After packing, enter each box's dimensions and weight against the order in Shopify, get the eParcel label, and have the tracking number land on the Shopify order automatically.

## His eParcel account (read from the portal, nothing changed)
- Location used: **SW2** (Dean's pickup address in Hornsby Heights). Merchant ID, contract ID and charge account are in the eParcel portal (kept out of this public repo), contract runs to 30 June 2027. A second location (33NPU, "Advent Games") exists but isn't the one he uses.
- Services: Parcel Post + Signature (3D55) and Express Post + Signature (3J55), both charged on cubic weight (factor 250), so box dimensions affect the price. International products are also on the contract.
- Lodgement: Macquarie Park Business Hub; the driver collects with a printed Order Summary.
- Saved carton types (cm): Large Rectangle 44x29x29, Large Square 34x34x17, Rectangular 33x23x15, Large 30x30x22, Square 29x29x14, small square 20x20x10.
- Volume: 1 to 27 consignments a day in late November (about 13 to 14 dollars each ex GST), so roughly 300 to 450 labels a month.
- The API key is not in this portal. It comes from the Australia Post Developer Centre.

## Store today
- Development store, no paid plan chosen yet.
- Australia rates are placeholders: Standard $11 (free over $100), Express $15.
- Carrier accounts: Shopify can connect Australia Post, but only MyPost Business accounts, not eParcel.
- Local delivery and pickup are off. One location, "Shop location".
- Taxes: "Not collecting" for Australia, so checkout adds no GST.

## Recommendation
1. **Labels and tracking:** Starshipit connected to the eParcel contract (SW2). Dean ships from the Shopify order (Apps > Starshipit Print Labels, or bulk from the order list), picks one of his carton sizes or types the box dimensions and weight, prints the label, and Starshipit writes the tracking back so Shopify marks the order fulfilled and sends its own shipping email. The end-of-day manifest moves to Starshipit. Alternatives that say they support eParcel inside Shopify: PluginHive Australia Post Ship, SellerDash.
2. **Checkout rates:** native Shopify flat rates, not live eParcel rates. Live rates would charge customers his per-parcel cost instead of his flat prices, need dimensions on every product, and need Shopify's paid calculated-shipping feature.
3. **The $10 postcode zone:** two native rates ($10 and $15) plus a rate-hiding app that shows the $10 rate only for postcodes 1000-1935, 2000-2263, 2500-2532, 2555-2574, 2740-2786 and 2890-2897 (from the old site), and hides the $15 rate there. Ironbark Checkout Rules, ShipTuner and Courier Logic say they do this without calculated shipping.

## Done in the store (30 November 2026, via the admin)
- Australia market: "Standard" renamed "Standard shipping", now $15, free on orders of $300 and up (3 to 5 business days shown).
- "Express" ($15, 1 to 2 days) set to Inactive, not deleted, until Dean confirms whether he offers Express Post.
- Added "Local pickup: Chatswood, Tuesday night" (free) and "Order additions (add to an existing order)" (free), the option the Help page tells customers to pick.
- Not yet: the $10 Sydney Metro, Gosford & Wollongong rate. Adding it before a postcode app is installed would show $10 to everyone.

## GST
- Prices already include tax (Taxes and duties > "Include sales tax in product price and shipping rate" is on), so customers pay the same either way.
- Australia is "Not collecting", so Shopify treats GST as 0%: checkout, order records and invoices show no GST component and reports have nothing for Dean's BAS.
- Dean is GST registered (ABN 76 649 386 212, registered from 7 January 2016, ABN Lookup). Fix: collect GST for Australia with his ABN, and turn on tax on shipping.

## Australia Post API key
- Register at https://developers.auspost.com.au/apis/st-registration. The Developer Centre signs in with a MyPost account (Australia Post ID), which is separate from the eParcel portal login.
- During registration, choose the eParcel account option and enter the SW2 charge account number (in the eParcel portal). Australia Post checks eligibility, then emails the key and secret.
- 30 Nov: GST collection for Australia turned on with ABN 76 649 386 212, and "Charge sales tax on shipping" turned on. Prices are unchanged (Wingspan still $93.95); the GST component is now recorded. Checkout not yet test-run to see the "including GST" line.

## Evening of 30 November 2026
- Store location "Shop location" now has the eParcel SW2 pickup address (Hornsby Heights).
- Added "Sydney Metro, Gosford & Wollongong", $10, free from $300, 3 to 5 business days, set to **Inactive**. Switch it on only once the postcode app hides it outside the metro postcodes (and hides Standard shipping inside them).
- Product weights: a sample of 100 variants had 82 with a weight and 18 at 0. Labels start from the product weight, and Dean can change the weight on each shipment when he prints. Ben's fresh import may change this.
- Shipping confirmation email is Shopify's standard template, which includes the tracking number and a "Track your shipment" link. No change needed.
- **Blocked: app installs.** Shopify asks for identity verification before any third-party app can be installed on this development store ("you or the owner of the organisation that owns the store needs to verify their identity"). Jake (or the Q Agency organisation owner) has to do that in the admin before Courier Logic or Starshipit can be installed.

## Costs for Dean
- Courier Logic: Postcode Rules: US$5 a month, free trial (Shopify App Store, 30 Nov 2026). Alternative: ShipTuner, US$4.99 a month.
- Starshipit (pricing page, 1 Dec 2026, AUD, GST not stated): Starter $50/month monthly or $45/month yearly for 100 labels, then 15c a label; Starter Plus $140 ($126 yearly) for 500; Professional $200 ($180) for 1,000. At 300 to 450 labels a month, Starter plus extras is cheapest: about $80 to $103 a month ($75 to $98 yearly). Starter Plus only wins above about 700 labels a month. Starter includes tracking writeback, bulk printing, manifests and basic branded tracking (3 automation rules). 30-day free trial, no card up front.
- Shopify plan: still a development store. This setup needs no calculated shipping, so any paid plan works.

## Other launch flags found
- Store contact email is ben@qagency.com.au, so customer notifications would come from Ben. Change it to an Advent address (and verify the sending domain) before launch.
- Store time zone is EST (US Eastern), not Sydney. Order times, reports and any scheduled jobs use it. Check with Ben before changing, since his order imports may depend on it.

## 1 December 2026: Starshipit set up (Dean's account, 30-day trial)
- Profile / pickup address: Dean's details were filled in by Dean; country set to Australia.
- Packages: Dean's six cartons added (default weight 1 kg each, edit per shipment): Large Rectangle 44x29x29, Large Square 34x34x17, Rectangular 33x23x15, Large 30x30x22, Square 29x29x14, Small Square 20x20x10. Starshipit's own "Package" 10x5x1 is still the default; Dean will often type his own dimensions anyway (he cuts boxes down about half the time).
- Customer notifications: all Starshipit emails and SMS are off, so customers only get Shopify's shipping email with tracking.
- Shopify integration: Enhanced version chosen, shop name entered. **Not authorised yet**: Authorize grants Starshipit access to the store's orders, so it waits for Jake's OK. After authorising: Lookup the fulfilment location, set Delivery Options to Disable (checkout uses Shopify's flat rates), status to import Open, then test.
- Courier: Australia Post eParcel row is there, waiting for the API key (Australia Post said a few days).

## MyPost Business native option (Dean asked)
- Shopify links natively with Australia Post **MyPost Business** (not eParcel): Settings > Shipping and delivery > Carrier accounts > Australia Post, with a token from the MyPost Business portal (eCommerce partners > Shopify). Labels are bought in the Shopify admin at his MyPost Business rates, and tracking syncs to the order. No app and no extra subscription; available on Basic and Grow (Shopify changelog, Feb 2026). Sources: https://changelog.shopify.com/posts/australia-post-account-linking-available-on-grow-and-basic-plans and https://auspost.com.au/business/ecommerce/integrate-your-shipping/shopify
- If Dean moves to MyPost Business, Starshipit isn't needed. eParcel has no native Shopify link, which is why Starshipit was recommended. Dean will compare rates in the new year.
- 1 Dec (after the transfer): Starshipit authorised with Shopify (Enhanced integration) and the connection test passed. It imports Paid and Partially Refunded orders only, so unpaid bank-transfer orders wait until Dean marks them paid. Shipping delivery method only, all locations, real-time webhooks on, delivery options at checkout off, tracking writeback on (default). Still waiting: eParcel API key.

## 2 December 2026: postcode app tested, not usable as is
- "Courier Logic: Postcode Rules" (shows in the admin as "Postcode Shipping Rules", The Trained Monkey) is installed and its subscription approved (14-day trial).
- How it works: you upload a "rural" postcode list and tick methods. At a listed postcode only the ticked methods show; everywhere else only the unticked ones show. Method names must match exactly.
- Problem 1: its tick list only offers "Standard", "Express" and "Standard international", not the store's real rates (Standard shipping, Sydney Metro, Local pickup, Order additions). Test: ticked "Standard" and listed 2000, and checkout at 2000 then showed no rates at all ("cannot be shipped"). Reverted straight away (0 postcodes, nothing ticked) and checked: 2000 shows all three rates again.
- Problem 2: even with the right names, a rate is either metro-only or non-metro-only, so pickup and Order additions would need duplicate rates to show everywhere.
- Shipping settings also flag Flow as incompatible with Markets and Starshipit as possibly needing updated data access (Starshipit's checkout rates are off, so no effect at checkout).
- The $10 Sydney Metro rate stays Inactive. Everyone currently gets $15 Standard (free from $300), pickup and Order additions.

## 2 December 2026: $10 metro rate live with ShipTuner
- Installed **ShipTuner - Ship by Postcode** (SHOP IT, Lindfield NSW), Standard plan US$4.99 every 30 days, 7-day free trial ending 9 December. Built for Shopify Markets and reads the store's real rate names.
- Regions (ShipTuner > Country/Regions > Australia): custom coverage "Sydney Metro, Gosford & Wollongong" = 1000-1935, 2000-2263, 2500-2532, 2555-2574, 2740-2786, 2890-2897. Fallback coverage "Rest of Australia" = everything else.
- Rule (ShipTuner > Rules > Australia, Active): metro shows Local pickup, Order additions and Sydney Metro ($10); rest of Australia shows Local pickup, Order additions and Standard shipping ($15). Same options in both price ranges (0 to $100, above $100). Free shipping from $300 stays on the Shopify rates themselves.
- Gotchas: the first range's $100 maximum must be typed in (the grey 100.00 is only a placeholder), or the rule silently doesn't save. App Status must be On (ShipTuner > Settings: "Enable shipping rules"). If none of the selected rates apply to a shipment, Shopify's original rates show.
- "Sydney Metro, Gosford & Wollongong" ($10, free from $300) set to **Active** in Markets > Australia > Shipping.
- Checkout tests (Wingspan, no order placed): 2000, 2010, 2263, 2500 (Wollongong), 2250 (Gosford) show $10 + pickup + additions only; 2264, 2800 (Orange), 3000 (Melbourne, VIC) show $15 + pickup + additions only; 2 x Wingspan ($187.90) at 2000 also correct.
- Edge case: a mismatched address (postcode 3000 with state NSW) showed both $10 and $15. Real Melbourne addresses with VIC are correct.
- Removed the old "Postcode Shipping Rules" app (uninstalled within its trial, so no charge). 2000 and 3000 rechecked afterwards and still correct.
- Dean: ShipTuner bills US$4.99 a month from 9 December unless uninstalled.

## 2 December 2026: Order additions shipping option switched off
- Ben's middleware handles order additions with a coupon code: an order with a preorder or supplier item gets an emailed code, which handles the addition at checkout and stops working once the original order is fulfilled. The free "Order additions (add to an existing order)" shipping rate could be picked by anyone, and checkout has no field for the original order number, so it's now **Inactive** (Markets > Australia > Shipping), not deleted.
- Checkout rechecked: 2000 shows Local pickup + Sydney Metro ($10); 3000 (VIC) shows Local pickup + Standard shipping ($15). ShipTuner's rule still lists Order additions, which is harmless while the rate is inactive.
- Note: the Markets shipping list sometimes showed Sydney Metro as "Inactive" when it was live (stale view). Reload the page before saving there, or a save could switch it off.
- Help page FAQ ("Can I add items to an order that hasn't shipped?") and the live shipping policy ("Adding to an order") now describe the emailed code instead of the shipping option.

## 3 December 2026: eParcel API connected in Starshipit
- Jake entered the eParcel account number, API key and secret (Settings > Couriers > Australia Post). Lookup filled MLID SW2 and increment 3400000; settings saved. Credentials are not stored anywhere in this repo.
- "Test to ensure it works" returned "The request failed authentication", but Lookup and "Load products from AusPost" both succeeded with the same credentials, so the key works. Starshipit's guide verifies by printing a label for a test order.
- Product codes loaded: domestic 3D55 Parcel Post + Signature and 3J55 Express Post + Signature; international PTI7, PTI8, ECM8, ECD8. Domestic default changed from 3J55 (Express) to **3D55 Parcel Post + Signature** (Jake's call); PTI8 stays the international default (no international market anyway).
- Checked with a manual test order (closed without saving, no label printed): Starshipit fetched live eParcel prices for a 29x29x14 1 kg parcel to 2077, Parcel Post + Signature $8.18 (pre-selected) and Express Post + Signature $8.49, so the API and contract work end to end.
- Other Australia Post settings as they are: manifests are manual ("manifested once at the end of the day" off), Starshipit tracking emails off (Shopify sends its own), Safe Drop and First Time Delivery on, Authority To Leave off.
- **To do (Jake/Dean):** archive the 8 Shopify test orders sitting in Starshipit's New tab (#1072 Ben's pickup test, #1066, #1065, #1064, #1063, #1062-2, #1053-3, #1052-2: Orders, select all, Actions > Archive (will not re-import)) so no labels get printed for them. Starshipit's placeholder "Package" 10x5x1 is still the default box; Dean picks a carton or types dimensions per parcel.
- First real order: print the label from Starshipit and check the tracking number lands on the Shopify order and Shopify's shipping email goes out.
