# DB-2 — صفحهٔ تصمیم‌ها + اتصال به محصول

```
╔══════════════════════════════════════════════════╗
║ CYCLE #2              2026-12-02 20:55           ║
╠══════════════════════════════════════════════════╣
║ ۱. وضعیت    HEAD=6d38f88  clean=y                ║
║ ۲. NEXT      DB-2 — DecisionBox هیچ‌جا نصب نبود    ║
║ ۳. طراحی    files=7  tests=navigation  risk=متوسط ║
║ ۴. کد       +۲۲۰ خط  تست=۷ تازه                  ║
║ ۵. گیت      tsc=0  eslint=0/0  vitest=628  build=✓║
║ ۶. شاهد     همین فایل + عکس                      ║
║ ۷. push      local فقط (B-1)                     ║
╚══════════════════════════════════════════════════╝
```

## آنچه ساخته شد

| فایل | چه |
|---|---|
| `src/components/base/DecisionBox.tsx` | جعبهٔ تصمیم (CYCLE #1) |
| `src/data/decisions.ts` | **۶ تصمیم واقعی** با گزینه و پیشنهاد |
| `src/pages/Decisions.tsx` | صفحه + شمارنده |
| `src/components/Sidebar.tsx` | آیتم منو + آیکون `help-circle` |
| `src/components/TopBar.tsx` | عنوان صفحه |
| `src/stores/appStore.ts` | `PAGE_IDS` |
| `src/lib/roleNav.ts` | `PAGE_RULES` |
| `src/styles/index.css` | **۵ سطح ظرف** (فاز ۱ پلن) |

## 🐛 شش باگ که فقط **اجرا** پیدا کرد — هیچ‌کدام با `tsc` یا `eslint` پیدا نمی‌شد

| # | باگ | کِی پیدا شد |
|---|---|---|
| ۱ | `h1` می‌گفت «داشبورد» | عکس اول |
| ۲ | `.panel` کلاً وجود نداشت | عکس اول |
| ۳ | `Record<string,…>` + `?? titles.dashboard` → صفحهٔ `decisions` **بی‌صدا** عنوان اشتباه | `tsc` بعد از `Record<PageId,…>` |
| ۴ | **`classes` هم عنوان نداشت** (باگ **قبلی**، نه من) | `tsc` پس از #۳ |
| ۵ | `border-white/8` وجود ندارد → **vite build شکست** | `vite build` |
| ۶ | دو `h1` در یک صفحه | عکس دوم |

## مهم‌ترین درس — باگ #۳

```tsx
// قبل
const titles: Record<string, { title: string; sub: string }> = { … };
const t = titles[page] ?? titles.dashboard;   // ← سکوت

// بعد
const titles: Record<PageId, { title: string; sub: string }> = { … };
const t = titles[page];                        // ← خطای build
```

**`Record<string, …>` اجازه می‌دهد هر کلیدی اضافه شود، و `?? fallback` هر اشتباهی را می‌پوشاند.**
صفحهٔ `decisions` «داشبورد» شد و **هیچ‌کس نفهمید**.

با `Record<PageId, …>` این اتفاق **در build** می‌شکند:
```
error TS2741: Property 'classes' is missing
```
و همین باگ **قبلی** را لو داد: صفحهٔ «کلاس‌ها» هم از قبل بی‌صدا «داشبورد» بود.

## ⚠️ باگ در گیت Q11 (نه در کد من)

```
"src/components/base/DecisionBox.tsx: select 1 > بودجهٔ 0"
```

الگو `/<select\b/g` روی **کل متن فایل** اجرا می‌شود، شامل **کامنت**.
کامنت من `نه <select>:` بود → گیت آن را کنترل خام شمرد.

**راه‌حل موقت:** کامنت بازنویسی شد.
**پیشنهاد به مالک:** `OWNER_DECISION` —
```ts
// الان
{ key: "select", pattern: /<select\b/g }
// باید
{ key: "select", pattern: /<select\b/g, stripComments: true }
```
وگرنه هر کامنت توضیحی در آینده گیت را قرمز می‌کند.

## ✅ تأیید در Chromium واقعی

```json
{"counter":"۰ از ۶ تصمیم گرفته شد","keys":[],"checkedRadios":0,
 "h1count":1,"h1s":["تصمیم‌های باز"],"panels":6,"radios":23}
```

## گیت خام

```
$ npx tsc -b
0 خطا

$ npx eslint src/components/base/DecisionBox.tsx src/pages/Decisions.tsx src/data/decisions.ts
0/0

$ npx vitest run
Test Files  90 passed | 4 skipped (95)
     Tests  628 passed | 15 skipped | 0 failed

$ npx vite build
✓ built in 18.09s
dist/index.html + assets  (۲٬۰۳۰ KB خام، ۵۶۲ KB gzip)
```

## ⚠️ آنچه build **نمی‌سازد**

```
dist/ فقط index.html
dist/visual-concepts.html  ← نیست
dist/audit.html            ← نیست
dist/tokens.html           ← نیست
```
**این همان «فاز ۳» پلن است: وصل کردن دارایی‌های یتیم.**
