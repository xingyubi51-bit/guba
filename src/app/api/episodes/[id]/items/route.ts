import { NextResponse } from "next/server";
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { episodeItems } from "@/db/schema";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const episodeId = Number(id);
    if (!Number.isInteger(episodeId)) {
      return NextResponse.json({ error: "Invalid episode id" }, { status: 400 });
    }

    const body = await request.json();
    const checklistItemId = Number(body.checklistItemId);
    if (!Number.isInteger(checklistItemId)) {
      return NextResponse.json(
        { error: "Invalid checklistItemId" },
        { status: 400 }
      );
    }

    const existing = await db
      .select()
      .from(episodeItems)
      .where(
        and(
          eq(episodeItems.episodeId, episodeId),
          eq(episodeItems.checklistItemId, checklistItemId)
        )
      )
      .limit(1);

    if (existing.length > 0) {
      return NextResponse.json({ link: existing[0], alreadyExists: true });
    }

    const [{ maxPos }] = await db
      .select({
        maxPos: sql<number>`coalesce(max(${episodeItems.position}), 0)::int`,
      })
      .from(episodeItems)
      .where(eq(episodeItems.episodeId, episodeId));

    const [created] = await db
      .insert(episodeItems)
      .values({
        episodeId,
        checklistItemId,
        position: maxPos + 1,
        segmentRole: String(body.segmentRole ?? "").trim() || "主线叙事",
        angleNote: String(body.angleNote ?? "").trim(),
      })
      .returning();

    return NextResponse.json({ link: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/episodes/[id]/items error:", error);
    return NextResponse.json(
      { error: "Failed to add item to episode" },
      { status: 500 }
    );
  }
}
