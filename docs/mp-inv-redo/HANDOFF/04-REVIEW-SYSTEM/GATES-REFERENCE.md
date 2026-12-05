# 🚦 GATES REFERENCE — ۱۸ گیت، دستور واقعی، آستانه

> هر گیت: **دستور** · **آستانه** · **وضعیت فعلی** · **اگر شکست خورد چه کن**

---

## لایه ۱ — درستی کد

### L1-1 · تایپ

```bash
cd /tmp/mp/mp-app/studio && npx tsc -b
```

| | |
|---|---|
| **آستانه** | خروجی خالی، exit 0 |
| **فعلی** | ✅ ۰ خطا |
| **نسخه** | TypeScript 5.6.3 |
| **زمان** | ~۱۰ ثانیه |

**اگر شکست خورد:**
```bash
npx tsc -b --pretty false        # خطای خوانا
npx tsc --noEmit                  # بدون build info
```

**شکست‌های رایج:**
```
TS6133: 'X' is declared but never read    → متغیر بی‌استفاده
TS2322: Type 'X' is not assignable...     → معمولاً optional
TS18046: 'X' is of type 'unknown'         → type guard لازم
```

---

### L1-2 · لینت

```bash
cd /tmp/mp/mp-app/studio && npx eslint .
```

| | |
|---|---|
| **آستانه** | `0 problems` |
| **فعلی** | ✅ ۰ خطا ۰ هشدار |
| **نسخه** | ESLint 9.39.5 + jsx-a11y 6.10.2 |
| **زمان** | ~۱۵ ثانیه |

**⚠️ چرا ۰ هشدار مهم است:** هشدارها انباشته می‌شوند. ۵۰ هشدار یعنی کسی دیگر نگاه نمی‌کند.

---

### L1-3 · چرخهٔ import

```bash
npx eslint . --rule '{"import/no-cycle": "error"}'
```

| | |
|---|---|
| **آستانه** | ۰ چرخه |
| **فعلی** | ⬜ اجرا نشده (`import` plugin نصب نیست) |

**چرا:** چرخهٔ import = خطای runtime که TypeScript نمی‌گیرد.

---

### L1-4 · CSS

```bash
npx stylelint "**/*.css" --config-basedir=.
```

| | |
|---|---|
| **آستانه** | ۰ خطا |
| **فعلی** | ⬜ (P2) |
| **ابزار** | stylelint ★۱۱٬۵۶۸ MIT (از audit ۵۵ پروژه) |

---

## لایه ۲ — رفتار

### L2-1 · تست واحد

```bash
cd /tmp/mp/mp-app/studio && npx vitest run --reporter=dot
```

| | |
|---|---|
| **آستانه** | ۰ failed |
| **فعلی** | ✅ 598 passed · 15 skipped · 0 failed |
| **نسخه** | Vitest 3.2.7 |
| **زمان** | ~۴۵ ثانیه |

**⚠️ `skipped` را نادیده نگیر.** ۱۵ تست skip‌شده یعنی ۱۵ چیز تست‌نشده.
ببین کدام‌ها هستند:

```bash
npx vitest run --reporter=verbose 2>&1 | grep -i "skip" | head -20
```

**اگر بیش از ۱۲۰ ثانیه شد:**
```bash
npx vitest run tests/muscleMap.test.tsx        # یک فایل
npx vitest run --shard=1/2                     # نصف
```

---

### L2-2 · پوشش

```bash
npx vitest run --coverage
```

| | |
|---|---|
| **آستانه** | ≥ ۷۰٪ استاندارد |
| **فعلی** | ❓ **ناشناخته — هیچ‌وقت اندازه‌گیری نشده** |

**این یک GAP واقعی است.** اولین کاری که بیلدر باید بکند:

```bash
npx vitest run --coverage 2>&1 | tail -30
# عدد را در STATE ثبت کن
```

**⚠️ اگر `@vitest/coverage-v8` نصب نیست:**
```bash
npm i -D @vitest/coverage-v8    # MIT، ثبت کن
```

---

### L2-3 · تست منفی

**دستی — هیچ ابزاری نیست.**

```
برای هر فیچر جدید، حداقل یک تست منفی:
  - ورودی نامعتبر → نباید crash کند
  - دسترسی نداشته → نباید رد شود
  - دادهٔ خالی → باید empty state نشان دهد
```

---

### L2-4 · رگرسیون توکن

```bash
npx vitest run tests/design-tokens.test.ts
```

