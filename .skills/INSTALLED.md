# skills نصب‌شده

از [`emilkowalski/skills`](https://github.com/emilkowalski/skills) — MIT، ۶۲.۶k★، ۲۱ مهارت.

**تاریخ نصب:** ۲۰۲۶-۱۲-۰۳ · **کامیت upstream:** `f2a50de`

## چرا این‌جا

مهارت‌های مارک‌داون که ایجنت می‌خواند. **هیچ وابستگی npm اضافه نمی‌کنند**
و `package.json` را دست نمی‌زنند. bundle تغییری نمی‌کند.

روش رسمی `npx skills@latest add emilkowalski/skills` است؛ در این محیط
اجرا نمی‌شود (فقط npm/pypi/github مجاز است)، پس کلون مستقیم شد — نتیجه
یکسان است، چون محتوا فقط مارک‌داون است.

## فهرست

| مهارت | چه می‌کند |
|---|---|
| `emil-design-eng` | مهارت اصلی — انیمیشن و طراحی |
| `animate` | ساخت انیمیشن از صفر، با انتخاب درست منحنی و مدت |
| `review-animations` | **بازبینی سخت‌گیرانه** — «default to flagging» |
| `improve-animations` | بازبینی کل کد + برنامهٔ اولویت‌دار |
| `find-animation-opportunities` | کجا حرکت لازم است — و کجا نه |
| `remove-animations` | حذف انیمیشن‌های بی‌مصرف |
| `choreograph` | هماهنگی چند المان که با هم حرکت می‌کنند |
| `animation-performance` | رفع افت فریم |
| `animation-vocabulary` | واژهٔ درست برای خواستن انیمیشن |
| `apple-design` | اصول اپل برای طراحی و حرکت |
| `gestures` | drag، swipe، sheet با تعقیب ۱:۱ انگشت |
| `pick-ui-library` | انتخاب کتابخانه به‌جای ساختن دستی |
| `prototype` | چند نسخه از یک تکه + سوئیچر |
| `mobile-native` | رفع باگ‌های موبایل وب |
| `break-ui` | تلاش برای شکستن UI با دادهٔ بدترین حالت |
| `fix-layout-shift` | اندازه‌گیری CLS و رفع علت |
| **`learn-taste`** | **تبدیل اصلاحات کاربر به قاعده در DESIGN.md** |
| `ask-emil` · `ask-sonner` · `animate-expo` · `write-swift` | مسیریابی · Sonner · React Native · Swift |

## چطور استفاده می‌کنیم

- **`DESIGN.md` در `mp-app/studio/`** خروجی `learn-taste` است — ۱۹ قاعده.
- **`tests/designRules.test.ts`** پنج‌تای آن‌ها را خودکار می‌سنجد
  (قاعدهٔ ۴ `learn-taste`: «a check beats a sentence»).
- **`review-animations`** روی کد خودمان اجرا شد و ۳ نقض واقعی پیدا کرد.
  جزئیات: `docs/mp-inv-redo/HANDOFF/06-EVIDENCE-TEMPLATES/evidence/2026-12-02/SK-1/`

## به‌روزرسانی

```bash
git clone --depth 1 https://github.com/emilkowalski/skills.git /tmp/emil-skills
cp -r /tmp/emil-skills/skills/* .skills/
cp /tmp/emil-skills/{ui-cheatsheet.md,performance-cheatsheet.md,LICENSE} .skills/
```
