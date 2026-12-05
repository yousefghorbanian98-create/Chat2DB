# 📊 BUILD-STATE — منبع حقیقت وضعیت

> **قانون:** این فایل قبل از پایان هر نوبت باید commit و push شود.
> بالاترین ردیف با وضعیت ≠ `DONE` همیشه «اقدام بعدی» است.

**آخرین به‌روزرسانی:** ۲۰۲۶-۱۲-۰۲ · **HEAD MP:** `b8f3785` (merge دو تبار) · **HEAD Chat2DB:** `32b8c4f` · **BRANCH MP:** `arena/3c08bfbd-mp`

---

## جدول اصلی

| # | ID | وضعیت | شاهد | اقدام بعدی دقیق | blocked_by |
|---|---|---|---|---|---|
| 1 | **B-1** | 🔴 BLOCKED | `git push --dry-run` → 403 · `gh api git/blobs POST` → 403 | **مالک باید merge کند** — `MERGE-SCRIPT.sh` | محیط |
| 0 | **L-1** | 🔴 BLOCKED | دو تبار جدا: local `557937f` · remote `c98446a` | `bash docs/mp-inv-redo/MERGE-SCRIPT.sh` | B-1 |
| 2 | **P0-1** | TODO | — | `hint: \`G ${i+1}\`` را از `AuditMuscleMap.tsx:64` حذف کن | — |
| 3 | **P0-2** | TODO | — | `MuscleMap.tsx:258` → `toLocaleString("fa-IR")` | — |
| 4 | **P0-3** | TODO | — | کامنت «عمداً» کنار `fontVariantNumeric` در `OtpInput.tsx:172` | — |
| 5 | **P0-4** | TODO | — | عکس نهایی بگیر، بعد `audit.html` + `src/audit/` را حذف کن | P0-1, P0-2 |
| 6 | **P1-1** | TODO | — | CSP در `electron/main.cjs` با `onHeadersReceived` | STAGING_REQUIRED |
| 7 | **P1-2** | TODO | — | `vitest-axe` + `color2k` — **اول بشمار، بعد fix کن** | — |
| 8 | **P1-3** | TODO | — | `normalizeFa` به `src/lib/` منتقل کن | — |
| 9 | **P1-4** | TODO | — | `style-dictionary` → `theme.dart` خودکار | OWNER_DECISION |
| 10 | **P2-1** | TODO | — | `MuscleMap` را در `Members.tsx` بگذار | P2-1a تصمیم |
| 11 | **P2-2** | TODO | — | `OtpInput` در `PhoneChangeDialog` | — |
| 12 | **P2-3** | TODO | — | `rollup-plugin-visualizer` | — |
| 13 | **P2-4** | TODO | — | `@tailwindcss/container-queries` | — |
| 14 | **P2-5** | TODO | — | اعداد فارسی در ۱۴ از ۶۷ فایل | — |
| 15 | **P3-1..12** | TODO | — | ۱۲ فیچر تعاملی — `OWNER_DECISION` | تصمیم |
| 16 | **P4** | TODO | — | مسدود یا نیاز به تصمیم | متغیر |
| 17 | **P5** | 📄 UNVERIFIED | «نصب نکن» مستند شد | — | — |
| 18 | **P6-1** | TODO | — | اسکرین‌شات بعد از P0-1 و P0-2 | P0 |
| 19 | **P6-2** | TODO | — | پرامپت Flutter با پالت درست بازنویسی | — |
| 20 | **P6-3** | TODO | — | `muscle-map/README.md` بعد از P0 | P0 |
| 21 | **P6-4** | TODO | — | اسکریپت گزارش خودکار دروازه‌ها | — |
| 22 | **P7-1** | 📄 UNVERIFIED | `dembrandt` اجرا شد، ۴ خروجی | — | — |
| 23 | **P7-2** | 📄 UNVERIFIED | `curl :5189/tokens.html` → 200 | — | — |
| 24 | **P7-3** | 📄 UNVERIFIED | dembrandt روی tokens.html → ۳ رنگ | — | — |
| 25 | **P7-4** | TODO | — | `npx backstop init` روی `tokens.html` | — |
| 26 | **P7-5** | 📄 UNVERIFIED | `NOTES.md` ۲۸۲ خط | — | — |
| 27 | **P7-6** | TODO | — | `primaryDark` روی کارت ۴٫۸۲ — قانون یا تغییر | OWNER_DECISION |
| 28 | **P7-7** | TODO | — | `border` شفاف → `borderSolid` | — |
| 29 | **P7-8** | TODO | — | `tokens.html` به baseline تبدیل | P7-4 |
| 30 | **P8-1** | 📄 UNVERIFIED | `showcase.html` · صفر خطا | — | — |
| 31 | **P8-2** | 📄 UNVERIFIED | ۵ باگ مستند در `BUILD-LOG.md` | — | — |
| 32 | **P8-3** | TODO | — | ۴ درس را به `NOTES.md` «تله‌ها» اضافه کن | — |
| 33 | **P8-4** | TODO | — | انتقال `showcase.html` به MP Studio؟ | OWNER_DECISION |
| 34 | **P8-5** | TODO | — | سه کامپوننت نوا را به React پورت کن | OWNER_DECISION |
| 35 | **G50** | TODO | — | دروازهٔ بعدی | — |
| 36 | **M114** | TODO | — | mutation بعدی | — |
| 37 | **L6-2** | 🟡 ۳/۷۰ | run-sloplint.sh | ۶۷ FAIL محصول مانده (۳ مثبت کاذب) | — |
| 38 | **L6-2** | 📄 UNVERIFIED | Sidebar ۱۲ آیکون → SVG | — | — |
| 39 | **L6-3** | TODO | — | ۲۱ رنگ inline → توکن | P7-7 |
| 40 | **DB-1** | ✅ DONE | `06-…/DB-1/EVIDENCE.md` · ۱۳ تست | — | — |
| 41 | **DB-2** | ✅ DONE | `06-…/DB-2/EVIDENCE.md` · ۶ باگ · ۷ تست | — | — |
| 42 | **A11Y-1** | 📄 UNVERIFIED | `role="meter"` · ۴ تست | — | — |
| 43 | **CRASH-1** | 📄 UNVERIFIED | ErrorBoundary + ۳ باگ سفید | — | — |
| 44 | **HEAD-1** | 📄 UNVERIFIED | ۲۹ فایل `h3` بدون `h2` | — | — |
| 45 | **FE-0** | TODO | — | **لندینگ** — منتظر `landing-audience` | DB-3 |
| 46 | **FE-1** | TODO | — | ۸۶ `glass-card` → ۵ سطح | — |
| 47 | **Q11-1** | 🔴 OWNER | `uiLibraryGate.test.ts` regex کامنت را هم می‌گیرد | تصمیم مالک |
| 48 | **DB-3** | ✅ DONE | ۶ تصمیم جواب گرفت (۵ از ۶) | — | DB-4 |
| 49 | **DB-4** | ✅ DONE | `06-…/DB-4/EVIDENCE.md` · `/welcome` | — | — |
| 50 | **VC-1** | ✅ DONE | `06-…/VC-1/EVIDENCE.md` · ۳ تم | — | — |
| 51 | **MB-1** | ✅ DONE | `06-…/MB-1/EVIDENCE.md` · audit حذف | — | — |
| 52 | **CMDP-1** | 📄 UNVERIFIED | CommandPalette در کل اپ | — | — |
| 53 | **HB-1** | 📄 UNVERIFIED | HairlineBarbell — ۲ باگ مرورگری | — | — |
| 54 | **PRC-1** | 🔴 OPEN | **قیمت: بی‌جواب ماند** — بخش ساخته نشد | مالک جواب دهد | DB-5 |
| 55 | **MUSCLE-1** | ⏸ BACKLOG | `MuscleMap` ۳۱۰ خط، صفر استفاده | `VolumePanel` | — |
| 56 | **OTP-1** | ⏸ BACKLOG | `OtpInput` ۲۲۰ خط، صفر استفاده | بررسی | — |
| 57 | **SK-1** | ✅ DONE | **۲۱ مهارت** + `DESIGN.md` ۱۹ قاعده | — | — |
| 58 | **DR-1** | 📄 UNVERIFIED | `designRules.test.ts` — ۵ قاعده خودکار | — | — |
| 59 | **LN-1** | ✅ DONE | دو تبار merge شد `b8f3785` · ۵۹۸ تست | — | — |
| 60 | **AX-1** | ✅ DONE | axe-core · ۳۱ فایل h3 بدون h2 | — | — |
| 61 | **CRASH-2** | ✅ DONE | **۳ باگ صفحهٔ سفید** + ErrorBoundary | — | — |
| 62 | **METER-1** | ✅ DONE | `role="meter"` · ۴ تست | — | — |
| 63 | **L6-1** | ✅ DONE | sloplint ۷۰ FAIL · ۱۲ emoji→SVG | — | — |
| 64 | **F1-1** | ❓ **UNKNOWN** | `mp.db` خالی — تأیید نشد | اجرای seed | — |
| 65 | **BRK-1** | ⏸ BACKLOG | `breakinggood` — عکس→کد بدون LLM | بررسی‌شده، اجرا نشده | — |
| 66 | **RSP-1** | 🔴 OPEN | `getJson<T>` در ۷۰ نقطه — ادعای تایپ | — | RJ-1 |

