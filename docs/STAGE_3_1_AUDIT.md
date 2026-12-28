# Stage 3.1: quality audit

**Date:** 28 December 2026
**State:** approved and published on 28 December 2026, after this audit was written. Sections 1 and 2 describe the site as the audit found it.

## 1. Deployment status

As found, before Stage 3.1 was published:

| Question | Verified answer |
|---|---|
| Is Stage 3 live? | **Yes.** https://praveen-resort.yolosolutions01-6a6.workers.dev serves all eight sections |
| Which version? | Commit `853c9e4`, Cloudflare version `d6bd791a`, published 28 December 2026 at 14:54 (UTC+5:30) |
| Did local and live match? | **Yes, before this stage began.** All 80 public files were identical, byte for byte, to a fresh build of that commit |
| Git | Branch `main`, level with GitHub at `853c9e4` |
| At the time of the audit | The Stage 3.1 changes existed only in the local folder |

**Why the messages disagreed.** The first Stage 3 message was written before approval, when Stage 3 was not deployed. Approval was then given and Stage 3 was published twice, the second time to fix a caching rule. The report was updated at that point; the earlier message could not be.

## 2. Issues discovered

| # | Issue | Seriousness | Live in Stage 3? |
|---|---|---|---|
| 1 | **Guest details could be placed in the web address.** If someone pressed Send before the page's script loaded, or without JavaScript, the browser added name, phone and the rest to the address and sent it to the web host | **High** | Yes |
| 2 | Without JavaScript, the page showed white text on ivory with no pictures. Stage 3 had only checked that the text existed | Medium | Yes |
| 3 | Security wording suggested arrangements that are not confirmed. Examples: "The night is looked after", "Who to call for help, at any hour" | Medium | Yes |
| 4 | Stand-in photographs were labelled in the gallery and at the campfire, but not on the hero, arrival, pool or night scenes | Medium | Yes |
| 5 | Text contrast failed in more places than Stage 3 reported, mostly while one scene changes into the next: 91 weak or failing readings out of 1,557. Some of those were moving water misread as text, before the measurement was improved | Medium | Yes |
| 6 | Film photographs, their descriptions and their camera settings were spread over about ten files | Medium, for later work | Yes |
| 7 | Anything typed before the script loaded was wiped | Low | Yes |
| 8 | The film's clock could be mistaken for opening hours | Low | Yes |

Issue 1 needs an unlucky moment, and the page tells visitors the form is not connected. It was corrected when Stage 3.1 was published.

## 3. Fixes applied

**Form**
- It can no longer submit by itself, with or without scripts.
- Early typing is kept.
- Without JavaScript, the Send button and other controls that could not work are not shown.

**Contrast**
- *Pool headline:* the stone edge behind it is now in shade, its reflection starts lower, and it appears once the glare has passed.
- *Arrival menu:* haze thins the hills behind it as the camera tilts.
- *Clock line:* the water darkens at the bottom edge, and the labels have a tight shadow.
- *Between scenes:* the passing shadow stays light behind the menu, and label colours change closer to the change in light.
- Small shadows were strengthened elsewhere. No panels or boxes were added.

**Content**
- Security topics now ask rather than state, for example "Whether it is used here, and what it covers."
- The approved headline "The night is looked after." is kept in the content file. It appears only when all four security topics are confirmed. Until then the page says "And after *dark*?" **This is a wording change for you to approve.**
- The footer says the film's times are not opening hours.

**Photographs**
- Every photographic scene now says "Stand-in photographs, not the actual property."
- One new file, `src/content/film.ts`, holds each film picture in four separate parts: photograph, light mask, landmarks and framing.
- All 32 recorded camera positions were identical before and after the move.
- The still pictures were recaptured with the new lighting.

**Without JavaScript**, visitors now get the designed still version.

## 4. Review results

### Property content

The facts are in **`src/content/property.ts`**. Wording is in `src/content/stay.ts`.

All 19 open facts have no value and show a dashed "To be confirmed". No address, phone number, hours, prices, room counts or guarantees appear anywhere. "One Light" is described on the page as a working title. Pool, campfire and parking are named because they were in the original brief, with their details unconfirmed.

### Replacing photographs

| Check | Result |
|---|---|
| Stand-ins identified | Yes, in every photographic scene, on every gallery picture and in the footer |
| References centralised | Yes: `content/film.ts` and `content/gallery.ts`. The first hero picture is also named in `index.html`, so keep its file name |
| Replacement without rewriting components | **Rehearsed** in a throwaway copy. A different arrival picture, mask and crop, a new gallery picture and confirmed security facts all appeared by changing three content files |
| Crop, mask and framing independent | Yes |

A new picture still needs its own light mask, made by hand, and fresh still captures.

### Enquiry form

Validates required fields, explains each problem, says "Not sent", and says it is not connected. Nothing is sent or stored. The browser keeps one small note that the opening has been seen, with no guest details in it.

## 5. Tests performed

On the local production build, in Chrome on a Windows laptop.

| Test | Result |
|---|---|
| Production build and type check | Pass |
| Layout at 375, 768 and 1440 px: overflow, clipping, overlaps, 44 px targets, console errors | 12 of 12 |
| Layout at 360, 1024, 1920 and 2560 px | Pass |
| Sideways phone, 844 × 390 | Pass, apart from one false alarm on a sentence hidden there on purpose |
| Behaviour: Stage 2 interactions, menu, viewer and keys, form, labels, fallbacks | 56 of 56 |
| Pressing Send before the script loads, and without JavaScript | No request made; typing kept |
| Reduced motion at three widths | Pass. No 3D code downloaded |
| No WebGL, lost graphics, failed photographs | Pass |
| Accessibility audit (axe, WCAG 2.2 AA) | No problems in the page sections, the form with errors, or the still version. It flags contrast on film scenes because it cannot see the canvas |
| Contrast, measured behind each letter | See below |

**Contrast.** Each text was compared with the pixels directly behind its letters, including its own shadow, at 41 points including the changes between scenes. A pass means at least 95% of the letter meets the target: 4.5 to 1, or 3 to 1 for large text.

| Width | Result |
|---|---|
| 375 px | 492 of 492 |
| 768 px | 502 of 502 |
| 1440 px | 648 of 648 |
| Still version, all widths | 384 of 385. The exception is a caption passing under the menu |

This method counts text shadows as part of the background. A checker that ignores shadows will report lower figures.

**Speed.** The laptop was heavily loaded during this stage, so frame rates are not comparable with Stage 3. Measured in turn, the live site and this build ran at the same speed, scene for scene. Page JavaScript is 126 KB (limit 130) and 3D code 251 KB (limit 260). On a simulated slow phone, main content appeared in 1.3 to 1.6 seconds. The slowest interaction was 152 ms in one run and 224 ms in another, against a target of 200.

**Not tested:** physical phones or tablets, Safari, Firefox, and real screen readers.

## 6. Outstanding risks

1. Text over moving light can dip briefly between the points measured.
2. Speed on real phones is unknown.
3. New photographs change what is behind the text, so contrast must be measured again.
4. The form needs a receiving service, server checks, spam protection and a privacy notice before it can be connected.
5. The GitHub repository and the preview site are public.

## 7. Needs approval

**From you**
- [x] Commit and publish Stage 3.1
- [x] The interim headline "And after *dark*?" and the new security wording
- [x] The permanent stand-in label on the film scenes

**From Praveen**
- [ ] Everything in [CLIENT_INFORMATION_CHECKLIST.md](CLIENT_INFORMATION_CHECKLIST.md)
- [ ] Security facts and the approved headline, in writing
