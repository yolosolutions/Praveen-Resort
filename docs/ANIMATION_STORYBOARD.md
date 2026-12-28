# Animation Storyboard

> **Stage 2 update (28 December 2026):** Concept B, One Light, is approved. The hero, pool and sunset-to-campfire scenes are built. Where the build differs from this document, [PROTOTYPE_STAGE_2.md](PROTOTYPE_STAGE_2.md) is correct.
>
> **Stage 3 update (28 December 2026):** the full page is built and approved. The scenes as built are in section 8, which replaces sections 4.2, 4.3 and 4.6 to 4.9 where they differ. Results and open items are in [STAGE_3_COMPLETION.md](STAGE_3_COMPLETION.md).

**Written for:** Concept B, One Light (recommended, not yet approved)
**Stage:** 1. Plan only.

If Concept A or C is chosen, sections 1, 2 and 6 still apply and the scenes are rewritten. See section 7.

Companion documents: [CREATIVE_DIRECTION.md](CREATIVE_DIRECTION.md) and [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md)

---

## 1. Motion principles

**One idea:** scrolling moves time, and time moves the light. If an animation is not caused by the light changing, or by something the visitor did, it does not belong.

1. **One authored moment per section.** Everything else in that section stays still.
2. **Light travels, layouts don't.** Text is steady and readable while the world behind it changes.
3. **No repeated fade-and-rise.** The common "everything floats up as you scroll" effect is not used. Text is revealed by light reaching it.
4. **The visitor is always in control.** Scrolling back rewinds time exactly. Nothing traps the page or forces a speed.
5. **Stillness is part of the pacing.** Every busy scene is followed by a quiet one.

### Pacing

| Section | Intensity | Why |
|---|---|---|
| Hero | High | First impression |
| Introduction | Low | Breathe, read |
| Arrival | Medium | Movement, orientation |
| Pool | High | The sensory peak of the day |
| Campfire | **Highest** | The moment people will remember |
| Night | Medium, then very quiet | Reassurance |
| Morning gallery | Low | Browse at your own pace |
| Location | Low | Practical |
| Enquiry | Medium | A warm, clear ending |

---

## 2. Timing standards

| Type | Duration | Movement style |
|---|---|---|
| Press feedback | 120 ms | Scale to 0.97 |
| Hover, focus | 200 ms | Smooth deceleration |
| Menu, gallery viewer | 350 ms in, 220 ms out | Smooth deceleration |
| Text revealed by light | 700 ms | Soft-edged mask, no bounce |
| Opening sequence | 1.8 s in total | Plays once per visit |
| Scroll scenes | Driven by scroll | Follows with slight damping, about 0.1 s behind |

Standard easing: `cubic-bezier(0.16, 1, 0.3, 1)`. No elastic or bouncing curves anywhere.

### Scroll length

One "screen" is the height of the visitor's window.

| Section | Desktop | Mobile | Held in place while scrolling? |
|---|---|---|---|
| Hero | 1.6 | 1.3 | Yes |
| Introduction | 1.0 | 1.0 | No |
| Arrival | 1.5 | 1.1 | Yes |
| Pool | 2.2 | 1.6 | Yes |
| Campfire | 2.0 | 1.5 | Yes |
| Night | 1.7 | 1.4 | Yes |
| Morning gallery | 2.0 | 1.8 | No |
| Location | 1.0 | 0.9 | No |
| Enquiry | 1.0 | 1.1 | No |
| **Total** | **14.0** | **11.7** | |

The Enquire button and the time marker are always available, so nobody has to scroll through the film to act.

---

## 3. The sun's journey

The single thread through the whole page:

```
 4:40pm      5:10        5:45          7:00         11:30        7:00am       Enquire
   O  ----->  O  ----->   O  ------->   *  -------> . . . . ----->  O  ------->  ######
  sun      long        breaks up     becomes      splits into     rises,       fills
 (drag)   shadows     on the water   the fire     night lamps      pale       the screen
```

