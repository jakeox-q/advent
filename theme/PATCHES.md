# Edits to Enterprise's own files

The repo is public, so Enterprise's files are not committed. These are the only changes made to them on the `Advent build (dev)` theme. Re-apply them after a theme update.

1. `layout/theme.liquid`: after `{{ content_for_header }}` add
   `{{ 'advent.css' | asset_url | stylesheet_tag }}`
2. `snippets/product-card.liquid`: just before the closing `</div>` of `.card__info-container` (after the quick add block) add
   `{%- render 'advent-staff-note', product: product -%}`
   The markup lives in our own `snippets/advent-staff-note.liquid`. It is hidden by `advent.css` everywhere except the Staff recommendations section.
3. `locales/en.default.json`: add `"advent": { "staff_note_byline": "Dean, Advent Games" }` (editable in Edit theme content).
4. `snippets/product-card.liquid` (two more hooks):
   - after the `product-label` render in `.card__media`: `{%- render 'advent-card-badges', product: product -%}`
   - after the top `price` render: `{%- render 'advent-card-stats', product: product -%}`
   Enterprise's own card labels are off (Theme settings > Product labels > position: none) so badges don't double up.
5. `sections/featured-collection.liquid`, `sections/product-list.liquid`, `sections/collection-list.liquid`: a text setting `advent_subheading` ("Subheading") after `title` in the schema, rendered after the section `</h2>` as `<p class="advent-section-sub">`.
6. `sections/announcement.liquid`: settings `link3` and `link3_label` after `link2_label`, rendered after link 2 (spacer classes adjusted so the last link has `no-spacer`).
7. `locales/en.default.json`: `advent.badges.*` and `advent.stats.*` wording for the card badges and stats row.
8. `locales/en.default.json`: `advent.wishlist.add` / `advent.wishlist.remove` labels for the card heart. The heart itself is ours (`snippets/advent-wishlist-heart.liquid`, `assets/advent-wishlist.js`), rendered from `snippets/advent-card-badges.liquid`. It saves to the shopper's browser until a wishlist app is chosen; remove its render line to take it out.
9. `sections/newsletter.liquid`: in the `form` block, remove `arrow_button: true` from the `newsletter-signup` render so the button shows its label instead of an arrow.
10. `locales/en.default.json`:
   - `newsletter.placeholder`: "Email address"; `newsletter.button_label`: "Sign up"
   - `sections.footer.copyright_html`: `&copy; {{ year }} {{ shop_name }} · ABN 76 649 386 212 · <a href="/policies/privacy-policy">Privacy policy</a> · <a href="/policies/terms-of-service">Terms &amp; conditions</a> · <a href="/policies/refund-policy">Refund policy</a>`

## Other pages (draft build)
11. `snippets/products-toolbar.liquid`: product count span before the sort block (`advent-tb-count`).
12. `sections/main-product.liquid`: the Add to cart label check also treats `advent.availability_state == 'preorder'` as a preorder.
13. `snippets/product-card.liquid`: `product_preorder` also true when `advent.availability_state == 'preorder'`.
14. `layout/theme.liquid`: breadcrumbs also show when `request.page_type` is `page` or `search`.
15. `locales/en.default.json`: `products.product.preorder` set to "Preorder now"; new `advent.*` keys: `availability`, `bgg`, `expansion`, `price`, `delivery`, `tags`, `pdp`, `tabs`, `specs`, `brands`, `contact`, `search`, plus extra `advent.stats` keys.


## Collection filters (24 November 2026)
16. `snippets/facet-filters.liquid`:
   - In the `liquid` block at the top of the filter loop, add `advent_long` (list filters with more than 12 values, not swatches), `advent_open` (only when `expand_filters` is on and the filter is active or among the first 3), and `advent_plural` (the label lower-cased and pluralised for the search placeholder).
   - For `advent_long` lists, render `<div class="advent-fsearch">` with a nameless `input.js-advent-fsearch`, then `<p class="advent-fsearch-empty" hidden>`, and wrap the `<ul>` in `<div class="advent-fscroll">`.
   - Long lists drop the `js-hidden` class and the Show more button.
   - The `<details class="filter">` `open` attribute uses `advent_open` instead of `section.settings.expand_filters`.
   - `.filter__count` prints the number without brackets.
   - Active filter pills prefix the filter label (e.g. "Players: 2") for every filter except Availability.
