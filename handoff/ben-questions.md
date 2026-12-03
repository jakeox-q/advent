Hey Ben, here are the items from Dean's BugHerd round that touch the middleware or the import. Numbers are the BugHerd task numbers.

1. **Dates and the time-based collections (#3, #10, #13, #18, #29).** AShop is closing, so from launch Shopify plus the middleware is the only source. These three collections need to keep themselves current.

   **What we found:** every product (11,005) was created 30 Nov 11:00–12:00 by the import, and Shopify can't backdate created dates. `advent.arrived_at` is the import date (30 Nov) on 9,459 products, including out-of-stock ones. For launch day the collections use Dean's old AShop categories (Just Arrived 4554354 = 473, New to Preorder 4560837 = 325, Coming Soon 4566077 = 195), but that's a frozen snapshot.

   **Dean's rules, and what we need from the import and middleware:**

   | Collection | Dean's rule | What sets it |
   |---|---|---|
   | Just Arrived | Arrived in stock in the last month | Tag `new-arrival`. Add it and set `advent.arrived_at` to today when an item goes to `in_stock` from preorder, ordered or out of stock. Remove it 30 days after `arrived_at`. |
   | New to Preorder | Became a preorder in the last month | Tag `new-preorder`. Add it when a product is created as, or first becomes, a preorder (store that date, e.g. `advent.preorder_since`). Remove it after 30 days, or when it arrives. |
   | Coming Soon | A preorder with an expected arrival (ETA) | Tag `coming-soon`. On while `availability_state` is `preorder` and `advent.eta` is set; removed when stock arrives (and clear `eta` then). |

   - **Initial (re-)import:** set those tags and dates from Dean's historical data (his last-month arrivals and new preorders, or the old category membership), with the real arrival date in `arrived_at`, not the import date. Please create products **oldest first** (by Dean's date added) so "Date, new to old" is right. Products added after launch get real created dates automatically.
   - **The 30-day removals** need something that runs daily. Can the middleware do that? If not, we can do it with Shopify Flow (free on his plan), provided the dates above are set correctly.
   - Once the tags are in place we switch the three collection conditions to them (a few minutes on our side).

2. **Preorders before release date (#4).** Namiji and Braided Skies (street date 4 Dec) came through as `in_stock` because Dean entered his stock in AShop early, so on the data alone they are in stock. Holding them as preorders until the street date needs a release date: `advent.release_date` is empty on every product. Can the middleware fill it and keep `availability_state` as `preorder` until then? Also, `advent.eta` stays set after stock arrives (Namiji still says "December 2026"). Can it be cleared on arrival? (Until then, Dean's workaround is to enter stock for embargoed games on the release day.)

3. **Game type (#21, #26–32).** `bgg.type` is only on about 3,240 products (BGG's own subtype). Can the import write Dean's `derived_category` into `bgg.type` for Board Game, Card Game and Expansion products, with "Uncategorised" where there's no match?

4. **BGG rank sort (#15).** Shopify can't sort collections by a metafield. Could the middleware set collections to manual sort and reorder them by `bgg.rank` after each BGG sync?

5. **Radlands (#35)** is the only product with `availability_state` = `at_supplier`, but Dean has 3 in stock. Test data?

6. **Honours (#49) and related titles (#50).** Is `bgg.honors` complete (it's on about 1,905 products)? And did "Integrates with" and "Reimplements / Reimplemented by" come through and get filled?

7. **Order history.** The imported AS- orders are linked to customers, but some are tagged `migration-test`. Is the full history in, or is a final import still to come, and how far back does it go?

8. **Order additions code.** Does the code email go out on every order with a preorder or supplier item? And does the addition refund shipping when the combined order passes $300?

9. **Heads-up, waiting on Dean:** if he wants one combined Board Games collection, we'll need the import to add a tag or field marking what should show in it (for example, everything buyable).

10. **Videos (#58, #60).** No action needed: videos did come across, in `bgg.videos` (1,674 products), and descriptions keep their YouTube embeds. They now show in "Watch before you buy" on the product page.
