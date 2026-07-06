# Where to put your pictures & edit your links

## Your face (the hero centerpiece)

The homepage opens on your portrait, rendered on a three.js plane with a
particle field + metallic shards orbiting it (they rotate, expand, and dissolve
as you scroll, and drift with your cursor). Component: `components/off/HeroScene.tsx`.

**Drop your photo here — overwrite this exact file:**

```
public/avatar.jpg      ← your face (currently a placeholder)
```

- **Portrait orientation, ~4:5** (e.g. 800×1000 or 1200×1500). The plane matches
  4:5, so other ratios get cropped.
- Head roughly centered. A tight head-and-shoulders crop reads best.
- On reduced-motion / no-WebGL devices it falls back to the same image, shown
  flat with feathered edges.

### The depth map (what makes it blend + have relief)

The portrait is a **depth-photo**: a shader reads a grayscale **depth map** to
(a) give the face real 3D relief, (b) make it parallax under your cursor by
depth, and (c) drop the background so it melts into the particles — no hard
rectangle. So there are **two files**:

```
public/avatar.jpg         ← your color photo
public/avatar-depth.jpg   ← its depth map (white = near, black = far)
```

Both must share the **same dimensions and framing**. The current depth map is a
generic radial placeholder — replace it with a real one derived from your photo
for accurate relief:

- **Easiest:** a Depth Anything / MiDaS space on Hugging Face (search
  "Depth Anything") — upload your photo, download the depth image.
- **Also good:** [depthy.stamina.pl](https://depthy.stamina.pl), Photoshop
  (Neural Filters → Depth), or any "depth map generator".
- Save it as `public/avatar-depth.jpg`, same size as `avatar.jpg`.
- **Or just send me your photo** and I'll generate the depth map for you.

Tuning (in `HeroScene.tsx`, the `uniforms` block): `uRelief` (3D depth),
`uDepthStrength` (cursor parallax), `uFeather` (edge dissolve), `uCutout`
(how aggressively the background is removed).

## Project pictures (rendered with three.js)

Each project card shows its image as a **three.js textured plane** that
desaturates → full color and zooms slightly on hover (`components/off/ProjectImage.tsx`).

**Drop your image files here:**

```
public/projects/
├─ helix.jpg
├─ nocturne.jpg
├─ field-kit.jpg
└─ signal.jpg
```

- They're currently **placeholders** (dark cards with the project name). Just
  overwrite each file with your real screenshot, keeping the same name — or
  rename and update the `image` path in `components/data.ts`.
- Anything in `public/` is served from the site root, so
  `public/projects/helix.jpg` is referenced as `/projects/helix.jpg`.
- **Format:** `.jpg`, `.png`, or `.webp`. Landscape ~4:3 (e.g. 1600×1200) looks
  best in the cards. Keep files reasonably sized (< ~500 KB) so they load fast.
- Want a profile/hero photo too? Drop it in `public/` (e.g.
  `public/avatar.jpg`) and tell me — I'll wire it in.

## Links (all functional, open in a new tab)

Everything lives in **`components/data.ts`** — the one file to edit:

- **`SOCIALS`** — GitHub, LinkedIn, X/Twitter, Instagram. Currently placeholder
  handles (`telimberedivin`). Replace each `url` with your real profile.
- **`PROJECTS[].repo`** — each card links to this GitHub URL. Point them at your
  real repositories.
- **`EMAIL`** — used by the footer mailto link.

Social links appear in the top-right nav (hero) and in the footer.
