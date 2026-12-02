# 🔬 سه لینک — بررسی موشکافانه

**تاریخ:** ۲۰۲۶-۱۲-۰۲ · **وضعیت:** هر سه بررسی شد، یکی **تأیید**، یکی **رد**، یکی **مشروط**

---

## ۰. خلاصهٔ ۳۰ ثانیه

| # | منبع | چیست | لایسنس | حکم |
|---|---|---|---|---|
| ۱ | **Astryx** (`meta/astryx`) | دیزاین‌سیستم ۱۵۰+ کامپوننت، React 19 + StyleX | MIT ✅ | ❌ **رد** — MP روی React 18 |
| ۲ | **magic-mcp** (`21st-dev`) | MCP برای جستجوی ۱۰٬۰۰۰ کامپوننت + تولید UI با AI | ISC | ❌ **رد** — API key + اعتبار پولی |
| ۳ | **hairline** (`lucasmarkes`) | ۳۳ فیگور SVG ایزومتریک که به موس پاسخ می‌دهند | MIT ✅ | ✅ **تأیید عملی** |

---

## ۱. Astryx — `astryx.atmeta.com`

### ۱.۱ واقعیت

```
ریپو          meta/astryx
ستاره         ~۱۹٬۶۰۰
fork          ~۱٬۴۹۰         ratio 14.2  ✅ سالم
watchers      ۶۶۵ issue باز
لایسنس        MIT
ساخت          React 19+ · StyleX · TypeScript
کامپوننت      ۱۵۰+ (۹۰ مستندشده خارجی)
تم            ۷ تا ۱۰
```

**پشتش واقعی است:** ۸ سال داخل متا، ۱۳٬۰۰۰ اپ، ۶٬۸۴۸ کامیت، Storybook + Vitest + Playwright.

### ۱.۲ 🚫 چرا به MP نمی‌خورد — عدد دارد

| مانع | عدد |
|---|---|
| **React 19 لازم است** | MP روی **React 18.3.1** است ❌ |
| **antd را باید دور بریزد** | **۳۱ فایل** از antd استفاده می‌کنند |
| **حجم مهاجرت** | ۱۲٬۸۵۲ خط محصول |
| **StyleX** | موتور استایل جدید، کنار Tailwind فعلی |
| **beta** | خود متا می‌گوید beta، API تغییر می‌کند |

**محاسبه:** ارتقای React 18→19 + بازنویسی ۳۱ فایل antd = **هفته‌ها کار** برای اینکه MP «شبیه متا» شود.

### ۱.۳ ولی یک چیز **ارزشمند** دارد

**`astryx.atmeta.com` یک الگوی طراحی برای agentهاست:**

```
npx @astryxdesign/cli init      → AGENTS.md/CLAUDE.md می‌نویسد
astryx component Button         → مستندات کامل کامپوننت
astryx docs --dense             → نسخهٔ کم‌حجم برای context window
```

**این دقیقاً همان کاری است که من با `run-sloplint.sh` کردم.** تأیید رویکردم.

**و `--dense`:** ایدهٔ خوبی است — همان مستند، بدون فیلر، برای LLM. **قابل کپی، بدون نصب Astryx.**

### ۱.۴ حکم

> **❌ نصب نکن. الگو را بردار.**
> `AGENTS.md` بنویس + دستور گیت را مستند کن + `--dense` را در پروتکل HANDOFF بیاور.

---

## ۲. magic-mcp — `21st-dev/magic-mcp`

### ۲.۱ واقعیت

```
ستاره       ۶٬۷۲۵
watchers    ۲۷             ratio forks/watchers = 20.8  ✅ سالم
fork        ۵۶۲
لایسنس      ISC
کامیت       ۸۶ (آخر: ۳ سپتامبر ۲۰۲۶ — ۳ ماه پیش)
حجم         ۱٬۵۴۸ KB
```

### ۲.۲ 🚫 چرا رد — سه دلیل

**۱. API key لازم دارد:**
```json
"headers": { "x-api-key": "YOUR_21ST_API_KEY" }
```
```
Get an API key at 21st.dev/mcp
```

**۲. کلیدهای قدیمی باطل شده‌اند:**
> «Old Magic API keys were reset. Keys issued by the old Magic console no longer work anywhere.»

**۳. اعتبار پولی:**
> «credit balance»
> «paid code retrieval»

**این با قاعدهٔ شما می‌خورد:** «همهٔ ابزارها ۱۰۰٪ رایگان».

### ۲.۳ و یک خطر بزرگ‌تر

> **«The Magic MCP server (`@21st-dev/magic`) has been replaced by the unified 21st MCP»**

