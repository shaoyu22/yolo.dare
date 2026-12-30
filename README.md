# The Golden Memory Vault — yolo.dare

**Travel stories, practical guides, and a reusable travel-handbook template — every trip kept like a golden memory.**

> Loving the soul I met while solo traveling.
>
> "I can't see where your story leads, but we never stop choosing who we are." — *Moana 2*

This is my travel journal and trip-planning helper. Every journey becomes a small online handbook: a short vlog first, then day-by-day itineraries, costs, packing lists, and the little details of food, clothing, lodging, and transport — shared for anyone planning their next trip.

- Website: https://shaoyu22.github.io/yolo.dare/ （中文／English toggle on the homepage)
- Instagram: [@mt.n.sea](https://www.instagram.com/mt.n.sea/)

## Highlights

- **Vlog-first trip pages** — each journey opens with a short film, then unfolds into the itinerary
- **Korean literary style** — earth tones with warm orange, yellow, and blue; handwritten-style headings (Caveat + Zhi Mang Xing), generous whitespace, mobile-first responsive layout
- **One trip, one file** — each handbook is a single self-contained HTML file; no install, no database, works offline
- **Your records stay on your phone** — checklists, expenses, and journal entries live in browser localStorage, never uploaded to a server
- **Bilingual homepage** — switch between 中文 and English; your choice is remembered

## Footprints

| Trip | Dates | Highlights |
| --- | --- | --- |
| [Phuket + Khao Lak — an island slow trip](travel/phuket-2026/) | Dec 20–27, 2026 | Island hopping to Maya Bay, diving at Koh Bon, old-town walks and night-market dinners |

More trips will be added over time — one card, one folder, one handbook each.

## The Travel Handbook Template

`travel/template/` is the exact handbook I use on my own trips, open for anyone to take and make their own. The sample trip is three days in Kyoto; swap in your own journey and it is ready to go.

### Features

- **Vlog header** — cover image + play button; point it at your YouTube or Instagram video
- **Day-by-day itinerary tabs** — a timeline for each day with transport legs (walk / ride / boat / flight), backup spots, "actually went" marks, spontaneous-decision marks, and Google Maps links
- **Inline itinerary editing** — edit plans right on your phone; changes survive reloads
- **Travel journal** — a few lines of feelings and small moments for each day
- **Packing checklist** — grouped items, progress, custom items, clear-all
- **Costs & timetable** — transport schedules, walking distances, and reminders; every section editable on your phone
- **Lightsplit-style expenses** — one record per expense, grouped by date, seven categories (transport / lodging / food / activities / shopping / massage & beauty / other)
- **Deposits never double-counted** — the total counts once; deposits and balances are payment records attached to the expense, and the amount still owed is derived automatically
- **Expense pie chart** — category proportions at a glance with legend amounts and percentages, recomputed on every add or delete
- **Daily totals & payment-method share** — see which day the money went, and how it was paid
- **Cash wallet** — track currency exchanged, cash spent, and cash remaining; card and transfer tracked separately
- **Bill splitting** — shared expenses with minimum-transfer settle-up among travel companions
- **Two currencies** — settle in TWD plus one foreign currency, with the exchange rate locked at entry time; never summed across currencies
- **JSON export / import** — back up and restore your expense data anytime
- **Mobile-first RWD** — swipeable tab strip and stacked cards on phones; multi-column on tablet and desktop

### Use the template

1. Copy the `travel/template` folder and rename it for your trip (e.g. `travel/kyoto-2027/`)
2. Open its `index.html` and follow the `★` markers: title, dates, vlog link, daily itinerary, packing list, sample expenses
3. Change `STORE_KEY` to a name unique to this trip (e.g. `'kyoto-2027-v1'`) so phone records from different trips never mix
4. Copy a trip card on the homepage `index.html` and link it to your new folder
5. Push to GitHub and enable GitHub Pages — done

## Tech notes

- Plain HTML / CSS / JavaScript, zero build step, deployed directly on GitHub Pages
- One folder and one `index.html` per trip, everything inline, offline-friendly (fonts and map links need a connection)
- Personal records live in browser localStorage: overwriting the same URL keeps them; clearing site data removes them — export JSON to back up important expenses
- Typography: Noto Serif TC for headings, Noto Sans TC for body, with system-font fallbacks
- Homepage language toggle （中文／EN) persists in localStorage; trip pages are currently in Chinese, with per-trip translation planned

## Project structure

```
.
yolo.dare/
├── index.html              ← Homepage: intro, footprints, template (中文／EN toggle)
├── assets/                 ← Shared header＋template（one time for whole site）
│   ├── site.css
│   └── site-header.js
└── travel/
    ├── template/index.html       ← template（start point for shared travel site）
    ├── phuket-2026/               ← Phuket + Khao Lak handbook（index.html＋vlog.mp4）
    └── 之後的旅行/index.html      ← Each file for a trip
```

## License

The template is free to use and adapt — make a handbook that feels like your own journey. Trip stories and photos are personal sharing; please ask before reposting.

---

金色記憶球寶庫 — 旅遊資訊分享與行程規劃小幫手。網站首頁可切換中文／English。
