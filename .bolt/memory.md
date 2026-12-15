# Project memory

## Product intent & audience

- Single-page marketing site for **Yashoda Tent Decor**, a tent house & event decoration business in Aligarh, UP, India (owner: Bablu Baghel).
- Goal: premium, cinematic luxury brand presence that converts local wedding/celebration visitors into WhatsApp enquiries; most traffic expected on mobile.
- Contact: Bablu Baghel, phone/WhatsApp +91 82668 07000; address: Baraula Bypass, Trimurti Nagar, Yashoda, Aligarh, UP 202001.
- Only the five verified services may be shown: wedding decoration, birthday decoration, anniversary decoration, wedding stage decoration, tent house arrangements. Never invent services, awards, testimonials, or stats.
- Verified business facts: 4.8/5 rating, 61 Google reviews.
- User's recurring directive: final result must look like a high-end wedding decoration brand website, not a generic business template.

## Brand personality & voice

- Warm editorial luxury — sophisticated and balanced rather than flat-dark; understated, premium.
- Authentic only: no unverified promises, no fabricated reviews/photos.
- Location pride: "Aligarh, Uttar Pradesh" as a subtle hero label.

## Visual design & UX direction

- **Palette (updated)**: deep charcoal black (base), warm ivory (light sections/text on dark), champagne gold (accent — used sparingly), subtle beige (balancing neutrals). Explicit user guidance: visually balanced, sophisticated, avoid excessive gold and boring all-dark sections — so mix dark and ivory/beige sections for rhythm.
- Typography: elegant serif headings (large, uppercase display) + modern sans-serif body; consistent across logo, nav, buttons.
- Text-based brand logo "YASHODA / TENT DECOR" (gold/white serif, minimal emblem), consistent in navbar, hero, footer, mobile nav.
- **Hero (redesigned per user)**: "YASHODA TENT DECOR" as the main headline in large, beautiful serif typography; subtitle "Making Your Special Celebrations Unforgettable."; original client photograph background; subtle animations; premium luxury-wedding first impression. The earlier generic "CELEBRATIONS, CRAFTED BEAUTIFULLY." heading was removed.
- Sections: hero, about, five services, masonry gallery with lightbox, Google rating (aggregate only + reviews button), Google Maps embed + "GET DIRECTIONS" button, contact ("LET'S PLAN SOMETHING BEAUTIFUL.") with three large buttons (CALL NOW / WHATSAPP / GOOGLE MAPS), footer.
- **Image handling (hard rule from user)**: never crop, stretch, or distort any client image. Use `object-fit: contain` with `height: auto`; preserve original aspect ratios; no fixed aspect-ratio boxes, no `object-cover` on client photos.
- All **eight supplied client photographs** integrated, stored locally in `/public/images/`, local paths only. External image hosts, stock sites, and AI-generated photos strictly forbidden. Anniversary service uses an elegant "Photo coming soon" treatment.
- Gallery: masonry layout, elegant animations, full-image lightbox previews (`object-fit: contain`).
- Framer Motion smooth scrolling, subtle reveals/hover effects; sticky responsive nav, fully responsive on mobile and desktop.
- Accessible contrast, semantic/SEO headings with Aligarh-focused metadata.
- Icons via lucide-react (per `.bolt/prompt` global instructions).

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind + Framer Motion; `@/` path alias (per `.bolt/prompt`).
- Only external embeds permitted: Google Fonts stylesheet and Google Maps embed; all `<img>` sources are local files.
- **Maps (updated)**: Get Directions button must open the user's exact business link `https://maps.app.goo.gl/dbcfA88CH3rfEgM96` (replaces the earlier `maps/search/?api=1&query=` URL). Maps embed uses the same business location.
- All buttons functional: `tel:` calling, WhatsApp via `wa.me` deep link (new tab, prefilled enquiry message, supports app and WhatsApp Web), gallery lightbox, working nav links, contact form interface.
- Testimonials: aggregate 4.8/5, 61 reviews only, linking to the business's Google Maps/reviews profile — no individual fabricated reviews.
- Contact form: frontend-only, submissions stored in a secure Supabase database; auth/secret keys kept in env vars, never in code (keep credentials out of memory). Owner reads enquiries via Supabase dashboard; email notifications identified as possible next step.
- Production build and type checks pass.

## Open questions & assumptions

- Assume Supabase project/env vars are configured; confirm the owner can access the dashboard to view enquiries.
- Email/SMS notifications for new submissions not implemented — await user direction.
- Anniversary service still lacks a dedicated photo; confirm when client supplies one.
- Maps embed iframe uses the short business link; confirm whether a dedicated embed URL or review-profile URL is preferred.
- Event date field in form is free-form (no min-date/timezone logic decided).