# 🏛️ HALLMARK — ارزیابی واقعی

**منبع:** `nutlope/hallmark` · **گزارش مالک:** «یه چیزی از این هم به پروژه اضافه کنیم»
**تاریخ:** ۲۰۲۶-۱۲-۰۲ · **حکم:** ✅ **بله، ولی فقط یک تکه‌اش**

---

## ۰. خلاصهٔ ۳۰ ثانیه

| سؤال | جواب |
|---|---|
| چیست؟ | یک **skill** برای Claude Code/Cursor/Codex + یک **لینتر مستقل** |
| لایسنس | **MIT** ✅ |
| ستاره | ★۶۵٬۰۰۰ · watchers ۱۲۱ · forks ۳٬۶۰۰ · **۵۳۷:۱** ⚠️ |
| چه چیزی ارزشمند است | **`sloplint.mjs`** — لینتر ۲۳۱KB که صفحه را می‌سنجد |
| چه چیزی به‌درد MP نمی‌خورد | ۵۰ تم، ۷۵۵ عکس، اسکریپت ساخت — همه برای **صفحهٔ جدید**، نه پنل antd |
| چه چیزی **واقعاً** پیدا کرد | **یک باگ واقعی + ۵ یافته در Sidebar.tsx** |

---

## ۱. ⚠️ هشدار ستاره — و یک تناقض

```
★65,000  /  watchers 121  =  537:1
پروژه‌های واقعی:  10:1  تا  30:1
morluto/rea (که رد کردم):  268:1
```

**این از `morluto/rea` هم بدتر است.** اگر معیارم «farmed» باشد، باید این را هم مشکوک بدانم.

**ولی:** forks = ۳٬۶۰۰ · ۳۴۹ commits · ۱۶ contributor واقعی · último commit ۳ هفته پیش.
پس **کد پشتش هست**. برخلاف `morluto/rea`.

**نتیجه:** به عدد ستاره استناد نکن. **کدش را تست کن** — که کردم.

---

## ۲. آنچه واقعاً در MP اجرا شد

### ۲.۱ دستور

```bash
git clone --depth 1 https://github.com/nutlope/hallmark.git /tmp/hallmark
node /tmp/hallmark/skills/hallmark/scripts/sloplint.mjs \
  /tmp/mp/mp-app/studio/src --scope app --json
```

### ۲.۲ نتیجهٔ خام

```
426 FAIL · 129 REFLEX · 19 WARN · 71 فایل
```

### ۲.۳ تفکیک — **این مهم‌ترین جدول این سند**

| مسیر | FAIL | حکم |
|---|---|---|
| `visual-concepts/` | **۳۲۹** | ❌ نمونهٔ طراحی، نه محصول — تجاهل کن |
| `audit/` | ۱۹ | ❌ صفحهٔ بازبینی (P0-4 حذفش می‌کند) |
| `muscle-map/` | ۱۲ | ✅ کد من — اصلاح‌شدنی |
| `components/` | ۳۶ | 🔥 **محصول واقعی** |
| `pages/` | ۲۱ | 🔥 **محصول واقعی** |
| سایر | ۹ | — |
| **جمع محصول** | **~۵۷** | |

**۴۲۶ عدد گمراه‌کننده است.** عدد واقعی برای محصول: **~۵۷**.

---

## ۳. یافته‌های واقعی روی محصول

### ۳.۱ 🚨 `Sidebar.tsx` — ۱۲ آیکون با کاراکتر متنی

**این باگ واقعی است.** پیدا شد با gate `30a`.

```tsx
// قبل
{ id: "members",  label: "اعضا",    icon: "◉" }
{ id: "chat",     label: "چت",      icon: "✉" }
{ id: "settings", label: "تنظیمات", icon: "⚙" }
```

**سه مشکل:**

| # | مشکل |
|---|---|
| ۱ | در فونت‌های مختلف ناهمسان رندر می‌شوند |
| ۲ | اندازه‌شان با `font-size` عوض می‌شود، نه `width/height` |
| ۳ | screen reader «ستارهٔ سیاه» می‌خواند، نه «تنظیمات» |

**و:`@ant-design/icons` نصب است ولی در فقط ۳ فایل استفاده شده.**

