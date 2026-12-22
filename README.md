# Mohamed Askar — Portfolio (Angular 22)

Senior Frontend Developer · AI Engineer · Forward Deployed. Live: https://askar-codes.vercel.app

## Stack
Angular 22 (standalone, zoneless + OnPush by default), signals, built-in control flow
(`@if`/`@for`/`@switch`/`@defer`), SCSS with CSS-variable tokens, static prerender with
incremental hydration. Node 22/24, TypeScript 6.

## Develop
```bash
npm install
npm start
npm run build   # prerenders to dist/askar-portfolio/browser
npm test
```

## Deploy (Vercel)
`vercel.json` sets framework `angular`, build `npm run build`, output
`dist/askar-portfolio/browser`, immutable cache headers for hashed assets.
Production stays on the previous static site until this branch merges.

### Merge-time asset moves (required)
Binary/legacy assets could not be moved by the migration tooling. Before/with merge:
```bash
git mv og-image.png public/og-image.png
git mv "Mohamed Askar.pdf" "public/Mohamed Askar.pdf"
git mv writing public/writing
git mv favicon.svg public/favicon.svg   # replaces the placeholder favicon
```
Then redeploy and verify `/og-image.png`, `/Mohamed%20Askar.pdf`, `/writing/`.
