import { NextResponse } from "next/server";
import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { episodeItems } from "@/db/schema";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string; linkId: string }> }
) {
  try {
    const { id, linkId } = await params;
    const episodeId = Number(id);
    const targetLinkId = Number(linkId);
    if (!Number.isInteger(episodeId) || !Number.isInteger(targetLinkId)) {
      return NextResponse.json({ error: "Invalid ids" }, { status: 400 });
    }

    const body = await request.json();

    if (body.direction === "up" || body.direction === "down") {
      const list = await db
        .select()
        .from(episodeItems)
        .where(eq(episodeItems.episodeId, episodeId))
        .orderBy(asc(episodeItems.position), asc(episodeItems.id));

      const idx = list.findIndex((item) => item.id === targetLinkId);
      if (idx === -1) {
        return NextResponse.json({ error: "Link not found" }, { status: 404 });
      }

      const swapIdx = body.direction === "up" ? idx - 1 : idx + 1;
      if (swapIdx >= 0 && swapIdx < list.length) {
        const current = list[idx];
        const neighbor = list[swapIdx];
        await Promise.all([
          db
            .update(episodeItems)
            .set({ position: neighbor.position })
            .where(eq(episodeItems.id, current.id)),
          db
            .update(episodeItems)
            .set({ position: current.position })
            .where(eq(episodeItems.id, neighbor.id)),
        ]);
      }

      const refreshed = await db
        .select()
        .from(episodeItems)
        .where(eq(episodeItems.episodeId, episodeId))
        .orderBy(asc(episodeItems.position), asc(episodeItems.id));

      return NextResponse.json({ items: refreshed });
    }

    const updates: Record<string, unknown> = {};
    if (typeof body.segmentRole === "string" && body.segmentRole.trim()) {
      updates.segmentRole = body.segmentRole.trim();
    }
    if (typeof body.angleNote === "string") {
      updates.angleNote = body.angleNote;
    }

    const [updated] = await db
      .update(episodeItems)
      .set(updates)
      .where(
        and(
          eq(episodeItems.id, targetLinkId),
          eq(episodeItems.episodeId, episodeId)
        )
      )
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Link not found" }, { status: 404 });
    }

    return NextResponse.json({ link: updated });
  } catch (error) {
    console.error("PATCH /api/episodes/[id]/items/[linkId] error:", error);
    return NextResponse.json(
      { error: "Failed to update episode item" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string; linkId: string }> }
) {
  try {
    const { id, linkId } = await params;
    const episodeId = Number(id);
    const targetLinkId = Number(linkId);
    if (!Number.isInteger(episodeId) || !Number.isInteger(targetLinkId)) {
      return NextResponse.json({ error: "Invalid ids" }, { status: 400 });
    }

    const [deleted] = await db
      .delete(episodeItems)
      .where(
        and(
          eq(episodeItems.id, targetLinkId),
          eq(episodeItems.episodeId, episodeId)
        )
      )
      .returning({ id: episodeItems.id });

    if (!deleted) {
      return NextResponse.json({ error: "Link not found" }, { status: 404 });
    }

    return NextResponse.json({ deletedId: deleted.id });
  } catch (error) {
    console.error("DELETE /api/episodes/[id]/items/[linkId] error:", error);
    return NextResponse.json(
      { error: "Failed to remove item from episode" },
      { status: 500 }
    );
  }
}
