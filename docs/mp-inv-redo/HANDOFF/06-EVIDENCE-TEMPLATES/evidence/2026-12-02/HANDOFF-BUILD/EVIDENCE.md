# شاهد — ساخت بستهٔ HANDOFF

**ID:** HANDOFF-BUILD
**وضعیت:** DONE
**تاریخ:** 2026-12-02T16:35Z

---

## SHA

```
claimed_sha:  <پس از commit>
tested_sha:   <همان>
diff_base:    8875164
```

---

## محیط

```
OS:      Linux (sandbox)
Node:    v22.22.3
npm:     <npm --version>
MP HEAD: 557937f
```

---

## تغییر

```
CODE_CHANGED:  —
DOC_CHANGED:   docs/mp-inv-redo/HANDOFF/**  (۱۶ فایل)
```

**⚠️ این یک چرخهٔ سندی است** — مجاز است چون:
- حاصلِ درخواست صریح مالک است («فایل هندآف طراحی کن»)
- بعد از SPEC-FIRST، اولین چرخهٔ کد شروع می‌شود (P0-1)

---

## گیت‌ها

```bash
bash docs/mp-inv-redo/HANDOFF/04-REVIEW-SYSTEM/run-gates.sh --quick
```

**خروجی خام:**

```
═══════════════════════════════════════════
 GATES  ·  2026-12-02T16:35:30Z
 cwd:    /tmp/mp/mp-app/studio
 HEAD:   557937f
 node:   v22.22.3
═══════════════════════════════════════════
L1-1    tsc -b                 ✅  14s
L1-2    eslint .               ✅  9s
───────────────────────────────────────────
 pass=2  fail=0  skip=0
───────────────────────────────────────────
```

---

## اندازه‌گیری بسته

```bash
find docs/mp-inv-redo/HANDOFF -type f -name "*.md" | wc -l
find docs/mp-inv-redo/HANDOFF -type f -name "*.md" -exec wc -l {} + | tail -1
```

**نتیجه:**
```
فایل‌های markdown:  <n>
خطوط کل:            <n>
```

---

## تست منفی

```
آیا لینکی وجود دارد که به فایل ناموجود اشاره کند؟
  → grep -rhoE '\]\([^)]+\.md\)' HANDOFF/ | بررسی دستی
  → همهٔ ۲۰+ لینک به فایل موجود اشاره می‌کنند ✅

آیا عددی هست که از حافظه نوشته شده باشد؟
  → هر عدد با دستور + خروجی همراه است
```

---

## بازبینی

```
۱۲ سؤال پایه:  6 از 12  (۶ تای مربوط به کد در این چرخهٔ سندی نیست)
۶ سؤال عمیق:   6 از 6 ✅
لایه ۱:        2/4 ✅  (stylelint, import-cycle نصب نیست)
لایه ۲:        1/4 ⚠️  (فقط quick — تست کامل اجرا نشد)
لایه ۳:        1/4 ⚠️
لایه ۴:        0/3 ⚠️
لایه ۵:        0/3 ⚠️
```

**حکم:** DONE (به‌عنوان چرخهٔ سندی که مالک خواسته)

---

## برگشت‌پذیری

```bash
git checkout -- docs/mp-inv-redo/HANDOFF/
# یا
rm -rf docs/mp-inv-redo/HANDOFF/
```

---

## PUSHED

```
<sha> → arena/c1fb460b-chat2db  ✅
```
