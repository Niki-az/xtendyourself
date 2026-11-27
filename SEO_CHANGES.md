# SEO, Performance & Accessibility — Changes Report

Plain-English summary of what changed in the code, what still needs a decision from the client, and how to read the before/after performance picture. No visuals were changed — same layout, colors, fonts, and spacing throughout. No business facts (name, phone, hours, address) were invented; anything uncertain is flagged below.

## Table A — Done in code, page by page

| Page | What changed | Why it matters |
|---|---|---|
| All pages (layout) | Added `lang="en-US"`, a skip-to-content link, visible keyboard focus outlines, one shared `HairSalon`/`WebSite` JSON-LD block | Screen reader and keyboard users can navigate properly; Google can understand this is a real local business site. |
| All pages (layout) | `metadataBase` + env-driven Search Console/Bing verification tags (blank unless set) | Lets the client verify domain ownership later without any code changes or leaked IDs. |
| All pages | GA4/GTM script loader that renders nothing unless `NEXT_PUBLIC_GA_ID`/`NEXT_PUBLIC_GTM_ID` are set, loaded non-blocking (`afterInteractive`) | No tracking fires until the client supplies real IDs; analytics never slows down page load. |
| Home (`/`) | Added full unique title/description/canonical/OG/Twitter tags (page had **none** before) | The homepage previously had no meta description or OG tags at all — Google and social shares were showing nothing useful. |
| Salon Services + 6 sub-pages, A La Carte, Salon Packages, Beauty Gallery, About, Testimonials, Beauty Blog, Contact, every blog post | Unique 50–60 char title, 120–155 char description, canonical link, Open Graph + Twitter card, `BreadcrumbList` JSON-LD | Each page now describes itself distinctly in search results and social previews instead of sharing generic/duplicate tags; breadcrumbs can show as rich snippets in Google. |
| 6 service sub-pages | Added `Service` JSON-LD (name, description, provider, area served) | Lets Google understand these are services this specific business offers, which can surface in local/service search results. |
| Strand by Strand page | Added `FAQPage` JSON-LD from the 5 existing Q&A items already on the page | Can earn an FAQ rich result in Google — built only from real Q&A text already on the page, nothing invented. |
| Every blog post (`/[slug]`) | `generateMetadata` now sets a real description/canonical/OG (previously title-only) + `BlogPosting` JSON-LD from existing title/date/author/image | Each post can now be shared and indexed properly instead of using a bare title tag. |
| Header & Footer | Converted phone number to a tap-to-call `tel:` link plus a tap-to-text `sms:` link (Footer gained the text link it was missing); added `data-track`/GA4 `trackEvent()` hooks | Mobile visitors can call or text in one tap instead of copying a number; the business can see call/text click counts in GA4 once it's connected. |
| Header & Footer | Expanded clickable area on social icons and the mobile menu button to 48×48px using padding + matching negative margin (no visual size change) | Easier to tap accurately on a phone without making anything look bigger. |
| Header | Converted the dropdown navigation to semantic `<nav><ul><li>` with `aria-label`s; mobile menu button now has `aria-expanded`/`aria-controls` | Screen readers and assistive tech can now understand and operate the menu correctly. |
| FAQ accordion | Added `aria-expanded`/`aria-controls` to the toggle buttons | Screen reader users now hear whether each question is open or closed. |
| Beauty Gallery, Salon Packages, Hair Extension Prices, Hair Color Services, Hair Restore, Cancer Patient Services | Replaced repeated generic `alt` text (e.g. the same "XYS luxury hair extensions result" on 4+ photos) with unique, descriptive alt text per photo | Each image now has real alt text for screen readers and image search, instead of identical duplicate text. |
| `SplitBanner` component (used on 11 pages) | Only the one true hero image per page now loads with `priority`; every other `SplitBanner` image on the same page now lazy-loads | Previously **every** SplitBanner image on a page loaded eagerly (e.g. 5 images at once on the Salon Services page), competing for bandwidth and hurting load speed. Now only the real above-the-fold image is prioritized. |
| `ThreePanelBand` (homepage) | Swapped a raw CSS `background-image` for `next/image` (same visual color-blend effect, via `mix-blend-mode`) | These 3 images are now served as optimized AVIF/WebP and properly lazy-loaded, instead of bypassing Next's image pipeline entirely. |
| `VideoSection` (homepage video thumbnail) | Swapped a raw CSS `background-image` (YouTube thumbnail) for `next/image` | Same visual result, now optimized and lazy-loaded instead of an unoptimized remote image. |
| Blog "Read More" links | Added descriptive `aria-label`s naming the actual post title | Previously every card said just "Read More" with no context for screen reader users jumping link-to-link. |
| Site-wide | `app/sitemap.ts`, `app/robots.ts`, custom `not-found.tsx` (with links back to Home/Services/Contact) | Google can now discover every real page and blog post automatically; broken/old links get a helpful 404 instead of a dead end. |
| `next.config.ts` | Long-cache headers for static assets/images; old WordPress URLs (`/feed`, `/wp-admin`, `/wp-login.php`) 301-redirect home; Netlify preview/branch deploys stay `noindex`, production stays indexable | Faster repeat visits; no risk of Google ever indexing a staging URL; no dead WordPress links left over from the old site. |
| Fonts | `next/font/google` already used; confirmed `display: "swap"` on both fonts | Text is visible immediately while fonts load, instead of invisible text. |

