# Technical Architecture

> **Stage 2 update (28 December 2026):** Concept B, One Light, is approved. The hero, pool and sunset-to-campfire scenes are built. Where the build differs from this document, [PROTOTYPE_STAGE_2.md](PROTOTYPE_STAGE_2.md) is correct.
>
> **Stage 3 update (28 December 2026):** the full page is built and approved. The structure as built is in section 13. Results and open items are in [STAGE_3_COMPLETION.md](STAGE_3_COMPLETION.md).

**Stage:** 1. Recommendations only. Nothing has been installed or initialised.
**Assumes:** Concept B, One Light. Differences for A and C are in section 10.

Companion documents: [CREATIVE_DIRECTION.md](CREATIVE_DIRECTION.md) and [ANIMATION_STORYBOARD.md](ANIMATION_STORYBOARD.md)

---

## 1. Current state of the project folder

Inspected on 28 December 2026, before these documents were created.

| Check | Result |
|---|---|
| Application code | None |
| `package.json`, dependencies | None |
| Build or framework configuration | None |
| Git repository | Not initialised |
| Files present | `.claude/skills/` (three skills) and `skills-lock.json` |
| Node.js | 26.14.0 |
| npm | 11.21.3 |
| Git | 2.56.1 |
| ffmpeg | Not found. Needed later to prepare video |

**The folder is effectively empty.** It contains only the skills, so there is nothing to preserve or migrate. The fourth skill, Motion Site, is a Claude plugin stored outside the project.

---

## 2. Recommended stack

Versions are the latest on the npm registry on the inspection date.

| Layer | Choice | Version | Why |
|---|---|---|---|
| Language | TypeScript | 7.1.2 | Catches mistakes early; shared types with the PMS later |
| Interface | React | 19.3.1 | Your preference; the best 3D ecosystem; reusable for the PMS |
| Build | Vite | 8.4.6 | Fast, simple, no server needed for a marketing site |
| HTML output | Prerendered at build time | React's own static rendering | See below |
| Styling | Tailwind CSS | 4.3.5 | Brand colours and type sizes defined once as tokens |
| 3D | Three.js | 0.188.0 | The standard |
| 3D in React | React Three Fiber | 9.8.2 | Scenes as components, each loadable on its own |
| 3D helpers | None (Drei was planned) | n/a | Stage 2 needed nothing from it, so it was not installed |
| Scroll animation | GSAP with ScrollTrigger | 3.15.1 | The most dependable tool for held, reversible scroll scenes |
| GSAP in React | `@gsap/react` | 2.1.2 | Cleans up animations correctly |
| Smooth scrolling | Lenis | 1.3.32 | Desktop only |

### Compatibility notes

- **Hold React below 19.4.** React Three Fiber 9.8.2 accepts only `>=19 <19.4`. A routine update could break the 3D, so the version must be pinned.
- **TypeScript 7** is a recent major version. Confirm at setup that the editor and linting tools support it. Falling back to the last 5.x or 6.x release costs nothing.
- **GSAP** uses its own no-charge licence rather than MIT. It permits commercial websites. The client's team should know it is not an open-source licence.

### Why prerendering matters

A plain Vite + React site sends an almost empty page and builds everything in the browser. For a hospitality business that means a slower first view, weaker search results and poor link previews on WhatsApp. Generating the HTML at build time fixes all three and keeps hosting simple. The site is one page, so a small build step using React's built-in static rendering is enough. A framework such as Next.js would add weight without a benefit yet.

### Deliberately left out

| Library | Decision | When to reconsider |
|---|---|---|
| **Framer Motion** (now called Motion) | Not in the first version | If the enquiry becomes a multi-step flow with animated layout changes |
| Post-processing effects | Not used | Exposure and grain are calculated inside the photograph shader, far more cheaply |
| Physics engine | Not used | No scene needs it |
| State library | Not used | A small shared object is enough |
| Component library | Not used | The interface is small and bespoke |

On Framer Motion: the brief lists it "where appropriate". The menu, gallery viewer and form states are all achievable with CSS and native browser features. Adding a third animation system for them costs download size and creates exactly the engine conflict the brief warns about.

