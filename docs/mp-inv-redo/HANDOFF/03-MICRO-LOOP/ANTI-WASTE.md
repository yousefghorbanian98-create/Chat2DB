# 🛡️ ANTI-WASTE — چهار قانونی که جلوی «اسنادسازی» را می‌گیرد

> **داستان واقعی:** در Muscle Paradise، یک نشست کامل ۱۱ commit زد، ۹٬۴۹۱ خط evidence نوشت،
> **صفر خط کد** — و ۹۷ checkbox هنوز باز. این فایل جلوی تکرارش را می‌گیرد.

---

## قانون ۱ — هر چرخه یک تغییر واقعی

```
✅ تغییر کد     (فایل .ts/.tsx/.css)
✅ تغییر تست    (فایل .test.tsx)
✅ تغییر config (فایل .json/.ts/.cjs)
✅ ثبت BLOCKED  (فقط اگر خطای دقیق دارد)
❌ نوشتن سند جدید
❌ به‌روزرسانی STATE بدون تغییر کد
❌ «بررسی کردم و چیزی نیاز نبود»
```

### تشخیص خودکار

```bash
# آیا این commit یک تغییر واقعی دارد؟
git show --stat HEAD | grep -E "\.(ts|tsx|js|jsx|css|json|cjs)$"
#   نتیجه دارد → ✅
#   خالی       → ❌ فقط سند
```

---

## قانون ۲ — دو چرخهٔ متوالی سند مجاز نیست

```
چرخه ۱: سند   → مجاز (شاید زمینه)
چرخه ۲: سند   → ⚠️ هشدار
چرخه ۳: سند   → 🚨 LOOP_STALLED = yes
```

### اگر گیر کردی

```
LOOP_STALLED = yes
↓
بازگشت به نزدیک‌ترین آیتم کدمحور در STATE
↓
اگر هیچ آیتم کدمحوری نیست → شرایط توقف (بند ۱۴)
```

**آیتم‌های کدمحور این پروژه:**

```
P0-1  حذف hint            ← XS، ۱۰ دقیقه
P0-2  اعداد فارسی          ← XS، ۱۵ دقیقه
P0-3  کامنت عمداً          ← XS، ۵ دقیقه
P1-1  CSP                 ← S، ۳۰ دقیقه
P1-3  normalizeFa         ← S، ۲۰ دقیقه
P2-1  MuscleMap در Members ← S، ۳۰ دقیقه
P2-2  OtpInput در Dialog   ← S، ۲۵ دقیقه
```

---

## قانون ۳ — «ابزار نیست» دلیل پذیرفته‌شده نیست

### ❌ غلط

```
P1-1: BLOCKED — Chromium در sandbox نیست
```

### ✅ درست

```
P1-1: BLOCKED
تلاش ۱: `which chromium` → not found
تلاش ۲: `npx playwright install` → apt-get blocked (EPERM)
تلاش ۳: `npx @sparticuz/chromium` → نصب شد، اجرا شد ✅
       BUT electron در sandbox اجرا نمی‌شود:
       Error: Missing X server or $DISPLAY
       at app.whenReady (electron/main.cjs:12)
نتیجه: STAGING_REQUIRED — روی دستگاه مالک اجرا شود
```

**تفاوت:** «موجود نیست» **فرض** است. «`Missing X server or $DISPLAY`» **شاهد** است.

### چک‌لیست قبل از نوشتن BLOCKED

```
□ در npm registry گشتم؟
□ در PyPI گشتم؟
□ در GitHub Releases گشتم؟
□ نسخهٔ جایگزین OSS امتحان کردم؟
□ نسخهٔ کم‌حجم‌تر امتحان کردم (مثلاً @sparticuz/chromium به‌جای chromium)؟
□ با headless امتحان کردم؟
□ خطای **دقیق** را دارم؟ (نه «کار نکرد»)
```

اگر یکی از این‌ها «نه» است → BLOCKED ننویس، **امتحان کن**.

---

## قانون ۴ — چرخهٔ عوض‌شده را دوباره اجرا نکن

### ❌ اتلاف

```bash
# چرخه ۱
npx tsc -b && npx eslint . && npx vitest run    # ۹۰ ثانیه

# چرخه ۲ — فقط یک کامنت اضافه شد
npx tsc -b && npx eslint . && npx vitest run    # ۹۰ ثانیه دوباره!

# چرخه ۳ — فقط CSS
npx tsc -b && npx eslint . && npx vitest run    # ۹۰ ثانیه دوباره!
```

### ✅ بهینه

```bash
# چرخه ۱ — کامل
npx tsc -b && npx eslint . && npx vitest run

# چرخه ۲ — فقط تغییر یک فایل
npx tsc -b && npx vitest run tests/muscleMap.test.tsx

# چرخه ۳ — فقط CSS
npx eslint src/audit/ && npx vitest run tests/a11y.test.tsx

# چرخه ۴ — checkpoint کامل (هر ۳ آیتم یا قبل از push)
npx tsc -b && npx eslint . && npx vitest run
```

### قاعده

```
تغییر در .ts/.tsx  →  tsc + eslint + تست مرتبط
تغییر در .css      →  eslint (اگر CSS-in-JS)
تغییر در config    →  build
تغییر در docs      →  هیچ
قبل از push        →  checkpoint کامل
```

---

## 📊 شمارندهٔ اتلاف

هر چرخه این را در شاهد بنویس:

```
CODE_CHANGED: +<n> / -<n>       ← باید > 0 باشد
DOC_CHANGED:  +<n> / -<n>       ← باید < CODE_CHANGED باشد
GATES_RUN:    <n>
TIME:         <n> دقیقه
```

**اگر `CODE_CHANGED: 0` و `DOC_CHANGED: > 0` → این چرخه اتلاف بود.**

---

## 🚨 علامت‌های هشدار

| علامت | معنی | اقدام |
|---|---|---|
| ۳ چرخه پشت‌سرهم بدون commit کد | LOOP_STALLED | برگرد به کدمحور |
| `claimed_sha != tested_sha` | شاهد جعلی | NOT_RUN بنویس |
| STATE پر از transcript | اتلاف فضا | فقط یک خط برای هر چرخه |
| «قبل از شروع، بگذار دوباره بررسی کنم» | تجزیه‌فلجی | شروع کن، وسط راه یاد می‌گیری |
| فایل ۱۰۰۰+ خطی را کامل خواندی | اتلاف context | `grep`/`sed -n` |
