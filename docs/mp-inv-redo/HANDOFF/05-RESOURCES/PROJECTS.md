# 📚 PROJECTS — ۵۵ پروژهٔ ارزیابی‌شده

> **خلاصهٔ یک نگاه:** از ۵۵ پروژه، **۵ تا** واقعاً به MP می‌خورد.
> ۴۳ تا بی‌ربط یا فریم‌ورک دوم. ۷ تا **وجود ندارند**.
> این جدول را قبل از هر پیشنهاد «بیا از X استفاده کنیم» بخوان.

---

## 🔍 پروژه‌ای که «عکس → کد بدون LLM» است

| ابزار | حکم | چرا |
|---|---|---|
| **`breakinggood`** | ⏸ **بررسی شد، اجرا نشد** | `--capture-only` (صفر کلید) · `--no-ai` (فقط heuristic) · ⚠️ `--provider ollama` **vision ندارد** |

```bash
npx breakinggood <url> --capture-only   # screenshot + DOM + API، صفر کلید
npx breakinggood <url> --no-ai          # فقط heuristic، بدون LLM
npx breakinggood <url> --scan-only      # فقط اسکن
```

**وضعیت واقعی: در دستهٔ «یازده با شرط» بود، نه «انجام شد».** اگر دنبال ابزاری هستی
که واقعاً بدون LLM عکس را به کد تبدیل کند، **این همان است — ولی من اجرایش نکردم.**
ادعای اجرا نمی‌کنم.

## ✅ پنج که استفاده می‌شوند

| ابزار | ستاره | لایسنس | چه کاری | TODO |
|---|---|---|---|---|
| **axe-core** | ★۷٬۹۵۷ | MPL-2.0 | WCAG خودکار | P1-2 |
| **dembrandt** | — | MIT | سایت → توکن | ✅ انجام شد |
| **BackstopJS** | ★۷٬۲۰۶ | MIT | رگرسیون بصری | P7-4 |
| **eslint-plugin-jsx-a11y** | ★۳٬۶۳۳ | MIT | دسترسی در لینت | ✅ نصب است |
| **stylelint** | ★۱۱٬۵۶۸ | MIT | CSS | P2 |
| **`sloplint`** (hallmark) | ★۶۵٬۰۰۰ | MIT | anti-slop | ✅ ۷۰ FAIL واقعی |
| **`pixelmatch`** | — | ISC | مقایسه تصویر | ✅ خارج از لیست ۵۵ |

---

## ⚠️ یازده که شاید، با شرط

| ابزار | ستاره | شرط |
|---|---|---|
| `dembrandt` | — | ✅ همین حالا |
| `breakinggood` | — | فقط `--capture-only` یا `--no-ai` |
| `color2k` | ★۶۳۳ | برای `borderSolid` |
| `vitest-axe` | — | همراه axe-core |
| `style-dictionary` | ★۴٬۹۱۱ | `OWNER_DECISION` — برای `theme.dart` |
| `react-multi-date-picker` | ★۹۹۶ | ✅ نصب است |
| `magicui` | ★۲۳٬۸۱۷ | کپی-پیست، نه نصب |
| `motion-primitives` | ★۷٬۰۸۲ | کپی-پیست |
| `@tailwindcss/container-queries` | — | P2-4 |
| `rollup-plugin-visualizer` | — | P2-3 |
| `pa11y` | ★۴٬۶۰۸ | **LGPL** — فقط CLI، در bundle نه |

---

## ❌ رد شده — با دلیل

### فریم‌ورک دوم

| ابزار | ستاره | لایسنس | چرا رد |
|---|---|---|---|
| `shadcn/ui` | ★۱۲۹٬۷۶۸ | MIT | MP روی antd است |
| `daisyUI` | ★۴۳٬۰۷۵ | MIT | همان |
| `vercel-labs/ui` | ★۸٬۳۲۳ | Apache-2.0 | همان |
| `cult-ui` | ★۷٬۸۲۰ | MIT | همان |
| `eldoraui` | ★۱٬۹۷۸ | MIT | همان |
| `VengeanceUI` | ★۱٬۳۰۹ | MIT | همان |
| `vgpu` | ★۲٬۸۲۰ | MIT | GPU |

### جایگزین داریم

| ابزار | ستاره | چرا رد |
|---|---|---|
| `anime.js` | ★۷۵٬۴۱۲ | framer-motion هست |
| `react-spring` | ★۲۹٬۳۶۴ | همان |
| `auto-animate` | ★۱۳٬۹۸۷ | همان |
| `lottie-web` | ★۳۲٬۷۷۱ | حجم زیاد |
| `Motion` | ★۳۶٬۰۰۱ | ✅ نصب است |

### بی‌ربط به فرانت

