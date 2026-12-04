# SK-1 — نصب skills و اجرای آن روی کد خودمان

```
╔══════════════════════════════════════════════════╗
║ CYCLE #7              2026-12-03 11:40           ║
╠══════════════════════════════════════════════════╣
║ ۱. وضعیت    HEAD=5c09951                         ║
║ ۲. NEXT      مالک: «این را نصب کن»                ║
║ ۳. طراحی     ۲۱ مهارت، MIT، ۶۲.۶k★               ║
║ ۴. کد        ۰ خط محصول · DESIGN.md + ۱ تست      ║
║ ۵. گیت       tsc=0  vitest=633  build=✓          ║
║ ۶. شاهد     همین فایل + DESIGN.md                 ║
╚══════════════════════════════════════════════════╝
```

## چه نصب شد

`https://github.com/emilkowalski/skills` — MIT، ۶۲.۶k★، ۲۱ مهارت، ۴۷۷KB.

در `.skills/` در ریشهٔ Chat2DB. `skills.sh` می‌گوید `npx skills@latest add`
که این محیط اجرا نمی‌کند (فقط npm/pypi/github مجاز). کلون مستقیم +
نصب دستی پیامد یکسانی دارد: فایل‌های مارک‌داون که ایجنت می‌خواند.

**هیچ وابستگی اضافه نشد.** این مهارت‌ها مارک‌داون‌اند، نه پکیج npm.
`package.json` دست‌نخورده. bundle هیچ چیزی اضافه نکرد.

## ۲۱ مهارت

| دسته | مهارت‌ها |
|---|---|
| انیمیشن | animate · review-animations · improve-animations · find-animation-opportunities · remove-animations · choreograph · animation-performance · animation-vocabulary |
| طراحی | emil-design-eng · apple-design · pick-ui-library · prototype · learn-taste |
| کارایی | fix-layout-shift · mobile-native |
| تست | break-ui |
| سایر | gestures · animate-expo · write-swift · ask-emil · ask-sonner |

## ⚠️ مهم‌ترین بخش: مهارت **اول** کد ما را جریمه کرد

`review-animations` با «default to flagging» اجرا شد. سه نقض **واقعی**:

### ۱. ۶ قاعدهٔ `:hover`، صفر گیت (استاندارد ۸)

روی لمسی، `:hover` بعد از tap **گیر می‌کند** و المان در حالت هاور می‌ماند.
نه فقط استایل اشتباه — **خطای بصری دائمی**.

اصلاح: هر ۶ تا داخل `@media (hover: hover) and (pointer: fine)`.

**تست `designRules` دو مورد دیگر پیدا کرد که grep پیدا نکرده بود:**
- `::-webkit-scrollbar-thumb:hover`
- `.rmdp-arrow-container:hover` (کتابخانهٔ تقویم)

### ۲. `reduced-motion` من حرکت را **صفر** می‌کرد، نه ملایم‌تر (استاندارد ۸)

```css
@media (prefers-reduced-motion: reduce) { .lp-frame { animation: none; } }
```

استاندارد: **«fewer and gentler, not zero — keep transitions that aid comprehension.»**

من `animation: none` زده بودم → همه‌چیز ناگهانی ظاهر می‌شد → کاربر
هیچ نشانه‌ای نداشت که چیزی آمد. اصلاح: `animation: lp-fade 0.18s` — حرکت
رفت، fade ماند.

### ۳. دکمه‌ها بازخورد فشردن نداشتند (استاندارد ۵)

«Button press feedback: `transform: scale(0.97)` on `:active`, 160ms.»

دکمه‌ای که در لحظهٔ فشار تغییری نمی‌دهد، به کاربر می‌گوید «ثبت نشد».

## `learn-taste` → `DESIGN.md`

۱۹ قاعده، هر کدام با **حرف مالک** به‌عنوان منبع — نه نظر من.
قاعدهٔ ۴ مهارت می‌گوید **«A check beats a sentence»** — پس ۵ قاعده
به تست تبدیل شدند:

`tests/designRules.test.ts`:
- R-2: هیچ `ease-in` روی UI
- R-4: هیچ `:hover` بیرون از گیت
- R-5: هیچ `animation: none` در reduced-motion
- R-12: هیچ `/8` خارج از مقیاس opacity تیلویند
- R-9: `TopBar` از `Record<PageId,…>` استفاده می‌کند و `??` ندارد

## باگ خودِ تست

نسخهٔ اول تست R-4، **کامنت** خودش را به‌عنوان نقض گزارش کرد —
چون کلمهٔ `:hover` در توضیح بود. همان باگ گیت Q11 که `<select` را در
کامنت پیدا کرد.

اصلاح: کامنت‌ها قبل از تطبیق حذف می‌شوند.

**این دومین بار است که یک گیت متن را با کامنت اشتباه می‌گیرد.**
در `DESIGN.md` به‌عنوان R-16 ثبت شد.
