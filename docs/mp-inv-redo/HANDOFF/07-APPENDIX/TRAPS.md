# ⚠️ TRAPS — ۱۲ تله‌ای که خودم خوردم

> هر کدام **واقعی** است، با شاهد. تو نخور.

---

## ۱. کلاس Tailwind که در CSS ساخته‌شده نیست

### چه شد

`app.css` نوا **از قبل ساخته شده** (Tailwind JIT روی فایل‌های خود نوا).
من نوشتم `<div class="h-52" data-chart="bar">`. در CSS **نبود**. → ارتفاع صفر → `barChart` با `H - pad.t - pad.b = -38` → **۱۴ خطای `rect height` منفی**.

### چطور تشخیص بدهم

```bash
grep -o "\.h-52[{,: ]" assets/css/app.css | wc -l
# 0  ← وجود ندارد
grep -oE "\.h-[0-9]+(\{|,)" assets/css/app.css | sed 's/[.{,]//g' | sort -u -V
# h-2 h-3 h-4 h-6 h-7 h-8 h-9 h-10 h-11 h-14 h-16 h-28 h-40 h-56 h-60 h-72 h-80
```

### قانون

> **قبل از نوشتن هر کلاس Tailwind، `grep` بزن که در CSS ساخته‌شده هست.**
> این قاعده فقط برای پروژه‌هایی است که CSS از پیش ساخته شده دارد.

---

## ۲. کامپوننت JS که زیرساخت DOM می‌خواهد

### چه شد

```js
ui.segmented($('[data-segmented]'), onChange);
// EXC: TypeError: Cannot read properties of null (reading 'style')
//      at move (ui.js:49)  ←  thumb.style.width
```

`ui.segmented()` فرض می‌کند `<span class="seg-thumb">` داخل عنصر هست.
هر سه صفحهٔ نوا این span را داشتند؛ **من نداشتم.**

### چطور تشخیص بدهم

```bash
# ببین نوا چطور استفاده می‌کند
grep -n -B2 -A3 'data-segmented' index.html
```

### قانون

> **هر `ui.*` که زیرساخت DOM می‌خواهد، ساختارش را از HTML نوا کپی کن — نه از حافظه.**
> یک JS کرش‌شده، **بقیهٔ سیم‌کشی را هم می‌کشد**.

---

## ۳. 🔴 `play()` که صدا زده نشد — چارت بی‌صدا خالی

### چه شد

```js
// اشتباه:
charts.barChart(host, cfg);                // همه scaleY(0) می‌مانند
// درست:
const bar = charts.barChart(host, cfg);
effects.onVisible(host, bar.play);         // ← این خط نبود
```

`barChart` · `gauge` · `sparkline` **همه** منتظر `play()` هستند.
`sparkline` بدتر: `opacity:0` با `transition` تأخیری.

### چرا خطرناک‌ترین است

**هیچ خطایی نمی‌دهد.** فقط **خالی** است. اگر probe نمی‌زدم، هرگز نمی‌فهمیدم.

### چطور تشخیص بدهم

```js
// CDP probe
document.querySelector('[data-chart="bar"] rect:nth-child(2)')?.style.transform
// "scaleY(0)"  ← play() صدا زده نشده

getComputedStyle(document.querySelector('[data-chart="spark"] path')).opacity
// "0"  ← منتظر transition
```

### قانون

> **هر `charts.*` که `play()` دارد، باید با `onVisible` صدا زده شود.**
> **هر چارتی که خالی است، `play()` را چک کن قبل از اینکه دنبال باگ بگردی.**

---

## ۴. `IntersectionObserver` در اسکرین‌شات full-page

### چه شد

`countUp` عدد «۰» نشان می‌داد در اسکرین‌شات. چون عنصر **زیر fold** بود و `IntersectionObserver` هرگز شلیک نشد.

### راه‌حل

```js
// قبل از عکس، پله‌پله اسکرول کن
for (let y = 0; y < total; y += 500) {
  await send("Runtime.evaluate", { expression: `window.scrollTo(0, ${y})` });
  await new Promise(r => setTimeout(r, 160));
}
await send("Runtime.evaluate", { expression: "window.scrollTo(0, 0)" });
await new Promise(r => setTimeout(r, 2200));   // صبر تا انیمیشن تمام شود
```

