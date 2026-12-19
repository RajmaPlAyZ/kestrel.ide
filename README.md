# Kestrel Web

Publish the entire dist folder to a static host. On AWS Amplify, `amplify.jsonc` rewrites `/docs`, `/releases` and `/contribute` to their `.html` files, so URLs have no extension. Locally, use `npm start` for the same paths; the build also emits `dist/docs/index.html`, `dist/releases/index.html` and `dist/contribute/index.html` so any static server resolves `/docs`, `/releases` and `/contribute`. No server API, analytics or runtime CDN is needed. Downloads and repository links go to GitHub.

## Build

Use Node 22+ and npm. Run `npm ci`, then `npm run build`. For a local server, `npm start` also needs Python on PATH and serves http://127.0.0.1:4173.

## Publishing a release

1. Publish a release in RajmaPlAyZ/Kestrel on GitHub. Attach the Windows installer ending in `-setup.exe`, the portable EXE, checksums and notices. Use a plain first paragraph for the summary and mark test builds as prereleases.
2. Deploy the website (push to Git, or redeploy in Amplify). The Amplify build runs `npm run sync`, which fetches public releases from GitHub and rebuilds pages, so the homepage download/release list points at the latest installer.
3. `data/releases.json` is a committed snapshot used as a fallback when the GitHub API is unavailable during build. Run `npm run sync` locally if you want to refresh and commit that snapshot.

Note: a new release in `RajmaPlAyZ/Kestrel` updates this site on the next website build/deploy. If you want it to update without a website push, add an Amplify webhook/scheduled rebuild or a small GitHub Action that triggers a deploy when a release is published.

## Editing

Edit data/docs.json for the guide. Each array starts with its heading. Prefix command blocks with a dollar sign. Keep linked headings in sync with the anchors in build.cjs. Edit data/guide.json for topic groups and sections. Numeric IDs reference entries in docs.json. Edit src.jsx for the landing page, Docs.jsx for documentation, motion.js for animation and build.cjs for shared markup and releases. The SolidJS bundle is built by Vite. Use style.css and extra.css for styles. Run npm run build after edits. The hero terminal and Changes snippets are illustrative examples.

Run `npm test` after building. Tests use Edge on Windows or Playwright Chromium elsewhere (install with `npx playwright install chromium`). They generate local screenshots ignored by Git.


