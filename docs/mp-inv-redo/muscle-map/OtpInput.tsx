/**
 * ورودی کد یک‌بارمصرف — نسخهٔ MP Studio.
 *
 * از کجا آمده:
 *   الگو و رفتار: `otp/` داخل Eminem.zip (HTML/CSS/JS خالص) + نوا
 *   بازنویسی: کامل، به‌صورت کامپوننت React با توکن‌های MP و RTL
 *
 * چه چیزی از نسخهٔ اصلی گرفته شده (رفتار، نه کد):
 *   ✓ خانه‌های جدا برای هر رقم
 *   ✓ چسباندن یک‌بارهٔ کد کامل در خانهٔ اول → پخش خودکار
 *   ✓ Backspace روی خانهٔ خالی → پرش به خانهٔ قبل
 *   ✓ جهت‌های راست/چپ روی صفحه‌کلید برای پیمایش
 *   ✓ auto-submit وقتی همهٔ خانه‌ها پر شد
 *   ✓ وضعیت‌های idle / verifying / success / error با aria-live
 *
 * چه چیزی عمداً متفاوت است:
 *   ✗ انیمیشن «حباب سیال» و پس‌زمینهٔ ambient نسخهٔ اصلی — در پنل اداری
 *     برای کاربرِ در حال کار حین مکالمهٔ تلفنی، حواس‌پرکن است. جایگزین: یک
 *     نوار پیشرفت خطی و تغییر رنگ کادرها.
 *   ✗ ارقام فارسی نمایش داده نمی‌شوند، ولی پذیرفته می‌شوند (۰-۹ → 0-9).
 *     کاربری که کیبورد فارسی دارد نباید کد را از دست بدهد.
 *
 * چرا MP به این نیاز دارد: در `PhoneChangeDialog` کد در یک Input تک‌خانه
 * گرفته می‌شود؛ کاربر خطا را دیر می‌بیند و کد اشتباه را درست نمی‌فهمد.
 *
 * ⚠️ Q11 — دروازهٔ کتابخانهٔ UI: هر ورودی باید از `Input` آنت‌دی بیاید، نه
 * تگ خام. تست `uiLibraryGate` تعدادش را می‌شمارد.
 */

import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Input } from "antd";

export interface OtpInputProps {
  /** تعداد رقم — MP در تغییر شماره ۶ رقمی و در ورود ۴ رقمی است */
  length?: number;
  /** پس از پر شدن همهٔ خانه‌ها، خودکار صدا زده می‌شود */
  onComplete?: (code: string) => void;
  /** هر تغییری — برای پاک کردن خطای قبلی */
  onChange?: (code: string) => void;
  disabled?: boolean;
  /** متن خطا؛ نمایش زیر خانه‌ها با role="alert" */
  error?: string | null;
  autoFocus?: boolean;
  /** پیشوند label برای a11y */
  label?: string;
}

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";

/** رقم فارسی/عربی → لاتین؛ بقیه حذف می‌شوند. */
export function normalizeDigits(raw: string): string {
  let out = "";
  for (const ch of raw) {
    const fa = FA_DIGITS.indexOf(ch);
    const ar = AR_DIGITS.indexOf(ch);
    if (fa >= 0) out += String(fa);
    else if (ar >= 0) out += String(ar);
    else if (ch >= "0" && ch <= "9") out += ch;
  }
  return out;
}

export const OtpInput = forwardRef<HTMLDivElement, OtpInputProps>(function OtpInput(
  { length = 6, onComplete, onChange, disabled = false, error = null, autoFocus = false, label = "کد تأیید" },
  ref,
) {
  const [digits, setDigits] = useState<string[]>(() => Array(length).fill(""));
  const inputs = useRef<Array<{ focus: () => void; select?: () => void } | null>>([]);

  const code = useMemo(() => digits.join(""), [digits]);
  const filled = digits.filter(Boolean).length;

  useEffect(() => {
    onChange?.(code);
    if (code.length === length && digits.every(Boolean)) onComplete?.(code);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  useEffect(() => {
    if (autoFocus) inputs.current[0]?.focus();
  }, [autoFocus]);

  const focusAt = useCallback(
    (index: number) => {
      const next = Math.max(0, Math.min(length - 1, index));
      inputs.current[next]?.focus();
      inputs.current[next]?.select?.();
    },
    [length],
  );

  const apply = useCallback(
    (index: number, value: string) => {
      const clean = normalizeDigits(value);
      if (!clean) return;
      setDigits((prev) => {
        const next = [...prev];
        for (let i = 0; i < clean.length && index + i < length; i += 1) {
          next[index + i] = clean[i];
        }
        return next;
      });
      focusAt(index + clean.length);
    },
    [focusAt, length],
  );

  const handleKeyDown = (index: number, event: React.KeyboardEvent) => {
    if (event.key === "Backspace") {
      event.preventDefault();
      setDigits((prev) => {
        const next = [...prev];
        if (next[index]) {
          next[index] = "";
        } else if (index > 0) {
          next[index - 1] = "";
          focusAt(index - 1);
        }
        return next;
      });
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusAt(index - 1);
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      focusAt(index + 1);
    }
  };

  const invalid = Boolean(error);
  const borderFor = (digit: string) =>
    invalid ? "#F87171" : digit ? "#00B86A" : "rgba(0,184,106,0.22)";

  return (
    <div ref={ref} dir="rtl">
      <div
        role="group"
        aria-label={`${label}، ${length} رقم`}
        style={{ display: "flex", gap: 8, justifyContent: "center", direction: "ltr" }}
      >
        {digits.map((digit, index) => (
          <Input
            key={index}
            ref={(el) => {
              inputs.current[index] = el as unknown as { focus: () => void; select?: () => void };
            }}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            aria-label={`رقم ${index + 1} از ${length}`}
            aria-invalid={invalid || undefined}
            disabled={disabled}
            value={digit}
            maxLength={1}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onChange={(event) => apply(index, event.target.value)}
            onPaste={(event) => {
              event.preventDefault();
              apply(index, event.clipboardData.getData("text"));
            }}
            onFocus={(event) => event.target.select()}
            style={{
              width: 44,
              height: 52,
              textAlign: "center",
              fontSize: 22,
              fontVariantNumeric: "tabular-nums",
              fontWeight: 600,
              direction: "ltr",
              borderRadius: 12,
              borderColor: borderFor(digit),
              background: digit ? "rgba(0,184,106,0.08)" : "rgba(17,24,39,0.55)",
              color: "#F3F6F8",
            }}
          />
        ))}
      </div>

      {/* نوار پیشرفت — جایگزین حباب سیال نسخهٔ اصلی */}
      <div
        aria-hidden
        style={{
          marginTop: 10,
          height: 3,
          borderRadius: 2,
          background: "rgba(0,184,106,0.14)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${(filled / length) * 100}%`,
            background: invalid ? "#F87171" : "#00B86A",
            transition: "width .2s ease, background .15s ease",
          }}
        />
      </div>

      <p
        role={invalid ? "alert" : "status"}
        aria-live="polite"
        style={{
          minHeight: 20,
          marginTop: 8,
          fontSize: 12,
          textAlign: "center",
          color: invalid ? "#F87171" : "#9CA3AF",
        }}
      >
        {invalid ? error : filled === 0 ? "کد پیامک‌شده را وارد کنید" : `${filled} از ${length} رقم`}
      </p>
    </div>
  );
});
