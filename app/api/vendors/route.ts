import { api, userApi } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { vendorFields } from "@/lib/records";
import { vendorInput } from "@/lib/validation";

export function GET() {
  return api(async () => {
    const items = await prisma.vendor.findMany({ select: vendorFields, orderBy: { name: "asc" } });
    return Response.json({ items });
  });
}

export function POST(request: Request) {
  return userApi(async () => {
    const input = vendorInput.parse(await request.json());
    const vendor = await prisma.vendor.create({ data: input, select: vendorFields });
    return Response.json(vendor, { status: 201 });
  }, "ADMIN");
}
