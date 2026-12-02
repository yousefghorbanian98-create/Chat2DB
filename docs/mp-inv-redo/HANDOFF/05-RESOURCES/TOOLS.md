# 🧰 TOOLS — هر ابزار، لایسنس، حکم

> **قاعده:** قبل از نصب هر ابزاری، **این جدول را بخوان**.
> اگر «حکم» `❌` است، نصبش نکن — حتی اگر ستاره‌اش زیاد باشد.

---

## ✅ نصب‌شده و در حال استفاده

| ابزار | نسخه | لایسنس | ستاره | کاربرد |
|---|---|---|---|---|
| React | 18.3.1 | MIT | — | فریم‌ورک |
| antd | 5.29.3 | MIT | — | کامپوننت |
| Tailwind CSS | 3.4.19 | MIT | — | استایل |
| Vite | 5.4.21 | MIT | — | باندلر |
| TypeScript | 5.6.3 | Apache-2.0 | — | تایپ |
| Vitest | 3.2.7 | MIT | — | تست |
| Testing Library | 16.0.1 | MIT | — | تست |
| jsdom | 25.0.1 | MIT | — | DOM مجازی |
| ESLint | 9.39.5 | MIT | — | لینت |
| `eslint-plugin-jsx-a11y` | 6.10.2 | MIT | ۳٬۶۳۳ | دسترسی در لینت |
| framer-motion | 11.11.0 | MIT | — | انیمیشن |
| recharts | 2.13.0 | MIT | — | نمودار |
| zustand | 5.0.0 | MIT | — | state |
| `react-multi-date-picker` | 4.5.2 | MIT | ۹۹۶ | تاریخ شمسی |
| `@fontsource-variable/vazirmatn` | 5.1.0 | OFL-1.1 | ۳٬۳۵۴ | فونت |

---

## 🎯 توصیه‌شده — نصب کن (به‌ترتیب اولویت)

### ۱. `vitest-axe` — دسترسی‌پذیری خودکار

```bash
npm i -D vitest-axe
# MIT · بر پایهٔ axe-core ★7,957 MPL-2.0
```

| | |
|---|---|
| **چرا** | کنتراست و ARIA را خودکار می‌سنجد |
| **کجا** | `tests/a11y.test.tsx` |
| **هزینه** | ۳۰ خط کد |
| **TODO** | P1-2 |

**⚠️ اول اجرا کن، بشمار، بعد fix.**
**⚠️ `axe-core` MPL-2.0 است — در `package.json` بنویس.**

---

### ۲. `color2k` — ترکیب رنگ شفاف

```bash
npm i color2k
# MIT · ★633
```

| | |
|---|---|
| **چرا** | `rgba(0,184,106,0.18)` را روی `#0B0F14` ترکیب کن → `borderSolid` |
| **کجا** | `shared/design-tokens.json` → یک فیلد `borderSolid` |
| **TODO** | P7-7 |

```js
import { parseToRgba, rgba } from 'color2k';
const solid = rgba('#0B0F14', parseToRgba('rgba(0,184,106,0.18)'));
// → #062E1F
```

---

### ۳. `BackstopJS` — رگرسیون بصری

```bash
npx backstop init
# MIT · ★7,206
```

| | |
|---|---|
| **چرا** | بعد از هر تغییر توکن، یک عکس مقایسه می‌گیرد |
| **کجا** | `tokens.html` + `audit.html` |
| **TODO** | P7-4 |
| **⚠️** | Playwright/Chromium می‌خواهد. اگر blocked → اسکریپت CDP خودم |

---

### ۴. `stylelint` — CSS

```bash
npm i -D stylelint stylelint-config-standard
# MIT · ★11,568
```

---

### ۵. `rollup-plugin-visualizer` — اندازهٔ باندل

```bash
npm i -D rollup-plugin-visualizer
# MIT
```

| | |
|---|---|
| **چرا** | می‌بینی کدام کتابخانه ۴۰۰KB است |
| **TODO** | P2-3 |

---

### ۶. `@tailwindcss/container-queries`

```bash
npm i -D @tailwindcss/container-queries
# MIT
```

| | |
|---|---|
| **TODO** | P2-4 |

