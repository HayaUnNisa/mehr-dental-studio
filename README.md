# Mehr Dental Studio — concept website (by Desiglo)

React + TypeScript + Vite + Tailwind + React Router + Framer Motion + Lucide.

## Run
npm install
npm run dev      # local preview
npm run build    # production build in /dist

## Deploy on Vercel
Import the folder/repo, framework "Vite". vercel.json already handles page refreshes on inner routes.

## Make it a real clinic
- All text, prices, hours, team and reviews: src/data/clinic.ts
- Photos: free Unsplash photos (Unsplash License, free for commercial use) loaded from their CDN, set in the `photos`, `team` and `cases` entries of src/data/clinic.ts. For a real client, replace them with the clinic's own photos (put files in public/images and use '/images/name.jpg').
- Before/after: uses real teeth photos with a simulated stain on the "before" side (`stain` = strength, `region` = where the teeth sit). For a real clinic, use genuine patient before/after photos with consent.
- Replace the demo reviews with real Google reviews, and remove the "fictional" line in src/components/Footer.tsx.

## Pages
/ · /treatments · /treatments/:slug (10) · /prices · /team · /before-after · /patient-guide · /book · /contact · 404

## Signature features
- Interactive tooth map (home): pick a tooth + symptom → likely treatment, price, booking link
- Before/after drag slider
- 4-step booking with dentist-specific days and a time-slot grid
- Live "Open now / closes at" badge in Pakistan time
- Scroll-drawn "smile line" section dividers, arched hero photo reveal
