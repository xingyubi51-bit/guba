import { NextResponse } from "next/server";
import { db } from "@/db";
import { checklistItems } from "@/db/schema";

export async function POST() {
  try {
    await db
      .update(checklistItems)
      .set({ isChecked: false, updatedAt: new Date() });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("POST /api/items/reset-checked error:", error);
    return NextResponse.json(
      { error: "Failed to reset checked status" },
      { status: 500 }
    );
  }
}
