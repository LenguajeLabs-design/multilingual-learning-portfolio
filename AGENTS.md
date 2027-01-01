# Portfolio design and content rules

This site presents Federico Orozco as “EAL Specialist · Learning Designer.” Use that label consistently. Summary: “I design practical tools, teacher learning, and family resources, many of them AI-powered, that help schools serve multilingual learners.”

## Visual system

- Use Charcoal & Burgundy: charcoal `#17181C`, white `#FFFFFF`, silver `#C3C5CC`, and burgundy `#7B1E3A`. Keep burgundy to small accents on light surfaces; use silver as the accent on charcoal bands.
- Do not reintroduce beige, ivory, brown, brass, or green, or use bright blue, neon accents, gradients, glassmorphism, or unrelated decorative palettes.
- Use one self-hosted family, Schibsted Grotesk: 700 for headings, 400 to 650 for everything else, no italics. Fonts and their licenses live in public/fonts. Inter stays there only for the standalone EALTube page.
- The site must not look like a generic AI-made page. Do not bring back a serif headline with an italic burgundy line, small spaced-out capital labels, or a numbered circle diagram. Labels are plain sentence case.
- Do not add another font family without an explicit design decision.
- Prefer thin rules, generous whitespace, calm surfaces, and clear hierarchy over dense cards or ornamental effects.

## Positioning

- Lead with EAL expertise, learning design, teacher development, family partnership, and evidence-informed practice.
- Primary audience: a school principal deciding whether to invite Federico to interview. Keep the page order: hero (one statement, who Federico is, and a shelf of real work), proof strip, brand values, experience/credentials, point of view, work, approach (with the planning workflow), classroom resources, speaking and workshops, research/capstone, about, contact band, footer. Leadership-focus evidence lives in the project rows and the experience timeline.
- Federico’s brand values are Collaborate, Innovate, Elevate, in that order. The three rings beside them come from his LinkedIn banner: two silver, one burgundy, decorative only, with no numbers or labels. Back each value with work the page already shows, never a general claim.
- Do not state that Federico is job-seeking or available unless he confirms it.
- Keep proof lines (evidence, dates, outcomes) readable: at least ~13px and charcoal, not muted footnote text.
- The CV link only requests the CV by email; do not add logic that publishes a CV file automatically.
- Use one shared .container for gutters and maximum width. Remove section numbers rather than showing an incomplete sequence.
- The hero shelf (`shelf` in src/main.tsx) shows only real, usable work with its own cover or screenshot (say so when something is in beta). Keep the hero buttons and the top of the shelf in the first desktop viewport.
- Present apps and tools as leadership case studies and evidence of systems thinking—not as a software marketplace.
- Do not invent metrics, titles, degrees, awards, testimonials, clients, or outcomes.
- Keep credentials accurate: Harvard courses must say “Professional Education” and must not be presented as degrees. Keep the shield beside that course group only.
- Leave testimonials and unverified project evidence disabled with TODO comments until supplied.
- Use the confirmed contact address hello@federicoorozco.co, centralized in contactEmail for all contact links and structured metadata.
- The contact form (src/contact-form.tsx) asks only for name, email, organization (optional) and a note. With an empty `accessKey` it opens a filled-in email; with a Web3Forms key it delivers to the inbox. Never put what a visitor typed in a web address on this site, and always keep the plain email address beside the form.
- Keep the full CV private and available on request; do not restore a résumé PDF under public/. The site may show the approved professional timeline and credentials.
- Leave dates off the degrees and the pre-teaching career. Keep dates on teaching roles.
- Use the user-confirmed figures: 16+ years in language education (not 17), an estimated 10,000+ elementary students taught in residential English programs (always labeled as an estimate), and 150+ Korean English teachers trained.

## Project display

- Preserve the real project names, logos, links, and status labels.
- Use the Leadership Case Studies pattern for the app directory: logo, project name, status, audience, leadership contribution, and primary action.
- Teacher introductions and other supporting PDFs belong as secondary downloads inside the matching case-study row.
- Keep primary project links and document downloads as separate actions.
- Do not touch the separate Scaffold repository when updating this portfolio.

## Interaction and accessibility

- Keep navigation direct and predictable; do not use scroll hijacking or transitions that delay reading.
- Make buttons and links visibly distinguishable with sufficient contrast and clear labels.
- Keep motion subtle and optional. It lives in src/motion.css and src/motion.ts, plays once or follows the scroll, never hides content on the first screen, and is off for reduced motion and print.
- Maintain keyboard access, focus states, useful alt text, reduced-motion support, and responsive layouts.
- Open project links reliably in the current tab unless there is a deliberate reason to use another tab.

## Search and structured data

- The home page is prerendered at build time. Anything that depends on the date, the window, or storage must run in an effect, or the browser's version won't match the HTML.
- Structured data (src/structured-data.ts) may only state what the page itself states: no ratings, endorsements, or usage claims. Shared projects list Federico as a contributor.
- Keep /appearances/ in step with the sessions list in src/main.tsx. List only confirmed appearances, and link to the organizer’s page.
- /readme_file/ is built from README.md and starter.md in public/readme_file/ and scripts/readme-page/page.template.html. Edit those, then run `python3 scripts/readme-page/build.py`; never edit its index.html by hand. The guided first visit (scripts/readme-page/guide.html, opened at #guide) keeps what teachers type in their browser tab only: never send it, or put it in the address. Keep its samples labeled as samples. It speaks in Federico’s voice: he approves those words, and it must not claim classroom events he has not confirmed. Its worked example uses a real unit topic with sample class details, lesson and reflection; keep the sentence that says so until Federico confirms what was taught. Name no school or student in it.
- Keep the wording of /ai-eal-planning-workflow/ and its PDF in step.

## Before publishing

- Run `npm run build`.
- Check the local preview at desktop and mobile widths.
- Verify every project link and downloadable PDF.
- Check that new copy remains leadership-oriented and factually supportable.
- Do not deploy automatically unless the user explicitly asks for deployment.
