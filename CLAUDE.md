# Brief

Personal site for Abdullah Fawad, freelance developer in Lahore, Pakistan, four years building for the web, working directly with the people who own the product. He builds AI-first systems end to end: database, API, automation and interface.

**The site's one job:** a potential client lands, understands what Abdullah builds, sees evidence he can build it, and makes contact.

Everything on the page is judged against that. A visitor who leaves impressed but unsure what he does is a failure.

## Audience

Founders and small teams hiring a developer. Not other developers, not recruiters, not designers. They are not reading for craft, they are deciding whether to trust someone with a budget.

## Direction

The front door is a drivable top-down rally map. The visitor spawns in a car and drives to six stops; each one opens a part of the portfolio on a rally plate. See D11.

The design language is carried over from Abdullah's own game, Dustline Drift: Saira Extra Condensed at 900 for display, Barlow Semi Condensed for reading, Silkscreen for small labels; ink #11131a against paper #f3f0e6, with hot #ff5a1f and sun #ffd23f carrying everything that matters; rally plates with rivets and flag bands; radius 2 to 4px, never round; tabular numerals, and numbers set large.

The opening line, fixed by decision D6:

> I build the systems a business runs on.
>
> AI-first, end to end, for founders and small teams who need one person to own the whole thing.

`plain.html` holds the same content as an ordinary page, linked from the map's top bar. The email is in that bar at all times. The map is never the only way to the work.

## Writing rules

- Plain words. Short sentences. Write as a working developer speaks.
- No em dashes. Use commas, colons or full stops.
- No marketing filler. Nothing is "empowering", "transforming" or "seamless".
- Say the specific thing. "I built the schema, the API and the admin interface" beats "end-to-end solutions".
- British spelling.

## Design rules

These are absolute. Check output against them before presenting anything.

- No purple gradients.
- No pill-shaped buttons.
- No emoji used as icons.
- No fake reviews, testimonials, metrics, stats or customer counters.
- No vague hero copy.
- No stock photography, and nothing AI-generated passed off as a real photo.
- No over-the-top scroll animations, no cursor trails or cursor effects.
- Real content only. Where content is missing, use a visibly marked placeholder, never invented client names or results.

## Build rules

- Static site, no framework, no build step unless a decision says otherwise.
- Separate `index.html`, `styles.css` and `main.js`. No inline style blocks or script blocks in the HTML.
- Fonts from Google Fonts or self-hosted. No other third-party requests.
- Must work in Safari and Firefox, not only Chrome. No experimental platform APIs.
- Must work at 390px wide. Test it, do not assume it.
- All motion disabled under `prefers-reduced-motion`.
- Keyboard reachable, with a visible focus state on every control.

## Worker rules

- Branch per task. Never commit to `main`, never merge.
- Wait for the step to be verified before starting the next one.
- Log the session in `SESSIONS.md` at the end of a session.
- Do not edit `STATUS.md`, `DECISIONS.md` or `MILESTONES.md`. Those belong to the PM. Flag problems with them in the pull request.
