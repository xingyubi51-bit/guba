import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { checklistItems } from "@/db/schema";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const itemId = Number(id);
    if (!Number.isInteger(itemId)) {
      return NextResponse.json({ error: "Invalid item id" }, { status: 400 });
    }

    const body = await request.json();
    const updates: Record<string, unknown> = {
      updatedAt: new Date(),
    };

    if (typeof body.isChecked === "boolean") updates.isChecked = body.isChecked;
    if (typeof body.isStarred === "boolean") updates.isStarred = body.isStarred;
    if (typeof body.creatorNote === "string")
      updates.creatorNote = body.creatorNote;
    if (typeof body.yearLabel === "string" && body.yearLabel.trim())
      updates.yearLabel = body.yearLabel.trim();
    if (typeof body.era === "string" && body.era.trim())
      updates.era = body.era.trim();
    if (typeof body.category === "string" && body.category.trim())
      updates.category = body.category.trim();
    if (typeof body.title === "string" && body.title.trim())
      updates.title = body.title.trim();
    if (body.spanishTerm !== undefined) {
      updates.spanishTerm =
        typeof body.spanishTerm === "string" && body.spanishTerm.trim()
          ? body.spanishTerm.trim()
          : null;
    }
    if (typeof body.audienceHook === "string" && body.audienceHook.trim())
      updates.audienceHook = body.audienceHook.trim();
    if (typeof body.summary === "string" && body.summary.trim())
      updates.summary = body.summary.trim();
    if (Array.isArray(body.details))
      updates.details = body.details
        .map((d: unknown) => String(d).trim())
        .filter(Boolean);
    if (body.perspectives !== undefined) {
      updates.perspectives =
        typeof body.perspectives === "string" && body.perspectives.trim()
          ? body.perspectives.trim()
          : null;
    }
    if (Array.isArray(body.tags))
      updates.tags = body.tags
        .map((t: unknown) => String(t).trim())
        .filter(Boolean);
    if (Array.isArray(body.sources)) updates.sources = body.sources;

    const [updated] = await db
      .update(checklistItems)
      .set(updates)
      .where(eq(checklistItems.id, itemId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    return NextResponse.json({ item: updated });
  } catch (error) {
    console.error("PATCH /api/items/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update item" },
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
    const itemId = Number(id);
    if (!Number.isInteger(itemId)) {
      return NextResponse.json({ error: "Invalid item id" }, { status: 400 });
    }

    const [deleted] = await db
      .delete(checklistItems)
      .where(eq(checklistItems.id, itemId))
      .returning({ id: checklistItems.id });

    if (!deleted) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    return NextResponse.json({ deletedId: deleted.id });
  } catch (error) {
    console.error("DELETE /api/items/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete item" },
      { status: 500 }
    );
  }
}
