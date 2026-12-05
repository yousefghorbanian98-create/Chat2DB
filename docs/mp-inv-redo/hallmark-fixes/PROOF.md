# 🔬 اثبات اصلاح — Sidebar.tsx

**نتیجه:** ۱۲ آیکون متنی → ۱۳ مسیر SVG · tsc ۰ · eslint ۰/۰ · ۵۲ تست pass

---

## ۱. قبل

```bash
$ grep -c 'icon: "[◈◉▤◇◬✉◎▦▾◆▣⚙]"' src/components/Sidebar.tsx
12
```

```tsx
const items: { id: PageId; label: string; icon: string }[] = [
  { id: "dashboard", label: "داشبورد", icon: "◈" },
  { id: "members",   label: "اعضا",    icon: "◉" },
  { id: "programs",  label: "برنامه‌ها", icon: "▤" },
  { id: "nutrition", label: "تغذیه",   icon: "◇" },
  { id: "assessment",label: "ارزیابی", icon: "◬" },
  { id: "chat",      label: "چت",      icon: "✉" },
  { id: "checkin",   label: "حضور",    icon: "◎" },
  { id: "classes",   label: "کلاس‌ها", icon: "▦" },
  { id: "finance",   label: "مالی",    icon: "◈" },
  { id: "expenses",  label: "هزینه‌ها", icon: "▾" },
  { id: "analytics", label: "تحلیل‌ها", icon: "◆" },
  { id: "shop",      label: "فروشگاه", icon: "▣" },
  { id: "settings",  label: "تنظیمات", icon: "⚙" },
];
```

## ۲. بعد

```bash
$ grep -c 'icon: "[◈◉▤◇◬✉◎▦▾◆▣⚙]"' src/components/Sidebar.tsx
0                        ← پاک

$ grep -c '^  [a-z]*: "M' src/components/Sidebar.tsx
13                       ← ۱۳ مسیر SVG

$ grep -c "NavIcon id=" src/components/Sidebar.tsx
1

$ grep -c 'aria-hidden="true" focusable="false"' src/components/Sidebar.tsx
1
```

```tsx
const ICON_PATHS: Record<PageId, string> = {
  dashboard: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  members:   "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8…",
  // … ۱۳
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

const items: { id: PageId; label: string }[] = [
  { id: "dashboard", label: "داشبورد" },
  { id: "members",   label: "اعضا" },
  // … ۱۳
];
```

```tsx
// رندر
<span className="relative z-10 inline-flex items-center"><NavIcon id={item.id} /></span>
```

---

## ۳. گیت‌ها

| گیت | نتیجه |
|---|---|
| `npx tsc -b` | ✅ exit 0 |
| `npx eslint src/components/Sidebar.tsx` | ✅ 0 problems |
| `npx vitest run tests/muscle-map.test.ts tests/muscle-map.render.test.tsx tests/a11y.test.tsx` | ✅ **52 passed** (3 files) |
| `sloplint Sidebar.tsx` | ۵ FAIL → **۳ FAIL** |

---

## ۴. آنچه هنوز باز است

| gate | ادعا | حکم |
|---|---|---|
| `4` `:133` | card nested in card | ✅ واقعی — یک `<div class="glass-card">` در داخل `.mt-auto` |
| `19` `:136` | dash `—` در «سیستم فعال — گیت ورود متصل» | 🟡 سلیقه‌ای — در فارسی رایج |
| `26a` | «هیچ focus-visible» | ❌ **مثبت کاذب** — `.focus-ring` هست |

---

## ۵. اثبات در مرورگر — چه چیزی نشد

تلاش کردم سایدبار را در Chromium عکس بگیرم:

```
$ node /tmp/shotsidebar2.mjs
PROBE: {"err":"no nav","body":"MP\nورود به Muscle Paradise\n\nبا کد یک‌بارمصرف وارد…"}
```

**صفحهٔ ورود است، نه داشبورد.** سایدبار فقط بعد از لاگین نمایش داده می‌شود و لاگین به بک‌اند نیاز دارد.

**پس اثبات من:**
- ✅ **کد** (بالا — ۵ دستور، عدد دارد)
- ✅ **گیت** (tsc، eslint، ۵۲ تست)
- ❌ **عکس از سایدبار** — `DEVICE_REQUIRED` / `STAGING_REQUIRED`

**صادقانه:** عکس ندارم. عدد و تست دارم.

---

## ۶. کامیت

```
dfd6dfb L6-2: Sidebar icons from text chars to inline SVG
```

**⚠️ فقط local — push 403 است.** برای مالک: `MERGE-SCRIPT.sh`
