# Soumya & Tejas — Royal Interactive Wedding Invitation

An original, responsive digital wedding invitation built with React, Vite, Tailwind CSS, Framer Motion, CSS 3D transforms, and Lucide React. It is a static frontend; there is no backend, database, authentication, or environment configuration.

## Requirements
- Node.js 20+ recommended
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Build and preview
```bash
npm run build
npm run preview
```

## Customize the invitation
Edit `src/config/wedding.js` to change:
- Bride and groom names and parents
- Wedding date/time, display date, venue, and address
- Blessing and optional hidden message
- Music path, image path, and theme colors

Use an ISO date/time including the timezone, for example `2027-02-14T18:30:00+05:30`. Keep `dateTime` as an empty string until the real date is confirmed. `displayDate` can optionally contain a manually formatted date.

## Add music
Place your own licensed MP3 at `public/music/wedding.mp3`. Music playback is user-triggered to respect browser autoplay policies. If the file is missing or invalid, the music player reports that music is unavailable without breaking the invitation.

## Images
A small original SVG ornament is included at `public/images/floral-arch.svg`. You can add your own optimized local images under `public/images/` and update `wedding.images` in the config if you decide to use them.

## Deploy to Vercel
1. Push this folder to a Git repository.
2. Import the repository in Vercel.
3. Framework preset: **Vite** (usually detected automatically).
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. No environment variables are required.

All app routes are handled as a single Vite page, so standard Vercel static deployment is sufficient.

## Included interactions
- Tap-to-open royal invitation book and skip-intro option
- Touch/mouse scratch-to-reveal card, plus an accessible Reveal button
- Downloadable `.ics` calendar event when a date is configured
- Live countdown with missing-date and post-date states
- Hidden blessing reveal
- Persistent in-page audio player (once user starts playback)
- Responsive navigation, scroll progress, reduced-motion support, and keyboard-visible focus styles

## Notes
- Real wedding details are intentionally left blank; no date, time, or venue has been invented.
- The music MP3 is not included. Add your own file at the path above.