---

## 3. One owner for each kind of motion

Competing animation engines cause stutter and hard-to-find bugs. The rule: **every animated property has exactly one owner.**

| Owner | Controls | Never touches |
|---|---|---|
| **GSAP ScrollTrigger** | Scroll progress, held sections, text revealed by light | Anything inside the 3D canvas directly |
| **React Three Fiber** | Everything inside the canvas | Page elements |
| **CSS** | Hover, focus, press, menu, form states | Anything driven by scroll |
| **Lenis** | Scroll position smoothing on desktop | Animation |

### One clock

```
GSAP ticker (once per frame)
   |-- 1. Lenis updates the scroll position
   |-- 2. ScrollTrigger calculates section progress
   |-- 3. Progress is written to the shared "stay" object
   '-- 4. The 3D canvas reads "stay" and draws, only if something changed
```

The shared object is plain data, not React state, so scrolling never causes React to re-render:

```ts
type Stay = {
  time: number          // 0 = 4:40 pm, 1 = next morning. The one value everything follows
  scene: SceneId        // which scene is active
  progress: number      // 0 to 1 within that scene
  sunOverride: number | null  // set while the visitor drags the sun
}
```

---

## 4. 3D architecture

### One canvas

A single canvas sits fixed behind the page for its whole length. Scenes swap inside it. Multiple canvases would multiply memory use, and browsers limit how many can exist.

The canvas always fills the screen rather than tracking individual page elements. On phones, 3D objects pinned to page elements visibly lag during fast scrolling. A full-screen canvas avoids the problem.

### Modular scenes

| Module | What it does | Used in |
|---|---|---|
| `LightRig` | The sun: position, colour, intensity by time | All scenes |
| `LivingPhoto` | A photograph with depth and controllable lighting | Hero, Campfire, Night |
| `WaterSurface` | Reflection, ripples, the waterline | Pool |
| `Underwater` | Light rays and moving light patterns | Pool |
| `GroundPlane` | Overhead ground, simple shapes, lengthening shadows | Arrival |
| `Embers` | Rising sparks that settle into lamps | Campfire, Night |

Each has the same interface (`prepare`, `update`, `dispose`), so scenes can be built, tested and replaced independently. `LivingPhoto` serves three scenes, which is where most effort should go.

### How `LivingPhoto` works

It is one flat rectangle with one shader, not a 3D model of the property.

```
final image =  afternoon photo × its weight at this time
             + dusk photo      × its weight at this time
             + night photo     × its weight at this time
             + pool lights     × level
             + building lights × level
             + firelight       × level × flicker
```

Light adds together in the real world, so separately photographed lights can be mixed accurately, provided the calculation is done in linear colour. Each light source is close to a single colour, so its brightness fits in one channel. Up to four lights therefore pack into **one** image.

| Texture for the hero | Desktop | Mobile |
|---|---|---|
| Afternoon, dusk, night | 3 × 2560×1440 | 3 × 1080×1920 |
| Packed lights | 1 × 2560×1440 | 1 × 1080×1920 |
| Depth | 1 × 1280×720, single channel | None |
| Approximate graphics memory | 60 MB | 33 MB |

Memory is calculated uncompressed at 4 bytes per pixel, without mipmaps. GPU-compressed textures would lower it further and should be tested for visible banding in dusk skies.

### Loading and unloading

- Only the current scene and the next one are in graphics memory. Others are released.
- The 3D code loads after the hero photograph and text are visible.
- The next scene starts loading at about 50% of the current one.
- If the next scene is not ready, its still photograph is shown and the visitor notices nothing.

---

## 5. Device tiers

| Tier | Typical device | What it gets |
|---|---|---|
| **Full** | Desktop, recent high-end laptop | Everything. Resolution up to 2× |
| **Balanced** | Ordinary laptop, tablet | Same scenes. Resolution capped at 1.5×, simpler water, fewer embers |
| **Light** | Most phones | Portrait photographs, simplified water, about 80 embers, no depth effect, native scrolling |
| **Still** | No WebGL, reduced motion, data saver, very old devices | Photographs, full text and working controls. No 3D code downloaded |