| Moment | What the light is | Background | Text colour |
|---|---|---|---|
| Hero | Low sun | Photograph | Premium White |
| Introduction | Sunlight on a wall | Warm Ivory | Charcoal |
| Arrival | Raking light on the ground | Photograph | Premium White |
| Pool | Reflection, then underwater rays | Water | Premium White |
| Campfire | Flame | Dusk, then Night | Premium White |
| Night | Many small lamps | Night | Premium White, Ash |
| Morning | Pale rising sun | Premium White | Charcoal |
| Location | A marker on the map | Premium White | Charcoal |
| Enquiry | Everything | Mango Yellow | Charcoal |

---

## 4. Section by section

### 4.1 Entrance and hero
**4:40 pm · "The day ends *slowly* here."**

**Visual composition.** Full-screen property photograph. High horizon, sun in the upper right, headline bottom-left in two lines. The time marker runs along the bottom edge.

**Opening sequence**

| Time | What happens |
|---|---|
| 0.0 s | Warm Ivory screen with the property name and navigation already visible |
| 0.1 s | The photograph begins to emerge from overexposure |
| 0.4 s | Headline is uncovered left to right by a soft edge of light |
| 1.0 s | Headline fully readable; buttons visible and working |
| 1.4 s | Sun settles; its glow reduces to natural |
| 1.8 s | "drag" appears beside the sun, once |

Scrolling, tapping or pressing a key finishes the sequence immediately. It does not replay when returning to the page in the same visit.

**Headline direction.** Unhurried and confident. Alternatives are in the creative direction.

**Photography.** The seven-frame fixed-tripod set, landscape and portrait.

**3D elements.** The photograph has depth, so foreground and background shift by a few pixels with the pointer. The lighting is live: pool, building and fire lights are each controlled separately.

**Scroll interaction.** The sun starts to drop. Shadows lengthen, the camera drifts forward by about 4%, and the headline stays until 60% of the section, then dims as the light leaves it.

**Transition out.** The sun's glare grows until the lower half of the frame bleaches to ivory. That ivory *is* the next section's background, so there is no visible join.

**Mobile.** Portrait photograph. Sideways drag moves the sun; vertical swipes always scroll. No pointer-based depth effect.

---

### 4.2 Property introduction
**4:50 pm · "Room to arrive. Room to *stay*."**

**Visual composition.** An ivory wall in sunlight. One large statement across eight of twelve columns, with a short paragraph offset to the lower right. No photograph. After the hero, emptiness is the luxury.

**Headline direction.** A statement about space, followed by two or three plain sentences: `[PROPERTY STORY, 40–60 WORDS]`.

**Photography.** None. A real foliage shadow, photographed on a white wall at the property.

**3D elements.** The foliage shadow moves gently across the wall and over the text, as if a tree stood just out of frame.

**Scroll interaction.** Words are in shade until the light edge passes over them, at reading speed. Shaded text is Stone on Ivory, so it is readable before the light arrives. Lit text becomes Charcoal.

**Transition out.** The leaf shadows stretch and straighten into long parallel shadows on the ground: the first frame of the arrival scene.

**Mobile.** Statement at full width, paragraph below. The shadow is a short, light looping video or a still.

---

### 4.3 Arrival and spacious parking
**5:10 pm · "Come in. There's *room*."**

**Visual composition.** Looking straight down on open ground. Cars are small, and their shadows are far longer than they are. The generous empty space is the subject. The headline sits in that emptiness.

**Headline direction.** The relief of arriving somewhere easy. Supporting facts on one line: `[NUMBER] spaces · [SURFACE / COVERED] · [ACCESS FOR LARGE VEHICLES]`.

**Photography.** One straight-down drone photograph in low sun, and one at eye level facing the entrance.

**3D elements.** The ground is a simple 3D surface carrying the drone photograph, with basic shapes for the cars and trees so shadows can lengthen in real time. The camera begins overhead and tilts down to standing height, as if you had just stepped out of the car.

**Scroll interaction**

