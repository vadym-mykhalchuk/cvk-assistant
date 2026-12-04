# Voter Assistant

An accessible web guide for Ukrainian voters: check whether you can vote, find your polling station on a map, and prepare for election day with a checklist and a built-in helper.

> A student concept project. It is **not** an official product of the Central Election Commission of Ukraine and is not affiliated with it.

<!-- Add 1–2 screenshots: docs/screenshot-home.png, docs/screenshot-map.png -->

## Features

- **Eligibility check:** a short step-by-step questionnaire
- **Polling station search:** interactive map on Leaflet and OpenStreetMap
- **Election-day checklist:** progress is kept in the browser (Local Storage)
- **Helper:** answers common questions from a local knowledge base
- **Accessibility:** large text, high contrast, simple navigation for older voters and people with disabilities
- **Reminders:** browser notifications before election day (service worker)

## Architecture

```mermaid
graph TD
    User([Voter]) --> UI[Single-page app]
    UI --> Check(Eligibility check)
    UI --> Map(Polling station map)
    UI --> List(Checklist)
    UI --> Help(Helper)
    List <--> LS[(Local Storage)]
    Help <--> KB[Local knowledge base]
    Map --> Leaflet[Leaflet] --> OSM[(OpenStreetMap)]
    CI[GitHub Actions] --> Pages[GitHub Pages] --> UI
```

No back end: everything runs in the browser and is deployed as static files.

## Tech

JavaScript (ES modules) · Vite · Leaflet · Chart.js · GitHub Actions · GitHub Pages

## Run locally

```bash
npm install
npm run dev
```

Build: `npm run build` (output in `dist/`).

## Documentation

The full project write-up (in Ukrainian) is in [extended_note.md](extended_note.md).
