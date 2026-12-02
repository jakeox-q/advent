Hey Ben, here's everything from Dean's BugHerd round that needs you. Numbers are the BugHerd task numbers.

**Must fix before launch**
1. **Created dates (#3, #10, #13, #18, #29).** You mentioned the stock update webhooks reset them. This breaks Just Arrived (1,360 instead of about 473), New to Preorder (holds every preorder instead of the last month's) and the "Date, new to old" sort. What's the plan and timing?
2. **Preorders flipping to In stock before release (#4).** Namiji and Braided Skies (Stonemaier, street date 4 Dec) are `in_stock` with stock already in, so they look ready to ship. The Release Date field (`advent.release_date`) is empty on every product in Shopify. Can the middleware either keep `availability_state` as `preorder` until the release date, or fill Release Date? If Release Date is filled, I can also add a theme rule that keeps showing them as preorders until that date. Related: Expected Arrival (`advent.eta`) stays set after stock arrives, so arrived games still show under "Coming soon".

**Data mapping**
3. **Game type / Uncategorised (#21, #26–32).** `bgg.type` is only on about 3,240 products (BGG's own subtype). Could the import write Dean's `derived_category` into `bgg.type` for Board Game, Card Game and Expansion products, with "Uncategorised" where there's no match? That fixes the Game type filter and the Strategy, Family, Party and Thematic counts.
4. **Extra filter fields Dean asked for**, all derived from data you already import:
   - **Complexity in half-point bands (#20),** for example 1.0–1.4, 1.5–1.9 and so on, so the slider can stop at 3.5.
   - **A "solo only" value (#33)** for games with a maximum of 1 player.
   - **Year bands (#51)** if Dean still wants a Year published filter.
   I can add them to the filters once they're in `bgg.*` like the other band fields.
5. **BGG rank sort (#15).** Shopify can't sort a collection by a metafield. The no-app way is to set collections to manual sort and have the middleware reorder them by `bgg.rank` after each BGG sync. Is that something you could add? I'd rename "Featured" to "BGG rank" in the sort menu.

**Questions from Dean**
6. **Radlands (#35)** is the only product showing "Available from supplier". Is that your test data? Dean says he has 3 in stock.
7. **Awards collections (#37).** Are Spiel des Jahres, Kennerspiel and the other award collections built from BGG honours (`bgg.honors`, filled on about 1,905 products) or from Dean's old Ashop categories? Dean would prefer the BGG honours.
8. **Honours (#49)** are in the data. Can you confirm they're complete? I'll add the honours tab on the product page.
9. **Related titles (#50).** Did "Integrates with" and "Reimplements / Reimplemented by" come through in the migration, and are they filled? Dean wants a section on the product page for them.

**Other checks**
10. **Order history import.** The imported AS- orders are linked to customers, but some are tagged `migration-test`. Is the full order history in, or is a final import still to come, and how far back does it go?
11. **Order additions code.** Can you confirm the code email goes out on every order with a preorder or supplier item? And does the addition refund shipping when the combined order passes $300? The old wording promised that.
12. **Discount codes.** SHIPQ (free shipping) and 100Q (100% off 2 products) are active and have been used. Are they your test codes, and can they be switched off before launch?

**Coming up (waiting on Dean)**
13. If Dean wants one combined Board Games collection, we'll need a tag or field from the import marking what should show in it (for example, everything buyable, or everything except titles that won't come back). Shopify's collection rules can't combine "games, expansions or card games" with "buyable" in one rule. Just a heads-up for now.