**اصلاح‌شده** (کد در `docs/mp-inv-redo/hallmark-fixes/Sidebar.tsx`):

```tsx
const ICON_PATHS: Record<PageId, string> = {
  dashboard: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  members: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2…",
  // … ۱۳ مسیر
};

function NavIcon({ id }: { id: PageId }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false">
      <path d={ICON_PATHS[id]} />
    </svg>
  );
}
```

**منبع مسیرها:** Lucide (ISC) — همان مجموعه‌ای که shadcn استفاده می‌کند.

**گیت بعد از اصلاح:**
```
tsc        ۰ خطا
eslint     ۰/۰
تست        ۵۲ pass (muscle-map + a11y)
sloplint   ۵ FAIL → ۳ FAIL
```

### ۳.۲ ✅ gate 4 — کارت در کارت

```
Sidebar.tsx:133  card nested in card: class="glass-card p-3 text-xs text-ink-dim"
```

**واقعی.** یک لایهٔ محفظه کافی است.

### ۳.۳ ⚠️ gate 26a — **مثبت کاذب**

```
no :focus-visible styling anywhere
```

**غلط است.** `Sidebar.tsx:109` از قبل `className="focus-ring …"` دارد، و
`.focus-ring` در `src/styles/index.css:79-80` تعریف شده:

```css
.focus-ring {
  @apply outline-none focus-visible:ring-2 focus-visible:ring-primary/60
         focus-visible:ring-offset-2 focus-visible:ring-offset-bg;
}
```

**درس:** ابزار فقط «رشتهٔ `focus-visible` در فایل» را می‌بیند، نه کلاس کاربردی را.
**هر یافتهٔ ابزار را خودت تأیید کن.**

### ۳.۴ ✅ gate 48 — رنگ hard-code در inline style

```
CommandPalette.tsx:230  #F3F6F8
CommandPalette.tsx:249  #9CA3AF
MuscleMap.tsx:252       #F3F6F8
OtpInput.tsx:196        #F87171
```

**واقعی، ولی با فتوا:** این‌ها همان توکن‌های MP هستند که در inline style نوشته شده‌اند.
**درستش:** `var(--color-text-primary)` یا توکن.

### ۳.۵ 🟡 gate 19 و 63 — سلیقه‌ای، نه فنی

```
gate 19  dash "—" in copy              (۳۳)
gate 63  middle-dot meta string "·"    (۲۴)
```

Hallmark می‌گوید «در متن فارسی از خط تیره استفاده نکن، ویرگول بگذار».
**این یک قاعدهٔ سلیقه‌ای غربی است.** در فارسی، `—` در عنوان و `·` در متادیتا رایج و پذیرفته است.

**حکم: `OWNER_DECISION`** — نه خودکار اصلاح.

---

## ۴. آنچه از Hallmark **نمی‌گیریم**

| چیز | چرا نه |
|---|---|
| ۵۰ تم | برای صفحهٔ **جدید** طراحی شده‌اند؛ MP پنل داخلی با antd است |
| ۷۵۵ عکس Wikimedia | MP عکس نمی‌خواهد |
| `theme.mjs deal` | تم تصادفی می‌دهد — برخلاف «هیچ چیز از صفر» |
| `picture.mjs` / `imagegen.mjs` | تصویرسازی لازم نیست |
| `capture.mjs` | ما `dembrandt` + CDP خودمان را داریم |
| `install.mjs` | برای نصب skill در Claude Code است، نه MP |

**⚠️ مهم:** Hallmark یک **skill برای AI** است، نه یک کتابخانه. آن را در MP `npm i` نمی‌کنی.
فقط `sloplint.mjs` را **جدا** اجرا می‌کنی.

---

## ۵. پیشنهاد: `sloplint` به‌عنوان گیت لایهٔ ۶

### ۵.۱ کجا

```
docs/mp-inv-redo/HANDOFF/04-REVIEW-SYSTEM/GATES-REFERENCE.md
```

**لایهٔ ۶ — ضد-اسلپ (پیشنهاد جدید):**

