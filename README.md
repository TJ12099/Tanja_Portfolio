# Tanja — UI/UX portfolio

A React portfolio. The landing page is at `/`. Each project card opens a case study at `/#/work/project-id`. Words for the landing page live in `src/data/site.js`. Case studies live in `src/data/caseStudies.js`.

## Run it locally

```bash
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

```bash
npm run build
npm run preview
```

`npm run build` writes the static site to `dist`.

## Edit the content

- Profile, focus notes, and project cards: `src/data/site.js`
- Case study text: `src/data/caseStudies.js`
- Colours: the `:root` block at the top of `src/styles.css`
- Project cover drawings: `src/components/ProjectArt.jsx`

Set `email` in `site.js` when you want an address on the contact panel. Leave it as `""` and the mail button stays hidden.

To add a project, copy an object in the `projects` array and a matching entry in `caseStudies`. The card opens the case study. `liveUrl` is the button inside that study. Routes use a hash (`/#/work/...`) so a GitHub Pages upload does not need a server rewrite.

## Push to GitHub

`node_modules` is gitignored. From this folder:

```bash
git init
git add .
git commit -m "Add the portfolio landing page"
git branch -M main
git remote add origin https://github.com/TJ12099/Tanja_Portfolio.git
git push -u origin main
```

If that repository already has a commit, pull (or merge) before the first push.

The Vite `base` is `./`, so the built files also work on GitHub Pages whether the site is served from a user domain or a project path like `/Tanja_Portfolio/`.
