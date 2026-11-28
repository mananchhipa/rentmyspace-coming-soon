import type { MouseEvent } from "react";

type GoogleEventParameters = Record<string, string | null>;
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (
    command: "event",
    name: string,
    parameters: GoogleEventParameters,
  ) => void;
};

// GA4 destination published in the site's GTM-PWBR26RB container.
const ga4MeasurementId = "G-HGQEH44NEZ";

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
  const parameters = {
    button_id:
      control.dataset["analyticsId"] ||
      label.toLowerCase().replace(/[^a-z0-9]+/g, "_"),
    button_text: label,
    button_location: section?.dataset["analyticsSection"] || "page",
    space_category: control.dataset["spaceCategory"] || null,
    link_url: control.getAttribute("href"),
  };
  analyticsWindow.dataLayer.push({ event: "button_click", ...parameters });

  if (parameters.button_id === "share_space") {
    // Use the Google tag API to send this event to GA4 without a GTM custom-event tag.
    // The standard arguments queue also retains early clicks until the tag loads.
    analyticsWindow.gtag ||= function () {
      // eslint-disable-next-line prefer-rest-params -- Google's command queue expects an Arguments object.
      analyticsWindow.dataLayer!.push(arguments);
    };
    analyticsWindow.gtag("event", "owner_interest_click", {
      ...parameters,
      send_to: ga4MeasurementId,
    });
  }
}
