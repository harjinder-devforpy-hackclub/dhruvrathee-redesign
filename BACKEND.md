# BACKEND.md — Dhruv Rathee Redesign API

## Stack
Node.js 24 native `http` + atomic JSON disk storage (`server/storage/`) backed by the real crawled datasets (`videos.json`, `quiz.json`, `pdfs.json`, `feed.json`). Zero external server dependencies.

## Endpoints
| Method | Path | Purpose | Validation / Guards |
|---|---|---|---|
| `GET` | `/api/health` | Service health + real dataset counts | Public read-only |
| `GET` | `/api/videos` | Search/filter/paginate all 124 real videos | Clamped `limit<=200`, `page>=1` |
| `GET` | `/api/videos/:number` | Full Video Dossier (video + corrections + quiz questions) | `404` on unknown issue number |
| `GET` | `/api/corrections` | All 14 timestamped public corrections | Public read-only |
| `GET` | `/api/quiz/meta` | 7 categories + real question counts + persistent community stats | Public read-only |
| `GET` | `/api/quiz/questions` | Shuffled real quiz questions filtered by category/difficulty/video | `count` clamped `1..25` |
| `POST` | `/api/quiz/score` | Persist completed quiz score atomically | Integer bounds `0 <= correct <= total <= 50` |
| `POST` | `/api/forms/submit` | Persist Careers or Brand Sponsorship enquiries | Strict field validation, honeypot, 15 req/15m IP rate limit, 64KB body cap |
| `GET` | `/sitemap.xml` | Complete XML sitemap (128 URLs) | Fixes 404 on live site |
| `GET` | `/robots.txt` | Crawler directives + sitemap reference | Fixes 404 on live site |