| | |
|---|---|
| **آستانه** | pass |
| **فعلی** | ✅ |

**این تست چه می‌کند:** مطمئن می‌شود `shared/design-tokens.json` با `tailwind.config.js` و `mpTheme` هم‌خوان است. اگر یکی را عوض کنی و دیگری نه → این تست می‌گیرد.

---

## لایه ۳ — دسترسی‌پذیری

### L3-1 · axe خودکار

```bash
npm i -D vitest-axe
npx vitest run tests/a11y.test.tsx
```

| | |
|---|---|
| **آستانه** | ۰ violation severity `serious` یا بالاتر |
| **فعلی** | ⬜ (P1-2) |
| **ابزار** | axe-core ★۷٬۹۵۷ MPL-2.0 · vitest-axe MIT |

**⚠️ هشدار مهم (از TODO P1-2):**
```
axe-core ممکن است صدها warning بدهد که از قبل بودند.
اول اجرا کن، بشمار، بعد تصمیم بگیر — نه اینکه همه را یک‌جا «fix» کنی.
```

**روش درست:**
```bash
# ۱. اجرا کن، بشمار
npx vitest run tests/a11y.test.tsx 2>&1 | grep -c "violation"

# ۲. اگر > ۲۰ → یک baseline درست کن که فقط new violation را بگیرد
# ۳. بعد یکی‌یکی fix کن
```

---

### L3-2 · کنتراست

**ابزار:** `tokens.html` (خرم ساخته شد) — محاسبهٔ WCAG در مرورگر

```bash
cd /tmp/mp/mp-app/studio && npx vite --host 0.0.0.0 --port 5189
# → http://localhost:5189/tokens.html
```

| | |
|---|---|
| **آستانه** | متن معمولی ≥ ۴٫۵ · متن بزرگ ≥ ۳٫۰ |
| **فعلی** | ✅ ۹ رنگ AA یا بهتر |

**اندازه‌گیری‌شده:**

```
primary      #00B86A   صفحه 7.38  کارت 6.81  AAA
primaryDark  #00995A   صفحه 5.22  کارت 4.82  AA ⚠️
primaryLight #34D399   صفحه 10.00 کارت 9.23  AAA
accent       #FFD700   صفحه 13.70 کارت 12.65 AAA
accentSoft   #FDE68A   صفحه 15.43 کارت 14.24 AAA
textPrimary  #F3F6F8   صفحه 17.71 کارت 16.34 AAA
textSecondary #9CA3AF  صفحه 7.57  کارت 6.99  AAA
danger       #F87171   صفحه 6.95  کارت 6.41  AA
warning      #FBBF24   صفحه 11.51 کارت 10.63 AAA
info         #38BDF8   صفحه 8.97  کارت 8.28  AAA
```

---

### L3-3 · کیبورد

**دستی — ابزار خودکار محدود است.**

```
□ Tab از اول تا آخر همه‌چیز را می‌گیرد
□ focus ring دیده می‌شود (2px solid)
□ Esc مودال را می‌بندد
□ مودال focus trap دارد
□ Enter فرم را می‌فرستد
□ Arrow در لیست‌ها کار می‌کند
```

**خودکارسازی جزئی:**
```js
// در CDP
[...document.querySelectorAll('button, a, input, select, textarea, [tabindex]')]
  .filter(el => el.tabIndex < 0 && !el.disabled).length   // باید ۰ باشد
```

---

### L3-4 · کاهش حرکت

```bash
grep -rn "prefers-reduced-motion" src/ | wc -l
```

| | |
|---|---|
| **آستانه** | ≥ ۱ در هر فایل انیمیشن‌دار |
| **فعلی** | ⬜ |

**الگوی درست (از نوا):**
```css
@media (prefers-reduced-motion: reduce) {
  *, :after, :before {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }
  .reveal { opacity: 1; transform: none; filter: none; }
}
```

---

## لایه ۴ — بصری

### L4-1 · BackstopJS

```bash
cd /tmp/mp/mp-app/studio
npx backstop init
# backstop.json: scenarios[].url = "http://localhost:5189/tokens.html"
npx backstop test
```

| | |
|---|---|
| **آستانه** | ۰ diff بیشتر از `misMatchThreshold` |
| **فعلی** | ⬜ (P7-4) |
| **ابزار** | BackstopJS ★۷٬۲۰۶ MIT |

