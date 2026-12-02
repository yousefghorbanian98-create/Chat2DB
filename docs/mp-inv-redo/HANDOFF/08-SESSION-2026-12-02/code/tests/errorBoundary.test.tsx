// ── تست شبکهٔ امن: کرش یک بخش نباید کل اپ را سفید کند ──────────────
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, waitFor } from "@testing-library/react";
import App from "../src/App";
import { useAppStore } from "../src/stores/appStore";

const response = (body: unknown) => new Response(JSON.stringify(body), { status: 200 });
const staffToken = () => `header.${btoa(JSON.stringify({ role: "super_admin" }))}.signature`;

function stub() {
  vi.stubGlobal("fetch", vi.fn(async (input: RequestInfo | URL) => {
    const path = new URL(input instanceof Request ? input.url : String(input), window.location.href).pathname;
    if (path === "/api/v1/members/me") return response({ id: 1, user_id: 1, full_name: "u", phone: "09121234567", role: "super_admin", goal: "", gender: "male", height_cm: null });
    if (path === "/api/v1/admin/kpis") return response({ members_total: 0, active_members: 0, new_members_30d: 0, revenue_paid_rial: 0, active_memberships: 0, classes: 0, class_fill_rate: null, generated_at: "2026-11-16T00:00:00Z" });
    if (path === "/api/v1/admin/attendance") return response({ window_days: 7, total_checkins: 0, distinct_members: 0, closed_sessions: 0, open_sessions: 0, total_minutes: 0, series: [], rule_version: "t", generated_at: "2026-11-16T00:00:00Z" });
    return response({ items: [], data: [], series: [], risk_rows: [] });
  }));
}

beforeEach(() => {
  window.history.pushState({}, "", "/staff/dashboard");
  useAppStore.setState({ page: "dashboard" });
  sessionStorage.setItem("mp_token", staffToken());
  sessionStorage.setItem("mp_refresh", "r.sig");
});
afterEach(cleanup);

describe("ErrorBoundary", () => {
  it("بدون کرش: داشبورد سالم رندر می‌شود", async () => {
    stub();
    const { container } = render(<App />);
    await waitFor(() => expect(container.querySelector("nav")).not.toBeNull(), { timeout: 8000 });
    expect((container.textContent || "").length).toBeGreaterThan(300);
    expect(container.querySelector('[role="alert"]')).toBeNull();
  }, 40_000);

  it("🔴 با سریِ خراب: پیام خطا می‌دهد، نه صفحهٔ سفید", async () => {
    vi.stubGlobal("fetch", vi.fn(async (input: RequestInfo | URL) => {
      const path = new URL(input instanceof Request ? input.url : String(input), window.location.href).pathname;
      if (path === "/api/v1/members/me") return response({ id: 1, user_id: 1, full_name: "u", phone: "09121234567", role: "super_admin", goal: "", gender: "male", height_cm: null });
      // 🔴 attendance بدون series — همان چیزی که AttendanceChart را می‌ترکاند
      if (path === "/api/v1/admin/attendance") return response({ window_days: 7, total_checkins: 0 });
      return response({ items: [], data: [], series: [], risk_rows: [] });
    }));
    const { container } = render(<App />);
    await waitFor(() => expect(container.querySelector("nav")).not.toBeNull(), { timeout: 8000 });
    await new Promise((r) => setTimeout(r, 300));
    const txt = container.textContent || "";
    // باید هم سایدبار بماند، هم پیام خطا بیاید
    expect(container.querySelector("nav"), "سایدبار باید بماند").not.toBeNull();
    expect(txt.length).toBeGreaterThan(300);
    expect(txt).toMatch(/بارگذاری نشد|تلاش دوباره/);
  }, 40_000);
});
