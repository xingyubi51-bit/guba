import { NextResponse } from "next/server";
import { getFullDossierData } from "@/db/seed";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getFullDossierData();
    return NextResponse.json(data);
  } catch (error) {
    console.error("GET /api/dossier error:", error);
    return NextResponse.json(
      { error: "Failed to load dossier data" },
      { status: 500 }
    );
  }
}
