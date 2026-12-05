# 🧩 نمایش کامپوننت‌های نوا — ساخته‌شده از `Eminem.zip`

**منبع:** `Eminem.zip` → `u_Archive (2)/` · **صفر خط از صفر نوشته نشده**
**خروجی:** `showcase.html` — ۸ بخش، ۱۱ کامپوننت، هیچ وابستگی خارجی

---

## ۱. چطور ساخته شد

`index.html` خود نوا این الگو را دارد: صفحه فقط `<body data-page>` و `.app-main` را دارد،
بقیهٔ پوسته (سایدبار، هدر، پالت فرمان، Toast) از `layout.js` ساخته می‌شود.

**پس `showcase.html` همان ۱۴ تگ `<script>` را عیناً برداشته**، به‌همان ترتیب، و فقط
سیم‌کشی کرده. هیچ کامپوننتی بازنویسی نشده.

```
assets/js/core/icons.js            ← آیکون‌ها (SVG sprite)
assets/js/core/utils.js            ← fa() · faDigits() · escape() · debounce()
assets/js/data/mock.js             ← ۲۴ مشتری، محصول، سفارش
assets/js/components/layout.js     ← پوسته (سایدبار + هدر + پالت)
assets/js/components/theme.js      ← روشن/تیره
assets/js/components/sidebar.js
assets/js/components/popover.js
assets/js/components/toast.js
assets/js/components/command-palette.js
assets/js/components/effects.js    ← ripple · reveal · tilt · countUp
assets/js/components/ui.js         ← tabs · segmented · overlay · chips
assets/js/components/charts.js     ← area · bar · donut · gauge · sparkline
assets/js/components/data-table.js ← جستجو · مرتب · صفحه‌بندی
```

---

## ۲. هشت بخش

| # | بخش | منبع |
|---|---|---|
| ۱ | پالت ۱۳ توکن | خوانده‌شده از `getComputedStyle` — نه hard-code |
| ۲ | ۴ گونه دکمه + `btn-icon` | `.btn` در `app.css` |
| ۳ | فرم + چیپ + سگمنت | `ui.chips()` · `ui.segmented()` |
| ۴ | تب با نشانگر لغزنده | `ui.tabs()` |
| ۵ | ۵ نمودار | `charts.*` |
| ۶ | جدول داده کامل | `Nava.dataTable()` |
| ۷ | مودال + کشو + Toast | `ui.overlay()` · `Nava.toast()` |
| ۸ | countUp + tilt | `effects.js` |

---

## ۳. 🐛 پنج باگ — همه از کد **من**، نه از نوا

هر پنج با **CDP probe** پیدا شدند، نه با چشم.

### باگ ۱ — ارتفاع‌هایی که در CSS نیستند
```
h-52 ❌  h-24 ❌  h-20 ❌   →   h-60 ✅  h-28 ✅  h-72 ✅
```
`app.css` **از قبل ساخته شده** (Tailwind JIT روی فایل‌های خود نوا). هر کلاسی که
نوا استفاده نکرده باشد، **در CSS وجود ندارد**. من `h-52` نوشتم → ارتفاع صفر →
`barChart` با `H - pad.t - pad.b = -38` محاسبه کرد → **۱۴ خطای `rect height` منفی**.

**درس:** قبل از نوشتن کلاس Tailwind، `grep` بزن که در CSS ساخته‌شده هست.

### باگ ۲ — `.segmented` باید `.seg-thumb` داشته باشد
```
EXC: TypeError: Cannot read properties of null (reading 'style')
     at move (ui.js:49) ← thumb.style.width
```
`ui.segmented()` فرض می‌کند `<span class="seg-thumb">` داخل عنصر هست.
هر سه صفحهٔ نوا این span را دارند؛ **من نداشتم.** → کل صفحه کرش کرد.

**درس:** یک JS کرش‌شده، بقیهٔ سیم‌کشی را هم می‌کشد.

### باگ ۳ — `lg:grid-cols-4` ساخته نشده
نوا فقط `lg:grid-cols-2|3` دارد. → به `md:grid-cols-3 xl:grid-cols-4` تغییر کرد.

### باگ ۴ — 🔴 `play()` صدا زده نشد — ۳ چارت نامرئی
```js
// اشتباه من:
charts.barChart(host, cfg);                 // همهٔ میله‌ها scaleY(0) می‌مانند
// باید:
const bar = charts.barChart(host, cfg);
effects.onVisible(host, bar.play);          // ← این خط نبود
```
`barChart` · `gauge` · `sparkline` **همه** منتظر `play()` هستند.
`sparkline` بدتر: `opacity:0` با `transition` تأخیری — بی‌صدا ناپیدا.

**این خطرناک‌ترین باگ بود:** هیچ خطایی نمی‌دهد، فقط **خالی** است.

### باگ ۵ — `countUp` زیر fold هرگز اجرا نشد
`IntersectionObserver` فقط وقتی شلیک می‌شود که عنصر دیده شود.
در اسکرین‌شات full-page، عنصر زیر fold هرگز دیده نمی‌شد → `۰`.

**راه‌حل اسکرین‌شات:** اول پله‌پله اسکرول کن، صبر کن، بعد عکس بگیر.

---

## ۴. اعداد اندازه‌گیری‌شده (CDP probe @ 1440×900)

```json
{
  "viewport": 1440,
  "sidebar": 272,          // = --sidebar-w: 17rem ✅
  "mainW": 1158,           // = 1440 - 272 ✅
  "mainPadStart": "272px",
  "headerH": 64,
  "chartH": { "area": 315, "bar": 236, "gauge": 130, "spark": 110, "donut": 197 },
  "chartPaths": { "area": 4, "bar": 14, "gauge": 22, "spark": 2 },
  "tableRows": 6,
  "swatches": 13,
  "segThumbW": 52,         // offsetWidth واقعی، نه عدد ثابت
  "tabInkW": 60,
  "countUps": ["۱۲٬۸۴۷", "۹۸٫۴٪", "۲٬۴۰۰٬۰۰۰"]
}
```

**کنسول:** `LOGS: none` — صفر استثنا، صفر خطا

---

## ۵. توکن‌های نوا — تأییدشده در مرورگر

```json
{
  "darkApplied": true,
  "--background": "240 10% 4%",    // #0a0a0b
  "--card":       "240 8% 7%",     // #121214
  "--border":     "240 5% 16%",    // #27272a
  "--foreground": "0 0% 98%",      // #fafafa
  "--primary":    "0 0% 98%",
  "--muted":      "240 5% 13%"
}
```

---

## ۶. چطور خودت اجرا کنی

```bash
cd "/tmp/em/x/u_Archive (2)"     # یا هر جای دیگری که زیپ را باز کردی
python3 -m http.server 8099
# → http://localhost:8099/showcase.html
```

---

## ۷. جواب یک سؤال قبلی

دیروز پرسیدم **«آیا `border` شفاف است و خط کارت دیده نمی‌شود؟»**

**نه.** خط کارت کاملاً دیده می‌شود:
- `* { border-color: hsl(var(--border)) }` → `#27272a`
- `.border { border-width: 1px }` **هست** (grep اولم اشتباه بود)

آن حس «خط دیده نمی‌شود» از **`tokens.html` من** می‌آمد که `border` را با
`border: 1px solid ${color.border}` می‌کشید و `color.border` در MP
`rgba(0,184,106,0.18)` است — که روی `#0B0F14` می‌شود `#062E1F`.
**این تفاوت MP با نوا است، نه باگ نوا.**
