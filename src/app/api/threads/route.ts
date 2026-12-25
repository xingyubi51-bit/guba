import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { narrativeThreads } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const body = await request.json();

    const title = String(body.title ?? "").trim();
    const coreQuestion = String(body.coreQuestion ?? "").trim();

    if (!title || !coreQuestion) {
      return NextResponse.json(
        { error: "暗线标题与核心问题为必填项" },
        { status: 400 }
      );
    }

    const [{ maxSort }] = await db
      .select({
        maxSort: sql<number>`coalesce(max(${narrativeThreads.sortOrder}), 0)::int`,
      })
      .from(narrativeThreads);

    const nextNum = maxSort + 1;
    const code =
      typeof body.code === "string" && body.code.trim()
        ? body.code.trim()
        : `ARC-${String(nextNum).padStart(2, "0")}`;

    const keyMilestones = Array.isArray(body.keyMilestones)
      ? body.keyMilestones
      : [];

    const [created] = await db
      .insert(narrativeThreads)
      .values({
        code,
        title,
        colorHex: String(body.colorHex ?? "#C44D34").trim(),
        coreQuestion,
        keyMilestones,
        creatorNote: String(body.creatorNote ?? "").trim(),
        sortOrder: nextNum,
      })
      .returning();

    return NextResponse.json({ thread: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/threads error:", error);
    return NextResponse.json(
      { error: "创建跨集暗线失败" },
      { status: 500 }
    );
  }
}
