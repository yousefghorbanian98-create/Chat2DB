# 📦 بستهٔ بیلدر — ساخت از منبع، نه از صفر

> **قانون طلایی:** هر چیزی که می‌سازی باید ردی داشته باشد. اگر ردی نداشت، نساز.
> این سند برای کسی نوشته شده که می‌خواهد با _کدِ موجود_ کار کند، نه با حدس.

---

## ۰. دسترسی به منبع — **الزامی، بدون استثنا**

| منبع | لینک | اندازه | چه چیزی داخلش است |
|---|---|---|---|
| **زیپ اصلی** | `https://raw.githubusercontent.com/yousefghorbanian98-create/Chat2DB/9ba85d1b15f94da5c90b20d6b1026e590af0ea7e/Eminem.zip` | ۹٬۰۶۰٬۴۲۸ بایت | ۵ پروژهٔ HTML/CSS/JS |
| **زیرمجموعهٔ مفید** | `builder-kit/zip/nova-source-347KB.tar.gz` | ۳۴۷٬۱۹۱ بایت | فقط چیزهایی که لازم داری |

> ⚠️ **URL را دقیقاً همان‌طور که هست استفاده کن.** این یک لینک pin شده به blob SHA است.
> اگر شورت‌لینک بزنی (مثل `main/Eminem.zip`)، روزی ۴۰۴ می‌گیری.

### چه چیزی داخل زیپ است

```
Eminem.zip
├── u_Archive (2)/          ← «نوا» — داشبورد کامل فارسی، ۴۸ فایل، ۹۱۷KB
│   ├── index.html          ← داشبورد اصلی
│   ├── analytics.html      ├── customers.html    ├── orders.html
│   ├── products.html       ├── messages.html     ├── reports.html
│   ├── settings.html       ├── profile.html      ├── login.html
│   ├── register.html       ├── forgot-password.html     └── 404.html
│   ├── assets/css/app.css  ← ۷۶٬۷۳۵ بایت — **کل سیستم طراحی اینجاست**
│   ├── assets/js/components/   ← ۱۱ کامپوننت، ۱٬۳۲۲ خط
│   │   charts · command-palette · data-table · effects · forms
│   │   layout · popover · sidebar · theme · toast · ui
│   ├── assets/js/core/     ← icons.js + utils.js
│   ├── assets/js/pages/    ← ۱۰ فایل صفحه
│   ├── assets/fonts/vazirmatn/Vazirmatn-Variable.woff2  ← فونت واقعی
│   └── assets/img/logo.svg
├── u_otp/otp/              ← فرم OTP: index.html + script.js + style.css
├── u_zar-login-fa/dist/    ← فرم ورود فارسی: index.html + style.css + app.js
└── Login Page (Community).fig  ← فایل Figma، ۴٬۰۰۴٬۱۹۰ بایت
```

---

## ۱. مشخصات دقیق فایل‌های عکس

هر عکسی که به بیلدر می‌رسد باید این سه چیز را داشته باشد:
**ابعاد · از کجا آمده · کی گرفته شده.**

| فایل | ابعاد | منبع | ابزار | تاریخ |
|---|---|---|---|---|
| `screens/mp-studio-audit.png` | **۱۹۲۰×۱۰۸۰** | `localhost:5189/audit.html` | dembrandt v0.43.0 + CDP :9222 | 2026-12-02T15:28:38Z |
| `screens/nova-dashboard.png` | **۱۹۲۰×۱۰۸۰** | `127.0.0.1:8099/index.html` | dembrandt v0.43.0 + CDP :9222 | 2026-12-02T15:28:07Z |

> این‌ها screenshot واقعی از صفحهٔ زنده‌اند، نه mockup.
> هر دو با **Chromium 158.0.8127.0 headless** و `--disable-gpu` گرفته شده‌اند.

---

## ۲. توکن‌های استخراج‌شده — اندازه‌گیری‌شده، نه ساخته‌شده

### ۲.۱ MP Studio — `tokens/mp-studio-theme.css`

