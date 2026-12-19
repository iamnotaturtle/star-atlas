# Star Atlas

A responsive, interactive field guide to the solar system and familiar constellations. Built as a small Three.js + Vite demo; it runs locally and does not need a live astronomy API.

## Live demo

https://iamnotaturtle.github.io/star-atlas/

The `main` branch deploys automatically via GitHub Actions.

## Run it

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## What’s here

- **Night sky:** six familiar constellations, named stars, a revealable star pattern, and a “find it” challenge.
- **Solar system:** the Sun and eight planets, animated orbits, close-up destinations, and concise facts.
- **Spaceflight:** steerable flight between constellations and planets, with a mobile joystick and drag-look controls.
- **Phone and desktop:** touch-friendly controls, mouse drag/scroll, zoom/reset buttons, responsive layout, and full-screen viewing.

Star positions and planetary scales are intentionally schematic. The atlas is a learning aid, not a live ephemeris or navigation instrument.

## Credits

Earth surface, cloud, and city-light textures are from the Three.js examples planet textures (`examples/textures/planets/earth_atmos_2048.jpg`, `earth_clouds_1024.png`, and `earth_lights_2048.png`). They are included with the Three.js MIT license; see [`src/assets/THREEJS_ASSETS_LICENSE.txt`](src/assets/THREEJS_ASSETS_LICENSE.txt).
