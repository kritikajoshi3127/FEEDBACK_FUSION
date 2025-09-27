import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";
import { canRequestFeedback } from "@/lib/rbac";

export async function GET() {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });
  const user = await db.user.findUnique({ where: { clerkUserId: userId } });
  if (!user) return new Response("Unauthorized", { status: 401 });

  const myRequests = await db.feedbackRequest.findMany({
    where: { requesterId: user.id },
    orderBy: { createdAt: "desc" },
  });
  return Response.json(myRequests);
}

export async function POST(req) {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });
  const user = await db.user.findUnique({ where: { clerkUserId: userId } });
  if (!user) return new Response("Unauthorized", { status: 401 });
  if (!canRequestFeedback(user)) return new Response("Forbidden", { status: 403 });

  const body = await req.json();
  const { cycleId, subjectUserId, isAnonymous = true } = body || {};

  const created = await db.feedbackRequest.create({
    data: {
      cycleId,
      requesterId: user.id,
      subjectUserId,
      isAnonymous,
    },
  });
  return Response.json(created, { status: 201 });
}

