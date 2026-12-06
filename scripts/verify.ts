import "dotenv/config";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { compare } from "bcryptjs";
import { prisma } from "../lib/prisma";

const base = process.env.VERIFY_URL ?? "http://localhost:3000";
const email = `verify-${randomUUID()}@example.com`;
const password = randomUUID();
const guestEmail = `guest-${randomUUID()}@example.com`;
let checks = 0;

function check(value: unknown, message: string): asserts value {
  assert.ok(value, message);
  checks++;
  console.log(`PASS ${message}`);
}

class Browser {
  cookies = new Map<string, string>();

  async request(path: string, init: RequestInit = {}) {
    const headers = new Headers(init.headers);
    headers.set("cookie", [...this.cookies].map(([k, v]) => `${k}=${v}`).join("; "));
    const response = await fetch(base + path, { ...init, headers, redirect: "manual" });
    for (const cookie of response.headers.getSetCookie()) {
      const pair = cookie.split(";", 1)[0];
      const split = pair.indexOf("=");
      this.cookies.set(pair.slice(0, split), pair.slice(split + 1));
    }
    return response;
  }

  async form(path: string, values: Record<string, string>, formIndex = 0) {
    const page = await this.request(path);
    assert.equal(page.status, 200, `Open form ${path}`);
    const html = await page.text();
    const forms = [...html.matchAll(/<form\b[^>]*>([\s\S]*?)<\/form>/g)];
    assert.ok(forms[formIndex], `Form exists at ${path}`);
    const body = new FormData();
    const decode = (value: string) => value.replace(/&quot;/g, '"').replace(/&#x27;/g, "'")
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
    for (const input of forms[formIndex][1].matchAll(/<input\b[^>]*>/g)) {
      if (!/type="hidden"/.test(input[0])) continue;
      const name = input[0].match(/name="([^"]+)"/)?.[1];
      const value = input[0].match(/value="([^"]*)"/)?.[1] ?? "";
      if (name) body.append(decode(name), decode(value));
    }
    for (const [key, value] of Object.entries(values)) body.set(key, value);
    return this.request(path, { method: "POST", body, headers: { origin: base } });
  }

  json(path: string, method: string, data: unknown) {
    return this.request(path, {
      method, headers: { "content-type": "application/json" }, body: JSON.stringify(data),
    });
  }
}

