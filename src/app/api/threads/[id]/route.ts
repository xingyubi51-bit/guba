import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { narrativeThreads } from "@/db/schema";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const threadId = Number(id);
    if (!Number.isInteger(threadId)) {
      return NextResponse.json({ error: "Invalid thread id" }, { status: 400 });
    }

    const body = await request.json();
    const updates: Record<string, unknown> = {
      updatedAt: new Date(),
    };

    if (typeof body.creatorNote === "string")
      updates.creatorNote = body.creatorNote;
    if (typeof body.title === "string" && body.title.trim())
      updates.title = body.title.trim();
    if (typeof body.coreQuestion === "string" && body.coreQuestion.trim())
      updates.coreQuestion = body.coreQuestion.trim();
    if (Array.isArray(body.keyMilestones))
      updates.keyMilestones = body.keyMilestones;

    const [updated] = await db
      .update(narrativeThreads)
      .set(updates)
      .where(eq(narrativeThreads.id, threadId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Thread not found" }, { status: 404 });
    }

    return NextResponse.json({ thread: updated });
  } catch (error) {
    console.error("PATCH /api/threads/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update thread" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const threadId = Number(id);
    if (!Number.isInteger(threadId)) {
      return NextResponse.json({ error: "Invalid thread id" }, { status: 400 });
    }

    const [deleted] = await db
      .delete(narrativeThreads)
      .where(eq(narrativeThreads.id, threadId))
      .returning({ id: narrativeThreads.id });

    if (!deleted) {
      return NextResponse.json({ error: "Thread not found" }, { status: 404 });
    }

    return NextResponse.json({ deletedId: deleted.id });
  } catch (error) {
    console.error("DELETE /api/threads/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete thread" },
      { status: 500 }
    );
  }
}
