#!/usr/bin/env bash
# Compila l'app (app/) e copia il sito pronto nella radice del repository,
# che GitHub Pages pubblica dal branch main.
set -euo pipefail
cd "$(dirname "$0")"
(cd app && npm run check:content && npm run build)
rm -rf assets icons index.html sw.js manifest.webmanifest
cp -r app/dist/. .
touch .nojekyll
echo "Sito aggiornato nella radice del repository."
