# Bundle Builder UI

A React + Vite prototype for a 4-step bundle builder with a live review panel.

## What’s included

- Multi-step accordion builder
- Product cards with optional discount badges
- Variant selection with per-variant quantities
- Quantity steppers on cards and in the review panel (kept in sync)
- Live review panel with grouped categories and totals
- Client-side persistence using `localStorage`
- Data-driven product JSON source in `src/data/products.json`

## Run instructions

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview the production build:

```bash
npm run preview
```

## Notes

- The app loads seed state from the JSON data and restores saved configuration from `localStorage`.
- `Save my system for later` persists the current bundle state.
- `Checkout` is a placeholder action and displays a confirmation alert.
- Images are served from `public/images` and referenced by JSON data.

## Decisions / tradeoffs

- The implementation is intentionally data-driven, rendering product cards from JSON instead of hardcoding markup.
- A lightweight persistence layer stores the entire bundle state to `localStorage`.
- The UI uses simple SVG asset placeholders for product illustration while matching the design’s layout and spacing.
- No backend is provided; data is loaded from a local JSON file as required.
