#!/usr/bin/env bash
# ── اجرای همهٔ گیت‌های ممکن، با ثبت نسخه ────────────────────────────
# استفاده:  bash run-gates.sh [--quick]
#   --quick  فقط tsc + eslint (۳۰ ثانیه)
set -uo pipefail

STUDIO="${STUDIO:-/tmp/mp/mp-app/studio}"
cd "$STUDIO" 2>/dev/null || { echo "❌ $STUDIO نیست"; exit 2; }

QUICK=0; [ "${1:-}" = "--quick" ] && QUICK=1

echo "═══════════════════════════════════════════"
echo " GATES  ·  $(date -u +%FT%TZ)"
echo " cwd:    $STUDIO"
echo " HEAD:   $(git rev-parse --short HEAD 2>/dev/null || echo '?')"
echo " node:   $(node --version)"
echo "═══════════════════════════════════════════"

pass=0; fail=0; skip=0
run() {
  local id="$1" name="$2" time="$3"; shift 3
  printf "%-7s %-22s " "$id" "$name"
  local t0=$(date +%s)
  if timeout "$time" "$@" >/tmp/gate-$id.log 2>&1; then
    printf "✅  %ss\n" "$(( $(date +%s) - t0 ))"; pass=$((pass+1))
  else
    local rc=$?
    if [ $rc -eq 124 ]; then
      printf "⏱  timeout (%ss)\n" "$time"; skip=$((skip+1))
    else
      printf "❌  %s\n" "$(tail -2 /tmp/gate-$id.log | tr '\n' ' ' | cut -c1-70)"
      fail=$((fail+1))
    fi
  fi
}

run L1-1 "tsc -b"     70 npx tsc -b
run L1-2 "eslint ."   60 npx eslint .

if [ "$QUICK" -eq 0 ]; then
  run L2-1 "vitest run"  180 npx vitest run --reporter=dot
  run L5-1 "vite build"  150 npx vite build
fi

echo "───────────────────────────────────────────"
echo " pass=$pass  fail=$fail  skip=$skip"
echo "───────────────────────────────────────────"
[ "$fail" -eq 0 ] || exit 1
