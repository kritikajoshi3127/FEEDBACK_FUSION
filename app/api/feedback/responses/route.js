import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";
import { canRespondToRequest } from "@/lib/rbac";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const requestId = searchParams.get("requestId");
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });
  const user = await db.user.findUnique({ where: { clerkUserId: userId } });
  if (!user) return new Response("Unauthorized", { status: 401 });

  const where = requestId ? { requestId } : { responderId: user.id };
  const responses = await db.feedbackResponse.findMany({ where, orderBy: { createdAt: "desc" } });
  return Response.json(responses);
}

export async function POST(req) {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });
  const user = await db.user.findUnique({ where: { clerkUserId: userId } });
  if (!user) return new Response("Unauthorized", { status: 401 });
  if (!canRespondToRequest(user)) return new Response("Forbidden", { status: 403 });

  const body = await req.json();
  const { requestId, content } = body || {};

  const created = await db.feedbackResponse.create({
    data: {
      requestId,
      responderId: user.id,
      content,
    },
  });
  return Response.json(created, { status: 201 });
}

