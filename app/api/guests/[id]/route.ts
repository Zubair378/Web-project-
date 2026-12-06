import { Prisma } from "@prisma/client";
import { apiError, userApi } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { guestFields } from "@/lib/records";
import { guestUpdateInput, objectId } from "@/lib/validation";

type Context = { params: Promise<{ id: string }> };

export function GET(_request: Request, { params }: Context) {
  return userApi(async (user) => {
    const id = objectId.parse((await params).id);
    const guest = await prisma.guest.findUnique({
      where: { id, ownerId: user.id },
      select: guestFields,
    });
    if (!guest) return apiError("Guest not found.", 404);
    return Response.json(guest);
  });
}

export function PATCH(request: Request, { params }: Context) {
  return userApi(async (user) => {
    const id = objectId.parse((await params).id);
    const input = guestUpdateInput.parse(await request.json());

    try {
      const guest = await prisma.guest.update({
        where: { id, ownerId: user.id },
        data: input,
        select: guestFields,
      });
      return Response.json(guest);
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
        return apiError("Guest not found.", 404);
      }
      throw error;
    }
  });
}

export function DELETE(_request: Request, { params }: Context) {
  return userApi(async (user) => {
    const id = objectId.parse((await params).id);
    const deletion = await prisma.guest.deleteMany({ where: { id, ownerId: user.id } });
    if (!deletion.count) return apiError("Guest not found.", 404);
    return Response.json({ deleted: true });
  });
}