**⚠️ نیاز به Chromium:** BackstopJS خودش Playwright می‌خواهد. اگر blocked شد:
```bash
# جایگزین: اسکریپت خودم با CDP
node /tmp/fullshot.mjs "http://localhost:5189/tokens.html" out.png 1440
# مقایسهٔ بایت‌به‌بایت با baseline
```

---

### L4-2 · RTL

```bash
grep -rn "left:\|right:\|marginLeft\|marginRight\|paddingLeft\|paddingRight" src/ | wc -l
```

| | |
|---|---|
| **آستانه** | ۰ (فقط logical: `insetInlineStart`, `marginInlineStart`) |
| **فعلی** | ✅ (بررسی‌شده) |

---

### L4-3 · ریسپانسیو

**اندازه‌گیری‌شده با CDP:**

```json
{ "viewport": 1440, "sidebar": 272, "mainW": 1158, "headerH": 64 }
```

| | |
|---|---|
| **آستانه** | بدون سرریز افقی در ۳۲۰/۷۶۸/۱۴۴۰ |
| **فعلی** | ✅ |

**روش:**
```js
// CDP
document.documentElement.scrollWidth > document.documentElement.clientWidth
// باید false باشد
```

---

## لایه ۵ — تولید

### L5-1 · بیلد

```bash
cd /tmp/mp/mp-app/studio && npx vite build
```

| | |
|---|---|
| **آستانه** | exit 0 |
| **فعلی** | ✅ |
| **زمان** | ~۴۰ ثانیه |

---

### L5-2 · اندازهٔ باندل

```bash
du -h dist/assets/*.js | sort -h
```

| | |
|---|---|
| **آستانه** | < ۱٬۵۰۰ KB کل |
| **فعلی** | ~۱٬۲۶۰ KB (بعد از manualChunks) |

**چانک‌ها:**
```
vendor-antd    ← antd + icons + cssinjs
vendor-dates   ← react-multi-date-picker
vendor-charts  ← recharts
vendor-motion  ← framer-motion
```

---

### L5-3 · CSP

```js
// در Electron DevTools
// Network → Response Headers → content-security-policy
```

| | |
|---|---|
| **آستانه** | موجود |
| **فعلی** | 🔴 **۰ — وجود ندارد** |

**مقدار پیشنهادی (TODO P1-1):**
```
default-src 'self';
script-src 'self';
style-src 'self' 'unsafe-inline';   ← antd cssinjs لازم دارد
img-src 'self' data:;
font-src 'self';
connect-src 'self'
```

**⚠️ `UNSAFE-INLINE` برای style لازم است.** اگر antd شکست، این را نگه دار ولی `script-src` را سخت کن.

---

## 📋 اسکریپت اجرای همه

```bash
#!/usr/bin/env bash
# docs/mp-inv-redo/HANDOFF/04-REVIEW-SYSTEM/run-gates.sh
set -uo pipefail
cd "$(dirname "$0")/../../../../../tmp/mp/mp-app/studio" 2>/dev/null || cd /tmp/mp/mp-app/studio

pass=0; fail=0
run() {
  local name="$1"; shift
  if "$@" >/tmp/gate.log 2>&1; then
    echo "✅ $name"; pass=$((pass+1))
  else
    echo "❌ $name  (آخرین خط: $(tail -1 /tmp/gate.log))"; fail=$((fail+1))
  fi
}

run "L1-1 tsc"     npx tsc -b
run "L1-2 eslint"  npx eslint .
run "L2-1 vitest"  npx vitest run --reporter=dot
run "L5-1 build"   npx vite build

echo "───────────────"
echo "pass=$pass fail=$fail"
[ "$fail" -eq 0 ] || exit 1
```


---

## لایهٔ ۶ — ضد-اسلپ (Hallmark sloplint)

**منبع:** `nutlope/hallmark` (MIT) · **نصب:** `git clone --depth 1 https://github.com/nutlope/hallmark.git /tmp/hallmark`

### L6-1 · sloplint محصول

```bash
bash docs/mp-inv-redo/HANDOFF/04-REVIEW-SYSTEM/run-sloplint.sh
```

| | |
|---|---|
| **آستانه** | ۰ FAIL در `components/` و `pages/` |
| **فعلی** | 🔴 **۷۰** (components 48 · pages 22) |
| **زمان** | ~۲ ثانیه |

