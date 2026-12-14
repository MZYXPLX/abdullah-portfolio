# Decisions

Each entry is **confirmed** (the owner chose it) or **default** (a working assumption the PM made, to be confirmed before anything expensive rests on it).

## D1 Separate repository — confirmed, 14 Dec 2026

This site lives in its own repository, not alongside the CRT-88 terminal site.

*Why:* the owner asked for a new repo. The two sites are different products with different jobs.

## D2 Visual direction: type-led editorial in the terminal identity — confirmed, 14 Dec 2026

Structure follows the modern editorial developer portfolio: large wordmark, one positioning line, work grid with screenshots, named clients, availability, contact. The palette and type language come from the CRT-88 terminal identity.

*Why:* the owner delegated the choice of style and asked for it in his own style. Reviewed three awwwards winners. Two were showcases by people whose product is visual craft, and withheld information. The chosen archetype is the one built to get its owner hired.

## D3 Static site, no framework — default

Plain HTML, CSS and JavaScript in three files, no build step.

*Why:* nothing on the page needs a server or a framework. Revisit if a contact form or writing section is added.

## D4 Fate of the CRT-88 site — open

The site at github.com/MZYXPLX/portfolio is untouched and still published.

The PM recommends keeping it as a hidden easter egg linked quietly from this site, so the memorable thing survives without every client having to play a game to find an email address. The owner has not decided. Nothing in this repo depends on the answer yet.

## D5 Contact method — default

A plain email link, no form.

*Why:* a form needs a third-party service and adds a failure mode. Revisit if the owner wants one.
