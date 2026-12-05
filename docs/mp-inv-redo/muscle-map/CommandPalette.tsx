/**
 * پالت فرمان (Ctrl+K / ⌘K) — نسخهٔ MP Studio.
 *
 * از کجا آمده:
 *   الگو: `assets/js/components/command-palette.js` در «نوا»
 *   رفتار: گروه‌بندی نتایج، پیمایش با ↑↓، Enter برای اجرا، Esc برای بستن
 *   بازنویسی: کامل، React + antd Modal، با رعایت RTL و a11y
 *
 * چه چیزی از نسخهٔ اصلی اضافه شد:
 *   + جستجوی نرمال‌شده: «ی/ي» و «ک/ك» و اعراب نادیده گرفته می‌شوند.
 *     کاربر ایرانی با کیبورد عربی هم باید «برنامه» را با «ي» پیدا کند.
 *   + رتبه‌بندی: تطابق از ابتدای کلمه بالاتر از تطابق وسط کلمه می‌آید.
 *   + تاریخچهٔ اخیر (۵ مورد) در بالای لیست وقتی جستجو خالی است.
 *
 * چه چیزی از نسخهٔ اصلی حذف شد:
 *   ✗ پیمایش با ماوس روی آیتم‌های ساخته‌شده با innerHTML — به‌جایش
 *     لیست React با کلید پایدار؛ Focus trap واقعی با antd Modal.
 *
 * چرا MP به این نیاز دارد: ۱۵ صفحه دارد و نوار کناری ۱۳ آیتم نشان می‌دهد.
 * مربی‌ای که وسط جلسهٔ تمرین است، «حضور» را با دو کلید باز می‌کند، نه با
 * اسکرول در منو.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Input, Modal } from "antd";

export interface PaletteItem {
  id: string;
  /** برچسب فارسی */
  label: string;
  /** گروه: «صفحه‌ها»، «اقدام‌ها»، «اعضا» */
  group: string;
  /** میان‌بر اختیاری، e.g. "G H" */
  hint?: string;
  /** برای جستجو — برچسب + مترادف‌ها */
  keywords?: string[];
  run: () => void;
}

/**
 * نرمال‌سازی فارسی برای جستجو:
 *   آ/أ/إ/ٱ → ا   ·   ي → ی   ·   ك → ک   ·   اعراب حذف   ·   ZWNJ → فاصله
 */
export function normalizeFa(input: string): string {
  return input
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "") // اعراب + کشیده
    .replace(/[\u0622\u0623\u0625\u0671]/g, "\u0627")
    .replace(/\u064A/g, "\u06CC")
    .replace(/\u0643/g, "\u06A9")
    .replace(/\u200c/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

interface Scored {
  item: PaletteItem;
  score: number;
}

export function scoreItems(items: PaletteItem[], rawQuery: string): PaletteItem[] {
  const q = normalizeFa(rawQuery);
  if (!q) return items;
  const words = q.split(" ").filter(Boolean);
  const scored: Scored[] = [];

  for (const item of items) {
    const haystack = normalizeFa([item.label, ...(item.keywords ?? [])].join(" "));
    let score = 0;
    let ok = true;
    for (const word of words) {
      const at = haystack.indexOf(word);
      if (at < 0) {
        ok = false;
        break;
      }
      // ابتدای رشته یا ابتدای یک کلمه → امتیاز بیشتر
      score += at === 0 ? 100 : / /.test(haystack[at - 1]) ? 60 : 20;
    }
    if (!ok) continue;
    // برچسب کوتاه‌تر = نتیجهٔ دقیق‌تر
    scored.push({ item, score: score - item.label.length * 0.2 });
  }
  return scored.sort((a, b) => b.score - a.score).map((s) => s.item);
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: PaletteItem[];
  /** میان‌بر بازکردن؛ پیش‌فرض Ctrl/Cmd+K */
  shortcut?: boolean;
}

const RECENT_KEY = "mp.palette.recent";
const RECENT_MAX = 5;

function loadRecent(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    return raw ? (JSON.parse(raw) as string[]).slice(0, RECENT_MAX) : [];
  } catch {
    return [];
  }
}

function pushRecent(id: string): string[] {
  const next = [id, ...loadRecent().filter((x) => x !== id)].slice(0, RECENT_MAX);
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    /* حالت خصوصی مرورگر — بی‌صدا رد شود، تاریخچه صرفاً راحتی است */
  }
  return next;
}

