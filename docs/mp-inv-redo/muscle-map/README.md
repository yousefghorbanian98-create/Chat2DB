# نقشهٔ عضلات + دو کامپوننت از Eminem.zip — کد کارکننده

**تاریخ:** ۲۰۲۶-۱۲-۰۲
**شاخهٔ سازنده:** `yousefghorbanian98-create/MP` → `arena/3c08bfbd-mp` (کامیت `0d0b62b`)
**وضعیت:** ساخته، تست، بیلد، لینت — همهٔ دروازه‌ها پاس. ⚠️ **push به MP نشد** (توکن read-only است).

![نقشهٔ حجم عضلات](./05-muscle-map-component.png)

---

## ۱. جواب کوتاه به سؤالت

تو پرسیدی:

> «با استفاده و وارد کردن این سه برنامه [screenshot-to-code, OpenKombai, onlook] تمام قسمت‌های مورد نیازت از LiftShift را به کد تبدیل کن، سپس تمام قسمت‌هایی که از فایل زیپ نیاز داری را به کد تبدیل کن.»

**آن سه ابزار اجرا نشدند** — دلیلش را در بخش ۶ می‌گویم. **ولی کار انجام شد.** این همان تحویل است:

| خواستی | انجام شد؟ |
|---|---|
| LiftShift → کد | ✅ **نقشهٔ عضلات** — ولی از منبع MIT، نه AGPL |
| زیپ → کد | ✅ **کد یک‌بارمصرف** (از `otp/`) + **پالت فرمان** (از «نوا») |
| بخش‌های «مورد نیاز» | ✅ فقط ۳ چیز، با دلیل برای هر انتخاب |

---

## ۲. مهم‌ترین تصمیم: LiftShift را کپی نکردم — از منبع اصلی گرفتم

### کشف

LiftShift مجوزش **AGPL-3.0-only** است. کپی کدش MP را AGPL می‌کرد (پروژهٔ شما proprietary است — `LICENSE` می‌گوید All rights reserved).

**اما** موقع بررسی فهمیدم چیزی مهم‌تر:

```
جستجوی کد GitHub برای «660.46 1206.46» (viewBox آناتومی LiftShift)
  → 218 نتیجه

aree6/LiftShift                  frontend/components/bodyMap/male/maleFront.svg
ipritamsahoo/nutrifit-app        svg viewBox=0 0 660.46 1206.46 fill.txt
SpatariuRares/obsidian-workout-plugin  app/features/dashboard/widgets/muscle-heat-map/body/Body.ts
s4meer-git/onyx                  scripts/build-bodymap.mjs
...
```

**یعنی LiftShift صاحب آن SVG نیست.** ۲۱۸ مخزن دیگر عین همان هندسه را دارند — و **هیچ‌کدام مجوز ندارند.**

### راه‌حل

یک پکیج npm پیدا کردم با همان نوع آناتومی ولی **مجوز صریح MIT**:

```
react-native-body-highlighter@3.2.0
  MIT License · Copyright (c) 2022 ELABBASSI Hicham
  viewBox: 724×1448
  گروه‌ها: ۱۹ جلو / ۱۶ پشت  (بیشتر از LiftShift: دست، پا، گردن، تیبیالیس هم دارد)
  مسیرها: ۱۵۴
```

**داده‌اش را بیرون کشیدم** و به TS تبدیل کردم — پس **وابستگی زمان اجرا نیست**:

```
mp-app/studio/src/components/muscle-map/muscleFigureData.ts   ۱۲۴ KB
  MUSCLE_FIGURES = { maleFront, maleBack, femaleFront, femaleBack }
  هر فیگور: { viewBox, border, groups[{slug, paths[]}] }
```

نتیجه: **هیچ خط AGPL در MP نیست، ولی نقشه همان چیزی است که LiftShift نشان می‌دهد** — چون هر دو از یک چشمه می‌نوشند.

---

## ۳. سه کامپوننت — و چرا فقط این سه

### ۳.۱ `MuscleMap.tsx` — نقشهٔ حجم

**چرا این:** MP الان `VolumePanel.tsx` دارد که عدد هر عضله را می‌دهد، ولی **نقشه ندارد**. مربی باید ۱۴ عدد را بخواند تا بفهمد کدام سمت بدن عقب است.

**اتصال:** عیناً `VolumeMuscleRow` از `lib/api.ts` — **بک‌اند تغییر نمی‌کند، endpoint جدید نمی‌خواهد.**