| ابزار | ستاره | چرا |
|---|---|---|
| `airflow` | ★۴۷٬۸۰۶ | orchestration داده |
| `kestra` | ★۳۰٬۴۳۰ | همان |
| `activepieces` | ★۲۵٬۸۴۳ | همان |
| `temporal` | ★۲۴٬۸۴۰ | همان |
| `prefect` | ★۲۴٬۲۷۳ | همان |
| `node-red` | ★۲۳٬۹۱۴ | همان |
| `windmill` | ★۱۸٬۸۱۴ | همان |
| `argo-workflows` | ★۱۷٬۱۳۴ | همان |
| `dagster` | ★۱۶٬۵۰۶ | همان |
| `automatisch` | ★۱۴٬۰۳۹ | همان |

**این ۱۰ پروژه با ستاره‌های بالا کاملاً بی‌ربط‌اند.** هرگز پیشنهادشان نده.

### دیاگرام — بی‌ربط

| ابزار | ستاره | لایسنس |
|---|---|---|
| `excalidraw` | ★۱۳۶٬۷۵۹ | MIT |
| `penpot` | ★۶۳٬۰۷۱ | MPL-2.0 |
| `drawio` | ★۹٬۷۰۸ | Apache-2.0 |
| `kroki` | ★۴٬۴۲۲ | MIT |

### i18n — تک‌زبانه هستیم

| ابزار | ستاره | لایسنس | چرا رد |
|---|---|---|---|
| `formatjs` | ★۱۴٬۷۶۰ | **ندارد** ⚠️ | `Intl` کافی است |
| `i18next` | ★۸٬۶۷۲ | MIT | تک‌زبانه |
| `lingui` | ★۵٬۹۴۱ | MIT | همان |
| `tolgee` | ★۴٬۱۶۶ | NOASSERTION | همان |
| `weblate` | ★۶٬۱۹۷ | **GPL** | همان |

### تست — سنگین

| ابزار | ستاره | چرا رد |
|---|---|---|
| `lighthouse` | ★۳۱٬۲۷۳ | Electron لازم دارد |
| `lighthouse-ci` | ★۷٬۱۷۰ | همان |
| `reg-suit` | ★۱٬۳۱۰ | BackstopJS ساده‌تر است |

### Skill — روش، نه کد

| skill | ستاره | چرا |
|---|---|---|
| `superpowers` | ★۳۳۱٬۱۳۲ | روش، نه کد |
| `ui-ux-pro-max-skill` | ★۱۵۷٬۳۸۰ | همان |
| `taste-skill` | ★۱۲۴٬۵۰۷ | همان |
| `scientific-agent-skills` | ★۵۹٬۲۹۸ | بی‌ربط |
| `vercel-labs/skills` | ★۴۱٬۹۲۵ | همان |
| `modern-web-guidance` | ★۲۸٬۶۱۵ | 🟡 شاید مفید |
| `logo-design-skill` | ★۸٬۳۵۳ | بی‌ربط |
| `design-motion-principles` | ★۱٬۶۸۷ | 🟡 برای Motion |
| `web-interface-guidelines` | ★۱٬۳۱۹ | ✅ در MP ارجاع شده |
| `unslop` | ★۱٬۲۹۳ | **لایسنس ندارد** |
| `video-agent-skills` | ★۲۴۳ | بی‌ربط |

---

## 🚫 هفت که **وجود ندارند**

پس از جستجوی واقعی:

```
❌ a11y-lens
❌ magnacoda
❌ AInspector
❌ Grundtone
❌ crunk
❌ cSPY
❌ jaga
```

**هفت از بیست نام قبلی جعلی بودند.** اگر لیستی پیدا کردی که این‌ها در آن هست، **آن لیست را باور نکن**.

---

## 💀 مرده

```
❌ grig
❌ Sightline
❌ uCss
```

---

## 🔍 پروژه‌های رایج که یافت نشدند

```
❌ @electron/security-warnings
❌ hardened-electron
❌ electron-csp
```

**هیچ‌کدام در npm نیستند.** `electron-builder` و `electron-forge` جایگزین‌های واقعی‌اند.

---

## 📊 آمار

```
جمع ممیزی‌شده:      55
✅ استفاده می‌شود:    5
⚠️ شاید، با شرط:    11
❌ رد:              39
🚫 وجود ندارد:       7  (خارج از ۵۵، از لیست قبلی)
```

---

## 🧭 چطور پروژهٔ جدید را ارزیابی کنی

```
۱. آیا MP از قبل معادلش را دارد؟          → grep کن
۲. آیا فریم‌ورک دوم می‌آورد؟              → اگر antd دارد، رد
۳. ستاره:watcher منطقی است؟               → ۱۰:۱ تا ۳۰:۱
۴. لایسنس با MP سازگار است؟               → MIT/Apache ✅ · GPL ❌ bundle
۵. آخرین commit < ۶ ماه؟                  → کهنه = ریسک
۶. در Awesome-REA توصیف شده؟              → requirements را بخوان
۷. آیا در همین جدول رد شده؟               → دوباره پیشنهاد نده
```

**اگر همه ✅ → در `TOOLS.md` اضافه کن، نه اینجا.**
