import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Fallback in-memory list if database tables aren't setup yet
const fallbackSkills = [
  { id: "1", name: "After Effects", category: "software", order: 1 },
  { id: "2", name: "Cinema 4D", category: "software", order: 2 },
  { id: "3", name: "Framer Motion", category: "skill", order: 3 },
  { id: "4", name: "Unreal Engine 5", category: "software", order: 4 },
  { id: "5", name: "ChatGPT / AI Prompts", category: "skill", order: 5 }
];

// GET /api/skills - Queries skill tags sorted by weight order
export async function GET() {
  try {
    let skillTags = [];
    try {
      skillTags = await prisma.skillTag.findMany({
        orderBy: {
          order: "asc"
        }
      });
    } catch (dbError) {
      console.warn("Database SkillTag query failed. Falling back to mock data.", dbError);
      skillTags = fallbackSkills;
    }
    return NextResponse.json(skillTags);
  } catch (error: any) {
    return NextResponse.json({ error: "Failed to query skills: " + error.message }, { status: 500 });
  }
}

// POST /api/skills - Creates a new skill tag
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, category, order } = body;

    if (!name || !category) {
      return NextResponse.json({ error: "Missing required fields: name or category" }, { status: 400 });
    }

    let createdTag;
    try {
      createdTag = await prisma.skillTag.create({
        data: {
          name,
          category,
          order: Number(order) || 0
        }
      });
    } catch (dbError: any) {
      console.error("Prisma SkillTag create failed:", dbError);
      return NextResponse.json({ 
        error: "Database write error. Check migrations: " + dbError.message 
      }, { status: 503 });
    }

    return NextResponse.json(createdTag, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: "Server error: " + error.message }, { status: 500 });
  }
}

// DELETE /api/skills?id=[id] - Deletes a skill tag
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing skill tag ID" }, { status: 400 });
    }

    try {
      await prisma.skillTag.delete({
        where: { id }
      });
    } catch (dbError: any) {
      console.error("Prisma SkillTag delete failed:", dbError);
      return NextResponse.json({ 
        error: "Database delete error: " + dbError.message 
      }, { status: 503 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: "Server error: " + error.message }, { status: 500 });
  }
}
