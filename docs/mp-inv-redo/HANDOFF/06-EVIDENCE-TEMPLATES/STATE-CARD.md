# 🎫 CONTINUE CARD — کارت ادامه

> **این فایل را وقتی بخوان که نشست قطع شد.**
> یک نگاه، و از جای درست ادامه بده.

---

## 📍 الان کجا هستیم

```
PROJECT:    Muscle Paradise — MP Studio
HEAD:       7071256           (Chat2DB · arena/c1fb460b-chat2db)
MP HEAD:    b8f3785           (merge دو تبار · ⚠️ push 403)
REMOTE MP:  c98446a           (تبار B · روی GitHub هست)
DATE:       2026-12-03

⚠️ اگر clone تازه زدی:
   git config --set remote.origin.fetch "+refs/heads/*:refs/remotes/origin/*"
   وگرنه فقط main می‌آید و ۵ نوبت فکر می‌کنی شاخه نیست (LN-1)
```

---

## 🎯 قدم بعدی — یکی، دقیق

```
NEXT: P0-1

دستور:
  cd /tmp/mp/mp-app/studio
  sed -i '/hint: `G \${i + 1}`,/d' src/audit/AuditMuscleMap.tsx
  grep -n "hint:" src/audit/AuditMuscleMap.tsx     # باید خالی باشد
  npx tsc -b && npx eslint src/audit/AuditMuscleMap.tsx
  git add src/audit/AuditMuscleMap.tsx
  git commit -m "P0-1: حذف میان‌بر جعلی G — evidence: grep ۰ نتیجه"
  git push origin arena/3c08bfbd-mp
```

**اگر 403 داد:** `PARTIAL` ثبت کن، برو P0-2.

---

## 🔢 وضعیت عددی

```
DONE:      ۸  از ۳۶
TODO:     ۲۶
BLOCKED:   ۱  (B-1)
tsc:       ۰ خطا
eslint:    ۰/۰
تست:       598p / 15s / 0f
RELEASE:   NO-GO
```

---

## 🛑 پنج بلاکر که مالک باید حل کند

| ID | بلاکر | راه‌حل |
|---|---|---|
| B-1 | push MP → 403 | PAT با scope `repo` |
| P1-1 | CSP نیاز به Electron | `npm run electron` |
| P7-6 | `primaryDark` روی کارت ۴٫۸۲ | تصمیم: رنگ یا قانون؟ |
| P8-4 | `showcase.html` در MP؟ | تصمیم مالک |
| P8-5 | پورت ۳ کامپوننت؟ | تصمیم مالک |

---

## 🚦 اگر همه‌چیز ریست شد

```bash
# ۱. MP را از GitHub بگیر (اگر شاخه هست)
git clone -b arena/3c08bfbd-mp https://github.com/yousefghorbanian98-create/MP /tmp/mp
# اگر شاخه نیست:
git clone https://github.com/yousefghorbanian98-create/MP /tmp/mp

# ۲. Chat2DB را بگیر (مستندات)
git clone -b arena/c1fb460b-chat2db https://github.com/yousefghorbanian98-create/Chat2DB ~/Chat2DB

# ۳. زیپ را بگیر
curl -L -o /tmp/Eminem.zip \
  https://raw.githubusercontent.com/yousefghorbanian98-create/Chat2DB/9ba85d1b15f94da5c90b20d6b1026e590af0ea7e/Eminem.zip
mkdir -p /tmp/em && cd /tmp/em && unzip -q /tmp/Eminem.zip

# ۴. وابستگی‌ها
cd /tmp/mp/mp-app/studio && npm ci

# ۵. تأیید
npx tsc -b && npx eslint . && npx vitest run
# باید: 0 · 0/0 · 598p/15s/0f

# ۶. شروع
# → این فایل، بخش «قدم بعدی»
```

---

## 🔑 اطلاعات حیاتی

```
زیپ pin شده:
https://raw.githubusercontent.com/yousefghorbanian98-create/Chat2DB/9ba85d1b15f94da5c90b20d6b1026e590af0ea7e/Eminem.zip

Chromium:
LD_LIBRARY_PATH=/tmp/chlibs /tmp/chromium --headless --no-sandbox \
  --disable-gpu --remote-debugging-port=9222 --user-data-dir=/tmp/cprof

dembrandt:
BROWSER_CDP_ENDPOINT=http://127.0.0.1:9222 npx dembrandt <url> \
  --dark-mode --json-only --save-output --dtcg --tailwind --screenshot out.png
```

---

## 📞 فقط اگر

```
۱. صف تمام شد
۲. مالک گفت توقف
۳. OWNER_ONLY
۴. محدودیت سخت محیط
۵. تعارض غیرقابل‌حل
```

**در بقیهٔ حالت‌ها: کار بعدی را انتخاب کن و شروع کن.**
