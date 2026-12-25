import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { glossaryTerms } from "@/db/schema";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const termId = Number(id);
    if (!Number.isInteger(termId)) {
      return NextResponse.json({ error: "Invalid glossary id" }, { status: 400 });
    }

    const [deleted] = await db
      .delete(glossaryTerms)
      .where(eq(glossaryTerms.id, termId))
      .returning({ id: glossaryTerms.id });

    if (!deleted) {
      return NextResponse.json({ error: "Glossary term not found" }, { status: 404 });
    }

    return NextResponse.json({ deletedId: deleted.id });
  } catch (error) {
    console.error("DELETE /api/glossary/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete glossary term" },
      { status: 500 }
    );
  }
}
