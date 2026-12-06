import { api, apiError } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { vendorFields } from "@/lib/records";
import { objectId } from "@/lib/validation";

export function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  return api(async () => {
    const id = objectId.parse((await params).id);
    const vendor = await prisma.vendor.findUnique({ where: { id }, select: vendorFields });
    if (!vendor) return apiError("Vendor not found.", 404);
    return Response.json(vendor);
  });
}