### قانون

> **اسکرین‌شات full-page بدون اسکرول، عناصر `IntersectionObserver` را نمی‌بیند.**
> اول اسکرول، بعد عکس.

---

## ۵. `dembrandt --json` وجود ندارد

### چه شد

```bash
npx dembrandt <url> --json out.json
# → 0 بایت، json.load traceback
```

### درست

```bash
npx dembrandt <url> --json-only --save-output
# → output/<domain>/<timestamp>.json
```

### قانون

> **هرگز پرچم را حدس نزن. `--help` بزن.**
> درسِ گران‌قیمت: ۲۰ دقیقه وقت برای یک `--json-only`.

---

## ۶. `raw.githubusercontent.com/main/Eminem.zip` → ۴۰۴

### چه شد

`Eminem.zip` **فقط روی `main`** است، روی `arena/c1fb460b-chat2db` نیست.

### درست

```
https://raw.githubusercontent.com/.../9ba85d1b15f94da5c90b20d6b1026e590af0ea7e/Eminem.zip
```

### قانون

> **هرگز به شاخه pin نکن. به blob SHA pin کن.**
> شاخه تغییر می‌کند، SHA نه.

---

## ۷. ستاره‌های farmed در `morluto/rea`

### چه شد

اما GitHub می‌گوید ★۴۸۶٬۹۲۷.

```
★486,927  /  watchers 1,819  =  268:1
پروژه‌های واقعی:  10:1  تا  30:1
```

### قانون

> **نسبت star:watcher را چک کن. بالای ۵۰:۱ = مشکوک.**
> به کدش استناد کن، نه عددش.

---

## ۸. `--provider ollama` در `breakinggood` vision ندارد

### چه شد

انتظار داشتم عکس را بفهمد. فقط متن را می‌فهمد.

### درست

```bash
--capture-only    # صفر کلید: screenshot + DOM + API، بدون مدل
--no-ai            # فقط heuristic
```

### قانون

> **قبل از استفاده، `requirements` در Awesome-REA را بخوان.**
> «بدون کلید» یعنی «بدون vision».

---

## ۹. تست کنتراست روی پس‌زمینه

### چه شد

در `tokens.html` نسخهٔ اول، همه را روی `background` سنجیدم:

```
surface  #111827   نسبت 1.08   ❌ رد
```

**عدد درست، حکم غلط.** `surface` خودش **پس‌زمینهٔ کارت** است، نه متن.

### درست

```ts
type Role = "text" | "fill" | "surface";
// فقط "text" سنجیده می‌شود
```

### قانون

> **پس‌زمینه را روی پس‌زمینه نسنج.** برای هر توکن **نقش** تعریف کن.
> وگرنه «۱۳ رنگ، همه AA» می‌نویسی که **دروغ** است.

---

## ۱۰. `hint` بدون پیاده‌سازی

### چه شد

```tsx
hint: `G ${i + 1}`,     // نمایش داده می‌شود
```
جستجو: `grep KeyG` → **۰ نتیجه**.

**کاربر `G` می‌زند، هیچ اتفاقی نمی‌افتد.**

این دقیقاً همان باگی است که MP خودش در `Sidebar.tsx` مستند کرده («M60/R3: منو دکمهٔ دکوراتیو بود»).

### قانون

> **هر `hint`، هر tooltip، هر placeholder — باید پیاده‌سازی داشته باشد.**
> اگر ندارد، **حذف کن**. ۱۰ دقیقه، صادقانه.

---

## ۱۱. `git add -A` → فایل ناخواسته

### چه شد

`git add -A` فایل‌های موقت و `node_modules` را هم stage کرد.

### درست

```bash
git add src/audit/AuditMuscleMap.tsx docs/mp-inv-redo/HANDOFF/02-STATE/BUILD-STATE.md
```

### قانون

> **فقط مسیرهای صریح stage کن. هرگز `-A` یا `.`**

---

## ۱۲. `/tmp` پایدار نیست

### چه شد

مسیرهای `/tmp/mp` و `/tmp/em` ساخته شدند و روی آن‌ها کار کردم. **اگر sandbox ریست شود، همه می‌روند.**

### درست

