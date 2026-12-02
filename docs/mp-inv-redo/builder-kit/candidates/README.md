# کاندیدهای خط لولهٔ عکس→کد (۵ امتحان‌شده)

| # | نام | کلید؟ | نتیجه | حکم |
|---|---|---|---|---|
| 1 | **dembrandt** v0.43.0 | ❌ صفر | ✅ **کار کرد** روی نوا و MP | **✅ انتخاب شده** |
| 2 | **breakinggood** | ❌ با `--capture-only` | ✅ راه می‌افتد | 🟡 پشتیبان |
| 3 | screenshot-to-code | ✅ **کلید پولی** | ⛔ | ❌ رد |
| 4 | **morluto/rea** | ❌ | ✅ نصب شد | ❌ image→code ندارد |
| 5 | **Wakaru** | ❌ | ✅ | 🟡 برای خواندن minified |

## چرا dembrandt برنده شد

- ۴ خروجی در یک اجرا: JSON + DTCG + Tailwind + DESIGN.md
- `--screenshot` → عکس واقعی، همان اجرا
- `BROWSER_CDP_ENDPOINT` → از Chromium خودم استفاده می‌کند، Playwright دانلود نمی‌کند
- MIT · ۱۱۶ پکیج · ۱۲ ثانیه نصب

## چرا بقیه نه

- **screenshot-to-code**: `requirements` در Awesome-REA صریح می‌گوید کلید OpenAI/Anthropic/Gemini می‌خواهد. **پولی = رد.**
- **morluto/rea**: `src/browser/` فقط CDP capture می‌کند. تولید کد ندارد. مناسب «این چطور کار می‌کند»، نه «این را بساز».
- **breakinggood**: `--capture-only` صفر کلید است (screenshots + DOM + API)، ولی بدون مدل vision فقط capture می‌کند، کد نمی‌سازد. به‌عنوان ذخیرهٔ DOM مفید است.
- **Wakaru**: bundle خوانا می‌کند، کد نمی‌نویسد.
