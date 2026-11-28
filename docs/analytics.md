# Coming-soon click analytics

The page pushes one `button_click` object to the existing GTM data layer per
button/link activation, including keyboard activation. It queues events even if
GTM has not finished loading. Native scrolling and category selection remain
intact. Owner registration opens the Google Form in a new tab. Automatic
carousel changes do not produce click events.

## Event parameters

| Parameter         | Meaning                                                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------- |
| `button_id`       | Stable identifier from the table below                                                                              |
| `button_text`     | Accessible label or visible button/link text                                                                        |
| `button_location` | `header`, `hero`, `spaces`, `property_owner`, or `footer`                                                           |
| `space_category`  | `Living spaces`, `Workspaces`, or `Event spaces`; otherwise `null`                                                  |
| `link_url`        | Link destination (`#`, `#spaces`, `#owner-interest`, or the owner registration Google Form URL); `null` for buttons |

Optional parameters are explicitly reset to `null` on other clicks so previous
values do not carry forward in GTM's data model.

| Control                                   | `button_id`                                              |
| ----------------------------------------- | -------------------------------------------------------- |
| Header logo                               | `header_home`                                            |
| For property owners (header)              | `owner_interest`                                         |
| Explore what's coming                     | `explore_spaces`                                         |
| Live / Work / Celebrate tabs              | `category_live` / `category_work` / `category_celebrate` |
| Living / Work / Event cards               | `preview_live` / `preview_work` / `preview_celebrate`    |
| Register your interest as an owner (hero) | `share_space`                                            |

## Owner registration clicks in Google Analytics

Clicking **Register your interest as an owner** also sends the dedicated GA4
event `owner_interest_click` through the existing Google tag API, explicitly
routed to `G-HGQEH44NEZ` (the GA4 destination currently published in
`GTM-PWBR26RB`). No GTM Custom Event trigger or additional GA4 Event tag is needed
for this dedicated event. The same button metadata is included as parameters.

Clicks before the Google tag finishes loading are retained in its standard
arguments queue. The header's **For property owners** shortcut only scrolls to
the card and does not send `owner_interest_click`. A click records opening the
form, not a completed Google Form submission.

After deploying the site, click the owner registration button and look for
`owner_interest_click` in GA4 **Realtime**. Standard event reports take longer to
populate. To report this as a key event, mark `owner_interest_click` as a key
event in GA4. Register button parameters as event-scoped custom dimensions if
you want to use them in reports.

Avoid adding another GTM tag that sends `owner_interest_click` for the same click;
the page sends it directly. Consent settings and browser tracking blockers can
affect collection. If the site's GA4 destination changes, update the measurement
ID in `src/lib/analytics.ts`.

Google reference: [Send GA4 events with the Google tag](https://developers.google.com/analytics/devguides/collection/ga4/events).

## Forward generic button events to Google Analytics

Other clicks still use the generic `button_click` data layer event. Forwarding
that event requires the following GTM configuration. This is independent of the
dedicated owner event above.

1. In GTM, create a **Custom Event** trigger named `button_click`, matching the
   exact event name `button_click`.
2. Create **Data Layer Variables** (Version 2) for `button_id`, `button_text`,
   `button_location`, `space_category`, and `link_url`.
3. Create a **Google Analytics: GA4 Event** tag using the site's existing Google
   tag / GA4 measurement ID. Set the event name to `button_click`, map the five
   parameters to their Data Layer Variables, and attach the custom event trigger.
4. Use **Preview / Tag Assistant** to click every control. Check that one custom
   event appears per activation and that the GA4 tag fires. Category clicks must
   still change the hero; card clicks must scroll to it; owner registration must
   open https://forms.gle/HqGGHxxKUjVxbHjJA in a new tab. Confirm receipt in GA4
   **DebugView**.
5. Submit and publish the GTM container. Deploy the updated site code as well.
6. To group GA4 reports by button or category, register the desired parameters as
   event-scoped custom dimensions in GA4.

Google reference: [The data layer](https://developers.google.com/tag-platform/tag-manager/datalayer).