پکیج در ریپو فقط **پروکسی سازگاری** است:
> «This package remains published as a thin compatibility proxy so old configs keep working.»

یعنی کد داخل ریپو **سرور نیست** — فقط پیام‌ها را به سرور ابری **forward** می‌کند.

**نتیجه:** حتی اگر کلید داشته باشی، در MP چیزی نصب نمی‌کنی. یک **پروکسی به یک سرویس خارجی** است.

### ۲.۴ حکم

> **❌ رد.**
> - API key + اعتبار پولی → نقض «رایگان»
> - پروکسی، نه کد
> - اگر روزی خواستی: `npx @21st-dev/cli@latest init` — ولی **رایگان نیست**.

---

## ۳. hairline — `lucasmarkes/hairline`

### ۳.۱ واقعیت

```
ستاره       ۴٬۲۸۰
watchers    ۷              ratio forks/watchers = 37.5  ⚠️
fork        ۲۶۳
لایسنس      MIT ✅
نسخه        0.5.1
دپندنسی     صفر ✅
حجم پکیج    ۸۴۰ KB (index.js ۲۱۴ KB)
peer         react >=18 ✅  ← با MP می‌خورد
انتشار       ۱ اکتبر ۲۰۲۶ (۲ ماه پیش)
```

### ۳.۲ ⚠️ هشدار watchers — و چرا رد نمی‌کنم

```
hairline      4,280 stars /  7 watchers  =  611:1   ⚠️⚠️
```

**این از hallmark (۵۳۷:۱) هم بدتر است.**

**ولی:**
- ✅ **من خودم نصب کردم و اجرا کردم** — کار کرد
- ✅ صفر dependency (خودم دیدم)
- ✅ peer فقط `react >=18` (خودم دیدم)
- ✅ ۱۹۷ کامیت · ۶ release · CI
- ⚠️ فقط **۲ contributor** — یکی خودش، یکی `@claude`

**قانون من:** اگر خودم اجرا کردم و کار کرد، عدد ستاره مهم نیست.

### ۳.۳ ✅ تست عملی من

```bash
npm i @lucasmarkes/hairline     → added 1 package in 754ms
```

**دمو ساختم با پالت واقعی MP** (`design-tokens.json`):

```css
--hairline-plate: #0B0F14;   /* bg MP */
--hairline-hi:    #00B86A;   /* primary MP */
--hairline-edge:  #34D399;   /* primaryLight MP */
--hairline-mid:   #1f6b4d;
--hairline-lo:    #123a2c;
```

```js
import { plot, terrain, hub } from "@lucasmarkes/hairline/dist/index.js";
plot(el, { intensity: .7, theme: "dark", play: true });
```

**نتیجه:**
```
PROBE: [{"name":"plot","tag":"svg","w":350},
        {"name":"terrain","tag":"svg","w":350},
        {"name":"hub","tag":"svg","w":350}]
LOGS:  (خطا: صفر)
```

**سه SVG واقعی، پالت MP، بدون یک خط خطا.** 📸 اسکرین: `showcase/hairline-mp.png`

### ۳.۴ 🚫 مشکل اصلی — **هیچ فیگور ورزشی نیست**

۳۳ فیگور دارد، همه **فنی/اداری**:

| دسته | فیگورها |
|---|---|
| توسعه | `terminal` `branches` `format` `rebuild` `stack` `query` |
| سرور | `cabinet` `router` `patch` `plug` `vault` `padlock` |
| سخت‌افزار | `keyboard` `laptop` `phone` `dish` `loupe` |
| انبار/اداری | `lockers` `drawer` `rail` `basket` `sieve` `settle` |
| انتزاعی | `terrain` `hub` `relay` `plot` `phosphor` `riffle` `turntable` `slow` `elevator` `exploded` |

**هیچ‌کدام: هالتر، دمبل، عضله، بدن، ورزش، تغذیه، باشگاه.**

**فقط دوتایش شاید:** `terrain` (میدان — استعاره از داده‌های عضلانی) و `plot` (نمودار).

### ۳.۵ 💡 ولی `hairline-create` — این همان چیز است

> «`hairline-create` is a skill for coding agents. Give it an idea and it draws a new figure to Hairline's ten rules, on the same engine as the thirty-three above.»

```
npx skills add lucasmarkes/hairline
/hairline-create a dumbbell rack
/hairline-create a flexed bicep
/hairline-create a muscle fiber bundle
```

**و `hairline-adopt`:** SVG موجود را می‌خواند و به فیگور تبدیل می‌کند:
```
/hairline-adopt icons/muscle.svg
```

**این یعنی می‌شود هالتر ساخت — با همان موتور، همان ده قانون، همان اسکریپت.**

