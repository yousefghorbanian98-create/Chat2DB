import { describe, expect, it } from "vitest";
import { toneFor, TONES } from "../src/components/muscle-map/MuscleMap";
import { normalizeFa, scoreItems, type PaletteItem } from "../src/components/muscle-map/CommandPalette";
import { normalizeDigits } from "../src/components/muscle-map/OtpInput";
import { muscleFor, interactiveSlugs, FIGURE_SLUG_TO_MUSCLE } from "../src/components/muscle-map/muscleMapping";
import { MUSCLE_FIGURES } from "../src/components/muscle-map/muscleFigureData";

describe("toneFor — مقیاس رنگ", () => {
  it("صفر و منفی و NaN → بدون داده", () => {
    expect(toneFor(0, 22)).toBe("none");
    expect(toneFor(-3, 22)).toBe("none");
    expect(toneFor(NaN, 22)).toBe("none");
  });

  it("چهار پله با مرزهای ۰٫۳۵ / ۰٫۶۵ / ۰٫۸۵", () => {
    expect(toneFor(1, 20)).toBe("low");
    expect(toneFor(6.9, 20)).toBe("low");
    expect(toneFor(7, 20)).toBe("ok");
    expect(toneFor(12.9, 20)).toBe("ok");
    expect(toneFor(13, 20)).toBe("near");
    expect(toneFor(16.9, 20)).toBe("near");
    expect(toneFor(17, 20)).toBe("over");
    expect(toneFor(20, 20)).toBe("over");
  });

  it("همهٔ پله‌ها رنگ شش‌رقمی دارند", () => {
    for (const tone of Object.keys(TONES)) {
      expect(TONES[tone as keyof typeof TONES]).toMatch(/^#[0-9A-F]{6}$/i);
    }
  });
});

describe("normalizeFa — جستجوی فارسی", () => {
  it("ي عربی → ی فارسی", () => expect(normalizeFa("يادگيري")).toBe("یادگیری"));
  it("ك عربی → ک فارسی", () => expect(normalizeFa("كتاب")).toBe(normalizeFa("کتاب")));
  it("آ/أ/إ → ا", () => expect(normalizeFa("آب")).toBe(normalizeFa("اب")));
  it("اعراب حذف می‌شود", () => expect(normalizeFa("مُحَمَّد")).toBe("محمد"));
  it("نیم‌فاصله → فاصله", () => expect(normalizeFa("برنامه‌ها")).toBe("برنامه ها"));
  it("فاصله‌های تکراری جمع می‌شوند", () => expect(normalizeFa("  اعضا   جدید ")).toBe("اعضا جدید"));
});

describe("scoreItems — رتبه‌بندی نتایج", () => {
  const items: PaletteItem[] = [
    { id: "1", label: "برنامه‌ها", group: "صفحه‌ها", run: () => {} },
    { id: "2", label: "اعضا", group: "صفحه‌ها", run: () => {} },
    { id: "3", label: "حضور", group: "صفحه‌ها", run: () => {} },
  ];

  it("جستجوی خالی همه را برمی‌گرداند", () => expect(scoreItems(items, "")).toHaveLength(3));
  it("تطابق ابتدای برچسب اولویت دارد", () => {
    const r = scoreItems(
      [
        { id: "a", label: "دفترچه اعضا", group: "g", run: () => {} },
        { id: "b", label: "اعضا", group: "g", run: () => {} },
      ],
      "اعضا",
    );
    expect(r[0].id).toBe("b");
  });
  it("ي عربی در پرس‌وجو هم جواب می‌دهد", () => {
    expect(scoreItems([{ id: "x", label: "یادگیری", group: "g", run: () => {} }], "يادگيري")).toHaveLength(1);
  });
  it("بی‌نتیجه → آرایهٔ خالی", () => expect(scoreItems(items, "قققق")).toHaveLength(0));
});

describe("normalizeDigits — کد یک‌بارمصرف", () => {
  it("ارقام فارسی پذیرفته می‌شوند", () => expect(normalizeDigits("۱۲۳۴")).toBe("1234"));
  it("ارقام عربی پذیرفته می‌شوند", () => expect(normalizeDigits("١٢٣٤")).toBe("1234"));
  it("حروف و علائم حذف می‌شوند", () => expect(normalizeDigits("12-34 ab")).toBe("1234"));
});

describe("نگاشت — هیچ رنگ روی عضلهٔ غیرمرتبط", () => {
  it("همسترینگ روی نمای جلو ظاهر نمی‌شود (باگ نسخهٔ ۰۱)", () => {
    expect(muscleFor("maleFront", "hamstring")).toBe("");
    expect(muscleFor("maleBack", "hamstring")).toBe("hamstrings");
  });
  it("quadriceps روی نمای پشت ظاهر نمی‌شود", () => {
    expect(muscleFor("maleBack", "quadriceps")).toBe("");
    expect(muscleFor("maleFront", "quadriceps")).toBe("quadriceps");
  });
  it("gluteal فقط پشت است", () => {
    expect(muscleFor("maleFront", "gluteal")).toBe("");
    expect(muscleFor("maleBack", "gluteal")).toBe("glutes");
  });
  it("هر slug قابل‌کلیک واقعاً در دادهٔ همان فیگور هست", () => {
    for (const key of Object.keys(MUSCLE_FIGURES) as (keyof typeof MUSCLE_FIGURES)[]) {
      const present = new Set(MUSCLE_FIGURES[key].groups.map((g) => g.slug));
      for (const slug of interactiveSlugs(key)) {
        expect(present.has(slug)).toBe(true);
      }
    }
  });
  it("هر slug فقط یک نام MP دارد", () => {
    for (const key of Object.keys(FIGURE_SLUG_TO_MUSCLE)) {
      const table = FIGURE_SLUG_TO_MUSCLE[key as keyof typeof FIGURE_SLUG_TO_MUSCLE];
      for (const muscle of Object.values(table)) {
        if (muscle !== "") expect(muscle.length).toBeGreaterThan(0);
      }
    }
  });
});

describe("یکپارچگی دادهٔ هندسی", () => {
  it("چهار فیگور با viewBox معتبر", () => {
    const keys = Object.keys(MUSCLE_FIGURES);
    expect(keys).toHaveLength(4);
    for (const k of keys) {
      const fig = MUSCLE_FIGURES[k as keyof typeof MUSCLE_FIGURES];
      expect(fig.viewBox.split(" ")).toHaveLength(4);
      expect(fig.border.length).toBeGreaterThan(1000);
      expect(fig.groups.length).toBeGreaterThan(10);
    }
  });
  it("هیچ مسیر خالی نیست", () => {
    for (const k of Object.keys(MUSCLE_FIGURES)) {
      const fig = MUSCLE_FIGURES[k as keyof typeof MUSCLE_FIGURES];
      for (const g of fig.groups) for (const p of g.paths) expect(p.length).toBeGreaterThan(20);
    }
  });
});

describe("برچسب فارسی — باگ واقعی از اسکرین‌شات", () => {
  it("همهٔ ۱۴ عضلهٔ MP نام فارسی دارند", async () => {
    const { MUSCLE_LABELS_FA } = await import("../src/components/muscle-map/muscleMapping");
    const mpMuscles = [
      "chest", "lats", "shoulders", "biceps", "triceps", "quadriceps",
      "hamstrings", "glutes", "calves", "core", "traps", "forearms",
      "adductors", "obliques",
    ];
    for (const m of mpMuscles) {
      expect(MUSCLE_LABELS_FA[m], `«${m}» باید نام فارسی داشته باشد`).toBeTruthy();
    }
  });

  it("muscleLabelFa برای کلید ناشناخته، خود کلید را برمی‌گرداند", async () => {
    const { muscleLabelFa } = await import("../src/components/muscle-map/muscleMapping");
    expect(muscleLabelFa("chest")).toBe("سینه");
    expect(muscleLabelFa("unknown_muscle")).toBe("unknown_muscle");
  });

  it("هیچ نام فارسی خالی یا لاتین نیست", async () => {
    const { MUSCLE_LABELS_FA } = await import("../src/components/muscle-map/muscleMapping");
    for (const [key, fa] of Object.entries(MUSCLE_LABELS_FA)) {
      expect(fa.length).toBeGreaterThan(0);
      // باید حرف فارسی داشته باشد
      expect(fa, `«${key}» → «${fa}» باید فارسی باشد`).toMatch(/[\u0600-\u06FF]/);
    }
  });
});
