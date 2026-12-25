import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { checklistItems } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const body = await request.json();

    const title = String(body.title ?? "").trim();
    const summary = String(body.summary ?? "").trim();
    const audienceHook = String(body.audienceHook ?? "").trim();

    if (!title || !summary) {
      return NextResponse.json(
        { error: "标题和概述为必填项" },
        { status: 400 }
      );
    }

    const [{ maxSort }] = await db
      .select({
        maxSort: sql<number>`coalesce(max(${checklistItems.sortOrder}), 0)::int`,
      })
      .from(checklistItems);

    const nextNum = maxSort + 1;
    const code =
      typeof body.code === "string" && body.code.trim()
        ? body.code.trim()
        : String(nextNum).padStart(2, "0");

    const details = Array.isArray(body.details)
      ? body.details.map((d: unknown) => String(d).trim()).filter(Boolean)
      : typeof body.detailsText === "string"
        ? body.detailsText
            .split("\n")
            .map((d: string) => d.trim())
            .filter(Boolean)
        : [];

    const tags = Array.isArray(body.tags)
      ? body.tags.map((t: unknown) => String(t).trim()).filter(Boolean)
      : typeof body.tagsText === "string"
        ? body.tagsText
            .split(/[,，、\s]+/)
            .map((t: string) => t.trim())
            .filter(Boolean)
        : [];

    const sources = Array.isArray(body.sources)
      ? body.sources
      : typeof body.sourceName === "string" && body.sourceName.trim()
        ? [
            {
              name: body.sourceName.trim(),
              note: String(body.sourceNote ?? "").trim() || "创作者补充信源",
              url:
                typeof body.sourceUrl === "string" && body.sourceUrl.trim()
                  ? body.sourceUrl.trim()
                  : undefined,
            },
          ]
        : [{ name: "创作者田野/文献笔记", note: "手动录入" }];

    const [created] = await db
      .insert(checklistItems)
      .values({
        code,
        yearLabel: String(body.yearLabel ?? "").trim() || "补充档案",
        era: String(body.era ?? "2021-2026"),
        category: String(body.category ?? "daily"),
        title,
        spanishTerm:
          typeof body.spanishTerm === "string" && body.spanishTerm.trim()
            ? body.spanishTerm.trim()
            : null,
        audienceHook: audienceHook || title,
        summary,
        details: details.length > 0 ? details : [summary],
        perspectives:
          typeof body.perspectives === "string" && body.perspectives.trim()
            ? body.perspectives.trim()
            : null,
        sources,
        tags: tags.length > 0 ? tags : ["自定义补充"],
        isChecked: false,
        isStarred: Boolean(body.isStarred),
        creatorNote: String(body.creatorNote ?? "").trim(),
        isCustom: true,
        sortOrder: nextNum,
      })
      .returning();

    return NextResponse.json({ item: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/items error:", error);
    return NextResponse.json(
      { error: "创建条目失败，请检查编码是否重复" },
      { status: 500 }
    );
  }
}
