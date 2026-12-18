# Travel Handbook Template — 旅遊手冊模板

A single-file, offline-first travel handbook you can fork, customize in the
browser (no code needed), and publish with GitHub Pages. It combines a
day-by-day itinerary with expense tracking and friend bill-splitting.

> This repository ships with **sample data only**. It contains no real trip,
> lodging, dates, or payment information. Before publishing your own version,
> remove booking codes, email addresses, and not-yet-travelled lodging dates.

## Why this exists

Trip planning usually scatters across notes, screenshots, booking emails and
a separate bill-splitting app. This template keeps one page per trip:
what is planned, what was optional, what actually happened, what was decided
on the spot, and who owes whom at the end.

It was built through AI-assisted iteration: the author defined the needs from
a real trip (night shifts, dive bookings with deposits, backup stops,
spontaneous additions), tested each version on a phone, and refined the
requirements round by round. The code was generated and revised with AI;
the product decisions, constraints and acceptance checks are the author's.

## Features

- **Itinerary by day** with four color states: planned, optional/backup,
  actually visited (green), spontaneous / not in the original plan (purple)
- **Add stops in the browser** — no code editing required to reuse the template
- **Expense tracking** with category, currency, payer, participants,
  and deposit/balance recording
- **Bill splitting**: per-person paid / share / net, plus a simplified
  "who pays whom" settlement list, separated by currency (no silent FX conversion)
- **Offline-first**: one HTML file, no build step, no server;
  edits persist in the browser via `localStorage`
- **Export / import JSON** for backup or handing the trip file to a companion
- **Copyable settlement summary** to paste into a group chat

## Use it as a template

1. Fork this repo (or download `index.html`).
2. Open the page, go to 設定／匯出， rename the trip, then edit stops,
   members and expenses directly in the browser.
3. Publish with GitHub Pages: Settings → Pages → Deploy from a branch →
   `main` / root. Your handbook is live at
   `https://<username>.github.io/<repo>/`.
4. On your phone, open that URL and use Share → Add to Home Screen.
   It then opens like an app, and records stay in that phone's browser.

## Known limitations (honest version)

- **Single-device storage.** Each phone/browser keeps its own copy;
  there is no real-time multi-person sync yet. JSON export/import is the
  current handoff method.
- **No accounts or permissions.** Anyone with the public Pages URL can view
  what you published. Keep private trips in a private repo or publish after
  the trip, with personal details removed.
- **Equal splits only** for now; weighted or itemized splits are roadmap items.
- **Currencies settle separately** by design, to avoid exchange-rate disputes.

## Roadmap

- Multi-trip index page (one card per trip, past trips as a travel archive)
- Weighted / itemized splits and "paid for someone else" handling
- Shared editing with sync (backend or CRDT), with per-trip permissions
- Import expenses from CSV / screenshots
- Map links per stop (external links keep the page itself offline)

## Portfolio note

This project demonstrates product thinking more than code complexity:
turning a real, messy trip into requirements, iterating against phone use,
deciding what stays offline, what must be color-coded, how deposits and
multi-currency splits should behave, and where the honest limits are.
