import "dotenv/config";
import { prisma } from "../lib/prisma";
import { vendors } from "../data/mock";
import { weddingVenues } from "../data/venues";

// Production directory data does not require creating demonstration accounts.
async function seedDirectory() {
  for (const { id: slug, ...venue } of weddingVenues) {
    await prisma.venue.upsert({
      where: { slug }, update: {}, create: { ...venue, slug, userIds: [] },
    });
  }
  for (const { id: _id, ...vendor } of vendors) {
    await prisma.vendor.upsert({ where: { name: vendor.name }, update: {}, create: vendor });
  }
  console.log("Public venue and vendor directories are ready.");
}

seedDirectory().catch((error) => {
  console.error("Directory setup failed", error);
  process.exitCode = 1;
}).finally(() => prisma.$disconnect());