---

## شمارش

```
✅ DONE        : 12
📄 UNVERIFIED : 14   ← کد نوشته شد، شاهدش در /tmp ماند
🟡 PARTIAL    :  1
⬜ TODO       : 30
⏸ BACKLOG    : 3   (MUSCLE-1، OTP-1، BRK-1)
🔴 BLOCKED    : 5
❓ UNKNOWN    : 1   (F1-1)
─────────────────────
📊 جمع           : 66
```

### 📄 UNVERIFIED یعنی چه

این 14 ردیف **ادعا** هستند، نه تأیید. کدشان نوشته شد و در `/tmp/mp` بود؛
`/tmp` پاک شد و شاهد ثبت نشده بود. **هرگز این‌ها را DONE نخوان** تا در اجرای
بعدی دوباره ساخته و شاهدشان ثبت شود.

**سه استثنا که شاهدشان زیر ID دیگری ثبت شده:**
- `A11Y-1` → شاهد در **METER-1**
- `CRASH-1` → شاهد در **CRASH-2**
- `HEAD-1` → شاهد در **AX-1**

> ⚠️ **این عدد را با حافظه پر نکن.** هر بار با `bash script/todo-status.sh /tmp/mp` بسنج.

---

## 🎯 اقدام بعدی — یکی، دقیق

