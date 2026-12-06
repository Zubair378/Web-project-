# Demo and verification for Group 30

## Verified on 6 December 2026

- MongoDB replica set initialised; schema indexes applied; seed rerun successfully without duplicating records.
- Database contains 2 users, 15 guests, 10 tasks, 6 expenses, 5 venues and 6 vendors.
- Lint, TypeScript checking and the production build passed.
- `npm run verify` passed 37 live checks for authentication, password hashing, CRUD, validation, role checks, ownership, private shortlists and logout. Temporary test accounts are removed after verification.
- Browser checks confirmed guest creation and edits, task creation and completion, expense creation and RSVP persistence. Temporary browser-test records were removed afterwards.
- Dependency audit reported zero vulnerabilities.

## Demo walkthrough

1. Start MongoDB, apply the schema, seed the database and run the app. Check that the venues and vendors render.
2. In a private browser window, open `/dashboard`. Confirm the login URL carries the original destination. Open `/api/guests` separately and check for HTTP 401 and a JSON `error`.
3. Register a new planner. Try the same email again, then try a wrong password and sign in with the correct one. Check successful login opens the original page and logout returns home.
4. As the seeded user, copy a guest ID. As the new planner, visit that guest URL and API route. Both must return 404. API PATCH and DELETE for the same ID must also return 404.
5. As the new planner, add your own guest, edit the guest, and record an RSVP. Refresh and confirm it still appears with the saved status. Add a task and check it off. Add an expense, change the ceiling, and shortlist a venue. Refresh each page and verify the changes.
6. As the regular planner, open `/admin` and confirm the redirect displays the access message. POST to `/api/vendors` with the same session and confirm it returns 403.
7. As the admin, add, edit and delete a vendor. Verify the public directory reflects the changes. Check that a saved test contact enquiry is visible in the dashboard.
8. Run `npx prisma studio` and show that the User documents contain password hashes. Avoid showing real credentials or secret values.

For the recorded demo, introduce the three members and their actual contributions, then share the flow above. Walk through `prisma/schema.prisma`, the guest detail handler, an ownership-checked Server Action, `auth.ts` and `proxy.ts`. The assignment calls for a 12–15 minute MP4, 720p or higher, with all three members speaking.
