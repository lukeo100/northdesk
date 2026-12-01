# Northdesk test cases

Part 3 (test cases and peer testing) and Part 4.2 (re-test on the deployed site).

**Test environment:** Chrome (latest), desktop and mobile width.
**Live site URL:** https://northdesk-one.vercel.app

## 3.1 Test cases

The peer tester tested the first deployed version, where each ticket had View, Edit and Delete buttons. The steps below use the current wording (click a row, use the three dot menu). The peer results are kept as recorded. The last column is for the re-test on the live site after the changes listed in 4.2.

| ID | Feature | Steps | Expected result | Peer result | Comments | Re-test (live) |
| --- | --- | --- | --- | --- | --- | --- |
| TC-01 | Create ticket (valid) | 1. Click New ticket. 2. Fill every field with valid values. 3. Click Create ticket. | Success toast appears, you return to the list, and the new ticket is at the top with status Open. | Pass | Ticket created, success toast shown, returned to the list, new ticket at the top with status Open. | |
| TC-02 | Create ticket (empty form) | 1. Open New ticket. 2. Click Create ticket without typing anything. | No ticket is created. Messages appear under title, description, staff name and category. | Pass | Messages shown under title, description, staff name and category. Spaces-only input is also rejected. | |
| TC-03 | Create ticket (too short / too long) | 1. Enter a 2 character title and a 5 character description. 2. Submit. 3. Then try a 101 character title. | Length messages appear under the fields. Nothing is saved. | Pass | Short title and description show length messages. A title over 100 characters cannot be typed (the input stops at 100), so no message appears, but the limit works. | |
| TC-04 | View ticket list | 1. Open the home page. | Tickets appear newest first, each with category, priority and status badges. A skeleton shows briefly while loading. | Pass | Newest first, with category, priority and status badges. The loading skeleton was not seen because the page loaded too fast. | |
| TC-05 | View ticket detail | 1. Click a ticket row. | Every field is shown, plus created and last updated date and time, with relative time. | Pass | All fields shown, plus Created and Last updated. | |
| TC-06 | Edit ticket | 1. Open the three dot menu on a ticket and click Edit. 2. Change the title and set status to In Progress. 3. Click Save changes. | Success toast, you return to the page you came from (list, or detail if you started there), and the new values are shown. Last updated time changes. | Pass | Title and status updated, toast shown, detail page shows the new values. Last updated showed only the date at the time, so the time change could not be seen (time added after testing). | |
| TC-07 | Edit validation | 1. Open Edit from the menu. 2. Clear the title. 3. Click Save changes. | A title message appears and the ticket is not changed. | Pass | Empty title shows "Title must be at least 3 characters" and nothing is saved. | |
| TC-08 | Delete ticket (confirm) | 1. Open the three dot menu on a ticket and click Delete. 2. Click Delete ticket in the dialog. | Dialog closes, success toast appears, and the ticket is gone from the list. | Pass | Custom dialog opens; Delete ticket closes it, shows the "Ticket deleted" toast and removes the ticket from the list. | |
| TC-09 | Delete ticket (cancel) | 1. Open the three dot menu and click Delete. 2. Click Cancel. | Dialog closes and the ticket is still in the list. | Pass | Cancel closes the dialog and the ticket stays in the list. | |
| TC-10 | Search by title | 1. Type part of a ticket title in the search box. | Only tickets with matching titles are listed. Clearing the box shows all tickets again. | Pass | "projector" lists only the matching ticket; clearing the box shows all tickets again. | |
| TC-11 | Filter by status, priority and category | 1. Choose a status. 2. Add a priority. 3. Add a category. 4. Reset each to "All". | The list narrows with each filter and returns to all tickets when reset. | Pass | Each filter narrows the list, also combined. Setting them back to "All" shows all tickets. | |
| TC-12 | Empty state | 1. Search for text that matches nothing. | A "No tickets found" message appears with a New ticket button. | Pass | "No tickets found" appears with a New ticket button. | |
| TC-13 | Ticket not found | 1. Visit /tickets/not-a-real-id. | A "Ticket not found" message with a back button appears, not a crash. | Pass | "Ticket not found" with a Back button, no crash. | |
| TC-14 | Responsive layout | 1. Narrow the browser to phone width. 2. Use the list, form and detail page. | Layout stays readable. Filters stack. Nothing is cut off. | Fail | Form, detail page and filters stack well at phone width. On iPhone the ticket table scrolls sideways: at 375 px only about 340 px of the 766 px table is visible, so the Title or Actions columns are cut off. | |
| TC-15 | Data persists | 1. Create a ticket. 2. Refresh the page. | The ticket is still there. | Pass | Ticket still there after refreshing the page. | |
| TC-16 | Row click and menu | 1. Click a ticket row (or card on a phone). 2. Go back and open the three dot menu on a row. | The row opens the ticket. The menu opens without opening the ticket. | Not tested by peer | Added after the presentation. | |
| TC-17 | Cancel and Save return | 1. From the list menu, click Edit, then Cancel. 2. From a ticket, click Edit, then Save changes. | Cancel and Save return to the page you started from (list, or that ticket). | Not tested by peer | Added after the presentation. | |

## 3.2 Peer tester

| Field | Value |
| --- | --- |
| Tester name | Roberto Palozzo |
| Date | 01/12/2026 |
| Device and browser | Chrome on Windows desktop; Safari on iPhone |
| Overall comments | The app works well: create, view, edit, delete, validation, search and filters all behave as expected. The only issue is on phone, where the ticket table scrolls sideways and columns are cut off (TC-14). A card layout or fewer columns on small screens would fix it. Small suggestions: add a Back to tickets link on the Edit page and show the time in Last updated. |

## 4.2 Issues and fixes log

| # | Test case | Issue found | Fix made | Re-test result |
| --- | --- | --- | --- | --- |
| 1 | | Invalid schema: northdesk | Exposed the northdesk schema in the Supabase Data API settings. | |
| 2 | | Next 16 prerender errors | Fetch in client components with useEffect, and read the id with useParams() inside Suspense. | |
| 3 | | Form kept the previous ticket's values | Reset the form after a successful create. | |
| 4 | | List and detail pages could show stale data after a change | Shared refresh counter that tells pages to re-fetch. | |
| 5 | TC-14 | Table cut off on mobile (peer test) | Card layout below 768px. | |
| 6 | | Low contrast (presentation feedback) | Darker page background, white cards, header, search and filters. Forms in a card. | |
| 7 | | Navigation (presentation feedback) | Rows and cards are clickable. View, Edit and Delete buttons replaced by a three dot menu. | |
| 8 | TC-06 | Last updated showed date only (peer suggestion) | Date and time on the detail page, plus relative time. | |
| 9 | TC-17 | Cancel and Save always went to the detail page (presentation feedback) | A ref URL parameter returns the user to the page they came from. | |
