# 📦 دستاوردهای جلسه — ۲۰۲۶-۱۲-۰۲

> **این سند همهٔ کاری است که در این جلسه انجام شد، با عدد.**
> برای پکیج HANDOFF نوشته شده، نه برای خواندن تفریحی.

---

## ۰. خلاصهٔ یک نگاه

| # | دستاورد | نوع | کجا |
|---|---|---|---|
| ۱ | **ErrorBoundary** — شبکهٔ امن per-page | 🔴 کد | `src/components/ErrorBoundary.tsx` |
| ۲ | **سه باگ صفحهٔ سفید** اصلاح شد | 🔴 کد | `ScheduleTimeline` · `AttendanceChart` · `App` |
| ۳ | **axe-core** گیت دسترسی‌پذیری | 🟢 گیت | `tests/axe-app.test.tsx` |
| ۴ | **`role="meter"`** روی پنل حجم | 🔴 کد | `VolumePanel.tsx` |
| ۵ | **heading-order** — ۲ از ۳۱ فایل | 🟡 کد | `Dashboard.tsx` · `CheckIn.tsx` |
| ۶ | **۱۲ آیکون متنی → SVG** | 🟡 کد | `Sidebar.tsx` |
| ۷ | **sloplint** گیت لایهٔ ۶ | 🟢 گیت | `run-sloplint.sh` |
| ۸ | **۵ پروژه ارزیابی شد** | 📄 سند | ۵ فایل جدا |
| ۹ | **۹ ابزار برای ۱۱ بند باز** | 📄 سند | `REAL-PROBLEM-FOUND.md` |

**گیت نهایی:** `tsc 0 · eslint 0/0 · vitest 608 pass / 15 skip / 0 fail`

---

## ۱. 🔴 باگ صفحهٔ سفید — بزرگ‌ترین یافته

### ۱.۱ عدد

```
ErrorBoundary در کل MP        : ۰
.map() روی دادهٔ شبکه‌ای       : ۸۹
اعتبارسنجی runtime در api.ts  : ۰
```

### ۱.۲ باگ اول — `ScheduleTimeline`

```tsx
// قبل — 💥
ظرفیت {c.capacity.toLocaleString("fa-IR")}
```

**بازتولید در Chromium واقعی:**

```javascript
GET /classes → [{ id: 1, name: "کراس‌فیت صبح", schedule_text: "۷:۰۰", coach_id: 2 }]
//                   ↑ بدون capacity
```

| | |
|---|---|
| **قبل** | `{"len":0, "nav":false, "rootEmpty":true}` |
| **خطا** | `TypeError: Cannot read properties of undefined (reading 'toLocaleString')` |
| **پیام به کاربر** | **هیچ — فقط سفید** |
| **بعد** | `{"len":757, "nav":true, "rootEmpty":false}` |

```tsx
// بعد — ✅
const num = (v: unknown, fallback = "—"): string =>
  typeof v === "number" && Number.isFinite(v) ? v.toLocaleString("fa-IR") : fallback;

ظرفیت {num(c.capacity)}
```

### ۱.۳ باگ دوم — `AttendanceChart`

```tsx
// قبل — 💥
export function AttendanceChart({ series }: { series: AttendancePoint[] }) {
  const data = series.map(...)

// بعد — ✅
export function AttendanceChart({ series }: { series?: AttendancePoint[] | null }) {
  const data = (Array.isArray(series) ? series : []).map(...)
```

```tsx
// و در Dashboard.tsx
<AttendanceChart series={a?.series ?? []} />
```

### ۱.۴ ریشه — `ErrorBoundary`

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
| **«تلاش دوباره»** | با `focus-ring` |
| **`<details>`** | جزئیات فنی برای کاربر عادی پنهان |
| **بدون `console.*`** | گیت `G28 PRIVACY_NO_SECRET_LOGGING` |

**تست:** `tests/errorBoundary.test.tsx` — ۲ تست (مثبت + منفی)

---

## ۲. 🟢 گیت `axe-core` — دسترسی‌پذیری خودکار

### ۲.۱ نصب

```bash
npm i -D axe-core vitest-axe @guidepup/virtual-screen-reader
# added 10 packages in 5s
```

| پکیج | نسخه | لایسنس | dependency |
|---|---|---|---|
| `axe-core` | 4.14.1 | **MPL-2.0** | **۰** |
| `vitest-axe` | 0.1.0 | MIT | ۶ |
| `@guidepup/virtual-screen-reader` | 0.33.0 | MIT | ۴ |

**قبل:** MP یک تست دستی با **۵ قاعده** داشت.
**بعد:** axe-core با **۱۰۰+ قاعدهٔ WCAG 2.1 A/AA**.

