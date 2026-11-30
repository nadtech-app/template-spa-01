---
name: clone-website
description: Clone a website by URL into a Next.js + Tailwind CSS app, including all subpages, assets and content stored as local JSON (no SQL). E-commerce sites default to 10 posts and 10 products. Images are WebP q80, contact info comes from nadtech.app, and the footer credits NAD. Use for website cloning, replication or reverse engineering.
argument-hint: "<url>"
---

# Clone a website

**Target URL:** $ARGUMENTS
If no URL is given, ask for it before doing anything else.

## 1. Set up the project (skip if already done)

1. Clone https://github.com/JCodesMore/ai-website-cloner-template into the current folder.
2. Rename the project (`name` in `package.json`) to match the folder name.
3. Remove the `origin` git remote.
4. Install dependencies (`npm install`).
5. Run `npm run check` and make sure it passes.
6. Work with browser access enabled so pages can be inspected visually.

## 2. Clone the site

- Clone the target URL together with **all** of its same-origin subpages, assets and content.
- **E-commerce sites:** by default, clone at most **10 posts and 10 products**, unless the user gives other numbers.
- **Tech stack:** Next.js (App Router) + Tailwind CSS. Keep the source URL paths as routes.
- **Data:** store all content as **local JSON only** (e.g. under `src/data/`). No database, no SQL, no CMS.
- Helper scripts in this skill's `scripts/` folder may be used: `crawl.mjs` (crawl pages) and `localize-images.mjs` (download and convert images).

## 3. Mandatory rules

1. **Images:** save every image locally and convert it to **WebP, quality 80%**.
2. **Contact info:** replace all contact information on the site (phone, email, address, social links, etc.) with the details from https://nadtech.app/.
3. **Footer credit:** at the very bottom of the footer, add the author credit: `Design & development by NAD`.

## 4. Done when

- Every crawled page has a matching route and renders like the original.
- No remote image URLs remain; all images are local `.webp` files.
- `npm run check` passes.
