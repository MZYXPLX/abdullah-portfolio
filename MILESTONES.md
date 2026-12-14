# Milestones

A milestone is done only when its exit check passes. When it does, tick it and add the date, for example `- [x] **M0 Setup** (done 14 Dec 2026)`.

- [x] **M0 Setup** (done 14 Dec 2026): repository, brief, records, file scaffold.
  *Exit: the repo is on GitHub and a fresh session can pick the project up from the files alone.*

- [ ] **M1 Page and type system**: `index.html`, `styles.css`, `main.js`. Tokens, both typefaces, the type scale, the wordmark, the positioning line, section structure. Static, no motion yet.
  *Exit: the page reads correctly with no horizontal scroll at 390px, 768px and 1440px, in Chrome, Firefox and Safari.*

- [ ] **M2 Work grid and motion**: the project grid with image slots, the entry sequence, hover and scroll behaviour, the reduced-motion path.
  *Exit: the owner approves the look and the motion on his own machine and on his phone. Every effect is off under reduced motion.*

- [ ] **M3 Real content**: the owner's three projects, screenshots, bio, availability, contact details. Every placeholder gone.
  *Exit: no bracketed placeholder remains in `index.html`, `styles.css` or `main.js`.*

- [ ] **M4 Launch**: domain, favicon, Open Graph image, privacy policy, terms, hosting.
  *Exit: a stranger opens the public URL on a phone and can say what Abdullah builds and how to contact him within ten seconds.*

## Before launch

The drafted legal pages are the PM's words, not a lawyer's. Abdullah is responsible for what is published under his name and should read both before launch.

- [ ] Custom domain connected
- [ ] Open Graph image regenerated at 1200 by 630 from `tools/og-card.html`, and `og:image` made an absolute URL
- [x] Favicon added (`favicon.svg`, a phosphor prompt mark)
- [x] No "made with AI" or template credit anywhere
- [x] Privacy policy page drafted (`privacy.html`, one placeholder: the host)
- [x] Terms and conditions page drafted (`terms.html`, one placeholder: governing law)
- [ ] Real contact details, checked by sending a test email to the address on the page
- [ ] Checked in Safari and on a real phone, not only in a desktop Chrome window
