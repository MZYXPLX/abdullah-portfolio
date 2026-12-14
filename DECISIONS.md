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

## D4 Fate of the CRT-88 site — confirmed, 14 Dec 2026

Retired. The repository at github.com/MZYXPLX/portfolio is made private. The code is kept, not deleted, and nothing on this site links to it.

*Why:* the owner chose one site with one message. The terminal site is memorable but makes a client work to reach an email address.

## D5 Contact method — default

A plain email link, no form.

*Why:* a form needs a third-party service and adds a failure mode. Revisit if the owner wants one.

## D6 Opening line — confirmed, 14 Dec 2026

> I build the systems a business runs on.
>
> AI-first, end to end, for founders and small teams who need one person to own the whole thing.

*Why:* the owner rejected "web apps" as too narrow for what he builds. The claim is wide, so the work grid has to carry it. The three shipped projects do.

## D7 Experience wording — confirmed, 14 Dec 2026

The page says "Four years building for the web". It does not claim four years of professional employment.

*Why:* the owner chose to state four years. React work goes back four years; paid professional work goes back to April 2024. This wording is true of the former and does not misstate the latter, which matters because any client who checks LinkedIn sees both.

## D8 Clients may be named — confirmed, 14 Dec 2026

Vivid Ads and Open Paws are named on the site. The USD 28,000 figure for Vivid Ads may be published.

*Why:* the owner confirmed both are fine. DHA remains describable but not showable, and the former Bubble client project is never named or shown.

## D9 No analytics, ever — default, 15 Dec 2026

The site carries no analytics, no advertising and no tracking pixel, and sets no cookie of its own.

*Why:* it makes the privacy policy short and true, and removes the need for a consent banner. The only third party the visitor's browser touches is Google Fonts. Revisit only if Abdullah actually wants visitor numbers, and prefer a host's own server-side counts over a script on the page.

## D10 Legal pages drafted in-house — default, 15 Dec 2026

`privacy.html` and `terms.html` are drafted by the PM, not by a lawyer.

*Why:* a site that invites enquiries needs both, and no page at all is worse than a plain honest one. Abdullah is responsible for what is published under his name and should read both before launch. Two placeholders remain by design: the host, and the governing law.
