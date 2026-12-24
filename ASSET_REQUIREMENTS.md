# Visual Asset Requirements (`ASSET_REQUIREMENTS.md`)

## 1. Pre-Rendered / Modeled 3D Assets (Unavailable in Current Workspace)
To achieve 100% Blender/Cinema 4D photorealistic parity with the reference video, the following custom assets would be required in `src/assets/models/` or `src/assets/videos/`:
1. **`hero-floating-icons.glb` (or 4 individual `.glb` / `.webm` transparent loops)**:
   - Custom beveled, iridescent glass & brushed-chrome 3D icons for: `AI Algorithms` (neural processor), `Real Time Analysis` (candlestick/wave prism), `Secure Investment` (shield emblem), and `Investment Calculator` (faceted gem).
2. **`studio-reflection.hdr`**:
   - High-dynamic-range studio softbox environment map (`2K` `.hdr` / `.exr`) for physically accurate chrome & glass reflections.
3. **`orbital-shield.glb` / `neural-globe.glb`**:
   - High-poly sculpted Blender/C4D models with baked normal/roughness maps.

## 2. Current Implementation Strategy
Because no external `.glb`, `.hdr`, or `.webm` files exist in the workspace, we implement a **high-poly procedural PBR + ACES Filmic WebGL pipeline** in `src/three/`:
- `MeshPhysicalMaterial` with real `transmission`, `ior: 1.52`, `dispersion: 0.45`, `iridescence`, and `clearcoat`.
- `512px` procedural studio `Lightformer` HDRI (`SceneLighting.tsx`) with sharp white softboxes and negative-fill contrast planes.
- `THREE.ACESFilmicToneMapping` (`toneMappingExposure: 1.15`) and `<ContactShadows>`.
- Drop-in slots are isolated in `src/three/models/` so custom `.glb` files can replace procedural geometries without touching UI components.
