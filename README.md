# Google Maps Fault Line Layer

A small React + TypeScript app that renders a Google Maps satellite view of Turkey with a fault-line PNG overlay. Originally a vanilla HTML/JS sample; modernized to React 19 + Vite + Tailwind CSS v4.

## Features

- Google Maps satellite view centered on the eastern Mediterranean
- Custom `OverlayView` rendering the fault-line image at the correct `LatLngBounds`
- Two map controls (top-right):
  - **Toggle** — flip overlay visibility (CSS `visibility`)
  - **Toggle DOM Attachment** — attach/detach the overlay from the map

## Requirements

- Node.js 18+
- A Google Maps JavaScript API key

## Setup

```sh
cp .env.example .env
# edit .env and set VITE_GOOGLE_MAPS_API_KEY=<your-key>
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — type-check and produce a production build in `dist/`
- `npm run preview` — preview the production build
- `npm run typecheck` — run TypeScript only

## Stack

- React 19
- TypeScript
- Vite 6
- Tailwind CSS v4
- `@vis.gl/react-google-maps` (official Google React wrapper)
