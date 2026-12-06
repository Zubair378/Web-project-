import { PrismaClient } from "@prisma/client";

// Bootstrap only the loopback development instance, never a hosted database.
const client = new PrismaClient({
  datasourceUrl: "mongodb://127.0.0.1:27017/admin?directConnection=true&serverSelectionTimeoutMS=3000",
});

try {
  const status = await client.$runCommandRaw({ hello: 1 });
  if (status.setName && status.setName !== "rs0") {
    throw new Error("Port 27017 belongs to another replica set; leave that database unchanged.");
  }
  if (!status.setName) {
    await client.$runCommandRaw({
      replSetInitiate: { _id: "rs0", members: [{ _id: 0, host: "127.0.0.1:27017" }] },
    });
  }
  for (let attempt = 0; attempt < 30; attempt++) {
    const result = await client.$runCommandRaw({ hello: 1 });
    if (result.isWritablePrimary) {
      console.log("Local MongoDB replica set rs0 is ready.");
      process.exitCode = 0;
      break;
    }
    if (attempt === 29) throw new Error("MongoDB did not elect a primary within 30 seconds.");
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
} finally {
  await client.$disconnect();
}
