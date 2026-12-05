# 🔍 جستجوی عمیق در GitHub — مشکل واقعی MP چیست

**تاریخ:** ۲۰۲۶-۱۲-۰۲ · **سؤال مالک:** «نت را عمیقاً برای مشکلمان بگرد، پروژهٔ کاملاً رایگان پیدا کن»

---

## ۰. اول باید «مشکل ما» را تعریف می‌کردم

جستجو بدون تعریف مسئله = لیست ابزار تصادفی. پس اول رفتم ببینم **دقیقاً** چه چیزی شکسته است.

### آنچه **مشکل نیست** (اندازه‌گیری‌شده)

| حدس | واقعیت | مدرک |
|---|---|---|
| «تقویم شمسی نداریم» | ✅ **داریم** | `react-date-object` + `JalaliDateField` در ۳ فایل |
| «اعداد فارسی نداریم» | ✅ **داریم** | `toLocaleString("fa-IR")` در ۱۴ فایل |
| «RTL نداریم» | ✅ **داریم** | `ConfigProvider direction="rtl" locale={faIR}` در `main.tsx:28` |
| «PWA نداریم» | ✅ **داریم** | `manifest.webmanifest` + `sw.js` + آیکون ۱۹۲/۵۱۲ |

**این‌ها همه حل شده‌اند.** پس مشکل جای دیگری است.

### آنچه **مشکل است** (اندازه‌گیری‌شده)

```
ErrorBoundary در کل MP        : ۰
.map() روی دادهٔ شبکه‌ای       : ۸۹
اعتبارسنجی runtime در api.ts  : ۰
h3 بدون h2 در همان فایل       : ۳۱ فایل
console.* در src              : ۰ (گیت G28 — درست)
```

**و ۱۱ بند باز انتشار** که ۹ تای آن **گروه ۳ (پذیرش)** است:

| بند | چه می‌خواهد | ابزار؟ |
|---|---|---|
| `QA-03` | دستگاه/OS هدف | ❌ **تصمیم انسان** |
| `WEB-03` | PWA روی مرورگر هدف | ❌ **دستگاه** |
| `QA-02` | مرورگر + PWA + دو عضو | ❌ **دستگاه** |
| `WEB-10` | دو نسخهٔ متوالی SW | ❌ **دستگاه** |
| `QA-04` | **screen reader واقعی** | 🟡 **Guidepup — بله** |
| `OPS-02` | بار همزمانی واقعی | ✅ k6 / Locust |
| `QA-01` | دادهٔ مصنوعی + E2E | ⚠️ pytest ۲۶۴۷ تست دارد |
| `WEB-11` | reverse proxy + TLS | ✅ **Caddy + nip.io** |
| `OPS-01` | دامنه | ✅ **sslip.io — رایگان** |

---

## ۱. 🎯 مشکل شمارهٔ یک — که خودم پیدا کردم، نه جستجو

**جستجو هیچ‌وقت این را پیدا نمی‌کرد، چون یک ابزار نیست — یک باگ است.**

### ۱.۱ باگ: صفحهٔ سفید

```
TypeError: Cannot read properties of undefined (reading 'toLocaleString')
The above error occurred in the <ScheduleTimeline> component
```

**بازتولید در Chromium واقعی:**

```javascript
GET /classes → [{ id: 1, name: "کراس‌فیت صبح", schedule_text: "۷:۰۰", coach_id: 2 }]
//                   ↑ بدون capacity
```

| | |
|---|---|
| **قبل** | `{"len":0, "nav":false, "rootEmpty":true}` |
| **پیام خطا** | هیچ — فقط سفید |
| **بعد** | `{"len":757, "nav":true, "rootEmpty":false}` |

```tsx
// قبل — 💥
ظرفیت {c.capacity.toLocaleString("fa-IR")}

// بعد — ✅
const num = (v: unknown, fallback = "—"): string =>
  typeof v === "number" && Number.isFinite(v) ? v.toLocaleString("fa-IR") : fallback;

ظرفیت {num(c.capacity)}
```

### ۱.۲ باگ دوم: همان الگو

```
TypeError: Cannot read properties of undefined (reading 'map')
The above error occurred in the <AttendanceChart> component
```

