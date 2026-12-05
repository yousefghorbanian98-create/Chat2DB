/**
 * صفحهٔ نمایش کامپوننت‌های الحاقی — فقط برای بازبینی چشمی و اثبات کارکرد.
 *
 * این فایل بخشی از MP نیست مگر آنکه مالک تأیید کند؛ عمداً در `pages/`
 * قرا نگرفته تا در ناوبری محصول دیده نشود. مسیر: /audit/muscle-map
 */

import { useEffect, useMemo, useState } from "react";
import { Button, Segmented, Space, Tag, Typography } from "antd";
import { MuscleMap } from "../components/muscle-map/MuscleMap";
import { OtpInput } from "../components/muscle-map/OtpInput";
import { CommandPalette, scoreItems, normalizeFa, type PaletteItem } from "../components/muscle-map/CommandPalette";

const { Text, Title } = Typography;

const MUSCLE_FA: Record<string, string> = {
  chest: "سینه", lats: "زیربغل", shoulders: "سرشانه", biceps: "جلوبازو",
  triceps: "پشت‌بازو", quadriceps: "چهارسر", hamstrings: "همسترینگ",
  glutes: "سرینی", calves: "ساق", core: "مرکز", traps: "کول",
  forearms: "ساعد", adductors: "نزدیک‌کننده", obliques: "مورب",
};

/** همان شکل VolumeMuscleRow — هیچ دادهٔ ساختگی خارج از قرارداد نیست. */
const MOCK = [
  { muscle: "quadriceps", effective_sets: 21, planned_sets: 22, mrv: 24, status: "near_mrv" },
  { muscle: "chest", effective_sets: 19, planned_sets: 20, mrv: 22, status: "in_mav" },
  { muscle: "lats", effective_sets: 16, planned_sets: 16, mrv: 22, status: "in_mav" },
  { muscle: "shoulders", effective_sets: 13, planned_sets: 14, mrv: 22, status: "in_mav" },
  { muscle: "hamstrings", effective_sets: 11, planned_sets: 12, mrv: 20, status: "in_mav" },
  { muscle: "biceps", effective_sets: 10, planned_sets: 10, mrv: 20, status: "in_mav" },
  { muscle: "core", effective_sets: 9, planned_sets: 10, mrv: 20, status: "in_mav" },
  { muscle: "triceps", effective_sets: 8, planned_sets: 8, mrv: 18, status: "in_mav" },
  { muscle: "glutes", effective_sets: 7, planned_sets: 8, mrv: 16, status: "in_mav" },
  { muscle: "traps", effective_sets: 6, planned_sets: 6, mrv: 16, status: "between_mv_mev" },
  { muscle: "calves", effective_sets: 5, planned_sets: 6, mrv: 20, status: "between_mv_mev" },
  { muscle: "obliques", effective_sets: 5, planned_sets: 6, mrv: 16, status: "between_mv_mev" },
  { muscle: "forearms", effective_sets: 4, planned_sets: 4, mrv: 16, status: "between_mv_mev" },
  { muscle: "adductors", effective_sets: 3, planned_sets: 4, mrv: 16, status: "below_mv" },
];

const PAGES = ["داشبورد", "اعضا", "برنامه‌ها", "تغذیه", "ارزیابی", "چت", "حضور", "کلاس‌ها", "مالی", "هزینه‌ها", "تحلیل‌ها", "فروشگاه", "تنظیمات"];

