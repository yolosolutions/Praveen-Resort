# Stage 3: completion report

**Date:** 28 December 2026
**Status:** approved, committed and live.

| Verified on 28 December 2026 | |
|---|---|
| Public address | https://praveen-resort.yolosolutions01-6a6.workers.dev served Stage 3. It has since been updated to Stage 3.1 |
| Version | Commit `853c9e4`, on GitHub `main`. All 80 public files matched a fresh build exactly |
| History | First published at 14:48 as `5182484`, then again at 14:54 to correct a caching rule |

An earlier message said Stage 3 was not deployed. That was true when it was written, before approval.

> **Corrected by the Stage 3.1 audit.** Three statements in this report were wrong or incomplete, and are marked below. The fixes were published with Stage 3.1. See [STAGE_3_1_AUDIT.md](STAGE_3_1_AUDIT.md).

To see it locally: `npm run build`, then `npm run preview`, then open http://localhost:5181. Add `?still` for the reduced-motion version.

## 1. Sections completed

| Section | State |
|---|---|
| Hero, Pool, Campfire | Kept from Stage 2. Campfire now continues into the night |
| Arrival and parking | New |
| Security and peace of mind | New |
| Gallery | New. Seven photographs, plus the entrance picture that leads into the next section |
| Property information | New |
| Enquiry form and footer | New |
| Navigation | Extended with new links and a full-screen menu below 900 px |

**Changes to Stage 2 behaviour**

- The hero now ends a little earlier in the afternoon, because the arrival follows it.
- The glare that leads into the pool now starts from the arrival instead of the hero.
- "Enquire" goes to the real form. The old notice was removed.
- The first label on the clock line is "Sun" instead of "Afternoon", so that five labels fit on a phone.
- On upright tablets the pool headline is smaller, because its first line was hard to read against the sky.
- Long jumps are a short cut to dark instead of a fast ride through every scene.

## 2. Files

**New:** `content/property.ts`, `content/gallery.ts`, `enquiry/enquiry.ts`, `enquiry/EnquiryForm.tsx`, `motion/lamps.ts`, `motion/useTone.ts`, `stage/modules/ArrivalScene.tsx`, `sections/` Arrival, Night, Gallery, Information, Enquire and Footer, `ui/` FactValue, Photo and Viewer, `styles/page.css`, `public/media/gallery/`, the `arrival` files in `public/media/plates/`, and tablet, arrival and security pictures in `public/media/stills/`.

**Changed:** App, clock, stay, useScene, Stage, PropertyScene, FireScene, Embers, plates, view, two shaders, Hero, Pool, Campfire, Nav, TimeMarker, Still, `index.css`, `content/stay.ts`, `index.html`, the prerender script and `package.json` (version number only).

**Removed:** `ui/EnquireDialog.tsx`.

**Packages added:** none.

## 3. Animations and interactions

- **Arrival:** a passing shadow reveals it. The camera tilts from sky to open ground, and the headline is split between the two.
- **Security:** the camera follows the embers up and comes down to the same house late at night. Four stretches of lamps come on one by one and stay on.
- **Gallery:** each photograph is exposed once. Selecting one enlarges it. Arrow keys, swipe and Escape work.
- **Enquiry:** a small sun travels along a line as the five needed details are completed. Problems are explained beside each field.
- **Links:** move keyboard focus to the section they open.

## 4. Responsive results

Tested on the production build in Chrome, stopping at nine points from hero to enquiry at each size.

| Check | 375 × 812 | 768 × 1024 | 1440 × 900 |
|---|---|---|---|
| Sideways scroll | None | None | None |
| Clipped or off-screen text | None | None | None |
| Overlapping text, bar or buttons | None | None | None |
| Buttons, links and fields at least 44 px | Yes | Yes | Yes |
| Console errors | None | None | None |

The same checks also passed at 360, 1024, 1920 and 2560 px wide, and on a sideways phone (844 × 390). On the sideways phone the test reports one overlap, which is the supporting sentence that is deliberately hidden there.

## 5. Console and overflow

No errors on any run, including 40 rapid random jumps. One harmless warning remains from inside React Three Fiber ("Clock has been deprecated").

## 6. Production build

Passes, including type checking. It also prints the 19 facts still waiting for the client.

## 7. Behaviour, accessibility and reduced motion