### ۲.۲ ⚠️ درسی که تقریباً فریبم داد

```
PROBE[dashboard] len=0 h=0 btn=0 tbl=0
✗ 13 tests "passed"
```

**۱۳ صفحه «pass» شدند که همه خالی بودند.**

**اگر probe را ننوشته بودم، این را «گیت سالم» گزارش می‌کردم.**

**اصلاح در گیت:**

```tsx
const len = (container.textContent || "").trim().length;
expect(len, "صفحه خالی رندر شد — stub ناقص است").toBeGreaterThan(300);
const r = await axe(container, OPTS);
expect(r.violations).toEqual([]);
```

### ۲.۳ دو تلهٔ دیگر

| تله | واقعیت |
|---|---|
| مسیر `/dashboard` | ❌ — `/staff/dashboard` |
| توکن در `localStorage` | ❌ — `sessionStorage` کلید `mp_token` (MEM-16) |

### ۲.۴ محدودیت مستند

**jsdom رنگ محاسبه‌شده ندارد** → `color-contrast` خاموش است.
برای کنتراست باید Chromium واقعی اجرا شود. **این را پنهان نمی‌کنم.**

---

## ۳. 🔴 `role="meter"` — پنل حجم خاموش بود

### ۳.۱ یافته

```bash
$ grep -rn 'role="progressbar"|aria-valuenow|<meter' src/
# (خالی — صفر)
```

`VolumePanel.tsx` — **مهم‌ترین صفحهٔ محصول** (MV/MEV/MAV/MRV):

```tsx
// قبل
<div className="h-2.5 rounded-full bg-surface/70">
  <div className="absolute bg-white/10" style={{ left: ... }} />
  <div className="absolute bg-emerald-400" style={{ width: ... }} />
</div>
```

**دو `<div>` خالی.** بدون role، بدون `aria-valuenow`، بدون متن.
**صفحه‌خوان می‌شنود: «حجم هفتگی و نشانگرهای علمی» — و بعد هیچ.**

### ۳.۲ بعد

```tsx
<div
  role="meter"
  aria-label={`${row.muscle} — ست مؤثر هفتگی`}
  aria-valuenow={row.effective_sets}
  aria-valuemin={0}
  aria-valuemax={lm.mrv}          // سقف واقعی، نه ۱۰۰ دلبخواه
  aria-valuetext={`${row.effective_sets} ست مؤثر از ${row.planned_sets} …؛ بازهٔ MRV ${lm.mrv} ست`}
>
  <div aria-hidden="true" style={...} />
  <div aria-hidden="true" style={...} />
</div>
```

**چرا `meter` نه `progressbar`:**

| | صفحه‌خوان می‌گوید |
|---|---|
| `progressbar` | «۴۰٪ کامل» |
| **`meter`** | **«۱۴ از ۲۲»** |

**تست:** `tests/volumeMeterA11y.test.tsx` — ۴ تست، همه pass.

---

## ۴. 🟡 `heading-order` — ۳۱ فایل

```
h1: فقط ۲ فایل (Login، TopBar)
h2: ۱۱ فایل
h3: ۳۳ فایل — ۳۱ تای آن h3 بدون h2
```

**اصلاح‌شده:** `Dashboard.tsx:98` · `CheckIn.tsx`
**باز:** ۲۹ فایل — یک خط تغییر هر کدام

```bash
grep -rl "<h3" src/pages src/components | while read f; do
  grep -q "<h2" "$f" || echo "$f"
done
```

---

## ۵. 🟡 `Sidebar` — ۱۲ آیکون متنی

```tsx
// قبل
{ id: "chat",     label: "چت",      icon: "✉" }
{ id: "settings", label: "تنظیمات", icon: "⚙" }
```

**سه مشکل:** فونت‌های مختلف ناهمسان · اندازه با `font-size` · صفحه‌خوان «ستارهٔ سیاه» می‌خواند.

```tsx
// بعد — ۱۳ مسیر SVG از Lucide (ISC)
const ICON_PATHS: Record<PageId, string> = {
  dashboard: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  // … ۱۳
};

function NavIcon({ id }: { id: PageId }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false">
      <path d={ICON_PATHS[id]} />
    </svg>
  );
}
```

**بازبینی کل repo:** `@ant-design/icons` نصب است ولی در فقط **۳ فایل** استفاده شده.

---

## ۶. 🟢 گیت لایهٔ ۶ — `sloplint`

```bash
bash docs/mp-inv-redo/HANDOFF/04-REVIEW-SYSTEM/run-sloplint.sh
```

**نتیجهٔ اندازه‌گیری‌شده:**

