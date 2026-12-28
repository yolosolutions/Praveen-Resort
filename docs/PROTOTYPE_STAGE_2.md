# Stage 2: the One Light prototype

> A record of Stage 2 as it was approved for extension. The page has since grown: see [STAGE_3_COMPLETION.md](STAGE_3_COMPLETION.md).

Three connected scenes: the hero, the pool, and sunset to campfire. Nothing else on the landing page has been started.

## Run it

```powershell
npm install
npm run dev
```

Opens on http://localhost:5180. For the production version, run `npm run build` and then `npm run preview` (http://localhost:5181).

Add `?still` to the address to see the version served to people who prefer reduced motion or have no 3D.

## What happens

| Moment | Clock | What the visitor sees |
|---|---|---|
| Arrival | 4:40 pm | Eyes adjust from glare in 1.8 seconds, once per visit. It is not a loading screen: the page is already usable underneath |
| Hero | 4:40 to 5:35 | The headline sits in open sky. The sun can be dragged to bring on the night, and returns when released |
| Into the pool | 5:40 | The camera moves towards the pool until the light off the water fills the screen |
| On the water | 5:45 | Eye level with the surface. The house, sky and headline are reflected. Pointer or finger leaves rings |
| Under it | 6:10 to 6:35 | Water climbs the lens. Cool light turns amber |
| Sunset | 6:50 | The water drains away to reveal the evening |
| The hand-over | 7:00 to 7:20 | The sun sets behind the house, its last glint runs down the pool to the stone, everything goes dark for a beat, then the fire catches |
| Night | to 8:30 | Firelight uncovers the headline, the sky goes black, the house dims, embers rise |

The clock is narrative. Real sunset and fire times are still needed from the client.

## How it is built

```
src/content/stay.ts      every word on the page, and the list of missing facts
src/motion/stay.ts       the shared time of day, and what each moment is called
src/motion/clock.ts      the single frame loop: Lenis, ScrollTrigger, time, drawing
src/motion/useScene.ts   ties words to the same progress as the light (GSAP)
src/stage/view.ts        camera framing for every screen shape
src/stage/shaders/       light model, living photograph, water, embers
src/stage/modules/       PropertyScene, WaterScene, FireScene, Embers
src/sections/            Hero, Pool, Campfire
src/ui/                  navigation, time marker, sun handle, dialog, buttons
scripts/prerender.mjs    writes finished HTML at build time
public/media/plates/     photographs and light masks for the 3D version
public/media/stills/     finished pictures for the still version, captured from the 3D scenes
```

Each photograph has a mask that marks sky, lamps and pool. The shader changes the light on each part separately, so one photograph can go from afternoon to night.

## Dependencies

| Package | Version | Why |
|---|---|---|
| react, react-dom | 19.3.1 | Interface |
| three | 0.188.0 | Drawing the scenes |
| @react-three/fiber | 9.8.2 | Three.js as React components |
| gsap, @gsap/react | 3.15.1, 2.1.2 | ScrollTrigger, scrubbed timelines |
| lenis | 1.3.32 | Smooth wheel scrolling on desktop only |
| @fontsource/instrument-serif | 6.0.0 | Headlines, self-hosted |
| @fontsource-variable/manrope | 6.0.0 | Everything else, self-hosted |

Development only: vite 8.4.6, typescript 7.1.2, tailwindcss and @tailwindcss/vite 4.3.5, @vitejs/plugin-react 6.4.0, and type packages for React, React DOM, Three.js and Node.

Not installed: Drei, Framer Motion, post-processing libraries. None was needed.

## Test results

Production build, Chrome, on a laptop using its integrated Intel UHD graphics. Slower of two final runs.

| Measure | Target | Desktop 1440 × 900 | Phone size, CPU slowed 4×, 4G speed |
|---|---|---|---|
| Main content visible (LCP) | 2.5 s | 0.47 s | 0.77 s |
| Layout shift (CLS) | 0.1 | 0.0002 | 0.0002 |
| Slowest interaction measured | 200 ms | 48 ms | 88 ms |
| Average frame rate while scrolling | 60 | 120 | 137 |
| Slowest frame in a full scroll | | 28 ms | 21 ms |
| Page JavaScript, compressed | 130 KB | 125 KB | 125 KB |
| 3D code, compressed, loaded afterwards | 260 KB | 249 KB | 249 KB |
| Scene photographs, loaded afterwards | | 1.6 MB | 0.5 MB |

- **Behaviour:** 18 of 18 checks passed. They cover dragging the sun, keyboard control, the dialog, jumps between scenes, random fast scrolling, lost graphics, a failed photograph and no JavaScript.
- **Layout:** no sideways scroll, cut-off words or undersized touch targets at 360, 390, 768, 844 (sideways phone), 1024, 1440, 1920 and 2560 pixels wide.
- **Reduced motion:** shows the still version, and no 3D code is downloaded.
- **Contrast:** measured against the picture behind each piece of text at ten points, on desktop and phone sizes. One exception remains: on desktop, parts of the word "changes." cross bright reflections. The word is large and has a shadow, and its typical contrast is 5.8 to 1.

Fixed during testing: a 0.9 second freeze when the water first appeared, a 0.2 second stutter as the fire lit, white labels on bright water, and wide screens cropping out the sky.

## Differences from the approved documents

| Planned | Built | Why |
|---|---|---|
| Matching day and night photographs | One photograph, relit | The stand-in pair was not taken from exactly the same spot. A real tripod pair will look better |
| Video of a real fire | A photographed flame, animated | No suitable free footage was found |
| Headline over the photograph's lower left | Headline in the sky | Keeps the architecture uncovered and the words readable |
| Property introduction and arrival between hero and pool | Hero leads straight to the pool | Those sections are outside this stage |

## Known limitations

- **Not tested on physical phones, or in Safari or Firefox.** Phone results are simulated on a laptop.
- **Photographs are stand-ins** and do not show the client's property. Light masks were prepared by hand for these pictures and must be redone for the real ones.
- The name "One Light" is the concept's working title.
- Enquire opens a short notice. There is no form yet.
- Sideways phones hide the hero's supporting sentence to keep the picture clear.
- Three.js prints one harmless "Clock is deprecated" notice in the browser console. It comes from inside React Three Fiber.
- Search engines are told not to list the page (`noindex`). Remove this before launch.

## Needed from the client

Property name, logo and location; pool and fire details; real sunset and fire times; contact details; and photography. The most valuable picture is one view from a fixed tripod, taken from late afternoon until dark.

## Photo credits

All by Cesar Cid on Unsplash (unsplash.com/@cesarimagestate), used under the Unsplash License. Photo IDs: `1707190205530-ca42118cb43f` (hero), `1707190205198-8cf6ecd25272` (pool), `1707190205003-a0e210376dcf` (fire). All were edited: relit, and the fire pit was rebuilt unlit.
