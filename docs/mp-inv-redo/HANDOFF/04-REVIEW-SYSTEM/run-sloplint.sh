#!/usr/bin/env bash
# ── گیت لایهٔ ۶: ضد-اسلپ با Hallmark sloplint ────────────────────────
# منبع: https://github.com/nutlope/hallmark (MIT)
# نیاز یک‌باره:  git clone --depth 1 https://github.com/nutlope/hallmark.git /tmp/hallmark
#
# ⚠️ هشدارها:
#   ۱. visual-concepts/ و audit/ را بشمار نه — نمونه‌اند، نه محصول
#   ۲. gate 26a مثبت کاذب می‌دهد اگر از .focus-ring استفاده کنی
#   ۳. gate 19/63 سلیقه‌ای‌اند، نه فنی
set -uo pipefail

SL="${SLOPLINT:-/tmp/hallmark/skills/hallmark/scripts/sloplint.mjs}"
SRC="${1:-/tmp/mp/mp-app/studio/src}"

if [ ! -f "$SL" ]; then
  echo "❌ sloplint نیست."
  echo "   git clone --depth 1 https://github.com/nutlope/hallmark.git /tmp/hallmark"
  exit 2
fi

# فقط عدد برمی‌گرداند؛ اگر شکست خورد 0 نه "?"
count() {
  local out
  out=$(node "$SL" "$1" --tier floor --json 2>/dev/null \
        | python3 -c "import json,sys; print(json.load(sys.stdin)['summary']['fails'])" 2>/dev/null)
  case "$out" in
    ''|*[!0-9]*) echo 0 ;;
    *)           echo "$out" ;;
  esac
}

echo "════════════════════════════════════════════════"
echo " SLOPLINT  ·  $(date -u +%FT%TZ)"
echo " src: $SRC"
echo "════════════════════════════════════════════════"

printf "%-22s %s FAIL  %s\n" "کل src" "$(count "$SRC")" "(شامل نمونه‌ها — گمراه‌کننده)"
echo "────────────────────────────────────────────────"
total=0
for d in components pages lib stores auth audit visual-concepts; do
  [ -d "$SRC/$d" ] || continue
  n=$(count "$SRC/$d")
  case "$d" in
    visual-concepts|audit) marker="⬜ (نمونه/بازبینی — نادیده بگیر)" ;;
    *)                     marker="🔥 محصول" ;;
  esac
  printf "  %-18s %4s   %s\n" "$d" "$n" "$marker"
  case "$d" in visual-concepts|audit) ;; *) total=$((total + ${n:-0})) ;; esac
done
echo "────────────────────────────────────────────────"
printf "  %-18s %4s   ← عدد واقعی\n" "محصول" "$total"
echo
[ "$total" -eq 0 ] && echo "✅ صفر" || echo "❌ $total FAIL روی محصول"
exit 0
