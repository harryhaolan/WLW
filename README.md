# Wang Lik Wooden Development Limited — Website

宏力木業發展有限公司 · Solid-wood furniture manufacturer & global exporter, Hong Kong (est. 2019).

An ultra-minimal, premium static website. No build step, no dependencies — plain HTML, CSS and a single JS file.

## Structure

```
wanglik/
├── index.html        Home
├── about.html        About / story / timeline
├── products.html     Collections + materials
├── export.html       Export & manufacturing capabilities
├── contact.html      Company details + enquiry form
├── css/style.css     Design system
├── js/main.js        Sticky header, mobile nav, scroll reveal, form
└── assets/favicon.svg
```

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
cd wanglik
python3 -m http.server 8080
# visit http://localhost:8080
```

## Deploy

It's a static site — host it anywhere (GitHub Pages, Netlify, Cloudflare Pages, Vercel, or any static host).

**GitHub Pages:** push this folder to a repo, then Settings → Pages → deploy from `main` / root. For the custom domain `wanglikltd.com`, add a `CNAME` file containing `wanglikltd.com` and point your DNS at GitHub Pages.

## Design notes

- **Type:** Cormorant Garamond (display serif) + Jost (sans) via Google Fonts.
- **Palette:** warm bone / cream backgrounds, near-black ink text, walnut accent.
- **Imagery:** product photos are currently elegant CSS "wood-grain" placeholders (`.woodframe`). Replace each with a real photo by swapping the `<div class="woodframe …">` block for an `<img>` — the surrounding layout stays the same.

## To customise later

- **Contact / company info** lives in the footer of every page and on `contact.html`.
- **Form** uses a `mailto:` fallback (opens the visitor's email client to `wanglikltd@gmail.com`). To capture submissions on a server, point the `<form data-inquiry>` at a service like Formspree and remove the JS handler in `js/main.js`.
- **Stats** (markets served, etc.) are placeholders — update the numbers in the `.stats` blocks once confirmed.