17. `locales/en.default.json`:
   - `products.filtering.applied_filters` is "Applied filters"; `applied_filter_count` (one and other) is "Applied filters ({{ count }})"; `filter_sort` is "Filter & sort".
   - New `advent.filters.search` ("Search {{ label }}...") and `advent.filters.no_match`.
18. `layout/theme.liquid`: after the `advent.css` tag add `<script src="{{ 'advent-filters.js' | asset_url }}" defer></script>`. Our `assets/advent-filters.js` filters the long lists as you type, in the capture phase so Enterprise doesn't reload results.

## Style guide icons (24 November 2026)
19. `sections/header.liquid`: menu link icons, four one-line inserts.
   - Before the child link title in the desktop dropdown (the `main-nav__item child-nav__item` link) and in the mobile/columns `child-nav__item` link: `{%- if child_link.links.size == 0 -%}{%- render 'advent-menu-icon', title: child_link.title -%}{%- endif -%}`.
   - At the start of both grandchild links (before `{%- if has_badges -%}` in the mega menu, and before the title in the drawer list): `{%- render 'advent-menu-icon', title: grandchild_link.title -%}`.
   - The mapping from link title to icon is in our `snippets/advent-menu-icon.liquid`. The icons are `assets/ag-*-line.svg` from the Digital Style Guide.
   - In the sidebar mega menu grandchild link, after the `{%- if grandchild_image -%} … </div>` block and before its `{%- endif -%}`, add an `{%- elsif mega_nav.type == "sidebar" and mega_nav.settings.show_collection_images -%}` branch. It renders `<div class="media relative mb-2 w-full grandchild-nav__image advent-nav-card" style="padding-top: …">{%- render 'advent-menu-icon', title: grandchild_link.title, card: true -%}</div>`, so links with no collection image still get a card with the department-colour icon.
20. `sections/header.liquid`, sidebar mega menu (Board Games) to match the design:
   - Before the child link title in the sidebar list: `{%- if mega_nav.type == 'sidebar' -%}{%- render 'advent-menu-icon', title: child_link.title, thumb: forloop.index -%}{%- endif -%}`, for a tinted 36px icon square.
   - Before the grandchild `<ul class="main-nav__grandchild …">` in the panel, a sidebar-only `<div class="advent-pane-head">` with the child title and a "Shop all …" link (`advent.menu.shop_all`).
   - After the child `{%- endfor -%}` that closes the list, a sidebar-only `<li class="advent-side-all">` linking to the top-level link (`advent.menu.all`, "All board games").
21. `locales/en.default.json`: `sections.header.go_to` set to "Shop all" (the per-column link, now shown on desktop column menus too); new `advent.menu.shop_all` / `advent.menu.all`.
22. `sections/promo-grid.liquid`: in the block text, `line2_text` renders as `<h1>` instead of `<p>` when `template.name == 'index'`, `section.index == 1` and it's the first block. That gives the home page its H1 (the hero headline); all other promo grids keep `<p>`.

## Product page buy box states (24 November 2026)
23. `sections/main-product.liquid`: the Add to cart label check (patch 12) also treats products tagged `preorder` as a preorder, so the button says "Preorder now" whenever the availability card says Preorder.
24. `locales/en.default.json`: `product_signup` wording for the sold out "Notify me" row: `label` and `placeholder` "Email address", `button_label` "Notify me", `success` "Thanks. We'll email you as soon as it's back." The layout (email field beside a blue Notify me button, buy row hidden when sold out) is in our `assets/advent.css`.

## Department mega menus (25 November 2026)
25. `sections/header.liquid`, so every department can use the Board Games sidebar layout with style guide icons:
   - The mega menu wrapper (`<div class="main-nav__child … " id="nav-dropdown-{{ forloop.index }}">`) gets `data-advent-dept="{{ link.handle }}"`, used by `assets/advent.css` for each department's card tint.
   - In the sidebar grandchild image logic, the non-product-image branch `else` / `assign grandchild_image = grandchild_link.object` becomes `elsif grandchild_link.object.image != blank`. A collection card shows the collection's own image only; with no image it gets the icon card (patch 19) instead of Shopify's first-product photo.
   - Both `advent-menu-icon` renders in the sidebar (the thumb at the child link and the `card: true` one) pass `dept: link.handle`, so unknown titles get the department icon and Dice under Roleplaying gets the d20.