---

### ۷. `style-dictionary` — یک منبع، دو خروجی

```bash
npm i -D style-dictionary
# Apache-2.0 · ★4,911
```

| | |
|---|---|
| **چرا** | `shared/design-tokens.json` → `theme.dart` خودکار |
| **الان** | `client/theme.dart:7` **دستی کپی شده** |
| **TODO** | P1-4 · `OWNER_DECISION` |

---

## ⚠️ استفاده کن، ولی با احتیاط

| ابزار | لایسنس | چرا احتیاط |
|---|---|---|
| `pa11y` ★4,608 | **LGPL-3.0** | در bundle MP نگذار — فقط CLI |
| `formatjs` ★14,760 | **ندارد** | `Intl` کافی است، نیاز نیست |
| `weblate` ★6,197 | **GPL** | تک‌زبانه، نیاز نیست |
| `morluto/rea` ★486,927 | MIT | **ستاره‌اش farmed است** (۲۶۸:۱) — فقط برای «این چطور کار می‌کند» |

---

## ❌ نصب نکن

| ابزار | چرا |
|---|---|
| `shadcn/ui` ★129,768 | MP روی antd است — دو فریم‌ورک |
| `daisyUI` ★43,075 | همان |
| `react-spring` ★29,364 | framer-motion هست |
| `lottie-web` ★32,771 | حجم زیاد، برای MP لازم نیست |
| `anime.js` ★75,412 | برای MP overkill |
| `lighthouse` ★31,273 | Electron لازم دارد |
| `screenshot-to-code` | **کلید API پولی می‌خواهد** |
| Airflow/Dagster/Kestra/Prefect/Temporal/Argo/Windmill/Node-RED/Activepieces/Automatisch | **کاملاً بی‌ربط** — orchestration داده‌اند، نه فرانت |
| `@electron/security-warnings` / `hardened-electron` / `electron-csp` | **وجود ندارند** |
| `a11y-lens` / `magnacoda` / `AInspector` / `Grundtone` / `crunk` / `cSPY` / `jaga` | **وجود ندارند** (۷ از ۲۰ نام قبلی) |
| `grig` / `Sightline` / `uCss` | **مرده** |

---

## 🛠️ ابزارهای محیطی (بدون نصب)

### Chromium headless

```bash
LD_LIBRARY_PATH=/tmp/chlibs /tmp/chromium \
  --headless --no-sandbox --disable-gpu \
  --remote-debugging-port=9222 \
  --user-data-dir=/tmp/cprof
```

| | |
|---|---|
| **نسخه** | `HeadlessChrome/158.0.8127.0` |
| **منبع** | NSPR از سورس کامپایل شد (`libnspr4.so` پیدا نشد) |

**⚠️ این recipe را حفظ کن.** بازسازی‌اش ۲ ساعت است.

### `dembrandt` — استخراج توکن

```bash
cd /tmp/demtest
BROWSER_CDP_ENDPOINT=http://127.0.0.1:9222 \
  npx dembrandt <url> --dark-mode \
  --json-only --save-output --dtcg --tailwind --design-md \
  --screenshot out.png
```

| | |
|---|---|
| **نسخه** | 0.43.0 · MIT |
| **خروجی** | ۴ فایل + عکس، در یک اجرا |
| **کلید** | **صفر** |

**⚠️ `--json` وجود ندارد. `--json-only` درست است.**

### `breakinggood`

```bash
npx breakinggood <url> --capture-only     # صفر کلید: screenshot + DOM + API
npx breakinggood <url> --no-ai             # فقط heuristic
```

**⚠️ `--provider ollama` vision ندارد.** فقط `--capture-only` یا `--no-ai` صادقانه است.

---

## 📋 چک‌لیست قبل از نصب

```
□ در این جدول هست؟
□ حکمش ✅ است؟
□ لایسنسش با MP سازگار است؟ (MIT/Apache ✅ · GPL ❌ در bundle)
□ نسخه‌اش را ثبت کردم؟
□ آیا MP از قبل معادلش را دارد؟ (grep کن!)
□ آیا با فریم‌ورک دوم تعارض دارد؟
```
