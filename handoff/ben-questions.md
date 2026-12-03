Hey Ben, here are the items from Dean's BugHerd round that touch the middleware or the import. Numbers are the BugHerd task numbers.

1. **Created dates (#3, #10, #13, #18, #29).** You mentioned the stock update webhooks reset them. This breaks Just Arrived, New to Preorder and the "Date, new to old" sort. What's the plan and timing?

2. **Preorders before release date (#4).** Namiji and Braided Skies (street date 4 Dec) came through as `in_stock` once Dean had stock, so they look ready to ship. `advent.release_date` is empty on every product. Can the middleware keep `availability_state` as `preorder` until the release date, and fill `advent.release_date`? Also, `advent.eta` stays set after stock arrives. Can it be cleared on arrival?

3. **Game type (#21, #26–32).** `bgg.type` is only on about 3,240 products (BGG's own subtype). Can the import write Dean's `derived_category` into `bgg.type` for Board Game, Card Game and Expansion products, with "Uncategorised" where there's no match?

4. **BGG rank sort (#15).** Shopify can't sort collections by a metafield. Could the middleware set collections to manual sort and reorder them by `bgg.rank` after each BGG sync?

5. **Radlands (#35)** is the only product with `availability_state` = `at_supplier`, but Dean has 3 in stock. Test data?

6. **Honours (#49) and related titles (#50).** Is `bgg.honors` complete (it's on about 1,905 products)? And did "Integrates with" and "Reimplements / Reimplemented by" come through and get filled?

7. **Order history.** The imported AS- orders are linked to customers, but some are tagged `migration-test`. Is the full history in, or is a final import still to come, and how far back does it go?

8. **Order additions code.** Does the code email go out on every order with a preorder or supplier item? And does the addition refund shipping when the combined order passes $300?

9. **Heads-up, waiting on Dean:** if he wants one combined Board Games collection, we'll need the import to add a tag or field marking what should show in it (for example, everything buyable).

10. **Videos (#58, #60).** Did the product videos come across in the migration? The descriptions look like the embedded videos were stripped. If the video links exist in the old data, can the import put them in a product field (for example a list of YouTube URLs) so the product page can show them where the design has a video slot?
