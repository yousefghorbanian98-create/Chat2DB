# CRASH-2 — سه باگ که صفحه را سفید می‌کردند

```
╔══════════════════════════════════════════════════╗
║ CYCLE #5                    2026-12-02 19:40     ║
╠══════════════════════════════════════════════════╣
║ ۱. وضعیت    HEAD=557937f                         ║
║ ۲. NEXT      گیت axe صفحه‌های خالی — چرا؟         ║
║ ۳. طراحی     بازتولید در Chromium واقعی           ║
║ ۴. کد       +ErrorBoundary · ۶ تست                ║
║ ۵. گیت      vitest=604 · Chromium سبز             ║
║ ۶. شاهد     همین فایل                            ║
╚══════════════════════════════════════════════════╝
```

## باگ ۱ — صفحهٔ سفید کامل

```
EXC: TypeError: Cannot read properties of undefined (reading 'toLocaleString')
error: The above error occurred in the <ScheduleTimeline> component
html: <div id="root"></div>          ← خالی
```

بازتولید در Chromium واقعی با `GET /classes → [{id, name, schedule_text}]` (بدون `capacity`):

| | |
|---|---|
| **قبل** | `{"len":0, "nav":false, "rootEmpty":true}` |
| **پیام خطا** | **هیچ — فقط سفید** |
| **بعد** | `{"len":757, "nav":true, "rootEmpty":false}` |

```tsx
ظرفیت {c.capacity.toLocaleString("fa-IR")}   // 💥 اگر capacity نیاید
```

**`rows` بررسی می‌شد ولی `c.capacity` نه.**

## باگ ۲ — همان الگو، جای دیگر

```
TypeError: Cannot read properties of undefined (reading 'map')
The above error occurred in the <AttendanceChart> component
```

```tsx
<AttendanceChart series={a.series} />   // a.series ممکن است undefined باشد
const data = series.map(...)             // 💥
```

**Type می‌گوید `series: AttendancePoint[]` — runtime چیزی دیگر می‌گوید.**

## باگ ۳ — ریشه: هیچ شبکهٔ امنی نیست

```
ErrorBoundary:   ۰     ← هیچ جا نیست!
اعتبارسنجی در api.ts:  ۰
.map() روی داده شبکه‌ای: ۸۹
```

**۸۹ نقطهٔ کرش بالقوه، هیچ شبکهٔ امنی نیست.**

## ✅ اصلاح

`ErrorBoundary` نوشتم و `<Page />` را پیچیدم. **تست: با `AttendanceChart` خراب، پیام خطا می‌بینیم نه صفحهٔ سفید.**

```
{"len":757, "nav":true, "rootEmpty":false}   ERR: (none)
```

## 🎯 یک تست مهم را شکستم و یاد گرفتم

```
FAIL: PRIVACY_NO_SECRET_LOGGING > هیچ console.* در src نیست
```

`ErrorBoundary` من `console.error` داشت — و **MP قاعدهٔ حریم خصوصی دارد که console را ممنوع می‌کند.** این قاعده **درست** است. ErrorBoundary را بدون console نوشتم. **۸ تست pass.**

## 📊 گیت نهایی

```
قبل:  598 passed · 15 skipped
بعد:  604 passed · 15 skipped · 0 failed   (+۶ تست جدید)
```

## 📌 الگویی که در هر سه باگ تکرار شد

> **`TypeScript` فقط در build کار می‌کند.**
> `capacity: number` **وعده** است، نه تضمین.
> و هر وعده‌ای که در runtime بررسی نشود، `undefined` است — و `undefined.toLocaleString()` صفحهٔ سفید است.
