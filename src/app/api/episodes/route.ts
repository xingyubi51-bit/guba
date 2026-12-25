import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { episodes } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const body = await request.json();

    const title = String(body.title ?? "").trim();
    if (!title) {
      return NextResponse.json(
        { error: "分集标题不能为空" },
        { status: 400 }
      );
    }

    const [{ maxNum }] = await db
      .select({
        maxNum: sql<number>`coalesce(max(${episodes.episodeNumber}), 0)::int`,
      })
      .from(episodes);

    const episodeNumber =
      Number.isInteger(Number(body.episodeNumber)) && Number(body.episodeNumber) > 0
        ? Number(body.episodeNumber)
        : maxNum + 1;

    const seasonNumber =
      Number.isInteger(Number(body.seasonNumber)) && Number(body.seasonNumber) > 0
        ? Number(body.seasonNumber)
        : 1;

    const [created] = await db
      .insert(episodes)
      .values({
        seasonNumber,
        episodeNumber,
        seasonTitle:
          String(body.seasonTitle ?? "").trim() || "第一季：被距离与封锁遮蔽的岛屿",
        title,
        subtitle: String(body.subtitle ?? "").trim(),
        status: String(body.status ?? "planning"),
        targetDuration:
          String(body.targetDuration ?? "").trim() || "20–25 分钟",
        keyTakeaway: String(body.keyTakeaway ?? "").trim(),
        openingHook: String(body.openingHook ?? "").trim(),
        narrativeArc: String(body.narrativeArc ?? "").trim(),
        bRollIdeas: String(body.bRollIdeas ?? "").trim(),
        cliffhanger: String(body.cliffhanger ?? "").trim(),
      })
      .returning();

    return NextResponse.json(
      { episode: { ...created, items: [] } },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/episodes error:", error);
    return NextResponse.json(
      { error: "创建分集失败" },
      { status: 500 }
    );
  }
}
