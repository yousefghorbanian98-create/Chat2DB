# 📋 EVIDENCE TEMPLATE — قالب شاهد

> هر آیتم DONE باید یکی از این‌ها داشته باشد.
> بدون شاهد → `NOT_RUN`، نه `PASS`.

---

## قالب کامل

```markdown
### <ID> — <عنوان>

**وضعیت:** DONE | PARTIAL | BLOCKED | NOT_RUN
**تاریخ:** YYYY-MM-DD HH:MM

---

#### SHA
claimed_sha:  <کامیت من>
tested_sha:   <همان که تست را اجرا کردم>     ← باید یکی باشند
diff_base:    <SHA قبلی>

**⚠️ اگر یکی نیست → NOT_RUN**

---

#### محیط
OS:           Linux (sandbox)
Node:         <node --version>
Package mgr:  npm <npm --version>
ابزار:        TypeScript <n> · ESLint <n> · Vitest <n>

---

#### تغییر
CODE_CHANGED:
  src/audit/AuditMuscleMap.tsx   +0  -1
DOC_CHANGED:
  BUILD-STATE.md                 +1  -1

**⚠️ اگر CODE_CHANGED خالی و DOC_CHANGED پر → اتلاف**

---

#### دستورها (با cwd)

```bash
cd /tmp/mp/mp-app/studio

# ۱. حذف hint
sed -i '/hint: `G \${i + 1}`,/d' src/audit/AuditMuscleMap.tsx

# ۲. تأیید
grep -n "hint:" src/audit/AuditMuscleMap.tsx
# → (هیچ خروجی)
```

---

#### نتیجه

| گیت | دستور | نتیجه |
|---|---|---|
| L1-1 | `npx tsc -b` | ✅ ۰ خطا |
| L1-2 | `npx eslint .` | ✅ ۰ خطا ۰ هشدار |
| L2-1 | `npx vitest run` | ✅ 598p / 15s / 0f |
| L5-1 | `npx vite build` | ✅ exit 0 |

**خروجی خام:**
```
<پیست کن>
```

---

#### تست منفی

```tsx
it("گزینه‌ای با hint ندارد", () => {
  const items = buildPaletteItems();
  expect(items.every(i => i.hint === undefined)).toBe(true);
});
```
**نتیجه:** ✅ pass

---

#### بازبینی

```
۱۲ سؤال پایه:  12 از 12 ✅
۶ سؤال عمیق:   6 از 6 ✅   (فقط P1+)
لایه ۱:        4/4 ✅
لایه ۲:        4/4 ✅
لایه ۳:        2/4 ⚠️  (axe نصب نیست)
لایه ۴:        2/3 ⚠️  (backstop نصب نیست)
لایه ۵:        3/3 ✅
```

---

#### ریسک باقی‌مانده

```
- G سپس عدد ساخته نشد → P3-1 ثبت شد
- دسترسی push 403 → PARTIAL
```

#### برگشت‌پذیری

```bash
git checkout -- src/audit/AuditMuscleMap.tsx
```

#### PUSHED

```
<sha> → arena/3c08bfbd-mp   ✅
یا
blocked_by_environment (403)
```
```

---

## قالب کوتاه — برای آیتم XS

```markdown
### P0-3 — کامنت «عمداً»

**DONE** · 2026-12-02 16:45
**sha:** claimed=`abc1234` tested=`abc1234` ✅
**تغییر:** OtpInput.tsx +4 -0
**دستور:** `grep -c "عمداً" src/components/muscle-map/OtpInput.tsx` → 1
**گیت:** tsc 0 · eslint 0/0 · vitest 598p/15s/0f
**push:** `abc1234` ✅
**بازگشت:** `git checkout -- src/components/muscle-map/OtpInput.tsx`
```

---

## ❌ نمونه‌های شاهد جعلی

### ۱. بدون SHA

```
P0-1: DONE — hint حذف شد
```
**چرا غلط:** کدام commit؟ روی کدام شاخه؟

### ۲. PASS بدون اجرا

```
P1-1: DONE — CSP اضافه شد
```
**چرا غلط:** کجا اجرا شد؟ DevTools؟ خروجی کجاست؟

### ۳. SHA متفاوت

```
claimed_sha: abc123
tested_sha:  def456
PASS
```
**چرا غلط:** تست روی کد دیگری اجرا شد. این `NOT_RUN` است.

### ۴. «روی سیستم من کار می‌کرد»

```
P0-1: DONE — روی localhost تست کردم، کار کرد
```
**چرا غلط:** localhost ≠ SHA. دستور + خروجی می‌خواهم.

### ۵. اسکرین‌شات تنها

```
P0-1: DONE — [اسکرین‌شات]
```
**چرا غلط:** اسکرین‌شات نمی‌گوید کدام commit، کدام شاخه.

### ۶. تست skip

```
P0-1: DONE — تست‌ها pass (۳ skip کردم)
```
**چرا غلط:** skip = تست‌نشده. `LOOP_STALLED` بنویس.

---

## 🎯 حداقل مطلق

اگر وقت کم داری، این کافی است:

```
ID + DONE/PARTIAL + claimed_sha + tested_sha + یک دستور + یک عدد + PUSHED sha
```

**مثال:**
```
P0-2 DONE · sha=abc123=abc123 · `grep -c 'toLocaleString' MuscleMap.tsx` → 1 · pushed abc123
```
