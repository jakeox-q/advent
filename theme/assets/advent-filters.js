/* Advent: search inside long filter lists (publisher, category, mechanic...).
   Listens in the capture phase so typing never reaches Enterprise's filter form handler (which would reload results). */
(() => {
  const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();

  document.addEventListener('input', (evt) => {
    const input = evt.target.closest && evt.target.closest('.js-advent-fsearch');
    if (!input) return;
    evt.stopPropagation();

    const content = input.closest('.filter__content');
    if (!content) return;
    const query = norm(input.value);
    let shown = 0;

    content.querySelectorAll('.advent-fscroll li').forEach((li) => {
      const label = li.querySelector('.filter__label .flex-auto');
      const match = !query || norm(label && label.textContent).includes(query);
      li.hidden = !match;
      if (match) shown += 1;
    });

    const empty = content.querySelector('.advent-fsearch-empty');
    if (empty) empty.hidden = shown > 0;
  }, true);

  document.addEventListener('keydown', (evt) => {
    if (evt.key === 'Enter' && evt.target.closest && evt.target.closest('.js-advent-fsearch')) evt.preventDefault();
  }, true);
})();

/* Advent: range controls from the design (BugHerd #19 #20 #23): Players (from-to with 1-6+ chips), Play time (stepped slider),
   Complexity (1-5 slider) and Youngest player (dropdown). They sit on top of the band filters Shopify already has
   (bgg.supports_players, playtime_band, weight_band, age_band): the hidden checkboxes stay in the form and the control ticks
   every band between its handles, so Shopify returns games in any of them. No app, no extra product data.
   Also keeps the product counts in the toolbar and banner in step after filtering (BugHerd #9 #16). */
