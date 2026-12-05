/**
 * نقشهٔ عضلات — نسخهٔ MP Studio.
 *
 * چه چیزی از LiftShift گرفته شده و چه چیزی نه:
 *
 *   ✅ الگو (pattern): «نقشهٔ آناتومیک + رنگ بر اساس حجم + کلیک برای فیلتر».
 *      LiftShift (AGPL-3.0) این الگو را دارد؛ AGPL اجازهٔ کپی کد نمی‌دهد،
 *      ولی ایده، ساختار UI و قرارداد داده قابل استفاده است. هیچ خطی از
 *      LiftShift اینجا نیست.
 *
 *   ✅ هندسه: از react-native-body-highlighter@3.2.0 (MIT) — که خود LiftShift
 *      هم همان هندسه را بدون مجوز بازنشر کرده است. ما از سرچشمهٔ مجوزدار گرفتیم.
 *
 *   ✅ کد: از صفر، با antd + توکن‌های MP + RTL.
 *
 * چرا SVG و نه المان‌های بومی antd: هیچ کامپوننت آناتومی در antd وجود ندارد؛
 * برای توزیع رنگ و کلیک، `fill` روی `<g>` تنها راه است.
 */

import { memo, useCallback, useMemo, useState } from "react";
import { Tooltip } from "antd";
import { MUSCLE_FIGURES, type FigureKey } from "./muscleFigureData";
import { muscleFor, interactiveSlugs, muscleLabelFa } from "./muscleMapping";

export interface VolumeDatum {
  /** نام عضله، دقیقاً همان `muscle` در VolumeMuscleRow */
  muscle: string;
  /** ست مؤثر — محور رنگ */
  effective_sets: number;
  status?: string;
}

export interface MuscleMapProps {
  data: ReadonlyArray<VolumeDatum>;
  /** سقف مقیاس رنگ؛ پیش‌فرض: بیشترین مقدار داده */
  maxSets?: number;
  /** رخداد کلیک — نام عضلهٔ MP برمی‌گردد */
  onMuscleClick?: (muscle: string) => void;
  selectedMuscle?: string | null;
  gender?: "male" | "female";
  /** ارتفاع فیگور؛ عرض خودکار از نسبت viewBox */
  height?: number;
  className?: string;
}

/**
 * رنگ‌ها با توکن‌های MP هم‌خوان‌اند (shared/design-tokens.json):
 *   primary #00B86A · primaryLight #34D399 · warning #FBBF24 · danger #F87171
 *
 * مقیاس چهار پله‌ای، همان منطقی که در نقشهٔ ۰۴ استفاده شد:
 *   < ۰٫۳۵  → سبز تیره   (کم)
 *   < ۰٫۶۵  → سبز روشن   (کافی)
 *   < ۰٫۸۵  → طلایی       (نزدیک سقف)
 *   ≥ ۰٫۸۵  → قرمز        (بیش‌تمرین)
 * مقدار صفر یا غایب → خاکستری خنثی، نه سبز؛ «نبودِ داده» با «کم‌بودن» یکی نیست.
 */
export const TONES = {
  none: "#2A3441",
  low: "#0E6B45",
  ok: "#00B86A",
  near: "#FBBF24",
  over: "#F87171",
} as const;

export type Tone = keyof typeof TONES;

export function toneFor(value: number, max: number): Tone {
  if (!Number.isFinite(value) || value <= 0) return "none";
  const ratio = value / Math.max(max, 1);
  if (ratio < 0.35) return "low";
  if (ratio < 0.65) return "ok";
  if (ratio < 0.85) return "near";
  return "over";
}

const TONE_LABEL: Record<Tone, string> = {
  none: "بدون داده",
  low: "کم",
  ok: "کافی",
  near: "نزدیک سقف",
  over: "بیش‌تمرین",
};

