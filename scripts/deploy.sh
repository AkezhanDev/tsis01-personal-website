#!/bin/sh
# Upload the contents of site/ to htdocs/ on InfinityFree over FTP (TLS when the server offers it).
# The owner runs this in their own terminal. The FTP password is typed at the prompt,
# is never echoed, never stored and never passed on a command line (curl reads it from stdin).
#
#   FTP_USER=if0_xxxxxxxx sh scripts/deploy.sh                  all files (FTP_HOST defaults to ftpupload.net)
#   FTP_USER=if0_xxxxxxxx sh scripts/deploy.sh index.html ...   only the files named (paths inside site/)
set -eu

FTP_HOST="${FTP_HOST:-ftpupload.net}"
: "${FTP_USER:?set FTP_USER, for example FTP_USER=if0_12345678}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

# deploy gate: fails while the placeholder contact address is still in config.js
(cd "$ROOT" && node scripts/check.mjs --deploy)

printf 'FTP password for %s (input is hidden): ' "$FTP_USER"
stty -echo
IFS= read -r FTP_PASS
stty echo
printf '\n'

cd "$ROOT/site"
count=0
if [ "$#" -gt 0 ]; then files="$*"; else files=$(find . -type f ! -name '.DS_Store' | sed 's|^\./||' | sort); fi
for file in $files; do
  [ -f "$file" ] || { printf 'no such file in site/: %s\n' "$file"; exit 1; }
  printf 'user = "%s:%s"\n' "$FTP_USER" "$FTP_PASS" |
    curl --silent --show-error --fail --ssl --ftp-create-dirs --config - \
      --upload-file "$file" "ftp://$FTP_HOST/htdocs/$file"
  count=$((count + 1))
  printf 'uploaded %s\n' "$file"
done
FTP_PASS=''
printf 'Done: %s files uploaded to %s/htdocs/\n' "$count" "$FTP_HOST"
