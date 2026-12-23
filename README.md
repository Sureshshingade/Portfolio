# Suresh Shingade — Systems Blueprint

An interactive portfolio built with React, Vite, Framer Motion and Three.js. The site presents software projects, engineering experience, technical skills, education and contact information.

## Local development

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

## Validation

```sh
npm run lint
node --test tests/*.test.js
npm run build
npm run preview
```

The production build is generated in `dist/`.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` validates and deploys the site on pushes to `main`. It can also be run manually from the Actions tab.

For the first deployment, select **GitHub Actions** as the publishing source under **Settings → Pages → Build and deployment**. The workflow uses the Pages base path automatically. The deployment URL appears in the workflow's deployment summary.

## Vercel

The project also supports Vercel with the Vite preset, `npm run build` as the build command and `dist` as the output directory. No backend or environment variables are required.

## Project structure

- `src/portfolio/content.js` contains portfolio content and navigation.
- `src/portfolio/BlueprintSections.jsx` renders the main sections.
- `src/portfolio/NightSky.jsx` and `OrbitalScene.jsx` provide the animated background and 3D scene.
- `src/portfolio/sound.js` manages the supplied background track, volume, mute and UI sounds.
- `public/audio/portfolio-ambient.mp3` is the background track.
- `public/resume12.docx` is the downloadable resume.
- `src/assets/projects/` contains project images.

Launch the portfolio to enable audio and visual playback. The header controls manage playback and volume. Use Ctrl+K, Cmd+K or / to open the command palette.
