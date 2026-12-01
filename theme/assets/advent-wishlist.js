/* Advent: wishlist. No app and no login: the list of product handles is saved in this browser
   (localStorage key "advent-wishlist").
   - <advent-wishlist> hearts on product cards and the product page toggle a product.
   - [data-advent-wish-count] badges (header icon) show the number saved.
   - <advent-wishlist-page> (sections/advent-wishlist-page.liquid) lists the saved games, shares the
     list as a link (?items=handle,handle) and adds every buyable item to the cart in one go.
   Each add or remove is sent to Google Tag Manager as add_to_wishlist / remove_from_wishlist. */
(function () {
  if (window.AdventWishlist) return;
  var KEY = 'advent-wishlist';
  var MAX = 100;

  function read() {
    try {
      var list = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(list) ? list.filter(function (h) { return typeof h === 'string' && h; }) : [];
    } catch (e) { return []; }
  }
  function write(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list.slice(-MAX))); } catch (e) {}
    document.dispatchEvent(new CustomEvent('advent:wishlist:change', { detail: { list: read() } }));
  }
  function has(handle) { return read().indexOf(handle) > -1; }
  function track(event, handle) {
    try { (window.dataLayer = window.dataLayer || []).push({ event: event, wishlist_item: handle }); } catch (e) {}
  }
  function toggle(handle) {
    var list = read();
    var i = list.indexOf(handle);
    if (i > -1) { list.splice(i, 1); track('remove_from_wishlist', handle); }
    else { list.push(handle); track('add_to_wishlist', handle); }
    write(list);
  }
  function remove(handle) {
    var list = read();
    var i = list.indexOf(handle);
    if (i > -1) { list.splice(i, 1); write(list); }
  }
  function addMany(handles) {
    var list = read();
    handles.forEach(function (h) { if (list.indexOf(h) === -1) list.push(h); });
    write(list);
  }
  function updateCounts() {
    var n = read().length;
    document.querySelectorAll('[data-advent-wish-count]').forEach(function (el) {
      el.textContent = n;
      el.hidden = n === 0;
    });
    document.querySelectorAll('[data-advent-wish-label]').forEach(function (el) {
      el.textContent = (el.dataset.adventWishLabel || '').replace('[count]', n);
    });
  }

  window.AdventWishlist = { read: read, has: has, toggle: toggle, remove: remove, addMany: addMany };

  /* Heart button */
  class AdventWishlistHeart extends HTMLElement {
    connectedCallback() {
      this.btn = this.querySelector('button');
      if (!this.btn) return;
      this.handle = this.dataset.handle;
      this.render();
      if (this.bound) return;
      this.bound = true;
      this.btn.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        toggle(this.handle);
      });
    }
    render() {
      var on = has(this.handle);
      this.btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      this.btn.setAttribute('aria-label', on ? this.btn.dataset.labelRemove : this.btn.dataset.labelAdd);
      this.classList.toggle('is-saved', on);
    }
  }
  customElements.define('advent-wishlist', AdventWishlistHeart);

  document.addEventListener('advent:wishlist:change', function () {
    document.querySelectorAll('advent-wishlist').forEach(function (el) { el.render && el.render(); });
    updateCounts();
  });
  /* Another tab changed the list */
  window.addEventListener('storage', function (e) {
    if (e.key === KEY) document.dispatchEvent(new CustomEvent('advent:wishlist:change', { detail: { list: read() } }));
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', updateCounts);
  else updateCounts();

  /* Wishlist page */
  class AdventWishlistPage extends HTMLElement {
    connectedCallback() {
      this.grid = this.querySelector('.js-wl-grid');
      this.status = this.querySelector('.js-wl-status');
      this.empty = this.querySelector('.js-wl-empty');
      this.loading = this.querySelector('.js-wl-loading');
      this.actions = this.querySelector('.js-wl-actions');
      this.shareBtn = this.querySelector('.js-wl-share');
      this.saveBtn = this.querySelector('.js-wl-save');
      this.addBtn = this.querySelector('.js-wl-addall');

      var params = new URLSearchParams(window.location.search);
      var shared = params.get('items');
      this.shared = shared ? shared.split(',').map(function (h) { return h.trim().toLowerCase(); })
        .filter(function (h) { return /^[a-z0-9][a-z0-9-]*$/.test(h); }).slice(0, MAX) : null;

      if (this.shared) {
        var title = this.querySelector('.js-wl-title');
        title.textContent = title.dataset.shared;
        this.querySelector('.js-wl-text-own').hidden = true;
        this.querySelector('.js-wl-text-shared').hidden = false;
        this.shareBtn.hidden = true;
        this.saveBtn.hidden = false;
      } else {
        document.addEventListener('advent:wishlist:change', () => this.syncRemoved());
      }

      this.shareBtn.addEventListener('click', () => this.share());
      this.saveBtn.addEventListener('click', () => this.saveShared());
      this.addBtn.addEventListener('click', () => this.addAll());
      this.load();
    }

    handles() { return this.shared || read(); }

    say(text) { this.status.textContent = text || ''; }

    async load() {
      var handles = this.handles();
      if (!handles.length) { this.showEmpty(); return; }
      this.loading.hidden = false;
      var root = (window.Shopify && Shopify.routes && Shopify.routes.root) || '/';
      var results = await Promise.all(handles.map(function (h) {
        return fetch(root + 'products/' + encodeURIComponent(h) + '?section_id=advent-wishlist-card')
          .then(function (r) { return r.ok ? r.text() : null; })
          .catch(function () { return null; });
      }));
      var html = '';
      var gone = [];
      results.forEach(function (text, i) {
        if (!text) { gone.push(handles[i]); return; }
        var doc = new DOMParser().parseFromString(text, 'text/html');
        var item = doc.querySelector('.advent-wl-item');
        if (item) html += item.outerHTML; else gone.push(handles[i]);
      });
      /* Products that no longer exist drop off the saved list */
      if (!this.shared && gone.length) gone.forEach(remove);
      this.loading.hidden = true;
      this.grid.innerHTML = html;
      if (!this.grid.children.length) { this.showEmpty(); return; }
      this.actions.hidden = false;
      this.empty.hidden = true;
    }

    showEmpty() {
      this.loading.hidden = true;
      this.grid.innerHTML = '';
      this.actions.hidden = true;
      this.empty.hidden = false;
    }

    /* On your own list, un-hearting a card takes it off the page */
    syncRemoved() {
      var list = read();
      this.grid.querySelectorAll('.advent-wl-item').forEach(function (li) {
        if (list.indexOf(li.dataset.handle) === -1) li.remove();
      });
      if (!this.grid.children.length) this.showEmpty();
    }

    shareUrl() {
      var handles = Array.prototype.map.call(this.grid.querySelectorAll('.advent-wl-item'), function (li) { return li.dataset.handle; });
      return window.location.origin + window.location.pathname + '?items=' + handles.join(',');
    }

    async share() {
      var url = this.shareUrl();
      if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
        try { await navigator.share({ title: this.dataset.shareTitle, url: url }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
      }
      try {
        await navigator.clipboard.writeText(url);
        this.say(this.dataset.textCopied);
      } catch (e) {
        window.prompt(this.dataset.shareTitle, url);
      }
    }

    saveShared() {
      addMany(this.shared || []);
      this.say(this.dataset.textSaved);
      this.saveBtn.hidden = true;
    }

    async addAll() {
      var items = Array.prototype.filter.call(this.grid.querySelectorAll('.advent-wl-item'), function (li) {
        return li.dataset.buyable === 'true' && li.dataset.variantId;
      }).map(function (li) { return { id: Number(li.dataset.variantId), quantity: 1 }; });
      if (!items.length) { this.say(this.dataset.textNone); return; }

      this.addBtn.disabled = true;
      this.addBtn.setAttribute('aria-busy', 'true');
      var root = (window.Shopify && Shopify.routes && Shopify.routes.root) || '/';
      var post = function (list) {
        return fetch(root + 'cart/add.js', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ items: list })
        });
      };
      var added = 0;
      try {
        var res = await post(items);
        if (res.ok) {
          added = items.length;
        } else {
          /* One item failing (e.g. just sold out) rejects the batch, so add them one at a time */
          for (var i = 0; i < items.length; i++) {
            var one = await post([items[i]]);
            if (one.ok) added++;
          }
        }
      } catch (e) { /* handled below */ }

      this.addBtn.disabled = false;
      this.addBtn.removeAttribute('aria-busy');
      if (!added) { this.say(this.dataset.textError); return; }
      this.say((this.dataset.textAdded || '').replace('[count]', added));
      document.dispatchEvent(new CustomEvent('dispatch:cart-drawer:refresh', { bubbles: true }));
      setTimeout(() => {
        document.dispatchEvent(new CustomEvent('dispatch:cart-drawer:open', { detail: { opener: this.addBtn } }));
      }, 300);
    }
  }
  customElements.define('advent-wishlist-page', AdventWishlistPage);
})();
