import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../../db";
import { links } from "../../../../db/schema";
import { eq } from "drizzle-orm";

// Generate random 6-character short code
function generateCode() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

// -----------------------------
// POST /api/links -> Create link
// -----------------------------
export async function POST(req: NextRequest) {
  try {
    const { targetUrl, customCode } = await req.json();

    // 1️⃣ Validate URL format
    try {
      new URL(targetUrl);
    } catch {
      return NextResponse.json(
        { error: "Invalid URL format" },
        { status: 400 }
      );
    }

    // 2️⃣ Choose code: custom if provided, else generate random
    const shortCode =
      customCode && customCode.length > 0 ? customCode : generateCode();

    // 3️⃣ Check if code already exists
    const existing = await db
      .select()
      .from(links)
      .where(eq(links.code, shortCode))
      .limit(1);

    if (existing.length > 0) {
      return NextResponse.json(
        { error: "Short code already exists" },
        { status: 409 }
      );
    }

    // 4️⃣ Insert into database
    await db.insert(links).values({
      code: shortCode,
      targetUrl,
    });

    // 5️⃣ Return response
    return NextResponse.json(
      {
        message: "Short link created",
        code: shortCode,
        shortUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/${shortCode}`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST Error:", error);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}

// -----------------------------
// GET /api/links -> Fetch all links
// -----------------------------
export async function GET() {
  try {
    const allLinks = await db.select().from(links);
    return NextResponse.json(allLinks, { status: 200 });
  } catch (error) {
    console.error("GET Error:", error);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