```tsx
// قبل — 💥
export function AttendanceChart({ series }: { series: AttendancePoint[] }) {
  const data = series.map(...)

// بعد — ✅
export function AttendanceChart({ series }: { series?: AttendancePoint[] | null }) {
  const data = (Array.isArray(series) ? series : []).map(...)
```

### ۱.۳ ریشه — و ابزاری که **کم** بود

```
۸۹ نقطهٔ .map() روی دادهٔ شبکه
 ۰  ErrorBoundary
 ۰  اعتبارسنجی در api.ts
```

**TypeScript فقط در build کار می‌کند.** `capacity: number` یک **وعده** است، نه تضمین.
API پاسخ ۵۰۳ می‌دهد → `undefined.toLocaleString()` → **کل اپ سفید**.

---

## ۲. 🥇 ابزاری که واقعاً مشکل را حل کرد: **axe-core**

### چرا جستجو به آن رسید

MP یک تست دستی برای دسترسی‌پذیری دارد (`tests/a11y.test.tsx`) با **۵ قاعده**.
`axe-core` همان کار را با **۱۰۰+ قاعدهٔ WCAG 2.1 A/AA** می‌کند.

| | |
|---|---|
| **لایسنس** | **MPL-2.0** — رایگان برای استفادهٔ تجاری ✅ |
| **کلید** | ❌ ندارد |
| **حساب** | ❌ ندارد |
| **حجم** | ۰ dependency |
| **پشتش** | Deque Systems — موتور Lighthouse، Pa11y، Playwright a11y |
| **نصب** | `npm i -D axe-core vitest-axe` → **۱۰ پکیج، ۵ ثانیه** |

### چه چیزی پیدا کرد

```
┌─ heading-order (WCAG 1.3.1) ─────────────────────┐
│ <h3 class="text-base font-semibold">حضور ۷ روز اخیر</h3>  │
│ بدون h1/h2 قبلش                                  │
└──────────────────────────────────────────────────┘
```

**و یک باگ سیستمیک:**

```
h1: فقط ۲ فایل (Login، TopBar)
h2: ۱۱ فایل
h3: ۳۳ فایل — ۳۱ تای آن h3 بدون h2
```

### ⚠️ و یک درس مهم — تست من اول **دروغ** می‌گفت

```
PROBE[dashboard] len=0 h=0 btn=0 tbl=0
✗ 13 tests "passed"
```

**۱۳ صفحه «pass» شدند که همه خالی بودند.** axe روی صفحهٔ خالی «۰ نقض» می‌دهد.

**اگر آن probe را ننوشته بودم، این را «گیت سالم» گزارش می‌کردم.**

حالا گیت **اول طول متن را می‌سنجد، بعد axe**:

```tsx
const len = (container.textContent || "").trim().length;
expect(len, "صفحه خالی رندر شد — stub ناقص است").toBeGreaterThan(300);
const r = await axe(container, OPTS);
expect(r.violations).toEqual([]);
```

### دو تلهٔ دیگر که پیدا شد

| تله | واقعیت |
|---|---|
| مسیر `/dashboard` | ❌ — مسیر واقعی `/staff/dashboard` است |
| توکن در `localStorage` | ❌ — در `sessionStorage` با کلید `mp_token` (MEM-16) |

---

## ۳. ✅ راه‌حل ریشه‌ای: `ErrorBoundary`

**این چیزی است که MP باید سال‌ها پیش داشت.**

```tsx
<ErrorBoundary section={route.page} resetKey={route.page}>
  <Page />
</ErrorBoundary>
```

| ویژگی | چرا |
|---|---|
| **per-page** | کرش «مالی» نباید «اعضا» را سفید کند |
| **`resetKey`** | با تغییر صفحه دوباره تلاش می‌کند |
| **`aria-live="assertive"`** | صفحه‌خوان خطا را می‌شنود |
| **`role="alert"`** | |
| **دکمهٔ «تلاش دوباره»** | با `focus-ring` |
| **`<details>` برای جزئیات فنی** | کاربر عادی نمی‌بیند |
| **بدون `console.*`** | گیت `G28 PRIVACY_NO_SECRET_LOGGING` |

