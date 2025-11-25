import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { projects, blogPosts, contactSubmissions } from "@/lib/db/schema";
import { sql } from "drizzle-orm";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [projectCount] = await db.select({ count: sql<number>`count(*)` }).from(projects);
    const [blogCount] = await db.select({ count: sql<number>`count(*)` }).from(blogPosts);
    const [messageCount] = await db.select({ count: sql<number>`count(*)` }).from(contactSubmissions);

    return NextResponse.json({
      projects: Number(projectCount.count),
      blogPosts: Number(blogCount.count),
      messages: Number(messageCount.count),
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
