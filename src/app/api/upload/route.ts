import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// POST /api/upload - Accepts PDF uploads and saves them locally in public/resume.pdf
export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // Read raw buffer from the file
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Save under public/ as resume.pdf
    const filename = "resume.pdf";
    const uploadDir = path.join(process.cwd(), "public");

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const filePath = path.join(uploadDir, filename);
    fs.writeFileSync(filePath, buffer);

    const fileUrl = `/${filename}`;
    return NextResponse.json({ url: fileUrl, success: true });
  } catch (error: any) {
    console.error("Resume file upload error:", error);
    return NextResponse.json({ error: "Upload failed: " + error.message }, { status: 500 });
  }
}
