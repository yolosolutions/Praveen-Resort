# Stage 3.2: security verification and release readiness

**Date:** 29 December 2026
**State:** approved for publishing on 29 December 2026, after this audit was written. Everything below describes the site as the audit found it, when the fixes existed only in the local folder.

## Recommendation

**Ready for client content integration, once the Stage 3.2 changes are approved and published.**

- **The local build is ready.** Every check in this audit passes on it, apart from the limits in section 7.
- **The live site is not ready as it stands.** It is the Stage 3.1 version, which still has the faults marked "live" below.
- **The form is not ready to receive real enquiries.** It is not connected, and connecting it is separate work.

## 1. What was found

| # | Finding | Seriousness | Live now? | State |
|---|---|---|---|---|
| 1 | On old browsers, guest details can still reach the web address if the script fails to load, is slow or is off | High impact, rare | Yes | Fixed locally |
| 2 | Old versions of the site stay public at their own addresses. Two of them still have the original form leak | Medium | Yes | Setting changed locally. Takes effect when published |
| 3 | In the still version, page text slides behind the words of a see-through menu bar. At times the bar cannot be read | Medium | Yes | Fixed locally |
| 4 | The keyboard focus ring was invisible on some buttons | Medium | Yes | Fixed locally |
| 5 | Tabbing backwards could leave a form field or picture hidden under the menu bar | Medium | Yes | Fixed locally |
| 6 | Without JavaScript, "Enquire about dates", "See the evening" and the gallery buttons did nothing | Low | Yes | Fixed locally |
| 7 | The sun slider could take keyboard focus after it had faded from view | Low | Yes | Fixed locally |
| 8 | The browser saved the guest's free-text message on the device | Low | Yes | Fixed for Chrome. Edge still does it |
| 9 | A personal email address is visible in the public Git history | Low | Yes | Your decision, see section 3 |

**Two corrections to the Stage 3.1 audit**
- It said the form "can no longer submit by itself, with or without scripts". That was true only for browsers that support `method="dialog"`. Finding 1 is the gap.
- It described the 384 of 385 contrast result as one caption passing under the menu. The cause was wider: 37 to 48 pieces of text, depending on screen width, passed behind the bar.

## 2. Form privacy

### How it is protected now

1. `method="dialog"`: current browsers do nothing when the form submits by itself.
2. A page rule, `form-action 'none'`: the browser refuses to submit any form.
3. The fields have no `name`, so even a browser that ignored both rules would have nothing to send.
4. `submitEnquiry()` contains no network request. It returns "not connected".

The source contains no analytics, no cookies and no network calls. It stores one item, `arrived = 1` in session storage, which only records that the opening has been seen.

### Results

Fake guest details were typed into all seven fields. A test server recorded every request it received, so "nothing sent" was judged from the receiving end as well as in the browser. Each case also checked the address, cookies, local and session storage, IndexedDB, caches and browser history state.

| Case | Stage 3.1 (live) | Now (local) |
|---|---|---|
| JavaScript on: Send, and Enter in five fields | Pass | Pass, 6 of 6 |
| JavaScript off: Enter in five fields (Send is not shown) | Pass | Pass, 5 of 5 |
| Script blocked: Send, and Enter in five fields | Pass | Pass, 6 of 6 |
| Script delayed: Send, and Enter in two fields | Pass | Pass, 3 of 3. All typing kept when the script arrived, 3 of 3 |
| Enter at 14 moments while the script starts, on a slowed processor | Not run | No leak. 3 of the 14 landed before the form was ready |
| **Old browser**, script off, blocked or delayed | **Fail: name, phone, email and the rest went into the address** | Pass, 4 of 4 |

The old-browser case was **simulated** by replacing the form's method with one the browser does not recognise. That is how browsers without `method="dialog"` treat it. To our knowledge that means Safari before 15.4 and Firefox before 98. No real old browser was used.

### What the browser keeps

Tested in Chrome and Edge with throwaway profiles.

| Question | Result |
|---|---|
| After a refresh | Form is empty, with and without JavaScript |
| After leaving and pressing Back | Form is empty |
| Name, phone, email | Saved by the browser on the guest's own device, as autofill suggestions. This is normal browser behaviour and was left on, because accessibility rules require these fields to support it |
| Free-text message | Chrome no longer saves it. **Edge still saves it** in its own form history, although the page asks it not to. We found no page setting that stops this |

An accidental refresh therefore loses what the guest typed. That was already the case.

## 3. Repository and public files

All 4 commits and all 225 stored file versions were scanned, including files since deleted.

| Check | Result |
|---|---|
| API keys, tokens, private keys, passwords | None found |
| Environment files | None, now or in history. `.env*` and `.dev.vars*` are ignored |
| Client contact details, answers or plans | None. Only the first name "Praveen" appears, in the project name and four documents |
| Hidden data inside photographs (location, camera) | None found |
| Source maps | None built, none referenced, and the live site returns 404 for them |
| Project files on the live site (`.git`, configuration, source, documents) | All 404 |
| Unnecessary public files | None. Every published picture is used |
| Known faults in installed packages (`npm audit`) | 0 |
| Other branches, tags, releases, automated runs on GitHub | None |