- **Behaviour:** 47 of 47 checks passed. Ten repeat Stage 2 checks: sun dragging, keyboard slider, "See the evening", rewinding, lost graphics and similar. The rest cover navigation, menu, lamps, viewer, form and fallbacks.
- **Form:** an incomplete form shows five explained problems. A complete one says "Not sent", no confirmation appears, nothing leaves the browser, and the details stay in place. **Correction:** this holds only once the page's script is running. Pressing Send earlier, or without JavaScript, puts the details in the web address. Fixed in Stage 3.1.
- **Fallbacks:** without WebGL, after losing graphics, or if a film photograph fails, the still version appears. A missing gallery picture keeps its space and description. Without JavaScript, all headings and facts are present. **Correction:** they were not readable, because the page showed white text on ivory without its scenes. Fixed in Stage 3.1.
- **Reduced motion:** complete still page at all three widths, with no 3D code downloaded.
- **Automated audit (axe, WCAG 2.2 AA):** no problems in the gallery, information, enquiry, error state or still version. On the film scenes it flags contrast, because it cannot see the canvas behind the words. Those were measured from pixels instead.
- **Keyboard:** Tab reaches every visible control in reading order.
- **Contrast, measured at 21 points per size:** typical contrast passes, with the exceptions below. **Correction:** the changes between scenes were not measured and had more failures. All were fixed in Stage 3.1.
  - Pool, 768 and 1440 px: parts of "changes." cross bright reflections (typically 5.8 to 1 or better, but 1.6 at worst). Carried over from Stage 2.
  - Arrival, 1440 px: menu links over the hills are typically 4.9 to 1, but 3.2 in places.
  - Pool, 375 px: the "Fire" label on the clock line measures about 4.2 to 1 as the water moves. The target is 4.5.

## 8. Performance

Same laptop, integrated Intel graphics.

| Measure | Target | Stage 2 | Stage 3 desktop | Stage 3 phone size* |
|---|---|---|---|---|
| Main content visible | 2.5 s | 0.47 s | 0.42 s | 1.13 s |
| Layout shift | 0.1 | 0.0002 | 0.0007 | 0.0004 |
| Slowest interaction | 200 ms | 48 ms | 16 ms | 64 ms |
| Average frames per second, full page | 60 | 120 | 127 | 135 |
| Page JavaScript, compressed | 130 KB | 125 KB | 125 KB, plus 7 KB with a mouse | 125 KB |
| 3D code, compressed | 260 KB | 249 KB | 250 KB | 250 KB |
| Film photographs, loaded after the page | | 1.6 MB | 2.4 MB | 0.7 MB |
| Gallery, loaded only when reached | | | 1.2 MB | 0.7 MB |

*375 × 812, processor slowed four times, 4G speed. The Stage 2 phone figure for main content was 0.77 s, at 390 × 844.

**What grew, and why.** The arrival needs its own photograph: 0.8 MB on desktop and 0.2 MB on phones, loaded in the background. The gallery loads as you reach it. The security scene adds nothing, because it reuses the hero photograph.

**Reading these figures**

- During one session the laptop was busy, and both the live Stage 2 site and this build ran at about 40 frames per second. Measured side by side, they matched scene for scene. Expect similar on slower computers.
- One pause of about 0.1 to 0.2 seconds occurs the first time the form comes into view, as the browser prepares its date fields. Nothing is moving at that point.

## 9. Placeholders

**Photographs.** Every picture is a stand-in and shows another house. The gallery and the campfire say so in words, and each gallery picture is labelled. (Stage 3.1 adds a label to every other scene.) All are by Cesar Cid on Unsplash, under the Unsplash License, and were colour-graded. A house number view was avoided, and small signs were removed.

New photo IDs: `1707190205486-292ebd9188de` (arrival), `1707190205814-212295c43de5` (garden), `1707190205535-7fb29e4f233b` (terrace), `1707190205189-7ae0bb8530fa` (chairs and pool water), `1707190203085-2e9b9de1513a` (driveway from above), `1707190205033-0767916ca3ca` (entrance at night). The planting and flames are crops of the Stage 2 photographs.

**Facts waiting for the client**

| Topic | Needed |
|---|---|
| Identity | Property name, legal name |
| Parking | Number of spaces, cover and surface, access for larger vehicles |
| Security | CCTV, staff and hours, controlled access, the exact arrangement with police and local authorities |
| Facilities | Pool, campfire and parking details |
| Contact | Address, phone, WhatsApp, email |
| Stay | Check-in, check-out, house rules |

The exact question for each is in `src/content/property.ts`. The times on the clock line are narrative.

## 10. Not verified, and remaining issues

**Not tested**

- Real phones and tablets. All phone results are simulated on a laptop.
- Safari and Firefox.
- A real screen reader. Structure and labels were checked by tools only.
- The live address was checked separately after publishing. The figures in this report come from the local production build.

**Open**

- The enquiry form is not connected. It needs a receiving service, checks on the server, spam protection and a privacy notice.
- The headline "The night is looked after" and all security wording need the client's written approval. Stage 3.1 replaces them with neutral wording until then.
- Search engines are still told not to list the site. Remove that at launch, in both `index.html` and `public/_headers`.
- Light masks and camera framing are fitted to the stand-in photographs, and must be redone for the real ones.
- Sideways phones hide the hero's supporting sentence.