26. `locales/en.default.json`: `advent.pdp.full_game_details` ("Full game details") and `advent.pdp.full_book_details` ("Full book details") for the product page jump link, matching the design per product type (accessories keep "Full details").

## Collection QA fixes (25 November 2026)
27. `snippets/product-card.liquid`:
   - The whole `{%- if settings.card_show_inventory and current_variant.inventory_management != blank and product_preorder == false -%}` inventory block (In stock / Low stock / Backordered) is replaced by `{%- if settings.card_show_inventory -%}{%- render 'advent-card-avail', product: product -%}{%- endif -%}`. Our `snippets/advent-card-avail.liquid` prints the design's availability line (In stock, Available from supplier + "Ships in 2-7 business days", Preorder, Coming soon + "Expected …", Out of stock) using the product page state logic in `snippets/advent-pdp-state.liquid`.
   - In the quick add, a new first branch `{%- if product.available == false -%}` renders an outlined `<a class="btn btn--secondary w-full advent-notify-btn">` "Notify me" link to the product page (where the sign-up form is) instead of the disabled Add to cart. The old `{%- if product.has_only_default_variant and product_not_for_sale == false -%}` becomes `elsif`.
   - `product_preorder` (patch 13) is also true when the product is tagged `preorder`, so the card button says "Preorder now" whenever the card says Preorder (matches patch 23).
28. `snippets/pagination.liquid` (traditional style): the Previous arrow `<li>` only renders when `paginate.previous.is_link` and the Next arrow only when `paginate.next.is_link` (no greyed arrows); both arrow labels get `visually-hidden` (chevron-only boxes). On collection pages a `<p class="advent-pagination-showing">` line follows the list: "Showing 1-48 of 2,379" (`advent.pagination.showing`, numbers via our `snippets/advent-number.liquid`).
29. `sections/main-collection-banner.liquid`: the product count drops the brackets and uses a thousands separator ("2,379 products") via `snippets/advent-number.liquid`.
30. `snippets/products-toolbar.liquid` (patch 11): the toolbar count also uses `snippets/advent-number.liquid`.
31. `snippets/price-range.liquid`: the separator between the two price inputs is `{{ 'advent.filters.to' | t }}` ("to") instead of "-".
32. `locales/en.default.json`: new `advent.availability.card_supplier_sub` ("Ships in 2-7 business days"), `advent.availability.card_expected` ("Expected {{ eta }}"), `advent.availability.notify_me` ("Notify me"), `advent.pagination.showing` ("Showing {{ from }}-{{ to }} of {{ total }}") and `advent.filters.to` ("to").

## Menu cards: icons only (26 November 2026)

- **PATCH 33, sections/header.liquid (sidebar grandchild images):** sidebar mega menu cards never use a collection or product image any more (`grandchild_image` stays null). The card art comes from `advent-menu-icon` (card: true) and the art box is only output when that snippet returns an icon, so links with no matching icon (game lines such as Dungeons & Dragons) show text only. Re-apply after an Enterprise update by replacing the sidebar branch of the `grandchild_image` liquid block and wrapping the `advent-nav-card` div in a capture/blank check.

## Product breadcrumbs (26 November 2026)

- **PATCH 34, snippets/breadcrumbs.liquid:** product pages always show Home > Collection > Product, in both the visible breadcrumbs and the BreadcrumbList structured data. When the page has no collection in context (product links no longer include one, see `card_url_within_coll: false` in settings_data), it picks the product's main collection:
  1. its game type (strategy, thematic, wargames, family, party, kids, abstract, card-games, in that order);
  2. then its RPG system collection (`advent.collection_kind` = "RPG system");
  3. then roleplaying, accessories, expansions, board-games, two-player, solo-games.
  
  The product branches use `crumb_collection` in place of `collection`. Re-apply by adding the `crumb_collection` block after the template if-chain and swapping those references.

## Structured data and wishlist (27 November 2026, preview theme #160970703040)

