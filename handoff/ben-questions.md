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

2. **BEFORE LAUNCH: hold games as preorders until their street date (#4).** Namiji (Stonemaier edition, product 10396275998912) and Braided Skies (10396273901760) release on 4 Dec. Dean has stock in AShop, so the sync made them `in_stock` and they can be bought and shipped today. Stonemaier is strict about street dates.

   **How the theme decides:** a product shows as a preorder (badge, "Preorder" label, Preorders collection) when `advent.availability_state` is `preorder` **or** it has the tag `preorder`. Either one overrides in-stock. If `advent.eta` is also set, it shows as "Coming soon · Expected <month>" instead.

   **What the sync needs to do:**
   1. **Release date:** read `advent.release_date` (date field, already defined, currently empty on every product). Fill it from the supplier feeds where they carry one, and never overwrite a date Dean has typed in Shopify with a blank.
   2. **Before the date:** while `release_date` is after today (Sydney time), set `availability_state` = `preorder` and add the `preorder` tag, **even if there is stock**. Clear `advent.eta` once the stock is in hand, so it shows "Preorder", not "Expected December 2026".
   3. **On the date:** a daily run just after midnight (Sydney) switches items whose release date has arrived and that have stock to `in_stock`, and removes the `preorder` tag.
   4. **Orders:** orders containing a pre-release item should stay on hold, or tagged awaiting stock, until the release date, as the middleware already does for preorders. That way Dean (and Starshipit) don't ship them early.
   5. **Now, for launch:** set `release_date` = 2026-12-04 on Namiji and Braided Skies, and run the rule so they show as preorders today.
   6. **General:** clear `advent.eta` whenever an item arrives in stock (Namiji still says "December 2026").

   (On our side we can show "Releases 4 December" on the product page from `release_date`, if you want it.)

3. **Game type (#21, #26–32).** `bgg.type` is only on about 3,240 products (BGG's own subtype). Can the import write Dean's `derived_category` into `bgg.type` for Board Game, Card Game and Expansion products, with "Uncategorised" where there's no match?

4. **BGG rank sort (#15).** Shopify can't sort collections by a metafield. Could the middleware set collections to manual sort and reorder them by `bgg.rank` after each BGG sync?

5. **Radlands (#35)** is the only product with `availability_state` = `at_supplier`, but Dean has 3 in stock. Test data?

6. **Honours (#49) and related titles (#50).** Is `bgg.honors` complete (it's on about 1,905 products)? And did "Integrates with" and "Reimplements / Reimplemented by" come through and get filled?

7. **Order history.** The imported AS- orders are linked to customers, but some are tagged `migration-test`. Is the full history in, or is a final import still to come, and how far back does it go?

8. **Order additions code.** Does the code email go out on every order with a preorder or supplier item? And does the addition refund shipping when the combined order passes $300?

9. **Heads-up, waiting on Dean:** if he wants one combined Board Games collection, we'll need the import to add a tag or field marking what should show in it (for example, everything buyable).

10. **Videos (#58, #60).** No action needed: videos did come across, in `bgg.videos` (1,674 products), and descriptions keep their YouTube embeds. They now show in "Watch before you buy" on the product page.
