# 🔗 SOURCES — لینک‌های pin‌شده

> **قانون طلایی:** هرگز شورت‌لینک نزن. هر لینک به **SHA** یا **تگ** pin شود.

---

## 📦 Eminem.zip — منبع اصلی طراحی

### ✅ لینک درست (pin شده)

```
https://raw.githubusercontent.com/yousefghorbanian98-create/Chat2DB/9ba85d1b15f94da5c90b20d6b1026e590af0ea7e/Eminem.zip
```

| | |
|---|---|
| **SHA blob** | `9ba85d1b15f94da5c90b20d6b1026e590af0ea7e` |
| **حجم** | ۹٬۰۶۰٬۴۲۸ بایت |
| **کجاست** | ⚠️ **فقط روی `main`** — روی `arena/c1fb460b-chat2db` نیست |

### ❌ لینک غلط

```
https://github.com/.../main/Eminem.zip          ← روزی 404
https://github.com/.../blob/main/Eminem.zip     ← HTML برمی‌گرداند، نه فایل
```

### محتوای زیپ

```
u_Archive (2)/          ← «نوا» — داشبورد کامل، ۴۸ فایل، ۹۱۷KB
  index.html            ۱۳ صفحه HTML
  assets/css/app.css    ۷۶،۷۳۵ بایت — کل سیستم طراحی
  assets/js/components/ ۱۱ کامپوننت، ۱٬۳۲۲ خط
  assets/js/core/       icons.js + utils.js
  assets/js/pages/      ۱۰ فایل صفحه
  assets/fonts/vazirmatn/Vazirmatn-Variable.woff2
  assets/img/logo.svg

u_otp/otp/              فرم OTP: index.html + script.js + style.css
u_zar-login-fa/dist/    فرم ورود: index.html + style.css + app.js
Login Page (Community).fig   فایل Figma، ۴٬۰۰۴٬۱۹۰ بایت
```

---

## 🎨 توکن‌های نوا — استخراج‌شده

### پالت (HSL — از `app.css`)

```css
:root {                        /* روشن */
  --background: 0 0% 100%;
  --foreground: 240 10% 4%;
  --card: 0 0% 100%;
  --ring: 240 6% 10%;
  --accent: 349 89% 58%;       /* ← صورتی-قرمز، رنگ برند نوا */
  --danger: 0 72% 51%;
  --radius: 0.75rem;
  --sidebar-w: 17rem;
  --header-h: 4rem;
}

.dark {                        /* تیره */
  --background: 240 10% 4%;    /* #0a0a0b */
  --foreground: 0 0% 98%;      /* #fafafa */
  --card: 240 8% 7%;           /* #121214 */
  --ring: 240 5% 84%;
  --accent: 349 89% 64%;
  --danger: 0 84% 65%;
  --border: 240 5% 16%;        /* #27272a */
  --muted: 240 5% 13%;
  --chart-1: 0 0% 96%;
  --chart-2: 349 89% 64%;
  --chart-3: 240 5% 46%;
  --chart-4: 43 96% 56%;
  --chart-5: 240 5% 70%;
}
```

### حرکت — امضای نوا

```css
cubic-bezier(.16, 1, .3, 1)      /* ease-out-expo — کارت‌ها */
cubic-bezier(.34, 1.56, .64, 1)  /* back-out — دکمه‌ها */
```

---

## 🎨 توکن‌های MP — منبع حقیقت

