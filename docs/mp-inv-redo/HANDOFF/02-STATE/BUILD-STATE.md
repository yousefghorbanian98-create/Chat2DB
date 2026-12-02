# 📊 BUILD-STATE — منبع حقیقت وضعیت

> **قانون:** این فایل قبل از پایان هر نوبت باید commit و push شود.
> بالاترین ردیف با وضعیت ≠ `DONE` همیشه «اقدام بعدی» است.

**آخرین به‌روزرسانی:** ۲۰۲۶-۱۲-۰۲ · **HEAD:** `8875164` · **BRANCH:** `arena/c1fb460b-chat2db`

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
| 17 | **P5** | ✅ DONE | «نصب نکن» مستند شد | — | — |
| 18 | **P6-1** | TODO | — | اسکرین‌شات بعد از P0-1 و P0-2 | P0 |
| 19 | **P6-2** | TODO | — | پرامپت Flutter با پالت درست بازنویسی | — |
| 20 | **P6-3** | TODO | — | `muscle-map/README.md` بعد از P0 | P0 |
| 21 | **P6-4** | TODO | — | اسکریپت گزارش خودکار دروازه‌ها | — |
| 22 | **P7-1** | ✅ DONE | `dembrandt` اجرا شد، ۴ خروجی | — | — |
| 23 | **P7-2** | ✅ DONE | `curl :5189/tokens.html` → 200 | — | — |
| 24 | **P7-3** | ✅ DONE | dembrandt روی tokens.html → ۳ رنگ | — | — |
| 25 | **P7-4** | TODO | — | `npx backstop init` روی `tokens.html` | — |
| 26 | **P7-5** | ✅ DONE | `NOTES.md` ۲۸۲ خط | — | — |
| 27 | **P7-6** | TODO | — | `primaryDark` روی کارت ۴٫۸۲ — قانون یا تغییر | OWNER_DECISION |
| 28 | **P7-7** | TODO | — | `border` شفاف → `borderSolid` | — |
| 29 | **P7-8** | TODO | — | `tokens.html` به baseline تبدیل | P7-4 |
| 30 | **P8-1** | ✅ DONE | `showcase.html` · صفر خطا | — | — |
| 31 | **P8-2** | ✅ DONE | ۵ باگ مستند در `BUILD-LOG.md` | — | — |
| 32 | **P8-3** | TODO | — | ۴ درس را به `NOTES.md` «تله‌ها» اضافه کن | — |
| 33 | **P8-4** | TODO | — | انتقال `showcase.html` به MP Studio؟ | OWNER_DECISION |
| 34 | **P8-5** | TODO | — | سه کامپوننت نوا را به React پورت کن | OWNER_DECISION |
| 35 | **G50** | TODO | — | دروازهٔ بعدی | — |
| 36 | **M114** | TODO | — | mutation بعدی | — |
| 37 | **L6-1** | 🔴 ۰/۷۰ | run-sloplint.sh | ۷۰ FAIL محصول را کم کن | — |
| 38 | **L6-2** | ✅ DONE | Sidebar ۱۲ آیکون → SVG | — | — |
| 39 | **L6-3** | TODO | — | ۲۱ رنگ inline → توکن | P7-7 |

---

## شمارش

```
✅ DONE        :  8   (P5, P7-1, P7-2, P7-3, P7-5, P8-1, P8-2  = 7)
🟡 PARTIAL    :  0
⬜ TODO       : 26
🔴 BLOCKED    :  1   (B-1)
❓ UNKNOWN    :  0
─────────────────────
جمع           : 36
```

> ⚠️ **این عدد را با حافظه پر نکن.** هر بار با `bash script/todo-status.sh /tmp/mp` بسنج.

---

## 🎯 اقدام بعدی — یکی، دقیق

```
NEXT: P0-1

چرا این: P0-1 مستقل است، هیچ وابستگی ندارد، ۱۰ دقیقه است،
         و یک «دروغ» واقعی در محصول را می‌بندد (`G 3` جعلی).
         B-1 (بلاکر) در دست مالک است، پس منتظر او نمی‌مانیم.

چطور:
  ۱. cd /tmp/mp/mp-app/studio
  ۲. فایل src/audit/AuditMuscleMap.tsx خط ۶۴ را باز کن
  ۳. خط `hint: \`G ${i + 1}\`,` را حذف کن
  ۴. npx tsc -b && npx eslint src/audit/AuditMuscleMap.tsx
  ۵. grep -n "hint:" src/audit/AuditMuscleMap.tsx   → باید خالی باشد
  ۶. commit: "P0-1: حذف میان‌بر جعلی G — evidence: grep ۰ نتیجه"
  ۷. git push origin arena/3c08bfbd-mp   (اگر 403 → PARTIAL، برو P0-2)
  ۸. STATE این ردیف را DONE کن
  ۹. برو P0-2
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
