# ⚙️ CONFIG — ۱۴ خط تنظیمات Muscle Paradise

> این فایل **پرشده** است. اگر چیزی تغییر کرد، همین‌جا عوض کن، نه در جای دیگر.

```text
PROJECT:            Muscle Paradise — MP Studio (پنل مربی/مدیر)
REPO_OR_WORKSPACE:  yousefghorbanian98-create/MP  (کد) · yousefghorbanian98-create/Chat2DB  (مستندات)
BRANCH:             arena/3c08bfbd-mp   (کد)  ·  arena/c1fb460b-chat2db (مستندات)
BASE_BRANCH:        main
STACK:              React 18 + TypeScript 5.6 + antd 5.29 + Tailwind 3.4 + Vite 5.4 + Electron
                    تست: Vitest 3.2 + Testing Library 16 + jsdom 25
SOURCE_OF_TRUTH:    docs/mp-inv-redo/TODO.md            (۳۷۲ خط، ۴۳ آیتم، ۹ بخش)
                    docs/mp-inv-redo/NOTES.md           (۲۸۲ خط، مسیر+خط برای هر ادعا)
STATE_FILE:         docs/mp-inv-redo/HANDOFF/02-STATE/BUILD-STATE.md
SCOPE:              P0 - P8  (همهٔ بخش‌ها)  ·  B-1 اول
EVIDENCE_DIR:       docs/mp-inv-redo/HANDOFF/06-EVIDENCE-TEMPLATES/evidence/{{تاریخ}}/{{ID}}/
AUTONOMY:           LOCAL_BUILD_COMMIT_PUSH
GATES:              cd /tmp/mp/mp-app/studio && npx tsc -b
                    cd /tmp/mp/mp-app/studio && npx eslint .
                    cd /tmp/mp/mp-app/studio && npx vitest run
                    cd /tmp/mp/mp-app/studio && npx vite build
PROTECTED:          studio/electron/**            (پوستهٔ اپ)
                    shared/design-tokens.json     (منبع توکن — تغییرش OWNER_ONLY)
                    studio/src/lib/designTokens.ts
                    .env*  ·  **/secrets/**
                    client/theme.dart:7           (کپی دستی — P1-4 قبل از تغییر)
OWNER_ONLY:         تغییر پالت برند (#00B86A) · تغییر الگوریتم حجم (MV/MEV/MAV/MRV)
                    انتشار نسخه · حذف داده · هر تصمیم پولی · مجوزها
REPORT_LANG:        fa
```

---

## 🎯 مرزهای دقیق

### ✅ درون SCOPE — بکن

```
src/components/muscle-map/*      ← MuscleMap · OtpInput · CommandPalette · muscleMapping
src/audit/*                      ← صفحهٔ بازبینی (P0-4 آن را حذف می‌کند)
src/pages/*                      ← صفحات محصول
src/lib/*                        ← ابزار مشترک
tests/*                          ← تست‌ها
docs/mp-inv-redo/*               ← مستندات
shared/design-tokens.json        ← ⚠️ فقط خواندن، تغییر = OWNER_ONLY
```

### ❌ بیرون SCOPE — نکن

```
studio/electron/**     ← پوستهٔ اپ، خارج از این چرخه
client/               ← Flutter، جدا از MP Studio
backend/              ← سرور، جدا
```

---

## 🔒 پنج چیزی که هرگز بدون مالک تغییر نمی‌کند

| چیز | چرا | حکم |
|---|---|---|
| `color.primary` = `#00B86A` | رنگ برند | `OWNER_ONLY` |
| `color.background` = `#0B0F14` | پایهٔ کل پالت | `OWNER_ONLY` |
| آستانه‌های MV/MEV/MAV/MRV | منطق علمی محصول | `OWNER_ONLY` |
| `electron/main.cjs` | لایهٔ امنیتی | فقط با P1-1 |
| نسخه در `package.json` | کنترل انتشار | `OWNER_ONLY` |

---

## 🚦 گیت‌ها — دستور واقعی، نه حافظه

```bash
cd /tmp/mp/mp-app/studio

# ۱. تایپ
npx tsc -b
#    انتظار: خروجی خالی، exit 0
#    فعلی: ✅ ۰ خطا

# ۲. لینت
npx eslint .
#    انتظار: 0 error 0 warning
#    فعلی: ✅ ۰/۰

# ۳. تست
npx vitest run
#    انتظار: 598 passed / 15 skipped / 0 failed
#    فعلی: ✅
#    ⚠️ اگر از سقف زمان گذشت: npx vitest run tests/muscleMap.test.tsx

# ۴. بیلد
npx vite build
#    فعلی: اندازهٔ باندل ~1.26MB (بعد از manualChunks)
```

**قاعده:** نسخهٔ ابزار را در شاهد بنویس. `tsc 5.6.3` با `tsc 4.0` یکی نیست.

---

## ⏱️ سقف‌های زمان

| عملیات | سقف | اگر گذشت |
|---|---|---|
| `tsc -b` | ۶۰ ثانیه | `--pretty false` بزن |
| `eslint .` | ۴۵ ثانیه | `npx eslint src/components` |
| `vitest run` | ۱۲۰ ثانیه | `--reporter=dot` یا یک فایل |
| `vite build` | ۹۰ ثانیه | `--mode development` |

---

## 🔗 مسیرهای واقعی

```
کد MP:        /tmp/mp/mp-app/studio
مستندات:      /home/user/Chat2DB/docs/mp-inv-redo
زیپ اصلی:     /tmp/em/x/u_Archive (2)      (بازشدهٔ Eminem.zip)
Chromium:     /tmp/chromium  +  /tmp/chlibs/*.so
CDP:          127.0.0.1:9222
Vite dev:     0.0.0.0:5189
نوا static:   127.0.0.1:8099
```

**⚠️ `/tmp` پایدار نیست.** اگر sandbox ریست شود، این مسیرها خالی می‌شوند.
**قبل از هر نشست طولانی:** `tar czf ~/mp-backup-*.tar.gz /tmp/mp`
