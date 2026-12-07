# Advent build: status

Dev theme: **Advent build (dev)** (`gid://shopify/OnlineStoreTheme/160180043968`), duplicated from the base Enterprise theme. Live theme untouched.
Preview: https://advent-games-017wrq2h.myshopify.com/?preview_theme_id=160180043968 (storefront password needed).

## Pushed to the dev theme
- Theme settings (colours, Nunito/DM Sans, 1590px width, 10px radius, animations off, cards, cart drawer, $300 free shipping)
- Header group: announcement (desktop + mobile message), gradient header, mega menus, trust strip
- Footer group: footer with logo, contact, three menus, payment icons, Powered by BGG
- Home template: all 13 sections in spec order, plus a disabled Boxing Day hero and the newsletter band at the end
- Cart drawer settings; demo popup disabled
- `assets/advent.css`, `snippets/advent-staff-note.liquid`, and the patches in `theme/PATCHES.md`

## Store data changed
- Products: the 50 demo products that were not on the Online Store channel were published to it so the home page sections render (only `the-great-harbor` and `three-days-of-gettysburg-deluxe-edition` were published before). Unpublish from Products > Sales channels if needed.
- Files: design images, publisher logos, mega menu promo images, type icons and 16:9 type tiles (`build-assets/`)
- Collections: tile image + `theme.label` sub on the 8 game-type collections; new `coming-soon` collection (6 existing preorder products, published)
- Menus: `main-menu` rebuilt from the design (no Brands item), new `header-secondary` and `footer-bgg`

## Visual QA
Checked against the design at 1440px and 390px with Playwright (home page, all mega menus and dropdowns, cart drawer). No sideways scroll at either width. Final pass done after the section subs, card badges, stats row and card spacing changes. Side-by-side screenshots: `handoff/qa/`.

The final local QA pass (6 November 2026) fixed the wishlist heart labels, carousel arrows, newsletter form, media with text layout, sale banner text and footer layout. Those fixes were checked in the live preview at 1440px and at about 390px, using an iframe because the browser window could not be narrowed. The screenshots in `handoff/qa/` were taken before this pass.

Remaining differences from the design:
- Header: no Wishlist icon, and no text labels under the Account and Cart icons. Enterprise has no setting for either, so this needs a Liquid edit (see Flags).
- Reviews: placeholder until the Google Reviews app is chosen. No "Reviews" eyebrow, sub or "Leave us a review" link, and the stars sit below the quote.
- Product cards: many demo products have no images or BGG data, so their stats rows are short or hidden.

## Flags for Jake
- Wishlist: Jake parked the header icon and wishlist page for now (7 November 2026).
- Wishlist heart: built as a browser-saved placeholder until a wishlist app is chosen.
- ABN in the footer comes from the design only. Dean to confirm.
- Section subs, the announcement's third link (Brands A-Z), and the card badges and stats row are small Liquid tweaks to Enterprise files (see `theme/PATCHES.md`), all editable in the theme editor or theme content.
- Media with text allows one button: extra buttons are links in the text block styled as secondary buttons.
- Newsletter section is not allowed in the footer group: it sits at the end of the home template, so other templates need it added.
- Mobile logo and BGG logo are CSS images (Enterprise has one logo setting, footer allows four blocks).
- Testimonials placeholder is a one-at-a-time slider, not three cards. Google Reviews app not installed.
- Page width is 1590px (Enterprise steps by 30 from 1200).

## Missing in the store (Dean or Jake)
- Payment icons: the setting is on, but the store has no payment methods enabled, so none show. They appear once payments are set up. Layout checked with stand-in icons.
- Terms of service and refund policies: the footer links to them, but only the privacy policy exists, so those two links 404 for now.
- `advent-en-default.txt` in Content > Files: leftover temporary upload, not used by the theme. Jake to delete.
- Gift card product (`/products/gift-card`), staff notes on the 4 staff picks, vendor collections for publisher logos, `/pages/help`, `/pages/about`, `/pages/brands`, `/blogs/news` content, and most sub-collections in the mega menus (linked to `#`).

---

# Other pages: first draft (7 November 2026)

Every page below is on the dev theme. Checked on the demo products at desktop width and about 375px, with no Liquid errors, no missing translations and no sideways scroll on 22 URLs. The demo data is thin, so many data-driven blocks could not be seen with real content.

## Pages built
- **Collections:** `collection.json` (standard, also vendor pages), `.preorders` (with How it works steps), `.just-arrived`, `.rpg` (Shop by system, New to roleplaying), `.accessories`. SEO copy block from new collection metafields, hidden when empty.
- **Product:** one `product.json` for all product types. Blocks show or hide from the data: BGG line, RRP, availability card, stats strip (board game, RPG or accessory), tags, expansion note, tabs, videos, staff note + FAQ, related rows.
- **Search:** results plus the no-results tips and buttons.
- **About + contact, Help & FAQ, Brands A-Z:** `page.about`, `page.help`, `page.brands`.
- **Blog and article:** `blog.json`, `article.json`.
- **Home:** carousels now 4 across, as Jake asked.

## Not built
- Wishlist page and header icon (parked by Jake).
- "Games in this article" row (optional in the design).
- "Best sellers from [brand]" row on brand pages: vendor pages have no per-brand collection to read yet.

## Custom sections where the design said native
Each is editable with settings and blocks. For Jake to check:
- `advent-help`: Enterprise's FAQ has no topic anchors for the sticky pills.
- `advent-brands-az`: groups a menu by letter (the design notes tweak on the bar, native on the lists).
- `advent-contact`: form and details card side by side, plus an order number field.
- `advent-pickup`: the details card rows.
- `advent-product-details`: Enterprise's Product details sits in the left column; the design has it full width.
The design already marks `advent-product-videos` and `advent-note-faq` as custom. `advent-product-row` replaces Featured collection so rows can follow the product's data.

