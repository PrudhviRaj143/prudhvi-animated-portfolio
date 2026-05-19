# Prudhvi Raj Medikonduri — Animated 3D Portfolio

A high-fidelity, interactive 3D portfolio built with React 19, Three.js, and GSAP. Features a cinematic loading screen, a custom magnetic cursor, a bloom-lit hero scene, physics-based skill balls, and scroll-triggered section animations.

## Stack

- **React 19** + **Vite 8**
- **Three.js** via **@react-three/fiber** + **@react-three/drei**
- **@react-three/postprocessing** — Bloom + Chromatic Aberration in the hero
- **@react-three/rapier** — Rapier WASM physics for the skills section
- **GSAP** + **ScrollTrigger** — entrance animations
- **Tailwind CSS v3** — utility styling

## Features

| Feature | Detail |
|---|---|
| Loading screen | GSAP progress bar 0 → 100%, fade-out reveal |
| Custom cursor | Dot + lagging ring, scales on interactive elements |
| Hero 3D scene | Rotating torus knot, orbiting spheres, star field, Bloom |
| Typing animation | Cycles through all role titles with typewriter effect |
| Experience | Tab-based company switcher with animated detail panel |
| Projects | Hover-lift cards with category color coding |
| Skills | Physics balls (Rapier) + full category chip grid |
| Contact | Card links for LinkedIn, GitHub, Email, Phone |

## Dev

```bash
npm install
npm run dev       # http://localhost:5173
npm run build
```
