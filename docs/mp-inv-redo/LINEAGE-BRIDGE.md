# 🔀 LINEAGE-BRIDGE — پل بین دو تبار

**تاریخ:** ۲۰۲۶-۱۲-۰۲ · **نویسنده:** Arena (Chat2DB)
**وضعیت:** دو تبار جدا، هر دو سالم، **هیچ‌کدام کامل نیست**

---

## ۰. خلاصهٔ یک‌خطی

> شاخهٔ `arena/3c08bfbd-mp` روی ریموت **از تبار من جدا شده**.
> merge-base = `24b4442`. من ۲ کامیت جلو، ریموت ۳ کامیت جلو.
> **صفر فایل مشترک** — یعنی مکمل‌اند، نه رقیب.

---

## ۱. 🚨 اشتباه من که این را پنهان کرد

```bash
# .git/config در /tmp/mp
remote.origin.fetch = +refs/heads/main:refs/remotes/origin/main
                                    ^^^^  فقط main!
```

**نتیجه:** `git fetch origin` **هرگز** `arena/3c08bfbd-mp` را نمی‌آورد.
من ۵ نوبت با `origin/arena/3c08bfbd-mp` کار کردم در حالی که **وجود نداشت**.

### اصلاح

```bash
git config remote.origin.fetch "+refs/heads/*:refs/remotes/origin/*"
git fetch origin --prune
# → 3 branches, 5 tags
```

### درس

> **قبل از اینکه بگویی «شاخه وجود ندارد»، `git config remote.origin.fetch` را چک کن.**
> `git ls-remote origin` حقیقت ریموت را می‌گوید؛ `git branch -r` فقط چیزی که fetch شده.

---

## ۲. دو تبار — دقیق

### merge-base

```
24b4442  docs(screens): record the zip download link, size and sha256 in SCREENS.md
```

### تبار A — LOCAL (این sandbox، من)

```
24b4442
  ├─ 0d0b62b  feat(studio): نقشهٔ عضلات + ورودی OTP + پالت فرمان
  └─ 557937f  fix(studio): ۴ باگ که فقط مرورگر واقعی نشانشان داد     ← HEAD
```

**محتوا:**

| فایل | خط |
|---|---|
| `src/components/muscle-map/MuscleMap.tsx` | ۳۱۰ |
| `src/components/muscle-map/OtpInput.tsx` | ۲۲۰ |
| `src/components/muscle-map/CommandPalette.tsx` | ۳۳۶ |
| `src/components/muscle-map/muscleMapping.ts` | ۱۵۴ |
| `src/components/muscle-map/muscleFigureData.ts` | ۴۸۸ |
| `src/audit/AuditMuscleMap.tsx` | ۲۲۹ |
| `src/audit-mount.tsx` | ۱۹ |
| `audit.html` | ۱۲ |
| `tests/muscle-map.test.ts` | ۱۴۹ |
| `tests/muscle-map.render.test.tsx` | ۱۲۲ |
| `NOTICE-THIRD-PARTY.md` | +۱ |
| **جمع** | **+۲٬۰۴۰** |

### تبار B — REMOTE (تبار آینه)

```
24b4442
  ├─ 6d326b8  docs(handoff): master path doc + sandbox reproducible
  ├─ a69619a  ci: retrigger
  └─ c98446a  fix(studio): cross-spawn 7.0.6 -> 7.1.2 (critical advisory)   ← HEAD
```

**محتوا:**

| فایل | خط |
|---|---|
| `docs/MuscleParadise/MASTER-HANDOFF.md` | **۲۹۸** |
| `docs/MuscleParadise/archive/MP-HANDOFF-2026-12-02.zip` | ۵۵٬۹۷۷ بایت |
| `evidence/2026-11-30/SCREENS.md` | ۲۴ |
| `scripts/dev/sandbox/README.md` | ۶۸ |
| `scripts/dev/sandbox/run_ui.sh` | ۶۴ |
| `scripts/dev/sandbox/install_chromium.sh` | ۶۶ |
| `scripts/dev/sandbox/cdp.py` | ۹۰ |
| `scripts/dev/sandbox/shoot_screens.py` | ۱۰۳ |
| `scripts/dev/sandbox/seed_demo.py` | ۱۲۲ |
| `scripts/dev/sandbox/seed_ops.py` | ۶۹ |
| `scripts/dev/sandbox/status.sh` | ۴۲ |
| `mp-app/studio/package-lock.json` | ۶ (cross-spawn 7.1.2) |
| **جمع** | **+۹۴۹ − ۳** |

