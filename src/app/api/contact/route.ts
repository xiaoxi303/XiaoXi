import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const fallbackContact = {
  email: "aero@example.com",
  wechat: "aero_motion_design",
  resumeUrl: "/resume.pdf"
};

// GET /api/contact - Retrieves global settings configuration
export async function GET() {
  try {
    let settings = null;
    try {
      settings = await prisma.globalSettings.findUnique({
        where: { id: "singleton" }
      });
    } catch (dbError) {
      console.warn("Database GlobalSettings query failed. Falling back to mock data.", dbError);
    }
    
    return NextResponse.json(settings || fallbackContact);
  } catch (error: any) {
    return NextResponse.json({ error: "Failed to query settings: " + error.message }, { status: 500 });
  }
}

// POST /api/contact - Upserts global settings singleton
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, wechat, resumeUrl } = body;

    let updatedSettings;
    try {
      // Execute upsert utilizing the singleton 'id' key
      updatedSettings = await prisma.globalSettings.upsert({
        where: { id: "singleton" },
        update: {
          email: email !== undefined ? email : undefined,
          wechat: wechat !== undefined ? wechat : undefined,
          resumeUrl: resumeUrl !== undefined ? resumeUrl : undefined
        },
        create: {
          id: "singleton",
          email: email || fallbackContact.email,
          wechat: wechat || fallbackContact.wechat,
          resumeUrl: resumeUrl || fallbackContact.resumeUrl
        }
      });
    } catch (dbError: any) {
      console.error("Prisma GlobalSettings upsert failed:", dbError);
      return NextResponse.json({ 
        error: "Database write error. Check if your tables are migrated: " + dbError.message 
      }, { status: 503 });
    }

    return NextResponse.json(updatedSettings);
  } catch (error: any) {
    return NextResponse.json({ error: "Server error: " + error.message }, { status: 500 });
  }
}
