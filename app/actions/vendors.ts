"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { currentUser } from "@/lib/access";
import { prisma } from "@/lib/prisma";
import { objectId, vendorInput } from "@/lib/validation";

export type VendorFormState = { error?: string; success?: string };

export async function changeVendor(
  operation: "create" | "edit" | "delete",
  id: string,
  _previous: VendorFormState,
  form: FormData,
): Promise<VendorFormState> {
  const user = await currentUser();
  if (!user) return { error: "Sign in to manage the directory." };
  if (user.role !== "ADMIN") return { error: "Administrator access is required." };

  try {
    if (operation === "delete") {
      await prisma.vendor.delete({ where: { id: objectId.parse(id) } });
    } else {
      const result = vendorInput.safeParse(Object.fromEntries(form));
      if (!result.success) return { error: result.error.issues[0].message };

      if (operation === "create") {
        await prisma.vendor.create({ data: result.data });
      } else if (operation === "edit") {
        await prisma.vendor.update({ where: { id: objectId.parse(id) }, data: result.data });
      } else {
        return { error: "Unknown vendor operation." };
      }
    }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: "A vendor with that name already exists." };
    }
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return { error: "Vendor not found." };
    }
    console.error("Vendor update failed", error);
    return { error: "The vendor could not be saved. Check the details and try again." };
  }

  revalidatePath("/admin");
  revalidatePath("/vendors");
  return { success: operation === "delete" ? "Vendor deleted." : "Vendor saved." };
}
