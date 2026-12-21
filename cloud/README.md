# Serverpod Cloud

From the website root, run npm ci and npm run build. Copy the contents of
dist into a fresh cloud/assets directory. Only put public files there.
Without a configured Web3Forms key, Contribute links to the team email.

From cloud, run dart pub get and dart analyze. Preview the upload with
scloud deploy aryankaul-hackverse --wet-run --show-files. Check that assets
includes site.js, the images and all four index.html files. Publish with
scloud deploy aryankaul-hackverse. Verify the homepage, docs, releases and
contribution links at https://aryankaul-hackverse.serverpod.space/.