## Differences from the design
- **Per page:** 48, not 200 with a picker. Enterprise caps the setting at 50; the picker needs alternate collection views (Shopify's own limit is 250).
- **Filters are checkboxes:** Players, Play time and Complexity don't have the design's range sliders or chips yet.
- **Availability filter** is native In stock / Out of stock. Preorder and Coming soon options need a filter on `advent.availability_state`.
- **Applied filters** use Enterprise's styling, and the filter button says Filter rather than Hide filters.
- **Product gallery** was only seen with one image per product, so thumbnails on the left are unchecked.
- **Article:** no "By Dean · 4 minute read" line as designed; share and previous/next are Enterprise's.
- **Reviews, wishlist hearts on the product page:** not in this draft.

## Store data changed (all on the dev store)
- **Search & Discovery filters added:** Players, Play time, Complexity, Youngest player, Game type, Product type, Publisher, Category, Mechanic, RPG system, RPG category, Sleeve size. Not added yet: Setting, Made for.
- **Pages created and published:** About us, Help & FAQ, Brands A-Z.
- **Sample articles created and published:** 7, using the design's titles and copy, in the News blog (renamed "News & reviews"). Delete before launch or replace with Dean's.
- **Menu created:** `brands`, 93 publishers from the design, linking to vendor pages.
- **Collections created and published:** ALIEN, Blade Runner, Arkham Horror RPG, Call of Cthulhu, Avatar Legends, Animal Adventures. Empty manual placeholders for the Shop by system tiles.
- **Collections updated:** template assignments on Preorders, New to Preorder, Coming Soon, Just Arrived, Roleplaying, Accessories; descriptions on Board Games, Preorders, Roleplaying, Accessories from the design.
- **Metafield definitions added:** collection `advent.seo_heading`, `advent.seo_text`. Board Games has sample copy.
- **Files:** 16 design images uploaded.
- **Collection rules (24 November 2026, after the full product import):** the empty condition source on each collection was filled in (no collections deleted). Board Games = type Board Game or Puzzle; new `card-games` (Card Game) and `expansions` (Expansion), both published; Roleplaying = RPG; Accessories = Accessory or Sleeves. Those five cover every product and each stays under Shopify's 5,000-product filter limit. Preorders / New to Preorder = tag `preorder`; Just Arrived = tags `new-arrival`, `back-in-stock`; Sale = compare-at above $0 or tags `clearance`, `dings-dents`. Game-type, player-count and complexity collections combine board or card game with `bgg.type`, `bgg.categories`, `bgg.min_players`/`max_players` or `bgg.weight`. RPG system collections use `rpg.system`. `bgg.type`, `bgg.categories` and `rpg.system` were enabled for smart collections. Coming Soon and Staff Picks remain manual and empty. Main menu: Board Games > Card games now links to `/collections/card-games` and Expansions > All expansions to `/collections/expansions` (61 other links still `#`).
- **Collection filters and fixes (24 November 2026, live theme):**
  - Filters now follow the design: 16px group spacing, counts without brackets, pill-style applied filters ("Players: 2 ×"), 36px price inputs and a slim slider.
  - Only the first 3 groups (and any in use) start open.
  - Lists over 12 values (Publisher, Category, Mechanic) get a search box and a 176px scroll area. Shopify returns at most 100 values per filter, so Publisher shows the top 100 publishers in each collection.
  - The collection banner image is off on all collection templates (Strategy was showing its home tile icon).
  - The home "Find your next game" tiles are clickable across the whole tile.
  - Staff recommendations has 48px padding.
  - See theme/PATCHES.md 16-18.
  - Search & Discovery filters added: Designer (`bgg.designers`), Artist (`bgg.artists`), Stock (`advent.availability_state`, values grouped: In stock = in_stock; Available from supplier = at_supplier; Preorder = preorder; Out of stock = out_of_stock, no_supplier, ordered. `ordered` moved from supplier to Out of stock on 1 Dec: Dean says it means sold out and reordered, not buyable), RPG category (`rpg.product_kind`), Setting (`rpg.setting`). Stock is ordered second, after Availability. Still missing from the design: Series (values need tidying), Offers, Accessory type, Sleeve size, Made for (data).
- **Brands A-Z (24 November 2026, live theme):**
  - The `advent-brands-az` section now lists every product vendor from `shop.vendors` by default (setting "Brands to list"). Each one links to Shopify's automatic vendor page (`/collections/vendors?q=…`), which isn't an admin collection.
  - The old `brands` menu (93 names from the design) had 25 links that 404'd, because the names didn't match the imported vendors (e.g. "GMT Games" vs "GMT", "Czech Games Edition" vs "Czech Games Edition (CGE)"). It's kept as an optional source but no longer used.
  - Non A-Z starts (numbers, symbols, accents) group under #.
  - The 8 featured publisher logos now link to their vendor pages.
  - 816 publishers listed; all 824 links checked and return products.
- **Brand collections (24 November 2026):**
  - 816 smart collections, one per vendor (rule: vendor equals the name), published to the Online Store.
  - The handle is the plain brand name (e.g. `/collections/edge`), with template `collection.brand` and metafield `advent.collection_kind` = Brand.
  - Brands A-Z links each publisher to its collection (only when that collection uses the brand template), otherwise to Shopify's vendor page.
  - The other 28 collections have `advent.collection_kind` set: Category, Game type, RPG system, Promotion or Home page.
  - Shopify can't filter the admin Collections list by metafield or template, so grouping uses saved views on handles. Admin > Products > Collections now has these views: Categories, Game types, RPG systems, Promotions and Brands.
    - Brands = every collection except the 29 non-brand handles.
    - When adding a new category, game type, RPG system or promotion collection, add its handle to that view and to the exclusion list in Brands.
  - Brand handles match Shopify's own handleize, so apostrophes are dropped (e.g. `adams-apple-games`) and "Alion – by Dr Ø" is `alion-by-dr-o`. On the A-Z page, a fallback link carries `data-brand-handle` showing the handle it looked for.
  - `/collections/gift-cards` (Category) collects products with type "Gift Card", "Gift card" in the title, or the `gift-card` tag. The home gift card button and the footer link point there.
  - Each new vendor needs a brand collection made (ideally by the import). Until then it falls back to the vendor page.
- **Style guide icons (24 November 2026, live theme):**
  - 57 icons from the Digital Style Guide, each in colour (`assets/ag-*.svg`) and line (`assets/ag-*-line.svg`, currentColor), plus the 8 category stickers (`assets/advent-sticker-*.svg`, also in Files).
  - Mega menus follow the design. Column menus have no icons and a "Shop all ›" under each column. The Board Games sidebar has tinted icon squares, a light-blue active row, a divider, "All board games" at the foot, and a heading with "Shop all" over each panel. Its cards match the home tiles: title and sub on the card, sticker or colour icon on the right (`snippets/advent-menu-icon.liquid`, PATCHES 19-21).
  - The Board Games mega menu keeps its cards. Game-type collection images are now the stickers; Abstract (added 25 November, it was falling back to a product photo), Card games, Expansions, Best sellers, Gateway games and Staff picks use their department-colour icons. Links with no collection behind them get a card with the matching colour icon. Card tints match the home tiles.
  - The home "Find your next game" tiles use the stickers: title and sub on the left, sticker on the right; above the title at 520px and below.
- **Product page buy box (24 November 2026, live theme):** sold out now matches the design. The qty and disabled button are hidden, and an email field sits beside a blue "Notify me" button (52px, Enterprise's product sign-up block restyled; it emails the store through the contact form). Preorder and coming soon say "Preorder now" (now also for products tagged `preorder`); in stock and from supplier say "Add to cart". PATCHES 23-24. Products that are `in_stock` with 0 stock and "continue selling" off still show Sold out: that's the stock import, not the theme.
- **Old-site collections (24 November 2026, from Sophie's "Missing Collections" sheet):**
  - Every product carries its old category IDs in `advent.ashop_category_ids`. That field is now enabled for smart collections and admin filtering.
  - 87 collections made from the sheet. Each matches the old category ID. Where there's matching data, it also matches that, so new products join after launch: BGG category (Horror, Fantasy, Sci-Fi, Co-operative, Miniatures…), `bgg.type` Abstract, product type Puzzle, tags `clearance` / `dings-dents`, or title (LCG and miniatures lines, e.g. "Star Wars: Legion").
  - Groups: game types and mechanics; Living Card Games (`/collections/lcgs`) and Miniatures (`/collections/miniatures`, top level); 21 game lines under them; awards (Spiel des Jahres takes every SDJ year page), promotions (Clearance, Dings & Dents, Back in Stock, Hard to Find, Euro Heavyweights, Openers, Reprints, Classics, Little Gift Ideas); Dice, Inserts & Organisers, Tokens & Scenery (accessories template); 11 designers plus Favourite Designers.
  - "Renier Stockhausen" is spelt Reiner (`/collections/reiner-stockhausen`).
  - 11 RPG system collections for the Roleplaying menu: D&D, Daggerheart, The One Ring, Warhammer Fantasy Roleplay, Cyberpunk RED, Star Wars RPG, Dune, Vampire: The Masquerade, from `rpg.system` and RPG titles. Pathfinder, Starfinder and Delta Green have no RPG products in the store, so they exist but are unpublished.
  - Coming Soon was empty. It now also matches old category 4566077 (218 products).
  - `advent.collection_kind` gained the choices "Game line" and "Designer". Admin saved views were updated, and Game lines and Designers views were added.
  - Not made, redirect instead (all in `handoff/collection-redirects.csv`): Up to 3-8+ players go to the Board Games player filter; All Games A-K / L-Z go to `/collections/all`; dated Essen, Gen Con and Toy Fair pages go to Board Games; For Family and Friends goes to Family; empty ones (IGA 2013, Essen Fairplay 2014, Battlestar Galactica, Out of Print) go to their parent.
  - Published and empty: Out of Print Games (the connector can't unpublish). Unpublish it in admin.
  - Main menu: 34 `#` links now point at these collections. "3-4 players" and "Big groups (6+)" go to the Board Games player filter.
- **Remaining menu links (25 November 2026):**
  - 12 more collections, all published:
    - Sleeves (product type).
    - Coins, Play Mats and Component Upgrades: accessories with matching words in the title.
    - RPG Starter Sets, Core Rulebooks and Solo RPGs: `rpg.product_kind_primary` or the title.
    - RPG Miniatures, Maps & Tiles and GM Screens: RPG titles.
    - BGG Top 100: `bgg.rank` under 101.
    - Deutscher Spiele Preis: winners in `bgg.honors`.
  - `bgg.honors` is now enabled for smart collections. International Gamers Award now has 14 winners and is published. Spiel des Jahres (99), Kinderspiel des Jahres (7) and Meeple's Choice (59) also match winners from `bgg.honors`.
  - Shopify allows at most 60 values per rule set, so the award lists are split by wording.
  - The Preorders and Just Arrived "by type" links, New expansions, Expansions on preorder and RPG preorders go to those collections filtered by product type. Board games = Board Game, Card Game, Puzzle; Accessories = Accessory, Sleeves.
  - Saved views updated.
  - Removed from the menu because there's no data: Kickstarter (Preorders and Board Games > Collections), Weekly sale, and Pathfinder / Starfinder / Delta Green (no RPG products in the store). The main menu now has no `#` links. The Pathfinder, Starfinder and Delta Green collections still exist, unpublished, ready if stock arrives.
- **Google Tag Manager (24 November 2026, on the live theme):** container `GTM-TCCNXF3M`. The head snippet is in Theme settings > Custom HTML > HTML for `<head>` tag (Enterprise's native field). The `<noscript>` iframe sits straight after `<body>` in `layout/theme.liquid`, which is an Enterprise file, so it's not in this repo; re-add it after any Enterprise update. Checkout and thank-you pages aren't covered: they need a custom pixel under Settings > Customer events.
- **BugHerd (25 November 2026, on the live theme):** new project "Advent Games Shopify build" (554029), separate from the mockup project (546364) so old comments don't mix in. Its sidebar script sits after GTM in Theme settings > Custom HTML > HTML for `<head>` tag. Public feedback is off, so only people added to the project see the sidebar. Nobody else has been added yet. The mockup project is unchanged and still on the Cloudflare site.

## Needs real data before it can be checked
- RPG and accessory fields (`rpg.*`, `advent.sleeve_size`, `pack_quantity`, `finish`, `related_game_names`): stats strip, card lines, RPG and sleeve filters and rows.
- `bgg.weight`, `rating`, `rank`, `designers`, `year_published`, `families`, `expands`: Complexity filter, BGG line, expansion note, series row.
- `advent.staff_note`, `advent.notice`, complementary products, video media, extra product images.
- Row collections by handle: series name, `sleeves-` + size.

## For Dean
- Launch blog post: "Our new website is live" (linked from the home hero) needs his words. It only has a one-line summary.
- Reviews: there is no good review source yet (no Google Business Profile, one Trustpilot review). Setting up a Google Business Profile and asking customers for reviews would let the home page reviews section return.
- Pickup venue and time differ between his current pages. The draft says Northside Gamers Group, Chatswood, with no address.
- When Advent started: home says "since 2012", the design notes mention 2013.
- About page copy is a draft, and the Dean photo is a stand-in.
- Bank transfer: the trust strip and Help mention it. Is it staying?
- Supplier dispatch window: 2-7 business days as designed.


# BugHerd backlog: Dean's feedback on the mockup (9 November 2026)

Five Backlog tasks in BugHerd project 546364, all left on the Cloudflare mockup. Checked against the Shopify build and actioned where they apply. Nothing was posted or changed in BugHerd.

- **#99 Menu fade and bigger dropdowns.** Done. The page no longer dims behind desktop dropdowns and mega menus (the mobile menu drawer keeps its dim). Just Arrived and Sale now have mega menu blocks like Preorders and Accessories: links on the left, three image promos on the right. The promo labels reuse Dean's own menu labels (New board games, New RPGs, Back in stock; Weekly sale, Clearance, Dings & dents) with stock product images, and all link to the collection because the menu sub-links are still `#`. Dean can swap any promo for "20% off RRP" style banners in the theme editor (Header > Just Arrived / Sale block > Promo 1 to 3).
- **#100 Price slider knob clipped on the left.** Done. The same clipping happened in the Shopify build. The slider track is now inset so both knobs, and their hover scale, sit inside the filter column.
- **#101 Filter column cut off on the left, focus ring clipped.** Done. Filter panels now have a few pixels of room on each side, and the desktop filter column no longer hides overflow, so focus rings show in full.
- **#102 Filters should scroll with the page.** Already native in Enterprise. The filter column scrolls with the page, pins when its bottom is reached, and scrolls back up when the shopper scrolls up (checked with all filters expanded). Not done: keeping "Applied filters" frozen at the top. That would be custom work, so ask Dean if he still wants it after trying the build.
- **#98 Facebook reviews mixed with Google reviews.** Not a theme change. It depends on the reviews app. Pick an app that pulls both Google and Facebook reviews into one feed, then drop its block into the Reviews section. Needs Jake's call on the app.

# Design QA pass and department menus (25 November 2026, live)

Every page was compared with the Cloudflare design, section by section. The fixes were built on an unpublished copy of the live theme ("Advent menu icons (preview)", #160970703040), checked in the theme editor at desktop width, then pushed live (38 files). The Main menu was backed up first to `handoff/main-menu-backup-2026-11-25.json`. Edits to Enterprise files are in PATCHES 25-32.

## Mega menus
- **Layout:** every department now uses the Board Games sidebar layout. The left list has tinted line icons, and the panel shows icon cards in the department's colour from the Digital Style Guide: Preorders blue, Just Arrived sun, Roleplaying meadow, Accessories ink, Sale orange.
- **New menu structure:**
  - Preorders: Preorders (New to preorder, Coming soon, Expansions on preorder, All preorders, How preorders work) and By type.
  - Just Arrived: New arrivals, and Back in stock split by type.
  - Sale: Clearance, Dings & dents, Gift cards and All sale.
  - Roleplaying and Accessories keep their groups.
- **Cards:** a card never shows a product photo. A collection's own image wins, otherwise the card gets the matching style guide icon. Dice under Roleplaying uses the d20, and miniatures games use the Miniatures icon.
- **Old promo blocks:** the image promos in the old column menus are no longer shown, because sidebar menus don't use them.

## Fixed against the design
- **Every page:** the newsletter band is now on every template, not just home.
- **About:**
  - Our story is on white. The home brand band's styling was leaking in, so the section was renamed to `ourstory`.
  - The BGG line reads properly.
  - Meet Dean uses a square photo, 18px text and puts the copy first on mobile.
  - Section insets and the hero heading size match the design.
- **Help:**
  - The FAQ column is centred.
  - The sticky topic bar sits under the header and mega menus (z-index 20). Brands A-Z uses the same bar and is fixed too.
  - The contact card no longer wraps the email on mobile.
- **Product pages:**
  - The RRP and "You save" line now shows (it never had).
  - The BGG line is hidden on RPGs and accessories, and rating counts have a comma.
  - "More for [system]" finds the system collection.
  - RPG genre pills come from `rpg.genre`, and RPG categories show short labels (snippet `advent-rpg-kind`).
  - Accessories get the "Details" tab.
  - The jump link reads "Full game details" or "Full book details".
  - The frame lines are gone, there's a line above the price, the vendor link is grey, and thumbnails show on mobile.
- **Collections and cards:**
  - Out-of-stock cards show "Out of stock" with an outlined Notify me button.
  - Supplier, preorder and coming-soon cards show the design's availability lines.
  - The stats line no longer prints raw JSON.
  - The mobile grid has a 12px gap.
  - Pagination has chevrons and a "Showing x-y of z" line.
  - Roleplaying has the design's spacing and square system tiles.
  - Also fixed: the promo tile, the preorder steps, the filter column width, the product count format and "to" in the price filter.
- **Other pages:**
  - Search cards match the collection cards.
  - "View all" links are blue with a chevron.
  - Home carousels have a mobile gap, and New to preorder sits on a grey band.
  - Brands A-Z shows two columns on phones.
  - The blog intro is centred, and the "Need a hand?" band has its tint and an orange button.
  - The article hero fills the column.
  - The brand page promo tile is hidden.

## Still different, needs admin or data
- **Filters:** Search & Discovery has a duplicate "Stock" group, and every collection shows the full board game filter set.
- **Payment icons in the footer:** these appear once payments are enabled.
- **Product data:** game videos, staff notes, SEO copy, and accessory sleeve size and pack details.
- **Not built:** the wishlist heart in the buy row, and the brand page "Best sellers" carousel.
- **Not checked:** mobile, by eye, after these fixes.

# Menu card colours, mobile check and admin fields (26 November 2026)

- **Menu cards (live 26 November 2026):**
  - Each card's colour now follows its icon's colour, so a blue icon never sits on a yellow or orange card.
  - Menus never show collection or product photos.
  - Game lines (D&D, Alien RPG, Call of Cthulhu, Vampire, the LCG and miniatures titles) show text only, with no icon.
  - The Board Games categories use the same stickers as the home page.
  - Files: snippets/advent-menu-icon.liquid, sections/header.liquid (PATCH 33), assets/advent.css.
- **Mobile (390px):**
  - No sideways scrolling on home, collections, product, About, Help, Brands, blog or search.
  - Checked by eye and nothing broken: home, product, About, Help, Brands, Just Arrived, Roleplaying and the menu drawer.
- **Product metafields:** 50 pinned, which is Shopify's limit. They're ordered content first (summary, staff note, notice, RRP), then availability and supplier, game details, BGG data, related products, accessory specs, RPG, and the filter fields last.
- **Unpinned product fields** (still editable under "View all"): sync IDs (Ashop, LPG, Asmodee, Meeple, Aetherworks), RPGGeek ID, Reimplemented by, Integrates with, No supplier fallback, and the Search & Discovery fields (managed in that app).
- **Collection metafields:** new "Menu subtitle" definition (theme.label: the line under each name in the mega menu), plus SEO heading and SEO text, all pinned.
- **Not created:** a product "Custom badge" (theme.label) field. There's no room under the 50-pin limit and it isn't used yet.

# Product URLs and breadcrumbs (26 November 2026, Sophie's SEO feedback)

- **Product URLs:** product cards link to /products/handle, never /collections/x/products/handle. This uses the Enterprise setting `card_url_within_coll`, now off in settings_data.
- **Breadcrumbs:** every product shows Home > Collection > Product (PATCH 34). The collection is the game type first (Strategy, Thematic and so on), then the RPG system, then the department (Roleplaying, Accessories, Expansions, Board Games). Checked Five Tribes (Strategy), an RPG map set (Roleplaying) and a sleeve pack (Accessories).
- **Brand link:** the brand name above the title links to its brand collection on every product checked (10 of 10). A product with no vendor set shows no brand.

- **Menu icon clipping fix (26 November 2026):**
  - **Cause:** the style guide SVGs use masks with fixed ids. When the same icon (e.g. Expansions) was inlined in several menus, the browser used the copy in a hidden menu, and the visible one lost its dark outline.
  - **Fix:** menu icons now load from their asset URL. Card icons are images; line icons are a CSS mask filled with the link colour (.advent-line-ic). No inline SVG is left in the theme.

# Admin follow-ups from the CMS meeting (27 November 2026)

From the "Advent Games CMS Run Through + Middleware Q's" call (Fireflies, 26 November).

- **Supplier IDs pinned:** LPG Item Number, Asmodee/VR Item ID, Meeple Code and Aetherworks SKU now sit with the other supplier fields, after "Own price". To stay at 50 pins, the four derived filter fields (Player Count, Play Time, Age and Complexity filter) are unpinned. The import sets those, so nobody edits them by hand.
- **Field descriptions:** fields filled by the BGG import now start with "From BGG.", and the BGG ID description says it drives them. The four supplier fields have descriptions. Six fields can't be edited while smart collections use them (BGG Type, Categories, Min/Max Players, Complexity, BGG Rank), so Min and Max Players still have no description.
- **Availability filter:** Search & Discovery had two groups (Shopify's own Availability and our Stock). The standard one is removed and Stock is renamed Availability, as in the design: Available from supplier, In stock, Out of stock, Preorder.
- **Brand collections:** handles match the vendor names, all use the `brand` template and collection kind Brand. Names with apostrophes or accents already redirect (e.g. `/collections/adam-s-apple-games`, `/collections/alion-by-dr`).
- **Old category redirects:** none of the 143 rows in `handoff/collection-redirects.csv` are in the store yet, and all 110 targets exist. Don't import them: Sophie imports all redirects after the content freeze the day before go-live, from a fresh crawl.
- **Accessory type:** there's no field. Dice, Play Mats, Miniatures, Tokens & Scenery, Inserts & Organisers come from the old category IDs (`advent.ashop_category_ids`) plus title matching; Coins, Play Mats and Component Upgrades also use title rules. New accessories only land in the right group if their title matches, so Dean needs a field or a tag to set it himself.
- **Still open:** every collection shows the full filter set (Search & Discovery filters are store-wide; a filter only hides when no product in the collection has a value).
- **Gift cards:** Ben's $20 and $50 Gift Voucher products are active and in the Gift Cards collection, but not published to the Online Store, so the collection shows nothing on the site.
- **Home reviews:** the "What our customers say" section is hidden (`disabled` in index.json) because it only had placeholder quotes. Advent has no Google Business Profile or Google reviews to pull from, and its Trustpilot page has one review (3.7), so there is no review app to install yet. Turn the section back on once Dean has a real review source.
- **FAQ:** the two unwritten questions ("Do you price match?" on product pages, "Why are board games expensive in Australia?" on Help) are deleted. Dean can add them back in the theme editor if he wants them.
- **Brand page "Best sellers" carousel:** dropped for launch. There's no per-brand sales data to fill it automatically.
- **Gift cards:** Jake is publishing the two vouchers to the Online Store.

# Structured data and wishlist v1 (27 November 2026, on the preview theme)

Built on "Advent menu icons (preview)" (#160970703040), checked there, then pushed live on 30 November 2026 (13 files, live matched the repo apart from these changes). On live, checked in the theme editor: header heart, product page heart and the wishlist page empty state. Preview link: `https://advent-games-017wrq2h.myshopify.com/?preview_theme_id=160970703040`.

- **Product structured data** (PATCH 35):
  - Availability follows Advent's stock state. Preorders now say PreOrder (they said InStock), with the release date.
  - The RRP is the strikethrough price.
  - Board games and expansions are typed as Product and Game, with players, age, designers, year, genre (BGG categories), mechanics, and awards (winners only).
  - Labelled details: play time, complexity, BGG rank and rating, artist; RPG system, genre and type; sleeve size, pack and finish.
  - The BGG or RPGGeek page is listed as the same item. Videos, expansions, base game and "Made for" are linked.
  - The BGG rating is a labelled detail, never a star rating, because Google only allows star ratings from the store's own customers.
  - Checked on Five Tribes, Whims of the Sultan (expansion), Radlands, Parks: Europe (preorder), an RPG map, a playmat and a One Piece display: every block parses.
  - Not yet run through Google's Rich Results Test (the store is password protected).
  - 30 Nov: description spacing fixed and pushed live. Paragraphs and line breaks had run together ("Games.You are"). Checked live on Wingspan and its European Expansion.
  - 1 Dec: nothing is ever marked BackOrder (Dean: Australians hate backorders, and Meeplewatch shows it). Anything buyable that isn't a preorder says InStock (including `at_supplier`); preorders say PreOrder; anything that can't be bought says OutOfStock, including `ordered` (Dean: sold out, reordered from the supplier, not buyable on the site). Pushed live.
  - 1 Dec: Dean's old stock categories map one to one to `advent.availability_state` (Ben confirmed): InStock 4560440 = in_stock, Supplier 4560443 = at_supplier, OutofStock 4562092 = out_of_stock, OOSOrdered 4617691 = ordered, NoSupplier 4560441 = no_supplier. Admin filtering on the field was already on. Six saved product views added in Products: "Stock: In stock", "Stock: Supplier", "Stock: Preorder", "Stock: Out of stock", "Stock: OOS ordered", "Stock: No supplier". Not done: an "on order, back soon" note on product pages for `ordered` (offered to Dean, his call).
  - Awards are capped at 10, in BGG's order, so some notable wins can be left out (Wingspan's Kennerspiel des Jahres is past the 10th).
- **Cart drawer promo** (PATCH 38, live 30 Nov): the "New to preorder" box reads "Explore pre-order games" and shows the Preorders menu icon instead of the Euphoria box shot, so it never goes out of date. Dean can still pick an image in the theme editor (Cart drawer > Media promotion) to promote a big release, and clearing it brings the icon back.
- **Header icons** (PATCH 39, live 30 Nov): account, wishlist and cart use the design's matching line icons (same size and stroke), evenly spaced, with the wishlist and cart counts in the same position.
- **Blog for launch (30 Nov):** the old AShop blog has only two 2013 stubs (a title-only post on board game prices and "Sign up to receive special discount coupon!"), so nothing was migrated. Six of the seven sample articles are set to Hidden in Content > Blog posts (not deleted). "Our new website is live" stays visible, and the home hero now links straight to it (was `/blogs/news`). It has only the one-line excerpt, no body, and is dated 1 Nov: Dean to write the launch post, then update its text and publish date. While it's the only article, "Related articles" on it shows itself.
- **Menu card icons (30 Nov, live):** the icon on each mega menu card now sizes to the card's height with 10px clear top and bottom (92px on a 112px card), like the home "Find your next game" tiles. They were 38% of the card's width (about 115px), so they clipped at the top and bottom edges.
- **Shipping and GST (30 Nov):** see `handoff/shipping-setup.md`. Flat rates set up in the Australia market ($15 standard, free from $300, free pickup and Order additions; $10 metro rate added but inactive until a postcode app is installed). GST collection turned on with Dean's ABN, including on shipping. App installs are blocked until identity verification is done in the admin. Dean is getting the Australia Post API key for Starshipit.
- **Help & FAQ:** FAQPage structured data for the 22 questions. Not on product pages (duplicate content).
- **Organization:** now OnlineStore, with the footer's email and phone, Sydney NSW, Australia. Social links are still empty because none are set in theme settings.
- **Wishlist v1** (PATCH 37). No app and no login: the list is saved in the shopper's browser.
  - Hearts on product cards and beside Add to cart on product pages. Header heart icon with a count.
  - `/pages/wishlist` (page created in the store, template `page.wishlist`) shows the saved games as normal product cards with live price and availability.
  - "Add in-stock items to cart" adds everything buyable now (in stock or from supplier, not preorders or sold out) and opens the cart drawer.
  - "Share wishlist" copies a link (`?items=handle,handle`), or opens the share sheet on phones. Whoever opens it sees the list with "Save to my wishlist".
  - Products that no longer exist drop off the list. Adds and removes go to GTM as `add_to_wishlist` / `remove_from_wishlist`.
  - Tested on desktop and at 390px.
  - Limits: one device and browser per list, and no back in stock or price drop emails (that would need an app).
  - The page wording (empty state, shared list text, messages) is placeholder microcopy, editable in the theme editor under the "Advent: wishlist" section.
- **Policies (1 Dec):** refund and shipping policies added in Settings > Policies, written from the Help page wording plus the standard Australian Consumer Law sentence (draft in `handoff/policies-draft.md`). Both return 200 and the footer's "Returns & damages" and "Refund policy" links now work. Dean to review. The shipping policy states the $10 metro rate, which stays inactive until Courier Logic is approved after the transfer (its charge can't be accepted on a client transfer store).
- **Store email (1 Dec):** store contact email changed from ben@qagency.com.au to dean@adventgames.com.au. The sender email for customer notifications now shows dean@adventgames.com.au as Unverified: Dean must click the verification email. New-order staff notifications go to Ben and Dean (both all orders); remove Ben once the middleware is settled.
- **Time zone (1 Dec):** store time zone changed from US Eastern to (GMT+10:00) Sydney, `Australia/Sydney` (Jake confirmed). Order times, reports and the Monday order summary now use Sydney time.
- **Gift voucher (1 Dec, Jake asked):** the $20 and $50 vouchers are now one "Gift Voucher" product (`/products/gift-voucher`, old `/products/20-gift-voucher` redirects) with a Denomination option: $20, $25, $50, $75, $100, $150, $200, $300. The $50 product is archived, not deleted; cards already issued keep working. New template `product.gift-card` (pushed live): Enterprise's variant picker as buttons, gift recipient option, description, no game, stock or shipping blocks. Description and search listing no longer say "valid for 12 months" (Australian gift cards must last at least 3 years; the store is set to never expire). Still to do: the product images show the old "$50 Gift Voucher" artwork, so Dean needs a value-free image; new variants have no SKU (the $20 one is ADVENT20).
- **Gift card availability (1 Dec):** gift cards get their own state, `digital`, in `advent-pdp-state`, so cards (and the product page block, if used) say "Emailed instantly" in green instead of falling back to "Available from supplier · ships in 2-7 business days". Wording is in `advent.availability.digital` / `digital_text` (Edit theme content). The wishlist's "Add in-stock items to cart" skips gift cards, since a value has to be chosen. The voucher's Availability State (`no_supplier`, from the import) is cleared so the Availability filter no longer counts it as out of stock. Ben: the product import should leave gift card products alone, or it will set that field again. Pushed live.
- **Gift voucher links (1 Dec):** all three links to `/collections/gift-cards` now go to `/products/gift-voucher`: main menu (Sale > Sale > Gift cards), Footer: Advent Games > Gift cards, and the home "Buy a gift card" button. Not added to the orange top bar, because the main menu already has it (under Sale). The "Main menu (preview)" menu, used only by the preview theme, still points at the collection.
- **Collection grid promo (1 Dec):** the "New to preorder" card promotion on `collection.json` and `collection.brand.json` now matches the cart drawer promo: the Euphoria image is removed from the setting, the link reads "Explore pre-order games", and with no image picked CSS shows the Preorders icon on the sky tint (advent.css, "Collection grid promo"). Picking an image in the theme editor brings back a box shot and the yellow. Pushed live, checked on Board Games.
- **Collection default sort (1 Dec, Jake):** the 48 main collections (Board Games, Card Games, Expansions, every category and player count, Preorders, Coming soon, Roleplaying and its series, Accessories, Sale, Gateway games) now default to Newest (`CREATED_DESC`). Best selling showed mostly out-of-stock games first, with no sales data yet. Best Sellers stays best-selling, Staff Picks stays manual, Just Arrived and New to Preorder were already Newest. The ~900 brand collections stay on "Most relevant", which gave the same first page as Newest when checked. BGG rank sorting is dropped (Dean decided against it; Shopify can't sort collections by a metafield without a paid search app). Newest depends on product created dates, so Ben's fresh import order sets what shows first.
- **Player count menu cards (1 Dec):** Solo and Two-player now use the style guide's blue icons (`ag-solo.svg`, `ag-two-player.svg`) on the blue tile, like 3-4 players and Big groups (6+). Solo was the home page's orange die sticker on an orange tile; Two-player was the dice sticker. Changed in `snippets/advent-menu-icon.liquid` (sticker and tone lists) and the Solo tile colour in advent.css. The home "Find your next game" tiles still use the stickers. Pushed live.
- **Store transferred (1 Dec):** Dean accepted the transfer and chose Basic; payments set up by Dean. Q Agency kept access: the Dev Dashboard lists Advent as Collaboration, Active. Checked: admin and settings open, Shopify CLI lists and reaches the themes, all apps still installed (including Advent Custom Middleware) and manageable. Users (staff management) is now Dean's only. The Shopify connector needs reconnecting after the transfer. Courier Logic can now be approved (US$5/month; needs Jake's or Dean's OK), then the postcode rules and the $10 rate.
- **Article featured image (2 Dec, Dean):** the blog post hero was a full-page-width strip cropped to 520px tall (about 3:1), so ordinary photos lost their top and bottom. It's now a 16:9 frame, capped at 1040px wide, rounded (advent.css, "Article hero"). Dean's launch photo now shows whole. His upload is only 800px wide, so a 1600px-wide version would look sharper. Pushed live, checked on the launch post.
- **Google accounts check (2 Dec, data@qagency.com.au):** no Google Business Profile for Advent Games among the 66 the data@ account manages, and none shows on Google Search or Maps. Dean needs to create and verify one before there's a review link. Analytics: GA4 property 560440375 (stream "Advent Games", G-LN24CV51LX) is fed by Tag Manager container GTM-TCCNXF3M ("GA4 Base Tag", all pages), which the theme loads from Theme settings > Custom HTML (head) plus the noscript iframe in `layout/theme.liquid`. The published container sends to G-LN24CV51LX. Gap: Shopify checkout doesn't run theme code, so checkout steps and purchases aren't tracked. Fix: the Google & YouTube app linked to the same property (then drop the GTM GA4 tag to avoid double page views), or a Customer events custom pixel.
- **Order additions (2 Dec, Jake and Ben):** switched to Ben's coupon-code approach. The "Order additions" shipping rate is Inactive; the Help page FAQ (`page.help.json`, pushed live) and the shipping policy describe the emailed order additions code. See `handoff/shipping-setup.md`.
- **Product data feed (2 Dec, for Meeplewatch):** `templates/collection.feed.liquid` outputs JSON at `/collections/all?view=feed&page=1` (250 products a page, 45 pages, about 2.5 s a page). Per product: URL, title, publisher, type, tags, image, price, compare-at, RRP, SKU, barcode, available, `state` (same snippet as the product page: in, supplier, preorder, coming, out, digital), raw `stock_status`, ETA, release date, BGG ID/rank/rating/complexity, players, play time, age, year, expansion, designers, categories, mechanics, created date. Tested pages 1, 2, 23 and 45: valid JSON, no duplicates. Served as text/html by Shopify. Not linked anywhere. Don't give crawlers a `sort_by` URL (robots.txt disallows it). Works once the storefront password is off.
- **Launch checklist (2 Dec, Jake):** payments and bank transfer set up by Dean. Custom domain and storefront password come off at launch (today or tomorrow, waiting on Dean's changes). Redirects (pages and old images) are Sophie's. Shipping done; until the Australia Post API key arrives Dean adds tracking by hand. Footer ABN checked: it shows 76 649 386 212, which matches Dean's ABN on ABN Lookup, so nothing to do. Founding year: Dean's call later. The "More on the way" note for `ordered` items: Dean doesn't want it, not built.
- **BugHerd round 4 (2 Dec, Dean's 55 comments):** 26 simple tasks moved to To do and done unless noted; decisions stay in Backlog. Done:
  - Hidden: Best Sellers and Staff picks (home sections and main menu items).
  - Product page: payment line adds bank transfer; delivery and returns text per Dean; short summary under the title; designer, category and mechanic links open the product's collection filtered (they used a text search that couldn't match).
  - Menu overlay no longer flashes grey; carousels move a full row; empty search with a department picked opens that department.
  - Filters: design's range controls built on the existing band fields (Players from-to with 1-6+ chips, Play time and Complexity sliders, Youngest player dropdown); "Coming soon" option in Availability (Expected Arrival months); zero-result options hidden; only Availability open by default; no "Show more" for one stray value; clipped first checkbox fixed; toolbar and banner counts follow the filters.
  - Collections: products per page 48/96/200 in the toolbar (design had it); the promo tile no longer leaves a lone product; Euro Heavyweights is now automatic (complexity over 3.49, 714 products); Roleplaying "Shop starter sets" opens the Quick Start / Fast Play filter; Shop by system shows the six biggest system collections.
  - #7 (where to change the sale banner image) is an answer for Jake to post.
- **Found while checking:**
  - Release Date is empty on every product, so in-stock preorders (Namiji, Braided Skies) show as ready to ship; Ben's middleware needs to keep them `preorder` until release or fill Release Date.
  - BGG Type is on only 3,240 products (no fallback subtypes), which is why Strategy, Family and Thematic are short of Dean's counts; game-type collections also leave out expansions.
  - The design's "BGG rank" sort was never built; it needs collections on manual sort, reordered by rank (a job for Ben's middleware).
- **Starter sets menu link (2 Dec, Jake):** main menu Roleplaying > Browse all > Starter sets now opens `/collections/roleplaying?filter.p.m.rpg.product_kind=Quick+Start+%2F+Fast+Play+Rules` (44 products), the same as the Roleplaying page's "Shop starter sets" button (#41). The `rpg-starter-sets` collection (43) is no longer linked from the menu; it differs by 4 starter sets not in Dean's Quick Start category and 5 Quick Start books not in the collection.
- **Searchanise trial (2 Dec, for Dean's #15, #19–23, #26, #33, #51):** installed by Jake (14-day trial). It switched itself on for the live theme at install; turned off there (app embed disabled, saved) and running only on a duplicate, "Advent build (Searchanise test)" #161269940416. Set to "Redirecting Shopify collections links" (collection links go to `/pages/search-results-page?collection=<handle>`). 10 metafields added as filters (complexity, min/max players, max play time, year, BGG rank, availability state, categories, mechanics, BGG type); full re-index about 35 minutes.
  - Works: the whole catalogue (10,000+) filters fine, so the 5,000 limit is gone. Number fields are range sliders with from/to boxes (complexity 3.5 and over across everything = 714). Each filter has a Selection operator, OR or AND.
  - Not out of the box: sorting by BGG rank (API says the field isn't sortable; needs Searchanise support, the Advanced plan includes up to 2 h a month of their custom changes). The results page is Searchanise's own layout, so it would need restyling to match the design, and our band sliders, Coming soon option and per-page control wouldn't carry over.
  - Cost: 11k products needs the Advanced plan (up to 15k products), US$89 a month or US$74 a month billed annually.
- **Home reviews (2 Dec):** reviews section back on with three Facebook reviews (Edward G., Rebekah V., James F.). Enterprise caps the section at 5. More in `handoff/facebook-reviews.md`.
- **Raw fields for sliders (3 Dec):** checked in Search & Discovery (preview only, nothing saved). `bgg.weight` has 39 values (1.0 to 4.8, one decimal), `bgg.max_players` about 24, `bgg.year_published` about 55. All under Shopify's 100-values-per-filter limit, so #20 (3.5 cut-off), #33 (solo only) and #51 (year slider) can be built on the raw fields with no import change. Not built yet.
- **Complexity 0.1 steps, Solo only, Year published (3 Dec, BugHerd #20, #33, #51):** built on the raw fields, with no import change.
  - **Complexity** now filters on `bgg.weight` with a 1.0 to 5.0 slider in 0.1 steps and a readout. 3.5 and above on Board Games = 361.
  - **Players** has a "Solo only" chip (Max players = 1).
  - **Year published** slider sits after Youngest player: "Before 2000", then each year up to 2027.
  - Search & Discovery: the old band Complexity filter was removed. Complexity (BGG weight), Year published and Max Players were added (Max Players is hidden by the theme).
  - Tested on Board Games and pushed live.
- **Play time on raw max play time (3 Dec, BugHerd #19):** Dean asked whether Play time used the bands or the real play times. It now filters on `bgg.max_playtime` (57 values, 2 to 6,000 minutes): a slider with stops at 15m, 30m, 45m, 1h, 90m, 2h, 3h, 4h and 4h+. "Up to 45m" on Board Games = 1,629, every one finishing in 45 minutes or less. The old band filter was removed from Search & Discovery; old `playtime_band` links are simply ignored. Tested on Board Games and pushed live.
- **Players slider (3 Dec, BugHerd #23):** Players is now a 1 to 8+ slider on `bgg.min_players` and `bgg.max_players`. A game shows when its whole player range sits between the handles: 2 to 2 = two-player only (318 on Board Games), 1 to 1 = solo only (replaces the "Solo only" chip), 2 to 4 leaves out a 4-8 game. 8+ leaves the top open. The old Player Count (filter) based filter was removed from Search & Discovery.
- **BugHerd backlog round (3 Dec):**
  - **#22 done:** Category and Mechanic filters in Search & Discovery set to "AND condition", so picking two categories shows games with both (Fantasy 658 + Dice 407 = 81 on Board Games). Other filters stay OR. Saving these shows Shopify's "empty swatches" prompt; confirm Save (the theme shows the values as text).
  - **#56 done:** product page stat box on mobile keeps 3 stats on one row (the 2x2 grid left an empty cell); a single stat spans the box (`advent.css`).
  - **#44 done:** Gift cards moved out of the Sale dropdown to a top-level main menu item after Sale, linking to the existing Gift Cards collection (`/collections/gift-cards`, 1 product). Footer "Gift cards" link unchanged.
  - **#37 not changed, needs a decision:** Spiel des Jahres, Kinderspiel des Jahres, International Gamers Award and Meeple's Choice match Dean's old Ashop categories OR BGG honours (Winner values only). Deutscher Spiele Preis is honours only already. Honours only would take Spiel des Jahres from 99 to 31 (previewed, not saved), so the old categories probably include nominees or recommended games. Old Spiel des Jahres category IDs, for reference: 4501932, 4534050, 4544742, 4555069, 4519394, 4621930, 4620346, 4621817, 4584848. The "Award Winners" collection (119, old categories only) isn't in the menu.
  - **#8 partly done:** the reviews are back. No "Leave us a Google review" link yet: there's no Advent Games Google Business Profile in either Q Agency Google account and no public Maps listing, so Dean needs to share his profile's review link (or set one up).
- **Jake's calls on the backlog (3 Dec):**
  - **#34 done:** in Search & Discovery, Availability's "Available from supplier" group was removed and `at_supplier` added to the In stock group, so supplier stock filters as In stock. Cards and product pages still say "from supplier".
  - **#59 done:** search dropdown lists title matches first (PATCH 44). Ricochet Robots is now first for "ricochet". The full search results page already had it first.
  - **#48 done:** product page "Game details" rows link out. Collections where they exist: publisher (brand collection), game type (Strategy, Family, Party, Thematic, Wargames, Abstract, Kids; Customizable uses the filter), RPG system (system collection, else Roleplaying filtered). Filtered lists on the product's department collection: designer, artist, category, mechanic, year, RPG category (first kind value). Players, play time, age and complexity aren't linked.
  - **#52 / #57 done:** Dean's pins were on the buy box's "You might also need..." block (complementary products). Its layout was saved as "slider", which Enterprise doesn't have, so it fell back to a stacked list; it's now "carousel" (one at a time with arrows, up to 5). `templates/product.json` was saved from live, which also keeps the editor change that put the summary after the BGG line. Also, the "Expansions and accessories" row (and the other product rows: series, RPG system, sleeves) is now Enterprise's carousel on mobile and desktop, up to 12 products, 2 per view on mobile, round arrows under the row on desktop as on the home page.
  - **Mobile menu:** the drawer is white with ink text on mobile, like the desktop dropdowns (it took the header's sky blue). Not checked on a real phone.
  - **#8:** Done. No Google Business Profile yet, so Facebook reviews only.
- **Dates, preorders and search (3 Dec, BugHerd #3, #4, #10, #13, #18, #29, Namiji search):**
  - All 11,005 products were created 30 Nov 11:00-12:00 (the import). Created dates can't be backdated, so "Date, new to old" is import order. `advent.arrived_at` is the import date (30 Nov) on 9,459 products, out-of-stock ones included. Release Date is empty on every product.
  - Collection conditions now use Dean's old AShop categories (from his old site's menu): **Just Arrived** = Ashop Category IDs 4554354 (473, Dean expected about 473; was tags new-arrival or back-in-stock, 1,363). **New to Preorder** = category 4560837 AND tag preorder (325; was every preorder, 1,547). **Coming Soon** = category 4566077 AND tag preorder (195; drops Namiji and Braided Skies, which are in stock).
  - Even Odds (#3): `preorder` with ETA December 2026, so it is a preorder that is also Coming soon. It topped "newest" only because it was among the last products the import created.
  - Search dropdown: Shopify "corrects" some real names into other words ("namiji" returned Familiar games, "braided" returned Raiders). `predictive-search.js` now asks for each word in quotes (exact) first and uses the normal fuzzy search only when that finds no products, so typos like "wingspam" still find Wingspan (PATCH 45). The two Namiji products are different editions: Stonemaier (`namiji`, in stock) and FunForge (`namiji-2`, out of stock).
  - **Product videos (#60 done):** "Watch before you buy" now reads `bgg.videos` (JSON list of {role, url, title, date}, 1,674 products), up to 3 per product, ordered How to play (`instructional`, `howtoplay`), Overview (`summary`), Spotlight (`focus`), Review, Playthrough, then anything else. Label = role, subline = video title, YouTube thumbnail, opens on YouTube. Falls back to YouTube/Vimeo product media when the field is empty.
  - BugHerd: all 21 open tasks tagged `post-launch` (none block buying or seeing orders).
- **#37 award nominees (3 Dec), future work:** Dean asked whether the award collections can include every title that mentions the honour (winners, nominees, recommended; Kinderspiel and Kennerspiel too). `bgg.honors` holds one value per year and award, with inconsistent wording ("2014 Kennerspiel des Jahres Nominee", "2013 Spiel des Jahres Kennerspiel des Jahres Nominee", "2012 Spiel des Jahres Kennerspiel Nominee", "2005 Spiel des Jahres Kinderspiel Recommended", "1998 Spiel des Jahres \"Children's Game\" Winner"...). Shopify collection conditions only match exact values, so each collection would need well over 100 values, kept up every year. Proposed: the import writes a simple award-family field (e.g. `advent.award_families` = Spiel des Jahres, Kennerspiel des Jahres, Kinderspiel des Jahres, any year or level), then each collection is one condition. Collections unchanged for now (old categories OR BGG winners).
- **Search while typing (3 Dec, Dean's #59 follow-up):** part-words were treated as typos ("rico" gave Iconoclash, "spag" Pagan games, "eldr" Thieves of Eldris). The dropdown now matches the last word as a prefix and ranks by relevance instead of in-stock first (PATCH 46). Checked letter by letter: rico/ricoc/ricoch = Ricochet Robots, eldr = Eldritch Horror, spag = Spaghettin, even = Even Odds, namiji, wingspam (typo) = Wingspan, braided skies, ark nova, ticket to, root all first. Trade-off: out-of-stock editions can now sit above in-stock ones (e.g. "catan" lists the 3D Edition, out of stock, before the 6th Edition).
- **Time-based collections, longer term (3 Dec):** the old-AShop-category conditions on Just Arrived, New to Preorder and Coming Soon are a launch stopgap; they freeze once AShop categories stop being maintained. Asked Ben (list item 1) to have the sync own `new-arrival`, `new-preorder` and `coming-soon` tags with 30-day windows (or Shopify Flow does the windows from correct dates); collections then go back to tag conditions.
- **Time-based collections after AShop closes (3 Dec, Jake):** AShop is being shut down, so the old-category conditions are a launch-day snapshot only. Spec sent to Ben (list item 1): tags `new-arrival` (arrived in last 30 days, from `arrived_at`), `new-preorder` (became a preorder in last 30 days), `coming-soon` (preorder with ETA), set from historical data at import and maintained by the middleware, with a daily job (middleware or Shopify Flow) removing expired ones. Then Just Arrived / New to Preorder / Coming Soon switch to those tags.
- **#49 honours, after launch (Jake, 3 Dec):** `bgg.honors` is on 1,905 products but not shown anywhere. Plan: an "Awards" row in Game details listing wins, the rest behind "+ N more".
- **Google Merchant Center (3 Dec):** Dean's existing Merchant Center (5880970487, reached via the data@qagency Google login) already has www.adventgames.com.au verified and claimed. The old site verifies it with a `google-site-verification` meta tag; the same tag is now in the Shopify theme head (PATCH 47), so verification survives the domain switch (it's only visible once the storefront password is off). Dean should skip the "Verify that you manage www.adventgames.com.au" step in his new setup, which would create a second Merchant Center and take the claim from this one. After launch: connect this account in Shopify's Google & YouTube app to sync products.
- **Google reviews link (7 Dec):** Dean's Google Business Profile review link is https://g.page/r/CTycGBNiao7oEBM/review. Home "What our customers say" now has "Leave us a review ›" in its header (PATCH 48), pushed live and checked on the storefront (right of the heading, opens in a new tab). Launch post: Dean's own version already has a "One more new thing: Google reviews" section with "[Leave Advent Games a Google review]" linked to the same URL, so nothing to add there.
- **Time-based collections check (7 Dec, before launch):** conditions unchanged (Just Arrived = old category 4554354, 472; New to Preorder = 4560837 + preorder tag, 324; Coming Soon = 4566077 + preorder tag, 195). Since Ben's latest import: `back-in-stock` tag gone; `new-arrival` is on exactly the same 472 products as Just Arrived; no `new-preorder` or `coming-soon` tags yet. `advent.arrived_at` now holds historical dates (Sushi Go!: Chef's Special 20 Nov 2026; Barenpark 11 Apr 2004, which looks wrong for a 2017 game), not the import date. Created dates unchanged (all 30 Nov), so "Date, new to old" is still import order for existing products. Namiji: `in_stock`, ETA still "December 2026", release date empty (release-date rule not in yet). Unknown from the data: whether the middleware adds/removes `new-arrival` on its own going forward.
- **Middleware tagging, read from qagencyau/Advent-Games-Supplier-Sync (7 Dec, read only):**
  - On a stock arrival (Advent qty from 0 or less to above 0) it sets `advent.arrived_at` = today, tags `new-arrival` (first time stocked, `arrived_at` was empty) or `back-in-stock` (restock), and removes `preorder` (`src/engine/plan.ts`). A preorder released at a supplier with nobody waiting also gets `new-arrival`.
  - The nightly run (02:00 Sydney) removes `new-arrival` / `back-in-stock` once `arrived_at` is older than the tag window, default 30 days (middleware Settings). Products with no `arrived_at` are never expired.
  - Nightly it also reorders the Just Arrived (and a `back-in-stock`) collection newest `arrived_at` first, but only if the collection is set to Manual sort.
  - Not in the middleware: `new-preorder` or `coming-soon` tags, and any use of `advent.release_date`. Supplier-feed release dates only matter when a preorder has no Advent stock; once Dean has stock it goes `in_stock` regardless of street date.
  - So: Just Arrived can safely move from the old category to tags `new-arrival` OR `back-in-stock` (same 472 today; sampled tagged products have real arrival dates of 20 to 29 Nov 2026). New to Preorder and Coming Soon stay frozen on old categories until Ben adds tags.
- **Just Arrived switched (7 Dec, Jake OK):** condition now Tag is any of `new-arrival`, `back-in-stock` (473 incl. 1 draft; 472 on the storefront), sort Manual so the middleware's 02:00 run orders it by `arrived_at`. Old condition was Ashop Category IDs 4554354 (same products).
- **Missing from the middleware for the other two (sent to Ben):** the `preorder` tag is Dean's (the middleware only removes it on arrival); no `coming-soon` or `new-preorder` tags exist. Ask: (1) managed tag `coming-soon` on while the product has `preorder` and `advent.eta` is set, off otherwise; (2) managed tag `new-preorder` when a product first gets `preorder` (store the date, e.g. `advent.preorder_since`), removed by the nightly expiry after the tag window or when `preorder` goes; seed the current 324 in category 4560837 with a date so they expire. Then New to Preorder / Coming Soon switch to those tags.
- **Klaviyo back in stock (7 Dec, Jake asked):**
  - Klaviyo (account "Advent Games", public key UtTzjy) connected to Shopify via the Klaviyo app. Shopify email subscribers sync to Klaviyo's "Email List"; Klaviyo-to-Shopify sync limited to existing customers (back-in-stock sign-ups don't become Shopify customers). Klaviyo app embed left off (not needed). Product catalogue sync was still running on 7 Dec (about 11k items, hourly updates).
  - Product page "Notify me" (`advent-site.js`) now posts to Klaviyo's client back-in-stock API for the selected variant and shows "Thanks. We'll email you as soon as it's back." If Klaviyo refuses (e.g. variant not synced yet) or can't be reached, the form posts as before and Dean gets the request by email.
  - Klaviyo flow "Back In Stock Flow - Standard" is live: on sign-up, waits until the item is back, then sends "The wait is over!" from Advent Games <dean@adventgames.com.au> (template with product image, name and "View Product"). Back in stock settings: minimum 1 unit, notify all at once. Smart Sending off.
  - Tested: Potion Explosion (out of stock) sign-up through the real form, accepted by Klaviyo. A dummy profile bis-test@example.com exists from testing (subscribed to Potion Explosion); delete it in Klaviyo > Profiles if wanted.
  - Known gaps: Klaviyo goes by Shopify stock, so a game arriving before its street date notifies early (needs Ben's release-date rule), and a product that becomes orderable "from supplier" without Dean's stock going up won't notify.
- **Klaviyo branded sending domain (7 Dec):** Klaviyo will soon skip flow emails without one (the back-in-stock email shows that warning). Set up as send.adventgames.com.au (Marketing, dynamic routing), waiting on DNS. Records for Ben:
  - NS `send` → ns1.klaviyo.com, ns2.klaviyo.com, ns3.klaviyo.com, ns4.klaviyo.com
  - TXT `@` → `klaviyo-site-verification=UtTzjy`
  - Recommended as well (not listed by Klaviyo): TXT `_dmarc` → `v=DMARC1; p=none;` if the domain has no DMARC record yet.
  - Then Klaviyo > Settings > Domains > Verify.
  - 7 Dec check: nameservers still ns1/ns2.ashopcommerce.com; apex lookups (MX, TXT) came back NXDOMAIN while www resolved, so Ben should confirm Dean's mail (MX) records carry over in the switch.