```
کل src          424 FAIL  ← گمراه‌کننده
─────────────────────────
components       48  🔥 محصول
pages            22  🔥 محصول
lib/stores/auth   0
audit            20  ⬜ نمونه
visual-concepts 329  ⬜ نمونه
─────────────────────────
محصول            70  ← عدد واقعی
```

**⚠️ سه جای sloplint اشتباه می‌کند:**

| gate | ادعا | واقعیت |
|---|---|---|
| **26a** | «هیچ `:focus-visible`» | ❌ **مثبت کاذب** — `.focus-ring` در `index.css:79` هست |
| **19** | «dash `—` ممنوع» | 🟡 سلیقهٔ غربی — در فارسی رایج |
| **63** | «`·` ممنوع» | 🟡 همان |

---

## ۷. 📄 پنج پروژهٔ ارزیابی‌شده

| پروژه | ستاره | لایسنس | حکم | چرا |
|---|---|---|---|---|
| **Astryx** | ۱۹٬۶۰۰ | MIT | ❌ **رد** | React 19 + StyleX، ۳۱ فایل antd |
| **magic-mcp** | ۶٬۷۲۵ | ISC | ❌ **رد** | API key + **اعتبار پولی** |
| **BoardUI** | ۱٬۴۰۷ | MIT | ❌ **رد** | React 19 + Next 16 + react-aria |
| **hairline** | ۴٬۲۸۰ | MIT | ✅ **مشروط** | صفر dependency، ولی **هیچ فیگور ورزشی ندارد** |
| **hallmark** | ۶۵٬۰۰۰ | MIT | ✅ **`sloplint` فقط** | skill برای AI، نه کتابخانه |

### ۷.۱ هشدار نسبت‌ها — **بدترین تا الان**

```
hallmark      65,000 / watchers  121  =   537:1
hairline       4,280 / watchers    7  =   611:1
boardui        1,407 / watchers    0  =    ∞:1  ⚠️⚠️
```

### ۷.۲ `hairline` — تنها که واقعاً اجرا شد

```bash
npm i @lucasmarkes/hairline   # added 1 package in 754ms
```

```
PROBE: [{plot, svg, 350}, {terrain, svg, 350}, {hub, svg, 350}]
LOGS:  (خطا: صفر)
```

**ولی ۳۳ فیگورش همه فنی/اداری هستند** — هیچ هالتر، عضله، بدن، باشگاه.
`hairline-create` می‌تواند بسازد، ولی نه آماده است.

**📸 `showcase/hairline-mp.png`** — دموی réel با پالت MP.

---

## ۸. 📄 ابزارهایی که برای ۱۱ بند باز پیدا شد

| بند | ابزار | لایسنس | رایگان؟ | کلید؟ |
|---|---|---|---|---|
| `QA-04` | **Guidepup** | MIT | ✅ | ❌ |
| `QA-04` سبک | `@guidepup/virtual-screen-reader` | MIT | ✅ | ❌ |
| `OPS-01`+`WEB-11` | **Caddy + sslip.io** | Apache-2.0 | ✅ | ❌ |
| `OPS-02` | **Locust** | MIT | ✅ | ❌ |
| `QA-03` | ❌ **ابزار ندارد** | — | — | — |
| `WEB-03`·`QA-02`·`WEB-10` | ❌ **دستگاه** | — | — | — |

**⚠️ تلهٔ `sslip.io`:** سقف **۲۵۰٬۰۰۰ گواهی در هفته** — مرتب rate-limit می‌شود.
**راه‌حل:** `nip.io` — همان مکانیزم، شمارندهٔ جدا.

---

## ۹. 📋 کامیت‌ها

| # | کامیت | چه |
|---|---|---|
| ۱ | `dfd6dfb` | Sidebar SVG |
| ۲ | `a527392` | **ErrorBoundary + سه باگ صفحهٔ سفید** |
| ۳ | `9219d25` | **role="meter"** |

**⚠️ همه local — push به MP 403 است.**

---

## ۱۰. 🎯 سؤالات باز برای مشورت

| # | سؤال | تصمیم کی |
|---|---|---|
| ۱ | **لندینگ پیج** — چه ساختاری؟ | **مالک** |
| ۲ | **۳۱ فایل heading-order** — همه اصلاح شود؟ | من؟ |
| ۳ | **۸۶ نقطهٔ `.map()` دیگر** — اعتبارسنجی مرکزی؟ | من؟ |
| ۴ | **visual-concepts (۶۴۷ خط)** — نگه داریم یا حذف؟ | **مالک** |
| ۵ | **`hairline`** — فیگور ورزشی بسازیم؟ | **مالک** |