function Figure({
  figureKey,
  effectiveSetsByMuscle,
  max,
  interactive,
  onPick,
  hovered,
  setHovered,
  selectedMuscle,
  height,
}: {
  figureKey: FigureKey;
  effectiveSetsByMuscle: Map<string, number>;
  max: number;
  interactive: boolean;
  onPick: (muscle: string) => void;
  hovered: string | null;
  setHovered: (slug: string | null) => void;
  selectedMuscle: string | null;
  height: number;
}) {
  const fig = MUSCLE_FIGURES[figureKey];
  const clickableSlugs = useMemo(() => new Set(interactiveSlugs(figureKey)), [figureKey]);

  const fillOf = (slug: string): string => {
    const muscle = muscleFor(figureKey, slug);
    if (!muscle) return "#1F2833"; // عضلهٔ بدون نماینده در MP: خنثی، نه «صفر»
    const sets = effectiveSetsByMuscle.get(muscle);
    if (sets === undefined) return TONES.none; // MP این عضله را نفرستاده
    return TONES[toneFor(sets, max)];
  };

  return (
    <svg
      viewBox={fig.viewBox}
      role="img"
      aria-label={`نقشهٔ عضلات، نمای ${figureKey.endsWith("Front") ? "جلو" : "پشت"}`}
      preserveAspectRatio="xMidYMid meet"
      style={{ display: "block", height, width: "auto" }}
    >
      {/* خط دور بدن: نه کلیک، نه رنگ حجم — فقط مرجع بصری */}
      <path
        d={fig.border}
        fill="#161D27"
        stroke="#3A4654"
        strokeWidth={2}
        vectorEffect="non-scaling-stroke"
        aria-hidden
      />
      {fig.groups.map((group) => {
        const muscle = muscleFor(figureKey, group.slug);
        const clickable = interactive && clickableSlugs.has(group.slug);
        const isSelected = selectedMuscle !== null && muscle === selectedMuscle;
        const isHot = hovered === group.slug || isSelected;
        return (
          <g
            key={group.slug}
            data-slug={group.slug}
            data-muscle={muscle}
            onClick={clickable ? () => onPick(muscle) : undefined}
            onMouseEnter={clickable ? () => setHovered(group.slug) : undefined}
            onMouseLeave={clickable ? () => setHovered(null) : undefined}
            style={{
              cursor: clickable ? "pointer" : "default",
              opacity: hovered !== null && hovered !== group.slug && clickable ? 0.82 : 1,
            }}
          >
            {group.paths.map((d, i) => (
              <path
                key={i}
                d={d}
                fill={fillOf(group.slug)}
                stroke={isHot ? "#F3F6F8" : "#0B0F14"}
                strokeWidth={isHot ? 1.8 : 0.9}
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

export const MuscleMap = memo(function MuscleMap({
  data,
  maxSets,
  onMuscleClick,
  selectedMuscle = null,
  gender = "male",
  height = 380,
  className,
}: MuscleMapProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  const byMuscle = useMemo(() => {
    const m = new Map<string, number>();
    for (const row of data) m.set(row.muscle, row.effective_sets);
    return m;
  }, [data]);

  const max = useMemo(() => {
    if (maxSets && maxSets > 0) return maxSets;
    let peak = 1;
    for (const row of data) if (row.effective_sets > peak) peak = row.effective_sets;
    return peak;
  }, [data, maxSets]);

  const pick = useCallback(
    (muscle: string) => {
      if (muscle && onMuscleClick) onMuscleClick(muscle);
    },
    [onMuscleClick],
  );

  /** hovered یک slug است؛ برای نمایش، نام عضلهٔ همان فیگور لازم است */
  const hoveredInfo = useMemo(() => {
    if (!hovered) return null;
    const order: FigureKey[] =
      gender === "male" ? ["maleFront", "maleBack"] : ["femaleFront", "femaleBack"];
    for (const key of order) {
      const muscle = muscleFor(key, hovered);
      if (muscle) {
        const sets = byMuscle.get(muscle);
        return { muscle, sets, tone: sets === undefined ? "none" : toneFor(sets, max) };
      }
    }
    return null;
  }, [hovered, gender, byMuscle, max]);

  const body: readonly [FigureKey, FigureKey] =
    gender === "male" ? ["maleFront", "maleBack"] : ["femaleFront", "femaleBack"];

  return (
    <div className={className} dir="rtl">
      <div style={{ display: "flex", gap: 4, justifyContent: "center", alignItems: "flex-start" }}>
        {body.map((key) => (
          <Figure
            key={key}
            figureKey={key}
            effectiveSetsByMuscle={byMuscle}
            max={max}
            interactive={Boolean(onMuscleClick)}
            onPick={pick}
            hovered={hovered}
            setHovered={setHovered}
            selectedMuscle={selectedMuscle}
            height={height}
          />
        ))}
      </div>

      {/* نوار خواندن: hover ← چه عضله‌ای، چند ست */}
      <div
        style={{
          marginTop: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          minHeight: 26,
          fontSize: 12,
          color: "#9CA3AF",
        }}
      >
        {hoveredInfo ? (
          <>
            <b style={{ color: "#F3F6F8" }}>{muscleLabelFa(hoveredInfo.muscle)}</b>
            {/*
              باگ واقعی: پیش‌تر «۱۹ / ۲۴» نوشته می‌شد و کاربر آن را با MRV خودِ
              سینه (۲۲) مقایسه می‌کرد و دو عدد ناسازگار می‌دید. ۲۴ سقف *مقیاس
              رنگ* است، نه سقف تحمل این عضله. حالا هر دو صریح‌اند.
            */}
            <span style={{ fontVariantNumeric: "tabular-nums" }}>
              {hoveredInfo.sets ?? "—"} ست
            </span>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 3,
                background: TONES[hoveredInfo.tone],
                display: "inline-block",
              }}
            />
            <span style={{ fontSize: 11 }}>{TONE_LABEL[hoveredInfo.tone]}</span>
          </>
        ) : (
          <span>
            روی هر عضله برو تا حجم هفتگی‌اش را ببینی — رنگ نسبت به سقف مقیاس ({max} ست) سنجیده می‌شود
          </span>
        )}
      </div>

      {/* راهنمای رنگ — همان مقیاس، نه یک legend تزئینی */}
      <div
        style={{
          marginTop: 6,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 14,
          fontSize: 11,
          color: "#9CA3AF",
        }}
      >
        {(Object.keys(TONES) as Tone[]).map((tone) => (
          <Tooltip key={tone} title={`${TONE_LABEL[tone]} (${Math.round((max * [0, 0.35, 0.65, 0.85, 1][["none", "low", "ok", "near", "over"].indexOf(tone)]) / 1)} ست به بالا)`}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 3,
                  background: TONES[tone],
                  display: "inline-block",
                }}
              />
              {TONE_LABEL[tone]}
            </span>
          </Tooltip>
        ))}
      </div>
    </div>
  );
});