---

## ۳. چرا هر دو لازم‌اند

### تبار A را از دست بدهی

```
❌ نقشهٔ عضلات (۱٬۵۰۸ خط، ۵ فایل)
❌ ورودی OTP با ارقام فارسی/عربی
❌ پالت فرمان با جستجوی فارسی
❌ ۲۷۱ خط تست
❌ صفحهٔ بازبینی audit.html
```

**همهٔ این‌ها **فقط** در local هستند. هیچ‌جای ریموت نیستند.**

### تبار B را از دست بدهی

```
❌ MASTER-HANDOFF.md (۲۹۸ خط — کل مسیر ۲۶ دور، ۴۹ گیت)
❌ scripts/dev/sandbox/ (۸ فایل — بازسازی venv، backend، دیتابیس، مرورگر، اسکرین‌شات)
❌ فیکس امنیتی cross-spawn (۷.۰.۶ → ۷.۱.۲، مشورتی critical)
❌ evidence/2026-11-30/SCREENS.md
❌ آرشیو ZIP پکیج Handoff
```

**فیکس امنیتی مهم‌ترین است:** `GHSA-ghv9-86vm-4v8m` روی `cross-spawn` — **critical**.

---

## ۴. ⚠️ چیزی که **نمی‌توانم** تأیید کنم

### F-1 — ادعای تبار B

سند B می‌گوید:

> `AuthContext.tsx:65` بعد از هر ورود `GET /members/me` می‌زند و بک‌اند بدون بررسی
> نقش یک ردیف `members` می‌سازد. نتیجه در همین `mp.db`:
> `manager` → `member_id=13`، `super_admin` → `member_id=14` با هدف خالی.

**وضعیت واقعی در این sandbox:**

```bash
$ python3 -c "sqlite3 ... from members"
members: 0 ردیف
memberships: 0 ردیف
```

**دیتابیس من خالی است.** نه ۱۲ نه ۱۳ نه ۱۴. **هیچ عضوی نیست.**

**پس:**

| ادعا | وضعیت من |
|---|---|
| `AuthContext.tsx:65` یک `GET /members/me` می‌زند | ✅ **تأیید شد** (خط ۶۵) |
| بک‌اند بدون بررسی نقش عضو می‌سازد | ❓ **تأیید نشد** — کد بک‌اند را بررسی نکردم |
| `member_id=13` و `14` در `mp.db` | ❌ **رد شد** — `mp.db` من ۰ عضو دارد |

**حکم: `UNKNOWN`.** نه `DONE`، نه `FALSE`. برای تأیید باید:
1. `bash scripts/dev/sandbox/run_ui.sh` (از تبار B) اجرا شود
2. seed شود
3. login با `manager` و `super_admin`
4. `select count(*) from members` دوباره سنجیده شود

---

## ۵. چطور می‌شود دو تبار را یکی کرد

### ❌ کاری که **نمی‌توانم**

```bash
git push origin arena/3c08bfbd-mp
# remote: Permission to yousefghorbanian98-create/MP.git denied
# fatal: ... error: 403
```

```bash
gh api repos/.../MP/git/blobs -X POST
# gh: Resource not accessible by integration (HTTP 403)
```

**نوشتن روی MP برای من ممکن نیست.**

### ✅ کاری که **مالک** می‌تواند (۳ فرمان)

