import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { glossaryTerms } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const body = await request.json();

    const term = String(body.term ?? "").trim();
    const literal = String(body.literal ?? "").trim();
    const explanation = String(body.explanation ?? "").trim();

    if (!term || !literal || !explanation) {
      return NextResponse.json(
        { error: "西语词条、直译和解释均为必填" },
        { status: 400 }
      );
    }

    const [{ maxSort }] = await db
      .select({
        maxSort: sql<number>`coalesce(max(${glossaryTerms.sortOrder}), 0)::int`,
      })
      .from(glossaryTerms);

    const [created] = await db
      .insert(glossaryTerms)
      .values({
        term,
        literal,
        explanation,
        source: String(body.source ?? "").trim() || "创作者词典补充",
        categoryTag: String(body.categoryTag ?? "").trim() || "街头日常",
        sortOrder: maxSort + 1,
      })
      .returning();

    return NextResponse.json({ entry: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/glossary error:", error);
    return NextResponse.json(
      { error: "创建词条失败" },
      { status: 500 }
    );
  }
}