- **PATCH 35, snippets/structured-data-product.liquid:** `{{ product | structured_data }}` is replaced by `{% render 'advent-product-schema', product: product %}`. The new snippet (`snippets/advent-product-schema.liquid`, ours) keeps the built-in fields and adds: availability from `advent.availability_state` (preorders say PreOrder, with `availabilityStarts` from `advent.release_date`), the RRP as a StrikethroughPrice, the BGG game data (typed `["Product", "Game"]` for board games), the BGG or RPGGeek page as `sameAs`, videos, expansions, base game and "Made for" links. Re-apply after an Enterprise update by swapping that one line again.
- **PATCH 36, snippets/structured-data-header.liquid:** the Organization block is now `OnlineStore` with an `@id` (`/#organization`, used by product offers), description, email, phone, Sydney NSW AU, area served and a customer service contact point. The contact details are the ones in the footer; change both together.
- **PATCH 37, wishlist:**
  - `sections/header.liquid`: a heart icon linking to `/pages/wishlist`, with a count of saved games, before the cart icon. Re-apply by pasting the commented `advent-wish-link` block back before `#cart-icon`.
  - `sections/main-product.liquid`: `{%- render 'advent-wishlist-heart', product: product, style: 'pdp' -%}` after the `product-info__add-button` div, so the heart sits beside Add to cart.
  - Ours, no Enterprise edit: `sections/advent-wishlist-page.liquid`, `sections/advent-wishlist-card.liquid`, `templates/page.wishlist.json`, `assets/advent-wishlist.js`, `snippets/advent-wishlist-heart.liquid` (new `style` parameter), locale key `advent.wishlist.header`, and the wishlist block in `assets/advent.css`.
- `sections/advent-help.liquid` (ours) now outputs FAQPage structured data for its questions.
- **PATCH 38, cart drawer promo icon:**
  - `snippets/cart-drawer.liquid`: when the Cart drawer "Media promotion" has no image or video picked, the promo gets the class `advent-promo-icon` and a `--advent-promo-icon` CSS variable pointing at `ag-preorders.svg` (the Preorders menu icon). Re-apply by pasting the commented `advent_promo_icon` liquid block back before the `cart-drawer__media-promotion` div, and the class and variable onto that div.
  - CSS in `assets/advent.css` (Cart drawer block): the icon sits on the right of the sky tint box.
  - Picking an image in the theme editor overrides the icon. The Euphoria box shot was removed from the setting so the promo doesn't go out of date.
- **PATCH 39, header icons:**
  - `sections/header.liquid`: the account (3 places, was `icon-customer`) and cart (was `icon-cart`) icons, and the wishlist heart, now render `snippets/advent-header-icon.liquid` (ours): the design's line icons, 24px grid, 1.6 stroke, so all three match in size and weight. Re-apply by swapping those renders back in.
  - `sections/header.liquid`: the `advent-wishlist.js` script tag moved to after the cart link. Between the heart and cart it broke Enterprise's `.header__icon + .header__icon` spacing, so the heart sat hard against the cart.
  - `assets/advent.css`: removed the wishlist count's own offset, so it uses the cart count's position and the two badges line up.
- **PATCH 40, BugHerd round 4 (2 December 2026):**
  - `snippets/facet-filters.liquid`:
    - Only the first group (Availability) and groups in use start open.
    - Players, Play time, Complexity and Youngest player render an `.advent-range` box above a hidden checkbox list (`.advent-range-source`); range bands keep their zero-count values and are never `disabled`.
    - Normal lists skip values with 0 results.
    - "Show more" only appears when it would hide 3 or more values; Availability and range filters never get it.
    - Range filters and Coming soon show one active pill and count as one applied filter.
    - The Expected Arrival (month) filter (`filter.p.m.advent.eta`, added in Search & Discovery as "Coming soon") isn't drawn as a group; it becomes a "Coming soon" option in Availability that ticks every month.
    - A hidden `[data-advent-count]` carries the results count for `advent-filters.js`.
  - `sections/main-collection-banner.liquid`: the count is `collection.products_count` (matches the filters), not `all_products_count`.
  - `sections/main-collection-products.liquid`: paginates by the `_advent_per_page` cart attribute (48, 96 or 200, else the section setting), minus 1 when the section has a card promotion, so page 1's rows stay full.
  - `snippets/products-toolbar.liquid`: "Show 48 / 96 / 200" select on collection templates (`.js-advent-per-page`, saved by `advent-site.js`).
  - `layout/theme.liquid`: loads `advent-site.js` after `advent-filters.js`.
  - `locales/en.default.json`: `advent.toolbar.show`, `advent.toolbar.per_page`; `products.product.pay_with` now ends "Google Pay or bank transfer".
  - `config/settings_data.json`: `slider_items_per_nav` is `page`, so carousel arrows move a full row.
