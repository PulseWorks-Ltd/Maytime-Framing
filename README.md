# Maytime Framing: website foundation

A hand-written, static website for Maytime Framing (Kloof, KZN). Plain HTML, one CSS file and one small JS file. There is no framework, no page builder and nothing to install.

---

## ⚠️ Before going live: must-do checklist

Search the code for **`TODO`** and **`REPLACE`**. The items that matter most:

1. **Opening hours.** They are placeholders. Update them in **4 places**: the footer (every page), `contact/index.html`, and the `openingHoursSpecification` schema in `index.html` and `contact/index.html`. They must match the Google Business Profile **exactly**.
2. **Geo coordinates.** Copy the exact pin from Google Maps into the schema (`latitude` / `longitude`).
3. **`sameAs` links.** Replace the Facebook and Instagram placeholder URLs in the schema, or delete them. Never leave placeholder URLs live.
4. **Contact form.** Set the form's `action` in `contact/index.html` (see "Contact form" below).
5. **Map embed.** Paste the real Google Maps embed URL into `data-src` on the Contact page.
6. **About page.** Add Mike's own words and the business's founding year/history (currently marked `[Placeholder]`).
7. **Images.** Swap `/images/placeholder.svg` for real photos (see "Images" below).
8. **Claims marked "CONFIRM".** A few service details (turnaround times, mount board types, re-stretching, mirror sizes) should be checked by Mike.

---

## How to preview it locally