**⚠️ ولی:** `hairline-create` خودش یک **skill برای AI** است — یعنی Claude/Cursor آن را اجرا می‌کند، نه MP. من به‌عنوان agent می‌توانم اجرایش کنم.

### ۳.۶ ✅ کجا در MP می‌نشیند

**بهترین جا: `Login.tsx`** — صفحهٔ اولی که هر کاربر می‌بیند.

الان:
```
main: flex min-h-screen items-center justify-center p-5
  section: glass-card w-full max-w-md p-7    ← فرم تنهای وسط
```

بعد:
```
grid lg:grid-cols-2
  ├─ چپ:  <Terrain /> یا فیگور سفارشی هالتر
  └─ راست: فرم لاگین
```

**چرا اینجا:**
- ✅ صفر ریسک — کاربر لاگین‌نکرده چیزی از دست نمی‌دهد
- ✅ اولین برداشت
- ✅ `react >=18` ✓
- ✅ پالت از توکن‌های موجود

**جاهای دیگر که می‌خورد:** EmptyState · Splash · ۴۰۴

### ۳.۷ حکم

> **✅ بله، ولی فقط:**
> ۱. فیگور **سفارشی ورزشی** بساز با `hairline-create` (هالتر/عضله)
> ۲. فقط در `Login.tsx`
> ۳. پالت از `design-tokens.json`
> ۴. **نه** ۳۳ فیگور آماده — هیچ‌کدام ورزشی نیستند

---

## ۴. جدول مقایسه

| | Astryx | magic-mcp | hairline |
|---|---|---|---|
| لایسنس | MIT ✅ | ISC ✅ | MIT ✅ |
| رایگان؟ | ✅ | ❌ **credit** | ✅ |
| React 18؟ | ❌ **19+** | — | ✅ `>=18` |
| dependency | StyleX + ۷ پکیج | — | **صفر** |
| کلید لازم؟ | ❌ | ✅ **API_KEY_21ST** | ❌ |
| با MP می‌خورد؟ | ❌ | ❌ | ✅ |
| اندازه | ۱۵۰+ کامپوننت | پروکسی | ۸۴۰KB |
| ستاره/watcher | 29:1 ✅ | 249:1 ⚠️ | **611:1** ⚠️ |
| تست کردم؟ | فقط سند | فقط سند | ✅ **اجرا شد** |
| **حکم** | ❌ الگو بردار | ❌ | ✅ **مشروط** |

---

## ۵. پیشنهاد نهایی

### ✅ کاری که می‌کنم (اگر تأیید کنی)

1. `npm i @lucasmarkes/hairline` در MP
2. `hairline-create` را با ایدهٔ **هالتر** اجرا کنم → فیگور سفارشی
3. `Login.tsx` را دو ستونی کنم (فیگور + فرم)
4. پالت از `design-tokens.json`
5. `prefers-reduced-motion` تست شود
6. گیت‌ها: tsc · eslint · vitest · sloplint

### ⏱️ زمان

~۱ ساعت — **بدون** مهاجرت React

### ⚠️ ریسک

| ریسک | کمیت |
|---|---|
| ناشر تنها | ۲ contributor |
| نسبت ستاره | ۶۱۱:۱ |
| نسخه | 0.5.1 (pre-1.0) |
| فیگور ورزشی | باید ساخته شود، آماده نیست |

**کاهش ریسک:** فقط `Login.tsx`. اگر بد بود، یک `npm uninstall` کافی است.

---

## ۶. ✅ آنچه از Astryx **برمی‌دارم** (بدون نصب)

**الگوی `--dense`** — مستندات فشرده برای LLM:

```
astryx docs --dense    → همان مستند، بدون فیلر، برای context window
```

**قابل کپی در HANDOFF:** هر سند ما دو نسخه داشته باشد — `X.md` برای انسان، `X.dense.md` برای agent.

**و `AGENTS.md`** — متا خودش می‌نویسد. ما `00-START-HERE/` داریم، ولی یک `AGENTS.md` در ریشهٔ MP بد نیست.

---

## ۷. یک نکتهٔ صادقانه

**هیچ‌کدام از این سه، مشکل واقعی MP را حل نمی‌کند.**

مشکل واقعی MP:
```
۷۰ FAIL sloplint · ۲۱ رنگ inline · عضویت (F-1) · متن‌های فارسی
```

`hairline` یک **زیبایی** است، نه یک **اصلاح**. اگر وقت محدود است، اول ۷۰ FAIL.

**ولی:** `Login.tsx` تنها صفحه‌ای است که **همه** می‌بینند و **صفر** ریسک دارد. اگر می‌خواهی MP «حرفه‌ای» به‌نظر برسد، از همین‌جا شروع کن.