| Progress | Event |
|---|---|
| 0–25% | Overhead view, headline visible |
| 25–70% | Camera descends and tilts to eye level; shadows lengthen |
| 45–80% | The line of facts appears |
| 80–100% | Eye level, facing the property. A glint of water in the distance |

**Transition out.** The glint grows. The camera moves towards it until the reflection fills the frame.

**Mobile.** The same move with a shorter descent. On lighter devices, a slow crossfade between the two photographs.

---

### 4.4 Swimming pool
**5:45 pm · "Stay in until the sky *changes*."**

**Visual composition.** Eye level with the water. The upper half is evening sky and architecture; the lower half is living reflection. The headline stands on the waterline, and its reflection breaks up gently below it.

**Headline direction.** Permission to stay longer. Facts: `[LENGTH × WIDTH] · [DEPTH] · [OPENING HOURS]`.

**Photography.** Low-angle surface photograph, an underwater photograph looking up, one detail such as wet stone or a towel.

**3D elements.** A real-time water surface reflecting the photograph and the sun, with a mango path of light across it. The pointer or a finger leaves soft ripples. Below the surface, moving light patterns and slanting rays.

**Scroll interaction**

| Progress | Event |
|---|---|
| 0–35% | At the surface. Headline and its reflection. Ripples respond to touch |
| 35–50% | The waterline rises up the screen and the camera goes under |
| 50–75% | Underwater. Colour cools, movement slows, one short line of text |
| 75–100% | The light above turns from gold to deep orange, and the camera rises |

This is the only cool-coloured passage on the page. It makes the return to warmth stronger.

**Transition out.** The camera surfaces and the sky has changed. It is dusk, and the sun is touching the horizon.

**Mobile.** Simpler water with fewer reflections. Going underwater remains, because it is a vertical movement and suits a phone well.

---

### 4.5 Outdoor campfire
**7:00 pm · "Then someone lights the *fire*."**

This is the centrepiece of the website.

**Visual composition.** Seats around a fire pit at dusk, with the fire slightly below centre. As darkness falls, the edges disappear until only what the fire touches can be seen.

**Headline direction.** The sentence that starts the evening. Supporting line: `[FIRE SCHEDULE: NIGHTLY / ON REQUEST]`.

**Photography.** Fixed-tripod set of the seating area: dusk, night, fire only. A locked 20-second fire clip. People as silhouettes or from behind.

**3D elements.** The fire's glow is live and flickers across the real photograph, lighting faces, chairs and stone. Around 300 embers rise with the heat. The flame itself is real video, because computer-generated fire looks false.

**Scroll interaction**

| Progress | Event |
|---|---|
| 0–25% | The sun sinks towards the exact position of the fire pit |
| 25–35% | **It touches, goes dark for a moment, then catches. The sun has become the fire** |
| 35–50% | Firelight spreads outward; the headline is revealed by it |
| 50–80% | Night closes in. Seating and people glow at the edges |
| 80–100% | The fire lowers and the embers rise |

The brief darkness at 30% matters most. Without the pause, it is only a crossfade.

**Transition out.** The camera follows the embers upward. They slow, spread out and stop. They are now the lights of the property, seen from above at night.

**Mobile.** Around 80 embers. The sun-to-fire moment is identical, because it is only light and position.

---

### 4.6 Safety and security
**11:30 pm · "The night is *looked after*."**

**Visual composition.** The property from above at night, almost entirely dark, with a few warm lights. The text is large and calm. This is the quietest section.

**Headline direction.** Reassurance without alarm. No shields, padlocks, camera icons or scanning lines.

**Content.** Four plain statements, each beside a light that comes on as you reach it:

| Light | Statement direction, all subject to client confirmation |
|---|---|
| The grounds | CCTV covers the shared areas of the property. |
| The gate | The property is enclosed, and access is controlled. |
| The path | Security staff are on site `[HOURS]`. |
| The road | We coordinate with the local authorities, and police assistance can be called when needed. |

**Photography.** One elevated night photograph. A portrait of a member of the team, only with written consent.

