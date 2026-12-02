// ── گیت axe روی App — نقض‌های واقعی WCAG 2.1 A/AA ────────────────
//
// ⚠️ محدودیت‌های مستند (اندازه‌گیری‌شده، نه حدس):
//   ۱. jsdom رنگ محاسبه‌شده ندارد → color-contrast خاموش است.
//      برای کنتراست باید Chromium واقعی اجرا شود (scripts/axe-real.mjs).
//   ۲. هر صفحه نیاز به stub کامل API خودش دارد. اگر stub ناقص باشد،
//      صفحه خالی رندر می‌شود و axe «۰ نقض» می‌دهد — دروغ.
//      پس هر تست **اول** طول متن را می‌سنجد، بعد axe را.
//   ۳. مسیر از URL می‌آید: /staff/<page> (نه /<page>).
//   ۴. توکن در sessionStorage با کلید mp_token است (MEM-16).
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, waitFor } from "@testing-library/react";
import { axe } from "vitest-axe";
import "vitest-axe/extend-expect";
import App from "../src/App";
import { useAppStore } from "../src/stores/appStore";

const response = (body: unknown) => new Response(JSON.stringify(body), { status: 200 });
const staffToken = () => `header.${btoa(JSON.stringify({ role: "super_admin" }))}.signature`;

function stubApi() {
  vi.stubGlobal("fetch", vi.fn(async (input: RequestInfo | URL) => {
    const raw = input instanceof Request ? input.url : String(input);
    const path = new URL(raw, window.location.href).pathname;
    if (path === "/api/v1/members/me") {
      return response({ id: 1, user_id: 1, full_name: "کاربر آزمون", phone: "09121234567", role: "super_admin", goal: "", gender: "male", height_cm: null });
    }
    if (path === "/api/v1/updates/manifest") {
      return response({ update_available: false, latest: "0.1.0", current: "0.1.0", min_supported: "0.1.0", notes: "" });
    }
    if (path === "/api/v1/admin/kpis") {
      return response({ members_total: 0, active_members: 0, new_members_30d: 0, revenue_paid_rial: 0, active_memberships: 0, classes: 0, class_fill_rate: null, generated_at: "2026-11-16T00:00:00Z" });
    }
    if (path === "/api/v1/admin/attendance") {
      return response({ window_days: 7, total_checkins: 0, distinct_members: 0, closed_sessions: 0, open_sessions: 0, total_minutes: 0, series: [], rule_version: "test", generated_at: "2026-11-16T00:00:00Z" });
    }
    return response({ items: [], data: [], series: [], risk_rows: [] });
  }));
}

const OPTS = { rules: { "color-contrast": { enabled: false } } };

beforeEach(() => {
  stubApi();
  sessionStorage.setItem("mp_token", staffToken());
  sessionStorage.setItem("mp_refresh", "header.refresh.sig");
  window.history.pushState({}, "", "/staff/dashboard");
  useAppStore.setState({ page: "dashboard" });
});

describe("axe × App", () => {
  it("داشبورد واقعاً رندر می‌شود و نقض WCAG ندارد", async () => {
    const { container } = render(<App />);
    await waitFor(() => expect(container.querySelector("nav")).not.toBeNull(), { timeout: 8000 });

    // 🔴 مهم: اگر این را نسنجیم، axe روی صفحهٔ خالی «۰ نقض» می‌دهد
    const len = (container.textContent || "").trim().length;
    expect(len, "صفحه خالی رندر شد — stub ناقص است، نه اینکه نقضی نباشد").toBeGreaterThan(300);

    const r = await axe(container, OPTS);
    const summary = r.violations.map((v) => ({
      id: v.id, impact: v.impact, n: v.nodes.length,
      first: v.nodes[0]?.html.slice(0, 140),
    }));
    expect(r.violations, JSON.stringify(summary, null, 1)).toEqual([]);
  }, 40_000);

  it("ScheduleTimeline با کلاسِ بدون capacity کرش نمی‌کند", async () => {
    // باگ واقعی: undefined.toLocaleString() → کل اپ سفید
    vi.stubGlobal("fetch", vi.fn(async (input: RequestInfo | URL) => {
      const path = new URL(input instanceof Request ? input.url : String(input), window.location.href).pathname;
      if (path === "/api/v1/members/me") return response({ id: 1, user_id: 1, full_name: "u", phone: "09121234567", role: "super_admin", goal: "", gender: "male", height_cm: null });
      if (path === "/api/v1/classes") return response([{ id: 1, name: "کراس‌فیت صبح", schedule_text: "۷:۰۰", coach_id: 2 }]); // بدون capacity
      return response({ items: [], data: [] });
    }));

    const { container } = render(<App />);
    // منتظر خودِ کلاس بمان، نه nav
    await waitFor(
      () => expect(container.textContent || "").toContain("کراس‌فیت صبح"),
      { timeout: 8000 },
    );
    expect((container.textContent || "").length).toBeGreaterThan(300); // کرش نکرد
  }, 40_000);
});
