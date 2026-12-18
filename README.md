# Retro Fest'27 — Retro Hacks · Event Website

Single-page event site for **Retro Hacks**, the 24-hour hackathon at **Retro Fest'27**, organised by the **Exadata Club, SRM Institute of Science and Technology, Vadapalani Campus**.

The look is an original post-apocalyptic, 1950s atomic-age wasteland terminal: green CRT phosphor, scanlines, rusted metal, hazard tape and a generic radiation symbol. It uses no franchise logos, names, mascots or assets.

## Run it

```bash
cd retro-hacks
npm install
npm run dev
```

Open the local URL that Vite prints (usually `http://localhost:5173`).

Build and preview the production version:

```bash
npm run build
npm run preview
```

The build runs TypeScript checking, creates `dist/`, and copies `dist/index.html` to `dist/404.html` for static hosts.

## Tech stack

- React + Vite + TypeScript
- Tailwind CSS v4 plus `src/styles/crt.css` for tokens and CRT effects
- Framer Motion for reveals and dialogs
- lucide-react icons
- Google Fonts: VT323, IBM Plex Mono, Bungee

## Update the content

**All site content lives in one file: `src/data/event.json`.** The UI reads it through `getEventData()` in `src/lib/getEventData.ts`. To use a Google Sheet, CMS or API later, replace the body of that function. The components do not need to change.

### Placeholders

A value that is `null`, empty or `"TBA"` automatically shows the themed placeholder:

```
[ DATA CORRUPTED — TBA ]
```

Set the real value in `event.json` and the placeholder disappears. No code change is needed.

### Common edits

| What to change | Field in `src/data/event.json` |
| --- | --- |
| Event date | `event.startDate`: kickoff date and time on Day 1 at 11:00 AM (ISO 8601 with time zone, for example `"2027-03-13T11:00:00+05:30"`). The countdown counts down to this time. `null` shows the TBA placeholder. |
| Event poster | `poster`: put the image in `public/` (for example `public/poster.png`) and set `poster` to `"/poster.png"`. `null` shows the "coming soon" placeholder. |
| Event end date | `event.endDate` (optional; defaults to `startDate` + `durationHours`) |
| Venue and map | `event.venue`, `event.mapEmbedUrl` (Google Maps embed URL) |
| Registration link | Paste the single Google Form link in `registration.registrationFormUrl` (one form covers all five domains) and set `registration.open` to `true`. |
| Registration state | `registration.status`: `"soon"`, `"open"` or `"closed"` |
| What to bring checklist | `whatToBring`: title, intro, `items` list and note |
| How to register steps | `ui.howToRegister`: title, badge, `steps` list and fee note |
| Problem statements | `domains[].problems`: `{ "code": "CY01", "title": "...", "description": "..." }` |
| Schedule | `schedule`: `[{ "day": "Day 1", "date": "...", "items": [{ "time": "...", "title": "...", "description": "..." }] }]` |
| FAQ | `faq`: `[{ "question": "...", "answer": "..." }]` |
| Coordinators | `contacts`: `[{ "name": "...", "role": "...", "phone": "...", "email": "..." }]` |
| Social links | `socials.instagram`, `socials.linkedin`, `socials.email` |
| Rules | `rules`: keep `type: "danger"` for the hazard warning, `"info"` for normal rules, `"pending"` for the pending note |
| UI labels and boot lines | `ui` and `boot` |

The Register button (navbar, hero, process section and mobile sticky bar) uses the same single link: `registration.registrationFormUrl`, when `open` is `true` and the link is set. Until the link is set, the button shows "REGISTER — LINK COMING SOON" and opens a themed dialog instead of a broken link. With `status: "closed"` it shows the "Registration closed" dialog.

### Countdown states

The mission clock counts down to `event.startDate`:

- No valid date (`event.startDate` is `null` or `"TBA"`): shows **TBA** and "Countdown starts once the date is announced." No numbers are shown.
- Before start: days, hours, minutes and seconds.
- Between start and end: **LIVE** with a segmented progress bar.
- After the end: **ENDED**.

### Domains with no problems yet

Each domain shows the classified message from `ui.domains.classified` until `problems` has at least one item.

## Pages and features

- Single-page home with sections: Hero, About, Domains, Process, Schedule, Rules, Venue, FAQ, Contact/Footer.
- Domain dossiers open in an accessible modal.
- Schedule day tabs, FAQ accordion, mobile menu and sticky mobile Register button.
- Boot-up terminal on first load, once per browser session, skippable with Esc or the skip button.
- Hidden root terminal easter egg: press `~` (or the backtick key). Commands: `help`, `domains`, `register`, `rules`, `clear`, `exit`.
- Terminal sound is off by default. The navbar has the toggle. Beeps are generated in the browser with the Web Audio API.
- `prefers-reduced-motion` turns off flicker, typing, glitch, boot animation and smooth scrolling.
- 404 page: any path other than `/` shows the "SIGNAL LOST" page. `dist/404.html` supports static hosts.
- SEO: title, meta description, Open Graph and Twitter card tags in `index.html`.

## Before you deploy

1. Set the real date, venue, map, Google Form link (`registration.registrationFormUrl`, `registration.open: true`, `registration.status: "open"`), schedule, FAQ, contacts and socials in `event.json`.
2. Replace `public/og-image.png` if the event details change.
3. In `index.html`, change the `og:image` and `twitter:image` values from `/og-image.png` to your full deployed URL (for example `https://your-domain/og-image.png`). Social sites need an absolute image URL.
4. Add an SPA rewrite for `/` if your host does not use `404.html` automatically. The site checks the path and renders the 404 page for non-root paths.
