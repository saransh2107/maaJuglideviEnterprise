# Maa Jungli Devi Enterprises website

A fast static website with no packages to install. You need Node.js 18 or newer.

- `npm run dev` builds the site and previews it at http://localhost:4173
- `npm run build` writes the finished site to `dist/`
- Business facts live in `site.config.mjs`. Page text lives in `src/content.mjs`.

## Before launch

1. Register `maajunglidevienterprises.com` if you have not already. It is set as `siteUrl` in `site.config.mjs`, so Google can list the site once it is online.
2. Check that 9616915318 is on WhatsApp. If not, change `whatsapp`.
3. Client names are hidden, because the company profile requires client permission. Once you have permission in writing, fill in the names in `site.config.mjs` and set `showClientNames: true`.
4. Run `npm run build`, then upload everything inside `dist/` to the root of your hosting, or connect this folder to Netlify or Vercel. Their settings files are included.
5. Make sure the site runs on https, and that www and non-www both lead to the address in `siteUrl`.

## Getting found on Google

Do these in order. The first three matter most.

1. **Google Search Console** (search.google.com/search-console): add the domain, submit `https://maajunglidevienterprises.com/sitemap.xml`, and request indexing for the home page and both product pages. Do the same in Bing Webmaster Tools.
2. **Google Business Profile** (business.google.com): use exactly the same name, address and phone as the website. Choose the closest chemical supplier category and add real photos. If customers do not visit the address, set it up as a service-area business with the address hidden.
3. **Reviews**: ask genuine customers for a Google review. Never buy reviews.
4. **Listings**: create IndiaMART, TradeIndia, ExportersIndia, Justdial and LinkedIn profiles that link to the website. Add their links to `profiles` in `site.config.mjs`.
5. **Links**: ask customers, transporters and trade associations to link to the site.
6. **Photos and proof**: add real photos of tankers and loading, and any licences or authorisations you hold.
7. **Every month**: open Search Console, see which searches show the site, and improve or add a page for the ones that matter.

Searches for the business name should come first, usually soon after Google indexes the site. Searches such as "spent sulphuric acid supplier Kanpur" compete with large marketplaces and usually take months. Nobody can guarantee the first position.
