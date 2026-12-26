#!/usr/bin/env bash
# Cases for check-remote-htaccess.sh. Exits 1 if any of them fails.
set -euo pipefail

here=$(cd "$(dirname "$0")" && pwd)
ours="$here/../public/.htaccess"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

# expect <pass|stop> <name>: the server file comes from stdin.
# It runs in a pipe (a subshell), so a failure is recorded in a file, not a variable.
expect() {
  cat > "$tmp/server"
  local got=pass
  "$here/check-remote-htaccess.sh" --compare "$tmp/server" > /dev/null || got=stop
  if [ "$got" = "$1" ]; then echo "ok   $2"; else echo "FAIL $2: expected $1, got $got"; touch "$tmp/failed"; fi
}

printf '# php -- BEGIN cPanel-generated handler, do not edit\n# php -- END cPanel-generated handler, do not edit\n' |
  expect pass "comments only (the real file on 2026-12-25)"
expect pass "same as ours" < "$ours"
sed '/^# BEGIN rosefaxina-site/a Header set X-Old-Rule 1' "$ours" | expect pass "older version of our rules"
{ cat "$ours"; echo 'Redirect 301 /a /b'; } | expect stop "rule added outside our section, no cPanel markers"
{ cat "$ours"; printf '# php -- BEGIN cPanel-generated handler\nAddHandler x .php\n'; } | expect stop "cPanel handler"
echo 'Require all denied' | expect stop "same text as one of ours, but site-wide"
{ sed '/^# END rosefaxina-site/d' "$ours"; echo 'Redirect 301 /a /b'; } | expect stop "section without its end"

[ ! -e "$tmp/failed" ]