```bash
# قبل از هر نشست طولانی
tar czf ~/mp-backup-$(date +%Y%m%d-%H%M).tar.gz /tmp/mp/mp-app/

# و STATE + شاهد را در Chat2DB نگه دار (که push می‌شود)
```

### قانون

> **`/tmp` = موقت. `~/Chat2DB` = پایدار و push‌شدنی.**
> هر چیزی که باید بماند → در repo.

---

## ۱۳. 🚨 `remote.origin.fetch` فقط `main` بود

### چه شد

```bash
$ git config --get remote.origin.fetch
+refs/heads/main:refs/remotes/origin/main
                    ^^^^  فقط main!
```

**نتیجه:** `git fetch origin` **هرگز** `arena/3c08bfbd-mp` را نمی‌آورد.
`git branch -r` فقط `origin/main` را نشان می‌داد.

من **۵ نوبت** روی `origin/arena/3c08bfbd-mp` کار کردم و نتیجه گرفتم «شاخه وجود ندارد».

**واقعیت:** شاخه وجود داشت، `c98446a` بود، و **۳ کامیت** داشت که من نداشتم —
از جمله فیکس امنیتی `cross-spawn 7.0.6 → 7.1.2` (critical advisory).

### چطور تشخیص بدهم

```bash
# ۱. همیشه این را چک کن
git config --get remote.origin.fetch
#    باید: +refs/heads/*:refs/remotes/origin/*
#    اگر:   +refs/heads/main:refs/remotes/origin/main   ← مشکل

# ۲. حقیقت ریموت را از ریموت بخوان، نه از کش
git ls-remote origin --heads
#    این با شبکه حرف می‌زند، نه با .git/refs

# ۳. مقایسه کن
git branch -r        # کش محلی — ممکن است ناقص
git ls-remote origin --heads   # حقیقت
```

### اصلاح

```bash
git config remote.origin.fetch "+refs/heads/*:refs/remotes/origin/*"
git fetch origin --prune
# → [new branch] arena/3c08bfbd-mp -> origin/arena/3c08bfbd-mp
# → [new branch] arena/5e0f64cf-mp -> origin/arena/5e0f64cf-mp
# → [new branch] arena/cfb2687f-mp -> origin/arena/cfb2687f-mp
```

### هزینه

```
۵ نوبت کار اشتباه
ادعای «شاخه نیست» که غلط بود
ادعای «push 403» که ناقص بود (تبار B نوشته بود، من نه)
```

### قانون

> **قبل از هر ادعا دربارهٔ «شاخه / کامیت / فایل روی ریموت»:**
> ```bash
> git config --get remote.origin.fetch
> git fetch origin --prune
> git ls-remote origin --heads
> ```
> **`git branch -r` دروغ می‌گوید اگر fetch محدود باشد.**

---

## 📊 خلاصه

| # | تله | هزینه |
|---|---|---|
| ۱ | کلاس Tailwind نبود | ۱۴ خطا |
| ۲ | DOM ناقص | کرش کل صفحه |
| ۳ | `play()` نبود | **۳ چارت خالی، بی‌صدا** |
| ۴ | `IntersectionObserver` | عدد «۰» |
| ۵ | `--json` نبود | ۲۰ دقیقه |
| ۶ | `main/Eminem.zip` | ۴۰۴ |
| ۷ | ستاره farmed | اعتماد اشتباه |
| ۸ | ollama بدون vision | انتظار غلط |
| ۹ | کنتراست روی پس‌زمینه | **دروغ در سند** |
| ۱۰ | `hint` جعلی | باگ در محصول |
| ۱۱ | `git add -A` | فایل ناخواسته |
| ۱۲ | `/tmp` | از دست رفتن کار |
| ۱۳ | `fetch` فقط `main` | **۵ نوبت کار اشتباه** |

---

## 🎯 سه تلهٔ خطرناک‌ترین

```
۳  play() نبود        → هیچ خطایی نمی‌دهد، فقط خالی است
۹  کنتراست غلط        → «۱۳ رنگ AA» که دروغ است
۱۰ hint جعلی         → کاربر کلیک می‌کند، هیچ نمی‌شود
```

**این سه، «سکوت» هستند — و سکوت بدترین نوع باگ است.**