From inside this folder, run:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser. (Opening the files by double-clicking them won't work properly, because links start with `/`.)

## How to publish

Upload the whole folder to any web host (Netlify, Cloudflare Pages, Vercel, or ordinary cPanel hosting). Make sure **HTTPS is on** and that `http://` and `www.` addresses redirect to `https://maytimeframing.co.za/`. Then submit `https://maytimeframing.co.za/sitemap.xml` in Google Search Console.

---

## URL structure

Each page is a folder with an `index.html`, so addresses are clean and end with `/`:

| URL | Purpose / target search |
|---|---|
| `/` | Home: "custom picture framing Kloof" |
| `/services/` | Overview of all services |
| `/services/custom-picture-framing/` | Picture framing and traditional frames |
| `/services/shadow-box-framing/` | Medals, jerseys, memorabilia: "shadow box framing Durban" |
| `/services/canvas-stretching/` | "canvas stretching Upper Highway" |
| `/services/block-mounting/` | Block mounts |
| `/services/mirror-framing/` | Mirrors |
| `/services/poster-framing/` | Posters |
| `/services/art-glass/` | Anti-reflective and UV glass |
| `/services/needlework-framing/` | Cross-stitch and embroidery |
| `/gallery/` | Portfolio with category filters |
| `/about/` | Mike's story and history |
| `/faq/` | Frequently asked questions |
| `/contact/` | Address, phone, hours, form, map, load-shedding note |
| `/thank-you/` | Form success page (hidden from Google) |
| `/404.html` | "Page not found" page |

Why: one page per service lets each one rank for its own search ("shadow box framing" and "canvas stretching" are different searches). Short, readable, hyphenated addresses, with the location in the page *content* rather than the URL, so the URLs never need to change if you add more areas.

"Traditional frames" is covered as a section of the Custom Picture Framing page rather than a separate thin page. Split it out later if you get enough photos and content.

## LocalBusiness schema (structured data)

Schema is hidden code (JSON-LD, in `<script type="application/ld+json">` blocks in each page's `<head>`) that tells Google the business facts directly.

- **Full `LocalBusiness` block** is on the **Home** and **Contact** pages. It holds name, address, both phone numbers, email, geo, hours, areas served, the list of services, and `sameAs` social links. It is typed `["LocalBusiness", "Store"]` (Store is a more specific kind of LocalBusiness that fits a walk-in shop).
- It has a fixed ID: `https://maytimeframing.co.za/#business`. Every other page **points to that ID** instead of repeating everything. Each **service page** has a `Service` block whose `provider` is that ID, plus `areaServed`.
- **`BreadcrumbList`** on all inner pages matches the visible breadcrumb trail.
- **`FAQPage`** on `/faq/` mirrors the visible questions. If you add a question, add it in both places.
- No star-rating (`AggregateRating`) schema was added on purpose. Google ignores self-hosted reviews for local businesses, and fake or placeholder reviews can get you penalised.

Test after launch with Google's **Rich Results Test** and **Schema Markup Validator**.

**Golden rule (NAP):** the Name, Address and Phone must be written identically on the site, Google Business Profile, Facebook and every directory listing.

## Images

Every image currently uses `/images/placeholder.svg`, with an HTML comment above it (`<!-- REPLACE IMAGE: … -->`) saying what photo belongs there.

To replace one, change only the `src`, and keep the `width`/`height` numbers in the right proportions (they stop the page jumping while loading).

- **Format:** WebP (or AVIF), around 1200 px wide for gallery images and about 1600 px for the hero image. Aim for 100–250 KB each. Free tool: squoosh.app.
- **File names:** descriptive, e.g. `medal-shadow-box-kloof.webp`, not `IMG_4032.jpg`.
- **Alt text:** describe what's actually in the photo ("Signed rugby jersey in a black shadow box frame"). Don't stuff keywords. Each `alt` is already written; adjust to match the real photo.
- **Loading:** only the top image on each page loads immediately. Everything else has `loading="lazy"`.
- **Photos to take:** the shopfront and signage (helps people find you), Mike at work, the moulding sample wall, close-ups of corners and mounts, before/after shots, and 3–5 photos per service.
- **Social share image:** `images/og-default.jpg` is a simple generated placeholder. Replace it with a 1200×630 photo of great framed work.
- **Logo:** `images/logo.png` is the original square logo, used for Google and social media. `images/logo-header.png` is the same logo with the empty space trimmed, used in the header. If you get a version with a transparent background (or an SVG) from your designer, swap it in for a sharper result.

## Design notes

- **Palette:** the Maytime brand colours. **Brand pink `#F430AC`** (exact match) is used for buttons, the call-to-action band, section accent bars, card borders and step numbers. **Brand grey `#4D4D4D`** (the logo background) is used for the header, so the logo blends in. Backgrounds are clean neutral whites and light greys, like gallery walls.
  - *Accessibility rule:* bright pink is only used as a **background or accent**, with near-black text on it. Small pink **text** (links, labels) uses a deeper pink, `#B3127A`, because `#F430AC` text on white is too faint to read (it fails accessibility contrast checks). WhatsApp green is darkened so white text on it is readable.
  - All colours live at the top of `css/main.css` as variables, so you change them in one place.
- **Fonts:** system fonts (serif headings, sans-serif body), so nothing extra downloads. If you want a brand font later, self-host one WOFF2 file.
- **Mobile:** menu button, 48 px tap targets, and a sticky WhatsApp button on every page.

## Contact form

Static sites can't send email by themselves. Easiest options:

- **Formspree** (free tier): create a form and paste its ID into `action="https://formspree.io/f/REPLACE_WITH_FORM_ID"`.
- **Netlify Forms** (if hosting on Netlify): remove the `action`, add `data-netlify="true"` to the `<form>` tag, and set `action="/thank-you/"`.

A hidden "honeypot" field is already included to catch spam bots.

## Editing tips

- The header, footer and floating WhatsApp button are repeated in every HTML file. If you change them (e.g. new phone number), use your editor's **find and replace across all files**.
- If the site grows past about 30 pages, consider moving to a simple static site generator (e.g. Eleventy) so the header and footer live in one file. The HTML and CSS here would carry straight across.
- When you add a page, add it to `sitemap.xml` and link to it from at least one other page.

---

## Recommended next content (for ranking power), in priority order

1. **Google Business Profile.** Fully complete it (categories: *Picture frame shop*, plus *Framing service*), add 20+ photos, post weekly, and ask every happy customer for a review. This matters more than anything on the site for "near me" searches.
2. **Real photos** on every service page and in the gallery.
3. **Genuine testimonials** (with permission) on the home and service pages. A commented-out section is ready on the home page.
4. **Expand each service page to 600–900 words**: process photos, materials and options, price guidance ("from R…"), and 1–2 mini case studies ("Medals framed for a family in Hillcrest").
5. **Location pages, only when you have real content for them:** e.g. `/picture-framing-hillcrest/` and `/picture-framing-westville/`, each with unique text, local jobs and directions. Avoid copy-paste "city pages", which Google treats as spam.
6. **Blog / guides (`/guides/`)**, for example: "How to frame a sports jersey", "Anti-reflective vs UV glass: which do you need?", "How to look after artwork in a humid Durban climate", "Framing ideas for matric certificates", "What to do with inherited medals".
7. **A "Framing process" page** with step-by-step photos.
8. **Local links:** listings on Kloof/Hillcrest community sites, Upper Highway business directories, local art groups, schools and sports clubs (e.g. offering to frame club jerseys).
9. **Keep NAP consistent** across every listing (Yellow Pages SA, Snupit, Facebook, etc.).
