# Mathilde Berg Hansen — Animated CV

An interactive, animated one-page CV built with React, TypeScript, and Vite. Features an orbital UI with 14 floating elements representing different facets of Mathilde's work and life, each triggering a unique animation scene when clicked.

## Features

- Central portrait surrounded by orbiting items (craft, movement, work, study, life)
- Click any item to trigger a themed animation — running laps, ceramic rain, knitting burst, dinner scene, sourdough fridge, DAM asset flow, and more
- Glassmorphic card design with day/night gradient background
- Fully responsive using fluid typography and viewport units
- Minimal runtime dependencies (React + Lucide icons)

## Tech stack

- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Lucide React](https://lucide.dev/)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
```

Output goes to `dist/`. Preview the production build locally with:

```bash
npm run preview
```

## Project structure

```
src/
  App.tsx       # Main component — all interactive scenes and orbital state
  styles.css    # All styling, keyframe animations, and CSS variables
  main.tsx      # React entry point
public/
  assets/
    mathilde-berg-hansen.jpg   # Profile photo
```

## Deployment

The site is deployed on [Netlify](https://www.netlify.com/). Any push to the `main` branch triggers an automatic redeploy.

Build command: `npm run build`  
Publish directory: `dist`
