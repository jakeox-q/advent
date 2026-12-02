Hey Ben, here are the items from Dean's BugHerd round that touch the middleware or the import. Numbers are the BugHerd task numbers.

1. **Created dates (#3, #10, #13, #18, #29).** You mentioned the stock update webhooks reset them. This breaks Just Arrived, New to Preorder and the "Date, new to old" sort. What's the plan and timing?

2. **Preorders before release date (#4).** Namiji and Braided Skies (street date 4 Dec) came through as `in_stock` once Dean had stock, so they look ready to ship. `advent.release_date` is empty on every product. Can the middleware keep `availability_state` as `preorder` until the release date, and fill `advent.release_date`? Also, `advent.eta` stays set after stock arrives. Can it be cleared on arrival?

3. **Game type (#21, #26–32).** `bgg.type` is only on about 3,240 products (BGG's own subtype). Can the import write Dean's `derived_category` into `bgg.type` for Board Game, Card Game and Expansion products, with "Uncategorised" where there's no match?

4. **Three new fields, please (#20, #33, #51).** The raw values are already imported (`bgg.weight`, `bgg.max_players`, `bgg.year_published`), but Shopify filters can't use raw numbers: each distinct value becomes its own checkbox (hundreds of decimals like 3.47). The filters need grouped values, like the existing `bgg.weight_band` and `bgg.playtime_band`. Could the import calculate and write these three new metafields?
   - **Complexity in half-point bands (#20):** "1.0-1.4", "1.5-1.9", "2.0-2.4" and so on up to "4.5-5.0", calculated from `bgg.weight`. Dean wants to filter at 3.5, and the current bands only go in whole points.
   - **Solo only (#33):** for example `bgg.solo_only` = true when `bgg.max_players` is 1.
   - **Year bands (#51):** for example "Before 2000", "2000-2009", "2010-2014", "2015-2019", "2020-2022", "2023+", from `bgg.year_published`.

5. **BGG rank sort (#15).** Shopify can't sort collections by a metafield. Could the middleware set collections to manual sort and reorder them by `bgg.rank` after each BGG sync?

6. **Radlands (#35)** is the only product with `availability_state` = `at_supplier`, but Dean has 3 in stock. Test data?

7. **Honours (#49) and related titles (#50).** Is `bgg.honors` complete (it's on about 1,905 products)? And did "Integrates with" and "Reimplements / Reimplemented by" come through and get filled?

8. **Order history.** The imported AS- orders are linked to customers, but some are tagged `migration-test`. Is the full history in, or is a final import still to come, and how far back does it go?

9. **Order additions code.** Does the code email go out on every order with a preorder or supplier item? And does the addition refund shipping when the combined order passes $300?

10. **Heads-up, waiting on Dean:** if he wants one combined Board Games collection, we'll need the import to add a tag or field marking what should show in it (for example, everything buyable).
