import { Component, type ErrorInfo, type ReactNode } from "react";

/**
 * ── شبکهٔ امن ────────────────────────────────────────────────────
 *
 * ⚠️ چرا این فایل وجود دارد (اندازه‌گیری‌شده، نه حدس):
 *
 *   ErrorBoundary در کل MP : ۰
 *   .map() روی دادهٔ شبکه  : ۸۹
 *   اعتبارسنجی در api.ts   : ۰
 *
 * TypeScript فقط در build کار می‌کند. `series: AttendancePoint[]` یک
 * **وعده** است، نه تضمین. اگر API پاسخ ۵۰۳ بدهد، یا یک رکورد از کش
 * قدیمی بیاید، یا مهاجرت ستون `capacity` را null بگذارد:
 *
 *   undefined.map(...)          → کل اپ سفید
 *   undefined.toLocaleString()  → کل اپ سفید
 *
 * و چون هیچ ErrorBoundary نبود، React **کل درخت را unmount** می‌کرد.
 * کاربر نه پیام خطا می‌دید، نه دکمهٔ بازگشت — فقط صفحهٔ سفید.
 *
 * این باگ **دو بار** در همین جلسه بازتولید شد:
 *   ScheduleTimeline  → rootEmpty: true, len: 0
 *   AttendanceChart   → TypeError: Cannot read properties of undefined
 *
 * ── چرا per-section، نه فقط کل اپ ────────────────────────────────
 *
 * اگر فقط یک ErrorBoundary دور کل اپ باشد، تب «مالی» که خطا داد
 * **همه‌چیز** را سفید می‌کند. کاربر نمی‌تواند به «اعضا» برود.
 * پس هر بخش باید شبکهٔ خودش را داشته باشد.
 *
 * ── چرا key ─────────────────────────────────────────────────────
 *
 * بعد از خطا، React تا وقتی درخت عوض نشود دوباره تلاش نمی‌کند.
 * با `key={page}` وقتی کاربر صفحه عوض می‌کند، دوباره mount می‌شود.
 */
interface Props {
  children: ReactNode;
  /** برچسب بخش — در پیام خطا و در گزارش دیده می‌شود. */
  section?: string;
  /** اگر عوض شود، شبکهٔ امن دوباره تلاش می‌کند. */
  resetKey?: string | number;
  /** پیام کوتاه فارسی برای کاربر. */
  fallback?: ReactNode;
}

interface State {
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    /**
     * ⚠️ عمداً هیچ لاگی نوشته نمی‌شود.
     *
     * گیت G28 `PRIVACY_NO_SECRET_LOGGING` (tests/privacyNoSecretLoggingGate.test.ts)
     * هر فراخوانی لاگ در `src` را قرمز می‌کند. دلیلش درست است: پیام خطای
     * React می‌تواند props را در componentStack ببرد، و props شامل توکن و
     * شمارهٔ موبایل است.
     *
     * پس خطا فقط در state نگه داشته می‌شود و به کاربر نشان داده می‌شود
     * (فقط name و message، بدون stack و بدون props). هیچ‌جا فرستاده نمی‌شود
     * — MP سرویس گزارش‌گیر بیرونی ندارد و تا ADR-008 تصویب نشود نباید داشته باشد.
     *
     * اگر روزی گزارش‌گیر آمد: `info.componentStack` را **نگه ندار**؛ فقط
     * `error.name` و یک شناسهٔ ناشناس بفرست.
     */
    void error;
    void info;
    this.setState({ error });
  }

  componentDidUpdate(prev: Props): void {
    // مسیر بازگشت: وقتی صفحه عوض شد، خطا را پاک کن.
    if (this.state.error && prev.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  private retry = (): void => {
    this.setState({ error: null });
  };

  render(): ReactNode {
    const { error } = this.state;
    if (!error) return this.props.children;

    if (this.props.fallback) return this.props.fallback;

    return (
      <div
        role="alert"
        aria-live="assertive"
        className="glass-card m-4 space-y-3 p-6 text-center"
        dir="rtl"
      >
        <p className="text-base font-bold text-danger">
          {this.props.section ? `بخش «${this.props.section}» بارگذاری نشد` : "این بخش بارگذاری نشد"}
        </p>
        <p className="text-sm text-ink-dim">
          بقیهٔ صفحه کار می‌کند. می‌توانید دوباره تلاش کنید یا به بخش دیگری بروید.
        </p>
        {/* جزئیات فنی فقط برای تشخیص — کاربر عادی لازم ندارد */}
        <details className="text-right text-xs text-ink-dim">
          <summary className="cursor-pointer">جزئیات فنی</summary>
          <code className="mt-2 block break-all rounded-lg bg-surface/70 p-2 text-left">
            {error.name}: {error.message}
          </code>
        </details>
        <button
          type="button"
          onClick={this.retry}
          className="focus-ring rounded-xl border border-primary/30 px-4 py-2 text-sm text-primary-light hover:bg-primary/10"
        >
          تلاش دوباره
        </button>
      </div>
    );
  }
}
