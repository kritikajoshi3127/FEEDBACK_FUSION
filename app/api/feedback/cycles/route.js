import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";
import { canLaunchCycle } from "@/lib/rbac";

export async function GET() {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  const user = await db.user.findUnique({ where: { clerkUserId: userId } });
  if (!user) return new Response("Unauthorized", { status: 401 });
  if (!canLaunchCycle(user)) return new Response("Forbidden", { status: 403 });

  const cycles = await db.feedbackCycle.findMany({ orderBy: { createdAt: "desc" } });
  return Response.json(cycles);
}

export async function POST(req) {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });
  const user = await db.user.findUnique({ where: { clerkUserId: userId } });
  if (!user) return new Response("Unauthorized", { status: 401 });
  if (!canLaunchCycle(user)) return new Response("Forbidden", { status: 403 });

  const body = await req.json();
  const { name, description, isAnonymous = true, startsAt, endsAt } = body || {};

  const created = await db.feedbackCycle.create({
    data: {
      name,
      description,
      isAnonymous,
      startsAt: new Date(startsAt),
      endsAt: new Date(endsAt),
      ownerId: user.id,
    },
  });
  return Response.json(created, { status: 201 });
}