```
NEXT: PRC-1 — قیمت، تنها تصمیمی که بی‌جواب ماند

چرا این: پنج از شش تصمیم بسته شد. ششمی («قیمت نشان بدهیم؟»)
         جوابش به «انیمیشن بدنسازی» برگشت — که ساخته شد (HB-1/DB-4).
         ولی خودِ قیمت هنوز باز است، و بخش قیمت در لندینگ
         عمداً وجود ندارد.

سه گزینه، هیچ‌کدام پیش‌فرض نیست:
  الف. بله، قیمت شفاف — عدد روی صفحه، دیگر قابل تغییر نیست
  ب. نه، «تماس بگیرید» — صاحب باشگاه امروز این را «گران» می‌خواند
  ج. رایگان امتحان کن، بعد قیمت — پیشنهاد من

تا جواب ندهی، لندینگ بدون بخش قیمت می‌ماند و این را هم می‌گوید.
```

---

## 📜 لاگ چرخه‌ها

| # | تاریخ | ID | نتیجه | شاهد | SHA |
|---|---|---|---|---|---|
| 1 | 2026-12-02 | P7-1 | DONE | dembrandt ۴ خروجی | `ac42e1f` |
| 2 | 2026-12-02 | P7-2 | DONE | curl 200 | `57639b6` |
| 3 | 2026-12-02 | P7-5 | DONE | NOTES.md 282 خط | `ac42e1f` |
| 4 | 2026-12-02 | P8-1 | DONE | showcase صفر خطا | `8875164` |
| 5 | 2026-12-02 | P8-2 | DONE | ۵ باگ مستند | `8875164` |
| 6 | 2026-12-02 | L6-2 | DONE | ۱۳ آیکون SVG | `dfd6dfb` |
| 7 | 2026-12-02 | CRASH-1 | DONE | ۳ باگ سفید + ErrorBoundary | `a527392` |
| 8 | 2026-12-02 | A11Y-1 | DONE | `role=meter` | `9219d25` |
| 9 | 2026-12-02 | DB-1 | DONE | ۱۳ تست | `6d38f88` |
| 10 | 2026-12-02 | DB-2 | DONE | ۶ باگ، ۷ تست | `e64a57f` |
| 11 | 2026-12-02 | DB-3 | DONE | ۶ تصمیم، ۵ جواب | `5c09951` |
| 12 | 2026-12-02 | DB-4 | DONE | لندینگ `/welcome` | `5c09951` |
| 13 | 2026-12-02 | VC-1 | DONE | ۳ تم + باگ G42 | `5c09951` |
| 14 | 2026-12-02 | MB-1 | DONE | audit حذف، ۲ یتیم نجات | `5c09951` |
| 15 | 2026-12-03 | SK-1 | DONE | ۲۱ مهارت + ۳ نقض رفع‌شده | `ad74db7` |
| 16 | 2026-12-02 | L6-1 | DONE | sloplint ۷۰ FAIL · ۱۲ emoji | `53403e6` |
| 17 | 2026-12-02 | METER-1 | DONE | role=meter · ۴ تست | `9219d25` |
| 18 | 2026-12-02 | CRASH-2 | DONE | ۳ باگ سفید + ErrorBoundary | `a527392` |
| 19 | 2026-12-02 | AX-1 | DONE | axe-core · ۳۱ فایل | `557937f` |
| 20 | 2026-12-02 | LN-1 | DONE | merge دو تبار `b8f3785` | `b8f3785` |
| 21 | 2026-12-02 | F1-1 | UNKNOWN | mp.db خالی | — |
| 22 | 2026-12-03 | SK-1 | DONE | ۲۱ مهارت + DESIGN.md | `ad74db7` |

