import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../db";
import { links } from "../../../db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await context.params;

    // 1) Fetch matching link
    const result = await db
      .select()
      .from(links)
      .where(eq(links.code, code))
      .limit(1);

    if (result.length === 0) {
      return NextResponse.json(
        { error: "Short link not found" },
        { status: 404 }
      );
    }

    const link = result[0];

    // 2) Update click count + lastClicked
    await db
      .update(links)
      .set({
        clicks: (link.clicks ?? 0) + 1,
        lastClicked: new Date().toISOString(),
      })
      .where(eq(links.code, code));

    // 3) Redirect to long URL
    return NextResponse.redirect(link.targetUrl, { status: 302 });
  } catch (error) {
    console.error("REDIRECT ERROR:", error);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
