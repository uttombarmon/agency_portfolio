import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    // In a real app, you might want to filter by 'published' status for public API
    // For now, we return all projects
    const allProjects = await db.select().from(projects).orderBy(desc(projects.createdAt));
    return NextResponse.json(allProjects);
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    
    // Basic validation
    if (!body.title || !body.slug || !body.category) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const newProject = await db.insert(projects).values({
      title: body.title,
      slug: body.slug,
      description: body.description,
      category: body.category,
      client: body.client,
      industry: body.industry,
      technologies: body.technologies || [],
      images: body.images || [],
      featured: body.featured || false,
      publishedAt: body.publishedAt ? new Date(body.publishedAt) : null,
    }).returning();

    return NextResponse.json(newProject[0], { status: 201 });
  } catch (error) {
    console.error("Error creating project:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
