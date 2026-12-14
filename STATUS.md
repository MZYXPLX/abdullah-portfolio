# Status

Last updated: 15 December 2026

Keep this page short and true. Only the PM edits it; workers log their work in `SESSIONS.md`.

## Where we are

- **Phase:** built. Everything that does not need the owner is done and on `main`.
- **Current milestone:** M3 Real content, blocked on the owner. M1 and M2 are built and merged; M4's groundwork is done.
- **Scope:** one static marketing site whose job is to turn a visiting client into an enquiry. Details in `CLAUDE.md`.

## Current task

| Task | Branch | Prompt issued | State |
|---|---|---|---|
| M1 page and type system | `m1-page-and-type` | 14 Dec 2026 | accepted, merged in #1 |
| M2 work grid and motion | `m2-work-grid-and-motion` | 15 Dec 2026 | accepted, merged in #2 |
| M4 launch assets | `m4-launch-assets` | 15 Dec 2026 | accepted, merged in #3 |

States: prompted, in review, accepted, rejected.

## Done

- 14 Dec 2026: repo, brief, records, content form. Four decisions confirmed by the owner (D4, D6, D7, D8). CRT-88 retired and its repository made private.
- 14 Dec 2026: M1 merged in #1. `index.html`, `styles.css`, `main.js`. Archivo and IBM Plex Mono, tokens from CRT-88, all text pairings pass WCAG AAA.
- 15 Dec 2026: M2 merged in #2. CSS entry sequence, scroll reveals, card hover and focus, a real reduced-motion branch, and a height-led type scale that fixes the landscape hero.
- 15 Dec 2026: M4 groundwork merged in #3. Favicon, social card and its source, privacy policy and terms, linked from the footer.

## Next

Nothing can move without the owner. In the order that unblocks the most:

1. Ask Open Paws for permission to show screens of both their projects, since that has a waiting time attached.
2. Fill in the remaining `TO FILL` lines in `CONTENT.md`. There are 15 placeholders on the site, listed below.
3. Open the site in Safari and on a phone. That is the one part of the M1 and M2 exit checks nobody here can run.
4. Choose a domain and a host.

## Known issues

- **Exit checks part met.** M1 and M2 are verified at 390, 768, 844 by 390, 1280 and 1440 in Chromium, with no horizontal scroll and no console errors. Reduced motion and the JavaScript-off case were verified by applying each branch and reading the computed styles. Real Safari, a released Firefox and a real phone are untested.
- **The social card is 800 by 420**, not 1200 by 630, because the review pane captures at most 800px wide. Same ratio, and it is on the launch checklist to regenerate.

## Risks

- **Screenshot permission.** D8 lets the clients be named. It does not let their screens be shown. Two cards have an empty image slot until Open Paws agrees.
- **The USD 28,000 figure.** Published as "the client reports". How Vivid Ads works it out is still unconfirmed, and a client who checks will ask.
- **Legal pages are not a lawyer's work.** See D10.

## Blocked on the owner

Fifteen placeholders are on the site, every one marked in amber. The full form is in `CONTENT.md`.

**Project 2, Greener By Default:** which parts he built, the tech used, whether it can be linked.
**Project 3:** anything the client said about its effect.
**Both:** a screenshot, with Open Paws' permission, into `assets/work/`.
**About:** how he works with a client, remote or on site, how many projects at once, work he turns down.
**Contact:** how fast he actually replies.
**Stack:** whether WebSockets and Playwright belong there.
**Legal:** the host and its log retention, and the governing law.
**Launch:** a domain and a host.
