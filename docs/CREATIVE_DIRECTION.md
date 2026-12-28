# Creative Direction

> **Stage 2 update (28 December 2026):** Concept B, One Light, is approved. The hero, pool and sunset-to-campfire scenes are built. Where the build differs from this document, [PROTOTYPE_STAGE_2.md](PROTOTYPE_STAGE_2.md) is correct.
>
> **Stage 3 update (28 December 2026):** the full page is built and approved. The brief changed three things here: security follows the campfire, the gallery is Warm Ivory rather than white, and the enquiry is charcoal rather than mango. See section 15. Results and open items are in [STAGE_3_COMPLETION.md](STAGE_3_COMPLETION.md).

**Project:** Premium hospitality website, first phase of a larger Property Management System
**Stage:** 1 of N. Direction only. No code has been written and nothing has been installed.
**Status:** Waiting for a concept decision.

Companion documents: [ANIMATION_STORYBOARD.md](ANIMATION_STORYBOARD.md) and [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md)

Text in `[SQUARE BRACKETS]` is information the client has not supplied. All headlines are proposals.

---

## 1. The short version

Three concepts, each built on a different idea of what mango yellow *is*:

| | Concept | Mango yellow is... | The one thing people will remember |
|---|---|---|---|
| **A** | **The Yellow Wall** | a piece of architecture | Moving along one enormous yellow wall whose openings frame the property |
| **B** | **One Light** | light itself | One sun that crosses the whole page, sinks into the campfire and rises again |
| **C** | **The Weekend Issue** | ink on paper | Photographs you can pick up and turn over |

**Recommendation: Concept B, One Light.** It is the only one of the three where the facilities you listed tell the story in a natural order, and where the brand colour, the animation and the content are all the same idea. Reasoning is in section 6.

---

## 2. Installed skills: what each contributes

All four were located and read in full.

| Skill | Location | Role on this project |
|---|---|---|
| Motion Site (`motionsites-web-builder`) | Installed as a Claude plugin, outside this project folder | **Lead.** Page structure, one signature idea per page, copy rules, media rules, final review checklist |
| `awwwards-motion` | `.claude/skills/awwwards-motion/` | Shaders, React Three Fiber patterns, particles, render performance |
| `motion-ref` | `.claude/skills/motion-ref/` (mostly in Chinese) | Choosing and timing interface animations: reveals, button feedback, form states |
| `impeccable` | `.claude/skills/impeccable/` | Quality control: typography, spacing, contrast, and what to refuse |

Two limits to be aware of:

- `impeccable` includes a command-line engine that it downloads on first use. It was **not** run, because this stage installs nothing. Its written guidance was used; its automated checks would become available in Stage 2.
- Motion Site normally starts from one of its ready-made designs. None of its 16 is a hospitality page. Its *Solar Fog* (one house in morning and night light) and *Runway Lookbook* (one number drives the whole scene) informed the thinking. No design is being copied.

### Where the skills disagree, and the ruling

| Topic | The conflict | Ruling for this project |
|---|---|---|
| Easing | `awwwards-motion` wants springs with overshoot on everything. `impeccable` warns against reflexive bounce. | No visible bounce. Scroll scenes follow the scroll with light damping. Interface elements use a smooth deceleration. Calm reads as expensive. |
| Durations | `motion-ref` keeps interactions at 200–500 ms. Cinematic scenes need longer. | Both, separated: controls respond in 120–400 ms; scenes are driven by scroll, not by a clock. |
| Glass panels | `awwwards-motion` puts glass on every raised surface. `impeccable` refuses decorative glass. | No glass. |
| Shader colours | `awwwards-motion` suggests cyan and purple gradients. | Not used. The brand palette governs. |
| Small labels above headings | Motion Site uses them freely. `impeccable` bans them. | Not used. Headlines stand alone. |
| Section numbers (01, 02, 03) | Common in Motion Site references, refused by `impeccable`. | Not used. The time of day marks progress instead, because it carries meaning. |
| Film grain | Recommended strengths range from 2% to 15%, and one skill refuses synthetic grain. | About 2%, only inside the photographic scenes, to prevent colour banding in dusk skies. |
| Headline size | `impeccable` caps display type at 6rem. The brief asks for oversized type. | The brief wins. |

