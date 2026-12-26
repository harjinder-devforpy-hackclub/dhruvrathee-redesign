# Task Checklist — dhruvrathee.com Viral Redesign

- [x] Full live site audit & crawl of `dhruvrathee.com` (verified 404 on `/sitemap.xml` & `/robots.txt`, extracted all 5 pages + real JSON datasets)
- [x] Define Editorial Broadsheet + Investigative Dossier design system in `DESIGN.md`
- [x] Slice 1: Sync all 20 authentic visual assets & 4 live JSON datasets (`124` videos, `125` PDFs, `14` corrections, `1,370` quiz questions) + install dependencies
- [x] Slice 2: Build persistent Node.js backend API (`server/index.js`) with search/filtering, form validation & atomic disk storage, rate limiting, honeypot, and real `/sitemap.xml` + `/robots.txt`
- [x] Slice 3: Build all 5 daylight broadsheet pages (`HomePage`, `ArchivePage`, `VideoDossierPage`, `QuizPage`, `WorkWithMePage`) + `Navbar`, `CommandSearch`, `Footer`
- [x] Slice 4: Run full QA (`tsc --noEmit`, `vite build`, 17/17 backend API & attack tests, restart persistence check, and headless Chrome screenshots at 1440x900 & 390x844) and clean up scratch files
