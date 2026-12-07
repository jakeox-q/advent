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

/* Notify me (out-of-stock product page) -> Klaviyo back in stock. The form is Enterprise's product sign-up block
   (a contact form). With script, the sign-up goes to Klaviyo's client API (public key only) for the selected variant,
   and Klaviyo's Back in Stock flow emails the customer when stock returns. If Klaviyo refuses the variant (e.g. not yet
   synced) or can't be reached, the form posts as before and Dean gets the request by email, so nothing is lost. */
(() => {
  const KLAVIYO_PUBLIC_KEY = 'UtTzjy';
  const ENDPOINT = `https://a.klaviyo.com/client/back-in-stock-subscriptions?company_id=${KLAVIYO_PUBLIC_KEY}`;
  const fallback = (form) => HTMLFormElement.prototype.submit.call(form);
  const message = (form, ok, text) => {
    let el = form.querySelector('.advent-bis-msg');
    if (!el) {
      el = document.createElement('div');
      el.setAttribute('role', 'status');
      form.appendChild(el);
    }
    el.className = `advent-bis-msg alert mt-4 ${ok ? 'bg-success-bg text-success-text' : 'bg-error-bg text-error-text'}`;
    el.textContent = text;
  };

  document.addEventListener('submit', async (evt) => {
    const form = evt.target;
    if (!form || !form.closest || !form.closest('.product-signup')) return;
    const email = form.querySelector('input[name="contact[email]"]');
    const variant = form.querySelector('input[name="contact[Variant ID]"]');
    if (!email || !variant || !variant.value || !email.value.trim()) return;
    evt.preventDefault();
    evt.stopPropagation();
    const button = form.querySelector('button');
    if (button) button.disabled = true;
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/vnd.api+json', Accept: 'application/vnd.api+json', revision: '2026-10-15' },
        body: JSON.stringify({
          data: {
            type: 'back-in-stock-subscription',
            attributes: {
              channels: ['EMAIL'],
              profile: { data: { type: 'profile', attributes: { email: email.value.trim() } } }
            },
            relationships: { variant: { data: { type: 'catalog-variant', id: `$shopify:::$default:::${variant.value}` } } }
          }
        })
      });
      if (res.ok) {
        message(form, true, "Thanks. We'll email you as soon as it's back.");
        email.value = '';
      } else if (res.status === 400) {
        let detail = '';
        try { detail = ((await res.json()).errors || [])[0]?.detail || ''; } catch (e) { /* no body */ }
        if (/email/i.test(detail)) message(form, false, 'Please check your email address.');
        else fallback(form);
      } else {
        fallback(form);
      }
    } catch (e) {
      fallback(form);
    } finally {
      if (button) button.disabled = false;
    }
  }, true);
})();