(() => {
  const fmt = (n) => Number(n).toLocaleString('en-AU');

  // Fire Enterprise's filter update (it listens for 'input' on the form) from a real checkbox, once.
  const submit = (box) => {
    const first = box.querySelector('.advent-range-source input');
    if (first) first.dispatchEvent(new Event('input', { bubbles: true }));
  };

  // Shopify returns filter values in no fixed order (active or empty ones can move), so sort each band numerically.
  const orderKey = (label) => {
    const t = { 'Under 30 min': 0, '30-60 min': 30, '60-120 min': 60, '2 hours+': 120 };
    if (label in t) return t[label];
    if (/^under/i.test(label)) return -1;
    return parseFloat(label) || 0;
  };
  const sources = (box) => [...box.parentElement.querySelectorAll('.advent-range-source input[type="checkbox"]')].map((input) => {
    const label = document.querySelector(`label[for="${CSS.escape(input.id)}"] .flex-auto`);
    return { input, label: label ? label.textContent.trim() : input.value, count: Number(input.dataset.count || 0) };
  }).sort((x, y) => orderKey(x.label) - orderKey(y.label));

  const setRange = (items, lo, hi) => {
    const all = lo <= 0 && hi >= items.length - 1;
    items.forEach((it, i) => { it.input.checked = !all && i >= lo && i <= hi; });
  };

  const currentRange = (items) => {
    const on = items.map((it, i) => (it.input.checked ? i : -1)).filter((i) => i >= 0);
    return on.length ? [on[0], on[on.length - 1]] : [0, items.length - 1];
  };

  // Shared dual-handle slider. stops = labels under the track; value pair is in stop positions.
  const slider = (box, stops, lo, hi, onDone, readout, max = stops.length - 1) => {
    box.innerHTML = `${readout ? '<div class="advent-slider__readout" aria-live="polite"></div>' : ''}<div class="advent-slider" style="--n:${max}">
        <div class="advent-slider__track"><span class="advent-slider__fill"></span></div>
        <input type="range" min="0" max="${max}" step="1" value="${lo}" aria-label="From">
        <input type="range" min="0" max="${max}" step="1" value="${hi}" aria-label="To">
      </div>
      <div class="advent-slider__labels">${stops.map((s) => `<span>${s}</span>`).join('')}</div>`;
    const [a, b] = box.querySelectorAll('input[type="range"]');
    const out = box.querySelector('.advent-slider__readout');
    const paint = () => {
      const l = Math.min(+a.value, +b.value); const h = Math.max(+a.value, +b.value);
      box.style.setProperty('--lo', max ? l / max : 0);
      box.style.setProperty('--hi', max ? h / max : 1);
      if (out) out.textContent = readout(l, h);
    };
    const done = () => { onDone(Math.min(+a.value, +b.value), Math.max(+a.value, +b.value)); };
    [a, b].forEach((r) => {
      r.addEventListener('input', (e) => { e.stopPropagation(); paint(); });
      r.addEventListener('change', (e) => { e.stopPropagation(); done(); });
    });
    paint();
  };

  const builders = {
    // Play time: one stop per band, both handles inclusive.
    steps(box, items) {
      const short = { 'Under 30 min': '<30m', '30-60 min': '30-60', '60-120 min': '1-2h', '2 hours+': '2h+' };
      const [lo, hi] = currentRange(items);
      slider(box, items.map((it) => short[it.label] || it.label), lo, hi, (l, h) => { setRange(items, l, h); submit(box.parentElement); });
    },
    // Complexity: stops are the band edges 1..5; the handles bound the bands between them.
    bounds(box, items) {
      const edges = items.map((it) => parseFloat(it.label)).concat([5]).map((n) => String(Math.round(n)));
      const [lo, hi] = currentRange(items);
      slider(box, edges, lo, hi + 1, (l, h) => {
        if (h === l) h = Math.min(l + 1, items.length); // at least one band
        setRange(items, l, h - 1); submit(box.parentElement);
      });
    },
    // Play time on each game's maximum play time (BugHerd #19): stops at 15, 30, 45, 60, 90 min, 2h, 3h, 4h and 4h+.
    // A game is in the range when its maximum play time falls between the two handles, so "up to 45 min" = finishes within 45 minutes.
    playmax(box, items) {
      const stops = [0, 15, 30, 45, 60, 90, 120, 180, 240, Infinity];
      const names = ['0', '15m', '30m', '45m', '1h', '90m', '2h', '3h', '4h', '4h+'];
      const last = stops.length - 1;
      const val = (it) => parseInt(it.label, 10);
      const stopOf = (v) => stops.findIndex((st, i) => i > 0 && v <= st);
      const on = items.filter((it) => it.input.checked).map((it) => stopOf(val(it)));
      const lo = on.length ? Math.min(...on) - 1 : 0;
      const hi = on.length ? Math.max(...on) : last;
      const say = (l, h) => {
        if (l === 0 && h === last) return 'Any';
        if (h === last) return `Over ${names[l]}`;
        if (l === 0) return `Up to ${names[h]}`;
        return `${names[l]} to ${names[h]}`;
      };
      slider(box, ['0', '45m', '2h', '4h+'], Math.max(0, lo), hi, (l, h) => {
        if (h === l) h = Math.min(l + 1, last);
        const all = l === 0 && h === last;
        items.forEach((it) => { const v = val(it); it.input.checked = !all && v > stops[l] && v <= stops[h]; });
        submit(box.parentElement);
      }, say, last);
    },
    // Complexity on the raw BGG weight (one decimal): 0.1 steps from 1.0 to 5.0, ticks every whole point (BugHerd #20).
    decimal(box, items) {
      const min = 10; const max = 50; // tenths
      const tenth = (it) => Math.round(parseFloat(it.label) * 10);
      const on = items.filter((it) => it.input.checked).map(tenth);
      const lo = on.length ? Math.min(...on) - min : 0;
      const hi = on.length ? Math.max(...on) - min : max - min;
      const fmt1 = (t) => ((t + min) / 10).toFixed(1);
      slider(box, ['1', '2', '3', '4', '5'], lo, hi, (l, h) => {
        const all = l === 0 && h === max - min;
        items.forEach((it) => { const t = tenth(it) - min; it.input.checked = !all && t >= l && t <= h; });
        submit(box.parentElement);
      }, (l, h) => (l === 0 && h === max - min ? 'Any' : `${fmt1(l)} to ${fmt1(h)}`), max - min);
    },
    // Year published (BugHerd #51): everything before 2000 is one stop, then one stop per year that has games.
    years(box, items) {
      const old = items.filter((it) => parseInt(it.label, 10) < 2000);
      const recent = items.filter((it) => parseInt(it.label, 10) >= 2000);
      const stops = (old.length ? [{ label: 'Before 2000', items: old }] : []).concat(recent.map((it) => ({ label: it.label, items: [it] })));
      const last = stops.length - 1;
      const on = stops.map((st, i) => (st.items.some((it) => it.input.checked) ? i : -1)).filter((i) => i >= 0);
      const lo = on.length ? on[0] : 0;
      const hi = on.length ? on[on.length - 1] : last;
      slider(box, [stops[0].label, stops[last].label], lo, hi, (l, h) => {
        const all = l === 0 && h === last;
        stops.forEach((st, i) => st.items.forEach((it) => { it.input.checked = !all && i >= l && i <= h; }));
        submit(box.parentElement);
      }, (l, h) => (l === 0 && h === last ? 'Any' : (l === h ? stops[l].label : `${stops[l].label} to ${stops[h].label}`)), last);
    },
    // Players: From/To boxes plus 1..6+ chips (6+ covers 6, 7, 8 and 9+), as in the design.
    players(box, items) {
      const chipOf = (label) => { const n = parseInt(label, 10); return n >= 6 ? 6 : n; };
      const chips = [1, 2, 3, 4, 5, 6];
      const chipItems = (c) => items.map((it, i) => (chipOf(it.label) === c ? i : -1)).filter((i) => i >= 0);
      const on = items.filter((it) => it.input.checked).map((it) => chipOf(it.label));
      let lo = on.length ? Math.min(...on) : null; let hi = on.length ? Math.max(...on) : null;
      const label = (c) => (c === 6 ? '6+' : String(c));
      box.innerHTML = `<div class="advent-players__rng"><label><input inputmode="numeric" aria-label="From" placeholder="Any" value="${lo ? label(lo) : ''}"></label><span>to</span><label><input inputmode="numeric" aria-label="To" placeholder="Any" value="${hi ? label(hi) : ''}"></label></div>
        <div class="advent-players__chips" role="group" aria-label="Player count">${chips.map((c) => `<button type="button" data-c="${c}" aria-pressed="${lo !== null && c >= lo && c <= hi}">${label(c)}</button>`).join('')}</div>`;
      // "Solo only" (BugHerd #33): games whose maximum is 1 player, via the hidden Max players filter.
      const solo = box.parentElement.querySelector('.js-advent-solo');
      if (solo) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'advent-players__solo';
        btn.setAttribute('aria-pressed', String(solo.checked));
        btn.textContent = 'Solo only';
        btn.addEventListener('click', () => { solo.checked = !solo.checked; solo.dispatchEvent(new Event('input', { bubbles: true })); });
        box.appendChild(btn);
      }
      const apply = () => {
        items.forEach((it) => { it.input.checked = false; });
        if (lo !== null) for (let c = lo; c <= hi; c += 1) chipItems(c).forEach((i) => { items[i].input.checked = true; });
        submit(box.parentElement);
      };
      box.querySelectorAll('button[data-c]').forEach((btn) => btn.addEventListener('click', () => {
        const c = +btn.dataset.c;
        if (lo === null || lo !== hi) { lo = c; hi = c; } else if (c === lo) { lo = null; hi = null; } else { lo = Math.min(lo, c); hi = Math.max(hi, c); }
        apply();
      }));
      const [from, to] = box.querySelectorAll('input');
      const read = (v) => { const n = parseInt(v, 10); return Number.isNaN(n) ? null : Math.max(1, Math.min(6, n)); };
      [from, to].forEach((el) => {
        el.addEventListener('input', (e) => e.stopPropagation());
        el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); el.blur(); } });
        el.addEventListener('change', (e) => {
          e.stopPropagation();
          let f = read(from.value); let t = read(to.value);
          if (f === null && t === null) { lo = null; hi = null; } else { f = f || 1; t = t || 6; lo = Math.min(f, t); hi = Math.max(f, t); }
          apply();
        });
      });
    },
    // Youngest player: a dropdown; choosing an age shows games playable from that age down (every band up to it).
    age(box, items) {
      const on = items.map((it, i) => (it.input.checked ? i : -1)).filter((i) => i >= 0);
      const sel = on.length && on[0] === 0 ? on[on.length - 1] : -1;
      const name = (l) => (/^\d+\+$/.test(l) ? `${parseInt(l, 10)} years` : l);
      box.innerHTML = `<select class="advent-fselect" aria-label="Youngest player"><option value="-1">Any age</option>${items.map((it, i) => `<option value="${i}"${i === sel ? ' selected' : ''}>${name(it.label)}</option>`).join('')}</select>`;
      const select = box.querySelector('select');
      select.addEventListener('input', (e) => e.stopPropagation());
      select.addEventListener('change', (e) => {
        e.stopPropagation();
        const i = +select.value;
        // Every band up to the chosen age; the oldest band (or "Any age") means no filter.
        items.forEach((it, j) => { it.input.checked = i >= 0 && i < items.length - 1 && j <= i; });
        submit(box.parentElement);
      });
    }
  };

  const init = () => {
    document.querySelectorAll('.advent-range[data-advent-range]').forEach((box) => {
      if (box.dataset.ready) return;
      const items = sources(box);
      const build = builders[box.dataset.adventRange];
      if (!items.length || !build) return;
      box.dataset.ready = '1';
      build(box, items);
    });
  };

  const syncCounts = () => {
    const el = document.querySelector('#facets [data-advent-count]');
    if (!el) return;
    const n = Number(el.dataset.adventCount);
    const text = `${fmt(n)} ${n === 1 ? 'product' : 'products'}`;
    document.querySelectorAll('.advent-tb-count, .collection-banner__count').forEach((c) => { c.textContent = text; });
  };

  // "Coming soon" (BugHerd #42): ticks or clears every Expected Arrival month, then lets Enterprise reload the results.
  document.addEventListener('change', (evt) => {
    const box = evt.target.closest && evt.target.closest('.js-advent-coming');
    if (!box) return;
    const li = box.closest('li');
    const values = li.querySelectorAll('.js-advent-coming-value');
    values.forEach((v) => { v.checked = box.checked; });
    if (values[0]) values[0].dispatchEvent(new Event('input', { bubbles: true }));
  }, true);
  document.addEventListener('input', (evt) => {
    if (evt.target.closest && evt.target.closest('.js-advent-coming')) evt.stopPropagation();
  }, true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  document.addEventListener('on:facet-filters:updated', () => { init(); syncCounts(); });
})();
