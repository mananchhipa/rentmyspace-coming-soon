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

## Forward events to Google Analytics

Code changes alone do not configure tags inside `GTM-PWBR26RB`.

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