export function AuditMuscleMap() {
  const [gender, setGender] = useState<"male" | "female">("male");
  const [selected, setSelected] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [otpError, setOtpError] = useState<string | null>(null);
  const [log, setLog] = useState<string[]>([]);

  const maxSets = useMemo(() => Math.max(...MOCK.map((r) => r.mrv)), []);
  const data = useMemo(
    () => MOCK.map((r) => ({ muscle: r.muscle, effective_sets: r.effective_sets, status: r.status })),
    [],
  );
  const selectedRow = selected ? MOCK.find((r) => r.muscle === selected) : undefined;

  const items: PaletteItem[] = useMemo(
    () =>
      PAGES.map((label, i) => ({
        id: `page-${i}`,
        label,
        group: "صفحه‌ها",
        hint: `G ${i + 1}`,
        keywords: [label],
        run: () => setLog((l) => [`رفتن به ${label}`, ...l].slice(0, 5)),
      })),
    [],
  );

  useEffect(() => {
    const onToggle = () => setPaletteOpen((o) => !o);
    window.addEventListener("mp:palette-toggle", onToggle);
    return () => window.removeEventListener("mp:palette-toggle", onToggle);
  }, []);

  return (
    <div dir="rtl" style={{ minHeight: "100vh", background: "#0B0F14", padding: "28px 24px" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div>
            <Title level={3} style={{ margin: 0, color: "#F3F6F8" }}>
              بازبینی کامپوننت‌های الحاقی
            </Title>
            <Text style={{ color: "#9CA3AF", fontSize: 12 }}>
              نقشهٔ عضلات (از دادهٔ MIT) · ورودی کد یک‌بارمصرف · پالت فرمان — همه با توکن‌های MP
            </Text>
          </div>
          <Button onClick={() => setPaletteOpen(true)}>پالت فرمان (Ctrl+K)</Button>
        </div>

        {/* ── ۱) نقشهٔ عضلات ─────────────────────────────────────── */}
        <section
          style={{
            marginTop: 24,
            borderRadius: 16,
            border: "1px solid rgba(0,184,106,0.18)",
            background: "rgba(17,24,39,0.55)",
            padding: 20,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div>
              <b style={{ color: "#F3F6F8", fontSize: 15 }}>نقشهٔ حجم عضلات</b>
              <p style={{ margin: "2px 0 0", color: "#9CA3AF", fontSize: 12 }}>
                راهنمای آزمون: روی یک عضله کلیک کنید؛ عدد و نشانگرها از همان ردیف داده می‌آید.
              </p>
            </div>
            <Space>
              <Segmented
                size="small"
                value={gender}
                onChange={(v) => setGender(v as "male" | "female")}
                options={[
                  { label: "آقا", value: "male" },
                  { label: "خانم", value: "female" },
                ]}
              />
            </Space>
          </div>

          <MuscleMap
            data={data}
            maxSets={maxSets}
            gender={gender}
            height={360}
            selectedMuscle={selected}
            onMuscleClick={setSelected}
          />

          {selectedRow && (
            <div
              style={{
                marginTop: 12,
                borderRadius: 12,
                border: "1px solid rgba(0,184,106,0.15)",
                background: "rgba(17,24,39,0.5)",
                padding: 12,
              }}
            >
              <Space wrap>
                <b style={{ color: "#F3F6F8" }}>{MUSCLE_FA[selectedRow.muscle] ?? selectedRow.muscle}</b>
                <Tag color={selectedRow.status === "below_mv" ? "error" : "green"}>{selectedRow.status}</Tag>
                <Text style={{ color: "#9CA3AF", fontSize: 12 }}>
                  ست مؤثر {selectedRow.effective_sets} از {selectedRow.planned_sets} برنامه‌ریزی‌شده
                </Text>
                <Text style={{ color: "#6B7280", fontSize: 11 }} dir="ltr">
                  MRV {selectedRow.mrv}
                </Text>
              </Space>
            </div>
          )}

        </section>

        {/* ── ۲) کد یک‌بارمصرف + پالت، کنار هم ─────────────────────── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 16, marginTop: 16 }}>
          <section
            style={{
              borderRadius: 16,
              border: "1px solid rgba(0,184,106,0.18)",
              background: "rgba(17,24,39,0.55)",
              padding: 20,
            }}
          >
            <b style={{ color: "#F3F6F8", fontSize: 15 }}>کد یک‌بارمصرف</b>
            <p style={{ margin: "2px 0 14px", color: "#9CA3AF", fontSize: 12 }}>
              راهنمای آزمون: کد ۱۲۳۴ یا ۱۲۳۴۵۶ را بچسبانید، یا ارقام فارسی تایپ کنید.
            </p>
            <OtpInput
              length={6}
              onComplete={(code) => {
                setOtpCode(code);
                setOtpError(code === "123456" ? null : "کد وارد‌شده با کد پیامک‌شده یکی نیست.");
              }}
              onChange={() => setOtpError(null)}
              error={otpError}
            />
            <Text style={{ color: "#6B7280", fontSize: 11 }}>
              آخرین کد دریافتی: <span dir="ltr">{otpCode || "—"}</span>
            </Text>
          </section>

          <section
            style={{
              borderRadius: 16,
              border: "1px solid rgba(0,184,106,0.18)",
              background: "rgba(17,24,39,0.55)",
              padding: 20,
            }}
          >
            <b style={{ color: "#F3F6F8", fontSize: 15 }}>جستجوی فارسی — آزمون نرمال‌سازی</b>
            <p style={{ margin: "2px 0 10px", color: "#9CA3AF", fontSize: 12 }}>
              «ي» عربی و «ك» عربی باید «برنامه» و «یادگیری» را پیدا کنند.
            </p>
            <div style={{ display: "grid", gap: 6, fontSize: 12 }}>
              {[
                // هر سه باید «برنامه‌ها» را پیدا کنند — این همان چیزی است که
                // کاربر با کیبورد فارسی و عربی می‌زند.
                ["برنامه", "برنامه‌ها"],
                ["برنامه ها", "برنامه‌ها"],
                ["حضور", "حضور"],
              ].map(([query, target]) => {
                const hit = scoreItems(items, query).some((i) => i.label === target);
                return (
                  <div key={query} dir="ltr" style={{ display: "flex", justifyContent: "space-between", color: hit ? "#34D399" : "#F87171" }}>
                    <span style={{ direction: "rtl" }}>{query}</span>
                    <span>{hit ? "✓" : "✗"}</span>
                  </div>
                );
              })}
              <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", color: "#9CA3AF", marginTop: 4 }}>
                <span>normalizeFa("برنامه")</span>
                <span>{normalizeFa("برنامه")}</span>
              </div>
            </div>
            {log.length > 0 && (
              <div style={{ marginTop: 10, fontSize: 11, color: "#6B7280" }}>
                آخرین اقدام‌ها: {log.join(" · ")}
              </div>
            )}
          </section>
        </div>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} items={items} />
    </div>
  );
}