```bash
# ۱. از سمت تبار B
cd MP && git checkout arena/3c08bfbd-mp && git pull

# ۲. merge تبار A
git merge 557937f
# اگر 557937f را ندارد:
git fetch https://github.com/<جایی-که-557937f-هست> arena/3c08bfbd-mp:local-a
git merge local-a

# ۳. push
git push origin arena/3c08bfbd-mp
```

**⚠️ تداخل پیش‌بینی‌شده:** هیچ. فایل‌های مشترک = ۰.

### ✅ کاری که **من** می‌توانم (بدون push به MP)

```
۱. patch تبار A را به صورت فایل تولید کنم
۲. آن را در Chat2DB بگذارم (که push می‌شود)
۳. مالک آن را روی MP اعمال کند
```

---

## ۶. کهنگی‌های واقعی در تبار A

اگر تبار A را روی B merge کنی، این‌ها باید بعدش اصلاح شوند:

| چیز | در A | در B | باید |
|---|---|---|---|
| `cross-spawn` | ۷.۰.۶ | **۷.۱.۲** | از B |
| `mp-app/studio/package-lock.json` | قدیمی | جدید | از B |
| `docs/MuscleParadise/` | ندارد | ۴۱۶ فایل | از B |
| `scripts/dev/sandbox/` | ندارد | ۸ فایل | از B |

**یعنی: B باید برنده شود در هر تعارض deps.**

---

## ۷. لاگ بررسی (شاهد)

```bash
# ۱. کشف جدایی
$ cd /tmp/mp && git fetch origin        # قبلاً: فقط main
$ git merge-base HEAD origin/arena/3c08bfbd-mp
24b4442...
$ git rev-list --count 24b4442..HEAD
2
$ git rev-list --count 24b4442..origin/arena/3c08bfbd-mp
3

# ۲. کشف علت
$ git config --get remote.origin.fetch
+refs/heads/main:refs/remotes/origin/main      ← فقط main
$ git config remote.origin.fetch "+refs/heads/*:refs/remotes/origin/*"
$ git fetch origin --prune
 * [new branch] arena/3c08bfbd-mp -> origin/arena/3c08bfbd-mp
 * [new branch] arena/5e0f64cf-mp -> origin/arena/5e0f64cf-mp
 * [new branch] arena/cfb2687f-mp -> origin/arena/cfb2687f-mp

# ۳. تأیید نبود نوشتن
$ git push --dry-run origin arena/3c08bfbd-mp
remote: Permission to yousefghorbanian98-create/MP.git denied
fatal: ... error: 403

$ gh api repos/.../MP/git/blobs -X POST -f content=probe -f encoding=utf-8
gh: Resource not accessible by integration (HTTP 403)

# ۴. تأیید نبود F-1
$ sqlite3 mp.db "select count(*) from members"
0
```

---

## ۸. سه اشتباه من در این نشست

| # | اشتباه | اثر | اصلاح |
|---|---|---|---|
| ۱ | `remote.origin.fetch` را چک نکردم | ۵ نوبت `origin/arena/3c08bfbd-mp` وجود نداشت و نفهمیدم | `git config` اصلاح شد |
| ۲ | گفتم «push 403 است» بدون تفکیک | مالک فکر کرد کاملاً مسدود است — ولی **آینه** نوشته | این سند |
| ۳ | F-1 را نپذیرفتم و نه رد — گفتم `UNKNOWN` | صادقانه بود، ولی **باید زودتر** می‌گفتم که نمی‌توانم بسنجم | این سند |

---

## ۹. قانون جدید برای HANDOFF

> **قانون ۶ — FETCH-ALL-BEFORE-ANY-CLAIM**
>
> قبل از هر ادعا دربارهٔ «شاخه / کامیت / وجود فایل روی ریموت»:
> ```bash
> git config --get remote.origin.fetch   # باید refs/heads/* باشد
> git fetch origin --prune
> git ls-remote origin --heads           # حقیقت ریموت، نه حافظهٔ محلی
> ```
> **`git branch -r` دروغ می‌گوید اگر fetch محدود باشد.**

این قانون باید به `HANDOFF/03-MICRO-LOOP/LOOP.md` گام ۱ اضافه شود.
