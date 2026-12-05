/**
 * صفحهٔ زندهٔ پالت — فقط برای بازبینی چشمی و اثبات خط لوله.
 *
 * چرا این فایل وجود دارد:
 *   ۱) نشان می‌دهد `shared/design-tokens.json` واقعاً به UI می‌رسد
 *   ۲) کنتراست WCAG را **در مرورگر** حساب می‌کند، نه با عددی که من نوشتم
 *   ۳) خروجی `dembrandt` را کنار توکن رسمی می‌گذارد تا اختلاف دیده شود
 *
 * مثل `audit-mount.tsx`، این یک ورودی مستقل است: `App.tsx` دست نمی‌خورد،
 * در ناوبری محصول نیست، و `vite build` (که input فقط index.html دارد) نمی‌سازدش.
 */

import React, { useMemo } from "react";
import ReactDOM from "react-dom/client";
import { ConfigProvider, Table, Tag, Typography } from "antd";
import faIR from "antd/locale/fa_IR";
import { mpTheme, designTokens } from "./lib/designTokens";
import "./styles/index.css";

const { Title, Text, Paragraph } = Typography;
const { color, typography, spacing, radius, motion } = designTokens;

/* ── ریاضیات کنتراست — همان فرمول WCAG 2.1 ─────────────────────────── */