```css
@theme {
  /* Colors — فقط ۳ رنگ روی این صفحه دیده شد */
  --color-background: #0b0f14;   /* semantic */
  --color-text:       #f3f6f8;   /* semantic */

  /* Typography */
  --font-vazirmatn-variable: "Vazirmatn Variable", Vazirmatn, system-ui;
  --text-heading-3: 24px;  --text-heading-3--line-height: 1.33;
  --text-ui:        14px;  --text-ui--line-height:        1.5;
  --text-caption:   12px;  --text-caption--line-height:   1.57;

  /* Spacing — یک مقیاس ۴px */
  --spacing: 4px;

  /* Radius */
  --radius-sm: 2px;   /* ۳ بار */
  --radius-md: 3px;   /* ۵ بار */
  --radius-lg: 12px;  /* ۷ بار */
  --radius-xl: 16px;  /* ۳ بار */
}
```

> **نکتهٔ مهم برای بیلدر:** `dembrandt` خودش می‌گوید «این draft است، نه source of truth».
> اگر توکنی فقط یک بار روی صفحه دیده شده، آن را در پروداکشن استفاده نکن.

### ۲.۲ نوا — `tokens/nova-theme.css` + `tokens/nova.dtcg.json`

نوا **سیستم shadcn-style با HSL** دارد. این مقادیر از `app.css` خط `:root` و `.dark`:

```css
:root {                        /* روشن */
  --background: 0 0% 100%;
  --foreground: 240 10% 4%;
  --card: 0 0% 100%;
  --ring: 240 6% 10%;
  --accent: 349 89% 58%;       /* ← صورتی-قرمز، رنگ برند */
  --danger: 0 72% 51%;
  --radius: 0.75rem;
  --sidebar-w: 17rem;
  --header-h: 4rem;
}

.dark {                        /* تیره — این را MP می‌خواهد */
  --background: 240 10% 4%;    /* = #0a0a0b */
  --foreground: 0 0% 98%;
  --card: 240 8% 7%;
  --ring: 240 5% 84%;
  --accent: 349 89% 64%;
  --danger: 0 84% 65%;
  --chart-1: 0 0% 96%;
  --chart-2: 349 89% 64%;
  --chart-3: 240 5% 46%;
  --chart-4: 43 96% 56%;
  --chart-5: 240 5% 70%;
}
```

**الگوهای حرکتی که در نوا ثبت شد** (`app.css`):

```css
/* این‌ها را عیناً بردار — مال خودِ نوا هستند */
.card   { transition: box-shadow .3s ease, transform .4s cubic-bezier(.16,1,.3,1), border-color .3s ease; }
.card:before { background: radial-gradient(420px circle at var(--mx,50%) var(--my,50%), hsl(var(--accent)/.6), transparent 40%); }
.btn    { transition: transform .2s cubic-bezier(.34,1.56,.64,1), background-color .2s ease; }

@keyframes fade-up { 0% { opacity:0; transform:translateY(12px); filter:blur(4px); } }
@media (prefers-reduced-motion: reduce) {
  *, :after, :before { animation-duration:.01ms!important; transition-duration:.01ms!important; }
  .reveal { opacity:1; transform:none; filter:none; }
}
```

> `cubic-bezier(.16,1,.3,1)` = ease-out-expo. `cubic-bezier(.34,1.56,.64,1)` = back-out (برگشتی).
> این دو نفر امضای حرکتی نوا هستند. عوضشان نکن.

---

## ۳. کدی که فرستادم — `AuditMuscleMap.tsx`

**این فایل است، نه توضیحش.** ۲۲۹ خط، در `src/audit/AuditMuscleMap.tsx`.

حقایقی که باید بدانی:

- کامپوننت **سیم‌کشی نشده** است — هیچ صفحه‌ای آن را import نمی‌کند.
- `MuscleMap` در MP وجود دارد ولی unwired است.
- رنگ‌های hard-coded در خط‌های **۱۴۷، ۱۷۹، ۲۱۸**: `#6B7280` — **تنها جای این رنگ در کل repo**. با P0-4 حذف می‌شود.
- کنتراست تأییدشده: `#F3F6F8` روی `#0B0F14` = **۱۷.۷۱** ✅ · `#9CA3AF` = **۷.۵۷** ✅ · `#00B86A` = **۷.۳۸** ✅

> اگر بیلدر می‌خواهد این را کامل کند: **اول سیم‌کشی، بعد رنگ.** نه برعکس.

---

## ۴. برنامه‌های اسکرین‌شات — دقیقاً همان کدی که فرستادم

بیلدر باید بتواند خودش عکس بگیرد. این‌ها **دستورهای واقعی و تست‌شده** هستند:

### ۴.۱ راه‌اندازی Chromium با CDP

