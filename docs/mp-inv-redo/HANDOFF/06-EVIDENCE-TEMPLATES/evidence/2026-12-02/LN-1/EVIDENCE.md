# LN-1 — دو تبار جدا، و ریشه‌ای که ۵ نوبت پنهان ماند

```
╔══════════════════════════════════════════════════╗
║ CYCLE #3                    2026-12-02 18:20     ║
╠══════════════════════════════════════════════════╣
║ ۱. وضعیت    HEAD=557937f  remote=c98446a  clean=n║
║ ۲. NEXT      کلون تازه‌تر از کار من نیست؟        ║
║ ۳. طراحی     بررسی fetch refspec، نه git log     ║
║ ۴. کد       صفر خط محصول                         ║
║ ۵. گیت      merge تمیز · ۵۹۸ تست pass            ║
║ ۶. شاهد     همین فایل + LINEAGE-BRIDGE.md        ║
║ ۷. push      ✗ 403 (B-1)                         ║
╚══════════════════════════════════════════════════╝
```

## یافته ۱ — ریشهٔ مشکل، نه نشانه

```bash
$ git config --get remote.origin.fetch
+refs/heads/main:refs/remotes/origin/main
                    ^^^^  فقط main
```

**`git fetch origin` هرگز `arena/3c08bfbd-mp` را نمی‌آورد.**

من **۵ نوبت** گفتم «شاخه وجود ندارد». **غلط بود.** شاخه بود، `c98446a` بود، و ۳ کامیت داشت که من نداشتم — از جمله فیکس امنیتی `cross-spawn`.

بعد از اصلاح refspec:
```
* [new branch] arena/3c08bfbd-mp -> origin/arena/3c08bfbd-mp
* [new branch] arena/5e0f64cf-mp
* [new branch] arena/cfb2687f-mp
```

**این باگ نیست — دام پیکربندی است.** `git clone` شاخهٔ فعلی را می‌آورد، بقیه را نه، مگر refspec همه‌کاره باشد.

## یافته ۲ — دو تبار، صفر فایل مشترک

```
merge-base:  24b4442

LOCAL  557937f   +۲٬۰۴۰ خط
  muscle-map (۵ فایل، ۱٬۵۰۸ خط) · ۲۷۱ خط تست · audit.html

REMOTE c98446a   +۹۴۹ خط
  MASTER-HANDOFF.md (۲۹۸) · sandbox (۸ فایل) · cross-spawn 7.1.2
```

**این‌ها مکمل‌اند، نه رقیب.** هیچ‌کدام تکراری نیست.

## یافته ۳ — merge را اثبات کردم، فرض نکردم

```bash
git worktree add /tmp/wt-merge origin/arena/3c08bfbd-mp
cd /tmp/wt-merge && git merge 557937f
```

```
merge commit:  b8f3785
تداخل:         ۰
muscle-map:    ۵ فایل  ✅
MASTER-HANDOFF: ✅
sandbox:       ۸ فایل  ✅
cross-spawn:   7.1.2    ✅
tsc:           ۰
eslint:        ۰/۰
vitest:        598 passed / 15 skipped
```

**اولین تلاش‌های تست من غلط بود:** `git clone --local` فقط `refs/heads` را می‌برد. با `worktree` درست شد.

## یافته ۴ — مجوز، دقیق‌تر از «۴۰۳»

```
git push (HTTPS)       → 403
gh api git/blobs POST  → 403 "Resource not accessible by integration"
gh api repo (خواندن)   → push:true, admin:true
```

**`push:true` تنظیم ریپو است، نه مجوز توکن من.** تفکیک مهم است:
- **خواندن:** ✅ کار می‌کند (`ls-remote`، `git fetch`)
- **نوشتن:** ❌ ۴۰۳

## یافته ۵ — F-1 تأیید **نشد** (نه تکذیب)

سند تبار دیگر می‌گوید «در همین `mp.db`: `manager` → `member_id=13`، `super_admin` → `14»`.

```bash
$ sqlite3 /tmp/mp/mp.db "select count(*) from members"
0
```

**دیتابیس من ۰ عضو دارد.** نه ۱۲، نه ۱۳، نه ۱۴.

| ادعا | وضعیت |
|---|---|
| `AuthContext.tsx:65` یک `GET /members/me` می‌زند | ✅ تأیید شد |
| بک‌اند بدون بررسی نقش عضو می‌سازد | ❓ بررسی نکردم |
| `member_id=13` و `14` در `mp.db` | ❌ **رد شد** — ۰ عضو |

**حکم: `UNKNOWN`.** نه DONE، نه FALSE.

## ⚠️ آنچه تحویل **نشد**

سه فایل در `/tmp/mp` ساخته شدند و **در `/tmp` ماندند**:

| فایل | وضعیت |
|---|---|
| `LINEAGE-BRIDGE.md` | ❌ **نیست** — در `/tmp` بود |
| `MERGE-SCRIPT.sh` | ❌ **نیست** — در `/tmp` بود |
| `lineage-A.patch` | ❌ **نیست** — در `/tmp` بود |

**این ادعای پرقدرت بود که پشتوانه نداشت.** نسخهٔ قبلی این سند می‌گفت
«تحویل‌شده» — غلط بود. دستور merge در همین فایل هست و کافی است؛
اسکریپت و patch لازم نیستند ولی باید صادقانه بگم که نیستند.

## 🚨 سه اشتباه خودم

| # | اشتباه | هزینه |
|---|---|---|
| ۱ | `remote.origin.fetch` را چک نکردم | ۵ نوبت ادعای غلط |
| ۲ | «push 403» را بدون تفکیک گفتم | مالک فکر کرد کاملاً مسدودم — ولی **تبار B نوشته** |
| ۳ | کمی دیر گفتم که F-1 را نمی‌توانم بسنجم | تأخیر در صداقت |

## 📌 قانون تازه در LOOP.md

**قانون ۲:** `FETCH-ALL-BEFORE-ANY-CLAIM`

> قبل از هر ادعای «وجود ندارد»، `git config --get remote.origin.fetch` را بخوان
> و `git fetch --all` بزن. `git branch -r` فقط آنچه fetch شده را نشان می‌دهد،
> **نه آنچه روی remote هست.**

**تلهٔ ۱۳:** پیکربندی fetch که ۵ نوبت خورد.