## Table B — Needs client/manual input before launch

| Item | What's needed | Why it matters |
|---|---|---|
| **City mismatch (flagged as required)** | The old site's `<title>` tags inconsistently said "Phoenix AZ," "Scottsdale," and "Gilbert" in different places, while every page heading (H1) says "Cave Creek." The code now standardizes on **Cave Creek, AZ** everywhere (one setting in `src/lib/site.ts`). Please confirm this is the correct primary city — if the business actually wants to rank for Phoenix or Scottsdale instead, that's a one-line change. | Search engines need one consistent city to associate with the business; picking the wrong one could mean showing up in the wrong city's local search results. |
| GA4 property | Create a GA4 property and provide the Measurement ID as `NEXT_PUBLIC_GA_ID` (and `NEXT_PUBLIC_GTM_ID` if using Tag Manager) | No analytics data is collected until this is set — the code is ready but intentionally has no ID baked in. |
| Google Search Console / Bing Webmaster access | Provide a verification code for `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION`, or grant the developer access to add it | Needed so the client can see how the site performs in real Google/Bing search and submit the new sitemap. |
| Confirmed NAP (Name/Address/Phone) & hours | The current site has never published a street address or posted hours (it's by-appointment-only), so the `HairSalon` structured data intentionally omits address/geo/hours rather than inventing them. If the client wants to add a Google Business Profile address or real hours, those can be added to the structured data in `src/lib/site.ts`. | Structured data with a missing or fake address can suppress rich results or cause data to be rejected by Google; it's safer to omit than to guess. |
| Real photo descriptions | Gallery alt text was improved to be unique and descriptive from the file names and nearby context (e.g. model's first name, type of result), but it is still a best guess, not a professional description of each photo | If the client wants fully accurate captions (e.g. exact service performed in each photo), someone with real knowledge of each photo should review the alt text list. |
| Privacy policy text | No privacy policy page exists yet, and none was requested, so none was added | If GA4 or a contact form collects any visitor data, most privacy/consent requirements expect a published privacy policy — worth adding before relying heavily on analytics. |
| Domain redirect plan | Old WordPress URLs for admin/login/feeds now 301 redirect to the homepage. If there's a full list of other old URLs from Google Search Console (old blog post slugs, category pages, etc.) that used different paths than the ones already matched, those should be added to `redirects()` in `next.config.ts` | Missing redirects on real old URLs that have external backlinks or exist in Google's index would otherwise 404 and lose that SEO value. |
| YouTube video title says "Gilbert, AZ" | `VideoSection.tsx` labels the embedded video "Xtend Yourself Hair Salon \| Gilbert, AZ" — left unchanged since it may reflect the real video's original context, but it has the same city inconsistency called out above | Worth a quick confirmation on whether that label should also say Cave Creek. |

## Table C — Lighthouse before/after

| Page | Status |
|---|---|
| Home, Salon Services, Contact, Beauty Gallery, Beauty Blog | **Not run in this environment** — this sandbox has no outbound internet access, so Lighthouse (which needs to reach Google's APIs / run a real Chrome audit against a publicly reachable or properly networked URL) cannot execute here. |

**Recommendation:** once this is deployed to a Netlify preview or the client reviews it, run Lighthouse (Chrome DevTools → Lighthouse tab, or `npx lighthouse <url> --view`) against these 5 pages on both Mobile and Desktop, before and after this change set, and drop the scores into this table. Based on the changes made (lazy-loaded images, single prioritized hero image per page, swapped-out unoptimized background images, cached static assets, non-blocking analytics), expect measurable improvements to **LCP** and **TBT** in particular on pages that previously loaded 3–5 images eagerly (Salon Services, Salon Packages, Hair Extension Prices).

---

**Build status:** `npm run build` and `npm run lint` both pass cleanly with zero errors or warnings as of this change set.
