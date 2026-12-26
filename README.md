# Dhruv Rathee — Editorial Broadsheet & Source Archive Redesign

A full-stack redesign of `dhruvrathee.com` rebuilt as a daylight **Editorial Broadsheet & Investigative Dossier** backed by 100% real crawled data (`124` videos, `125` source PDFs, `14` timestamped public corrections, `1,370` quiz questions, and a full in-app **Dhruv Rathee Academy** experience) — plus a built-in **Before / After** straight-line split comparison slider.

---

## Live URLs

| Page / Resource | Live URL |
| :--- | :--- |
| **Home (Editorial Front Page + Full-Page Before/After)** | https://dhruvrathee-redesign.vercel.app/ |
| **Videos & Source PDFs Archive (124 Dossiers)** | https://dhruvrathee-redesign.vercel.app/videos |
| **Public Corrections Ledger (14 Timestamped Entries)** | https://dhruvrathee-redesign.vercel.app/videos?tab=corrections |
| **Sample Sourced Dossier (#808)** | https://dhruvrathee-redesign.vercel.app/video/808 |
| **Knowledge Quiz (1,370 Questions)** | https://dhruvrathee-redesign.vercel.app/quiz |
| **Work With Me (Careers)** | https://dhruvrathee-redesign.vercel.app/work-with-me |
| **Brand Sponsorships** | https://dhruvrathee-redesign.vercel.app/work-with-me?tab=sponsor |
| **Academy Home (Real Thumbnails, Courses, Guides & Video Reviews)** | https://dhruvrathee-redesign.vercel.app/academy |
| **Course: The YouTube Blueprint** | https://dhruvrathee-redesign.vercel.app/academy/youtube |
| **Course: Master ChatGPT** | https://dhruvrathee-redesign.vercel.app/academy/chatgpt |
| **Course: Master Time Management** | https://dhruvrathee-redesign.vercel.app/academy/time-management |
| **Course: The AI Masterclass (Live)** | https://dhruvrathee-redesign.vercel.app/academy/aimasterclass |
| **Course: Making Apps & Games with AI (Bootcamp)** | https://dhruvrathee-redesign.vercel.app/academy/aibootcamp |
| **E-Book: 100 Careers Nobody Told You About** | https://dhruvrathee-redesign.vercel.app/academy/100-careers-ebook |
| **E-Book: To Hell With That Job!** | https://dhruvrathee-redesign.vercel.app/academy/to-hell-with-that-job |
| **Handbook: Beyond Strict Parenting** | https://dhruvrathee-redesign.vercel.app/academy/beyond-parenting |
| **E-Book: The Power of Universe** | https://dhruvrathee-redesign.vercel.app/academy/ebooks |
| **Guide: Flood Survival Guide** | https://dhruvrathee-redesign.vercel.app/academy/flood-survival-guide |
| **Guide: The Fabric Scorecard** | https://dhruvrathee-redesign.vercel.app/academy/the-fabric-scorecard |
| **GitHub Repository** | https://github.com/harjinder-devforpy-hackclub/dhruvrathee-redesign |

---

## Before vs. After — Live Redesign Comparison

### Interactive Straight-Line Before / After Slider (Built Into the Navbar)
Click **Before / After** anywhere on the site (desktop or iPhone) to scroll **both full webpages together in sync** from Hero to Footer while dragging the pinned straight vertical red divider line left or right. Click **Exit Compare** to return straight to the live interactive site.

| Desktop Split Slider (`1440×900`) | iPhone Split Slider (`390×844`) |
| :---: | :---: |
| ![Before and After Desktop Slider](screenshots/after-compare-slider-desktop.png) | ![Before and After iPhone Slider](screenshots/after-compare-slider-iphone.png) |

### Full Side-by-Side: Front Page

| Before — Original (`dhruvrathee.com`) | After — Editorial Broadsheet Redesign |
| :---: | :---: |
| ![Before Desktop](screenshots/before-desktop.png) | ![After Desktop](screenshots/after-home-desktop.png) |

### Redesigned Academy Page (`/academy`) — No External Redirect
Clicking **Explore Academy Courses** or **Academy** opens the redesigned in-app Academy page matching the site's `Newsreader` editorial typography, with all **5 flagship courses**, **6 e-books & survival guides**, real downloaded course thumbnails, press logos, **9:16 vertical student video reviews** separated from **16:9 official course trailers**, and an instructor profile.

| Academy Desktop (`1440×900`) | Academy iPhone (`390×844`) |
| :---: | :---: |
| ![Academy Desktop](screenshots/after-academy-desktop.png) | ![Academy iPhone](screenshots/after-academy-mobile.png) |

### Dedicated Course & Guide Subpages (11 Separate Pages)
Every course, e-book, and survival guide from `academy.dhruvrathee.com` has its own dedicated redesigned page (`/academy/youtube`, `/academy/chatgpt`, `/academy/time-management`, `/academy/aimasterclass`, `/academy/aibootcamp`, `/academy/100-careers-ebook`, `/academy/to-hell-with-that-job`, `/academy/beyond-parenting`, `/academy/ebooks`, `/academy/flood-survival-guide`, `/academy/the-fabric-scorecard`) with real downloaded thumbnails, full lesson-by-lesson syllabi, dedicated **9:16 vertical student video reviews**, separated **16:9 official course trailers**, and FAQs.

| The YouTube Blueprint (`/academy/youtube`) | The AI Masterclass (`/academy/aimasterclass`) |
| :---: | :---: |
| ![YouTube Blueprint](screenshots/after-academy-youtube-desktop.png) | ![AI Masterclass](screenshots/after-academy-aimasterclass-desktop.png) |

### Mobile / iPhone Experience (`390×844`)

| Before — Mobile | After — Mobile |
| :---: | :---: |
| ![Before Mobile](screenshots/before-mobile.png) | ![After Mobile](screenshots/after-home-mobile.png) |

---

## What Changed (Before vs. After)

| Area | Before (`dhruvrathee.com`) | After (This Redesign) |
| :--- | :--- | :--- |
| **Visual Language & Typography** | Generic dark template with neon accents and cluttered overlays | Unified daylight editorial broadsheet (`#F7F5F0` newsprint, `#121316` ink, `#C8281E` vermilion, `#156A43` verified green) with self-hosted `Newsreader` (`.font-editorial`), `Plus Jakarta Sans`, and `JetBrains Mono` across every route including all Academy pages |
| **Brand Logos** | Dark-only white SVGs that broke on light surfaces | Authentic light-mode vector brand marks (`TIME`, `BBC`, `DW`, `France 24`, `Netflix`, `Frontline`, `Al Jazeera`, `The Wire`, `Brut`, `NDTV`, `Spotify`) with balanced optical heights |
| **Photography** | Cropped portrait frames & overlapping caption boxes | Native aspect-ratio framing (`1:1` hero portrait + `3:4` studio/Salzburg/Bangkok triptych) with clean editorial `<figcaption>` bars |
| **Academy & 11 Subpages** | Redirected users away to an external domain | Full in-app `/academy` hub + **11 dedicated course, e-book, and guide subpages** with 100% real text, locally bundled thumbnails, expandable syllabi, and FAQs |
| **Video Reviews vs. Trailers** | Mixed aspect ratios and trailers grouped with student testimonials | **5 Verified Student Video Reviews** in borderless `9:16` vertical Shorts cards + `9:16` vertical player modal, cleanly separated from **4 Official Course Trailers & Intros** in a dedicated `16:9` widescreen section |
| **Source Archive & Corrections** | Flat links with broken `0` stat counters | Searchable 124-dossier archive (`Ctrl+K` command palette), 125 verified PDFs, and a 14-item timestamped **Public Corrections Ledger** |
| **Knowledge Quiz** | Basic static page | Interactive **1,370-question** quiz engine with category/difficulty filters and persistent community average scoring (works on both Node server & static Vercel) |
| **Before / After Mode** | None | Built-in full-page synchronized-scroll **Before / After** slider in the header with fast WebP full-page captures, Desktop/iPhone switcher, and mouse/touch/keyboard drag |
| **Static Vercel Compatibility** | API-only calls that returned 405 on static hosting | Zero-405 static-host mode with bundled JSON datasets, client-side form validation, local persistence, static `sitemap.xml` (141 URLs), and `robots.txt` |

---

## Multi-Device Playwright QA Results

Verified via automated **Playwright** end-to-end tests across **Desktop (`1440×900`)** and **iPhone (`390×844`)** covering all **19 live routes**, interactive Quiz submission, Careers & Sponsorship form validation/submission, Command Search (`Ctrl+K`), Before/After synchronized scroll slider, unified `Newsreader` typography across Academy, and separated `9:16` Student Video Reviews & `16:9` Course Trailer modals:

- **Desktop (`1440×900`)**: `0px` horizontal overflow · `0` broken images · `0` console/page errors · `0` HTTP 4xx/5xx errors
- **iPhone (`390×844`)**: `0px` horizontal overflow · `0` broken images · `0` console/page errors · responsive drawer, touch slider & all 11 Academy subpages verified

---

## Tech Stack & Architecture

- **Frontend**: React 19, TypeScript, Vite 6, Tailwind CSS v4, self-hosted `@fontsource` typography (`Newsreader`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Static & Full-Stack Deployment**: Auto-deploys as a zero-error static SPA on Vercel (`vercel.json`, `public/data/*.json`, `public/sitemap.xml`, `public/robots.txt`) and also includes a zero-dependency Node.js server (`server/index.js`) for local/self-hosted API persistence.

---

## Run Locally

```bash
npm install
npm run build
node server/index.js
```

Then open `localhost:4173` in your browser.