The tier starts from simple signals such as screen size, memory and reduced-motion settings. The site then measures actual frame rate and steps down if it drops. It never steps back up mid-visit, which would cause visible flicker.

If the graphics context is lost, which happens on phones under memory pressure, the matching photograph appears in its place.

---

## 6. Performance targets

These are targets to test against, not measured results.

### Core Web Vitals

Measured for a mid-range phone at the 75th percentile, using Google's "good" thresholds.

| Metric | Target |
|---|---|
| Largest Contentful Paint | 2.5 s or less |
| Interaction to Next Paint | 200 ms or less |
| Cumulative Layout Shift | 0.1 or less |

### Project budgets

| Item | Budget |
|---|---|
| JavaScript before the page is usable | 130 KB compressed |
| 3D code, loaded afterwards | 260 KB compressed |
| Hero photograph, mobile | 180 KB |
| Hero photograph, desktop | 350 KB |
| Fonts | 100 KB, self-hosted, only the styles used |
| Total before scrolling, mobile | 900 KB |
| Whole page, mobile | 6 MB |
| Frame rate | 60 on Full, steady 30 or better on Light |

### How they are met

- The hero is an ordinary image first. The canvas takes over invisibly once ready, so 3D can never delay the first view.
- Images are supplied as AVIF with a WebP fallback, in several sizes, with separate portrait crops.
- Everything below the hero is lazy-loaded, with space reserved to prevent layout jumps.
- Fonts are preloaded with size-matched fallbacks.
- Drawing stops when nothing is changing, when the tab is hidden, and in sections with no 3D.
- Fire footage is short, silent, compressed and loaded only when near.
- Maps are a drawn image. No third-party map code loads.

### Test devices

At minimum: one ordinary Windows laptop with integrated graphics, one mid-range Android phone, one iPhone a few years old, and one iPad. Emulators do not reveal real 3D performance.

---

## 7. Accessibility

Target: WCAG 2.2 level AA.

- All text is real HTML in the correct order. Nothing important exists only in the canvas, which is hidden from screen readers.
- The sun is a native slider with a readable value, such as "7:00 pm, dusk".
- Everything works by keyboard, with visible focus on every background, including mango.
- Held sections never trap the keyboard. Moving focus to a hidden item scrolls it into view.
- Reduced motion is a designed version, described in the storyboard.
- Contrast is checked at every time of day, not just at the start. Text over changing photographs is the main risk, so each scene defines a protected calm area.
- No flashing. The fire's flicker is soft and low contrast, well below the three-flashes-per-second limit.
- Touch targets are at least 44 × 44 px.

---

## 8. Project structure

Proposed for Stage 2. Not created yet.

```
/
├─ docs/                     These documents
├─ public/                   Fonts, icons, social preview image
├─ src/
│  ├─ content/               All copy and property facts, one typed file
│  ├─ styles/                Colour, type and spacing tokens
│  ├─ motion/                The clock, shared "stay" object, timing standards
│  ├─ stage/                 The canvas and its scene modules
│  │  ├─ modules/            LivingPhoto, WaterSurface, Embers...
│  │  └─ shaders/
│  ├─ sections/              Hero, Introduction, Arrival, Pool...
│  ├─ ui/                    Button, field, navigation, time marker
│  └─ enquiry/               Form, validation, submission
└─ assets-source/            Original photographs, not published
```

**Content is separate from design.** Every unconfirmed fact sits in `src/content/` as a marked placeholder. A build check should refuse to publish while any placeholder remains, so "[NUMBER] spaces" can never reach the public.

---

## 9. Enquiries and the future PMS

- The website and the PMS should be **separate applications**. One is public, light and visual; the other is private, data-heavy and used daily by staff. They can share types and brand tokens.
- The website talks to the outside through one function: `submitEnquiry()`. At first it can send an email or save to a simple store. Later it points at the PMS without redesigning the page.
- Live availability, prices and payment are out of scope until the PMS exists. The interface says "enquiry" until then.
- Enquiries contain personal data. They need server-side validation, spam protection, rate limiting, a privacy notice and an agreed retention period. No submission service has been chosen. **That is a client decision.**

