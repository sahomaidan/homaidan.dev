# Sarah Homaidan, portfolio

Portfolio site: a home page, three case studies, an about page and a contact page.

Built with Next.js, React and TypeScript, exported as a static site. The styles are plain CSS with design tokens, and the illustrations and the animated logo are inline SVG.

## Run it

Needs Node.js 22.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the static site to out/
```

## Where things are

| To change | Open |
| --- | --- |
| Links, CV, project summaries, experience, skills | `src/lib/content.ts` |
| The text of a case study | `src/projects/` |
| Home, about and contact pages | `src/app/` |
| Colours, type and spacing | the tokens at the top of `src/app/globals.css` |
| Card illustrations | `src/components/art/` |
| Logo animation | `src/components/AnimatedLogo.tsx` and `src/app/logo.css` |
| Screenshots | `public/projects/` (keep the file names) |

**Portrait:** add `public/sarah.jpg` (or `.png`, `.webp`). It appears on the home and about pages; until then the `<H/>` mark is shown.

**Contact form:** it opens the visitor's email app with the message filled in. To send from the page instead, set `NEXT_PUBLIC_FORM_ENDPOINT` to a form service URL when building.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). In the repository settings, Pages must have **GitHub Actions** as its source.
