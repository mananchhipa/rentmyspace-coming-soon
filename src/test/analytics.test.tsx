import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Route } from "../routes/index";

const Page = Route.options.component!;
const analyticsWindow = window as Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};
const scrollIntoView = vi.fn();

beforeEach(() => {
  delete analyticsWindow.dataLayer;
  delete analyticsWindow.gtag;
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches: true })),
  );
  Element.prototype.scrollIntoView = scrollIntoView;
  scrollIntoView.mockClear();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
  delete analyticsWindow.dataLayer;
  delete analyticsWindow.gtag;
});

describe("coming-soon click analytics", () => {
  it("queues one event per control, with metadata, while preserving all page actions", () => {
    const existingEvent = { event: "existing_configuration" };
    analyticsWindow.dataLayer = [existingEvent];
    render(<Page />);

    // Non-interactive content must not be counted.
    fireEvent.click(screen.getByRole("heading", { level: 1 }));
    expect(analyticsWindow.dataLayer).toEqual([existingEvent]);

    fireEvent.click(
      screen
        .getByRole("link", { name: "RentMySpace home" })
        .querySelector("img")!,
    );
    // An icon inside an asChild button/link should still count exactly once.
    fireEvent.click(
      screen
        .getByRole("link", { name: "For property owners" })
        .querySelector("svg")!,
    );
    fireEvent.click(
      screen.getByRole("link", { name: "Explore what's coming" }),
    );

    for (const name of ["Live", "Work", "Celebrate"]) {
      const tab = screen.getByRole("button", { name });
      fireEvent.click(tab);
      expect(tab).toHaveAttribute("aria-pressed", "true");
    }

    for (const [category, tabName] of [
      ["Living spaces", "Live"],
      ["Workspaces", "Work"],
      ["Event spaces", "Celebrate"],
    ] as const) {
      fireEvent.click(
        screen
          .getByRole("button", { name: `Preview ${category}` })
          .querySelector("img")!,
      );
      expect(screen.getByRole("button", { name: tabName })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    }
    expect(scrollIntoView).toHaveBeenCalledTimes(3);

    const ownerRegistration = screen.getByRole("link", {
      name: "Register your interest as an owner (opens in a new tab)",
    });
    expect(ownerRegistration).toHaveAttribute(
      "href",
      "https://forms.gle/HqGGHxxKUjVxbHjJA",
    );
    expect(ownerRegistration).toHaveAttribute("target", "_blank");
    expect(ownerRegistration).toHaveAttribute("rel", "noopener noreferrer");
    fireEvent.click(ownerRegistration);

    const queued = analyticsWindow.dataLayer as Array<Record<string, unknown>>;
    const events = queued.filter((entry) => typeof entry["event"] === "string");
    expect(events[0]).toBe(existingEvent);
    expect(events.slice(1).map((event) => event["button_id"])).toEqual([
      "header_home",
      "owner_interest",
      "explore_spaces",
      "category_live",
      "category_work",
      "category_celebrate",
      "preview_live",
      "preview_work",
      "preview_celebrate",
      "share_space",
    ]);
    expect(
      events.slice(1).every((event) => event["event"] === "button_click"),
    ).toBe(true);
    expect(events[2]).toMatchObject({
      button_text: "For property owners",
      button_location: "header",
      link_url: "#owner-interest",
    });
    expect(events[5]).toMatchObject({
      button_text: "Work",
      button_location: "hero",
      space_category: "Workspaces",
      link_url: null,
    });
    expect(events[9]).toMatchObject({
      button_location: "spaces",
      space_category: "Event spaces",
    });
    expect(events[10]).toMatchObject({
      button_location: "property_owner",
      space_category: null,
      link_url: "https://forms.gle/HqGGHxxKUjVxbHjJA",
    });
    const googleEvents = queued.filter((entry) => entry["0"] === "event");
    expect(googleEvents).toHaveLength(1);
    expect(Array.from(googleEvents[0] as unknown as IArguments)).toEqual([
      "event",
      "owner_interest_click",
      expect.objectContaining({
        send_to: "G-HGQEH44NEZ",
        button_id: "share_space",
        button_location: "property_owner",
        link_url: "https://forms.gle/HqGGHxxKUjVxbHjJA",
      }),
    ]);
  });

  it("sends owner clicks through the existing Google tag once per activation", () => {
    const gtag = vi.fn();
    analyticsWindow.gtag = gtag;
    render(<Page />);

    fireEvent.click(screen.getByRole("link", { name: "For property owners" }));
    expect(gtag).not.toHaveBeenCalled();

    fireEvent.click(
      screen
        .getByRole("link", {
          name: "Register your interest as an owner (opens in a new tab)",
        })
        .querySelector("svg")!,
    );
    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith(
      "event",
      "owner_interest_click",
      expect.objectContaining({
        send_to: "G-HGQEH44NEZ",
        button_id: "share_space",
      }),
    );
    expect(analyticsWindow.gtag).toBe(gtag);
  });

  it("does not track automatic carousel changes and queues clicks before GTM loads", () => {
    vi.useFakeTimers();
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: false })),
    );
    render(<Page />);

    act(() => vi.advanceTimersByTime(8000));
    expect(screen.getByRole("button", { name: "Work" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(analyticsWindow.dataLayer).toBeUndefined();

    fireEvent.click(screen.getByRole("button", { name: "Live" }));
    expect(analyticsWindow.dataLayer).toEqual([
      expect.objectContaining({
        event: "button_click",
        button_id: "category_live",
      }),
    ]);
    act(() => vi.advanceTimersByTime(16000));
    expect(screen.getByRole("button", { name: "Live" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(analyticsWindow.dataLayer).toHaveLength(1);
  });
});