---

## 10. If another concept is chosen

| | Concept A: The Yellow Wall | Concept C: The Weekend Issue |
|---|---|---|
| **3D** | Real modelled set with baked lighting. Needs a 3D artist and Blender | None. Remove Three.js, React Three Fiber and Drei |
| **Key module** | Five reusable wall parts and a camera path | A print that turns over, in CSS |
| **Lenis** | Keep | Optional |
| **3D code size** | Higher than B | Zero |
| **Main risk** | Rendering quality on ordinary laptops | Photography and copy carry everything |

---

## 11. Risks

| Risk | Likelihood | Effect | Response |
|---|---|---|---|
| Fixed-tripod photographs are delayed | High | Central effect is weakened | Prototype with stand-ins; design works with three frames as a minimum |
| Client facts arrive late | High | Launch delay | Placeholders kept in one file with a publishing check |
| Text unreadable as light changes | Medium | Accessibility and usability | Protected areas in every photograph; tested at ten points in time |
| Water too heavy for ordinary laptops | Medium | Stutter | Balanced tier; photograph fallback |
| Page feels too long | Medium | Visitors leave before enquiring | Enquire always visible; time marker allows jumping; test with real people |
| A library update breaks 3D | Medium | Build failure | Exact versions pinned |
| Security wording overpromises | Medium | Legal exposure | Client confirms every statement in writing |

---

## 12. Suggested stages

Each stage ends with your approval.

| Stage | Outcome |
|---|---|
| **1. Direction** | These documents. **Current stage** |
| **2. Prototype** | Hero, pool and the sunset-to-campfire moment, on desktop and phone, to prove look and performance |
| **3. Full page** | All nine sections, all device tiers, reduced-motion version |
| **4. Real content** | Client photographs, confirmed facts, enquiry connection |
| **5. Quality** | Device testing, accessibility, performance, search and social previews |
| **6. Launch** | Hosting, analytics, handover |

---

## 13. Stage 3: structure as built

No packages were added. Lenis now loads on demand, and only for visitors using a mouse.

```
src/content/stay.ts        words, menu and the moments on the clock line
src/content/property.ts    facts. `value: null` shows a marked placeholder
src/content/gallery.ts     photographs, captions and their place on the spread
src/content/film.ts        film photographs: picture, light mask, landmarks, framing, descriptions (Stage 3.1)
src/enquiry/enquiry.ts     the fields, the checks, and submitEnquiry()
src/enquiry/EnquiryForm.tsx
src/motion/stay.ts         SCENES: the held scenes and the joins between them
src/motion/lamps.ts        when each night lamp comes on, for both picture and words
src/motion/useTone.ts      tells the bar what is behind it
src/stage/modules/ArrivalScene.tsx
src/stage/modules/PropertyScene.tsx   now draws the hero and the late night
src/sections/              Arrival, Night, Gallery, Information, Enquire, Footer (new)
src/ui/                    FactValue, Photo, Viewer (new); Nav has a menu
src/styles/page.css        styles for everything new
public/media/gallery/      gallery photographs in up to three widths
```

**Adding a held scene:** add it to `SCENES`, give its section a `.hold`, and set its length in CSS. Scroll measurement follows by itself.

**Memory and power.** Security reuses the hero photograph, so it adds no download. The canvas stops drawing once the gallery covers it.

### To do this later

| Task | Where |
|---|---|
| Confirm a fact | Set `value` in `content/property.ts`. The build lists every fact still open |
| Replace a gallery picture | Export the widths, edit its entry in `content/gallery.ts`, set `standIn: false` |
| Replace a film photograph | New picture and light mask in `public/media/plates`, then set its file, mask, landmarks and framing in `content/film.ts` and recapture the still pictures. No component changes |
| Connect enquiries | Replace the body of `submitEnquiry()` and set `connected = true`. Keep `method="dialog"` on the form, which stops the browser from putting guest details in the web address. "Sent" and "failed" are already designed. The server must check everything again, limit repeat sending, and a privacy notice must exist first |
