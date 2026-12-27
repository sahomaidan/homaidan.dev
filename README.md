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
| Links, CV, experience, skills | `src/lib/content.ts` |
| A project: its card and its page | its file in `src/projects/` |
| Home, about and contact pages | `src/app/` |
| Colours, type and spacing | the tokens at the top of `src/app/globals.css` |
| 3D covers | `public/covers/`, made with `covers/` |
| Skill card drawings | `src/components/art/` |
| Logo animation | `src/components/AnimatedLogo.tsx` and `src/app/logo.css` |
| Screenshots | `public/projects/` (keep the file names) |

## Add a project

1. Copy `src/projects/_template.ts`, name it after the project and fill it in.
2. Put its pictures in `public/projects/` and its cover in `public/covers/`.
3. Add it to the top of the list in `src/projects/index.ts`. The list is newest first. The Projects page shows all of them and the home page the first three (`HOME_PROJECTS`).
4. For a working prototype, copy a file in `src/projects/prototypes/`. List each screen, the areas that can be pressed and the notes for the tour. Positions are pixels of the screen picture. The pictures go in `public/prototypes/<project>/`.

Every project uses the same page: `src/components/CaseStudy.tsx`.

**Contact form:** messages go through Formspree. The address is `links.form` in `src/lib/content.ts`.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). In the repository settings, Pages must have **GitHub Actions** as its source.
