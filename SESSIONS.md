# Sessions

One entry per working session, newest first. Workers add theirs on their branch at the end of each session.

## 14 Dec 2026: M1 page and type system, worker

- **Did:** built `index.html`, `styles.css` and `main.js` (commit `283070a`), pull request from `m1-page-and-type`. Checked in Chrome, Edge, Playwright Firefox and Playwright WebKit: no horizontal scroll, no console errors.
- **Left:** real Safari, real Firefox and a real phone are untested. Placeholders stay until M3.
- **Stopped at:** branch `m1-page-and-type`, last code commit `283070a`, next step: PM review.
- **For the PM:** record problems are listed in the pull request.

## [date]: [task], [worker or PM]

- **Did:** [what was done, with the pull request].
- **Left:** [what is not done].
- **Stopped at:** branch `[branch]`, last commit `[hash]`, next step: [step].
- **For the PM:** [doc problems or decisions needed, if any].

## 15 December 2026, M2 work grid and motion

PM session, acting as its own worker after a worker session could not be started for this folder.

Added the motion layer: a pure CSS entry sequence for the hero, scroll reveals driven by `IntersectionObserver`, card hover and focus on the hairline only, a real reduced-motion branch, and a height-led type scale for short landscape viewports. `main.js` moved into the head and is no longer deferred, so nothing is hidden before the first paint and the page stays readable with JavaScript off.

Checked at 390, 768, 844 by 390, 1280 and 1440 in the Chromium browser pane over a local server. No horizontal scroll at any width, no console errors. Reduced motion and the JavaScript-off case were checked by applying each branch and reading the resulting computed styles. Safari and Firefox are still untested.

## 15 December 2026, the drivable map

PM session, acting as its own worker.

Built the portfolio as a top-down rally map in the design language of the owner's own game, Dustline Drift. New files: `index.html`, `drive.css`, `drive.js`. The editorial site moved to `plain.html`, `plain.css` and `plain.js` and is now the fallback, linked from the map's top bar.

The world is drawn once into an offscreen canvas; the car, tyre marks and dust are drawn on top each frame; a quarter-scale mask says where the road is, for the off-road penalty and for keeping the scenery off the tarmac. The whole scene renders at half resolution and is scaled up, which is where the chunky look comes from. No engine, no libraries.

Checked in Chromium at 1280 by 800 and 375 by 812. Drives, slides, lays tyre marks, opens all six stops by pulling up or pressing E, closes on Escape, no console errors, no horizontal scroll. Touch pads appear on a coarse pointer and the readouts move clear of them. Safari, Firefox, a real phone and a gamepad are untested.
