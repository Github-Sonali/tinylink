import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../../../db";
import { links } from "../../../../../db/schema";
import { eq } from "drizzle-orm";

// -----------------------------
// GET /api/links/:code
// -----------------------------
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await context.params; // 👈 FIX HERE

    const result = await db
      .select()
      .from(links)
      .where(eq(links.code, code))
      .limit(1);

    if (result.length === 0) {
      return NextResponse.json(
        { error: "Link not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(result[0], { status: 200 });
  } catch (error) {
    console.error("Stats API Error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// -----------------------------
// DELETE /api/links/:code
// -----------------------------
export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await context.params; // 👈 FIX HERE

    const existing = await db
      .select()
      .from(links)
      .where(eq(links.code, code))
      .limit(1);

    if (existing.length === 0) {
      return NextResponse.json(
        { error: "Link not found" },
        { status: 404 }
      );
    }

    await db.delete(links).where(eq(links.code, code));

    return NextResponse.json(
      { message: "Link deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE Error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
