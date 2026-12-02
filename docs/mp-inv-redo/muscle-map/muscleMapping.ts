/**
 * نگاشت بین هندسهٔ SVG و مدل دادهٔ MP Studio.
 *
 * دو vocabulary جدا وجود دارد و این فایل تنها جایی است که به هم وصل می‌شوند:
 *
 *   ۱) اسلاگ‌های هندسی (slug) — از react-native-body-highlighter
 *      محور جلو:  neck trapezius deltoids chest biceps triceps obliques abs
 *                 forearm hands adductors quadriceps knees tibialis calves ankles feet
 *      محور پشت:  neck trapezius deltoids upper-back triceps lower-back
 *                 forearm hands gluteal adductors hamstring calves feet
 *
 *   ۲) نام‌های عضله در MP — از lib/api.ts و بک‌اند (۲۲۸۰ ارجاع، شمارش‌شده)
 *      shoulders hamstrings glutes triceps quadriceps calves chest biceps
 *      forearms traps lats adductors core obliques
 *
 * هیچ‌کدام از این دو دیگری را نمی‌شناسد؛ نگاشت صریح است تا وقتی یکی عوض شد،
 * شکست در همین فایل دیده شود — نه اینکه بی‌صدا رنگ غلط روی عضلهٔ غلط بیفتد.
 */

import type { FigureKey } from "./muscleFigureData";

/** نام عضله، با همان املایی که MP در `VolumeMuscleRow.muscle` می‌فرستد. */
export type MpMuscleName = string;

/**
 * ⚠️ نگاشت باید **به‌ازای هر فیگور** باشد، نه سراسری.
 *
 * چرا: چند slug در جلو و پشت تکرار می‌شوند ولی معنای آناتومیکشان فرق دارد.
 * مثال واقعی که در تست رندر پیدا شد:
 *   `calves` در «جلو» ساق جلویی است (تیبیالیس/درشت‌نی) — در MP هم calves.
 *   `calves` در «پشت» ساق پشتی است — همان calves در MP.
 *   اما `triceps` در «جلو» فقط لبهٔ بیرونی بازو است و در MP ست جدا ندارد.
 *   و بدتر: اگر نگاشت سراسری باشد، `hamstrings` (فقط پشت) روی پای جلو هم رنگ می‌خورد.
 *
 * راه‌حل: هر فیگور جدول خودش را دارد. slugی که در جدول آن فیگور نیست
 * هیچ‌وقت رنگ حجم نمی‌گیرد. این باگ در پیاده‌سازی اول بی‌صدا بود و فقط با
 * رندر واقعی (نه با تایپ‌چک) دیده شد — تست `muscle-map.test.ts` قفلش می‌کند.
 */
export const FIGURE_SLUG_TO_MUSCLE: Readonly<Record<FigureKey, Readonly<Record<string, MpMuscleName>>>> = {
  maleFront: {
    neck: "traps",
    trapezius: "traps",
    deltoids: "shoulders",
    chest: "chest",
    biceps: "biceps",
    triceps: "", // لبهٔ بازو در نمای جلو — MP ست ندارد
    obliques: "obliques",
    abs: "core",
    forearm: "forearms",
    adductors: "adductors",
    quadriceps: "quadriceps",
    knees: "",
    tibialis: "calves",
    calves: "calves",
    ankles: "",
    feet: "",
  },
  maleBack: {
    neck: "traps",
    trapezius: "traps",
    deltoids: "shoulders",
    "upper-back": "lats",
    "lower-back": "", // MP گروه کمر پایین جدا ندارد؛ به lats ادغام نشود
    triceps: "triceps",
    forearm: "forearms",
    gluteal: "glutes",
    adductors: "adductors",
    hamstring: "hamstrings",
    calves: "calves",
    ankles: "",
    feet: "",
  },
  femaleFront: {
    neck: "traps",
    trapezius: "traps",
    deltoids: "shoulders",
    chest: "chest",
    biceps: "biceps",
    triceps: "",
    obliques: "obliques",
    abs: "core",
    forearm: "forearms",
    adductors: "adductors",
    quadriceps: "quadriceps",
    knees: "",
    tibialis: "calves",
    calves: "calves",
    ankles: "",
    feet: "",
  },
  femaleBack: {
    neck: "traps",
    trapezius: "traps",
    deltoids: "shoulders",
    "upper-back": "lats",
    "lower-back": "",
    triceps: "triceps",
    forearm: "forearms",
    gluteal: "glutes",
    adductors: "adductors",
    hamstring: "hamstrings",
    calves: "calves",
    feet: "",
  },
};

/** آیا این slug در این فیگور به یک عضلهٔ MP وصل است؟ */
export function muscleFor(figureKey: FigureKey, slug: string): MpMuscleName {
  return FIGURE_SLUG_TO_MUSCLE[figureKey][slug] ?? "";
}

/** همهٔ slugهایی که در این فیگور قابل کلیک‌اند. */
export function interactiveSlugs(figureKey: FigureKey): string[] {
  const table = FIGURE_SLUG_TO_MUSCLE[figureKey];
  return Object.keys(table).filter((slug) => table[slug] !== "");
}

/**
 * نام‌های MP که در این فیگور **هیچ** نماینده‌ای ندارند.
 * برای تست: اگر این لیست بزرگ شد، یعنی نقشه بخشی از داده را نشان نمی‌دهد.
 */
export function unmappedMpMuscles(figureKey: FigureKey, allMpMuscles: string[]): string[] {
  const covered = new Set(interactiveSlugs(figureKey).map((s) => FIGURE_SLUG_TO_MUSCLE[figureKey][s]));
  return allMpMuscles.filter((m) => !covered.has(m));
}

/**
 * نام فارسی گروه‌های عضلانی — همان کلیدهایی که بک‌اند MP می‌فرستد.
 *
 * چرا اینجا و نه در صفحه: کامپوننت MuscleMap باید خودش فارسی حرف بزند.
 * اگر لیبل فارسی در صفحه تعریف شود، هر مصرف‌کنندهٔ دیگری `chest` انگلیسی
 * می‌بیند. این باگ با اسکرین‌شات واقعی گرفته شد، نه با تست.
 */
export const MUSCLE_LABELS_FA: Readonly<Record<string, string>> = {
  chest: "سینه",
  lats: "زیربغل",
  shoulders: "سرشانه",
  biceps: "جلوبازو",
  triceps: "پشت‌بازو",
  quadriceps: "چهارسر",
  hamstrings: "همسترینگ",
  glutes: "سرینی",
  calves: "ساق",
  core: "مرکز",
  traps: "کول",
  forearms: "ساعد",
  adductors: "نزدیک‌کننده",
  obliques: "مورب",
};

/** نام نمایشی یک عضله — فارسی اگر شناخته شود، وگرنه همان کلید خام. */
export function muscleLabelFa(muscle: string): string {
  return MUSCLE_LABELS_FA[muscle] ?? muscle;
}
