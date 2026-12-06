import "dotenv/config";
import { hash } from "bcryptjs";
import { prisma } from "../lib/prisma";
import { guests, vendors, tasks, budgetItems } from "../data/mock";
import { weddingVenues } from "../data/venues";

async function seed() {
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  const userPassword = process.env.SEED_USER_PASSWORD;

  if ([adminPassword, userPassword].some((password) =>
    !password || password.startsWith("replace-") ||
    password.length < 8 || Buffer.byteLength(password) > 72
  )) {
    throw new Error("Set both demo passwords in .env before seeding.");
  }

  await prisma.user.upsert({
    where: { email: "admin@test.com" },
    update: {},
    create: {
      email: "admin@test.com",
      name: "Studio Admin",
      role: "ADMIN",
      passwordHash: await hash(adminPassword!, 12),
      venueIds: [],
    },
  });

  const user = await prisma.user.upsert({
    where: { email: "user@test.com" },
    update: {},
    create: {
      email: "user@test.com",
      name: "Demo Planner",
      role: "USER",
      passwordHash: await hash(userPassword!, 12),
      venueIds: [],
    },
  });

  for (const { id: slug, ...venue } of weddingVenues) {
    await prisma.venue.upsert({
      where: { slug },
      update: {},
      create: { ...venue, slug, userIds: [] },
    });
  }

  for (const { id: _id, ...vendor } of vendors) {
    await prisma.vendor.upsert({
      where: { name: vendor.name },
      update: {},
      create: vendor,
    });
  }

  for (const { id: _id, ...guest } of guests) {
    await prisma.guest.upsert({
      where: { ownerId_email: { ownerId: user.id, email: guest.email } },
      update: {},
      create: { ownerId: user.id, ...guest },
    });
  }

  // The demo planner starts with a sample checklist and budget on a fresh database.
  if (await prisma.task.count({ where: { ownerId: user.id } }) === 0) {
    await prisma.task.createMany({
      data: tasks.map(({ id: _id, ...task }) => ({ ...task, ownerId: user.id })),
    });
  }

  if (await prisma.budgetItem.count({ where: { ownerId: user.id } }) === 0) {
    await prisma.budgetItem.createMany({
      data: budgetItems.map(({ id: _id, ...item }) => ({ ...item, ownerId: user.id })),
    });
  }

  console.log("Seeded the venue and vendor directories and the demo planner.");
}

seed()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
