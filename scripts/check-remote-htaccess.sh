#!/usr/bin/env bash
# Stops the deploy if public_html has a .htaccess that this repository did not
# write (cPanel can create one with PHP or redirect rules). Uploading ours would
# silently erase it.
#
# Needs FTP_HOST, FTP_USERNAME and FTP_PASSWORD in the environment.
set -euo pipefail

: "${FTP_HOST:?}" "${FTP_USERNAME:?}" "${FTP_PASSWORD:?}"

marker='# rosefaxina-site: managed'
remote=$(mktemp)
trap 'rm -f "$remote"' EXIT

# Escape for a quoted string in a curl config file.
credentials="${FTP_USERNAME}:${FTP_PASSWORD}"
credentials=${credentials//\\/\\\\}
credentials=${credentials//\"/\\\"}

status=0
printf 'user = "%s"\n' "$credentials" |
  curl --config - --silent --show-error --ssl-reqd --max-time 60 \
    --output "$remote" "ftp://${FTP_HOST}/.htaccess" || status=$?

case $status in
  78) echo "No .htaccess on the server yet." ;;
  0)
    if grep -qF "$marker" "$remote"; then
      echo "The server .htaccess is managed by this repository."
    else
      echo "::error::public_html/.htaccess exists and was not written by this repository." \
        "Download it in cPanel, merge the rules into public/.htaccess, then delete it on the server."
      exit 1
    fi
    ;;
  *)
    echo "::error::Could not read .htaccess over FTPS (curl exit $status)."
    exit 1
    ;;
esac
