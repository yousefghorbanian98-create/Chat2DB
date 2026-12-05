# 🚀 START HERE — نقطهٔ ورود بیلدر

> **وقف کن. این صفحه را کامل بخوان. ۴ دقیقه وقت می‌گیرد و ساعت‌ها وقتت را نجات می‌دهد.**

---

## قانون صفر — FETCH-ALL-BEFORE-ANY-CLAIM

قبل از هر ادعای «وجود ندارد»:

```bash
git config --get remote.origin.fetch   # فقط main است؟
git fetch --all
git branch -r | grep <name>
```

`git branch -r` فقط آنچه fetch شده را نشان می‌دهد، **نه آنچه روی remote هست.**
این تله ۵ نوبت وقت گرفت (LN-1).

---

## ⚡ اگر فقط ۳۰ ثانیه داری

```
۱. فایل 02-STATE/BUILD-STATE.md را باز کن
۲. اولین ردیف با وضعیت ≠ DONE را بردار
۳. برو به 03-MICRO-LOOP/LOOP.md و چرخه را اجرا کن
۴. تا شرایط توقف در LOOP.md بند ۱۴ نرسیده، نپرس «ادامه بدهم؟»
```

**تو مجوز ایستا داری.** مالک از قبل به تو اجازه داده همهٔ کارهای محلی، برگشت‌پذیر و درون SCOPE را بدون پرسیدن انجام بدهی.

---

## 📖 خواندن کامل — به این ترتیب

### مرحلهٔ ۱: بفهم کجایی (۱۰ دقیقه)

| فایل | چرا |
|---|---|
| `01-CONFIG/CONFIG.md` | ۱۴ خط تنظیمات این پروژه — مرزها، ممنوعیت‌ها، گیت‌ها |
| `02-STATE/BUILD-STATE.md` | کجا ایستاده، قدم بعدی چیست |
| `02-STATE/CONTINUE-CARD.md` | اگر نشست قطع شد، از اینجا ادامه بده |

### مرحلهٔ ۲: بفهم چطور کار کنی (۱۵ دقیقه)

| فایل | چرا |
|---|---|
| `03-MICRO-LOOP/LOOP.md` | چرخهٔ هفت‌گامی + الگوریتم انتخاب کار بعدی |
| `03-MICRO-LOOP/ANTI-WASTE.md` | چهار قانونی که جلوی «اسنادسازی» را می‌گیرد |
| `03-MICRO-LOOP/STOP-CONDITIONS.md` | پنج حالتی که می‌توانی توقف کنی (و بس) |

### مرحلهٔ ۳: بفهم چطور بازبینی کنی (۲۰ دقیقه)

| فایل | چرا |
|---|---|
| `04-REVIEW-SYSTEM/README.md` | **مهم‌ترین فایل این پوشه** |
| `04-REVIEW-SYSTEM/GATES-REFERENCE.md` | ۱۸ گیت در ۵ لایه |
| `04-REVIEW-SYSTEM/SELF-AUDIT.md` | ۱۲ سؤالی که قبل از DONE از خودت می‌پرسی |

### مرحلهٔ ۴: ابزار و منبع (وقتی لازم شد)

| فایل | چرا |
|---|---|
| `05-RESOURCES/TOOLS.md` | هر ابزار، لایسنس، حکم، و چرا |
| `05-RESOURCES/PROJECTS.md` | ۵۵ پروژهٔ ارزیابی‌شده — ۵ تا مفید، ۵۰ تا نه |
| `05-RESOURCES/SOURCES.md` | لینک‌های pin‌شده — هیچ‌وقت شورت‌لینک نزن |

### مرحلهٔ ۵: زمینه و تله‌ها

| فایل | چرا |
|---|---|
| `07-APPENDIX/TRAPS.md` | ۱۲ تله‌ای که خودم خوردم — تو نخور |
| `07-APPENDIX/HISTORY.md` | چه چیزی ساخته شد، با چه شاهد |

---

## ⚠️ سه چیز که **باید** بدانی قبل از اولین خط کد

### ۱) `Eminem.zip` فقط روی `main` است

```bash
# ✅ درست — pin شده به blob SHA
https://raw.githubusercontent.com/yousefghorbanian98-create/Chat2DB/9ba85d1b15f94da5c90b20d6b1026e590af0ea7e/Eminem.zip

# ❌ غلط — فردا 404 می‌گیری
https://github.com/yousefghorbanian98-create/Chat2DB/main/Eminem.zip
```

### ۲) MP HEAD روی ریموت نیست

