#!/usr/bin/env bash
# ── ادغام دو تبار MP ────────────────────────────────────────────────
# تبار A: 557937f (نقشهٔ عضلات + OTP + پالت فرمان)  — فقط local
# تبار B: c98446a (MASTER-HANDOFF + sandbox + cross-spawn) — روی ریموت
#
# تست‌شده: merge تمیز بود، ۰ تداخل، tsc 0، eslint 0/0، 598 تست pass
set -euo pipefail

REPO="${1:-$PWD}"
cd "$REPO"

echo "═══ ۰. Preflight ═══"
git config user.email >/dev/null || { echo "❌ git user.email تنظیم نیست"; exit 1; }
git config --get remote.origin.fetch | grep -q 'refs/heads/\*' || \
  git config remote.origin.fetch "+refs/heads/*:refs/remotes/origin/*"
git fetch origin --prune
echo "HEAD فعلی: $(git rev-parse --short HEAD)"

echo
echo "═══ ۱. بکاپ ═══"
BK="/tmp/mp-backup-$(date +%Y%m%d-%H%M%S).tar.gz"
tar czf "$BK" mp-app/ docs/ 2>/dev/null || true
echo "✅ $BK ($(du -h "$BK" | cut -f1))"

echo
echo "═══ ۲. بررسی تبار B روی ریموت ═══"
B=$(git rev-parse origin/arena/3c08bfbd-mp)
echo "remote: $B — $(git log -1 --format=%s $B | head -c 50)"

echo
echo "═══ ۳. بررسی تبار A در دسترس ═══"
A=$(git rev-parse 557937f 2>/dev/null || echo "")
if [ -z "$A" ]; then
  echo "⚠️  557937f در این ریپو نیست."
  echo "    اگر patch داری:"
  echo "    git am /path/to/lineage-A.patch"
  echo "    git checkout -b merge-a"
  echo "    A=\$(git rev-parse HEAD)"
  exit 1
fi
echo "local:  $A — $(git log -1 --format=%s $A | head -c 50)"

echo
echo "═══ ۴. merge ═══"
git checkout arena/3c08bfbd-mp 2>/dev/null || git checkout -b arena/3c08bfbd-mp "$B"
git merge --no-edit "$A"
echo "✅ merge commit: $(git rev-parse --short HEAD)"

echo
echo "═══ ۵. تأیید محتوا ═══"
printf "  muscle-map:       %s فایل\n" "$(ls mp-app/studio/src/components/muscle-map/ 2>/dev/null | wc -l)"
printf "  MASTER-HANDOFF:   %s\n" "$(test -f docs/MuscleParadise/MASTER-HANDOFF.md && echo ✅ || echo ❌)"
printf "  sandbox:          %s فایل\n" "$(ls scripts/dev/sandbox/ 2>/dev/null | wc -l)"
printf "  cross-spawn:      %s\n" "$(grep -A1 '"node_modules/cross-spawn"' mp-app/studio/package-lock.json | grep version | head -1 | tr -d ' ,\"' | cut -d: -f2)"

echo
echo "═══ ۶. گیت‌ها ═══"
cd mp-app/studio
npx tsc -b && echo "  ✅ tsc 0"
npx eslint . && echo "  ✅ eslint 0/0"
echo "  ⏳ vitest (~۵ دقیقه)..."
npx vitest run --reporter=dot 2>&1 | tail -4
cd ../..

echo
echo "═══ ۷. push ═══"
echo "  git push origin arena/3c08bfbd-mp"
echo
echo "بعد از push: با این تأیید کن"
echo "  gh api repos/.../MP/commits/\$(git rev-parse HEAD) --jq '.sha[0:7]'"
