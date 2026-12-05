# 🔬 نشست دوم — ۶ چرخه، ۱۴ یافته

> **برای بیلدر:** این فایل خلاصهٔ ۶ چرخهٔ FNN است که **بعد از** `SESSION-ACHIEVEMENTS.md`
> اجرا شدند. هر چرخه شاهد کامل خودش را در `06-EVIDENCE-TEMPLATES/evidence/2026-12-02/<ID>/` دارد.
> **این فایل جایگزین شاهدها نیست — نقشهٔ ورود است.**

**تاریخ:** ۲۰۲۶-۱۲-۰۲/۰۳ · **HEAD MP:** `b8f3785` · **HEAD Chat2DB:** `7071256`

---

## 📊 شش چرخه در یک نگاه

| چرخه | ID | یافتهٔ اصلی | گیت |
|---|---|---|---|
| L6-1 | sloplint | ۴۲۶ FAIL که **۷۰** تایش واقعی · ۱۲ آیکون emoji | ۵→۳ FAIL |
| METER-1 | role=meter | پنل حجم **برای صفحه‌خوان خاموش** | +۴ تست |
| CRASH-2 | ErrorBoundary | **۳ باگ صفحهٔ سفید** | ۶۰۴ pass |
| AX-1 | axe-core | **۳۱ فایل** h3 بدون h2 · **گیت دروغ می‌گفت** | ۱۳ صفحه |
| LN-1 | lineage | دو تبار جدا · **۵ نوبت ادعای غلط** | merge ۵۹۸ |
| F1-1 | F-1 | **UNKNOWN** — mp.db خالی | — |

---

## 🚨 مهم‌ترین یافته: سه باگ که صفحه را سفید می‌کردند

```tsx
// باگ ۱ — ScheduleTimeline
ظرفیت {c.capacity.toLocaleString("fa-IR")}   // 💥 اگر capacity نیاید

// باگ ۲ — AttendanceChart
const data = series.map(...)                  // 💥 اگر series نیاید

// باگ ۳ — ریشه
ErrorBoundary در کل MP: ۰     .map() روی دادهٔ شبکه‌ای: ۸۹
```

**بازتولید در Chromium واقعی:**

| | |
|---|---|
| قبل | `{"len":0, "nav":false, "rootEmpty":true}` |
| پیام خطا | **هیچ — فقط سفید** |
| بعد | `{"len":757, "nav":true, "rootEmpty":false}` |

---

## 🎯 و مهم‌ترین درس: **گیت من دروغ می‌گفت**

```
PROBE[dashboard] len=0 h=0 btn=0
✗ 13 tests "passed"
```

**۱۳ صفحه «pass» شدند که همه خالی بودند.** axe روی صفحهٔ خالی «۰ نقض» می‌دهد.

اگر آن probe را ننوشته بودم، این را «گیت سالم» گزارش می‌کردم.

**اصلاح:** گیت اول طول متن می‌سنجد، بعد axe.

---

## 🔍 «عکس → کد بدون LLM» — همان که پرسیدی

### `breakinggood`

```bash
npx breakinggood <url> --capture-only   # صفر کلید
npx breakinggood <url> --no-ai          # فقط heuristic
```

**⚠️ صادقانه:** این ابزار **در لیست ۵۵ بود**، در دستهٔ «یازده با شرط».
**بررسی شد، اجرا نشد.** `--provider ollama` هم **vision ندارد**.

**ادعای اجرا نمی‌کنم.**

### منابع خارج از لیست ۵۵ (تنها دو مورد)

| ابزار | لینک | وضعیت |
|---|---|---|
| **emilkowalski/skills** | `github.com/emilkowalski/skills` | ✅ **نصب شد** — ۲۱ مهارت، ۴۷۷KB، MIT |
| **mapbox/pixelmatch** | `github.com/mapbox/pixelmatch` | ✅ استفاده شد — ISC |

---

## 🧠 آنچه skills واقعاً تغییر داد

`review-animations` با «default to flagging» سه نقض **واقعی** پیدا کرد:

| # | نقض | اصلاح |
|---|---|---|
| ۱ | ۶ `:hover` بدون گیت | `@media (hover: hover) and (pointer: fine)` |
| ۲ | `reduced-motion` = `animation: none` | `fade 0.18s` — حرکت رفت، fade ماند |
| ۳ | بدون بازخورد فشردن | `transform: scale(0.97)` |

**و `learn-taste` → `DESIGN.md` با ۱۹ قاعده**، هر کدام با حرف مالک. قاعدهٔ ۴: **«a check beats a sentence»** → ۵ قاعده **تست** شدند.

---

## 🚨 تله‌ای که ۵ نوبت وقت گرفت

```bash
$ git config --get remote.origin.fetch
+refs/heads/main:refs/remotes/origin/main
                    ^^^^  فقط main
```

**`git fetch origin` هرگز `arena/3c08bfbd-mp` را نمی‌آورد.**

من ۵ نوبت گفتم «شاخه وجود ندارد». **غلط بود.** شاخه بود، `c98446a` بود، ۳ کامیت داشت — از جمله فیکس امنیتی `cross-spawn`.

**قانون صفر تازه:** `FETCH-ALL-BEFORE-ANY-CLAIM`

---

## ❓ و یک حکم که `UNKNOWN` است، نه DONE نه FALSE

ادعای سند دیگر: «`mp.db` → `member_id=13` و `14»`

```bash
$ sqlite3 /tmp/mp/mp.db "select count(*) from members"
0
```

**۰ عضو.** نه ۱۲، نه ۱۳، نه ۱۴.

**حکم: `UNKNOWN`.** تکذیب هم نکردم — نبودِ شاهد، شاهدِ نبود نیست.

---

## 📌 سه قانون تازه که از این نشست آمد

| # | قانون | از کجا |
|---|---|---|
| ۱ | `FETCH-ALL-BEFORE-ANY-CLAIM` | LN-1 — ۵ نوبت |
| ۲ | **هر یافتهٔ ابزار را خودت تأیید کن** | AX-1 — ۱۳ «pass» خالی |
| ۳ | اگر `forks/watchers > 50` → **کد را بخوان، به عدد نگاه نکن** | L6-1 — hallmark ★۶۵k |

---

## 🎯 اقدام بعدی

```
NEXT: RJ-1 — getJson<T> در ۷۰ نقطه

چرا: TypeScript را نمیشود در runtime بررسی کرد.
     SchedulingTimeline و AttendanceChart همین را ثابت کردند:
     `capacity: number` وعده است، نه تضمین.

کار: هر fetch یک تابع اعتبارسنج باریک بگیرد.
     یکییکی، با تست — نه یکجا.
```