```bash
git push origin arena/3c08bfbd-mp
# → 403 Resource not accessible by integration
```

**یعنی:** ۲ کامیت (`0d0b62b` نقشه+OTP+پالت، `557937f` ۴ باگ مرورگر) **فقط محلی‌اند**.
اگر روی `/tmp/mp` کار می‌کنی، **قبل از هر چیز** یک backup بگیر:

```bash
cd /tmp/mp && tar czf ~/mp-backup-$(date +%Y%m%d-%H%M).tar.gz mp-app/
```

**این B-1 است — بلاکر شمارهٔ یک.** تا حل نشود، هیچ کاری به مالک نمی‌رسد.

### ۳) `tsc` و `eslint` الان سبزند — سبز نگهشان دار

```bash
cd /tmp/mp/mp-app/studio
npx tsc -b          # باید ۰ باشد
npx eslint .        # باید 0 error 0 warning باشد
npx vitest run      # باید 598 pass / 15 skip / 0 fail باشد
```

اگر یکی قرمز شد، **قبل از کار جدید** درستش کن.

---

## 🎯 اولین کار تو

| وضعیت | اولین کار |
|---|---|
| دسترسی push به MP داری | `B-1` را ببند، بعد `P0-1` |
| نداری | `P0-1` را روی `/tmp/mp` انجام بده، commit کن، شاهد ثبت کن، و در STATE بنویس `PUSHED: blocked_by_environment` |

---

## 🚫 چه چیزهایی را **نکن**

| ❌ | چرا |
|---|---|
| «ادامه بدهم؟» بپرسی | نقض مجوز ایستا. کار بعدی را خودت انتخاب کن. |
| فقط سند بنویسی | دو چرخهٔ متوالی بدون کد = `LOOP_STALLED` |
| PASS بنویسی بدون اجرا | `claimed_sha != tested_sha` → `NOT_RUN` |
| به `main` push کنی | ممنوع مطلق |
| `git add -A` بزنی | فقط مسیرهای صریح |
| کلاس Tailwind حدس بزنی | اول `grep` بزن که در CSS ساخته‌شده هست (تلهٔ ۱) |
| ستارهٔ `morluto/rea` را سند بدانی | ۲۶۸:۱ = farmed |

---

## 📞 فقط در این پنج حالت سؤال بپرس

1. صف تمام شد یا همه `BLOCKED`
2. مالک گفت «توقف»
3. کار بعدی فقط با تصمیم برگشت‌ناپذیر جلو می‌رود (`OWNER_ONLY`)
4. محدودیت سخت محیط بدون جایگزین
5. **تعارض بین دو منبع حقیقت که خودت نمی‌توانی حل کنی**

در بقیهٔ حالت‌ها: **کار بعدی را انتخاب کن و شروع کن.**

---

## ⚠️ `{tmp}` پایدار نیست

هر مسیری مثل `/tmp/mp` در این پکیج **یک قرارداد** است، نه یک واقعیت.
محیط بین نشست‌ها پاک می‌شود. **قبل از هر چرخه:**

```bash
# اگر /tmp/mp نیست، کلون تازه بزن
[ -d /tmp/mp ] || git clone https://github.com/yousefghorbanian98-create/MP.git /tmp/mp
cd /tmp/mp
git config --set remote.origin.fetch "+refs/heads/*:refs/remotes/origin/*"   # قانون صفر
git fetch --all
```

**و هر چیزی که در `/tmp` می‌سازی، قبل از پایان نشست داخل Chat2DB کپی کن.**
این درس از دست دادن ۱۵۰۰ خط کد آمد.

---

## ⚠️ ارجاع‌هایی که در این پکیج **نیستند**

| فایل | چرا |
|---|---|
| `02-STATE/CONTINUE-CARD.md` | جایگزین: `06-EVIDENCE-TEMPLATES/STATE-CARD.md` |
| `04-REVIEW-SYSTEM/SELF-AUDIT.md` | ساخته نشد |
| `07-APPENDIX/HISTORY.md` | ساخته نشد |
| `BUILD-LOG.md` | جایگزین: `02-STATE/BUILD-STATE.md` ← لاگ چرخه‌ها |
| `LINEAGE-BRIDGE.md` · `MERGE-SCRIPT.sh` | در `/tmp` ماندند (LN-1) |
| `Eminem.zip` | روی `main` است، نه در این پکیج |

**اگر به هرکدام رسیدی و نبود، این جدول را بخوان — نه اینکه بگردی.**
