import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// POST /api/admin/upload - Accepts files (PDF, MP4, JPEG, etc.) and uploads them
export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    
    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // =========================================================
    // 🚨 CLOUD OBJECT STORAGE INTEGRATION (Aliyun OSS / Supabase / AWS S3)
    // Uncomment this block and install the client SDK to activate cloud uploads:
    //
    // import OSS from "ali-oss";
    // const client = new OSS({
    //   region: process.env.OSS_REGION,
    //   accessKeyId: process.env.OSS_ACCESS_KEY_ID,
    //   accessKeySecret: process.env.OSS_ACCESS_KEY_SECRET,
    //   bucket: process.env.OSS_BUCKET,
    // });
    //
    // const cloudPath = `portfolio/${Date.now()}-${file.name}`;
    // const result = await client.put(cloudPath, buffer);
    // return NextResponse.json({ url: result.url, success: true });
    // =========================================================

    // Local Development Fallback: write to public/uploads/
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Clean special characters and prepend timestamp to prevent name collisions
    const cleanFileName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const uniqueFileName = `${Date.now()}-${cleanFileName}`;
    const filePath = path.join(uploadDir, uniqueFileName);

    fs.writeFileSync(filePath, buffer);

    const fileUrl = `/uploads/${uniqueFileName}`;
    return NextResponse.json({ url: fileUrl, success: true });
  } catch (error: any) {
    console.error("Asset upload error:", error);
    return NextResponse.json({ error: "Asset upload failed: " + error.message }, { status: 500 });
  }
}