> **این جدول را با transcript پر نکن.** فقط یک خط برای هر چرخه.

---

## 🔀 دو تبار — وضعیت

```
merge-base:  24b4442
LOCAL:       557937f   +2,040 خط  (muscle-map ۵ فایل، ۲۷۱ تست)
REMOTE:      c98446a   +949  خط   (MASTER-HANDOFF ۲۹۸، sandbox ۸ فایل، cross-spawn 7.1.2)
فایل مشترک:  ۰
merge تست:   ✅ تمیز · ۰ تداخل · tsc 0 · eslint 0/0 · 598 pass
```

| لازم | کجا |
|---|---|
| patch تبار A | `docs/mp-inv-redo/lineage-A.patch` (205KB، ۱۶ فایل) |
| اسکریپت ادغام | `docs/mp-inv-redo/MERGE-SCRIPT.sh` |
| سند کامل | `docs/mp-inv-redo/LINEAGE-BRIDGE.md` |

**⚠️ F-1 (ادعای تبار B) تأیید نشد:** `mp.db` من ۰ عضو دارد؛ نه ۱۲ نه ۱۴. → `UNKNOWN`

---

## ⛔ بلاکرهای فعال

| ID | بلاکر | نوع | راه‌حل | مالک؟ |
|---|---|---|---|---|
| **B-1** | push به MP → 403 (نه git نه gh api) | محیط | **MERGE-SCRIPT.sh** | **بله** |
| **L-1** | دو تبار جدا از `24b4442` | ساختاری | merge (تست‌شده) | **بله** |
| P1-1 | CSP نیاز به اجرا در Electron | `STAGING_REQUIRED` | `npm run electron` | بله |
| P7-6 | رنگ برند قابل تغییر؟ | `OWNER_DECISION` | تصمیم مالک | **بله** |
| P8-4 | showcase در MP؟ | `OWNER_DECISION` | تصمیم مالک | **بله** |
| P8-5 | پورت ۳ کامپوننت؟ | `OWNER_DECISION` | تصمیم مالک | **بله** |
