#!/usr/bin/env bash
# وضعیت زندهٔ آیتم‌های TODO — «انجام شد» را از کد می‌سنجد، نه از حافظه.
# استفاده:  bash script/todo-status.sh /path/to/MP
set -uo pipefail

MP="${1:-/tmp/mp}"
S="$MP/mp-app/studio"
ok=0; no=0
chk() { # chk "برچسب" شرط
  if eval "$2" >/dev/null 2>&1; then
    printf "  ✅ %s\n" "$1"; ok=$((ok+1))
  else
    printf "  ❌ %s\n" "$1"; no=$((no+1))
  fi
}

echo "═══ P0 — دروغ‌های من ═══"
chk "P0-1  G 3 جعلی رفع شده (KeyG هست یا hint حذف شده)" \
    '! grep -q "hint: \`G" '"$S"'/src/audit/AuditMuscleMap.tsx || grep -rq "KeyG" '"$S"'/src'
chk "P0-2  MuscleMap اعداد فارسی" \
    'grep -q "toLocaleString(\"fa-IR\")" '"$S"'/src/components/muscle-map/MuscleMap.tsx'
chk "P0-3  OTP دلیل لاتین بودن مستند شده" \
    'grep -q "ارقام لاتین عمداً لاتین\|کد پیامکی ۶ رقمی" '"$S"'/src/components/muscle-map/OtpInput.tsx'
chk "P0-4  audit.html حذف شده" \
    '[ ! -f '"$S"'/audit.html ]'

echo "═══ P1 — چهار کار با اثر ═══"
chk "P1-1  Electron CSP" \
    'grep -q "Content-Security-Policy" '$MP'/mp-app/studio/electron/main.cjs'
chk "P1-2a vitest-axe نصب" \
    'grep -q "vitest-axe" '"$S"'/package.json'
chk "P1-2b color2k نصب" \
    'grep -q "color2k" '"$S"'/package.json'
chk "P1-3  normalizeFa در lib/" \
    'grep -rq "export function normalizeFa" '"$S"'/src/lib/'
chk "P1-4  style-dictionary نصب" \
    'grep -rq "style-dictionary" '$MP'/mp-app/studio/package.json '$MP'/package.json 2>/dev/null'

echo "═══ P2 — متوسط ═══"
chk "P2-1  MuscleMap در Members.tsx" \
    'grep -q "MuscleMap" '"$S"'/src/pages/Members.tsx'
chk "P2-2  OtpInput در PhoneChangeDialog" \
    'grep -q "OtpInput" '"$S"'/src/components/PhoneChangeDialog.tsx'
chk "P2-3  bundle visualizer" \
    'grep -q "visualizer" '"$S"'/package.json'
chk "P2-4  container-queries" \
    'grep -q "container-queries" '"$S"'/package.json'

echo "═══ بلاکر ═══"
chk "B-1   push به MP کار می‌کند" \
    'git -C '$MP' push --dry-run origin HEAD:arena/3c08bfbd-mp 2>/dev/null'

echo
echo "── جمع: $ok انجام‌شده · $no باقی‌مانده ──"
[ "$no" -eq 0 ] && exit 0 || exit 1