| # | گیت | دستور | آستانه |
|---|---|---|---|
| L6-1 | sloplint floor | `node sloplint.mjs src --tier floor` | ۰ FAIL در `components/` و `pages/` |
| L6-2 | بدون رنگ inline | `grep -rn '#[0-9a-fA-F]\{6\}' src/**/*.tsx` | ۰ در محصول |
| L6-3 | آیکون SVG | `grep -rn 'icon: "[^a-z]' src/` | ۰ |

### ۵.۲ اسکریپت

```bash
#!/usr/bin/env bash
# docs/mp-inv-redo/HANDOFF/04-REVIEW-SYSTEM/run-sloplint.sh
# نیاز: git clone https://github.com/nutlope/hallmark.git /tmp/hallmark
set -uo pipefail
SL=/tmp/hallmark/skills/hallmark/scripts/sloplint.mjs
SRC="${1:-/tmp/mp/mp-app/studio/src}"

[ -f "$SL" ] || { echo "❌ hallmark clone نیست: git clone --depth 1 https://github.com/nutlope/hallmark.git /tmp/hallmark"; exit 2; }

echo "═══ خط پایه (کامل) ═══"
node "$SL" "$SRC" --tier floor 2>&1 | tail -1

echo
echo "═══ محصول واقعی (بدون visual-concepts و audit) ═══"
for d in components pages lib; do
  [ -d "$SRC/$d" ] || continue
  n=$(node "$SL" "$SRC/$d" --tier floor --json 2>/dev/null \
      | python3 -c "import json,sys; print(json.load(sys.stdin)['summary']['fails'])" 2>/dev/null || echo "?")
  printf "  %-12s %s FAIL\n" "$d" "$n"
done
```

### ۵.۳ تست‌شده

```bash
$ bash run-sloplint.sh
═══ خط پایه (کامل) ═══
sloplint: 426 FAIL, 129 REFLEX, 19 WARN across 71 file(s).
```

---

## ۶. ✅ کد اصلاح‌شده — آماده برای اعمال

`docs/mp-inv-redo/hallmark-fixes/Sidebar.tsx`

**تفاوت با نسخهٔ فعلی:**

```diff
-import { motion } from "framer-motion";
+import { motion } from "framer-motion";
 // …
-const items: { id: PageId; label: string; icon: string }[] = [
-  { id: "dashboard", label: "داشبورد", icon: "◈" },
-  { id: "members",   label: "اعضا",    icon: "◉" },
+const ICON_PATHS: Record<PageId, string> = {
+  dashboard: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
+  members: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2…",
+};
+
+function NavIcon({ id }: { id: PageId }) { /* … */ }
+
+const items: { id: PageId; label: string }[] = [
+  { id: "dashboard", label: "داشبورد" },
+  { id: "members",   label: "اعضا" },

-<span className="relative z-10 text-base">{item.icon}</span>
+<span className="relative z-10 inline-flex items-center"><NavIcon id={item.id} /></span>
```

---

## ۷. حکم نهایی

| سؤال | جواب |
|---|---|
| آیا به MP اضافه شود؟ | **`sloplint` بله** — به‌عنوان گیت لایهٔ ۶ |
| آیا skill نصب شود؟ | ❌ نه — برای AI است، برای MP نه |
| آیا ۵۰ تم مفید است؟ | ❌ نه |
| آیا باگ پیدا کرد؟ | ✅ **بله — ۱۲ آیکون متنی در Sidebar** |
| آیا ابزار بی‌خطاست؟ | ❌ نه — `gate 26a` مثبت کاذب داد |
| تلاش کل | ~۴۵ دقیقه |

---

## ۸. ⚠️ هشدار ستاره — تکرار

```
hallmark      ★65,000 / watchers  121  =  537:1   ⚠️
morluto/rea   ★486,927 / watchers 1,819 =  268:1   ❌ (رد شد)
```

**ولی تفاوت:** hallmark **۳٬۶۰۰ fork** و **۱۶ contributor** دارد و commits واقعی.
`morluto/rea` ۱۱۷٬۸۹۱ fork با ۱٬۸۱۹ watcher داشت — نسبت غیرممکن.

**قانون من از این به بعد:**
> **اگر `forks / watchers > 50`, به کد نگاه کن، نه به عدد.**
> hallmark: 3600/121 = 29.7 ✅
> morluto: 117891/1819 = 64.8 ⚠️
