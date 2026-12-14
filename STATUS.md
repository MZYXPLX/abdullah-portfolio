# Status

Last updated: 14 December 2026

Keep this page short and true. Only the PM edits it; workers log their work in `SESSIONS.md`.

## Where we are

- **Phase:** building. The page shell and type system are on `main`.
- **Current milestone:** M1 Page and type system, built and merged, exit check not fully met. Next: M2 Work grid and motion.
- **Scope:** one static marketing site whose job is to turn a visiting client into an enquiry. Details in `CLAUDE.md`.

## Current task

| Task | Branch | Prompt issued | State |
|---|---|---|---|
| Repo scaffold and records | `main` | 14 Dec 2026 | accepted |
| Collect owner content | `main` | 14 Dec 2026 | accepted |
| M1 page and type system | `m1-page-and-type` | 14 Dec 2026 | accepted, merged in #1 |

States: prompted, in review, accepted, rejected.

## Done

- 14 Dec 2026: repo created, brief and records written, content form filled in from the owner's records.
- 14 Dec 2026: four decisions confirmed by the owner (D4, D6, D7, D8). CRT-88 retired, its repository made private.
- 14 Dec 2026: M1 merged in #1. `index.html`, `styles.css`, `main.js`. Archivo and IBM Plex Mono, tokens carried over from CRT-88, all text pairings pass WCAG AAA.

## Next

1. The owner opens the page on his own phone and in Safari. That is the part of the M1 exit check no one here can run.
2. Start M2 on branch `m2-work-grid-and-motion`.

## Known issues

- **M1 exit check part met.** Verified at 390px, 768px and 1440px in Chrome, Edge, and Playwright's Firefox and WebKit. Real Safari, a released Firefox and a real phone are untested. WebKit on Windows is the same engine as Safari, not the same browser.
- **Hero on a phone held sideways** is taller than the screen, so the email needs a short scroll. Acceptable for now; revisit in M2.

## Risks

- **Screenshot permission.** D8 lets the clients be named. It does not let their screens be shown. Projects 2 and 3 need Open Paws' agreement before any screenshot goes on the page.
- **The USD 28,000 figure.** Published as "the client reports". How Vivid Ads works the figure out is still unconfirmed, and a client who checks will ask.
- **Placeholders reaching production.** Twelve amber placeholders are on the page by design. The M3 exit check must fail while any remains.

## Blocked on the owner

The full form is in `CONTENT.md`. Settled items are listed at the top of it. What is left:

- A screenshot for projects 2 and 3, with Open Paws' permission, into `assets/work/`.
- Project 2: which parts he built, the tech used, and whether it can be linked.
- How he works with a client, how fast he replies, remote or on site, projects at once, work he turns down.
- Whether WebSockets and Playwright belong in the stack.
- Domain, host, privacy policy and terms, before launch.
