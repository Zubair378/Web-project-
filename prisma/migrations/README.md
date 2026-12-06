# MongoDB schema changes

The assignment specifies MongoDB and references Prisma Migrate. Prisma Migrate does not support the MongoDB connector. Apply the schema and indexes with `npx prisma db push`. Track collection and index definitions in `prisma/schema.prisma`; add a named data backfill script here if a future change needs to update existing documents.

The initial schema introduces User, Guest, Task, BudgetItem, Venue, Vendor and Enquiry. `prisma/seed.ts` adds the separate demonstration dataset.
