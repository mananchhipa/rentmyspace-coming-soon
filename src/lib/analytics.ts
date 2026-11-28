import type { MouseEvent } from "react";

type AnalyticsWindow = Window & { dataLayer?: unknown[] };

/** Capture a single click, including clicks on icons and portaled dialog buttons. */
export function trackPageClick(event: MouseEvent<HTMLElement>) {
  if (typeof window === "undefined" || !(event.target instanceof Element))
    return;

  const control = event.target.closest<HTMLElement>("button, a[href]");
  if (!control || control.matches(":disabled, [aria-disabled='true']")) return;

  const section = control.closest<HTMLElement>("[data-analytics-section]");
  const label = (
    control.getAttribute("aria-label") ||
    control.textContent ||
    ""
  )
    .replace(/\s+/g, " ")
    .trim();
  const analyticsWindow = window as AnalyticsWindow;
  analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
  analyticsWindow.dataLayer.push({
    event: "button_click",
    button_id:
      control.dataset["analyticsId"] ||
      label.toLowerCase().replace(/[^a-z0-9]+/g, "_"),
    button_text: label,
    button_location: section?.dataset["analyticsSection"] || "page",
    space_category: control.dataset["spaceCategory"] || null,
    link_url: control.getAttribute("href"),
  });
}
