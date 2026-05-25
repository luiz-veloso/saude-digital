import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const sql = neon(process.env.DATABASE_URL!);
    const records = await sql`
      SELECT * FROM health_records 
      ORDER BY created_at DESC
    `;
    return NextResponse.json(records);
  } catch (error) {
    console.error("[v0] Error fetching health records:", error);
    return NextResponse.json(
      { error: "Falha ao buscar registros" },
      { status: 500 }
    );
  }
}
