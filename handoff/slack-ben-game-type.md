Hey Ben, quick one on Game type for Dean (BugHerd #21).

The Game type filter and the Strategy / Family / Party / Thematic collections read `bgg.type`, which is only filled on about 3,240 products: just BGG's own subtype. Dean's catalogue has a `derived_category` with his fallback subtypes, plus "Uncategorised" (about 432 items) for anything with no BGG ID, not enough BGG votes for a subtype, or not enough data for the enricher to pick a fallback.

Could the import write `derived_category` into `bgg.type` for Board Game, Card Game and Expansion products, including "Uncategorised" where there's no match? RPGs, accessories, sleeves and gift cards can stay empty.

That fills the filter and fixes the collection counts Dean flagged (#26–32) without any theme changes. Thanks!
