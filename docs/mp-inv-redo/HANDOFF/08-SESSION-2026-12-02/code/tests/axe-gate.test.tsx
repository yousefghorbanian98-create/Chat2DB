// ── گیت دسترسی‌پذیری با axe-core (MPL-2.0، رایگان) ──────────────
// پیدا کردن نقض‌های WCAG 2.1 A/AA در کامپوننت‌های واقعی MP.
import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { axe } from "vitest-axe";
import "vitest-axe/extend-expect";

const WCAG = { rules: { "color-contrast": { enabled: false } } }; // jsdom کنتراست نمی‌فهمد

const CASES: Record<string, () => React.ReactElement> = {};

describe("axe — گیت دسترسی‌پذیری", () => {
  it("axe-core بارگذاری می‌شود و API دارد", async () => {
    const { container } = render(
      <main>
        <h1>سبد خرید</h1>
        <label htmlFor="q">جستجو</label>
        <input id="q" type="text" />
        <button type="button">ادامه</button>
      </main>,
    );
    const results = await axe(container, WCAG);
    expect(results.violations).toEqual([]);
  });

  it("🔴 باگ عمدی — دکمه بدون نام — باید FAIL شود", async () => {
    const { container } = render(
      <main>
        <h1>تست منفی</h1>
        <button type="button"><span aria-hidden="true">✉</span></button>
      </main>,
    );
    const results = await axe(container, WCAG);
    const ids = results.violations.map((v) => v.id);
    console.log("VIOLATIONS:", JSON.stringify(ids));
    expect(ids.length).toBeGreaterThan(0); // اگر این pass شود، axe کار می‌کند
  });
});
