# avadhutthorat.github.io

My portfolio, built with Next.js, React, TypeScript and Tailwind CSS, and exported as a static site.

## Run it

```bash
npm install
npm run dev
```

## Change the content

Jobs, projects, skills and links are in `src/data/site.ts`. To replace the resume, overwrite `public/avadhut-resume.pdf`.

## Test it

```bash
npx playwright install chromium   # first time only
npm run build
npm test
```

## Deploy it

Pushing to `main` runs the tests and then publishes the site (`.github/workflows/deploy.yml`). Built files are not committed.

This needs one repository setting: **Settings → Pages → Source → GitHub Actions**.
