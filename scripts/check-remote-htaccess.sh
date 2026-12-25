#!/usr/bin/env bash
# Stops the deploy if uploading public/.htaccess would erase a rule that exists
# only on the server (cPanel writes PHP or redirect rules into that file).
# Comments and blank lines do not count.
#
# Needs FTP_HOST, FTP_USERNAME and FTP_PASSWORD in the environment.
set -euo pipefail

: "${FTP_HOST:?}" "${FTP_USERNAME:?}" "${FTP_PASSWORD:?}"

marker='# rosefaxina-site: managed'
ours="$(dirname "$0")/../public/.htaccess"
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
    # In a file we wrote before, only the blocks cPanel added are foreign: our
    # own old rules may have changed since.
    if grep -qF "$marker" "$remote"; then
      foreign=$(sed -n '/BEGIN cPanel-generated/,/END cPanel-generated/p' "$remote")
    else
      foreign=$(cat "$remote")
    fi
    lost=0
    while IFS= read -r line; do
      line=$(sed 's/^[[:space:]]*//; s/[[:space:]]*$//' <<<"$line")
      case $line in '' | '#'*) continue ;; esac
      grep -qF -- "$line" "$ours" || lost=$((lost + 1))
    done <<<"$foreign"
    if [ "$lost" -gt 0 ]; then
      echo "::error::public_html/.htaccess has $lost rule(s) missing from public/.htaccess." \
        "Download it in cPanel and merge them into the repository before deploying."
      exit 1
    fi
    echo "The server .htaccess has no rule that would be lost."
    ;;
  *)
    echo "::error::Could not read .htaccess over FTPS (curl exit $status)."
    exit 1
    ;;
esac