```bash
LD_LIBRARY_PATH=/tmp/chlibs /tmp/chromium \
  --headless --no-sandbox --disable-gpu \
  --remote-debugging-port=9222 \
  --user-data-dir=/tmp/cprof
```

### ۴.۲ اجرای MP Studio

```bash
cd studio && npx vite --host 0.0.0.0 --port 5189
```

### ۴.۳ گرفتن توکن + عکس

```bash
BROWSER_CDP_ENDPOINT=http://127.0.0.1:9222 \
npx dembrandt http://localhost:5189/audit.html \
  --dark-mode --json-only --save-output --dtcg --tailwind \
  --screenshot ./shot.png
```

### ۴.۴ اجرای نوا

```bash
cd "/tmp/em/x/u_Archive (2)" && python3 -m http.server 8099
```

### ۴.۵ regression بصری — BackstopJS

```bash
npx backstop init
# backstop.json → scenarios[].url = "http://localhost:5189/audit.html"
npx backstop test --configPath=backstop.json
```

> `BackstopJS` ★۷٬۲۰۶ MIT — از audit ۵۵ پروژه. رگرسیون بصری بین دو کامیت.

---

## ۵. ابزارهایی که **باید بشناسی** (الزامی)

### ۵.۱ `reacher-z/Awesome-REA` — ۵٬۴۰۲ ابزار

**این را باید بشناسی چون منبع اصلی تحقیق است.**

```
https://github.com/reacher-z/Awesome-REA
data/tool-resources.json   → ۵٬۴۰۲ ابزار
data/rea-resources.json    → ۱۸۶ منبع
data/benchmarks.json       → بنچمارک‌ها
```

هر ابزار در `tool-resources.json` این فیلدها را دارد:
`name` · `url` · `category` · `relationship` · `requirements` · `verification`

**فیلد `requirements` مهم‌ترین است.** مثلاً `screenshot-to-code` می‌گوید:
> `requirements`: نیاز به کلید OpenAI/Anthropic/Gemini + Playwright Chromium

یعنی: **قبل از نصب، `requirements` را بخوان.** اگر کلید می‌خواهد و تو کلید نداری، نصب نکن.

### ۵.۲ `morluto/rea` — MCP برای reverse engineering

**این را باید بشناسی، ولی برای ساخت استفاده نکن.**

```
https://github.com/morluto/rea
npm: rea-agents@7.0.0  (MIT، ۲۰۲MB، ۴۴ dependency)
src/browser/ → فقط CDP runtime capture
```

**کارش چیست:** «Reverse Engineer Anything… One MCP for reverse engineering across binaries, applications, and runtime behavior».

**کارش چیست برای تو:** فهمیدن «این سایت چطور کار می‌کند». **نه** «چطور بسازم».

⚠️ **هشدار ستاره:** GitHub می‌گوید ★۴۸۶٬۹۲۷ ولی watchers فقط ۱٬۸۱۹.
نسبت ۲۶۸:۱. پروژه‌های واقعی ۱۰:۱ تا ۳۰:۱ دارند. **این ستاره‌ها farmed هستند.**
به عدد ستاره‌اش استناد نکن — به کدش استناد کن.

---

## ۶. چک‌لیست قبل از هر خط کد

```
□ لینک زیپ را با SHA pin کردم؟
□ عکس را با dembrandt گرفتم (نه توصیف دستی)؟
□ ابعاد عکس را ثبت کردم (۱۹۲۰×۱۰۸۰)؟
□ توکن‌ها را از theme.css برداشتم (نه از حافظه)؟
□ فونت Vazirmatn Variable را از زیپ برداشتم؟
□ cubic-bezier ها را عیناً از نوا برداشتم؟
□ prefers-reduced-motion را گذاشتم؟
□ RTL را با `dir="rtl"` و logical properties زدم؟
□ رنگ #6B7280 را استفاده نکردم؟
□ قبل از commit: npx backstop test؟
```

---

## ۷. چیزی که **نساز**

| ❌ نکن | چرا |
|---|---|
| فریم‌ورک UI دوم (daisyUI/shadcn) | MP روی antd است |
| انیمیشن از صفر | نوا ۱۳ duration + ۵ easing دارد |
| پالت از صفر | نوا پالت کامل HSL دارد |
| آیکون از صفر | `icons.js` نوا + `logo.svg` |
| چارت از صفر | `charts.js` نوا، ۳۹۳ خط |
| رنگ هارد-کد | فقط توکن |
| `#6B7280` | در MP فقط در کد unwired من است |
