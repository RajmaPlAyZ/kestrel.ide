# Kestrel Web

Publish the entire dist folder to a static host. On AWS Amplify, `amplify.jsonc` rewrites `/docs`, `/releases` and `/contribute` to their `.html` files, so URLs have no extension. Locally, use `npm start` for the same paths; the build also emits `dist/docs/index.html`, `dist/releases/index.html` and `dist/contribute/index.html` so any static server resolves `/docs`, `/releases` and `/contribute`. No server API, analytics or runtime CDN is needed. Downloads and repository links go to GitHub.

## Build

Use Node 22+ and npm. Run `npm ci`, then `npm run build`. For a local server, `npm start` also needs Python on PATH and serves http://127.0.0.1:4173.

## Publishing a release

1. Publish a release in RajmaPlAyZ/Kestrel on GitHub. Attach the Windows installer ending in -setup.exe, the portable EXE, checksums and notices. Use a plain first paragraph for the summary and mark test builds as prereleases.
2. Run `npm run sync`. This refreshes data/releases.json from public releases and rebuilds all pages. The first stable release with an installer supplies the homepage download.
3. Review the archive, commit the updated data and publish dist again. Regular builds use the saved snapshot.

## Editing

Edit data/docs.json for the guide. Each array starts with its heading. Prefix command blocks with a dollar sign. Keep linked headings in sync with the anchors in build.cjs. Edit data/guide.json for topic groups and sections. Numeric IDs reference entries in docs.json. Edit src.jsx for the landing page, Docs.jsx for documentation, motion.js for animation and build.cjs for shared markup and releases. The SolidJS bundle is built by Vite. Use style.css and extra.css for styles. Run npm run build after edits. The hero terminal and Changes snippets are illustrative examples.

Run `npm test` after building. Tests use Edge on Windows or Playwright Chromium elsewhere (install with `npx playwright install chromium`). They generate local screenshots ignored by Git.


