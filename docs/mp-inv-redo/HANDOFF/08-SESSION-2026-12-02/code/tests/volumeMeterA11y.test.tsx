// ── VolumePanel: نوار ست باید برای صفحه‌خوان معنا داشته باشد ────────
// الگو: BoardUI/components/base/meter (MIT) → role="meter"
// پیش‌تر: دو <div> خالی → صفحه‌خوان هیچ نمی‌گفت.
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, waitFor } from "@testing-library/react";
import { axe } from "vitest-axe";
import "vitest-axe/extend-expect";
import { VolumePanel } from "../src/components/VolumePanel";

const landmarks = (muscle: string, over: Record<string, unknown> = {}) => ({
  muscle, level: "intermediate", mv: 6, mev: 8, mav_min: 9, mav_max: 17, mrv: 20,
  hard_set_max_rir: 3, source: "Israetel/RP", rule_version: "volume-landmarks-1.0", ...over,
});

const muscleRow = (muscle: string, status: string, effective: number, over: Record<string, unknown> = {}) => ({
  muscle, level: "intermediate", planned_sets: effective + 2, effective_sets: effective,
  source_of_number: "planned", data_state: "no_feedback",
  hard_sets: 0, soft_sets: 0, unknown_rir_sets: 0,
  landmarks: landmarks(muscle),
  status,
  suggestion: { delta_sets: 1, reason: "داخل MAV هستی", rule_version: "volume-landmarks-1.0" },
  rule_version: "volume-landmarks-1.0",
  ...over,
});

function stub(payload: unknown) {
  vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify(payload), { status: 200 })));
}

const payload = (muscles: unknown[]) => ({
  member_id: 1, program_id: 5, week_number: 4, level: "intermediate",
  reason: "تست", rule_version: "volume-report-1.0", muscles,
});

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("VolumePanel — a11y نوار ست", () => {
  it("نوار role=meter با aria-valuenow/min/max دارد", async () => {
    stub(payload([muscleRow("chest", "mav", 14)]));
    const { container } = render(<VolumePanel memberId={1} />);
    await waitFor(() => expect(container.querySelector('[role="meter"]')).not.toBeNull(), { timeout: 5000 });

    const m = container.querySelector('[role="meter"]')!;
    expect(m.getAttribute("aria-valuenow")).toBe("14");
    expect(m.getAttribute("aria-valuemin")).toBe("0");
    expect(m.getAttribute("aria-valuemax")).toBe("20");
    expect(m.getAttribute("aria-valuetext")).toContain("ست مؤثر");
  }, 20_000);

  it("نوارهای تزئینی aria-hidden هستند", async () => {
    stub(payload([muscleRow("chest", "mav", 14)]));
    const { container } = render(<VolumePanel memberId={1} />);
    await waitFor(() => expect(container.querySelector('[role="meter"]')).not.toBeNull(), { timeout: 5000 });
    const inner = container.querySelectorAll('[role="meter"] > div');
    expect(inner.length).toBe(2);
    inner.forEach((d) => expect(d.getAttribute("aria-hidden")).toBe("true"));
  }, 20_000);

  it("سه وضعیت: زیر MV · MAV · عبور از MRV", async () => {
    for (const [status, sets, muscle] of [["below_mv", 2, "chest"], ["mav", 14, "back"], ["mrv_exceeded", 26, "quads"]] as const) {
      stub(payload([muscleRow(muscle, status, sets)]));
      const { container, unmount } = render(<VolumePanel memberId={1} />);
      await waitFor(() => expect(container.querySelector('[role="meter"]')).not.toBeNull(), { timeout: 5000 });
      const m = container.querySelector('[role="meter"]')!;
      expect(m.getAttribute("aria-valuenow"), `${status}: ارزش`).toBe(String(sets));
      expect(m.getAttribute("aria-valuetext"), `${status}: متن`).toBeTruthy();
      unmount();
      vi.unstubAllGlobals();
    }
  }, 40_000);

  it("axe: نقض WCAG روی پنل نیست", async () => {
    stub(payload([muscleRow("chest", "mav", 14), muscleRow("back", "below_mv", 1)]));
    const { container } = render(<VolumePanel memberId={1} />);
    await waitFor(() => expect(container.querySelector('[role="meter"]')).not.toBeNull(), { timeout: 5000 });
    const r = await axe(container, { rules: { "color-contrast": { enabled: false } } });
    expect(r.violations.map((v) => v.id)).toEqual([]);
  }, 20_000);
});
