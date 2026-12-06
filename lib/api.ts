import { Prisma } from "@prisma/client";
import { ZodError } from "zod";
import { currentUser } from "@/lib/access";

export function apiError(error: string, status: number) {
  return Response.json({ error }, { status });
}

export async function api(run: () => Promise<Response>) {
  try {
    return await run();
  } catch (error) {
    if (error instanceof ZodError) return apiError(error.issues[0].message, 400);
    if (error instanceof SyntaxError) return apiError("Send a valid JSON body.", 400);
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return apiError("A record with those details already exists.", 400);
    }

    console.error("API request failed", error);
    return apiError("Something went wrong. Try again shortly.", 500);
  }
}

export async function userApi(
  run: (user: NonNullable<Awaited<ReturnType<typeof currentUser>>>) => Promise<Response>,
  role?: "ADMIN",
) {
  return api(async () => {
    const user = await currentUser();
    if (!user) return apiError("Sign in to continue.", 401);
    if (role && role !== user.role) return apiError("Administrator access is required.", 403);
    return run(user);
  });
}