**3D elements.** The night photograph with four individually controlled pools of light. Light positions are illustrative and do not reveal real equipment.

**Scroll interaction.** One statement at a time. As each is reached its light warms up, and **the earlier ones stay on**. By the end, the whole property is gently lit. The accumulation is the message.

**Transition out.** A long hold, about a third of a screen in which nothing moves. The sky at the top edge lightens from Night through grey to white, and the lamps go off one by one.

**Mobile.** The photograph is held in the upper half with statements scrolling below. Same accumulation.

---

### 4.7 Morning: gallery and highlights
**7:00 am · "Morning, and nothing *planned*."**

**Visual composition.** Clean Premium White after the dark. Eight to ten photographs in an uneven arrangement with generous gaps: one very large, several medium, two small. Not a uniform grid. Captions are single observations, such as "First light, east side".

**Headline direction.** Release. The visitor now explores freely.

**Photography.** 12 to 16 stills: rooms, details, hands, morning light. Food only if the property serves it.

**3D elements.** None. After five immersive scenes, flat, sharp photographs feel fresh, and the device gets a rest.

**Scroll interaction.** Normal scrolling. Each photograph brightens once from slight underexposure to correct exposure, like curtains opening. Selecting one enlarges it from where it sits. Arrow keys, swipe and Escape all work.

**Transition out.** The last photograph is the road or gate, leading into directions.

**Mobile.** One column with alternating full-width and inset photographs. No sideways carousel, because people miss the hidden items.

---

### 4.8 Location and contact
**8:30 am · "Find the *gate*."**

**Visual composition.** Two unequal columns. Left: a simple drawn map in brand colours with one glowing mango marker. Right: address, phone, WhatsApp, email and travel times from `[NEAREST TOWN / AIRPORT / STATION]`. Below: a photograph of the actual gate, so guests recognise it.

**Headline direction.** Practical and friendly.

**Photography.** The entrance, by day.

**3D elements.** None. The sun settles onto the map as the location marker.

**Scroll interaction.** The route to the property draws itself once. "Open in Maps" launches the visitor's own maps app.

**Transition out.** The marker's glow widens until mango fills the screen.

**Mobile.** Call and WhatsApp become large buttons at the top, because on a phone this section is mostly used by people already on their way.

---

### 4.9 Enquiry
**"Which evening is *yours*?"**

**Visual composition.** Full mango yellow with charcoal text, for the only time on the page. The headline is on the left and a short form on the right. No photograph competes with it.

**Headline direction.** A question with an easy answer.

**Form.** Dates · Number of guests · Name · Phone or email · Anything we should know (optional). Button: "Send enquiry". Beneath it: what happens next and when, `[REPLY TIME]`.

**Photography.** None.

**3D elements.** None. Forms must be fast and dependable.

**Interaction**

| State | Behaviour |
|---|---|
| Typing | Clear outline on the active field; labels always visible |
| Mistake | Message beside the field saying how to fix it. No shaking |
| Sending | Button shows progress and cannot be pressed twice |
| Sent | The yellow lowers like a setting sun to reveal a dusk photograph: "Thank you. We'll reply `[REPLY TIME]`." |
| Failed | Details are kept, with a retry button and the phone number |

**Transition out.** None: this is the end of the stay. A slim charcoal footer holds contact details, privacy notice and `[LEGAL NAME]`.

**Mobile.** One column, large fields, the correct keyboard for each. The button stays visible above the keyboard.

---

## 5. Transitions and small interactions

### Scene joins

| From → to | How | Shared element |
|---|---|---|
| Hero → Introduction | Glare bleaches to ivory | Brightness |
| Introduction → Arrival | Leaf shadows become long ground shadows | Shadow |
| Arrival → Pool | Distant glint fills the frame | Reflection |
| Pool → Campfire | Surface into a changed sky | Sun |
| Campfire → Night | Embers become lamps | Points of light |
| Night → Morning | Sky lightens, lamps go out | Sky |
| Morning → Location | The final photograph is the road | Road |
| Location → Enquiry | Marker glow fills the screen | Yellow |