---

## 3. What makes this hard, and the trap to avoid

**The audience.** Someone choosing where to spend a weekend, a family gathering or a celebration. They are often on a phone, comparing several places, and deciding on feeling first and practicalities second.

**The predictable page** is a full-screen drone video, a thin white serif, a booking bar and four icon cards: Pool, Campfire, Parking, Security. The client has seen that page many times.

**The less obvious trap** is the current "tasteful luxury" default: cream background, elegant serif, gold accent. Our palette and preferred fonts sit very close to it. Impeccable flags that exact combination as one of the most common looks in AI-made design. So the palette and typeface cannot be the idea. In each concept below, something else is: a wall, a light, a printed object.

**Two of the four facilities are unglamorous.** Pool and campfire photograph themselves. Parking and security do not, and most sites hide them in a list. The strongest concept is the one that makes those two feel like part of the experience.

---

## 4. The three concepts

### Concept A: The Yellow Wall
*Cinematic architectural luxury*

**The idea.** One monumental mango-yellow wall runs the entire length of the website. You never see all of it. The camera travels alongside it, and wherever the wall opens, through a doorway, a slot or a low horizontal cut, you see the property. The rest of the world is white: white floor, white light, long soft shadows.

**Where it comes from.** Modernist courtyard architecture, where a single saturated wall organises an entire place, and the pleasure of glimpsing water through an opening before you reach it.

**First five seconds.** A blank white screen that turns out to be a sunlit wall. A shadow edge slides across it. The camera eases sideways and a slab of mango yellow enters from the right, taller than the screen. Through its one opening: the pool, still and blue.

```
+----------------------------------------------------------+
| [NAME]                                  Stay     Enquire |
|                                    ######################|
|                                    ######################|
|   Walls that                       #####+-----------+####|
|   know when                        #####|           |####|
|   to stop.                         #####|   POOL    |####|
|                                    #####|  (photo)  |####|
|   [One supporting line]            #####+-----------+####|
|   Enquire about dates              ######################|
|_ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ long shadow _ _ _ _|
+----------------------------------------------------------+
```

| | |
|---|---|
| **Typography** | Bodoni Moda with Plus Jakarta Sans. Bodoni's heavy verticals and hairline horizontals behave like columns and thresholds. It needs clean white behind it, which this concept provides. |
| **Colour** | About 70% Premium White, 20% mango in one solid mass, 10% charcoal. No gradients. Yellow is always an object, never a highlight. |
| **Photography** | Midday, hard light, strong shadow, frontal and symmetrical. Few people. |
| **3D** | A real-time set made from five reusable parts: solid wall, doorway, slot window, stair and water channel. |
| **Motion** | Sideways and forward camera movement on rails, like a slow dolly. Type is fixed to the walls and passes as you pass. |
| **Signature** | Going *through* the opening. The photograph framed in the wall grows until you are inside it. |

**The facilities.** Pool: a low slot at water level. Campfire: the wall ends and the fire burns in the open beyond it. Parking: the wall lowers to knee height and the ground opens out, showing space by removing architecture. Security: the wall closes behind you, solid and quiet.

**On mobile.** The camera moves vertically down the wall. Openings become full-width portrait frames.

**Strengths.** Instantly recognisable, strongest use of the brand colour, looks superb in a presentation.
**Honest risks.** The wall is a set, not the client's building. If the real property looks nothing like it, guests may feel misled on arrival, and the client may ask "where is that wall?" It also depends the most on real-time 3D quality, so it is the most expensive to finish well.

---

### Concept B: One Light
*Immersive resort experience* · **Recommended**

**The idea.** The website is one stay, from late afternoon to the next morning, lit by a single moving light. Mango yellow is never used as paint. It is only ever *light*: the low sun, its reflection on the pool, the campfire, the lamps that stay on overnight, then the sun again.

