"use client";

import React, { useMemo, useState } from "react";
import { BookMarked, Plus, Search, Trash2, X } from "lucide-react";
import type { GlossaryEntry } from "@/lib/cubaMeta";

interface GlossarySectionProps {
  glossary: GlossaryEntry[];
  onAddTerm: (payload: {
    term: string;
    literal: string;
    explanation: string;
    source: string;
    categoryTag: string;
  }) => Promise<void>;
  onDeleteTerm: (id: number) => Promise<void>;
}

const GLOSSARY_CATEGORIES = [
  "全部",
  "街头日常",
  "经济制度",
  "数字生活",
  "文化民俗",
];

export const GlossarySection: React.FC<GlossarySectionProps> = ({
  glossary,
  onAddTerm,
  onDeleteTerm,
}) => {
  const [selectedTag, setSelectedTag] = useState("全部");
  const [query, setQuery] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [term, setTerm] = useState("");
  const [literal, setLiteral] = useState("");
  const [explanation, setExplanation] = useState("");
  const [source, setSource] = useState("");
  const [categoryTag, setCategoryTag] = useState("街头日常");

  const filteredGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    return glossary.filter((g) => {
      if (selectedTag !== "全部" && g.categoryTag !== selectedTag) return false;
      if (!q) return true;
      return [g.term, g.literal, g.explanation, g.source]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [glossary, selectedTag, query]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!term.trim() || !literal.trim() || !explanation.trim()) return;
    setSubmitting(true);
    try {
      await onAddTerm({
        term: term.trim(),
        literal: literal.trim(),
        explanation: explanation.trim(),
        source: source.trim() || "创作者词典补充",
        categoryTag,
      });
      setTerm("");
      setLiteral("");
      setExplanation("");
      setSource("");
      setShowAddForm(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-label="古巴民间高频词速查"
      className="rounded-2xl border border-[#E6DFD3] bg-white p-6 sm:p-8 shadow-xs"
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C44D34] mb-1">
            <BookMarked className="w-3.5 h-3.5" />
            <span>民间词典 · 街头切片</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#1C1B18]">
            一听就能拉近距离的 {glossary.length} 个古巴本地高频词
          </h2>
          <p className="mt-1 text-xs text-[#6B665D]">
            在脚本开篇或画面字幕穿插西语本地词，能极大提升长系列的现场感与文化质感
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1B18] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#33312B] transition-colors shrink-0"
        >
          {showAddForm ? (
            <>
              <X className="w-3.5 h-3.5" />
              <span>收起录入框</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              <span>扩充词典词条</span>
            </>
          )}
        </button>
      </div>

      {/* Category Filter + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap items-center gap-1.5">
          {GLOSSARY_CATEGORIES.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
                selectedTag === tag
                  ? "bg-[#1F6E78] text-white border-[#1F6E78]"
                  : "bg-[#FAF7F2] text-[#4A463E] border-[#E6DFD3] hover:bg-[#EFE9DF]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-3.5 h-3.5 text-[#8A8479] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索西语词或中文释义..."
            className="w-full rounded-xl border border-[#E6DFD3] bg-[#FAF7F2] pl-8 pr-7 py-1.5 text-xs text-[#1C1B18] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F6E78]/30"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8A8479] hover:text-[#1C1B18]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Add Glossary Form */}
      {showAddForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 rounded-xl border border-[#DCE6E7] bg-[#F4F9F9]/70 p-4 space-y-3"
        >
          <div className="text-xs font-semibold text-[#1F6E78]">
            录入新的古巴高频词（保存至 PostgreSQL）
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="西语词条（如 Jinetero）"
              required
              className="rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-xs text-[#1C1B18] focus:outline-none focus:ring-2 focus:ring-[#1F6E78]/30"
            />
            <input
              type="text"
              value={literal}
              onChange={(e) => setLiteral(e.target.value)}
              placeholder="中文直译 / 俗称（如 街头拉客者）"
              required
              className="rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-xs text-[#1C1B18] focus:outline-none focus:ring-2 focus:ring-[#1F6E78]/30"
            />
            <select
              value={categoryTag}
              onChange={(e) => setCategoryTag(e.target.value)}
              className="rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-xs text-[#1C1B18] focus:outline-none focus:ring-2 focus:ring-[#1F6E78]/30"
            >
              {GLOSSARY_CATEGORIES.filter((t) => t !== "全部").map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <textarea
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            placeholder="背景解释：这个词在什么历史或日常语境下使用？"
            rows={2}
            required
            className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-xs text-[#1C1B18] focus:outline-none focus:ring-2 focus:ring-[#1F6E78]/30"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <input
              type="text"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              placeholder="信源备注（选填，如 BBC / 田野访谈）"
              className="flex-1 min-w-[200px] rounded-lg border border-[#E6DFD3] bg-white px-3 py-1.5 text-xs text-[#1C1B18] focus:outline-none focus:ring-2 focus:ring-[#1F6E78]/30"
            />
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-[#1F6E78] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#17555D] disabled:opacity-50"
            >
              {submitting ? "保存中..." : "保存到词典"}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {filteredGlossary.map((entry) => (
          <div
            key={entry.id}
            className="group rounded-xl border border-[#EFE9DF] bg-[#FAF7F2] p-4 flex flex-col justify-between hover:border-[#C44D34]/35 transition-colors"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-mono-code text-sm font-semibold text-[#1F6E78]">
                  {entry.term}
                </h3>
                <div className="flex items-center gap-1">
                  <span className="rounded bg-white px-1.5 py-0.5 text-[10px] text-[#6B665D] border border-[#E6DFD3]">
                    {entry.categoryTag}
                  </span>
                  {entry.sortOrder > 30 && (
                    <button
                      type="button"
                      onClick={() => onDeleteTerm(entry.id)}
                      className="text-[#8A8479] hover:text-[#C44D34] p-0.5"
                      title="删除自定义词条"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
              <p className="mt-1 text-xs font-semibold text-[#A13822]">
                {entry.literal}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#3A3731]">
                {entry.explanation}
              </p>
            </div>
            <p className="mt-3 pt-2 border-t border-[#E6DFD3] text-[11px] text-[#8A8479]">
              信源：{entry.source}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