Each join carries one element across, and no two use the same method. That is what makes the page feel like one continuous film.

### Small interactions

| Element | Behaviour |
|---|---|
| Primary button | On hover, warmth spreads from the pointer's position. On press, scales to 0.97 |
| Links | Underline draws from the left |
| Time marker | Expands on hover or tap to show Arrival, Water, Fire, Night, Morning |
| Navigation | Text colour adapts to the scene behind it |
| Menu on mobile | Full screen, large serif links, closes with Escape or a tap |
| Cursor | The normal system cursor. Custom cursors make sites harder to use |
| Sound | None |

---

## 6. Reduced motion and fallbacks

Some visitors ask their device to limit motion, and some devices cannot run 3D. Both get a complete, designed page.

| Feature | Full version | Reduced or fallback version |
|---|---|---|
| Opening | 1.8 s exposure | Final frame immediately |
| Hero sun | Drag to change time | Three buttons: Afternoon, Dusk, Night |
| Introduction | Light moves across words | All text fully lit |
| Arrival | Camera descends | Two photographs, one after the other |
| Pool | Live water, going under | Surface photograph, then underwater photograph |
| Campfire | Sun becomes fire | Dusk photograph, then a gentle fade to fire |
| Night | Lights accumulate | All lights on, all statements visible |
| Gallery | Exposure brightening | No animation |
| Scrolling | Slight damping | The browser's normal scrolling |
| Held sections | Page holds in place | Normal page flow |

All text exists as ordinary page content in the correct reading order, whether or not any animation runs.

---

## 7. If another concept is chosen

| | Concept A: The Yellow Wall | Concept C: The Weekend Issue |
|---|---|---|
| **Driver** | Distance along the wall | Position in the magazine |
| **Order** | Introduction, Pool, Campfire, Parking, Gallery, Security, Location, Enquiry | Cover, Introduction, Pool, Gallery, Campfire, Parking, Security, Location, Enquiry |
| **Centrepiece** | Passing through an opening into the photograph | Turning a photograph over |
| **Transitions** | Continuous camera travel, no cuts | Page folds and hard cuts |
| **Total length** | About 12 screens | About 10 screens |
| **Reduced motion** | Still frames of each opening | Notes shown beside photographs instead of behind them |

---

## 8. Stage 3: scenes as built

### Joins

| From → to | What happens | Shared element |
|---|---|---|
| Hero → Arrival | A soft shadow passes close to the lens, as from a car window. The arrival is behind it | Shadow |
| Arrival → Pool | The camera drives in until light off the water fills the frame (the Stage 2 join, now starting from the arrival) | Glare |
| Pool → Campfire | Unchanged: the water drains away to show the evening | Waterline |
| Campfire → Security | The camera follows the embers up until only dark sky is left, then comes down to the hero's house, hours later | Sky |
| Security → Gallery | One lamp grows until its light is the page | Lamp |
| Gallery → Information | The entrance photograph lies across the edge between ivory and charcoal | Photograph |

### Scenes

| Scene | Desktop length | Phone length | Movement |
|---|---|---|---|
| Arrival | 2.7 screens | 2.4 | "Come in." sits in the sky. The camera tilts down to open ground, where "There's *room*." is waiting, followed by the parking facts |
| Security | 4.0 | 3.6 | Four stretches of lamps come on as each topic is reached, and stay on. On phones, only the topic being reached shows its detail |
| Gallery | Normal scrolling | Normal | Each picture is exposed once, from dark to correct. Selecting one enlarges it from where it lies |
| Information | Normal | Normal | None |
| Enquiry | Normal | Normal | A small sun moves along a line as the five needed details are filled in |

### Long jumps

A link to a place more than three screens away is a short cut to charcoal and back (about 0.9 seconds), not a ride through every scene. Racing through all the light changes would flicker.

### Reduced motion

Arrival and security are finished pictures with all their text. The gallery has no exposure effect, the lamps are all on, and links jump straight to their place. A third, tablet-shaped set of pictures was added.
