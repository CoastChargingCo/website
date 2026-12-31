/* Coast Charging Co board shop.
   Shopify runs the prices, stock, cart and payment. This file connects our pages to it.

   TO GO LIVE: put the store's address in STORE.domain. See SHOP-SETUP.md.
   Leave it empty and the shop shows sample prices with the buy buttons switched off. */

const STORE = {
  domain: '',        // for example 'coast-charging.myshopify.com'
  email: 'hello@coastchargingco.com',
};

/* Add ?demo to a shop address to try the cart on Shopify's public sample store.
   Only works while STORE.domain is empty. */
const DEMO = !STORE.domain && new URLSearchParams(location.search).has('demo')
  ? { domain: 'hydrogen-preview.myshopify.com', handle: 'v2-snowboard' }
  : null;

const domain = STORE.domain || (DEMO && DEMO.domain);
const boxes = document.querySelectorAll('[data-handle]');

/* ---------- Buy boxes ---------- */

// Shown until the store is connected
const sampleBox = (full) => full
  ? `<p class="price">$00.00</p>
     <p class="stock stock--off">Not for sale yet</p>
     <button class="btn btn--primary btn--wide" type="button" disabled>Add to cart</button>
     <div class="shop-pay-slot">Shop Pay button goes here</div>
     <p class="buy__note">Want to know when it's ready? <a href="/#signup">Get updates</a></p>`
  : `<p class="price">$00.00</p>
     <button class="btn btn--primary" type="button" disabled>Add to cart</button>`;

// Filled in by Shopify. "product..." names come from Shopify's Storefront API.
const V = 'product.selectedOrFirstAvailableVariant';
const liveBox = (full) => {
  const price = `<p class="price"><shopify-money query="${V}.price"></shopify-money></p>`;
  const add = (wide) => `<button class="btn btn--primary${wide}" type="button" data-add shopify-attr--disabled="!${V}.availableForSale">Add to cart</button>`;
  return full
    ? `<div class="buy__live" shopify-attr--data-variant="${V}.id">
         ${price}
         <p class="stock"><span class="stock__in">In stock</span><span class="stock__out">Sold out</span></p>
         <shopify-variant-selector></shopify-variant-selector>
         ${add(' btn--wide')}
         <div class="shop-pay"></div>
       </div>`
    : `<div class="buy__live">${price}${add('')}</div>`;
};

const problem = (box) => {
  box.innerHTML = `<p class="buy__note" role="status">We can't load the price right now. Try again in a minute, or email <a href="mailto:${STORE.email}">${STORE.email}</a>.</p>`;
};

// Shop Pay needs the number at the end of the chosen variant's ID
function updateShopPay(box) {
  const live = box.querySelector('.buy__live[data-variant]');
  if (!live) return;
  const id = live.dataset.variant.split('/').pop();
  const canBuy = !live.querySelector('[data-add]').disabled;
  const slot = live.querySelector('.shop-pay');
  const want = canBuy ? id : '';
  if (slot.dataset.for === want) return;
  slot.dataset.for = want;
  slot.innerHTML = want ? `<shop-pay-button store-url="https://${domain}" variants="${id}"></shop-pay-button>` : '';
}

function addScript(src, isModule) {
  const s = document.createElement('script');
  s.src = src;
  if (isModule) s.type = 'module';
  s.onerror = () => { if (!isModule) boxes.forEach(problem); };
  document.head.append(s);
}

function connect() {
  document.body.insertAdjacentHTML('beforeend', `
    <shopify-store store-domain="https://${domain}" country="US" language="en"></shopify-store>
    <shopify-cart id="cart">
      <div slot="empty">Your cart is empty.</div>
      <div slot="checkout-button">Check out</div>
    </shopify-cart>`);

  boxes.forEach((box) => {
    const full = box.hasAttribute('data-full');
    box.innerHTML = `<shopify-context type="product" handle="${DEMO ? DEMO.handle : box.dataset.handle}">
      <template>${liveBox(full)}</template>
      <p class="buy__note" shopify-loading-placeholder>Loading price…</p>
    </shopify-context>`;
    if (full) new MutationObserver(() => updateShopPay(box)).observe(box, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-variant', 'disabled'] });
    setTimeout(() => { if (!box.querySelector('.buy__live')) problem(box); }, 10000);
  });

  document.addEventListener('click', (event) => {
    const cart = document.getElementById('cart');
    if (event.target.closest('[data-add]')) cart.addLine(event).showModal();
    if (event.target.closest('[data-cart]')) cart.showModal();
  });
  document.querySelectorAll('[data-cart]').forEach((b) => { b.hidden = false; });

  addScript('https://cdn.shopify.com/storefront/web-components.js');
  if (document.querySelector('[data-full]')) addScript('https://cdn.shopify.com/shopifycloud/shop-js/modules/v2/loader.pay-button.esm.js', true);
}

if (domain) connect();
else boxes.forEach((box) => { box.innerHTML = sampleBox(box.hasAttribute('data-full')); });

if (DEMO) {
  document.querySelectorAll('[data-notice]').forEach((n) => { n.textContent = "Demo: the cart is connected to Shopify's sample store, so it sells snowboards. Don't pay for one."; });
  document.querySelectorAll('a[href^="/board-shop"]').forEach((a) => { a.search = '?demo'; });
}

/* ---------- Photo gallery ---------- */
document.querySelectorAll('.gallery').forEach((g) => {
  const main = g.querySelector('.gallery__main img');
  const thumbs = g.querySelectorAll('.gallery__thumbs button');
  thumbs.forEach((t) => t.addEventListener('click', () => {
    const img = t.querySelector('img');
    main.src = img.src;
    main.alt = t.dataset.alt;
    thumbs.forEach((o) => o.setAttribute('aria-pressed', String(o === t)));
  }));
});

/* ---------- Pinout: pick a pin, see it on the board ---------- */
document.querySelectorAll('.pinout').forEach((p) => {
  const show = (n) => p.querySelectorAll('[data-pin]').forEach((el) => {
    const on = el.dataset.pin === n;
    el.classList.toggle('is-on', on);
    if (el.matches('tr')) el.querySelector('button').setAttribute('aria-pressed', String(on));
  });
  ['click', 'focusin', 'mouseover'].forEach((type) => p.addEventListener(type, (e) => {
    const el = e.target.closest('[data-pin]');
    if (el) show(el.dataset.pin);
  }));
});