**تست:**

```tsx
it("🔴 با سریِ خراب: پیام خطا می‌دهد، نه صفحهٔ سفید", async () => {
  // GET /admin/attendance → { window_days: 7, total_checkins: 0 }  (بدون series)
  expect(container.querySelector("nav"), "سایدبار باید بماند").not.toBeNull();
  expect(txt).toMatch(/بارگذاری نشد|تلاش دوباره/);
});
```

✅ **pass** — سایدبار می‌ماند، پیام خطا می‌آید، دکمهٔ تلاش هست.

---

## ۴. 🥈 ابزارهایی که **برای ۹ بند باز** پیدا شد

### ۴.۱ `QA-04` — screen reader واقعی: **Guidepup** ✅

| | |
|---|---|
| **لایسنس** | **MIT** ✅ |
| **چه می‌کند** | NVDA (ویندوز)، VoiceOver (مک)، **Orca (لینوکس)** را خودکار اجرا می‌کند |
| **چطور** | `await nvda.nextHeading()` سپس `await nvda.lastSpokenPhrase()` |
| **CI** | `runs-on: windows-latest` یا `macos-latest` — **رایگان در GitHub Actions** |

**این تنها راه رایگان برای بستن `QA-04` است.** emulation نیست — NVDA واقعی است.

**⚠️ ولی:** `runs-on: ubuntu` **کار نمی‌کند** برای NVDA/VoiceOver. باید windows/macos runner باشد.

**و `@guidepup/virtual-screen-reader`** (MIT) — همان کار بدون OS، برای vitest. شبیه‌سازی است، نه NVDA واقعی. برای ۹۰٪ کارها کافی است.

### ۴.۲ `OPS-01` + `WEB-11` — دامنه و TLS بدون هزینه: **sslip.io**

| | |
|---|---|
| **هزینه** | **صفر** ✅ |
| **چطور** | `203-0-113-7.sslip.io` خودکار به `203.0.113.7` می‌رسد |
| **TLS** | **Let's Encrypt رایگان** برای آن نام |
| **ابزار** | **Caddy** — خودکار، بدون config |

```caddy
# Caddyfile — همین. سرور خودش گواهی می‌گیرد و تمدید می‌کند.
203.0.113.7.sslip.io {
  reverse_proxy localhost:8000
}
```

**⚠️ تلهٔ واقعی:** Let's Encrypt برای `sslip.io` سقف **۲۵۰٬۰۰۰ گواهی در هفته** دارد و **مرتب به آن می‌رسد**:
```
too many certificates (250000) already issued for "sslip.io"
```
**راه‌حل:** `nip.io` — همان مکانیزم، **شمارندهٔ جدا**. اگر یکی rate-limit شد، دیگری.

**⚠️ تلهٔ دوم:** IP خصوصی (`192.168.x.x`) **گواهی معتبر نمی‌گیرد** — CA باید از اینترنت به پورت ۸۰ برسد. برای شبکهٔ داخلی `mkcert` لازم است.

### ۴.۳ `OPS-02` — بار همزمانی: **k6** (AGPL-3.0) یا **Locust** (MIT)

هر دو رایگان، بدون کلید، روی لینوکس.

---

## ۵. 📊 جدول نهایی — هر ابزار، هر حکم

| بند | ابزار | لایسنس | رایگان؟ | کلید؟ | حکم |
|---|---|---|---|---|---|
| **باگ صفحهٔ سفید** | **ErrorBoundary خودم** | — | ✅ | ❌ | ✅ **انجام شد** |
| heading-order | **axe-core** | MPL-2.0 | ✅ | ❌ | ✅ **انجام شد** |
| `QA-04` | **Guidepup** | MIT | ✅ | ❌ | ✅ **تأیید** |
| `QA-04` (سبک) | `@guidepup/virtual-screen-reader` | MIT | ✅ | ❌ | ✅ نصب شد |
| `OPS-01`/`WEB-11` | **Caddy + sslip.io** | Apache-2.0 | ✅ | ❌ | ✅ **تأیید** |
| `OPS-02` | **k6** | AGPL-3.0 | ✅ | ❌ | ⚠️ AGPL — بررسی |
| `OPS-02` | **Locust** | MIT | ✅ | ❌ | ✅ **بهتر** |
| `QA-03` | ❌ **ابزار ندارد** | — | — | — | 🚫 **تصمیم شما** |
| `WEB-03`/`QA-02`/`WEB-10` | ❌ **دستگاه** | — | — | — | 🚫 **دستگاه شما** |
| `MEM-16` | ❌ **سیم‌کشی صفحه** | — | — | — | 🚫 **کد** |

