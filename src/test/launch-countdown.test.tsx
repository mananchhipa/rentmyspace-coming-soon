import { act, cleanup, render, screen, within } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LaunchCountdown } from "../components/launch-countdown";

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function values() {
  return [
    ...screen.getByRole("timer").querySelectorAll(".countdown-value"),
  ].map((element) => element.textContent);
}

describe("launch countdown", () => {
  it("counts down to midnight IST rather than the visitor's local midnight", () => {
    vi.setSystemTime(new Date("2026-12-29T20:55:54+05:30"));
    const { unmount } = render(<LaunchCountdown />);
    expect(values()).toEqual(["01", "03", "04", "06"]);
    expect(screen.getByText("31 Dec 2026 · 12:00 AM IST")).toHaveAttribute(
      "datetime",
      "2026-12-31T00:00:00+05:30",
    );
    expect(screen.getByRole("timer")).toHaveAttribute("aria-live", "off");
    act(() => vi.advanceTimersByTime(2000));
    expect(values()).toEqual(["01", "03", "04", "04"]);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("stops at zero and shows a completion message without negative values", () => {
    vi.setSystemTime(new Date("2026-12-30T18:29:59Z"));
    render(<LaunchCountdown />);
    expect(values()).toEqual(["00", "00", "00", "01"]);
    act(() => vi.advanceTimersByTime(1000));
    expect(values()).toEqual(["00", "00", "00", "00"]);
    expect(screen.getByText(/The countdown is complete/)).toBeInTheDocument();
    expect(vi.getTimerCount()).toBe(0);
    act(() => vi.advanceTimersByTime(10000));
    expect(values()).toEqual(["00", "00", "00", "00"]);
  });

  it("handles visits after the deadline and renders a stable server placeholder", () => {
    vi.setSystemTime(new Date("2027-01-01T00:00:00Z"));
    const html = renderToString(<LaunchCountdown />);
    expect(html.toLowerCase()).toContain(
      'datetime="2026-12-31t00:00:00+05:30"',
    );
    expect(html.match(/class="countdown-value">--/g)).toHaveLength(4);
    render(<LaunchCountdown />);
    expect(values()).toEqual(["00", "00", "00", "00"]);
    expect(
      within(screen.getByRole("timer")).getByText("Days"),
    ).toBeInTheDocument();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("recalculates from the clock when a background tab becomes visible", () => {
    vi.setSystemTime(new Date("2026-12-30T18:00:00Z"));
    render(<LaunchCountdown />);
    expect(values()).toEqual(["00", "00", "30", "00"]);
    vi.setSystemTime(new Date("2026-12-30T18:15:00Z"));
    act(() => document.dispatchEvent(new Event("visibilitychange")));
    expect(values()).toEqual(["00", "00", "15", "00"]);
  });
});
