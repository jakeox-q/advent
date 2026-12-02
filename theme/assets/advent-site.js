/* Advent: small site-wide fixes that patch Enterprise behaviour without editing its scripts. */
(() => {
  /* BugHerd #1: when a desktop mega menu closes, Enterprise removes 'overlay--nav' from the page overlay at the same moment it
     starts fading it out, so the fade runs with the grey modal colour and the page flashes grey. Keep it transparent while it fades. */
  const overlay = document.querySelector('.js-overlay');
  if (overlay && 'MutationObserver' in window) {
    let wasNav = overlay.classList.contains('overlay--nav');
    let timer;
    new MutationObserver(() => {
      const isNav = overlay.classList.contains('overlay--nav');
      if (wasNav && !isNav) {
        overlay.classList.add('advent-nav-closing');
        clearTimeout(timer);
        timer = setTimeout(() => overlay.classList.remove('advent-nav-closing'), 400);
      }
      wasNav = isNav;
    }).observe(overlay, { attributes: true, attributeFilter: ['class'] });
  }

  /* BugHerd #14: Enter or the search button with an empty box opens the chosen department (Enterprise ignores an empty search).
     Departments with their own collection go there; any other product type uses Shopify's built-in type listing. */
  const deptUrl = {
    'board game': '/collections/board-games',
    'card game': '/collections/card-games',
    expansion: '/collections/expansions',
    rpg: '/collections/roleplaying',
    accessory: '/collections/accessories',
    sleeves: '/collections/accessories',
    'gift card': '/products/gift-voucher'
  };
  document.addEventListener('submit', (evt) => {
    const form = evt.target;
    if (!form.matches || !form.matches('form[role="search"]')) return;
    const q = form.querySelector('input[name="q"]');
    if (!q || q.value.trim() !== '') return;
    const type = (form.querySelector('input[name="filter.p.product_type"]') || {}).value || '';
    if (!type) return;
    evt.preventDefault();
    evt.stopPropagation();
    window.location.href = deptUrl[type.toLowerCase()] || `/collections/types?q=${encodeURIComponent(type)}`;
  }, true);
})();

/* BugHerd #11: products per page (48 / 96 / 200). Saved as a hidden cart attribute (underscore = not shown at checkout),
   which main-collection-products.liquid reads when it paginates. Reloads on page 1 of the current filters and sort. */
document.addEventListener('change', async (evt) => {
  const select = evt.target.closest && evt.target.closest('.js-advent-per-page');
  if (!select) return;
  evt.stopPropagation();
  select.disabled = true;
  try {
    await fetch(`${(window.Shopify && Shopify.routes && Shopify.routes.root) || '/'}cart/update.js`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ attributes: { _advent_per_page: select.value } })
    });
  } catch (e) { /* reload anyway */ }
  const url = new URL(window.location.href);
  url.searchParams.delete('page');
  window.location.href = url.toString();
}, true);
