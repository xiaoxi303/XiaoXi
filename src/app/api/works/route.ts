import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Mock data fallback if database migrations have not been run yet
const fallbackWorks = [
  {
    id: "1",
    title: "Aetherial Neural Synthesis - 数字无机流体",
    type: "AI作品",
    coverUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    description: "利用生成式 AI 神经网络与物理渲染器深度融合，探索数字生命在无机介质中的有机流动与形态演化。",
    videos: [
      { id: "v1-1", label: "Aetherial 主概念流体 (01)", url: "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-loop-41838-large.mp4" },
      { id: "v1-2", label: "神经网络漫反射通道 (02)", url: "https://assets.mixkit.co/videos/preview/mixkit-liquid-bubble-refractions-loop-41984-large.mp4" }
    ],
    tags: ["ComfyUI", "Stable Diffusion", "Midjourney", "Luma Dream Machine"]
  },
  {
    id: "2",
    title: "Chrono Glass - 奢华腕表概念 TVC",
    type: "TVC",
    coverUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop",
    description: "专为高端概念机械表打造的 TVC 宣传片，采用 3D 折射与焦散计算，还原玻璃倒角的物理高光反光。",
    videos: [
      { id: "v2-1", label: "腕表材质焦散光追 (01)", url: "https://assets.mixkit.co/videos/preview/mixkit-rotating-glass-cube-with-colorful-reflections-42352-large.mp4" },
      { id: "v2-2", label: "金属表带物理反射 (02)", url: "https://assets.mixkit.co/videos/preview/mixkit-flow-of-blue-and-purple-liquid-energy-41846-large.mp4" }
    ],
    tags: ["Cinema 4D", "Octane Render", "三维焦散", "卡地亚风格"]
  },
  {
    id: "3",
    title: "CosmoFlow - 粒子引力与流体排斥",
    type: "MG动画",
    coverUrl: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=800&auto=format&fit=crop",
    description: "三维动力学粒子系统 MG 动画，探寻流体在无重力太空中的运动形态与排斥融合物理效果。",
    videos: [
      { id: "v3-1", label: "宇宙流体形态动力学 (01)", url: "https://assets.mixkit.co/videos/preview/mixkit-flow-of-blue-and-purple-liquid-energy-41846-large.mp4" },
      { id: "v3-2", label: "粒子消解与斥力模拟 (02)", url: "https://assets.mixkit.co/videos/preview/mixkit-organic-shapes-moving-on-a-neon-background-43026-large.mp4" }
    ],
    tags: ["Houdini", "After Effects", "MG动画", "X-Particles"]
  }
];

// GET /api/works - Fetches projects including sub-video items
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");

    let projects = [];
    try {
      // Query database utilizing Prisma client
      projects = await prisma.project.findMany({
        where: type && type !== "全部" ? { type } : undefined,
        include: {
          videos: true // Pull relation model sub-videos
        },
        orderBy: {
          createdAt: "desc"
        }
      });
    } catch (dbError) {
      // Warn and fallback to memory mock data if DB table does not exist
      console.warn("Database query failed (possible missing migrations). Falling back to mock data.", dbError);
      projects = type && type !== "全部" 
        ? fallbackWorks.filter((p) => p.type === type) 
        : fallbackWorks;
    }

    // Map properties for front-end compatibility (adding preview videoUrl if present)
    const result = projects.map((p: any) => ({
      ...p,
      videoUrl: p.videos?.[0]?.url || p.videoUrl || "",
      tags: p.tags || ["Creative Flow", "Octane Render"]
    }));

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: "Failed to query works: " + error.message }, { status: 500 });
  }
}

// POST /api/works - Nested creation of Project and VideoSources
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, type, coverUrl, description, videos, tags } = body;

    if (!title || !type || !coverUrl || !description) {
      return NextResponse.json({ error: "Missing required project fields" }, { status: 400 });
    }

    let createdProject;
    try {
      // Execute nested creation in database using Prisma
      createdProject = await prisma.project.create({
        data: {
          title,
          type,
          coverUrl,
          description,
          videos: {
            create: Array.isArray(videos) 
              ? videos.map((v: any) => ({
                  label: v.label || "创意视频",
                  url: v.url || ""
                }))
              : []
          }
          // Note: tags can be handled by relational models or string mapping.
          // For SQLite compatibility, we handle tags dynamically on frontend or map them.
        },
        include: {
          videos: true
        }
      });
    } catch (dbError: any) {
      console.error("Prisma write failed:", dbError);
      return NextResponse.json({ 
        error: "Database write error. Check if your table migrations are executed: " + dbError.message 
      }, { status: 503 });
    }

    return NextResponse.json(createdProject, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: "Server error: " + error.message }, { status: 500 });
  }
}