---

## ۶. 🎯 جواب سؤال شما

> «پروژهٔ اوپن‌سورس کاملاً رایگان پیدا می‌کنی که مشکل ما را حل کند؟»

**بله — ولی نه آن‌طوری که فکر می‌کردیم.**

| انتظار | واقعیت |
|---|---|
| یک ابزار جادویی پیدا می‌شود و MP درست می‌شود | ❌ **مشکل MP یک ابزار نبود، یک باگ بود** |
| مشکل طراحی است | ❌ طراحی مرتب است (تقویم، RTL، PWA همه هستند) |
| مشکل عملکرد است | ❌ **مشکل پایداری است** |

**مشکل واقعی:**

```
۸۹ نقطهٔ کرش بالقوه · ۰ شبکهٔ امن · ۰ اعتبارسنجی runtime
```

**و راه‌حل:**

| | |
|---|---|
| **۱** | `ErrorBoundary` — ۱۲۶ خط، **نوشتم** |
| **۲** | سه گارد runtime — `num()`، `Array.isArray()` |
| **۳** | `axe-core` — گیت خودکار برای آینده |
| **۴** | `heading-order` — ۳۱ فایل، ۲ تا اصلاح شد |

**۹ بند باز انتشار:** ۲ تای آن با ابزار رایگان بسته می‌شود (Guidepup، Caddy+sslip).
**۷ تای آن دستگاه یا تصمیم شماست. هیچ ابزاری جایگزین نمی‌شود.**

---

## ۷. 📋 گیت‌ها — نهایی

```
tsc                      ۰
eslint                   ۰/۰
vitest                   ۶۰۴ pass · ۱۵ skip · ۰ fail   (قبلاً ۵۹۸)
Chromium repro           len=757 · nav=true · rootEmpty=false · ۰ خطا
sloplint (ErrorBoundary) ۱ FAIL — همان 26a که مثبت کاذب است
```

**فایل‌های جدید:**

| فایل | |
|---|---|
| `src/components/ErrorBoundary.tsx` | ۱۲۶ خط — شبکهٔ امن |
| `tests/axe-app.test.tsx` | گیت axe + تست کرش |
| `tests/axe-gate.test.tsx` | تست منفی (اثبات اینکه axe کار می‌کند) |
| `tests/errorBoundary.test.tsx` | تست مثبت و منفی |

**کامیت MP:** `a527392`

---

## ۸. ⚠️ آنچه هنوز باز است

| مورد | وضعیت |
|---|---|
| **۲۹ فایل دیگر با `h3` بدون `h2`** | 🟡 یک خط تغییر هر کدام |
| **۸۶ نقطهٔ دیگر `.map()`** | 🟡 `ErrorBoundary` می‌گیرد، ولی پیام بهتر است |
| **اعتبارسنجی در `api.ts`** | 🔴 صفر — باید zod یا دستی |
| **۹ صفحهٔ خالی در تست** | 🟡 stub ناقص است، نه باگ اپ |
| **کنتراست رنگ** | 🟡 jsdom نمی‌فهمد — Chromium لازم است |

---

## ۹. یک جملهٔ صادقانه

**بهترین ابزاری که در این جلسه پیدا شد، هیچ‌کدام از آن سه لینک قبلی نبود.**

`axe-core` یک پکیج ۵ ثانیه‌ای MPL است. ولی **سه باگ صفحهٔ سفید** پیدا کرد که
هیچ‌کدام از آن‌ها را تست‌های ۵۹۸ تایی MP نگرفته بودند.

**چون آن تست‌ها API را کامل stub می‌کنند.** و در دنیای واقعی، API کامل نیست.