async function verify() {
  const anonymous = new Browser();
  for (const path of ["/api/guests", "/api/tasks", "/api/budget", "/api/shortlist"]) {
    const response = await anonymous.request(path);
    check(response.status === 401 && typeof (await response.json()).error === "string", `${path} rejects anonymous access`);
  }
  const redirect = await anonymous.request("/dashboard?view=summary");
  const location = new URL(redirect.headers.get("location")!, base);
  check(redirect.status === 307 && location.pathname === "/login" &&
    location.searchParams.get("callbackUrl") === "/dashboard?view=summary", "Proxy preserves the original destination");

  for (const path of ["/", "/venues", "/vendors", "/contact"]) {
    check((await anonymous.request(path)).status === 200, `${path} renders from the running app`);
  }
  check((await (await anonymous.request("/api/venues")).json()).items.length >= 5, "Venue directory is seeded");

  const planner = new Browser();
  const registration = await planner.form("/register", { name: "Verification Planner", email, password });
  check(registration.status === 303 && registration.headers.get("location")?.startsWith("/login?"), "Registration creates an account");
  const account = await prisma.user.findUniqueOrThrow({ where: { email } });
  check(account.role === "USER" && account.passwordHash !== password && await compare(password, account.passwordHash), "Registration stores a bcrypt hash and the USER role");
  const duplicate = await planner.form("/register", { name: "Duplicate", email, password });
  check((await duplicate.text()).includes("An account already exists"), "Duplicate email has a clear error");
  const wrong = await planner.form("/login", { email, password: "incorrect-password" });
  check((await wrong.text()).includes("Incorrect email or password"), "Wrong password has a clear error");
  const login = await planner.form("/login?callbackUrl=%2Fguests", { email, password, callbackUrl: "/guests" });
  check(login.status === 303 && new URL(login.headers.get("location")!, base).pathname === "/guests", "Login returns to the requested page");
  check((await planner.request("/login")).status === 307, "Signed-in users are redirected away from login");
  check((await planner.request("/admin")).status === 307, "A planner cannot open the admin dashboard");
  check((await planner.json("/api/vendors", "POST", {})).status === 403, "Admin API checks the role on the server");

  const invalid = await planner.json("/api/guests", "POST", { name: "" });
  check(invalid.status === 400 && typeof (await invalid.json()).error === "string", "Invalid guest input returns a JSON 400");
  const created = await planner.json("/api/guests", "POST", {
    name: "Verification Guest", email: guestEmail, side: "Friends",
  });
  check(created.status === 201, "Guest creation returns 201");
  const guest = await created.json();
  check(!("ownerId" in guest) && !("passwordHash" in guest), "Guest responses expose only selected fields");
  check((await (await planner.request(`/api/guests/${guest.id}`)).json()).email === guestEmail, "Guest persists in MongoDB across requests");
  const searched = await (await planner.request(`/api/guests?q=${encodeURIComponent(guestEmail)}&side=Friends&page=1`)).json();
  check(searched.total === 1 && searched.items[0].id === guest.id, "Guest search, filtering and pagination work");
  check((await planner.request("/api/guests?page=0")).status === 400, "Invalid pagination returns 400");
  check((await planner.json(`/api/guests/${guest.id}`, "PATCH", { table: "Rose 08", status: "Confirmed" })).status === 200, "Guest API updates a record");

  const admin = new Browser();
  assert.ok(process.env.SEED_ADMIN_PASSWORD, "Set SEED_ADMIN_PASSWORD before verification");
  const adminLogin = await admin.form("/login", { email: "admin@test.com", password: process.env.SEED_ADMIN_PASSWORD });
  check(adminLogin.status === 303 && (await admin.request("/admin")).status === 200, "Admin credentials open the admin dashboard");
  const venue = await prisma.venue.findFirstOrThrow({ select: { id: true } });
  await prisma.user.update({ where: { id: account.id }, data: { venues: { connect: { id: venue.id } } } });
  check((await (await planner.request("/api/shortlist")).json()).items.some((item: { id: string }) => item.id === venue.id), "Many-to-many venue shortlist persists");
  check(!(await (await admin.request("/api/shortlist")).json()).items.some((item: { id: string }) => item.id === venue.id), "Venue shortlists are private to their owner");
  await prisma.user.update({ where: { id: account.id }, data: { venues: { disconnect: { id: venue.id } } } });
  for (const method of ["GET", "PATCH", "DELETE"]) {
    const response = method === "PATCH"
      ? await admin.json(`/api/guests/${guest.id}`, method, { name: "Forbidden" })
      : await admin.request(`/api/guests/${guest.id}`, { method });
    check(response.status === 404, `${method} cannot access another user's guest`);
  }
  check((await planner.request(`/guests/${guest.id}`)).status === 200 &&
    (await (await planner.request(`/api/guests/${guest.id}`)).json()).table === "Rose 08", "Guest detail page renders the saved record");
  check((await planner.request("/api/guests/not-an-id")).status === 400, "Malformed record IDs return 400");
  check((await planner.request("/api/guests/000000000000000000000000")).status === 404, "Missing records return 404");
  check((await planner.request(`/api/guests/${guest.id}`, { method: "DELETE" })).status === 200, "Guest deletion succeeds for its owner");
  check((await planner.request(`/api/guests/${guest.id}`)).status === 404, "Deleted guest stays deleted");
  // The first form in the dashboard is the real logout Server Action.
  check((await planner.form("/dashboard", {})).status === 303 &&
    (await planner.request("/api/guests")).status === 401, "Logout ends the session");
  console.log(`Verified ${checks} checks against ${base}.`);
}

verify().catch((error) => { console.error(error); process.exitCode = 1; }).finally(async () => {
  const user = await prisma.user.findUnique({ where: { email }, select: { id: true } });
  if (user) {
    await prisma.guest.deleteMany({ where: { ownerId: user.id } });
    await prisma.user.delete({ where: { id: user.id } });
  }
  await prisma.$disconnect();
});