As you scroll, time passes. The same sun that opens the page slides down the sky, breaks up on the water, touches the horizon and *becomes the campfire*. Its embers rise and settle as the property's night lights. Then the screen warms, and it is morning.

**Where it comes from.** What people remember from a good weekend away is not a list of amenities. It is the light changing while they did very little.

**First five seconds.** The screen is overexposed, as if you have stepped out of a dark car into sunlight. Your eyes adjust and the property resolves out of the brightness, with a mango sun low in the frame. The headline is already there. You can take hold of the sun and drag it: the shadows lengthen, the sky deepens, windows light up and the fire catches. Let go and it returns to the afternoon.

```
+----------------------------------------------------------+
| [NAME]                          The stay         Enquire |
|                                                          |
|                                              ( SUN )     |
|                                            drag  -->     |
|          ~ ~ ~ property at late afternoon ~ ~ ~          |
|                                                          |
|  The day ends                                            |
|  slowly here.                                            |
|                                                          |
|  [One supporting line]        Enquire about dates        |
|  4:40 pm  o------------------------------------------    |
+----------------------------------------------------------+
```

| | |
|---|---|
| **Typography** | Instrument Serif with Manrope, your primary preference. The serif is warm and slightly condensed, so it holds up at very large sizes over photographs. |
| **Colour** | The background is not one cream. It moves through five light conditions: ivory glare, gold, brown dusk, near-black night and clean morning white. Yellow appears only as light until the final section. |
| **Photography** | The real property, photographed from fixed tripod positions as the light changes. This is the concept's foundation. |
| **3D** | Photographs with real depth and controllable lighting, a real-time water surface, live embers. |
| **Motion** | Everything is tied to one value: the time. Scroll moves time, and time moves light, shadow, colour and water together. |
| **Signature** | Holding the sun. It takes a second to understand and works equally well with a thumb. |

**The facilities.** Parking: arrival in late sun, with long shadows across open ground. Pool: the light on and under the water. Campfire: the sun becomes it. Security: the lights that stay on while you sleep. No other concept gives security an emotional role.

**On mobile.** Fully intact. The idea is about light, not screen width.

**Strengths.** The facilities fall into a natural story. Uses the real property, so guests see what they will get. The colour has a reason to exist.
**Honest risks.** It depends on a properly planned photo shoot (section 12). Without photographs taken from the same position at different times, the central effect becomes an approximation. The night scenes also need careful handling so text stays readable.

---

### Concept C: The Weekend Issue
*Modern editorial hospitality*

**The idea.** The website is a beautifully printed magazine about one place. It has a cover, spreads, captions, white space and a confident art director. The twist: every photograph is a physical print with something on the back. Turn it over and the reverse carries the practical details in a quiet, handwritten-style note: the pool's dimensions, when the fire is lit, how many cars fit.

**Where it comes from.** Independent travel magazines and the habit of writing on the back of a photograph.

**First five seconds.** A cover: the property's name set enormously across the full width, partly hidden behind a cut-out figure walking to the pool. One mango-yellow field covers a third of the page like a printed ink block. Then the photograph lifts at one corner, showing there is something behind it.

```
+----------------------------------------------------------+
| Stay      Find us                               Enquire |
|                                                          |
|  [ P R O P E R T Y  /\  N A M E ]                        |
|                    /  \   <- figure overlaps the name     |
|#################  +------------------+                   |
|#################  |                  |   A weekend is     |
|#### mango ######  |   PHOTO          |   two days if you  |
|#### ink   ######  |                  |   do it properly.  |
|#################  |               __/|                   |
|#################  +--------------/ lifted corner          |
+----------------------------------------------------------+
```

| | |
|---|---|
| **Typography** | Cormorant Garamond at very large sizes only, with DM Sans. Cormorant is delicate and has small lowercase letters, so it is never used below about 32px. |
| **Colour** | Warm Ivory paper, charcoal text, and mango as flat full-page ink on selected spreads: roughly a third of the page in total. The most yellow of the three. |
| **Photography** | Reportage. People, hands, wet footprints, towels, smoke. Imperfect moments, unusual crops. |
| **3D** | None in the WebGL sense. Paper folds, turns and stacks using ordinary browser 3D. |
| **Motion** | Cuts and slides rather than camera moves. Fast, precise and quiet. |
| **Signature** | Turning a photograph over. |