export function CommandPalette({ open, onClose, items, shortcut = true }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [recent, setRecent] = useState<string[]>(() => loadRecent());
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // میان‌بر سراسری
  useEffect(() => {
    if (!shortcut) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        // رخداد سفارشی — مصرف‌کننده باز می‌کند، این کامپوننت مالک state نیست
        window.dispatchEvent(new CustomEvent("mp:palette-toggle"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shortcut]);

  useEffect(() => {
    if (!open) return undefined;
    setQuery("");
    setActive(0);
    setRecent(loadRecent());
    /*
     * فوکوس با تأخیر — باگ واقعی که فقط در مرورگر دیده شد:
     * antd Modal با destroyOnHidden محتوای خود را بعد از یک tick می‌سازد.
     * requestAnimationFrame در همان فریم اول اجرا می‌شد و ref هنوز null بود؛
     * نتیجه: تایپ کاربر به body می‌رفت و جستجو هیچ‌وقت فیلتر نمی‌کرد،
     * در حالی که تست jsdom پاس می‌شد (چون RTL بلافاصله mount می‌کند).
     */
    const timers = [0, 60, 160].map((ms) =>
      window.setTimeout(() => inputRef.current?.focus(), ms),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [open]);

  const filtered = useMemo(() => {
    if (query.trim()) return scoreItems(items, query);
    // بدون جستجو: اخیرها اول، بعد همه
    const recentItems = recent
      .map((id) => items.find((i) => i.id === id))
      .filter((x): x is PaletteItem => Boolean(x));
    const rest = items.filter((i) => !recent.includes(i.id));
    return [...recentItems, ...rest];
  }, [items, query, recent]);

  const grouped = useMemo(() => {
    const map = new Map<string, PaletteItem[]>();
    filtered.forEach((item, index) => {
      const key = index < (query.trim() ? 0 : recent.length) ? "اخیر" : item.group;
      map.set(key, [...(map.get(key) ?? []), item]);
    });
    return Array.from(map.entries());
  }, [filtered, query, recent.length]);

  const run = useCallback(
    (item: PaletteItem) => {
      pushRecent(item.id);
      item.run();
      onClose();
    },
    [onClose],
  );

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => Math.min(filtered.length - 1, i + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const item = filtered[active];
      if (item) run(item);
    }
  };

  useEffect(() => {
    if (!listRef.current) return;
    const el = listRef.current.querySelector<HTMLElement>(`[data-index="${active}"]`);
    // scrollIntoView در jsdom و برخی وب‌ویوهای قدیمی وجود ندارد؛ نبودش نباید
    // کل پالت را بشکند.
    el?.scrollIntoView?.({ block: "nearest" });
  }, [active, filtered.length]);

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      closable={false}
      width={560}
      styles={{ body: { padding: 0 } }}
      destroyOnHidden
    >
      <div dir="rtl">
        <Input
          ref={inputRef as never}
          variant="borderless"
          onKeyDown={onKeyDown}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          placeholder="جستجوی صفحه یا اقدام…"
          aria-label="جستجوی صفحه یا اقدام"
          aria-controls="mp-palette-list"
          aria-activedescendant={filtered[active] ? `mp-cmd-${filtered[active].id}` : undefined}
          style={{
            width: "100%",
            borderBottom: "1px solid rgba(0,184,106,0.18)",
            borderRadius: 0,
            background: "transparent",
            padding: "16px 18px",
            fontSize: 15,
            color: "#F3F6F8",
          }}
        />

        <div
          ref={listRef}
          id="mp-palette-list"
          role="listbox"
          aria-label="نتایج"
          style={{ maxHeight: 380, overflowY: "auto", padding: 8 }}
        >
          {filtered.length === 0 && (
            <p style={{ padding: 32, textAlign: "center", color: "#9CA3AF", fontSize: 13 }}>
              نتیجه‌ای یافت نشد.
            </p>
          )}

          {grouped.map(([group, groupItems]) => (
            <div key={group}>
              <div
                role="presentation"
                style={{
                  padding: "10px 10px 4px",
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#9CA3AF",
                }}
              >
                {group}
              </div>
              {groupItems.map((item) => {
                const index = filtered.indexOf(item);
                const on = index === active;
                return (
                  <button
                    key={item.id}
                    id={`mp-cmd-${item.id}`}
                    type="button"
                    role="option"
                    aria-selected={on}
                    tabIndex={-1}
                    data-index={index}
                    onClick={() => run(item)}
                    onMouseEnter={() => setActive(index)}
                    style={{
                      width: "100%",
                      border: "none",
                      textAlign: "right",
                      font: "inherit",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "9px 12px",
                      borderRadius: 10,
                      cursor: "pointer",
                      fontSize: 13,
                      background: on ? "rgba(0,184,106,0.16)" : "transparent",
                      color: on ? "#F3F6F8" : "#C7D0DA",
                    }}
                  >
                    <span style={{ flex: 1 }}>{item.label}</span>
                    {item.hint && (
                      <kbd
                        dir="ltr"
                        style={{
                          fontSize: 10,
                          padding: "2px 6px",
                          borderRadius: 5,
                          border: "1px solid rgba(255,255,255,0.12)",
                          color: "#9CA3AF",
                        }}
                      >
                        {item.hint}
                      </kbd>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(0,184,106,0.12)",
            padding: "8px 14px",
            fontSize: 11,
            color: "#9CA3AF",
            display: "flex",
            gap: 16,
          }}
        >
          <span>↑↓ پیمایش</span>
          <span>Enter اجرا</span>
          <span>Esc بستن</span>
        </div>
      </div>
    </Modal>
  );
}