**⚠️⚠️ هشدار بزرگ — عدد کل را نخوان:**
```
کل src = 424 FAIL   ← ۳۲۹ تای آن visual-concepts/ است (نمونهٔ طراحی)
                   ← ۲۰ تای آن audit/ است (صفحهٔ بازبینی)
                   ← عدد واقعی محصول = ۷۰
```

### L6-2 · بدون رنگ inline

```bash
grep -rn 'style={{[^}]*#[0-9a-fA-F]\{6\}' src/components src/pages | wc -l
```

| | |
|---|---|
| **آستانه** | ۰ |
| **فعلی** | 🟡 ۲۱ |

**چرا:** رنگ باید توکن باشد، نه hex. (همان P7-7)

### L6-3 · آیکون SVG، نه کاراکتر

```bash
grep -rn 'icon: "[^a-z]' src/ | wc -l
```

| | |
|---|---|
| **آستانه** | ۰ |
| **فعلی** | ✅ ۰ (بعد از اصلاح `Sidebar.tsx`) |

---

## ⚠️ ۳ جایی که sloplint اشتباه می‌کند

| gate | ادعا | واقعیت |
|---|---|---|
| **26a** | «هیچ `:focus-visible` نیست» | ❌ **مثبت کاذب** — `.focus-ring` در `index.css:79` هست |
| **19** | «dash `—` در متن ممنوع» | 🟡 **سلیقهٔ غربی** — در فارسی رایج است |
| **63** | «middle-dot `·` ممنوع» | 🟡 همان |

**قانون:** هر یافتهٔ ابزار را **خودت تأیید کن**، بعد اصلاح.

---

## 📊 نتیجهٔ واقعی اولین اجرا

| یافته | حکم |
|---|---|
| ۱۲ آیکون با کاراکتر متنی در `Sidebar.tsx` | ✅ **باگ واقعی — اصلاح شد** |
| کارت در کارت (`Sidebar.tsx:133`) | ✅ واقعی |
| ۲۱ رنگ hard-code در inline style | ✅ واقعی |
| `#fff` خالص در ۲ جا | ✅ واقعی |
| ۷ emoji به‌جای آیکون | ✅ واقعی |
| `dash` و `middle-dot` | 🟡 سلیقه‌ای |
| `:focus-visible` | ❌ مثبت کاذب |


---

## ♿ L7 — دسترسی‌پذیری خودکار (axe-core)

```bash
npx vitest run tests/axe-app.test.tsx tests/axe-gate.test.tsx tests/volumeMeterA11y.test.tsx
```

| | |
|---|---|
| **آستانه** | ۰ نقض WCAG 2.1 A/AA |
| **بسته** | `axe-core@4.14.1` (MPL-2.0) · `vitest-axe@0.1.0` (MIT) |
| **dependency** | axe-core: **۰** |

### ⚠️⚠️ دو تله که تست را **دروغگو** می‌کند

**تلهٔ ۱ — صفحهٔ خالی = ۰ نقض**

```
PROBE[dashboard] len=0 h=0 btn=0 tbl=0
✗ 13 tests "passed"     ← همه خالی بودند!
```

**هر گیت a11y باید اول طول متن را بسنجد:**

```tsx
const len = (container.textContent || "").trim().length;
expect(len, "صفحه خالی رندر شد — stub ناقص است").toBeGreaterThan(300);
const r = await axe(container, OPTS);
expect(r.violations).toEqual([]);
```

**تلهٔ ۲ — راه‌اندازی اشتباه**

| حدس | واقعیت |
|---|---|
| مسیر `/dashboard` | ❌ — `/staff/<page>` |
| توکن در `localStorage` | ❌ — `sessionStorage`، کلید `mp_token` |

### محدودیت مستند

**jsdom رنگ محاسبه‌شده ندارد** → `color-contrast` خاموش است.
برای کنتراست باید Chromium واقعی اجرا شود (`/tmp/axe-real2.mjs` به‌عنوان الگو).

---

## 🛡️ L8 — resist crash (شبکهٔ امن)

```bash
grep -c "ErrorBoundary" src/App.tsx        # باید ≥ ۲
grep -rn "console\." src/ | wc -l         # باید ۰ (G28)
```

| | |
|---|---|
| **آستانه** | هر `<Page />` داخل `ErrorBoundary` |
| **فعلی** | ✅ staff + member هر دو |

**چرا:** ۸۹ نقطهٔ `.map()` روی دادهٔ شبکه و صفر اعتبارسنجی runtime.
TypeScript در runtime وجود ندارد.