**The facilities.** Pool: a wide spread with one line of text running along the water's edge. Campfire: a black page with one small photograph. Parking: a full spread that is almost empty, making the point with white space. Security: four short written notes, set like a letter.

**On mobile.** Becomes a stack of prints that you swipe and flip.

**Strengths.** Fastest website, lowest technical risk, easiest for the client to update, and the best for reading.
**Honest risks.** It relies on excellent photography and copywriting, with little technology to lean on. It has the least cinematic depth and 3D, which the brief asks for strongly. It is also the closest to existing design trends.

---

## 5. Side by side

| | A: The Yellow Wall | B: One Light | C: The Weekend Issue |
|---|---|---|---|
| **Feeling** | Awe, stillness | Warmth, longing | Wit, intimacy |
| **Background** | White | Changes with the hour | Ivory paper |
| **Movement** | Camera on rails | Passing time | Turning and folding |
| **First-impression impact** | Very high | Very high | High |
| **Shows the real property** | Partly, framed inside a set | Yes, throughout | Yes |
| **Makes parking interesting** | Yes | Yes | Somewhat |
| **Makes security interesting** | Somewhat | **Yes** | Somewhat |
| **Works on an ordinary phone** | Needs a simplified version | Yes, with lighter effects | Yes, fully |
| **Photography demand** | Moderate | **High, specific** | High, stylistic |
| **Technical risk** | High | Moderate | Low |
| **Meets the brief's 3D ambition** | Fully | Fully | Partly |

---

## 6. Recommendation: Concept B, One Light

1. **The content is already in the right order.** Arrive and park, swim, sit by the fire, sleep safely, wake up. The structure is a stay, not a feature list.
2. **It solves the brand colour.** Mango yellow is hard to use elegantly in large areas and unreadable as text on white. Making it *light* gives it one clear job and prevents overuse.
3. **It turns security into a feeling.** "The night is looked after" is something a parent feels. A camera icon is not.
4. **It is honest.** Guests see the real place. For a business that takes bookings, that matters more than spectacle.
5. **It survives on a phone.** The central idea needs neither a wide screen nor a powerful graphics chip.
6. **It extends to the PMS.** Time of day, arrivals and evenings are also how a property is run, so the visual language can carry over later.

**What I would borrow, deliberately and only once each:** from A, the restraint of letting one mass dominate a frame; from C, the habit of putting practical facts slightly out of the way so they don't clutter the scene. No visual elements cross over.

**When I would choose differently:** choose A if the property is still under construction and cannot be photographed. Choose C if budget or launch date rules out a dedicated shoot.

---

## 7. Colour system

### Brand colours, as supplied

| Name | Hex | Role in One Light |
|---|---|---|
| Mango Yellow | `#F5B82E` | Light sources, the primary button, and the final section. Nothing else. |
| Premium White | `#FFFDF7` | Morning backgrounds; text on dark scenes |
| Warm Ivory | `#F5F0E5` | Afternoon backgrounds |
| Deep Charcoal | `#191A17` | Main text; button text on mango |
| Muted Gold | `#C99A38` | The light as it fades: thin lines and glows on dark scenes |

### Proposed additions

The five colours above cover daytime. These fill the gaps for evening and for readable secondary text.

| Name | Hex | Why it is needed |
|---|---|---|
| Dusk | `#3A2A1C` | Background between sunset and night |
| Night | `#10130F` | Campfire and security scenes; slightly green, so it feels like outdoors rather than a black screen |
| Bark | `#76551A` | A gold dark enough to read on white, for links |
| Stone | `#5E5B52` | Secondary text on light backgrounds |
| Ash | `#B9B3A4` | Secondary text on dark backgrounds |

### Measured contrast

Accessibility guidelines ask for 4.5:1 for normal text and 3:1 for large text.