```json
// shared/design-tokens.json
{
  "color": {
    "background":   "#0B0F14",
    "surface":      "#111827",
    "surfaceGlass": "rgba(17, 24, 39, 0.55)",
    "border":       "rgba(0, 184, 106, 0.18)",
    "primary":      "#00B86A",
    "primaryDark":  "#00995A",
    "primaryLight": "#34D399",
    "accent":       "#FFD700",
    "accentSoft":   "#FDE68A",
    "textPrimary":  "#F3F6F8",
    "textSecondary":"#9CA3AF",
    "danger":       "#F87171",
    "warning":      "#FBBF24",
    "info":         "#38BDF8"
  },
  "typography": {
    "fontFamily": "Vazirmatn Variable, Vazirmatn, system-ui, sans-serif",
    "display": 32, "title": 24, "heading": 18, "body": 14, "caption": 12
  },
  "spacing": { "xs": 4, "sm": 8, "md": 16, "lg": 24, "xl": 32 },
  "radius":  { "sm": 8, "md": 12, "lg": 16, "full": 999 },
  "motion":  { "fast": 150, "base": 250, "slow": 450, "spring": "stiffness 260, damping 24" }
}
```

---

## 📚 دو منبع REA — **الزامی برای شناختن**

### ۱. `reacher-z/Awesome-REA` — منبع تحقیق

```
https://github.com/reacher-z/Awesome-REA
```

| | |
|---|---|
| **حجم** | ۵٬۵۸۸ منبع · ۴٬۲۴۸ کیس · ۴۴۲ مقاله · ۳٬۳۰۹ ریپو |
| **ستاره** | ★۳٬۸۶۵ |
| **لایسنس** | MIT |

**فایل‌های کلیدی:**

```
data/tool-resources.json    → ۵٬۴۰۲ ابزار
data/rea-resources.json     → ۱۸۶ منبع
data/benchmarks.json        → بنچمارک
papers.json                 → ۴۴۲ مقاله
```

**فیلدهای هر ابزار:**
```
name · url · category · relationship · requirements · verification
```

**⭐ فیلد `requirements` مهم‌ترین است:**
```json
{
  "name": "screenshot-to-code",
  "requirements": "OpenAI/Anthropic/Gemini API key + Playwright Chromium"
}
```
→ **قبل از نصب بخوان. اگر کلید پولی می‌خواهد و تو نداری، نصب نکن.**

---

### ۲. `morluto/rea` — MCP برای reverse engineering

```
https://github.com/morluto/rea
npm: rea-agents@7.0.0
```

| | |
|---|---|
| **حجم** | ۲۰۲MB · ۴۴ dependency |
| **لایسنس** | MIT |
| **ستاره** | ★۴۸۶٬۹۲۷ ⚠️ |

### 🚨 هشدار ستاره

```
★486,927  /  watchers 1,819  =  268:1
پروژه‌های واقعی:  10:1  تا  30:1
→ این ستاره‌ها farmed هستند
```

**به عدد ستاره استناد نکن. به کدش استناد کن.**

### کارش چیست

```js
// src/browser/
// فقط CDP runtime capture
```

**کارش:** «این سایت چطور کار می‌کند» (reverse engineering)
**کارش نیست:** «این را بساز» (image→code ندارد)

---

## ✅ ابزارهایی که واقعاً کار می‌کنند (اثبات‌شده)

### `dembrandt` — سایت → توکن

```bash
npm i dembrandt@0.43.0
# MIT · ۱۱۶ پکیج · ۱۲ ثانیه نصب
```

**دستور کامل:**
```bash
BROWSER_CDP_ENDPOINT=http://127.0.0.1:9222 \
npx dembrandt http://localhost:5189/tokens.html \
  --dark-mode \
  --json-only \
  --save-output \
  --dtcg \
  --tailwind \
  --design-md \
  --screenshot out.png
```

**خروجی واقعی روی نوا:**
```
۴ رنگ · ۲۸ استایل متن · ۱۳ spacing · ۶ radius
۸ border · ۵ shadow · ۴ variant دکمه · ۴۷ رنگ حالت
۱۳ duration · ۵ easing · ۶ breakpoint
```

### `breakinggood` — عکس → کد

```bash
npx breakinggood <url> --capture-only
```

