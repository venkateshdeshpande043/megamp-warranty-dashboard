# Megamp Battery Warranty Claims Dashboard

A static service-operations dashboard for battery warranty claims. It uses only
HTML5, CSS3 and vanilla JavaScript. There is no build step, no backend and no
third-party library.

Built for the Megamp internship technical assignment.

## Run it

Open `index.html` in any modern browser. That is all.

Optional local server (for example to test on a phone on the same network):

```bash
python -m http.server 5500
```

Then open `http://localhost:5500`.

## Features

- **15 demo claims** in one JavaScript array. Each claim has `claimNo`,
  `serial`, `model`, `city`, `date` and `status`. Cities: Mysuru, Bengaluru,
  Chennai, Pune and Hyderabad.
- **Five summary cards** — Total, New, Inspection, Approved and Rejected.
  Every number is counted from the claims array on each render.
- **Claims table** with claim number, serial number, battery model, city,
  formatted date, status badge and action buttons.
- **Instant search** by claim number or serial number.
- **Status filter** with All Status, New, Inspection, Approved and Rejected.
- **Guarded status workflow**:
  `New → Inspection → Approved | Rejected`. Approved and Rejected are final.
- **Live updates** of the table, the result count and the summary cards, plus
  a success or error toast.
- **Responsive layout**: fixed sidebar and full table on desktop; slide-in
  navigation and stacked claim cards on mobile.
- **Backend proposal** in `proposal.pdf` (one A4 page).

## Project structure

```
megamp-warranty-dashboard/
  index.html     Page structure: sidebar, top bar, cards, table, toast
  style.css      Design tokens, layout, components, media queries
  script.js      Data, filtering, rendering, status transitions, events
  proposal.pdf   Backend architecture proposal
  notes.txt      Improvements, AI tools used, test log
  README.md      This file
```

## How it works

1. `claims` holds the demo data. It is the only source of truth.
2. `init()` renders the page once and attaches the event listeners.
3. `renderSummary()` calls `getCounts()` and writes the five numbers.
4. `getFilteredClaims()` applies the search text and the status filter.
5. `renderTable()` draws the matching rows. It also shows the empty state
   when nothing matches.
6. One click listener on `<tbody>` (event delegation) finds the clicked
   `button[data-claim]` and calls `updateClaimStatus()`.
7. `updateClaimStatus()` checks `NEXT_STATUSES`, changes the claim, then
   re-renders the summary and the table and shows a toast.

The workflow rules live in one small object, so the buttons and the guard
cannot disagree:

```js
const NEXT_STATUSES = {
  New: ['Inspection'],
  Inspection: ['Approved', 'Rejected'],
  Approved: [],
  Rejected: []
};
```

## Status workflow

| Current status | Allowed next status   | Button shown     |
| -------------- | --------------------- | ---------------- |
| New            | Inspection            | Start inspection |
| Inspection     | Approved or Rejected  | Approve / Reject |
| Approved       | None (final)          | Closed           |
| Rejected       | None (final)          | Closed           |

## Testing

The page was checked in headless Chrome by driving the real `index.html`:
row count, summary counts, search by claim number and serial number, every
filter, each allowed transition, a blocked transition, the empty state and
the toast. Desktop, tablet and mobile screenshots were reviewed.

The test harness was temporary and is not part of the delivered files.
See `notes.txt` for the test log.

## Design

Navy (`#0b1f33`) and white form the base. Orange (`#f5821f`) is the accent,
used for the New status, active navigation, focus rings and the total card
gradient. Status colours: New orange, Inspection blue, Approved green,
Rejected red. Cards use 16px radius, thin borders and soft shadows.

## Browser support

Current Chrome, Edge, Firefox and Safari. The code uses `Array.prototype.find`,
`includes`, template-free string building, CSS Grid and CSS custom properties.
`closest()` and `dataset` are used for the table actions.

## Limitations

- Status changes are kept in memory and reset on reload.
- Other sidebar links and the notification button are visual placeholders.
- No login, backend, uploads or persistence. `proposal.pdf` describes the
  production backend.
