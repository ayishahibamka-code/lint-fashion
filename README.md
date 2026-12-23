# Lint Fashion

Mobile-first storefront mockup based on the Lint brand board.

## Front-end architecture

- Astro static output for content-first pages; the current homepage is pre-rendered and served without a page-wide JavaScript framework runtime.
- Browser-native JavaScript for the few interactive features: campaign selector, product category filters and sort, search dialog, wishlist, size and color selection, direct WhatsApp order links, menu, and newsletter feedback.
- Responsive CSS with the brand palette and type system. Use Playfair Display for editorial headlines, Plus Jakarta Sans for interface and product copy, and Allura for handwritten accents.
- Product content and gallery paths live in `src/data/products.ts`; the ten product designs and cropped gallery photography from the supplied product mockups live in `public/products/`.
- Each product has a generated detail route with a photo gallery, size guide, fit notes, and front-end add-to-bag and wishlist interactions.
- Images are responsive, compressed remote placeholders. Replace them with optimized brand photography before launch. The hero is eager-loaded; product and story images load lazily.
- No backend or commerce provider has been selected. Product search, wishlist, and signup remain front-end mock interactions. Order buttons open WhatsApp with a prefilled product, size, color, and product URL for `+91 6238469177`.

## Brand tokens

| Token | Value |
| --- | --- |
| Lint Red | `#B21312` |
| Warm Ivory | `#F7F2EA` |
| Soft Beige | `#E8D8C7` |
| Blush | `#F3D9D8` |
| Espresso | `#292322` |
| White | `#FFFFFF` |

## Local development

```sh
npm install
npm run dev
npm run build
npm run preview
```

Node.js 22 or newer is recommended.
