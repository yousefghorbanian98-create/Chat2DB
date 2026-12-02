# DB-1 — DecisionBox

```
╔══════════════════════════════════════════════════╗
║ CYCLE #1              2026-12-02 20:40           ║
╠══════════════════════════════════════════════════╣
║ ۱. وضعیت    HEAD=9219d25  remote=403  clean=y    ║
║ ۲. NEXT      DB-1 — ۶ تصمیم باز، هیچ‌جا در محصول  ║
║ ۳. طراحی    files=2  tests=جدید  risk=صفر        ║
║ ۴. کد       +290 خط  تست=13 تازه                 ║
║ ۵. گیت      tsc=0  eslint=0/0  vitest=13 pass    ║
║ ۶. شاهد     همین فایل                            ║
║ ۷. push      (local فقط — B-1)                   ║
╚══════════════════════════════════════════════════╝
```

## چه شد

```
قبل:  grep -rn "OWNER_DECISION" src/  →  ۰ نتیجه
بعد:  DecisionBox + readDecision + writeDecision در src/components/base/
```

۶ تصمیم باز این جلسه در چت ماندند:
۱. مخاطب لندینگ · ۲. جملهٔ ارزش · ۳. قیمت · ۴. visual-concepts · ۵. hairline · ۶. حذف audit

اگر نشست بسته می‌شد، همه گم می‌شدند و فاز ۰ مسدود می‌ماند.

## چهار تصمیم طراحی

| تصمیم | چرا |
|---|---|
| `role="radiogroup"` نه `<select>` | ۳ گزینه با توضیح ۲ خطی — select اجازهٔ مقایسه نمی‌دهد |
| فلش‌ها دستی | `<div role="radio">` ناوبری مجانی نمی‌دهد؛ RTL: ArrowLeft = جلو |
| `sessionStorage` نه `localStorage` | MEM-16 — دستگاه مشترک باشگاه |
| «هنوز تصمیم نگرفته‌ام» یک گزینه است | اجبار = انتخاب تصادفی = بازکاری |

## تست — ۱۳ مورد

**مثبت (۸):**
```
✓ radiogroup با نام دسترس‌پذیر
✓ هیچ گزینه پیش‌فرض انتخاب نشده
✓ کلیک aria-checked را عوض می‌کند
✓ انتخاب در sessionStorage ذخیره می‌شود
✓ با remount برمی‌گردد
✓ ArrowDown → گزینه بعدی (RTL)
✓ Space → انتخاب
✓ axe: ۰ نقض WCAG
```

**منفی (۵):**
```
✓ بدون sessionStorage نمی‌شکند (state می‌ماند)
✓ قفل‌شده: کلیک تغییری نمی‌دهد
✓ قفل‌شده: aria-disabled + tabIndex=-1
✓ بدون گزینه نمی‌شکند
✓ writeDecision(null) کلید را پاک می‌کند
```

## گیت خام

```
$ npx tsc -b
(بدون خروجی) — exit 0

$ npx eslint src/components/base/DecisionBox.tsx
(بدون خروجی) — exit 0

$ npx vitest run tests/DecisionBox.test.tsx
Test Files  1 passed (1)
     Tests  13 passed (13)
```