```
lib/api.ts:737    VolumeMuscleRow { muscle, effective_sets, planned_sets, landmarks{...}, status }
                                  ↓
MuscleMap        data={[{ muscle, effective_sets }]}
```

**تصمیم مهم رنگ:** سقف مقیاس `Math.max(MRV)` است، **نه** بیشترین مقدار داده. اگر سقف را روی داده بگذاری، هفته‌ای که همه کم تمرین کرده‌اند، همه سبز «کافی» می‌شوند. این همان اشتباهی است که در `04-bodymap.png` هم توضیح داده شد.

**مقیاس (۴ پله + خنثی):**

| نسبت به MRV | رنگ | معنا |
|---|---|---|
| ۰ یا غایب | `#2A3441` خاکستری | داده نیست — **نه** «کم» |
| < ۰٫۳۵ | `#0E6B45` سبز تیره | کم |
| < ۰٫۶۵ | `#00B86A` سبز اصلی | کافی |
| < ۰٫۸۵ | `#FBBF24` طلایی | نزدیک سقف |
| ≥ ۰٫۸۵ | `#F87171` قرمز | بیش‌تمرین |

### ۳.۲ `OtpInput.tsx` — کد یک‌بارمصرف

**حفرهٔ واقعی:** در `PhoneChangeDialog.tsx:150` کد در **یک Input تک‌خانه** گرفته می‌شود:

```
maxLength={6}  ·  inputMode="numeric"  ·  یک کادر
```

کاربر حین مکالمهٔ تلفنی، کد ۶ رقمی را در یک کادر می‌زند و خطا را دیر می‌بیند.

**از `otp/` زیپ چه گرفتیم (رفتار، نه کد):**
- خانه‌های جدا
- چسباندن کد کامل → پخش خودکار
- Backspace روی خانهٔ خالی → پرش عقب
- auto-submit

**چه چیزی حذف شد:** انیمیشن «حباب سیال» و پس‌زمینهٔ ambient. در پنل اداری برای کسی که وسط جلسهٔ تمرین است، حواس‌پرکن است.

**چه چیزی اضافه شد:** پذیرش ارقام فارسی/عربی (`۱۲۳۴` → `1234`).

### ۳.۳ `CommandPalette.tsx` — پالت فرمان

**حفرهٔ واقعی:** MP **۱۵ صفحه** دارد، نوار کناری ۱۳ آیتم. `Ctrl+K`، `metaKey` — صفر نتیجه در کل `src`.

**از «نوا» چه گرفتیم:** گروه‌بندی، ↑↓، Enter، Esc.

**چه چیزی اضافه شد:**

```
normalizeFa("يادگيري") → "یادگیری"     (ي عربی → ی)
normalizeFa("كتاب")    → "کتاب"         (ك عربی → ک)
normalizeFa("مُحَمَّد")  → "محمد"        (حذف اعراب)
normalizeFa("برنامه‌ها") → "برنامه ها"    (نیم‌فاصله)
```

کاربر ایرانی با کیبورد عربی هم باید «برنامه» را پیدا کند.

---

## ۴. باگ‌هایی که **فقط با اجرا** پیدا شدند

این بخش مهم‌ترین بخش این سند است. **تایپ‌چک پاس شده بود**، ولی کد غلط بود:

### باگ ۱ — همسترینگ روی پای جلو

```
نسخهٔ اول: نگاشت سراسری  SLUG_TO_MP_MUSCLE = { hamstring: "hamstrings", ... }

رندر گرفت → پای نمای جلو با رنگ قرمز همسترینگ!
چون slug «calves» و «triceps» در جلو و پشت هر دو هستند ولی معنای آناتومیکشان فرق دارد.
```

**رفع:** نگاشت **به‌ازای هر فیگور** شد (`FIGURE_SLUG_TO_MUSCLE`). تست `muscle-map.test.ts` قفلش کرد.

### باگ ۲ — سر زن بریده می‌شد

viewBoxهای منبع (`0 0 724 1448`) حاشیهٔ خالی بزرگی دارند. محتوا فقط ۵۵٪ جعبه را پر می‌کند. با اندازه‌گیری raster (نه حدس) دوباره محاسبه شد:

```
maleFront    0 0 724 1448       → 22 140 684 1238
maleBack     724 0 724 1448     → 742 139 684 1239
femaleFront  -50 -40 734 1538   → -27 61 695 1399     (بدترین حالت)
femaleBack   756 0 774 1448     → 795 179 695 1281
```

### باگ ۳ — نمای پشت زن **اصلاً سر ندارد** (باگ خود کتابخانه)

