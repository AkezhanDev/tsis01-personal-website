#!/bin/sh
# Builds the rest of the submission next to the PDFs:
#   submission/02_Source.zip  source of the tagged release (git archive)
#   submission/04_Demo.txt    public URL, final commit, credentials note, known limitations
# Usage: sh scripts/build-submission.sh v1.0
set -eu
TAG="${1:?usage: sh scripts/build-submission.sh <tag>}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/submission"
mkdir -p "$OUT"
cd "$ROOT"

COMMIT="$(git rev-parse "$TAG^{commit}")"
SHORT="$(git rev-parse --short "$TAG^{commit}")"

# 02_Source: the files of the release. The full history stays in the owner's private repository
# and its backup bundle; it is not sent.
TMP="$(mktemp -d)"
git archive --format=tar --prefix=02_Source/ "$TAG" | tar -x -C "$TMP"
cat > "$TMP/02_Source/HOW_TO_RUN.txt" <<EOF
Source of https://akezhan.page.gd, release $TAG, commit $COMMIT.

Run locally (Node.js 20 or newer):
  npm install
  npx playwright install chromium     (or use Google Chrome, the config uses channel "chrome")
  npm run serve                       http://localhost:4173
  npm test                            static checks and 27 browser tests

Development history: kept in the private development repository.
Licence: MIT (LICENSE). Diagram sources: docs/diagrams/*.mmd (Mermaid).
EOF
rm -f "$OUT/02_Source.zip"
(cd "$TMP" && zip -qr "$OUT/02_Source.zip" 02_Source)
rm -rf "$TMP"

cat > "$OUT/04_Demo.txt" <<EOF
Software Engineering - TSIS #01 - Amanzhol Akezhan

Public URL (HTTPS):  https://akezhan.page.gd
Release:             tag $TAG
Final commit:        $COMMIT ($SHORT), branch finish-tsis
Launch date:         2026-12-06 (Almaty)
Hosting:             InfinityFree, free subdomain
Source code (02_Source): https://github.com/AkezhanDev/tsis01-personal-website
                     (repository with the files of release $TAG). Gmail blocks e-mail archives
                     that contain JavaScript files, so the source is given as a repository link.

Test credentials:    none. The site has no login or accounts (excluded in T1), so there is nothing to sign in to.

What to try:
- Switch the language with Қазақша / Русский / English in the header; the choice is kept on other pages.
- Open About and Work and projects for education, subjects, achievements and projects.
- Contact: send the empty form to see the errors, then fill it in; it opens your own e-mail app.
- Open a wrong address, for example https://akezhan.page.gd/nothing, for the 404 page.
- Try a phone or a narrow window, and the dark theme of your system.

Known limitations:
- The free host shows a short JavaScript bot check to every new browser and sets its own cookie (__test). Clients without JavaScript (curl, some crawlers) do not reach the site.
- The host warns that DNS for a new subdomain can take up to 72 hours to reach every network; if the site does not open, try another network or later.
- The contact form has no server: it opens the visitor's e-mail app with a prepared message. Without an e-mail app, the address is shown as a link.
- Without JavaScript the site stays in English and the contact form does not work.
- Tested in Chrome, Firefox and WebKit on a computer and on one real phone (Google Pixel 7); no screen reader test.

No passwords or other secrets are included in this file or in the source archive.
EOF
ls -la "$OUT"
