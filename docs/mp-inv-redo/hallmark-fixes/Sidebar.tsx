import { motion } from "framer-motion";
import { canSeePage, parseRole } from "../lib/roleNav";
import type { PageId } from "../stores/appStore";
import { navigateToPage, parseStudioRoute, useStudioLocation } from "../lib/navigation";
import { useAuth } from "../auth/AuthContext";
import { useMotionPreset } from "../lib/motion";

/**
 * آیکون‌های ناوبری — SVG درون‌خطی، به‌جای کاراکتر متنی.
 *
 * ⚠️ پیش‌تر این‌ها «◈ ◉ ▤ ✉ ⚙» بودند. سه مشکل داشتند:
 *   ۱. بسته به فونت سیستم ناهمسان رندر می‌شدند
 *   ۲. اندازه‌شان با font-size عوض می‌شد، نه با width/height
 *   ۳. screen reader «ستارهٔ سیاه» می‌خواند، نه «تنظیمات»
 *
 * منبع مسیرها: Lucide (ISC) — همان مجموعه‌ای که shadcn استفاده می‌کند.
 */
const ICON_PATHS: Record<PageId, string> = {
  dashboard: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  members: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  programs: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
  nutrition: "M12 2a3 3 0 0 0-3 3c0 .6.2 1.2.5 1.6A3 3 0 0 0 12 2M5 8a3 3 0 0 1 3-3M12 22a10 10 0 0 0 10-10H2a10 10 0 0 0 10 10",
  assessment: "M3 3v18h18M18 9l-4 4-3-3-3 3",
  chat: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  checkin: "M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4L12 14.01l-3-3",
  classes: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  finance: "M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  expenses: "M3 12h18M3 6h18M3 18h18",
  analytics: "M3 3v18h18M18.7 8l-5.1 5.2-2.8-2.7L7 14.3",
  shop: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
  settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1",
};

/** ۱۶px، هم‌رنگ متن. aria-hidden چون برچسب متنی کنارش هست. */
function NavIcon({ id }: { id: PageId }) {
  return (
    <svg
      width="16" height="16" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false"
    >
      <path d={ICON_PATHS[id]} />
    </svg>
  );
}

const items: { id: PageId; label: string }[] = [
  { id: "dashboard", label: "داشبورد" },
  { id: "members", label: "اعضا" },
  { id: "programs", label: "برنامه‌ها" },
  { id: "nutrition", label: "تغذیه" },
  { id: "assessment", label: "ارزیابی" },
  { id: "chat", label: "چت" },
  { id: "checkin", label: "حضور" },
  { id: "classes", label: "کلاس‌ها" },
  { id: "finance", label: "مالی" },
  { id: "expenses", label: "هزینه‌ها" },
  { id: "analytics", label: "تحلیل‌ها" },
  { id: "shop", label: "فروشگاه" },
  { id: "settings", label: "تنظیمات" },
];

/**
 * صفحه‌هایی که بدون نقش شناخته‌شده نمایش داده نمی‌شوند (fail-closed):
 * دادهٔ مالی و پیکربندی نباید با یک توکن ناشناخته حتی در منو ظاهر شوند.
 */
const NEEDS_ROLE = new Set<PageId>(["finance", "expenses", "settings"]);

/**
 * نوار کناری با نشانگر متحرک و hover نرم.
 *
 * M60/R3: فقط صفحه‌هایی نمایش داده می‌شوند که نقش جاری مجاز است ببیند. پیش‌تر
 * پذیرش منوی «مالی» را می‌دید و با کلیک، صفحه‌ای باز می‌شد که همهٔ درخواست‌هایش
 * ۴۰۳ می‌گرفتند — یعنی منو دکمهٔ دکوراتیو بود.
 */
export function Sidebar() {
  const route = parseStudioRoute(useStudioLocation());
  const page = route.type === "staff" ? route.page : "dashboard";
  const { signOut } = useAuth();
  const motionPreset = useMotionPreset();
  const role = parseRole();
  // بدون نقش قابل‌تشخیص، منو را پنهان نمی‌کنیم: کاربر تازه‌وارد باید بفهمد
  // باید وارد شود، نه اینکه با یک ستون خالی روبه‌رو شود. اما داده‌های حساس
  // (مالی/تنظیمات) فقط با نقش شناخته‌شده نمایش داده می‌شوند — جدول
  // STAFF_ONLY_ROLES در تست‌ها این را نگه می‌دارد.
  const allowed = role
    ? items.filter((i) => canSeePage(i.id, role))
    : items.filter((i) => !NEEDS_ROLE.has(i.id));

  return (
    <aside className="glass-card sticky top-6 flex h-[calc(100vh-3rem)] w-56 flex-col gap-2 p-4">
      <div className="mb-6 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-lg text-primary-light shadow-glow">
          MP
        </div>
        <div>
          <p className="text-sm font-bold">Muscle Paradise</p>
          <p className="text-xs text-ink-dim">پنل مربی / مدیر</p>
        </div>
      </div>

      <nav className="relative flex flex-col gap-1">
        {allowed.map((item) => {
          const active = page === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigateToPage(item.id)}
              className={`focus-ring relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors duration-200 ${
                active ? "text-white" : "text-ink-dim hover:bg-surface/70 hover:text-ink"
              }`}
            >
              {active && (
                <motion.span
                  layoutId={motionPreset.reduced ? undefined : "nav-pill"}
                  className="absolute inset-0 rounded-xl bg-primary/20 ring-1 ring-primary/40"
                  transition={
                    motionPreset.reduced
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 380, damping: 32 }
                  }
                />
              )}
              <span className="relative z-10 inline-flex items-center"><NavIcon id={item.id} /></span>
              <span className="relative z-10 font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto">
        <div className="glass-card p-3 text-xs text-ink-dim">
          <div className="mb-1 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse-soft motion-reduce:animate-none" />
            <span>سیستم فعال — گیت ورود متصل</span>
          </div>
          <p>نسخهٔ ۱.۰ · ساخت M06</p>
        </div>
        <button
          type="button"
          className="mt-2 w-full rounded-xl px-3 py-2 text-right text-sm text-ink-dim hover:bg-surface/70 hover:text-ink"
          onClick={() => void signOut()}
        >
          خروج از حساب
        </button>
      </div>
    </aside>
  );
}
