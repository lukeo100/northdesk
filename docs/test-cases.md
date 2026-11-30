# Northdesk test cases

Part 3 (test cases and peer testing) and Part 4.2 (re-test on the deployed site).

**Test environment:** Chrome (latest), desktop and mobile width.
**Live site URL:** https://northdesk-one.vercel.app

## 3.1 Test cases

Result columns (Pass / Fail) are left blank for the tester to fill in.

| ID | Feature | Steps | Expected result | Peer result | Comments | Re-test (live) |
| --- | --- | --- | --- | --- | --- | --- |
| TC-01 | Create ticket (valid) | 1. Click New ticket. 2. Fill every field with valid values. 3. Click Create ticket. | Success toast appears, you return to the list, and the new ticket is at the top with status Open. | | | |
| TC-02 | Create ticket (empty form) | 1. Open New ticket. 2. Click Create ticket without typing anything. | No ticket is created. Messages appear under title, description, staff name and category. | | | |
| TC-03 | Create ticket (too short / too long) | 1. Enter a 2 character title and a 5 character description. 2. Submit. 3. Then try a 101 character title. | Length messages appear under the fields. Nothing is saved. | | | |
| TC-04 | View ticket list | 1. Open the home page. | Tickets appear newest first, each with category, priority and status badges. A skeleton shows briefly while loading. | | | |
| TC-05 | View ticket detail | 1. Click View on a ticket. | Every field is shown, plus created and last updated dates. | | | |
| TC-06 | Edit ticket | 1. Click Edit. 2. Change the title and set status to In Progress. 3. Click Save changes. | Success toast, you return to the detail page, and the new values are shown. Last updated time changes. | | | |
| TC-07 | Edit validation | 1. Open Edit. 2. Clear the title. 3. Click Save changes. | A title message appears and the ticket is not changed. | | | |
| TC-08 | Delete ticket (confirm) | 1. Click Delete on a ticket. 2. Click Delete ticket in the dialog. | Dialog closes, success toast appears, and the ticket is gone from the list. | | | |
| TC-09 | Delete ticket (cancel) | 1. Click Delete. 2. Click Cancel. | Dialog closes and the ticket is still in the list. | | | |
| TC-10 | Search by title | 1. Type part of a ticket title in the search box. | Only tickets with matching titles are listed. Clearing the box shows all tickets again. | | | |
| TC-11 | Filter by status, priority and category | 1. Choose a status. 2. Add a priority. 3. Add a category. 4. Reset each to "All". | The list narrows with each filter and returns to all tickets when reset. | | | |
| TC-12 | Empty state | 1. Search for text that matches nothing. | A "No tickets found" message appears with a New ticket button. | | | |
| TC-13 | Ticket not found | 1. Visit /tickets/not-a-real-id. | A "Ticket not found" message with a back button appears, not a crash. | | | |
| TC-14 | Responsive layout | 1. Narrow the browser to phone width. 2. Use the list, form and detail page. | Layout stays readable. Filters stack. Nothing is cut off. | | | |
| TC-15 | Data persists | 1. Create a ticket. 2. Refresh the page. | The ticket is still there. | | | |

## 3.2 Peer tester

| Field | Value |
| --- | --- |
| Tester name | |
| Date | |
| Device and browser | |
| Overall comments | |

## 4.2 Issues and fixes log

| # | Test case | Issue found | Fix made | Re-test result |
| --- | --- | --- | --- | --- |
| 1 | | | | |
