"use client";

import { useState } from "react";
import { Send, Loader2, CheckCircle2, FileText, Tag, ExternalLink } from "lucide-react";

function generateId(length = 10): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export default function WordPress() {
  const [blogTitle, setBlogTitle] = useState("");
  const [blogKeywords, setBlogKeywords] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent">("idle");
  const [blogLink, setBlogLink] = useState<string | null>(null);

  const isReady = blogTitle.trim() !== "" && blogKeywords.trim() !== "";

  async function handleSubmit() {
    if (!isReady || status === "loading") return;

    const keywords = blogKeywords
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);

    const id = generateId(10);
    setStatus("loading");
    setBlogLink(null);

    try {
      const res = await fetch(
        "https://automation.uconnect.work/webhook/235b9712-d125-4836-9ace-c682ac08bd56",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id,
            blog_title: blogTitle.trim(),
            blog_keywords: keywords,
          }),
        }
      );

      const data = await res.json();
      const link = Array.isArray(data) ? data[0]?.link : data?.link;

      setStatus("sent");
      if (link) setBlogLink(link);
    } catch {
      setStatus("idle");
    }
  }

  function handleReset() {
    setStatus("idle");
    setBlogTitle("");
    setBlogKeywords("");
    setBlogLink(null);
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden"
      style={{ backgroundColor: "#1d2327" }}
    >
      {/* Background WordPress W watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden="true"
      >
        <span
          className="font-black"
          style={{
            fontSize: "clamp(320px, 60vw, 700px)",
            color: "rgba(255,255,255,0.025)",
            lineHeight: 1,
            letterSpacing: "-0.05em",
            fontFamily: "Georgia, serif",
          }}
        >
          W
        </span>
      </div>

      {/* Subtle radial glow behind form */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(33,113,177,0.12) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Form */}
      <div className="w-full max-w-lg relative z-10">

        {/* Header */}
        <div className="mb-8">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4"
            style={{ backgroundColor: "rgba(33,113,177,0.15)", border: "1px solid rgba(33,113,177,0.35)" }}
          >
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: "#2271b1" }} />
            <span className="text-xs font-medium tracking-widest uppercase" style={{ color: "#2271b1" }}>WordPress</span>
          </div>
          <h1 className="text-3xl font-bold text-white leading-tight">
            Create Blog Post
          </h1>
          <p className="mt-2 text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
            Fill in the details and publish instantly.
          </p>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl p-6 space-y-5"
          style={{
            backgroundColor: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(12px)",
          }}
        >
          {/* Blog Title */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.45)" }}>
              <FileText size={12} style={{ color: "#2271b1" }} />
              Blog Title
            </label>
            <input
              type="text"
              value={blogTitle}
              onChange={(e) => setBlogTitle(e.target.value)}
              disabled={status === "sent"}
              placeholder="Enter your blog title..."
              className="w-full rounded-xl px-4 py-3 text-sm text-white outline-none transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                backgroundColor: "rgba(255,255,255,0.06)",
                border: "1.5px solid rgba(255,255,255,0.1)",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#2271b1")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
            />
          </div>

          {/* Blog Keywords */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.45)" }}>
              <Tag size={12} style={{ color: "#2271b1" }} />
              Blog Keywords
            </label>
            <input
              type="text"
              value={blogKeywords}
              onChange={(e) => setBlogKeywords(e.target.value)}
              disabled={status === "sent"}
              placeholder="keyword1, keyword2, keyword3..."
              className="w-full rounded-xl px-4 py-3 text-sm text-white outline-none transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                backgroundColor: "rgba(255,255,255,0.06)",
                border: "1.5px solid rgba(255,255,255,0.1)",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#2271b1")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
            />
            <p className="text-xs pl-1" style={{ color: "rgba(255,255,255,0.25)" }}>Separate keywords with commas</p>
          </div>

          {/* Submit Button */}
          <button
            onClick={status === "sent" ? handleReset : handleSubmit}
            disabled={(!isReady && status === "idle") || status === "loading"}
            className="w-full mt-2 flex items-center justify-center gap-2.5 rounded-xl py-3.5 text-sm font-semibold transition-all duration-300"
            style={
              status === "sent"
                ? { backgroundColor: "rgba(33,113,177,0.2)", border: "1.5px solid rgba(33,113,177,0.4)", color: "#4f9fd4", cursor: "pointer" }
                : isReady
                ? { backgroundColor: "#2271b1", color: "#ffffff", cursor: "pointer" }
                : { backgroundColor: "rgba(255,255,255,0.04)", border: "1.5px solid rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.2)", cursor: "not-allowed" }
            }
          >
            {status === "loading" && (
              <>
                <Loader2 size={15} className="animate-spin" />
                <span>Creating Blog...</span>
              </>
            )}
            {status === "sent" && (
              <>
                <CheckCircle2 size={15} />
                <span>Blog Created! Create Another</span>
              </>
            )}
            {status === "idle" && (
              <>
                <Send size={15} />
                <span>Create WordPress Blog</span>
              </>
            )}
          </button>

          {/* Blog Link */}
          {blogLink && (
            <a
              href={blogLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2.5 rounded-xl py-3.5 text-sm font-semibold transition-all duration-200"
              style={{
                backgroundColor: "transparent",
                border: "1.5px solid rgba(255,255,255,0.15)",
                color: "rgba(255,255,255,0.7)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.08)";
                e.currentTarget.style.color = "#ffffff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "rgba(255,255,255,0.7)";
              }}
            >
              <ExternalLink size={15} />
              <span>View Published Blog</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
