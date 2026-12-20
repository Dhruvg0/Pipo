# Art and video for Pipo (Higgsfield brief)

The Higgsfield connector currently attached to Claude is **read-only** (it can read credits, models and past
generations, but cannot generate). To let Claude generate assets directly, add the full Higgsfield connector:
https://higgsfield.ai/mcp?tab=claude

You can also generate these yourself on higgsfield.ai and drop the files into `public/media/`.
Generation uses credits, so review the list first.

## Brand rules (keep every asset consistent)

- **Pipo:** a round teal blob with a pale mint belly, big white eyes, pink cheeks and a gold coil ring at the base. Friendly, not babyish.
- **Palette:** deep navy `#0b1026`, teal `#2dd4bf`, warm gold `#ffc14d`, soft pink `#ff6eb4`, cream `#fff6e5`.
- **World mood:** twilight sky, floating rock islands, glowing crystals, a swirling teal and violet portal. Premium game feel, not cartoon-toy.
- **Avoid:** purple-pink gradients, plastic toy look, real brand logos, any text inside images.

## Assets to generate

| # | Asset | Size / format | Where it goes | Prompt |
| - | ----- | ------------- | ------------- | ------ |
| 1 | Social share image | 1200×630 PNG | `public/media/og-image.png`, then add `og:image` meta tags to `index.html` | "Cinematic night scene, a floating mossy rock island with a glowing teal and violet swirling portal, a small round teal mascot with big white eyes hovering in front, glowing crystals, stars and soft nebula, deep navy background, premium game key art, no text" |
| 2 | Hero loop video | 1920×1080 MP4 + WebM, 6 to 8 s seamless loop, under 3 MB | Optional layer behind the 3D hero | "Slow camera drift around floating rock islands at twilight, glowing crystals pulsing, swirling teal portal, drifting motes of light, seamless loop, cinematic, no text" |
| 3 | Pipo expression sheet | 4 PNGs, transparent, 512×512 | Replace the SVG moods if you prefer painted art | "Round teal blob mascot with mint belly, big white eyes, pink cheeks, gold coil ring, [happy / cheering with stars / thinking with eyes up / oops with sweat drop], flat vector with soft shading, transparent background" |
| 4 | World key art (6) | 1280×720 JPG each | World pages and the map detail card | One image per world: Hello Meadow (lanterns, trees), Loop Lagoon (glowing pool, ring), Function Forge (forge, gear, embers), Crate Canyon (glowing data cubes), Bug Basin (red crystals, broken pillar), Class Citadel (towers with lit windows) |
| 5 | Lesson-complete clip | 2 s looping WebM, transparent | Optional celebration overlay | "Burst of gold and teal sparkles, confetti, soft glow, transparent background" |

## Tips

- Keep file sizes small: hero video under 3 MB, images under 300 KB (use WebP where possible).
- Always give images useful `alt` text, and respect `prefers-reduced-motion` for any video.
- Ask Claude to wire an asset in once the file exists; it will add it with a fallback if the file fails to load.
