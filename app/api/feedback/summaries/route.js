import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";
import { generateFeedbackSummary } from "@/lib/ai";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const cycleId = searchParams.get("cycleId");
  const subjectUserId = searchParams.get("subjectUserId");

  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });
  const user = await db.user.findUnique({ where: { clerkUserId: userId } });
  if (!user) return new Response("Unauthorized", { status: 401 });

  // Employee can view their own; HR can view any
  const cycle = await db.feedbackCycle.findUnique({ where: { id: cycleId } });
  if (!cycle) return new Response("Not found", { status: 404 });

  const isSelf = subjectUserId === user.id;
  const isHr = user.role === "HR_ADMIN";
  if (!isSelf && !isHr) return new Response("Forbidden", { status: 403 });

  const requests = await db.feedbackRequest.findMany({
    where: { cycleId, subjectUserId },
    include: { responses: true },
  });

  const responses = requests.flatMap((r) => r.responses || []);
  const inputs = responses.map((r) => ({ content: r.content }));
  const summary = await generateFeedbackSummary(inputs, { isAnonymous: cycle.isAnonymous });

  // Persist summary
  const saved = await db.feedbackSummary.upsert({
    where: { cycleId_subjectUserId: { cycleId, subjectUserId } },
    update: {
      strengths: summary.strengths.join("\n"),
      improvements: summary.improvements.join("\n"),
      reviewerCount: summary.reviewerCount,
    },
    create: {
      cycleId,
      subjectUserId,
      strengths: summary.strengths.join("\n"),
      improvements: summary.improvements.join("\n"),
      reviewerCount: summary.reviewerCount,
    },
  });

  // Respect anonymity: do not return identities
  return Response.json({
    strengths: summary.strengths,
    improvements: summary.improvements,
    sentiment: summary.sentiment,
    themes: summary.themes,
    reviewerCount: saved.reviewerCount,
  });
}