| Combination | Ratio | Verdict |
|---|---|---|
| Charcoal on Premium White | 17.18 | Excellent |
| Charcoal on Mango | 9.80 | Excellent. **The button style.** |
| Premium White on Night | 18.40 | Excellent |
| Mango on Night | 10.50 | Excellent |
| Bark on Premium White | 6.69 | Good |
| Stone on Warm Ivory | 5.97 | Good |
| Ash on Night | 8.95 | Good |
| Muted Gold on Premium White | 2.53 | **Fails.** Never text on light |
| Mango on Premium White | 1.75 | **Fails.** Never text or icons on light |
| White on Mango | 1.75 | **Fails.** Never white text on a yellow button |

### Rules

- Yellow is always emitting light, or it is the primary action.
- One yellow light source in view at a time. The security scene is the exception, where one light has become many.
- The final enquiry section is the only place yellow fills the screen. Holding it back makes it land.

---

## 8. Typography system

**Instrument Serif** for headlines and **Manrope** for everything else.

A fact that shapes the system: Instrument Serif comes in one weight, with a regular and an italic. Contrast in headlines therefore comes from **size and italics**. Contrast in weight comes from Manrope.

| Role | Font | Size (phone to desktop) | Line height | Letter spacing |
|---|---|---|---|---|
| Hero headline | Instrument Serif | 56 to 168px | 0.92 | -0.025em |
| Section headline | Instrument Serif | 44 to 112px | 0.96 | -0.02em |
| Quiet statement | Instrument Serif | 28 to 48px | 1.15 | -0.01em |
| Lead paragraph | Manrope 400 | 18 to 21px | 1.5 | 0 |
| Body | Manrope 400 | 16 to 17px | 1.6 | 0 |
| Navigation, buttons | Manrope 600 | 15px | 1.2 | 0 |
| Facts and numbers | Manrope 500, fixed-width figures | 15 to 17px | 1.4 | 0 |

**Rules**

- Headlines are three to seven words, broken by hand into two or three lines. Phone line breaks are set separately.
- Italic is used for one phrase per headline at most, and only where a speaker would lean on it.
- One headline per screen. Nothing competes with it.
- No labels above headings, no all-capitals body text, no bold serif.
- Paragraphs stay under about 60 characters per line.
- Numbers, prices and dates are always in Manrope.

**Fonts considered**

| Font | Verdict |
|---|---|
| Bodoni Moda | Right for Concept A. Its thin strokes disappear over photographs, so it is wrong for B. |
| Cormorant Garamond | Right for Concept C at large sizes. Too delicate for evening scenes. |
| DM Sans, Plus Jakarta Sans | Capable, but Manrope is calmer beside Instrument Serif and has better figures for the interface. |

If the site needs a regional language as well as English, tell me early. Neither chosen font covers Indian scripts, so a companion typeface would be needed.

---

## 9. Voice

Short, observant and unhurried. It describes what happens here, not how luxurious it is.

- Never use: luxurious, exclusive, nestled, oasis, paradise, unforgettable, world-class.
- Prefer concrete nouns: water, gravel, smoke, towel, gate.
- Buttons say what happens: "Enquire about dates", not "Discover more".
- "Booking" is not used until there is real availability behind it. Until the PMS is connected, the site takes **enquiries**.

---

## 10. Hero design proposal

**Composition.** One full-screen photograph of the property in late afternoon. The horizon sits high, at about 40% from the top. The sun is in the upper right third. The headline is anchored bottom-left, across two lines, over the calm foreground.

**Content**

| Element | Proposal |
|---|---|
| Headline | **The day ends *slowly* here.** |
| Supporting line | A pool, an open fire and plenty of ground around them, in `[LOCATION]`. |
| Primary action | Enquire about dates |
| Secondary action | See the evening (moves to the campfire) |
| Navigation | `[PROPERTY NAME]` · The stay · Find us · Enquire |
| Time marker | A thin horizon line with the current time, for example "4:40 pm" |