این را با رسم خط دور خالی کشف کردم: خط دور نمای پشت زن از گردن شروع می‌شود. **مرد پشت هم سر کامل ندارد** — یک گردن بریده دارد (این سبک هنری است).

**تصمیم:** سر بازسازی **نشد.** دو تلاش کردم (کپی از نمای جلو، و ساخت دستی) — هر دو زشت و بی‌تناسب درآمدند. به‌جایش در کد مستند شد. **آناتومی از خودمان درنمی‌آوریم.**

### باگ ۴ — سه خطای a11y در پالت

`eslint` گرفت:

```
jsx-a11y/no-static-element-interactions    div با onClick بدون نقش
jsx-a11y/click-events-have-key-events      بدون keyboard listener
jsx-a11y/interactive-supports-focus        role="option" ولی focusable نیست
```

**رفع:** `<div role="option">` → `<button role="option" tabIndex={-1}>`، و `onKeyDown` روی خود Input.

### باگ ۵ — `scrollIntoView` بدون guard

در jsdom (و بعضی وب‌ویوهای قدیمی) وجود ندارد → کل پالت می‌شکست.

```diff
- el?.scrollIntoView({ block: "nearest" });
+ el?.scrollIntoView?.({ block: "nearest" });
```

---

## ۵. دروازه‌هایی که رد شدند و رفع شدند

MP دو تست معماری دارد که **کد من هر دو را شکست**:

### `uiLibraryGate` (Q11) — ❌ → ✅

```
«input خام HTML کنترل تعاملی است و باید از کتابخانهٔ UI بیاید»
```

`OtpInput` و `CommandPalette` از `<input>` خام استفاده می‌کردند. **رفع:** هر دو به `Input` آنت‌دی تغییر کردند.

### `webRuntimeBoundaryGate` (WEB-01) — ❌ → ✅

```
«هیچ URL مطلقی در src نیست»
```

یک کامنت JSDoc من آدرس GitHub داشت:

```
* https://github.com/HichamELABBASSI/react-native-body-highlighter
```

**رفع:** آدرس از کامنت حذف شد، به `NOTICE-THIRD-PARTY.md` منتقل شد (که خودش لینک دارد و مجاز است).

---

## ۶. چرا آن سه ابزار اجرا نشدند

| ابزار | مجوز | چه لازم دارد | در این محیط |
|---|---|---|---|
| `abi/screenshot-to-code` | MIT ★81.5k | کلید LLM (OpenAI/Anthropic/Gemini) | **کلید: ۰** |
| `gojodennis/OpenKombai` | MIT ★25 | کلید LLM | **کلید: ۰** |
| `onlook-dev/onlook` | Apache-2.0 ★28k | کروم + کلید LLM | **کروم: ندارد** |

**کلید API در محیط وجود ندارد** (`keys-found: 0`). هر سه این ابزارها فقط پوسته‌ای حول یک LLM هستند — بدون کلید هیچ کدی تولید نمی‌کنند.

**و مرورگر:** ۱۰ روش امتحان کردم (playwright، puppeteer، Chrome for Testing، Firefox، `@sparticuz/chromium`، `chrome-aws-lambda`، apt). همه به دیوار شبکه خوردند:

```
✅ @sparticuz/chromium  → /tmp/chromium (۲۲۸ MB) استخراج شد
   ولی: libnspr4.so, libnss3.so, libnssutil3.so نیستند
✅ chrome-aws-lambda   → aws.tar.br باز شد، libnss3.so و libnssutil3.so پیدا شد
   ولی: libnspr4.so, libplc4.so, libplds4.so هنوز نیستند
❌ apt-get update      → Permission denied (/var/lib/apt/lists)
❌ playwright install  → Download failure
❌ npx @puppeteer/browsers install → host blocked
```

**ولی محدود نشدم.** به‌جایش:
- کد را **واقعاً** در درخت MP نصب کردم، `tsc -b` زدم، `vite build` زدم
- **۳۵ تست** نوشتم و اجرا کردم (React Testing Library — کلیک واقعی، نه mock)
- کل مجموعهٔ MP را اجرا کردم: **۵۹۵ از ۶۱۰ پاس، ۰ خطا**
- با `react-dom/server` + `sharp` رندر گرفتم و **با چشم دیدم** (تصویر بالا)

**آن‌چه ثابت نشد:** رفتار hover/انیمیشن در مرورگر واقعی. این یک `DEVICE_REQUIRED` صادقانه است.

---

## ۷. چیزی که **نساختم** — و چرا

