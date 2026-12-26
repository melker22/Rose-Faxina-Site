#!/usr/bin/env bash
# Stops the deploy if uploading public/.htaccess would erase a rule that exists
# only on the server (cPanel writes PHP or redirect rules into that file).
#
# Our rules sit between the BEGIN/END rosefaxina-site markers and may change
# freely. Whatever the server has outside them must be identical, in the same
# order, to what public/.htaccess has outside them. Comments do not count.
#
#   check-remote-htaccess.sh                    download over FTPS and compare;
#                                               needs FTP_HOST, FTP_USERNAME, FTP_PASSWORD
#   check-remote-htaccess.sh --compare <file>   compare a local copy (tests)
set -euo pipefail

ours="$(dirname "$0")/../public/.htaccess"

outside_markers() {
  sed -e 's/\r$//' -e 's/^[[:space:]]*//; s/[[:space:]]*$//' "$1" |
    awk '/^# BEGIN rosefaxina-site/ {skip = 1; next}
         /^# END rosefaxina-site/   {skip = 0; next}
         !skip && NF && !/^#/'
}

compare() {
  # An unclosed section would hide everything after it.
  local file
  for file in "$ours" "$1"; do
    if [ "$(grep -c '^# BEGIN rosefaxina-site' "$file")" != "$(grep -c '^# END rosefaxina-site' "$file")" ]; then
      echo "::error::Unbalanced rosefaxina-site markers in $file."
      return 1
    fi
  done
  local foreign
  foreign=$(outside_markers "$1")
  if [ -n "$foreign" ] && [ "$foreign" != "$(outside_markers "$ours")" ]; then
    echo "::error::public_html/.htaccess has rules that are not in public/.htaccess." \
      "Download it in cPanel and copy them, unchanged, outside the rosefaxina-site markers."
    return 1
  fi
  echo "The server .htaccess has no rule that would be lost."
}

if [ "${1:-}" = --compare ]; then
  compare "${2:?file to compare}"
  exit
fi

: "${FTP_HOST:?}" "${FTP_USERNAME:?}" "${FTP_PASSWORD:?}"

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
  0) compare "$remote" ;;
  *)
    echo "::error::Could not read .htaccess over FTPS (curl exit $status)."
    exit 1
    ;;
esac
