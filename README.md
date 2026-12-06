# Ever After — Destination Wedding Atelier

**CS4032 Web Programming · Assignment 3 · Fall 2026**

- **Group:** G30
- **Topic:** #45 — Wedding Planner
- **Members:** Noor Fatima (24I-2012), Muhammad Zubair (24I-2095), Hamayun (24K-2011)

Ever After is a destination-wedding discovery and planning frontend. Its Swiss Alpine edition helps visitors explore real castle, lakeside, alpine and vineyard wedding locations, view visual inspiration and follow official venue enquiry links. The planning studio also includes guest management, vendor listings, a budget tracker, a wedding checklist and an RSVP form. The application uses local mock data and client-side React state; it has no backend, database or real authentication.

## Run locally

Requirements: Node.js 20.9 or later and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To verify the production build:

```bash
npm run build
```

## Routes

| Route | Purpose |
|---|---|
| `/` | Photo-led Swiss destination wedding homepage and inspiration gallery |
| `/venues` | Searchable and filterable directory of Swiss wedding venues with official enquiry links |
| `/dashboard` | Wedding overview, guest/vendor counts, budget and task progress |
| `/guests` | Guest list with search, side filter and add-guest form |
| `/guests/[id]` | Dynamic guest profile route |
| `/vendors` | Vendor directory |
| `/budget` | Interactive budget tracker |
| `/checklist` | Interactive wedding checklist |
| `/rsvp` | Controlled RSVP form with client-side validation |

## Main features

- Five real Swiss destination venue examples: Oberhofen Castle, Bürgenstock Resort, Hotel Villa Honegg, Schadau Castle and Spiez Castle.
- Venue directory with category filters, region filter, text search, sorting, venue shortlisting and links to official venue information / wedding enquiry pages.
- Destination homepage with a hero destination photograph, featured venue cards and a multi-image inspiration gallery.
- 15 initial guest records, 6 vendors, 10 checklist tasks and sample budget items with TypeScript interfaces for every record type.
- Guest search, side filter, RSVP status filter, sorting, inline RSVP status toggle and add-guest form with client-side validation.
- Interactive checklist (with task creation and status filters) and budget tracker (with adjustable target ceiling, validation and item removal).
- RSVP form with controlled inputs, party size and note fields, validation and confirmation preview card.
- Dynamic guest route (`/guests/[id]`), `notFound()` handling and a guest-list `loading.tsx` UI.
- 16 typed components in `components/` (`Navbar`, `Footer`, `PageHeader`, `StatCard`, `SectionCard`, `StatusBadge`, `ProgressBar`, `EmptyState`, `VendorCard`, `VenueCard`, `VenueExplorer`, `GuestManager`, `BudgetTracker`, `Checklist`, `RSVPForm`, `DestinationHome`).
- Shared responsive navigation and footer; responsive layouts tested at 375px, 768px and 1280px.
- Images use Next.js `Image` with remote image hosts configured in `next.config.ts`.

## Venue information and booking notes

The venue cards link to official venue wedding or information pages. They do not claim live availability or complete a booking inside this frontend. Visitors must contact the venue to confirm dates, capacity, packages, pricing and booking terms.

- [Bürgenstock Resort — Weddings](https://burgenstockresort.com/en/wedding)
- [Hotel Villa Honegg — Weddings](https://villa-honegg.ch/en/meetings-events/wedding-at-villa-honegg/)
- [thunerseeSCHLÖSSER — Weddings, seminars and events](https://www.thunerseeschloesser.ch/en/offers/weddings-seminars-and-events) (Schadau Castle and Spiez Castle)
- [Oberhofen Castle — Interlaken Tourism](https://www.interlaken.swiss/en/experiences/poi/oberhofen-castle)
- [Switzerland Tourism — Wedding locations](https://www.myswitzerland.com/en-us/experiences/wedding/wedding-locations/)

## Image references

Destination and wedding photographs are loaded from their source hosts at runtime. An internet connection is required for the full photo experience. Image references are included here for attribution and source context:

- Oberhofen Castle panorama: Reisen Aktuell, [Berner Oberland / Schloss Oberhofen](https://www.reisenaktuell.com/schweiz/berner-oberland/).
- Bürgenstock wedding photographs: [Bürgenstock Resort wedding page](https://burgenstockresort.com/en/wedding).
- Villa Honegg photograph: [Hotel Villa Honegg](https://villa-honegg.ch/en/meetings-events/wedding-at-villa-honegg/).
- Schadau Castle reception photograph: [Switzerland Tourism / Schadau Castle](https://www.myswitzerland.com/en/accommodations/schloss-schadau-hotel-and-restaurant/).
- Spiez Castle photograph: Swiss Wedding, [Hochzeit im Schloss](https://swiss-wedding.ch/blogs/reisen-1/hochzeit-im-schloss).
- Alpine ceremony inspiration: [SeatYourself — Switzerland Destination Wedding](https://seatyourself.io/blog/switzerland-destination-wedding-alpine-romance).
- Aigle Castle vineyard wedding: [Photos by Annalee — Destination Switzerland Wedding](https://www.photosbyannalee.com/blog/destination-switzerland-wedding).
- Garden by the water inspiration: [Switzerland Tourism — Wedding locations](https://www.myswitzerland.com/en-us/experiences/wedding/wedding-locations/).
- St. Moritz wedding inspiration: [Martin Krystynek — St. Moritz wedding](https://www.martinkrystynek.com/news/sedding-in-st-moritz).

The photographs remain hosted by their respective publishers/venues; Ever After does not claim ownership of them. For public or commercial deployment, verify each source's image-use terms and obtain any permissions required.

## Contributions

Update this table to reflect the actual work completed by each member. Each member must have a real code contribution and commits visible in the shared Git history.

| Member | Suggested area (confirm actual contribution) |
|---|---|
| Noor Fatima — 24I-2012 | Homepage, destination visual system, shared layout and dashboard |
| Muhammad Zubair — 24I-2095 | Guest list, search/filter and guest detail route |
| Hamayun — 24K-2011 | Vendors, budget, checklist and RSVP interactions |

## Links

- GitHub repository: add the shared repository URL before submission.
- Vercel deployment: add the deployment URL if the bonus deployment is completed.
- Video demo: add the recording link after recording.

## AI tools

ChatGPT was used for assistance with design iteration, code drafting, debugging guidance and documentation. All group members must review, understand, test and be able to explain the code they present. Record each member's actual contribution in the table above.

## Notes

This is a frontend-only academic demonstration using mock data and React state. State changes are not persisted after a page reload. Venue enquiry links open external venue websites; availability and booking are handled by the venue itself.