| | |
|---|---|
| **`--capture-only`** | صفر کلید — screenshot + DOM + API |
| **`--no-ai`** | فقط heuristic |
| **`--scan-only`** | فقط اسکن |
| **⚠️** | `--provider ollama` **vision ندارد** |

### `Wakaru` — JS bundle → خوانا

**برای خواندن سایت‌های minified. کد نمی‌نویسد.**

---

## 🌐 منابعی که **در دسترس نیستند**

| منبع | مشکل |
|---|---|
| `animmasterlib.dev` | DNS نمی‌گیرد |
| `getlayers.ai` | دسترسی ندارد |
| `21st.dev` | سایت باز نمی‌شود (ولی کد روی GitHub هست) |
| `skiper-ui.com` | idem |
| `originkit.dev` | idem |
| HuggingFace API | `000` — blocked |

---

## 📌 قانون pin کردن

### ✅ درست

```bash
# به blob SHA
https://raw.githubusercontent.com/<owner>/<repo>/<full-40-char-sha>/<path>

# به تگ
git clone --branch v1.2.3 --depth 1 https://github.com/<owner>/<repo>

# به commit
npm i package@1.2.3      # نه ^1.2.3
```

### ❌ غلط

```bash
https://github.com/<owner>/<repo>/main/<file>       # فردا 404
npm i package                                        # نسخه شناور
git clone https://github.com/<owner>/<repo>          # HEAD شناور
```

### چرا

```
در همین پروژه:
  Eminem.zip روی main هست، روی شاخهٔ کاری نیست
  → اگر به main pin نکنی، فردا 404
```

---

## 🔍 چطور منابع جدید را ارزیابی کنی

```
□ در GitHub هست؟
□ ستاره:watcher نسبتش منطقی است؟ (۱۰:۱ تا ۳۰:۱)
□ آخرین commit < ۶ ماه؟
□ لایسنس دارد؟ (و با MP سازگار است؟)
□ آیا MP از قبل معادلش را دارد؟
□ آیا در Awesome-REA توصیف شده؟ (requirements را بخوان)
□ آیا در ۵۵ پروژهٔ ممیزی‌شده رد شده؟
```

**اگر یکی «نه» → رد کن، ثبت کن در `PROJECTS.md`**


---

## 🆕 منابعی که **بعد از** لیست ۵۵ اضافه شدند

### `emilkowalski/skills` — ۲۱ مهارت طراحی

```
github.com/emilkowalski/skills   ·   MIT   ·   ۶۲.۶k★   ·   ۴۷۷KB
```

| | |
|---|---|
| **چیست** | مارک‌داون برای ایجنت. **هیچ وابستگی npm** |
| **نصب** | `npx skills@latest add emilkowalski/skills` — **در این محیط اجرا نشد** |
| **روش من** | کلون مستقیم. نتیجه یکسان، چون محتوا فقط مارک‌داون است |
| **۲۱ مهارت** | animate · review-animations · learn-taste · apple-design · break-ui · … |

**آنچه واقعاً تغییر داد:**
- `review-animations` → **۳ نقض واقعی** در کد ما (۶ `:hover` بی‌گیت، `reduced-motion` صفر، بدون بازخورد فشردن)
- `learn-taste` → **`DESIGN.md` با ۱۹ قاعده**، هر کدام با حرف مالک
- `apple-design` §۱۵ → tracking بر اساس اندازه
- **`designRules.test.ts`** — ۵ قاعده خودکار

### `mapbox/pixelmatch` — مقایسه تصویر

```
github.com/mapbox/pixelmatch  ·  ISC
```
برای رگرسیون بصری. در لیست ۵۵ نبود.

### `dequelabs/axe-core` — WCAG

```
github.com/dequelabs/axe-core  ·  MPL-2.0  ·  ★۷٬۹۵۷
```
**در لیست بود.** ۳۱ فایل با `h3` بدون `h2` پیدا کرد — و یک گیت که دروغ می‌گفت.
