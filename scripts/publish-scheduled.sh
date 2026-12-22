#!/usr/bin/env bash
# Publish scheduled Mukhija Dental blog posts whose date has arrived.
# Reads scheduled/manifest.tsv: <YYYY-MM-DD>\t<slug>
set -euo pipefail
SITE_DIR="$(cd "$(dirname "$0")/.." && pwd)"; cd "$SITE_DIR"
MANIFEST="scheduled/manifest.tsv"; LOG="scheduled/publish.log"
TODAY="${TODAY:-$(date +%F)}"
log(){ echo "[$(date '+%F %T')] $*" | tee -a "$LOG"; }
[ -f "$MANIFEST" ] || { echo "no manifest"; exit 0; }
DUE=()
while IFS=$'\t' read -r pubdate slug; do
  [ -z "${pubdate:-}" ] && continue; [[ "$pubdate" == \#* ]] && continue
  [[ "$pubdate" > "$TODAY" ]] && { log "skip $slug (due $pubdate)"; continue; }
  [ -f "scheduled/entries/${pubdate}-${slug}.ts" ] || { log "warn: $slug due $pubdate but staged entry missing"; continue; }
  DUE+=("$pubdate|$slug")
done < "$MANIFEST"
[ ${#DUE[@]} -eq 0 ] && { log "nothing due on $TODAY"; exit 0; }
set -a; . /work/.env; set +a
for item in "${DUE[@]}"; do
  pubdate="${item%%|*}"; slug="${item#*|}"
  ENTRY="scheduled/entries/${pubdate}-${slug}.ts"
  grep -q "slug: \"$slug\"" src/data/blogs.ts && { log "already published: $slug"; mv "$ENTRY" "scheduled/entries/published-$(basename "$ENTRY")"; continue; }
  log "publishing $slug ($pubdate)"
  python3 - "$ENTRY" <<'PY'
import sys
entry=open(sys.argv[1]).read().rstrip('\n')
p='src/data/blogs.ts'; s=open(p).read()
anchor=s.index('\nexport function getBlogBySlug')
close=s.rindex('\n];',0,anchor)
s=s[:close]+'\n'+entry+s[close:]
open(p,'w').write(s)
PY
  mv "$ENTRY" "scheduled/entries/published-$(basename "$ENTRY")"
done
git add -A
git commit -m "chore: publish scheduled posts for $TODAY [agent]" || log "nothing to commit"
git push "https://x-access-token:${GITHUB_TOKEN}@github.com/team229/mukhijadental.git" master
npm run build
( cd /work && bash scripts/bunny/deploy.sh mukhijadentalclinic.com --purge )
for item in "${DUE[@]}"; do
  slug="${item#*|}"; log "live check $slug: $(curl -s -o /dev/null -w '%{http_code}' "https://www.mukhijadentalclinic.com/blog/${slug}/")"
done
grep -v -F -f <(for i in "${DUE[@]}"; do printf '%s\t%s\n' "${i%%|*}" "${i#*|}"; done) "$MANIFEST" > "${MANIFEST}.tmp" || true
mv "${MANIFEST}.tmp" "$MANIFEST"
log "done: ${#DUE[@]} post(s) published on $TODAY"
