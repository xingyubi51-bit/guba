import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { figures } from "@/db/schema";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const figureId = Number(id);
    if (!Number.isInteger(figureId)) {
      return NextResponse.json({ error: "Invalid figure id" }, { status: 400 });
    }

    const body = await request.json();
    const updates: Record<string, unknown> = {
      updatedAt: new Date(),
    };

    if (typeof body.isStarred === "boolean") updates.isStarred = body.isStarred;
    if (typeof body.creatorNote === "string")
      updates.creatorNote = body.creatorNote;
    if (typeof body.name === "string" && body.name.trim())
      updates.name = body.name.trim();
    if (body.spanishName !== undefined) {
      updates.spanishName =
        typeof body.spanishName === "string" && body.spanishName.trim()
          ? body.spanishName.trim()
          : null;
    }
    if (typeof body.roleTag === "string" && body.roleTag.trim())
      updates.roleTag = body.roleTag.trim();
    if (typeof body.lifespan === "string")
      updates.lifespan = body.lifespan.trim();
    if (typeof body.era === "string" && body.era.trim())
      updates.era = body.era.trim();
    if (body.debutEpisodeNumber !== undefined) {
      updates.debutEpisodeNumber =
        body.debutEpisodeNumber === null || body.debutEpisodeNumber === ""
          ? null
          : Number(body.debutEpisodeNumber);
    }
    if (typeof body.tagline === "string" && body.tagline.trim())
      updates.tagline = body.tagline.trim();
    if (typeof body.bioSummary === "string" && body.bioSummary.trim())
      updates.bioSummary = body.bioSummary.trim();
    if (typeof body.dramaticContrast === "string" && body.dramaticContrast.trim())
      updates.dramaticContrast = body.dramaticContrast.trim();
    if (body.famousQuote !== undefined) {
      updates.famousQuote =
        typeof body.famousQuote === "string" && body.famousQuote.trim()
          ? body.famousQuote.trim()
          : null;
    }

    const [updated] = await db
      .update(figures)
      .set(updates)
      .where(eq(figures.id, figureId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Figure not found" }, { status: 404 });
    }

    return NextResponse.json({ figure: updated });
  } catch (error) {
    console.error("PATCH /api/figures/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update figure" },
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
    const figureId = Number(id);
    if (!Number.isInteger(figureId)) {
      return NextResponse.json({ error: "Invalid figure id" }, { status: 400 });
    }

    const [deleted] = await db
      .delete(figures)
      .where(eq(figures.id, figureId))
      .returning({ id: figures.id });

    if (!deleted) {
      return NextResponse.json({ error: "Figure not found" }, { status: 404 });
    }

    return NextResponse.json({ deletedId: deleted.id });
  } catch (error) {
    console.error("DELETE /api/figures/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete figure" },
      { status: 500 }
    );
  }
}