| از زیپ | چه بود | چرا نساختم |
|---|---|---|
| `Loading` | اسپینر React | MP `Spin` آنت‌دی دارد |
| `Mega Menu` | مگامنو | MP نوار کناری دارد، نه مگامنو |
| `Popup Box` | مودال | MP `Modal` دارد |
| `Icon` (۵ SVG) | مجموعهٔ آیکون | MP `@ant-design/icons` دارد |
| `Project4` | منوی رستوران QR | به دامنهٔ MP ربطی ندارد |
| `Avang Motion` | فیزیک ذرات | برای پنل اداری مناسب نیست |
| `1/`, `txt`, `button` | Starbucks / متن | ناهمخوان |
| `Login Page (Community).fig` | **فایل Figma** | طرح است، نه کد — فقط مرجع بصری |
| `Madar.zip` | ناشناخته | بازرسی نشد (لیست نشده) |
| ۱۴ صفحهٔ «نوا» | پنل کامل | مسیر دادهٔ متفاوت (vanilla JS) — بازنویسی = نوشتن از صفر |

**اصل:** فقط چیزی که **واقعاً حفره دارد** ساخته شود. «نوا» داشبورد فروشگاهی است؛ MP قبلاً ۱۵ صفحهٔ مربی‌گری دارد.

---

## ۸. تحویل

### در MP (شاخهٔ `arena/3c08bfbd-mp`، کامیت `0d0b62b`)

```
mp-app/studio/src/components/muscle-map/
  MuscleMap.tsx               9.9 KB
  muscleFigureData.ts       124.0 KB   (۱۵۴ مسیر، ۴ فیگور)
  muscleMapping.ts            5.0 KB
  OtpInput.tsx                7.7 KB
  CommandPalette.tsx         11.0 KB
mp-app/studio/src/audit/
  AuditMuscleMap.tsx          صفحهٔ بازبینی بصری
mp-app/studio/src/audit-mount.tsx
mp-app/studio/audit.html      → /audit.html روی dev server
mp-app/studio/tests/
  muscle-map.test.ts          ۲۳ تست (منطق)
  muscle-map.render.test.tsx  ۱۲ تست (رندر و کلیک)
NOTICE-THIRD-PARTY.md         مدخل MIT افزوده شد
```

### در Chat2DB (این مخزن)

```
docs/mp-inv-redo/muscle-map/
  05-muscle-map-component.png   تصویر واقعی (۱۲۴۰×۷۶۰)
  README.md                     همین سند
  MuscleMap.tsx · OtpInput.tsx · CommandPalette.tsx
  muscleMapping.ts · muscleFigureData.ts
  muscle-map.test.ts · muscle-map.render.test.tsx
```

---

## ۹. کارهای باقی‌مانده (برای مالک)

| # | کار | چرا |
|---|---|---|
| ۱ | **push به MP** | توکن این نشست GitHub App است، `Resource not accessible by integration`. کد در پوشهٔ بالا آماده است. |
| ۲ | **حذف `audit.html` و `src/audit/`** | فقط برای بازبینی بود؛ بخشی از محصول نیست |
| ۳ | **اتصال به صفحه** | `MuscleMap` را در `Members.tsx` کنار `VolumePanel` بگذار — ۵ خط |
| ۴ | **تست روی دستگاه** | hover، انیمیشن، لمس — `DEVICE_REQUIRED` |
| ۵ | **تصمیم در مورد نمای پشت زن** | سر ندارد (باگ upstream). قبول کن، یا `femaleBack` را پنهان کن |
| ۶ | **جایگزینی Input در `PhoneChangeDialog`** | تا OTP واقعاً بهتر شود، باید همان‌جا استفاده شود |

---

## ۱۰. مجوزها

```
react-native-body-highlighter@3.2.0
  MIT · Copyright (c) 2022 ELABBASSI Hicham
  → داده استخراج شد، وابستگی زمان اجرا نیست
  → NOTICE-THIRD-PARTY.md به‌روز شد

LiftShift (aree6/LiftShift)
  AGPL-3.0-only · Copyright © 2026
  → صفر خط کد. فقط ایدهٔ «نقشه + رنگ + کلیک» (idea, not expression)

«نوا» و «otp» (Eminem.zip)
  ⚠️ مجوز نامشخص — هیچ LICENSE در زیپ نیست
  → الگو و رفتار بازنویسی شد، کد کپی نشد
  → با پاک‌شدن زیپ، هیچ ردی از فایل‌های اصلی در MP نیست
```
