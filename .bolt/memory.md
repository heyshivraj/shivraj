# Project memory

## Product intent & audience

- Single-page marketing site for **Yashoda Tent Decor**, a tent house & event decoration business in Aligarh, UP, India (owner: Bablu Baghel).
- Goal: bold, modern, production-ready luxury brand site that converts local wedding/celebration visitors into WhatsApp enquiries; mobile-first traffic expected.
- Contact: phone/WhatsApp +91 82668 07000; address: Baraula Bypass, Trimurti Nagar, Yashoda, Aligarh, UP 202001.
- Only the five verified services may be shown: wedding decoration, birthday decoration, anniversary decoration, wedding stage decoration, tent house arrangements. Never invent services, awards, testimonials, or stats.
- Verified business facts: 4.8/5 rating, 61 Google reviews.
- Deployed via GitHub → Vercel; production correctness is a first-class requirement.
- Per `.bolt/prompt`: global design/tooling instructions exist and remain authoritative.

## Brand personality & voice

- Bold, bright, modern, clean — explicitly **not** dark-only, beige, or champagne-gold.
- Authentic only: no unverified promises, no fabricated reviews/photos.
- Location pride: "Aligarh, Uttar Pradesh" as a subtle hero label.

## Visual design & UX direction

- **Palette (current, user-mandated)**: Royal Blue `#172554`, Electric Blue `#2563EB`, Vibrant Orange `#F97316`, White `#FFFFFF`, Charcoal `#111827`. Bright white sections alternate with deep blue ones; orange is the CTA accent. Beige/champagne-gold themes forbidden going forward.
- Typography: elegant serif display headings (large, uppercase) + modern sans-serif body; unified across logo, nav, buttons.
- Text-based brand logo "YASHODA / TENT DECOR", consistent in navbar, hero, footer, mobile nav.
- **Hero**: "YASHODA TENT DECOR" large headline; subtitle "Making Your Special Celebrations Unforgettable."; original client photo background with glowing blue/orange accents; orange "Explore Our Work" + WhatsApp booking CTA buttons.
- Sections: hero, about, five services, masonry gallery with lightbox, Google rating (aggregate only + reviews button), Google Maps embed + "GET DIRECTIONS", contact with large CALL NOW / WHATSAPP / GOOGLE MAPS buttons, footer.
- **Image handling (hard rule)**: never crop, stretch, or distort client images; preserve original aspect ratios (`object-fit: contain`, `height: auto`; no fixed aspect boxes, no `object-cover` on client photos). Layouts adapted to each image's dimensions.
- All eight client photographs stored locally in `/public/images/` with **web-safe renamed filenames** (e.g. `wedding-stage.png`, `logo.jpeg`) — original names contained spaces, which broke production. Local paths only; external hosts, stock, and AI-generated photos forbidden. Anniversary service uses an elegant "Photo coming soon" treatment.
- Gallery: responsive masonry, subtle animations, full-image lightbox (`object-fit: contain`).
- Fully responsive across Android/iPhone/tablet/desktop: mobile-friendly nav, proper image sizing, readable text, correct spacing/button sizes, no horizontal scroll, no overlaps or broken layouts.
- Framer Motion smooth scrolling and reveals; sticky responsive nav; accessible contrast; semantic/SEO headings with Aligarh-focused metadata; icons via lucide-react.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind + Framer Motion; `@/` path alias (per `.bolt/prompt`).
- Only external embeds permitted: Google Fonts stylesheet and Google Maps embed; all `<img>` sources are local files.
- **Vercel fix (key learning)**: spaces in image filenames break case-sensitive production servers; files were renamed and all references updated. Build and typecheck now pass — keep verifying `npm run build` before finishing.
- **Maps**: Get Directions and the embed use the user's exact business link `https://maps.app.goo.gl/dbcfA88CH3rfEgM96`.
- All buttons functional: `tel:+918266807000`, WhatsApp via `https://wa.me/918266807000` (new tab, prefilled enquiry message), gallery lightbox, nav links, contact form.
- Testimonials: aggregate 4.8/5, 61 reviews only, linking to the Google Maps/reviews profile — no individual fabricated reviews.
- Contact form: frontend-only, submissions stored in Supabase; auth/secret keys kept in env vars, never in code (keep credentials out of memory). Owner reads enquiries via Supabase dashboard.
- Do not create new projects or delete working features; always inspect existing code first and improve in place.

## Open questions & assumptions

- Assume Supabase project/env vars are configured; confirm the owner can access the dashboard to view enquiries. Confirm no missing env vars are needed on Vercel.
- Email/SMS notifications for new submissions not implemented — await user direction.
- Anniversary service still lacks a dedicated photo; confirm when the client supplies one.
- Confirm whether a dedicated embed URL or review-profile URL is preferred over the short business link for the Maps iframe.
- Event date field in form is free-form (no min-date/timezone logic decided).
- Awaiting user confirmation that the Vercel deploy renders correctly after the filename/path fixes.