The scan used our own patterns. No dedicated secret scanner was installed.

### Needs your decision

- **Old versions on Cloudflare.** Four versions answer at their own public addresses. `cc530427` and `d6bd791a` have the original form leak. They are marked `noindex`, and someone would need the address. `"preview_urls": false` has been added to `wrangler.jsonc`. It must be published to take effect, and the old addresses must then be checked.
- **Email in Git history.** All 4 commits carry a personal Gmail address as the author, visible to anyone. GitHub offers a private address for future commits. Removing it from past commits means rewriting history, which was not done.
- **Public repository.** The internal documents and the client checklist can be read by anyone. **Praveen's answers, contact details and building plans must not be added while it is public.** Making it private is the simplest protection. The live site does not depend on the repository being public.

## 4. Accessibility corrections

- **Menu bar in the still version.** It is clear at the very top, then turns solid as the page scrolls, matching the bar already used in the later sections. The animated version is unchanged.
- **Focus ring.** Buttons now have a white and charcoal ring that shows on any background.
- **Tabbing backwards.** Fields and pictures now stop clear of the bar.
- **Buttons that lead somewhere** are now real links, so they work without JavaScript. They look the same.
- **Gallery without JavaScript.** The pictures remain, and the enlarge buttons that could not work are no longer reachable.
- **Sun slider.** It leaves the Tab order once it has faded.

### Automated checks

| Check | Result |
|---|---|
| Contrast, still version: 8 sections, 6 positions each, 3 widths | **1,789 of 1,789** |
| Contrast, animated version: sample of 7 scenes at 375 and 1440 px | 212 of 212 |
| axe, WCAG 2.2 AA: gallery, information, enquiry, form with errors, still version, at 2 widths | 10 of 10, no violations |
| axe on the animated picture scenes | Flags contrast, because it cannot see the 3D canvas. The measurement above covers this |

Text hidden behind the solid bar is left out of the contrast count, because nobody can see it.

### Keyboard checks, with scripted key presses in a real browser

| Check | Result |
|---|---|
| Every Tab stop, forwards and backwards, both versions, 375 and 1440 px: on screen, not covered, visibly focused | 8 of 8 runs |
| Menu: opens with Enter, keeps focus inside, closes with Escape, returns focus, links move focus | Pass, both versions |
| Gallery: opens with Enter and Space, arrows move, focus stays inside, Escape and Close work, focus returns | Pass, both versions |
| Form: every field labelled, every error tied to its field, first problem focused, error clears when put right | Pass |
| Without JavaScript at 375, 768 and 1440 px: readable, reachable by keyboard, no dead controls | 9 of 9 |

### Manual testing with assistive technology

**None was done.** No person used a screen reader, voice control, switch device or screen magnifier. The browser's accessibility information was inspected, which shows what a screen reader is given but not how it sounds or feels.

## 5. Deployment comparison

| Question | Verified answer |
|---|---|
| Current commit | `559eb66`, the same locally and on GitHub |
| Current live version | `3015ef05-44de-406c-9a27-413ee1be903b`, published 28 December 2026 at 16:03 (UTC+5:30), serving 100% of visits |
| Is the live site the expected version? | **Yes.** All 80 public files are byte-for-byte identical to the Stage 3.1 build |
| Does the current local build match the live site? | **No, as expected.** 76 files are identical. The 4 that differ are the page, its stylesheet and two scripts, which carry the Stage 3.2 fixes |
| Uncommitted changes | 10 files changed, plus this report |

`wrangler deploy --dry-run` read the build and configuration without a reported error. It publishes nothing.

## 6. Other tests on the final local build

Chrome on a Windows laptop.

| Test | Result |
|---|---|
| Type check and production build | Pass |
| Behaviour: film interactions, menu, viewer, form, labels, fallbacks | 56 of 56 |
| Layout at 375, 768, 1440 px and a sideways phone: overlap, overflow, touch size, errors | 16 of 16 |
| Still version scrolled 4,980 times in 35 seconds | No crash |

The contrast tool's browser tab crashed several times on long runs. It crashed on the live build as well, and not in the scrolling test, so this points to the tool. The measurements were completed in short runs.

## 7. Remaining limitations

1. No physical phones or tablets, Safari, Firefox or real old browsers were tested.
2. No screen reader or other assistive technology was tested by a person.
3. Edge keeps the message text on the guest's device.
4. In browsers without scroll-linked animation, the still version's bar is solid from the start.
5. The animated version's contrast was sampled this time. The full measurement was made in Stage 3.1.
6. New photographs will need contrast measured again.
7. Before the form is connected it needs a receiving service, server-side checks, spam protection and a privacy notice.

## 8. Waiting for approval

- [x] Commit and publish Stage 3.2
- [ ] After publishing, confirm that the four old version addresses no longer open
- [ ] Decide whether the GitHub repository should be private
- [ ] Decide whether future commits should use a private email address
