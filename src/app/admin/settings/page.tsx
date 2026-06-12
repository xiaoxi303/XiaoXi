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
  FileDown
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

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

export default function AdminSettingsPage() {
  // 1. Core States
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [contact, setContact] = useState<ContactData>({ email: "", wechat: "", resumeUrl: "" });
  
  const [loadingSkills, setLoadingSkills] = useState(true);
  const [loadingContact, setLoadingContact] = useState(true);

  // Form States - Add Skill
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillCategory, setNewSkillCategory] = useState("software");
  const [newSkillOrder, setNewSkillOrder] = useState(0);
  const [addingSkill, setAddingSkill] = useState(false);

  // Form States - Contact Settings
  const [emailInput, setEmailInput] = useState("");
  const [wechatInput, setWechatInput] = useState("");
  const [resumeFileInput, setResumeFileInput] = useState<File | null>(null);
  
  const [savingContact, setSavingContact] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string | null>(null);
  
  const [alertMsg, setAlertMsg] = useState<{ type: "success" | "error", text: string } | null>(null);

  // 2. Fetch Data on Mount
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
      console.error("Failed to fetch contact", err);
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

  // 3. Skills Handlers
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
        await fetchSkills(); // Refresh list
      } else {
        triggerAlert("error", "添加技能失败，请重试。");
      }
    } catch (err) {
      triggerAlert("error", "添加技能出错。");
    } finally {
      setAddingSkill(false);
    }
  };

  const handleDeleteSkill = async (id: string) => {
    if (!confirm("确定要删除此技能标签吗？")) return;

    try {
      const res = await fetch(`/api/skills?id=${id}`, {
        method: "DELETE"
      });

      if (res.ok) {
        triggerAlert("success", "成功删除技能标签。");
        await fetchSkills(); // Refresh list
      } else {
        triggerAlert("error", "删除失败。");
      }
    } catch (err) {
      triggerAlert("error", "删除过程出错。");
    }
  };

  // 4. Contact Handlers (Including upload logic)
  const handleSaveContact = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSavingContact(true);
      setUploadProgress(null);
      
      let finalResumeUrl = contact.resumeUrl;

      // Handle resume PDF upload if file selected
      if (resumeFileInput) {
        setUploadProgress("正在上传简历文件...");
        const formData = new FormData();
        formData.append("file", resumeFileInput);
        
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: formData
        });

        if (!uploadRes.ok) {
          throw new Error("上传简历文件失败");
        }
        
        const uploadData = await uploadRes.json();
        finalResumeUrl = uploadData.url;
        setUploadProgress("文件上传成功，正在更新系统设置...");
      }

      // Save general contact info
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
        setResumeFileInput(null); // Clear input file field
        triggerAlert("success", "联系方式设置更新成功！");
      } else {
        triggerAlert("error", "更新配置失败，请检查请求。");
      }
    } catch (err: any) {
      triggerAlert("error", err.message || "更新配置出错。");
    } finally {
      setSavingContact(false);
      setUploadProgress(null);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Page Header */}
        <div className="border-b border-neutral-200 dark:border-neutral-800 pb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">后端管理面板 (Settings)</h1>
            <p className="text-sm text-neutral-500 mt-1">
              管理作品集前台的技能清单、软件库、个人邮箱、微信号以及最新的简历文件。
            </p>
          </div>
          <Link
            href="/"
            className="text-xs px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
          >
            返回前台主页
          </Link>
        </div>

        {/* Global Floating Alert Notification */}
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
          
          {/* LEFT & CENTER COLUMN: Skills Management */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Add Skill Card */}
            <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Cpu className="w-5 h-5 text-blue-500" />
                <h2 className="text-lg font-bold">添加技能 / 软件装备</h2>
              </div>

              <form onSubmit={handleAddSkill} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  {/* Name Input */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-neutral-400 uppercase">标签名称</label>
                    <input
                      type="text"
                      required
                      placeholder="E.g., After Effects"
                      value={newSkillName}
                      onChange={(e) => setNewSkillName(e.target.value)}
                      className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Category Selection */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-neutral-400 uppercase">分类归属</label>
                    <select
                      value={newSkillCategory}
                      onChange={(e) => setNewSkillCategory(e.target.value)}
                      className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="software">软件与装备 (Software)</option>
                      <option value="skill">核心能力栈 (Skill)</option>
                    </select>
                  </div>

                  {/* Order Weight */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-neutral-400 uppercase">显示排序权重</label>
                    <input
                      type="number"
                      placeholder="0"
                      value={newSkillOrder}
                      onChange={(e) => setNewSkillOrder(Number(e.target.value))}
                      className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={addingSkill}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors shadow-sm disabled:opacity-50"
                  >
                    {addingSkill ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                    添加标签
                  </button>
                </div>
              </form>
            </div>

            {/* List Skills Card */}
            <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold mb-4">当前技能库管理 ({skills.length})</h2>

              {loadingSkills ? (
                <div className="flex items-center justify-center py-12 text-neutral-400">
                  <Loader2 className="w-6 h-6 animate-spin text-blue-500 mr-2" />
                  <span className="text-xs font-semibold">载入列表中...</span>
                </div>
              ) : (
                <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                  
                  {/* Category Groups inside list */}
                  {["software", "skill"].map((cat) => {
                    const group = skills.filter((s) => s.category === cat);
                    return (
                      <div key={cat} className="space-y-2">
                        <span className="text-[10px] uppercase tracking-wider font-bold text-neutral-400">
                          {cat === "software" ? "软件装备 (Software)" : "核心技能 (Skill)"}
                        </span>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {group.map((s) => (
                            <div 
                              key={s.id} 
                              className="flex items-center justify-between p-3 rounded-xl border border-neutral-100 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-950/20 hover:border-neutral-200"
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[10px] text-neutral-400">#{s.order}</span>
                                <span className="text-sm font-semibold">{s.name}</span>
                              </div>
                              <button
                                onClick={() => handleDeleteSkill(s.id)}
                                className="p-1 rounded-md text-neutral-400 hover:text-red-500 hover:bg-red-500/10 transition-all"
                                title="删除"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                          {group.length === 0 && (
                            <span className="text-xs text-neutral-400 pl-2">暂无该分类数据</span>
                          )}
                        </div>
                      </div>
                    );
                  })}

                </div>
              )}
            </div>

          </div>

          {/* RIGHT COLUMN: Contact Details and Upload */}
          <div className="space-y-6">
            
            <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Mail className="w-5 h-5 text-purple-500" />
                <h2 className="text-lg font-bold">修改联系方式</h2>
              </div>

              {loadingContact ? (
                <div className="flex items-center justify-center py-12 text-neutral-400">
                  <Loader2 className="w-6 h-6 animate-spin text-purple-500 mr-2" />
                  <span className="text-xs font-semibold">载入设置中...</span>
                </div>
              ) : (
                <form onSubmit={handleSaveContact} className="space-y-4">
                  {/* Email Input */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-neutral-400 uppercase flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      接收邮箱
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="aero@example.com"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* WeChat Input */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-neutral-400 uppercase flex items-center gap-1">
                      <MessageSquare className="w-3 h-3" />
                      微信联系账号
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="wechat_id"
                      value={wechatInput}
                      onChange={(e) => setWechatInput(e.target.value)}
                      className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  {/* Resume Upload File Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-400 uppercase flex items-center gap-1">
                      <Upload className="w-3 h-3" />
                      简历 PDF 文件上传
                    </label>
                    <div className="flex flex-col gap-2">
                      {/* File Selector wrapper */}
                      <input
                        type="file"
                        accept="application/pdf"
                        onChange={(e) => {
                          const file = e.target.files?.[0] || null;
                          setResumeFileInput(file);
                        }}
                        className="w-full text-xs text-neutral-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-neutral-100 dark:file:bg-neutral-800 file:text-neutral-700 dark:file:text-neutral-300 hover:file:bg-neutral-200 cursor-pointer"
                      />
                      {/* Active File URL Info */}
                      {contact.resumeUrl && (
                        <div className="flex items-center gap-1.5 text-xs text-neutral-500 bg-neutral-100/50 dark:bg-neutral-800/30 p-2 rounded-lg">
                          <FileDown className="w-3.5 h-3.5 text-neutral-400" />
                          <span className="truncate">当前文件: {contact.resumeUrl}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Loading / Progress indicator */}
                  {uploadProgress && (
                    <div className="text-xs text-blue-500 dark:text-purple-400 flex items-center gap-1.5 animate-pulse font-semibold">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{uploadProgress}</span>
                    </div>
                  )}

                  {/* Save button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={savingContact}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-bold text-sm transition-all hover:bg-neutral-800 dark:hover:bg-white/90 shadow-sm disabled:opacity-50"
                    >
                      {savingContact ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          保存修改中...
                        </>
                      ) : (
                        <>
                          <Save className="w-4 h-4" />
                          保存联系方式设置
                        </>
                      )}
                    </button>
                  </div>

                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
