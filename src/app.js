(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const btn = $('.menu-btn'), nav = $('.main-nav');
  const setMenu = (o) => { nav.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); btn.textContent = o ? 'Close' : 'Menu'; };
  btn?.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav?.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); } });

  // Hero tanker: the liquid sloshes on scroll, and changes level and colour with the selected acid.
  const hero = $('.hero');
  let push = () => {};
  if (hero && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let a = 0, v = 0, y = scrollY, live = false;
    const step = () => {
      v = (v - a * 0.03) * 0.965; a += v;
      hero.style.setProperty('--slosh', a.toFixed(2) + 'deg');
      if (Math.abs(a) + Math.abs(v) > 0.01) requestAnimationFrame(step); else live = false;
    };
    push = (f) => { v = Math.max(-0.22, Math.min(0.22, v + f)); if (!live) { live = true; requestAnimationFrame(step); } };
    addEventListener('scroll', () => { const d = scrollY - y; y = scrollY; if (y < innerHeight) push(d * 0.0012); }, { passive: true });
  }
  if (hero) {
    const swap = () => {
      hero.querySelectorAll('[data-swap]').forEach((el) => { const t = el.textContent; el.textContent = el.dataset.swap; el.dataset.swap = t; });
      const l = $('#grade-link'), h = l.getAttribute('href'); l.setAttribute('href', l.dataset.swapHref); l.dataset.swapHref = h;
    };
    hero.querySelectorAll('[data-grade]').forEach((b) => b.addEventListener('click', () => {
      if (b.getAttribute('aria-pressed') === 'true') return;
      hero.querySelectorAll('[data-grade]').forEach((o) => o.setAttribute('aria-pressed', o === b));
      hero.classList.toggle('is-98', b.dataset.grade === '98');
      swap(); push(0.2);
    }));
  }

  const calc = $('.calc');
  if (calc) {
    const use = $('#calc-use'), qty = $('#calc-qty');
    const nf = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1 });
    const run = () => {
      const q = Math.max(0, Math.min(1e6, parseFloat(qty.value) || 0));
      const pure = q * parseFloat(use.value), s = pure / 0.75, c = pure / 0.98;
      $('#out75').textContent = nf.format(s) + ' MT';
      $('#out98').textContent = nf.format(c) + ' MT';
      $('.b75').style.transform = `scaleX(${q ? 1 : 0})`;
      $('.b98').style.transform = `scaleX(${q ? c / s : 0})`;
      $('#calc-label').textContent = use.selectedOptions[0].dataset.label;
    };
    use.addEventListener('change', run); qty.addEventListener('input', run); run();
  }

  const form = $('#enquiry');
  if (form) {
    const wanted = new URLSearchParams(location.search).get('product');
    if (wanted === '75' || wanted === '98') form.product.selectedIndex = wanted === '75' ? 0 : 1;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const err = $('.err', form), miss = ['quantity', 'location'].find((n) => !form[n].value.trim());
      if (miss) {
        err.textContent = miss === 'quantity' ? 'Enter the quantity you need, for example 100 MT per month.' : 'Enter the delivery city or plant location.';
        form[miss].focus(); return;
      }
      err.textContent = '';
      const rows = [['Product', 'product'], ['Quantity', 'quantity'], ['Delivery location', 'location'], ['Used for', 'use'], ['Company / contact', 'company'], ['Details', 'details']]
        .map(([l, n]) => [l, form[n].value.trim()]).filter((r) => r[1]).map((r) => r.join(': '));
      const text = 'Acid supply enquiry\n\n' + rows.join('\n');
      if (e.submitter?.value === 'email') location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent('Enquiry: ' + form.product.value)}&body=${encodeURIComponent(text)}`;
      else window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    });
  }
})();
