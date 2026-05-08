# jsc-codex

## Setup

```bash
npm install
npm run dev
```

## Structure

- `src/main.ts`
- `src/App.ts`
- `src/scene/ExteriorScene.ts`
- `src/scene/interiors/*`
- `src/ui/*`
- `src/navigation/*`
- `src/input/TouchControls.ts`

## Required Production Assets

Place final assets under `public/assets/`:

- `public/assets/models/`
  - `jsc-campus.glb`
  - `mission-control-consoles.glb`
  - `apollo-capsule.glb`
  - `training-rigs.glb`
  - `nasa-vehicles.glb`
  - `astronauts.glb`
- `public/assets/textures/`
  - `sky_clouds_4k.hdr`
  - `facade_glass_reflection.ktx2`
  - `pool_normals.webp`
  - `telemetry_scroll_emissive.webp`
- `public/assets/audio/`
  - `opening_whoosh.ogg`
  - `ambient_exterior_loop.ogg`
  - `interior_hum_loop.ogg`

## iPhone Validation Checklist

Manual verification targets (Safari on iPhone or simulator):

1. Opening cinematic plays, controls disabled during pull-back, then orbit enabled.
2. Tap each building to enter corresponding interior and confirm smooth camera handoff.
3. HUD updates current location and back button returns to exterior.
4. Info label shows one object fact at a time, toggles on same tap, dismisses on empty-space tap.
5. Pinch/zoom/orbit feels usable in portrait and landscape; no clipping from high-DPI resizing.
6. Exterior bloom highlights reflective facades and pool animation remains subtle.