function channel(v: number): number {
  const s = v / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function parseHex(hex: string): [number, number, number] | null {
  const m = /^#([\da-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function luminance(hex: string): number | null {
  const rgb = parseHex(hex);
  if (!rgb) return null;
  const [r, g, b] = rgb.map(channel);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** نسبت کنتراست؛ null اگر رنگ rgba باشد (نیاز به ترکیب روی پس‌زمینه). */
function contrast(fg: string, bg: string): number | null {
  const a = luminance(fg);
  const b = luminance(bg);
  if (a === null || b === null) return null;
  const [hi, lo] = a > b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
}

function verdict(ratio: number | null): { label: string; ok: boolean; note: string } {
  if (ratio === null) return { label: "ناوردنی", ok: false, note: "rgba — باید روی پس‌زمینه ترکیب شود" };
  if (ratio >= 7) return { label: "AAA", ok: true, note: "برای متن معمولی هم کافی" };
  if (ratio >= 4.5) return { label: "AA", ok: true, note: "حداقل متن معمولی" };
  if (ratio >= 3) return { label: "فقط متن بزرگ", ok: false, note: "زیر AA برای متن معمولی" };
  return { label: "رد", ok: false, note: "حتی برای متن بزرگ هم کافی نیست" };
}

/** رقم لاتین → فارسی؛ فقط برای **نمایش**. مقدار داده دست نمی‌خورد. */
const FA = "۰۱۲۳۴۵۶۷۸۹";
const fa = (v: string | number): string => String(v).replace(/\d/g, (d) => FA[Number(d)]);

/* ── داده ──────────────────────────────────────────────────────────── */

/**
 * نوع توکن تعیین می‌کند کنتراست «چه چیزی روی چه چیزی» سنجیده شود.
 *
 * ── درس آزمون اول ──────────────────────────────────────────────────
 * نسخهٔ اول همه را روی `background` می‌سنجید و `surface` را «۱٫۰۸ / رد»
 * نشان داد. عدد درست بود، **حکم** غلط: `surface` خودش پس‌زمینهٔ کارت است،
 * نه متن. سنجیدن یک پس‌زمینه روی پس‌زمینه بی‌معنی است.
 * حالا فقط توکن‌های «متن/نشانه» سنجیده می‌شوند.
 */
type Role = "text" | "fill" | "surface";
type Row = {
  key: string;
  token: string;
  value: string;
  role: Role;
  ratio: number | null;
  ratioOnSurface: number | null;
};

const BG = color.background;
const SURFACE = color.surface;

/** کدام توکن چه نقشی دارد — صریح، نه حدسی. */
const ROLES: Record<string, Role> = {
  background: "surface",
  surface: "surface",
  surfaceGlass: "surface",
  border: "fill",
  primary: "text",
  primaryDark: "text",
  primaryLight: "text",
  accent: "text",
  accentSoft: "text",
  textPrimary: "text",
  textSecondary: "text",
  danger: "text",
  warning: "text",
  info: "text",
};

const ROWS: Row[] = Object.entries(color).map(([key, value]) => {
  const role = ROLES[key] ?? "text";
  const v = String(value);
  /* rgba روی پس‌زمینه سنجیده نمی‌شود تا با پس‌زمینه ترکیب نشود — که در CSS می‌شود. */
  const measurable = role !== "surface" && !v.startsWith("rgba");
  return {
    key,
    token: key,
    value: v,
    role,
    ratio: measurable ? contrast(v, BG) : null,
    ratioOnSurface: measurable ? contrast(v, SURFACE) : null,
  };
});

/* رنگ مشکوکی که در کد خودم بود — برای مقایسهٔ کنار هم */
const SUSPECT = "#6B7280";
const OFFICIAL = color.textSecondary;

/* توکن‌هایی که `dembrandt` از همان صفحهٔ audit.html استخراج کرد */
const DEMBRANDT = [
  { source: "semantic.background", hex: "#0b0f14", official: color.background },
  { source: "semantic.text", hex: "#f3f6f8", official: color.textPrimary },
  { source: "semantic.primary", hex: "#111827", official: color.surface },
  { source: "palette-1 (۱۴ بار)", hex: "#9ca3af", official: color.textSecondary },
];

function Swatch({ hex, label }: { hex: string; label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div
        aria-hidden
        style={{
          width: 44,
          height: 44,
          borderRadius: radius.sm,
          background: hex,
          border: "1px solid rgba(255,255,255,0.14)",
          flex: "0 0 auto",
        }}
      />
      <div style={{ minWidth: 0 }}>
        <div style={{ color: "#F3F6F8", fontSize: 13, fontWeight: 600 }}>{label}</div>
        <code dir="ltr" style={{ color: color.textSecondary, fontSize: 12 }}>
          {hex}
        </code>
      </div>
    </div>
  );
}

function Section({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <section
      style={{
        marginTop: 24,
        borderRadius: radius.lg,
        border: `1px solid ${color.border}`,
        background: color.surfaceGlass,
        padding: 20,
      }}
    >
      <b style={{ color: color.textPrimary, fontSize: 15 }}>{title}</b>
      <p style={{ margin: "2px 0 14px", color: color.textSecondary, fontSize: 12 }}>{note}</p>
      {children}
    </section>
  );
}

function App() {
  const textRows = useMemo(() => ROWS.filter((r) => r.role === "text"), []);
  const bad = useMemo(
    () => textRows.filter((r) => r.ratio !== null && r.ratio < 4.5),
    [textRows],
  );

  return (
    <div dir="rtl" style={{ minHeight: "100vh", background: BG, padding: "28px 24px" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        {/* سرصفحه */}
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div>
            <Title level={3} style={{ margin: 0, color: color.textPrimary }}>
              پالت زنده — توکن‌های MP
            </Title>
            <Text style={{ color: color.textSecondary, fontSize: 12 }}>
              همهٔ اعداد کنتراست <b>در همین مرورگر</b> از فرمول WCAG 2.1 حساب شده‌اند — هیچ عددی hard-code نشده
            </Text>
          </div>
          <Tag color={bad.length ? "error" : "success"} style={{ fontSize: 12, padding: "4px 10px" }}>
            {bad.length
              ? `${fa(bad.length)} توکن متن زیر AA`
              : `${fa(textRows.length)} رنگ متن — همه AA یا بهتر`}
          </Tag>
        </div>

        {/* ۱) پالت زنده */}
        <Section
          title="۱) پالت زنده از shared/design-tokens.json"
          note="این رنگ‌ها از همان فایلی می‌آیند که Tailwind و antd می‌خوانند. اگر اینجا سبز است، در محصول هم سبز است."
        >
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
            {ROWS.map((r) => (
              <Swatch key={r.key} hex={r.value} label={r.token} />
            ))}
          </div>
        </Section>

        {/* ۲) کنتراست */}
        <Section
          title="۲) کنتراست — سنجیده‌شده، نه نقل‌شده"
          note={
            "دو ستون نسبت: روی پس‌زمینهٔ صفحه (" +
            BG +
            ") و روی کارت (" +
            SURFACE +
            "). هر توکن بر اساس نقشش سنجیده می‌شود — پس‌زمینه را با پس‌زمینه مقایسه نمی‌کنیم."
          }
        >
          <Table
            size="small"
            pagination={false}
            rowKey="key"
            dataSource={ROWS}
            columns={[
              {
                title: "توکن",
                dataIndex: "token",
                render: (t: string) => <code dir="ltr" style={{ color: color.textPrimary }}>{t}</code>,
              },
              {
                title: "مقدار",
                dataIndex: "value",
                render: (v: string) => (
                  <code dir="ltr" style={{ color: color.textSecondary, fontSize: 12 }}>{v}</code>
                ),
              },
              {
                title: "نقش",
                dataIndex: "role",
                width: 80,
                render: (r: Role) => (
                  <Text style={{ color: color.textSecondary, fontSize: 11 }}>
                    {r === "text" ? "متن" : r === "fill" ? "خط/پرشدگی" : "پس‌زمینه"}
                  </Text>
                ),
              },
              {
                title: "روی صفحه",
                dataIndex: "ratio",
                width: 88,
                render: (r: number | null) =>
                  r === null ? (
                    <Text style={{ color: color.textSecondary, fontSize: 12 }}>—</Text>
                  ) : (
                    <span style={{ color: color.textPrimary, fontVariantNumeric: "tabular-nums" }}>
                      {r.toFixed(2)}
                    </span>
                  ),
              },
              {
                title: "روی کارت",
                dataIndex: "ratioOnSurface",
                width: 88,
                render: (r: number | null) =>
                  r === null ? (
                    <Text style={{ color: color.textSecondary, fontSize: 12 }}>—</Text>
                  ) : (
                    <span style={{ color: color.textPrimary, fontVariantNumeric: "tabular-nums" }}>
                      {r.toFixed(2)}
                    </span>
                  ),
              },
              {
                title: "حکم",
                dataIndex: "ratio",
                width: 130,
                render: (r: number | null, row: Row) => {
                  if (r === null) {
                    return (
                      <Tag color="default" title="پس‌زمینه یا rgba — کنتراست روی خودش بی‌معنی است">
                        {row.role === "surface" ? "پس‌زمینه" : "rgba"}
                      </Tag>
                    );
                  }
                  const v = verdict(r);
                  return (
                    <Tag color={v.ok ? "success" : "error"} title={v.note}>
                      {v.label}
                    </Tag>
                  );
                },
              },
            ]}
          />
        </Section>

        {/* ۳) مقایسهٔ رنگ مشکوک */}
        <Section
          title="۳) #6B7280 در برابر #9CA3AF — چرا یکی رد می‌شود"
          note="این دقیقاً همان رنگی است که در ۳ خط از کد خودم (audit/AuditMuscleMap.tsx) هارد-کد شده بود."
        >
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {[
              { hex: SUSPECT, name: "#6B7280 — در کد من", note: "رنگ خاکستری رایج ولی زیر AA" },
              { hex: OFFICIAL, name: "#9CA3AF — توکن رسمی textSecondary", note: "همان کاری را می‌کند، کنتراست کافی" },
            ].map((c) => {
              const ratio = contrast(c.hex, BG);
              const v = verdict(ratio);
              return (
                <div
                  key={c.hex}
                  style={{
                    borderRadius: radius.md,
                    border: `1px solid ${v.ok ? color.border : "rgba(248,113,113,0.4)"}`,
                    background: BG,
                    padding: 16,
                  }}
                >
                  <Swatch hex={c.hex} label={c.name} />
                  <p style={{ color: c.hex, margin: "14px 0 6px", fontSize: 15 }}>
                    نمونهٔ متن با همین رنگ — این جمله باید خوانده شود.
                  </p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                    <code dir="ltr" style={{ color: color.textSecondary, fontSize: 12 }}>
                      {ratio === null ? "—" : ratio.toFixed(2)}:1
                    </code>
                    <Tag color={v.ok ? "success" : "error"}>{v.label}</Tag>
                  </div>
                  <p style={{ color: color.textSecondary, fontSize: 11, margin: "6px 0 0" }}>{c.note}</p>
                </div>
              );
            })}
          </div>
        </Section>

        {/* ۴) dembrandt */}
        <Section
          title="۴) dembrandt چه دید؟"
          note="اجرای واقعی روی audit.html با Chromium 158 از طریق CDP — صفر کلید API. ستون آخر می‌گوید آیا با توکن رسمی جور است."
        >
          <Table
            size="small"
            pagination={false}
            rowKey="source"
            dataSource={DEMBRANDT.map((d) => ({
              ...d,
              match: d.hex.toLowerCase() === d.official.toLowerCase(),
              token: d.official,
            }))}
            columns={[
              {
                title: "مسیر در خروجی",
                dataIndex: "source",
                render: (s: string) => <code dir="ltr" style={{ color: color.textPrimary, fontSize: 12 }}>{s}</code>,
              },
              { title: "رنگ دیده‌شده", dataIndex: "hex", render: (h: string) => <Swatch hex={h} label={h} /> },
              {
                title: "توکن رسمی",
                dataIndex: "token",
                render: (t: string) => <code dir="ltr" style={{ color: color.textSecondary, fontSize: 12 }}>{t}</code>,
              },
              {
                title: "تطابق",
                dataIndex: "match",
                width: 90,
                render: (m: boolean) => <Tag color={m ? "success" : "warning"}>{m ? "✓" : "نام"}</Tag>,
              },
            ]}
          />
          <Paragraph style={{ color: color.textSecondary, fontSize: 12, marginTop: 12, marginBottom: 0 }}>
            نکتهٔ مهم: نام‌ها با هم فرق دارند (<code>semantic.primary</code> در واقع{" "}
            <code>surface</code> است)، ولی <b>خودِ رنگ‌ها دقیق‌اند</b>. این یعنی ابزار درست اندازه می‌گیرد؛
            نام‌گذاری معنایی کار ماست، نه کار او.
          </Paragraph>
        </Section>

        {/* ۵) مقیاس‌ها */}
        <Section title="۵) مقیاس‌های دیگر" note="همه از همان JSON واحد.">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
            <div>
              <b style={{ color: color.textPrimary, fontSize: 13 }}>تایپوگرافی</b>
              {Object.entries(typography)
                .filter(([k]) => k !== "fontFamily")
                .map(([k, v]) => (
                  <div key={k} style={{ color: color.textSecondary, fontSize: 12, marginTop: 4 }}>
                    <code dir="ltr">{k}</code> → <code dir="ltr">{String(v)}px</code>
                  </div>
                ))}
            </div>
            <div>
              <b style={{ color: color.textPrimary, fontSize: 13 }}>فاصله</b>
              {Object.entries(spacing).map(([k, v]) => (
                <div key={k} style={{ color: color.textSecondary, fontSize: 12, marginTop: 4 }}>
                  <code dir="ltr">{k}</code> → <code dir="ltr">{String(v)}px</code>
                </div>
              ))}
            </div>
            <div>
              <b style={{ color: color.textPrimary, fontSize: 13 }}>گردی گوشه</b>
              {Object.entries(radius).map(([k, v]) => (
                <div key={k} style={{ color: color.textSecondary, fontSize: 12, marginTop: 4 }}>
                  <code dir="ltr">{k}</code> → <code dir="ltr">{String(v)}px</code>
                </div>
              ))}
            </div>
            <div>
              <b style={{ color: color.textPrimary, fontSize: 13 }}>حرکت</b>
              {Object.entries(motion).map(([k, v]) => (
                <div key={k} style={{ color: color.textSecondary, fontSize: 12, marginTop: 4 }}>
                  <code dir="ltr">{k}</code> → <code dir="ltr">{String(v)}</code>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <p style={{ color: color.textSecondary, fontSize: 11, textAlign: "center", marginTop: 28 }}>
          این صفحه بخشی از محصول نیست — مثل <code dir="ltr">/audit.html</code>، فقط برای بازبینی است.
        </p>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ConfigProvider direction="rtl" locale={faIR} theme={mpTheme}>
      <App />
    </ConfigProvider>
  </React.StrictMode>,
);
