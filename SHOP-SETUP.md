# Opening the board shop

The shop pages live on our site. Shopify runs the price, stock, cart, payment and Shop Pay.

```
Our page (/board-shop/power-monitor)
  data-handle="power-monitor"  --->  Shopify product with the handle "power-monitor"
                               <---  price, stock, options
  Add to cart / Shop Pay       --->  Shopify checkout ---> order lands in Shopify, you ship it
```

## Try it before you have a store

Add `?demo` to a shop address, like `/board-shop?demo`. The cart connects to Shopify's public sample store, so it sells snowboards. This stops working once your own store is connected.

## Connect your store

1. Create a Shopify store and pick the Basic plan: https://www.shopify.com/pricing
2. In Shopify, turn on Shopify Payments, then Shop Pay.
3. Add each board as a product. Set its handle (the end of its web address) to match our page, for example `power-monitor`.
4. Set the product to Active and available on the Online Store channel.
5. Put the store address in `assets/js/shop.js`, on the `domain:` line, like `'coast-charging.myshopify.com'`.
6. Push a branch and place a test order on the Vercel preview before merging.

If a price won't load, check steps 3 and 4 first.

## Before opening to the public

- Link to `/board-shop` from the menu in `index.html`. Right now only people with the link can find it.
- Delete the `noindex` line near the top of `board-shop.html` and each page in `board-shop/`.
- Delete the sample notices (`data-notice`) and the `Sample` tags.
- Replace the "Not decided yet" lines for shipping and returns in `board-shop.html`.
- Replace the sample specs, pins and pictures.

## Add or change a board

1. Copy a page in `board-shop/` and rename it. The file name becomes the address.
2. Change the title, copy, specs, pins and `data-handle`.
3. Put pictures in `assets/boards/`. Photos work as well as drawings.
4. Copy a `<li class="board">` card in `board-shop.html` and point it at the new page.
5. In the pinout, `--x` and `--y` say how far across and down the picture each pin sits, in percent.

## Hats and stickers

- The pages are `board-shop/trucker-hat.html` and `board-shop/sticker-pack.html`. Pictures are in `assets/merch/`.
- They use the stand-in logo from the website header. Swap in the final logo before ordering any.
- In Shopify, use the handles `trucker-hat` and `sticker-pack`. Add the hat colors as options on one product.
- Picking a color in the Shopify menu doesn't change the picture on our page yet.
- To sell without keeping stock, Printful's Shopify app makes and ships each order: https://www.printful.com/integrations/shopify

## Shopify docs

- Storefront Web Components: https://shopify.dev/docs/api/storefront-web-components
- Shop Pay button: https://shopify.dev/docs/storefronts/headless/additional-sdks/web-components
