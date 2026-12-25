import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { episodes } from "@/db/schema";

export async function PATCH(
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
    const updates: Record<string, unknown> = {
      updatedAt: new Date(),
    };

    if (
      body.seasonNumber !== undefined &&
      Number.isInteger(Number(body.seasonNumber)) &&
      Number(body.seasonNumber) > 0
    ) {
      updates.seasonNumber = Number(body.seasonNumber);
    }
    if (
      body.episodeNumber !== undefined &&
      Number.isInteger(Number(body.episodeNumber)) &&
      Number(body.episodeNumber) > 0
    ) {
      updates.episodeNumber = Number(body.episodeNumber);
    }
    if (typeof body.seasonTitle === "string")
      updates.seasonTitle = body.seasonTitle.trim();
    if (typeof body.title === "string" && body.title.trim())
      updates.title = body.title.trim();
    if (typeof body.subtitle === "string")
      updates.subtitle = body.subtitle.trim();
    if (typeof body.status === "string") updates.status = body.status.trim();
    if (typeof body.targetDuration === "string")
      updates.targetDuration = body.targetDuration.trim();
    if (typeof body.keyTakeaway === "string")
      updates.keyTakeaway = body.keyTakeaway;
    if (typeof body.openingHook === "string")
      updates.openingHook = body.openingHook;
    if (typeof body.narrativeArc === "string")
      updates.narrativeArc = body.narrativeArc;
    if (typeof body.bRollIdeas === "string")
      updates.bRollIdeas = body.bRollIdeas;
    if (typeof body.cliffhanger === "string")
      updates.cliffhanger = body.cliffhanger;

    const [updated] = await db
      .update(episodes)
      .set(updates)
      .where(eq(episodes.id, episodeId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Episode not found" }, { status: 404 });
    }

    return NextResponse.json({ episode: updated });
  } catch (error) {
    console.error("PATCH /api/episodes/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update episode" },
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
    const episodeId = Number(id);
    if (!Number.isInteger(episodeId)) {
      return NextResponse.json({ error: "Invalid episode id" }, { status: 400 });
    }

    const [deleted] = await db
      .delete(episodes)
      .where(eq(episodes.id, episodeId))
      .returning({ id: episodes.id });

    if (!deleted) {
      return NextResponse.json({ error: "Episode not found" }, { status: 404 });
    }

    return NextResponse.json({ deletedId: deleted.id });
  } catch (error) {
    console.error("DELETE /api/episodes/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete episode" },
      { status: 500 }
    );
  }
}
