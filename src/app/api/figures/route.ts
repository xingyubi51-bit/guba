import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { figures } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const body = await request.json();

    const name = String(body.name ?? "").trim();
    const tagline = String(body.tagline ?? "").trim();
    const bioSummary = String(body.bioSummary ?? "").trim();
    const dramaticContrast = String(body.dramaticContrast ?? "").trim();

    if (!name || !tagline || !bioSummary) {
      return NextResponse.json(
        { error: "人物名称、一句话定位和简介为必填项" },
        { status: 400 }
      );
    }

    const [{ maxSort }] = await db
      .select({
        maxSort: sql<number>`coalesce(max(${figures.sortOrder}), 0)::int`,
      })
      .from(figures);

    const debutEpisodeNumber =
      body.debutEpisodeNumber !== undefined &&
      body.debutEpisodeNumber !== null &&
      body.debutEpisodeNumber !== "" &&
      Number.isInteger(Number(body.debutEpisodeNumber))
        ? Number(body.debutEpisodeNumber)
        : null;

    const [created] = await db
      .insert(figures)
      .values({
        name,
        spanishName:
          typeof body.spanishName === "string" && body.spanishName.trim()
            ? body.spanishName.trim()
            : null,
        roleTag: String(body.roleTag ?? "当代民间群像").trim(),
        lifespan: String(body.lifespan ?? "").trim() || "当代切片",
        era: String(body.era ?? "2021-2026").trim(),
        debutEpisodeNumber,
        tagline,
        bioSummary,
        dramaticContrast: dramaticContrast || tagline,
        famousQuote:
          typeof body.famousQuote === "string" && body.famousQuote.trim()
            ? body.famousQuote.trim()
            : null,
        sources: Array.isArray(body.sources)
          ? body.sources
          : [
              {
                name: String(body.sourceName ?? "").trim() || "创作者人物田野笔记",
                note: "手动补充人物档案",
              },
            ],
        isStarred: Boolean(body.isStarred),
        creatorNote: String(body.creatorNote ?? "").trim(),
        isCustom: true,
        sortOrder: maxSort + 1,
      })
      .returning();

    return NextResponse.json({ figure: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/figures error:", error);
    return NextResponse.json(
      { error: "创建人物档案失败" },
      { status: 500 }
    );
  }
}
