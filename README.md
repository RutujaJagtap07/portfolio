# Portfolio

Personal portfolio site built with Angular (standalone component, signals, built-in control flow).

## Run it

Needs Node.js 20.19 or newer (22 recommended).

```bash
nvm use 22
npm start
```

Then open http://localhost:4200

## Change the content

All text on the site is in `src/app/profile.data.ts`. Edit that file and save.
The resume files for the download buttons are in `public/resume/`.

## Build for hosting

```bash
npm run build
```

The finished site is in `dist/portfolio/browser`. Upload that folder to Netlify, Vercel or GitHub Pages.
For GitHub Pages under a repository name, build with `npx ng build --base-href /<repository-name>/`.