Alternative headlines: "Stay for the light." / "Nothing planned after four." / "Come for the water. Stay for the fire."

**The opening, in 1.8 seconds.** Overexposed ivory, then the picture settles to its natural exposure while the sun comes to rest. The headline is readable within the first second. There is no loading screen and no "skip intro", because nothing blocks the visitor.

**The interaction.** The sun has a small ring around it and the word "drag". Moving it takes the scene from afternoon to night: shadows, sky, windows, pool lights and finally the fire. On release it drifts back. For keyboard and screen-reader users it is a standard slider labelled "Time of day".

**The time marker** stays on screen as a thin line throughout the page. It shows where you are in the stay and lets you jump to Arrival, Water, Fire, Night or Morning. It does the job of section numbers, but means something.

**On a phone.** A separately framed portrait photograph, sun at the top, headline at the bottom, the button within thumb reach. Dragging sideways moves the sun; swiping up scrolls as normal.

**Without motion or 3D support.** The same photograph, headline and buttons, plus three choices: Afternoon, Dusk, Night.

---

## 11. Page architecture

I recommend changing the suggested order. Your list grouped parking and security after the campfire. Told as one stay, each has a natural place:

| Order | Section | Time | Headline direction |
|---|---|---|---|
| 1 | Entrance and hero | 4:40 pm | The day ends *slowly* here. |
| 2 | Introduction | 4:50 pm | Room to arrive. Room to *stay*. |
| 3 | **Arrival and parking** *(moved up)* | 5:10 pm | Come in. There's *room*. |
| 4 | Swimming pool | 5:45 pm | Stay in until the sky *changes*. |
| 5 | Campfire | 7:00 pm | Then someone lights the *fire*. |
| 6 | Safety and security | 11:30 pm | The night is *looked after*. |
| 7 | Gallery | 7:00 am | Morning, and nothing *planned*. |
| 8 | Location and contact | 8:30 am | Find the *gate*. |
| 9 | Enquiry | Any day | Which evening is *yours*? |

Times are narrative. They must be adjusted to the real sunset, pool hours and fire hours at the property.

The full section-by-section storyboard, covering composition, photography, 3D, scroll behaviour, transitions and mobile, is in [ANIMATION_STORYBOARD.md](ANIMATION_STORYBOARD.md).

---

## 12. Photography and assets

### The key shoot: one tripod, one evening

The sun effect is achieved by photographing the same view repeatedly without moving the camera, then blending the results by time. Because light adds together, each lamp or fire photographed on its own at night can be faded up and down independently on the website. This is a real photographic technique, so it shows real light on the real property.

| Frame | When | Purpose |
|---|---|---|
| Afternoon | About 2 hours before sunset | Hero start |
| Golden | About 20 minutes before sunset | The turn |
| Dusk | About 15 minutes after sunset | Transition |
| Night, all lights off | Full dark | Base for the night |
| Night, pool lights only | Same night, camera untouched | Separate control |
| Night, building lights only | Same night | Separate control |
| Night, campfire only | Same night | Separate control |

Do this for **two views**: the hero and the campfire. Shoot each in landscape and portrait. Lock focus, aperture and white balance; vary only shutter speed. Record RAW.

### Full shot list

| Subject | Needed | Notes |
|---|---|---|
| Hero view | 7 frames x 2 formats | As above |
| Campfire view | 5 frames x 2 formats | Plus a 20-second locked video of the fire |
| Pool, surface | 3 stills | Low angle, water still, evening light |
| Pool, underwater | 2 stills or a 15-second clip | Looking up towards the light |
| Parking and arrival | 1 straight-down drone shot, 2 at eye level | Low sun for long shadows. Cars parked neatly, number plates hidden |
| Property at night | 1 elevated wide | For the security scene |
| Security team | 1 to 2 portraits | Only with written consent. Natural, not posed as enforcement |
| Gallery | 12 to 16 stills | Rooms, details, hands, morning light. Food only if the property serves it |
| Texture | 4 stills | Wall, stone, water, foliage shadow |
| Gate or entrance | 1 still | So guests recognise it on arrival |

