Hey Ben, here are the items from Dean's BugHerd round that touch the middleware or the import. Numbers are the BugHerd task numbers.

1. **Created dates and arrival dates (#3, #10, #29).** Every product (11,005) was created between 11:00 and 12:00 on 30 Nov, during the import, and Shopify won't let anyone backdate a created date. So "Date, new to old" is just the order the import ran in (Rome & Roll, Catapult Feud and Barenpark were created last, so they show first). Could the re-import create products oldest first, by Dean's original "date added", so the newest products are created last? Also, `advent.arrived_at` is 30 Nov 2026 (the import date) on 9,459 products, including out-of-stock ones like Barenpark. Can it hold the real date the item last came into stock, or stay empty? (For launch, Just Arrived, New to Preorder and Coming Soon use Dean's old AShop categories, 4554354, 4560837 and 4566077. That only stays current while those categories are kept up in AShop and synced, so it's a stopgap.)

   **Longer term, can the sync own these three flags?** For example:
   - `new-arrival`: added when stock arrives (set `arrived_at` to that date), removed after 30 days or when the item sells out.
   - `new-preorder`: added when a product first becomes a preorder, removed after 30 days or when it arrives.
   - `coming-soon`: on while the product is a preorder with an ETA, removed when stock arrives.

   Products created after launch will have real created dates, which helps for new listings. Once the tags are right we'll point the collections back at them. (If the middleware can't run a daily job for the 30-day windows, Shopify Flow can, as long as the dates are right.)

2. **Preorders before release date (#4).** Namiji and Braided Skies (street date 4 Dec) came through as `in_stock` because Dean entered his stock in AShop early, so on the data alone they are in stock. Holding them as preorders until the street date needs a release date: `advent.release_date` is empty on every product. Can the middleware fill it and keep `availability_state` as `preorder` until then? Also, `advent.eta` stays set after stock arrives (Namiji still says "December 2026"). Can it be cleared on arrival? (Until then, Dean's workaround is to enter stock for embargoed games on the release day.)

3. **Game type (#21, #26–32).** `bgg.type` is only on about 3,240 products (BGG's own subtype). Can the import write Dean's `derived_category` into `bgg.type` for Board Game, Card Game and Expansion products, with "Uncategorised" where there's no match?

4. **BGG rank sort (#15).** Shopify can't sort collections by a metafield. Could the middleware set collections to manual sort and reorder them by `bgg.rank` after each BGG sync?

5. **Radlands (#35)** is the only product with `availability_state` = `at_supplier`, but Dean has 3 in stock. Test data?

6. **Honours (#49) and related titles (#50).** Is `bgg.honors` complete (it's on about 1,905 products)? And did "Integrates with" and "Reimplements / Reimplemented by" come through and get filled?

7. **Order history.** The imported AS- orders are linked to customers, but some are tagged `migration-test`. Is the full history in, or is a final import still to come, and how far back does it go?

8. **Order additions code.** Does the code email go out on every order with a preorder or supplier item? And does the addition refund shipping when the combined order passes $300?

9. **Heads-up, waiting on Dean:** if he wants one combined Board Games collection, we'll need the import to add a tag or field marking what should show in it (for example, everything buyable).

10. **Videos (#58, #60).** No action needed: videos did come across, in `bgg.videos` (1,674 products), and descriptions keep their YouTube embeds. They now show in "Watch before you buy" on the product page.
