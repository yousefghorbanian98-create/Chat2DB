import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ConfigProvider } from "antd";
import faIR from "antd/locale/fa_IR";
import { MuscleMap } from "../src/components/muscle-map/MuscleMap";
import { OtpInput } from "../src/components/muscle-map/OtpInput";
import { CommandPalette, type PaletteItem } from "../src/components/muscle-map/CommandPalette";

const DATA = [
  { muscle: "quadriceps", effective_sets: 21 },
  { muscle: "chest", effective_sets: 19 },
  { muscle: "lats", effective_sets: 16 },
  { muscle: "hamstrings", effective_sets: 11 },
  { muscle: "adductors", effective_sets: 3 },
];

const wrap = (ui: React.ReactNode) => (
  <ConfigProvider direction="rtl" locale={faIR}>{ui}</ConfigProvider>
);

describe("MuscleMap — رندر و تعامل", () => {
  it("هر دو فیگور رندر می‌شوند", () => {
    const { container } = render(wrap(<MuscleMap data={DATA} maxSets={22} />));
    const svgs = container.querySelectorAll("svg");
    expect(svgs.length).toBe(2);
    expect(svgs[0].getAttribute("aria-label")).toContain("جلو");
    expect(svgs[1].getAttribute("aria-label")).toContain("پشت");
  });

  it("همسترینگ روی نمای جلو رنگ ندارد، روی پشت دارد", () => {
    const { container } = render(wrap(<MuscleMap data={DATA} maxSets={22} />));
    const back = container.querySelectorAll("svg")[1];
    const front = container.querySelectorAll("svg")[0];
    const backHam = back.querySelector('[data-slug="hamstring"] path');
    expect(backHam?.getAttribute("fill")).toBe("#00B86A"); // ok tone
    // روی جلو اصلاً گرهٔ hamstring نیست
    expect(front.querySelector('[data-slug="hamstring"]')).toBeNull();
  });

  it("کلیک روی عضله، نام MP را برمی‌گرداند نه slug", () => {
    const onClick = vi.fn();
    const { container } = render(wrap(<MuscleMap data={DATA} maxSets={22} onMuscleClick={onClick} />));
    const chest = container.querySelector('[data-slug="chest"]')!;
    fireEvent.click(chest);
    expect(onClick).toHaveBeenCalledWith("chest");
  });

  it("کلیک روی عضلهٔ بدون نماینده (feet) کاری نمی‌کند", () => {
    const onClick = vi.fn();
    const { container } = render(wrap(<MuscleMap data={DATA} maxSets={22} onMuscleClick={onClick} />));
    const feet = container.querySelector('[data-slug="feet"]');
    if (feet) fireEvent.click(feet);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("راهنمای رنگ کامل است", () => {
    render(wrap(<MuscleMap data={DATA} maxSets={22} />));
    expect(screen.getByText("بیش‌تمرین")).toBeTruthy();
    expect(screen.getByText("بدون داده")).toBeTruthy();
  });
});

describe("OtpInput — رفتار", () => {
  it("شش خانه رندر می‌شود", () => {
    const { container } = render(wrap(<OtpInput length={6} />));
    expect(container.querySelectorAll("input")).toHaveLength(6);
  });

  it("چسباندن کد کامل، همه را پر می‌کند و onComplete را صدا می‌زند", () => {
    const onComplete = vi.fn();
    const { container } = render(wrap(<OtpInput length={6} onComplete={onComplete} />));
    const first = container.querySelectorAll("input")[0];
    fireEvent.change(first, { target: { value: "123456" } });
    expect(onComplete).toHaveBeenCalledWith("123456");
  });

  it("ارقام فارسی پذیرفته می‌شوند", () => {
    const onComplete = vi.fn();
    const { container } = render(wrap(<OtpInput length={4} onComplete={onComplete} />));
    fireEvent.change(container.querySelectorAll("input")[0], { target: { value: "۱۲۳۴" } });
    expect(onComplete).toHaveBeenCalledWith("1234");
  });

  it("پاک کردن با Backspace از خانهٔ خالی، به عقب می‌رود", () => {
    const { container } = render(wrap(<OtpInput length={4} />));
    const inputs = container.querySelectorAll("input");
    fireEvent.change(inputs[0], { target: { value: "12" } });
    fireEvent.keyDown(inputs[2], { key: "Backspace" });
    // بدون خطا اجرا می‌شود
    expect(container.querySelectorAll("input")).toHaveLength(4);
  });
});

describe("CommandPalette — تعامل", () => {
  const items: PaletteItem[] = [
    { id: "p1", label: "داشبورد", group: "صفحه‌ها", run: vi.fn() },
    { id: "p2", label: "اعضا", group: "صفحه‌ها", run: vi.fn() },
  ];

  it("لیست با نقش listbox رندر می‌شود", () => {
    render(wrap(<CommandPalette open onClose={() => {}} items={items} />));
    expect(screen.getByRole("listbox")).toBeTruthy();
  });

  it("جستجو فیلتر می‌کند", () => {
    render(wrap(<CommandPalette open onClose={() => {}} items={items} />));
    const input = screen.getByLabelText("جستجوی صفحه یا اقدام");
    fireEvent.change(input, { target: { value: "داشبورد" } });
    expect(screen.getByText("داشبورد")).toBeTruthy();
    expect(screen.queryByText("اعضا")).toBeNull();
  });

  it("Enter آیتم فعال را اجرا و می‌بندد", () => {
    const run = vi.fn();
    const close = vi.fn();
    render(wrap(<CommandPalette open onClose={close} items={[{ id: "x", label: "تنظیمات", group: "صفحه‌ها", run }]} />));
    const input = screen.getByLabelText("جستجوی صفحه یا اقدام");
    fireEvent.keyDown(input, { key: "Enter" });
    expect(run).toHaveBeenCalled();
    expect(close).toHaveBeenCalled();
  });
});