**Specifications.** Stills at least 5000px on the long edge. Video in 4K at 24 or 25 frames per second. Drone use must follow local rules. Signed releases for every recognisable person.

### Until the shoot

- I reviewed the free media bundled with the Motion Site skill. It has a sunset villa clip that could set a mood, but its only matched day/night house is a solar-panelled home that would look wrong here.
- For a Stage 2 prototype, the better options are existing client photographs, however rough, or purpose-made generated images.
- Any stand-in must be labelled as a placeholder in the client presentation. Showing someone else's pool as theirs would undermine trust at exactly the wrong moment.

### Other assets

Logo in vector format, if one exists. Any existing brand guidelines. A site plan, which would make the arrival scene accurate. Exact map location.

---

## 13. Content that needs client confirmation

Nothing below is assumed. Each stays as a placeholder until confirmed in writing.

| Topic | Needed |
|---|---|
| Identity | Property name, location, story, what it calls itself (resort, villa, farmhouse, estate) |
| Stay | Room or unit types, capacity, check-in and check-out times, prices if they are to be shown |
| Pool | Dimensions, depth, opening hours, whether a lifeguard is present, child rules |
| Campfire | Nightly or on request, seasonal or weather limits, extra charges |
| Parking | Number of spaces, whether covered, access for large vehicles, charging points |
| CCTV | That it exists, and that private areas are not covered |
| Security staff | Whether on site 24 hours or specific hours only |
| Police and authorities | The exact nature of the arrangement and permission to mention it |
| Contact | Phone, email, WhatsApp, address, who receives enquiries and how fast they reply |

### Handling the security section carefully

- Describe arrangements, not outcomes. "Staff are on site overnight" can be verified. "You will be completely safe" is a guarantee and a liability.
- Do not imply official endorsement. No police badges, uniforms or logos.
- Do not publish camera positions, patrol times or gate procedures. That weakens the security being advertised. The visuals will be illustrative by design.

---

## 14. Decisions needed before Stage 2

1. **Which concept:** A, B or C?
2. **Is a dedicated photo shoot possible,** and roughly when? This affects Concept B most.
3. **What can the client supply now:** name, logo, existing photographs?
4. **Is the new section order approved,** with parking early and security at night?
5. **Languages:** English only, or others too?

**Suggested Stage 2, if Concept B is approved:** a working prototype of three moments only: the hero, the pool, and the sunset turning into the campfire. That proves the hardest and most persuasive part before the full page is built.

---

## 15. Stage 3: the page as built

One continuous evening, then an ivory pause, then the practical part of the night.

| Order | Section | Light | Headline |
|---|---|---|---|
| 1 | Hero | Afternoon, 4:40 pm | The day ends *slowly* here. |
| 2 | Arrival and parking | Afternoon, 5:10 pm | Come in. There's *room*. |
| 3 | Swimming pool | Golden hour, 5:45 pm | Stay in until the sky *changes*. |
| 4 | Campfire | Sunset to night, 7:00 pm | Then someone lights the *fire*. |
| 5 | Security | Deep night on charcoal, to 11:30 pm | The night is *looked after*. |
| 6 | Gallery | Warm Ivory | Take your *time*. |
| 7 | Property information | Charcoal | Good to *know*. |
| 8 | Enquiry | Charcoal, one mango action | Which evening is *yours*? |

**Decisions**

- The separate property introduction was left out, as the Stage 3 brief goes straight from hero to arrival.
- The page no longer returns to morning. The gallery is ivory because one lamp has grown until its light is the page, not because the sun has risen.
- Mango stays a light or an action: the sun, the fire, the lamps, the sun above the form, and the primary button.
- One colour was added: Ember `#FFA27F`, only for form problems on charcoal.
- The gallery shows only outdoor subjects that match the confirmed facilities. Room, kitchen and bathroom photographs were available and deliberately not used, because rooms have not been confirmed.

**How unknown facts look.** The label stays, and the value reads "To be confirmed" with a dashed underline. Security topics say what guests *will be told*, never that something is in place.
