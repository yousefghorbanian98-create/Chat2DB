# کیت staging رایگان — Muscle Paradise

سه فایل، صفر ریال. `STAGING_REQUIRED` را از ۵ به ۰ می‌برد.

## چه چیزی در کیت است

| فایل | جای مقصد در مخزن MP | نقش |
|---|---|---|
| `docker-compose.staging.yml` | `mp-app/infra/` | استک سبک‌شده برای CI |
| `.env.staging.example` | `mp-app/infra/` | مقادیر آزمونی، صفر راز واقعی |
| `staging.yml` | `.github/workflows/` | اجرای ۱۵ گام |
| `staging_probe.py` | `mp-app/infra/` | دو بررسی که در YAML جا نمی‌شدند |

## چه بندهایی بسته می‌شوند

| بند | گام | چه چیزی اثبات می‌شود |
|---|---|---|
| **QA-06** | `docker compose up --wait` | استک واقعاً بالا می‌آید |
| **QA-01** | سلامت + متریک‌ها | E2E علیه استک زنده |
| **OPS-06** | migration drill | `alembic upgrade head` روی داده | 
| **OPS-07** | backup→verify→restore | بازیابی واقعی + مقایسهٔ شمارش |
| **OPS-11** | rollback drill | `down` سپس `up` و سلامت دوباره |
| **OPS-14** | pip-audit + gitleaks + syft | سه اسکن واقعی |
| **OPS-10** | `/api/v1/rules` ≥ ۱۱ | Prometheus همان `alerts.yml` را بار کرد |

## چه چیزی **بسته نمی‌شود**

اینها `DEVICE_REQUIRED` می‌مانند — Actions جایگزینشان نیست:

- **WEB-03 / WEB-10** — نصب PWA روی مرورگر واقعی
- **QA-02 / QA-03** — دستگاه و OS هدف
- **QA-04** — screen reader
- **QA-07** — Android toolchain روی دستگاه
- **OPS-08 / OPS-09** — backup خارج از host (runner دیسک پایدار ندارد)
- **OPS-10** — receiver واقعی (Alertmanager)؛ rule‌ها بار می‌شوند ولی کسی آنجا نیست

## نصب — چهار گام

```bash
# ۱) فایل‌ها را سر جایشان بگذار
cp docker-compose.staging.yml  mp-app/infra/
cp .env.staging.example        mp-app/infra/
cp staging_probe.py            mp-app/infra/
cp staging.yml                 .github/workflows/

# ۲) مسیر کیت در staging.yml را به مسیر نهایی تغییر بده
sed -i 's#docs/mp-inv-redo/staging-kit/##g' .github/workflows/staging.yml

# ۳) .env.staging.example در mp-app/infra است، پس یک سطح کمتر:
sed -i 's#\.\./\.\./\.env\.staging\.example#.env.staging.example#' .github/workflows/staging.yml

# ۴) push کن و دستی اجرا کن
git add -A && git commit -m "ci: staging stack + drills"
gh workflow run mp-staging
```

## چه انتظاری داشته باش

اولین اجرا **۸–۱۲ دقیقه**: pull ایمیج‌ها + build بک‌اند و استودیو.

بعد از آن با cache، ۳–۵ دقیقه.

اگر شکست خورد، شاهد در `staging-evidence-<run_id>` آپلود می‌شود: `ready.json`، `metrics.txt`، `rules.json`، `pip-audit.json`، `backend-sbom.json`، لاگ کامل.

## سه تله که در نوشتن این کیت پیدا شد

**۱. کانتینر `backend` روی `127.0.0.1:8000` bind می‌شود.**

compose اصلی `caddy` را جلوی backend می‌گذارد و پورت را publish نمی‌کند. در CI کدی برای caddy نیست، پس در فایل staging مستقیم publish شد. اگر این را برندارید، `curl localhost:8000` شکست می‌خورد.

**۲. پایتون داخل `run: |` باید حداقل هم‌تراز بلوک باشد.**

یک خط به ستون ۰ → YAML نامعتبر. برای همین `staging_probe.py` جدا شد. اگر باز این کار را کردید، `python3 -c "import yaml;yaml.safe_load(open('staging.yml'))"` قبل از push بزنید.

**۳. `MP_BIOMETRIC_KEY` باید base64 دقیقاً ۳۲ بایت باشد.**

رشتهٔ خودساختهٔ دلخواه را validator رد می‌کند و کانتینر بالا نمی‌آید. در `.env.staging.example` مقدار `AAAA…=` گذاشته شد که همان ۳۲ بایت است.

## هزینه

| پلتفرم | هزینه | محدودیت عملی |
|---|---|---|
| **GitHub Actions (این کیت)** | **صفر** | مخزن عمومی ⇒ نامحدود |
| Oracle Cloud Always Free | صفر (کارت لازم) | ۴ هسته ARM، ۲۴GB — برای اجرای دائمی |
| Fly.io | صفر | ۲۵۶MB برای این استک کم است |
| Render | صفر | بعد از ۱۵ دقیقه بیکاری می‌خوابد |
| Railway | $۵ یک‌بار | بعد از ۳۰ روز خاموش |

برای `STAGING_REQUIRED`، Actions کافی است. برای اجرای دائمی چند هفته‌ای، Oracle.
