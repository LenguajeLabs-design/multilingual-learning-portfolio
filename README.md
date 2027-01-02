# Federico Orozco — portfolio

EAL Specialist · Learning Designer.

I design practical tools, teacher learning, and family resources, many of them AI-powered, that help schools serve multilingual learners.

## Local review

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 4182
```

Build with `npm run build`. The current revision is on `codex/portfolio-feedback`; changes to this branch do not deploy GitHub Pages.

## Structure

The page contains a hero, proof strip, point of view, five project rows, leadership evidence, capstone, approach, experience and credentials, About/contact, and footer.

- `src/main.tsx`: approved copy, project links, experience, course data, and the centralized contact email.
- `src/structured-data.ts`: the machine-readable identity and project list for search engines.
- `scripts/prerender.mjs`: writes the finished home page into `dist/index.html` during `npm run build`, so it can be read without JavaScript.
- `ai-eal-planning-workflow/index.html`: the web version of the planning workflow guide, styled by `src/guide.css`. Add new pages to `vite.config.ts` and `public/sitemap.xml`.
- `appearances/index.html`: the list of talks and appearances, linked from the home page’s Speaking section. Instructions for adding one are in the file.
- `ai-as-an-additional-language/index.html`: the landing page for the book, with the PDF, cover, share card and preview pages in `public/assets/resources/`.
- `public/ealtube/index.html`: EALTube, a standalone page served as is at `/ealtube/`, linked from the home page’s Research section. It holds two research questions: the home view (70 videos; the counts are quoted in posts and on the share image, so keep them in step) and `#planning-and-reflection`. Both video lists are at the top of its script. `ealtube-template.html` beside it is the blank version teachers download; carry design or code changes across to it.
- `src/styles.css`: shared containers, fonts, palette, typography, and component styling.
- `src/compact-ui.css`: tablet, mobile, and reduced-motion rules.
- `public/fonts/`: self-hosted Schibsted Grotesk (Inter is only for EALTube), with OFL licenses.
- `public/assets/resources/`: teacher introductions and the capstone.
- The full CV is kept outside this repository and offered by email on request; no résumé PDF is published.

Read [AGENTS.md](AGENTS.md) for ongoing design/content rules and [the revision review](docs/revision-review.md) for verification and outstanding content.

Historical design phases remain under `docs/` for reference; they are not current copy specifications.
