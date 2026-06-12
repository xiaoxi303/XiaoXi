"use client";

import React, { useState, useEffect } from "react";
import { 
  Plus, 
  Trash2, 
  Save, 
  Upload, 
  Cpu, 
  Mail, 
  MessageSquare, 
  Loader2, 
  Check, 
  AlertCircle,
  FileDown,
  Film,
  PlusCircle,
  FolderGit2
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface SkillItem {
  id: string;
  name: string;
  category: string;
  order: number;
}

interface ContactData {
  email: string;
  wechat: string;
  resumeUrl: string;
}

interface VideoFormItem {
  label: string;
  url: string;
}

export default function AdminDashboardPage() {
  // 1. Data states
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [contact, setContact] = useState<ContactData>({ email: "", wechat: "", resumeUrl: "" });
  
  const [loadingSkills, setLoadingSkills] = useState(true);
  const [loadingContact, setLoadingContact] = useState(true);

  // 2. Project publishing form states
  const [projectTitle, setProjectTitle] = useState("");
  const [projectCategory, setProjectCategory] = useState("AI作品");
  const [projectDesc, setProjectDesc] = useState("");
  const [projectTags, setProjectTags] = useState(""); // Comma separated E.g. "AE, UE5"
  
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverUploading, setCoverUploading] = useState(false);
  const [uploadedCoverUrl, setUploadedCoverUrl] = useState("");

  // Dynamic videos form list state
  const [videosList, setVideosList] = useState<VideoFormItem[]>([
    { label: "创意视频 (1)", url: "" }
  ]);

  const [publishingProject, setPublishingProject] = useState(false);

  // 3. Settings / Skills form states
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillCategory, setNewSkillCategory] = useState("software");
  const [newSkillOrder, setNewSkillOrder] = useState(0);
  const [addingSkill, setAddingSkill] = useState(false);

  const [emailInput, setEmailInput] = useState("");
  const [wechatInput, setWechatInput] = useState("");
  const [resumeFileInput, setResumeFileInput] = useState<File | null>(null);
  
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsProgress, setSettingsProgress] = useState<string | null>(null);

  const [alertMsg, setAlertMsg] = useState<{ type: "success" | "error", text: string } | null>(null);

  // 4. Fetch data on mount
  const fetchSkills = async () => {
    try {
      setLoadingSkills(true);
      const res = await fetch("/api/skills");
      if (res.ok) {
        const data = await res.json();
        setSkills(data);
      }
    } catch (err) {
      console.error("Failed to fetch skills", err);
    } finally {
      setLoadingSkills(false);
    }
  };

  const fetchContact = async () => {
    try {
      setLoadingContact(true);
      const res = await fetch("/api/contact");
      if (res.ok) {
        const data = await res.json();
        setContact(data);
        setEmailInput(data.email || "");
        setWechatInput(data.wechat || "");
      }
    } catch (err) {
      console.error("Failed to fetch contact settings", err);
    } finally {
      setLoadingContact(false);
    }
  };

  useEffect(() => {
    fetchSkills();
    fetchContact();
  }, []);

  const triggerAlert = (type: "success" | "error", text: string) => {
    setAlertMsg({ type, text });
    setTimeout(() => setAlertMsg(null), 4000);
  };

  // 5. Dynamic video sources list handlers
  const handleAddVideoField = () => {
    setVideosList([...videosList, { label: `创意视频 (${videosList.length + 1})`, url: "" }]);
  };

  const handleRemoveVideoField = (index: number) => {
    if (videosList.length <= 1) return;
    const list = [...videosList];
    list.splice(index, 1);
    setVideosList(list);
  };

  const handleVideoFieldChange = (index: number, field: keyof VideoFormItem, value: string) => {
    const list = [...videosList];
    list[index][field] = value;
    setVideosList(list);
  };

  // 6. Cover file upload helper
  const handleCoverUpload = async (file: File) => {
    try {
      setCoverUploading(true);
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData
      });

      if (!res.ok) throw new Error("封面上传失败");
      const data = await res.json();
      setUploadedCoverUrl(data.url);
      triggerAlert("success", "封面图片上传成功！");
    } catch (err: any) {
      triggerAlert("error", err.message || "封面图片上传失败。");
    } finally {
      setCoverUploading(false);
    }
  };

  // 7. Publish Project submit
  const handlePublishProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectTitle.trim() || !projectDesc.trim()) {
      triggerAlert("error", "请填写完整的标题和描述！");
      return;
    }

    let coverUrl = uploadedCoverUrl;

    // Trigger cover upload if selected but not uploaded yet
    if (coverFile && !uploadedCoverUrl) {
      try {
        setCoverUploading(true);
        const formData = new FormData();
        formData.append("file", coverFile);
        const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
        if (res.ok) {
          const data = await res.json();
          coverUrl = data.url;
          setUploadedCoverUrl(data.url);
        }
      } catch (err) {
        triggerAlert("error", "预上传封面失败");
        setCoverUploading(false);
        return;
      } finally {
        setCoverUploading(false);
      }
    }

    if (!coverUrl) {
      triggerAlert("error", "请上传或指定项目封面图片！");
      return;
    }

    try {
      setPublishingProject(true);
      
      // Parse comma tags
      const parsedTags = projectTags
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t.length > 0);

      const res = await fetch("/api/works", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: projectTitle.trim(),
          type: projectCategory,
          coverUrl,
          description: projectDesc.trim(),
          videos: videosList.filter((v) => v.url.trim() !== ""),
          tags: parsedTags
        })
      });

      if (res.ok) {
        triggerAlert("success", "恭喜，作品发布成功并同步前台！");
        // Reset form
        setProjectTitle("");
        setProjectDesc("");
        setProjectTags("");
        setCoverFile(null);
        setUploadedCoverUrl("");
        setVideosList([{ label: "创意视频 (1)", url: "" }]);
      } else {
        triggerAlert("error", "发布项目失败，请检查数据。");
      }
    } catch (err) {
      triggerAlert("error", "发布过程出现错误。");
    } finally {
      setPublishingProject(false);
    }
  };

  // 8. Add/Delete skills handlers
  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    try {
      setAddingSkill(true);
      const res = await fetch("/api/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newSkillName.trim(),
          category: newSkillCategory,
          order: Number(newSkillOrder) || 0
        })
      });

      if (res.ok) {
        setNewSkillName("");
        setNewSkillOrder(0);
        triggerAlert("success", "成功添加技能标签！");
        await fetchSkills();
      } else {
        triggerAlert("error", "添加技能标签失败。");
      }
    } catch (err) {
      triggerAlert("error", "添加标签接口异常。");
    } finally {
      setAddingSkill(false);
    }
  };

  const handleDeleteSkill = async (id: string) => {
    if (!confirm("确定要删除该技能标签吗？")) return;
    try {
      const res = await fetch(`/api/skills?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        triggerAlert("success", "成功删除技能标签。");
        await fetchSkills();
      } else {
        triggerAlert("error", "删除失败。");
      }
    } catch (err) {
      triggerAlert("error", "删除接口异常。");
    }
  };

  // 9. Save settings handler
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSavingSettings(true);
      setSettingsProgress(null);

      let finalResumeUrl = contact.resumeUrl;

      // Handle resume upload
      if (resumeFileInput) {
        setSettingsProgress("正在上传简历文件...");
        const formData = new FormData();
        formData.append("file", resumeFileInput);

        const uploadRes = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData
        });

        if (!uploadRes.ok) throw new Error("上传简历失败");
        const uploadData = await uploadRes.json();
        finalResumeUrl = uploadData.url;
        setSettingsProgress("文件上传成功，正在更新参数...");
      }

      // Save email and WeChat
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: emailInput.trim(),
          wechat: wechatInput.trim(),
          resumeUrl: finalResumeUrl
        })
      });

      if (res.ok) {
        const updated = await res.json();
        setContact(updated);
        setResumeFileInput(null);
        triggerAlert("success", "修改联系方式及配置成功！");
      } else {
        triggerAlert("error", "更新设置失败。");
      }
    } catch (err: any) {
      triggerAlert("error", err.message || "更新配置出错。");
    } finally {
      setSavingSettings(false);
      setSettingsProgress(null);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Title bar */}
        <div className="border-b border-neutral-200 dark:border-neutral-800 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">XiaoXi 全栈管理后台</h1>
            <p className="text-xs text-neutral-500 mt-1">
              在这里可以动态发布、管理作品网格、增删改查前台的技能清单，并更新配置及简历包。
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/works"
              className="text-xs px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
            >
              作品前台
            </Link>
            <Link
              href="/"
              className="text-xs px-3 py-1.5 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 hover:opacity-90 transition-opacity"
            >
              返回首页
            </Link>
          </div>
        </div>

        {/* Global Notifications Alert Banner */}
        {alertMsg && (
          <div className={cn(
            "p-4 rounded-xl border flex items-center gap-3 shadow-md animate-in slide-in-from-top duration-300",
            alertMsg.type === "success" 
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400" 
              : "bg-red-500/10 border-red-500/20 text-red-600 dark:text-red-400"
          )}>
            {alertMsg.type === "success" ? <Check className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            <span className="text-sm font-semibold">{alertMsg.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* COLUMN 1 & 2: Project Publishing Form */}
          <div className="lg:col-span-2 space-y-6">
            
            <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6 border-b border-neutral-100 dark:border-neutral-800/80 pb-4">
                <FolderGit2 className="w-5 h-5 text-blue-500" />
                <h2 className="text-lg font-bold">作品发布系统 (Works Publisher)</h2>
              </div>

              <form onSubmit={handlePublishProject} className="space-y-6">
                
                {/* Grid Fields: Title & Category */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1 md:col-span-2">
                    <label className="text-xs font-bold text-neutral-400 uppercase">作品名称</label>
                    <input
                      type="text"
                      required
                      placeholder="E.g., Chrono Glass - 奢华腕表概念 TVC"
                      value={projectTitle}
                      onChange={(e) => setProjectTitle(e.target.value)}
                      className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-neutral-400 uppercase">创作分类</label>
                    <select
                      value={projectCategory}
                      onChange={(e) => setProjectCategory(e.target.value)}
                      className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value="AI作品">AI作品</option>
                      <option value="MG动画">MG动画</option>
                      <option value="TVC">TVC</option>
                      <option value="信息流">信息流</option>
                      <option value="游戏内容">游戏内容</option>
                    </select>
                  </div>
                </div>

                {/* Description Textarea */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-400 uppercase">作品详情与复盘描述</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="填写详细的项目复盘描述、核心技术与视觉艺术阐述文案..."
                    value={projectDesc}
                    onChange={(e) => setProjectDesc(e.target.value)}
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Tags Separated Input */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-400 uppercase">技能与软件标签 (英文逗号隔开)</label>
                  <input
                    type="text"
                    placeholder="E.g., UE5, Blender, Lumen, C4D"
                    value={projectTags}
                    onChange={(e) => setProjectTags(e.target.value)}
                    className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Media File Upload: Cover Image */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-400 uppercase block">项目封面大图</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setCoverFile(file);
                        if (file) handleCoverUpload(file);
                      }}
                      className="text-xs text-neutral-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-neutral-100 dark:file:bg-neutral-800 file:text-neutral-700 dark:file:text-neutral-300 hover:file:bg-neutral-200 cursor-pointer"
                    />
                    {coverUploading && <Loader2 className="w-4 h-4 animate-spin text-blue-500" />}
                  </div>
                  {uploadedCoverUrl && (
                    <div className="text-[10px] text-neutral-500 bg-neutral-100/50 dark:bg-neutral-800/30 p-2 rounded-lg truncate">
                      已生成网络地址: {uploadedCoverUrl}
                    </div>
                  )}
                </div>

                {/* DYNAMIC VIDEO SOURCES CONTAINER */}
                <div className="space-y-3 pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-neutral-400 uppercase flex items-center gap-1">
                      <Film className="w-3.5 h-3.5" />
                      视频源列表 (可在前台模态窗中流式切换)
                    </label>
                    <button
                      type="button"
                      onClick={handleAddVideoField}
                      className="text-xs text-blue-500 hover:text-blue-600 font-bold flex items-center gap-1"
                    >
                      <PlusCircle className="w-4 h-4" />
                      添加视频轨道
                    </button>
                  </div>

                  <div className="space-y-3">
                    {videosList.map((video, index) => (
                      <div key={index} className="flex items-center gap-3 bg-neutral-100/30 dark:bg-neutral-800/20 p-3 rounded-xl border border-neutral-200/50 dark:border-neutral-800/50">
                        {/* Video label */}
                        <div className="w-1/3">
                          <input
                            type="text"
                            required
                            placeholder="标签: 创意视频 (1)"
                            value={video.label}
                            onChange={(e) => handleVideoFieldChange(index, "label", e.target.value)}
                            className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-800 bg-transparent focus:outline-none focus:ring-1 focus:ring-blue-500"
                          />
                        </div>
                        {/* Video URL */}
                        <div className="flex-1">
                          <input
                            type="text"
                            required
                            placeholder="直链: https://assets.mixkit.co/... .mp4"
                            value={video.url}
                            onChange={(e) => handleVideoFieldChange(index, "url", e.target.value)}
                            className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-800 bg-transparent focus:outline-none focus:ring-1 focus:ring-blue-500"
                          />
                        </div>
                        {/* Delete button */}
                        <button
                          type="button"
                          disabled={videosList.length <= 1}
                          onClick={() => handleRemoveVideoField(index)}
                          className="text-neutral-400 hover:text-red-500 disabled:opacity-30 p-1.5 rounded-lg hover:bg-red-500/10 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Publish Button */}
                <div className="flex justify-end pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
                  <button
                    type="submit"
                    disabled={publishingProject || coverUploading}
                    className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-colors shadow-sm disabled:opacity-50"
                  >
                    {publishingProject ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        发布中...
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        发布并同步前台
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>

          </div>

          {/* COLUMN 3: Skills list & Contact settings */}
          <div className="space-y-6">
            
            {/* Skills manager */}
            <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4 border-b border-neutral-100 dark:border-neutral-800/80 pb-3">
                <Cpu className="w-5 h-5 text-blue-500" />
                <h2 className="text-lg font-bold">前台工具标签库 ({skills.length})</h2>
              </div>

              {/* Add form */}
              <form onSubmit={handleAddSkill} className="space-y-3 mb-6">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="E.g., After Effects"
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-neutral-300 dark:border-neutral-800 bg-transparent focus:outline-none"
                  />
                </div>
                <div className="flex gap-2">
                  <select
                    value={newSkillCategory}
                    onChange={(e) => setNewSkillCategory(e.target.value)}
                    className="flex-1 text-xs px-2 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900"
                  >
                    <option value="software">软件装备</option>
                    <option value="skill">核心技能</option>
                  </select>
                  <input
                    type="number"
                    placeholder="排序"
                    value={newSkillOrder}
                    onChange={(e) => setNewSkillOrder(Number(e.target.value))}
                    className="w-16 text-xs px-2 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-800 bg-transparent"
                  />
                </div>
                <button
                  type="submit"
                  disabled={addingSkill}
                  className="w-full flex items-center justify-center gap-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs"
                >
                  {addingSkill ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                  添加标签
                </button>
              </form>

              {/* Tag list */}
              <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
                {loadingSkills ? (
                  <Loader2 className="w-4 h-4 animate-spin mx-auto text-blue-500" />
                ) : (
                  skills.map((s) => (
                    <div key={s.id} className="flex items-center justify-between p-2 rounded-lg border border-neutral-100 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950/20 text-xs">
                      <span className="font-medium truncate">{s.name} ({s.category === "software" ? "软件" : "技能"})</span>
                      <button
                        onClick={() => handleDeleteSkill(s.id)}
                        className="text-neutral-400 hover:text-red-500 p-1"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Global Settings manager */}
            <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4 border-b border-neutral-100 dark:border-neutral-800/80 pb-3">
                <Mail className="w-5 h-5 text-purple-500" />
                <h2 className="text-lg font-bold">个人资料与设置</h2>
              </div>

              {loadingContact ? (
                <div className="flex justify-center py-6">
                  <Loader2 className="w-5 h-5 animate-spin text-purple-500" />
                </div>
              ) : (
                <form onSubmit={handleSaveSettings} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-neutral-400 uppercase">个人邮箱</label>
                    <input
                      type="email"
                      required
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="w-full text-xs px-3 py-2 rounded-lg border border-neutral-300 dark:border-neutral-800 bg-transparent focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-neutral-400 uppercase">微信账号 (ID)</label>
                    <input
                      type="text"
                      required
                      value={wechatInput}
                      onChange={(e) => setWechatInput(e.target.value)}
                      className="w-full text-xs px-3 py-2 rounded-lg border border-neutral-300 dark:border-neutral-800 bg-transparent focus:outline-none"
                    />
                  </div>

                  {/* Resume PDF uploader */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-neutral-400 uppercase block">更新个人简历 (PDF)</label>
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={(e) => setResumeFileInput(e.target.files?.[0] || null)}
                      className="text-xs text-neutral-500 cursor-pointer w-full"
                    />
                    {contact.resumeUrl && (
                      <div className="text-[9px] text-neutral-500 bg-neutral-100/50 dark:bg-neutral-800/30 p-1.5 rounded truncate flex items-center gap-1 mt-1">
                        <FileDown className="w-3 h-3 flex-shrink-0" />
                        <span>当前简历: {contact.resumeUrl}</span>
                      </div>
                    )}
                  </div>

                  {settingsProgress && (
                    <div className="text-[10px] text-blue-500 flex items-center gap-1 animate-pulse">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      <span>{settingsProgress}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={savingSettings}
                    className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-bold text-xs hover:opacity-90 transition-opacity"
                  >
                    {savingSettings ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                    保存全局设置
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
