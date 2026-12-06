# Ever After

CS4032 Web Programming semester project · Group 30 · Topic #45, Wedding Planner.

| Member | Roll number |
| --- | --- |
| [Noor Fatima (Blink-XX)](https://github.com/Blink-XX) | 24I-2012 |
| Muhammad Zubair | 24I-2095 |
| Hamayun | 24K-2011 |

Ever After continues the Group 30 Assignment 3 wedding planner. Visitors can explore Swiss venues and vendors. A signed-in planner can manage a private guest book, RSVP responses, a checklist, a budget and a venue shortlist. Administrators can maintain the public vendor directory and read incoming contact enquiries.

## Setup

Use Node.js 22 LTS, npm and a MongoDB replica set. On Windows with MongoDB Community Server installed, run `npm run db:start`. This starts a private loopback replica set and stores its data in the ignored `.local/mongodb` folder. Alternatively, run `docker compose up -d --wait` with Docker Desktop running. A MongoDB Atlas connection string also works. The Compose service binds the database port to your own machine.

1. Run `npm install`.
2. Copy `.env.example` to `.env` with `Copy-Item .env.example .env` in PowerShell or `cp .env.example .env` in Bash.
3. Set `DATABASE_URL`, generate `AUTH_SECRET` with `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"`, set `AUTH_URL` to your app URL (`http://localhost:3000` locally), and set both demo passwords.
4. Start your chosen MongoDB instance, then run `npm run db:push` and `npm run db:seed`. Run `npm run db:start` again after restarting Windows if you use the local script.
5. Run `npm run dev` and visit [localhost:3000](http://localhost:3000).

Prisma's MongoDB connector uses `db push` to apply the schema and indexes. The assignment also references `prisma migrate dev`, which Prisma supports for relational providers. See the [schema change notes](prisma/migrations/README.md) and the [ERD](docs/erd.png).

### Demo accounts

| Role | Email | Password for a private local demo |
| --- | --- | --- |
| Administrator | `admin@test.com` | Value of `SEED_ADMIN_PASSWORD`. Example `Admin@123`. |
| Planner | `user@test.com` | Value of `SEED_USER_PASSWORD`. Example `Planner@123`. |

Use unique passwords on any shared or hosted database. The seed script leaves existing account passwords in place when rerun.

### Checks

Run `npm run lint`, `npm run typecheck` and `npm run build`. With the seeded database and app running, run `npm run verify` for live authentication, CRUD, validation, ownership and logout checks. The verifier creates a temporary planner and removes its records afterwards. GitHub Actions runs the same checks against a disposable MongoDB replica set on pushes to `main` and on pull requests. Follow the [demo and verification checklist](docs/verification.md) after seeding.

## Page access

| Pages | Access | Purpose |
| --- | --- | --- |
| `/`, `/venues`, `/vendors`, `/contact` | Public | Browse and send an enquiry |
| `/login`, `/register` | Signed out | Email and password authentication |
| `/dashboard` | Any signed-in role | Planning summary and sign-out |
| `/guests`, `/guests/[id]`, `/rsvp` | Signed in, owner only | Guest book and RSVP |
| `/checklist`, `/budget` | Signed in, owner only | Tasks and expenses |
| `/admin` | Admin | Vendor management and contact inbox |

## API

Protected endpoints use the same Auth.js session cookie as the site. A private guest ID returns 404 if it belongs to a different account. Errors in the project endpoints use `{ "error": "message" }`.

| Method | Path | Required role | Request body or query | Success response |
| --- | --- | --- | --- | --- |
| GET | `/api/guests` | Signed in | Optional `q`, `side`, `status`, `page` | 200 with `items`, `total`, `page`, `pageSize` |
| POST | `/api/guests` | Signed in | `name`, `email`, `side`, optional `status` and `table` | 201 with guest |
| GET | `/api/guests/[id]` | Owner | No body | 200 with guest |
| PATCH | `/api/guests/[id]` | Owner | Any guest creation fields that need updating | 200 with saved guest |
| DELETE | `/api/guests/[id]` | Owner | No body | 200 with `{ "deleted": true }` |
| GET | `/api/tasks` | Signed in | No body | 200 with own task `items` |
| GET | `/api/budget` | Signed in | No body | 200 with own `target` and expense `items` |
| GET | `/api/venues` | Public | No body | 200 with venue `items` |
| GET | `/api/shortlist` | Signed in | No body | 200 with own shortlisted venue `items` |
| GET | `/api/vendors` | Public | No body | 200 with vendor `items` |
| GET | `/api/vendors/[id]` | Public | No body | 200 with vendor |
| POST | `/api/vendors` | Admin | `name`, `type`, `price` (integer PKR), `status`, `rating` (string) | 201 with vendor |
| GET, POST | `/api/auth/[...nextauth]` | Public entry point | Auth.js manages credentials, CSRF and session requests | Auth.js response |

Guest side values are `Family`, `Friends` and `Work`. RSVP statuses are `Confirmed`, `Pending` and `Declined`. Vendor statuses are `Considering`, `Shortlisted` and `Booked`.

## Contributions and disclosure

| Member | Project area listed in the Assignment 3 source README |
| --- | --- |
| Noor Fatima | Homepage, shared layout and dashboard |
| Muhammad Zubair | Guest list, filters and guest details |
| Hamayun | Vendors, budget, checklist and RSVP |

ChatGPT helped draft and review the full-stack implementation, documentation and verification steps. Each member should review the source before the viva.

## Links

- [Live application](https://ever-after-group30.vercel.app)
- [GitHub repository](https://github.com/Zubair378/Web-project-)

Venue photos and descriptions continue the Assignment 3 visual references. Venue cards link to the original venue or tourism publisher for enquiry details and availability.