- **PATCH 41, raw-field sliders (3 December 2026):** `snippets/facet-filters.liquid`:
  - `filter.p.m.bgg.weight` (raw complexity) renders the `decimal` slider (0.1 steps).
  - `filter.p.m.bgg.year_published` renders the `years` slider (before 2000 is one stop).
  - `filter.p.m.bgg.max_players` isn't drawn as a group; its value "1" is a hidden `.js-advent-solo` input in Players, driven by a "Solo only" chip.
  - All three get one pill each and count as one applied filter.
  - In Search & Discovery the band-based Complexity filter was removed and replaced by Complexity (BGG weight). Year published and Max Players were added.
  - `locales/en.default.json` adds `advent.filters.solo_only`.
- **PATCH 42, raw play time (3 December 2026):** `snippets/facet-filters.liquid`: `filter.p.m.bgg.max_playtime` renders the `playmax` slider (0, 15m, 30m, 45m, 1h, 90m, 2h, 3h, 4h, 4h+), with one pill ("up to 45 min", "60-120 min", "over 4h") counted as one applied filter. In Search & Discovery the band-based Play time filter (Play Time (filter)) was removed and replaced by Play time (Max Play Time (mins)), placed after Players.
- **PATCH 43, Players slider on raw min/max players (3 December 2026):** `snippets/facet-filters.liquid`: `filter.p.m.bgg.min_players` renders the `players` slider (1 to 8+), with every Max players value as a hidden checkbox in `.advent-range-max` (replaces the single `.js-advent-solo` input). One "Players: 2-4" pill clears both filters, and the two count as one applied filter. In Search & Discovery the Player Count (filter) based Players filter was removed and replaced by Players (Min Players), placed after Price.
- **PATCH 44, search dropdown title matches first (3 December 2026, BugHerd #59):** `snippets/predictive-search-tab-panel.liquid` captures each result and lists products whose title contains every search word first, then the rest in Shopify's order. `sections/predictive-search.liquid` passes `advent_terms: predictive_search.terms` to the products panel. Shopify puts in-stock products first and also matches related words, so "ricochet" showed Fliptown and a Dice Throne hero pack above the out-of-stock Ricochet Robots.
- **PATCH 45, exact-word search first (3 December 2026):** `assets/predictive-search.js` `getResults` fetches the predictive search section with each word quoted first and keeps it if it has products; otherwise it fetches the normal (fuzzy) query. `snippets/predictive-search-tab-panel.liquid` strips quotes (and `&quot;`) from the terms before the title-match ordering.
- **PATCH 46, search while typing (3 December 2026, BugHerd #59 follow-up):** replaces PATCH 45's exact-word step. `assets/predictive-search.js` now asks first for the search with `*` on the last word (prefix match, e.g. `rico*`) and `resources[options][unavailable_products]=show` (relevance order, not in-stock first), falling back to the normal query only when that finds no products. `snippets/predictive-search-tab-panel.liquid` lists titles that start with the search first, then titles containing every word, then the rest.
- **PATCH 47, Google site verification (3 December 2026):** `layout/theme.liquid` head carries the `google-site-verification` meta tag copied from the old adventgames.com.au site, so Merchant Center 5880970487 (www.adventgames.com.au, verified and claimed) stays verified after the domain moves to Shopify. Re-add it if theme.liquid is replaced.
- **PATCH 48, reviews header link (7 December 2026):** `sections/testimonials.liquid` has two optional settings, "Header link label" and "Header link", shown as a blue "›" link at the right of the heading (design's "Leave us a review"). Home reviews section set to "Leave us a review" → https://g.page/r/CTycGBNiao7oEBM/review (Dean's Google Business Profile).
