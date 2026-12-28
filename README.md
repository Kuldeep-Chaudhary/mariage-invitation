# Mansi Choraria & Sourabh Singhvi — Royal Rajasthani Jain Wedding Invitation

A mobile-first, responsive scroll-reveal wedding invitation crafted in React, Vite, Tailwind CSS, Framer Motion, and Lenis smooth scrolling.

## Features
- **Interactive Wax-Seal Scroll Cover:** Deep indigo watercolor backdrop with golden particles and palace silhouette. Tapping the wax seal cracks it and smoothly unrolls the top & bottom wooden rollers to reveal the invitation.
- **Bilingual (Hindi & English):** Instant top-right `EN | हिं` switcher covering every heading, verse, event, and button.
- **Ambient Audio Player:** Floating bottom-left equalizer button. Plays a soft built-in tanpura & chime soundscape by default, or drop your own MP3 in `public/music.mp3` and update `weddingData.audio.audioUrl`.
- **Smooth Scroll Choreography:** Drifting marigold & rose petals (HTML5 Canvas), rotating mandala ring, parallax palace venue frame, unrolling antique parchment scroll cards, and staggered chapter reveals.
- **Interactive Bandhej Scratch Cards:** Touch- and mouse-friendly scratch cards for Month / Date / Year with auto-reveal and petal shower burst.
- **Complete Wedding Chapters:** Live countdown, event itinerary timeline with Google Maps & Add-to-Calendar links, family blessings (*Darshnabhilashi*), and WhatsApp RSVP form.
- **Single Data File:** All text, names, parents, dates, events, WhatsApp number, and section toggles live in `src/data/weddingData.ts`.

## Editing Your Details
Open [`src/data/weddingData.ts`](src/data/weddingData.ts) and edit:
- `couple` & `monogram`
- `weddingDate` (ISO date for countdown + display strings for scratch cards)
- `chapter1.bride` & `chapter1.groom` (names, grandparents, parents, cities)
- `chapterEvents.list` (dates, times, venues, dress codes, Google Maps links)
- `chapterFamily.groups` (*Darshnabhilashi*, little inviters, *Vineet*)
- `rsvp.whatsappNumber` (format: country code + number, e.g. `9198XXXXXXXX`)
- `audio.audioUrl` (optional: place `music.mp3` in `public/` and set `'/music.mp3'`)

To swap images, replace `src/assets/ganesha.jpg` and `src/assets/palace.jpg`.

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Vercel Deploy
This repo includes `vercel.json` and builds cleanly with standard Vite settings:
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Simply import this GitHub repository in Vercel and click **Deploy**.
