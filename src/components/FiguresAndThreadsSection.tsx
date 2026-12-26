"use client";

import React, { useMemo, useState } from "react";
import {
  Bookmark,
  Check,
  Clapperboard,
  Compass,
  GitBranch,
  PenLine,
  Plus,
  Quote,
  Save,
  Search,
  Sparkles,
  Trash2,
  Users,
  X,
} from "lucide-react";
import {
  ERA_ORDER,
  ERA_SHORT_LABELS,
  type EraId,
  FIGURE_ROLE_META,
  type FigureEntry,
  type FigureRoleTag,
  type NarrativeThreadEntry,
  type ThreadMilestone,
} from "@/lib/cubaMeta";

interface FiguresAndThreadsSectionProps {
  figures: FigureEntry[];
  threads: NarrativeThreadEntry[];
  onToggleStarFigure: (figure: FigureEntry) => Promise<void>;
  onSaveFigureNote: (id: number, creatorNote: string) => Promise<void>;
  onCreateFigure: (payload: {
    name: string;
    spanishName: string;
    roleTag: FigureRoleTag;
    lifespan: string;
    era: EraId;
    debutEpisodeNumber: number | null;
    tagline: string;
    bioSummary: string;
    dramaticContrast: string;
    famousQuote: string;
    sourceName: string;
  }) => Promise<void>;
  onDeleteFigure: (id: number) => Promise<void>;
  onSaveThreadNote: (id: number, creatorNote: string) => Promise<void>;
  onCreateThread: (payload: {
    title: string;
    colorHex: string;
    coreQuestion: string;
    keyMilestones: ThreadMilestone[];
  }) => Promise<void>;
  onJumpToEpisodeNumber: (epNum: number) => void;
}

const ROLE_FILTERS: ("全部" | FigureRoleTag)[] = [
  "全部",
  "历史关键人物",
  "冷战博弈者",
  "文化思想符号",
  "当代民间群像",
];

export const FiguresAndThreadsSection: React.FC<
  FiguresAndThreadsSectionProps
> = ({
  figures,
  threads,
  onToggleStarFigure,
  onSaveFigureNote,
  onCreateFigure,
  onDeleteFigure,
  onSaveThreadNote,
  onCreateThread,
  onJumpToEpisodeNumber,
}) => {
  // Thread drafts
  const [threadNoteDrafts, setThreadNoteDrafts] = useState<
    Record<number, string>
  >(() => Object.fromEntries(threads.map((t) => [t.id, t.creatorNote])));
  const [savedThreadId, setSavedThreadId] = useState<number | null>(null);

  const [showNewThreadModal, setShowNewThreadModal] = useState(false);
  const [newThreadTitle, setNewThreadTitle] = useState("");
  const [newThreadQuestion, setNewThreadQuestion] = useState("");
  const [newThreadColor, setNewThreadColor] = useState("#C44D34");
  const [newThreadMilestonesText, setNewThreadMilestonesText] = useState("");
  const [creatingThread, setCreatingThread] = useState(false);

  // Figure filters & drafts
  const [selectedRole, setSelectedRole] = useState<"全部" | FigureRoleTag>(
    "全部"
  );
  const [onlyStarredFigures, setOnlyStarredFigures] = useState(false);
  const [figureQuery, setFigureQuery] = useState("");
  const [figureNoteDrafts, setFigureNoteDrafts] = useState<
    Record<number, string>
  >(() => Object.fromEntries(figures.map((f) => [f.id, f.creatorNote])));
  const [savedFigureId, setSavedFigureId] = useState<number | null>(null);

  // New figure modal
  const [showNewFigureModal, setShowNewFigureModal] = useState(false);
  const [figName, setFigName] = useState("");
  const [figSpanish, setFigSpanish] = useState("");
  const [figRole, setFigRole] = useState<FigureRoleTag>("当代民间群像");
  const [figLifespan, setFigLifespan] = useState("当代切片");
  const [figEra, setFigEra] = useState<EraId>("2021-2026");
  const [figDebutEp, setFigDebutEp] = useState("");
  const [figTagline, setFigTagline] = useState("");
  const [figBio, setFigBio] = useState("");
  const [figContrast, setFigContrast] = useState("");
  const [figQuote, setFigQuote] = useState("");
  const [figSource, setFigSource] = useState("");
  const [creatingFigure, setCreatingFigure] = useState(false);

  const filteredFigures = useMemo(() => {
    const q = figureQuery.trim().toLowerCase();
    return figures.filter((f) => {
      if (selectedRole !== "全部" && f.roleTag !== selectedRole) return false;
      if (onlyStarredFigures && !f.isStarred) return false;
      if (!q) return true;
      return [
        f.name,
        f.spanishName ?? "",
        f.tagline,
        f.bioSummary,
        f.dramaticContrast,
        f.famousQuote ?? "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [figures, selectedRole, onlyStarredFigures, figureQuery]);

  const handleSaveThreadNote = async (id: number) => {
    const note = threadNoteDrafts[id] ?? "";
    await onSaveThreadNote(id, note);
    setSavedThreadId(id);
    setTimeout(() => setSavedThreadId(null), 1600);
  };

  const handleSaveFigureNote = async (id: number) => {
    const note = figureNoteDrafts[id] ?? "";
    await onSaveFigureNote(id, note);
    setSavedFigureId(id);
    setTimeout(() => setSavedFigureId(null), 1600);
  };

  const handleSubmitNewThread = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newThreadTitle.trim() || !newThreadQuestion.trim()) return;
    setCreatingThread(true);
    try {
      const keyMilestones: ThreadMilestone[] = newThreadMilestonesText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const parts = line.split(/[｜|：:]/);
          if (parts.length >= 2) {
            return {
              era: parts[0].trim(),
              point: parts.slice(1).join("：").trim(),
            };
          }
          return { era: "关键节点", point: line };
        });

      await onCreateThread({
        title: newThreadTitle.trim(),
        colorHex: newThreadColor,
        coreQuestion: newThreadQuestion.trim(),
        keyMilestones,
      });
      setNewThreadTitle("");
      setNewThreadQuestion("");
      setNewThreadMilestonesText("");
      setShowNewThreadModal(false);
    } finally {
      setCreatingThread(false);
    }
  };

  const handleSubmitNewFigure = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!figName.trim() || !figTagline.trim() || !figBio.trim()) return;
    setCreatingFigure(true);
    try {
      await onCreateFigure({
        name: figName.trim(),
        spanishName: figSpanish.trim(),
        roleTag: figRole,
        lifespan: figLifespan.trim() || "当代切片",
        era: figEra,
        debutEpisodeNumber: figDebutEp.trim()
          ? Number(figDebutEp.trim())
          : null,
        tagline: figTagline.trim(),
        bioSummary: figBio.trim(),
        dramaticContrast: figContrast.trim() || figTagline.trim(),
        famousQuote: figQuote.trim(),
        sourceName: figSource.trim() || "创作者人物档案补充",
      });
      setFigName("");
      setFigSpanish("");
      setFigTagline("");
      setFigBio("");
      setFigContrast("");
      setFigQuote("");
      setFigDebutEp("");
      setFigSource("");
      setShowNewFigureModal(false);
    } finally {
      setCreatingFigure(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* 1. Cross-Series Narrative Threads */}
      <section className="rounded-2xl border border-[#E6DFD3] bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C44D34]">
              <GitBranch className="w-3.5 h-3.5" />
              <span>超长系列骨架 · 跨集母题与暗线追踪</span>
            </div>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#1C1B18]">
              贯穿全系列 64 集的 {threads.length} 条核心叙事暗线
            </h2>
            <p className="mt-1 text-xs text-[#6B665D]">
              做长系列最怕写着写着散掉：把这几条纵贯 1898–2026 的因果链挂在案头，每拍完一季都回来核对暗线推进到哪一步
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowNewThreadModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1B18] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#33312B] transition-colors shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>新增叙事暗线</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {threads.map((thread) => (
            <article
              key={thread.id}
              className="rounded-2xl border border-[#EFE9DF] bg-[#FAF7F2] p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-mono-code font-bold text-white"
                    style={{ backgroundColor: thread.colorHex }}
                  >
                    <Compass className="w-3 h-3" />
                    {thread.code}
                  </span>
                  <span className="text-[11px] text-[#8A8479]">
                    {thread.keyMilestones.length} 个百年演进节点
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#1C1B18] leading-snug">
                  {thread.title}
                </h3>

                <div className="rounded-xl bg-white border border-[#E6DFD3] px-3.5 py-2.5 text-xs text-[#3F3C36] leading-relaxed">
                  <strong className="text-[#A13822]">核心追问：</strong>
                  {thread.coreQuestion}
                </div>

                {thread.keyMilestones.length > 0 && (
                  <div className="space-y-2 pl-2 border-l-2 border-[#DFD6C7]">
                    {thread.keyMilestones.map((m, idx) => (
                      <div key={idx} className="text-xs leading-relaxed pl-2">
                        <span className="font-mono-code font-semibold text-[#1F6E78] mr-1.5">
                          [{m.era}]
                        </span>
                        <span className="text-[#2C2A26]">{m.point}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-[#E6DFD3]">
                <label className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6B665D] mb-1.5">
                  <PenLine className="w-3 h-3 text-[#C44D34]" />
                  <span>本暗线跨集伏笔笔记（如：第2集埋糖换油，第17集呼应发电船）</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={threadNoteDrafts[thread.id] ?? thread.creatorNote}
                    onChange={(e) =>
                      setThreadNoteDrafts((prev) => ({
                        ...prev,
                        [thread.id]: e.target.value,
                      }))
                    }
                    placeholder="记录本条暗线准备在哪几集做前后呼应..."
                    className="flex-1 rounded-lg border border-[#E6DFD3] bg-white px-2.5 py-1.5 text-xs text-[#1C1B18] focus:outline-none focus:ring-2 focus:ring-[#C44D34]/30"
                  />
                  <button
                    type="button"
                    onClick={() => handleSaveThreadNote(thread.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#DCE6E7] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#1F6E78] hover:bg-[#EAF3F4]"
                  >
                    {savedThreadId === thread.id ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>已存</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-3 h-3" />
                        <span>保存</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Key Historical Figures & Street Archetypes */}
      <section className="rounded-2xl border border-[#E6DFD3] bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1F6E78]">
              <Users className="w-3.5 h-3.5" />
              <span>人物群像库 · 避免重复铺垫简介</span>
            </div>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#1C1B18]">
              关键历史人物与当代街头群像（{figures.length} 位）
            </h2>
            <p className="mt-1 text-xs text-[#6B665D]">
              记录每位历史人物或典型平民群像的“反差看点”、“代表原话”和“建议首次出场集数”，让64集叙事人物弧光清晰连贯
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowNewFigureModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#C44D34] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#A63D27] transition-colors shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>新增人物 / 受访者原型</span>
          </button>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5 pb-4 border-b border-[#EFE9DF]">
          <div className="flex flex-wrap items-center gap-1.5">
            {ROLE_FILTERS.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setSelectedRole(role)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  selectedRole === role
                    ? "bg-[#1C1B18] text-white"
                    : "bg-[#FAF7F2] text-[#4A463E] hover:bg-[#EFE9DF]"
                }`}
              >
                {role}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setOnlyStarredFigures((v) => !v)}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                onlyStarredFigures
                  ? "bg-[#B8862D]/15 text-[#7E5712] border-[#B8862D]/40"
                  : "bg-white text-[#6B665D] border-[#E6DFD3] hover:bg-[#FAF7F2]"
              }`}
            >
              <Bookmark
                className={`w-3 h-3 ${onlyStarredFigures ? "fill-current" : ""}`}
              />
              <span>重点人物</span>
            </button>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-3.5 h-3.5 text-[#8A8479] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={figureQuery}
              onChange={(e) => setFigureQuery(e.target.value)}
              placeholder="搜索人名、西语名或金句..."
              className="w-full rounded-xl border border-[#E6DFD3] bg-[#FAF7F2] pl-8 pr-7 py-1.5 text-xs text-[#1C1B18] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F6E78]/30"
            />
            {figureQuery && (
              <button
                type="button"
                onClick={() => setFigureQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8A8479] hover:text-[#1C1B18]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Figures Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredFigures.map((fig) => {
            const roleMeta =
              FIGURE_ROLE_META[fig.roleTag] ?? FIGURE_ROLE_META["历史关键人物"];
            return (
              <article
                key={fig.id}
                className="rounded-2xl border border-[#E6DFD3] bg-[#FAF7F2]/70 p-5 flex flex-col justify-between space-y-3 hover:border-[#C44D34]/40 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold border ${roleMeta.badgeClass}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${roleMeta.dotClass}`}
                        />
                        {fig.roleTag}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[11px] bg-white border border-[#E6DFD3] text-[#4A463E] font-mono-code">
                        {fig.lifespan}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[11px] bg-white border border-[#E6DFD3] text-[#6B665D]">
                        {ERA_SHORT_LABELS[fig.era]}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      {fig.debutEpisodeNumber && (
                        <button
                          type="button"
                          onClick={() =>
                            onJumpToEpisodeNumber(fig.debutEpisodeNumber!)
                          }
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-mono-code font-semibold bg-[#1F6E78]/10 text-[#16545C] border border-[#1F6E78]/20 hover:bg-[#1F6E78]/20 transition-colors"
                          title="点击跳转到建议首次出场分集"
                        >
                          <Clapperboard className="w-3 h-3" />
                          <span>
                            首秀 EP
                            {String(fig.debutEpisodeNumber).padStart(2, "0")}
                          </span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onToggleStarFigure(fig)}
                        className={`p-1.5 rounded-lg border transition-colors ${
                          fig.isStarred
                            ? "bg-[#B8862D]/15 text-[#7E5712] border-[#B8862D]/40"
                            : "bg-white text-[#6B665D] border-[#E6DFD3] hover:bg-[#FAF7F2]"
                        }`}
                        title="标记为重点刻画人物"
                      >
                        <Bookmark
                          className={`w-3.5 h-3.5 ${fig.isStarred ? "fill-current" : ""}`}
                        />
                      </button>
                      {fig.isCustom && (
                        <button
                          type="button"
                          onClick={() => onDeleteFigure(fig.id)}
                          className="p-1.5 rounded-lg border border-[#E6DFD3] bg-white text-[#A13822] hover:bg-[#C44D34]/10"
                          title="删除自定义人物"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#1C1B18]">
                      {fig.name}
                      {fig.spanishName && (
                        <span className="ml-2 text-xs font-normal italic text-[#6B665D]">
                          ({fig.spanishName})
                        </span>
                      )}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#1F6E78]">
                      {fig.tagline}
                    </p>
                  </div>

                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#2C2A26]">
                    {fig.bioSummary}
                  </p>

                  <div className="rounded-xl bg-white border border-[#EFE9DF] px-3.5 py-2.5 flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#C44D34] shrink-0 mt-0.5" />
                    <p className="text-xs leading-relaxed text-[#4A463E]">
                      <strong className="text-[#A13822]">人物戏剧反差：</strong>
                      {fig.dramaticContrast}
                    </p>
                  </div>

                  {fig.famousQuote && (
                    <div className="rounded-xl bg-[#F4F9F9] border border-[#DCE6E7] px-3.5 py-2 flex items-start gap-2">
                      <Quote className="w-3.5 h-3.5 text-[#1F6E78] shrink-0 mt-0.5" />
                      <p className="text-xs italic text-[#2B494D] leading-relaxed">
                        “{fig.famousQuote}”
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-2.5 border-t border-[#E6DFD3] flex items-center gap-2">
                  <input
                    type="text"
                    value={figureNoteDrafts[fig.id] ?? fig.creatorNote}
                    onChange={(e) =>
                      setFigureNoteDrafts((prev) => ({
                        ...prev,
                        [fig.id]: e.target.value,
                      }))
                    }
                    placeholder="记下这位人物的配音口吻、历史影像线索或跨集衔接点..."
                    className="flex-1 rounded-lg border border-[#E6DFD3] bg-white px-2.5 py-1.5 text-xs text-[#1C1B18] focus:outline-none focus:ring-2 focus:ring-[#1F6E78]/30"
                  />
                  <button
                    type="button"
                    onClick={() => handleSaveFigureNote(fig.id)}
                    className="rounded-lg border border-[#DCE6E7] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#1F6E78] hover:bg-[#EAF3F4]"
                  >
                    {savedFigureId === fig.id ? "已保存" : "存笔记"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* New Thread Modal */}
      {showNewThreadModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setShowNewThreadModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#FAF7F2] border border-[#E6DFD3] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E6DFD3] bg-white">
              <h3 className="font-bold text-base text-[#1C1B18]">
                新增跨集叙事暗线
              </h3>
              <button
                type="button"
                onClick={() => setShowNewThreadModal(false)}
                className="p-1.5 rounded-lg text-[#6B665D] hover:bg-[#FAF7F2]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSubmitNewThread} className="p-5 space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-[#4A463E] mb-1">
                  暗线标题 *
                </label>
                <input
                  type="text"
                  required
                  value={newThreadTitle}
                  onChange={(e) => setNewThreadTitle(e.target.value)}
                  placeholder="如：从雪茄朗读者到独立媒体：百年印刷与声音传播史"
                  className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#4A463E] mb-1">
                  核心追问 *
                </label>
                <textarea
                  required
                  rows={2}
                  value={newThreadQuestion}
                  onChange={(e) => setNewThreadQuestion(e.target.value)}
                  placeholder="这条暗线贯穿全系列要帮观众理解什么底层问题？"
                  className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#4A463E] mb-1">
                  关键年代节点（每行一条，格式：年代｜事实）
                </label>
                <textarea
                  rows={4}
                  value={newThreadMilestonesText}
                  onChange={(e) => setNewThreadMilestonesText(e.target.value)}
                  placeholder={
                    "1865｜哈瓦那雪茄工厂出现第一位高台朗读者\n1994｜纸媒减版与短波广播时代\n2015｜公园Wi-Fi与独立自媒体兴起"
                  }
                  className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#4A463E] mb-1">
                  标记颜色
                </label>
                <div className="flex items-center gap-2">
                  {["#C44D34", "#1F6E78", "#B8862D", "#5B4B8A", "#16545C"].map(
                    (c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setNewThreadColor(c)}
                        className={`w-6 h-6 rounded-full border-2 ${
                          newThreadColor === c
                            ? "border-[#1C1B18] scale-110"
                            : "border-transparent"
                        }`}
                        style={{ backgroundColor: c }}
                      />
                    )
                  )}
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNewThreadModal(false)}
                  className="rounded-xl border border-[#E6DFD3] bg-white px-4 py-2 font-medium text-[#4A463E]"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={creatingThread}
                  className="rounded-xl bg-[#1C1B18] px-4 py-2 font-semibold text-white hover:bg-[#33312B] disabled:opacity-50"
                >
                  {creatingThread ? "保存中..." : "保存到暗线库"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* New Figure Modal */}
      {showNewFigureModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setShowNewFigureModal(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-[#FAF7F2] border border-[#E6DFD3] shadow-2xl overflow-hidden flex flex-col max-h-[88vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E6DFD3] bg-white">
              <h3 className="font-bold text-base text-[#1C1B18]">
                新增关键人物 / 民间受访者原型
              </h3>
              <button
                type="button"
                onClick={() => setShowNewFigureModal(false)}
                className="p-1.5 rounded-lg text-[#6B665D] hover:bg-[#FAF7F2]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={handleSubmitNewFigure}
              className="p-5 space-y-3 text-xs overflow-y-auto flex-1"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#4A463E] mb-1">
                    人物/群像名称 *
                  </label>
                  <input
                    type="text"
                    required
                    value={figName}
                    onChange={(e) => setFigName(e.target.value)}
                    placeholder="如：欧塞维奥·莱亚尔"
                    className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#4A463E] mb-1">
                    西语原名（选填）
                  </label>
                  <input
                    type="text"
                    value={figSpanish}
                    onChange={(e) => setFigSpanish(e.target.value)}
                    placeholder="如：Eusebio Leal"
                    className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div>
                  <label className="block font-semibold text-[#4A463E] mb-1">
                    分类标签
                  </label>
                  <select
                    value={figRole}
                    onChange={(e) =>
                      setFigRole(e.target.value as FigureRoleTag)
                    }
                    className="w-full rounded-lg border border-[#E6DFD3] bg-white px-2 py-2 text-[#1C1B18]"
                  >
                    {ROLE_FILTERS.filter((r) => r !== "全部").map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#4A463E] mb-1">
                    生卒/活跃期
                  </label>
                  <input
                    type="text"
                    value={figLifespan}
                    onChange={(e) => setFigLifespan(e.target.value)}
                    placeholder="1942–2020"
                    className="w-full rounded-lg border border-[#E6DFD3] bg-white px-2 py-2 text-[#1C1B18]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#4A463E] mb-1">
                    所属时代
                  </label>
                  <select
                    value={figEra}
                    onChange={(e) => setFigEra(e.target.value as EraId)}
                    className="w-full rounded-lg border border-[#E6DFD3] bg-white px-2 py-2 text-[#1C1B18]"
                  >
                    {ERA_ORDER.map((e) => (
                      <option key={e} value={e}>
                        {ERA_SHORT_LABELS[e]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#4A463E] mb-1">
                    建议首秀集数
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={figDebutEp}
                    onChange={(e) => setFigDebutEp(e.target.value)}
                    placeholder="如：12"
                    className="w-full rounded-lg border border-[#E6DFD3] bg-white px-2 py-2 text-[#1C1B18]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#4A463E] mb-1">
                  一句话定位 *
                </label>
                <input
                  type="text"
                  required
                  value={figTagline}
                  onChange={(e) => setFigTagline(e.target.value)}
                  placeholder="如：用“以旅游养遗产”救活哈瓦那老城的传奇城市历史学家"
                  className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#4A463E] mb-1">
                  核心经历概述 *
                </label>
                <textarea
                  required
                  rows={3}
                  value={figBio}
                  onChange={(e) => setFigBio(e.target.value)}
                  className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#4A463E] mb-1">
                  人物戏剧反差 / 看点
                </label>
                <textarea
                  rows={2}
                  value={figContrast}
                  onChange={(e) => setFigContrast(e.target.value)}
                  placeholder="为什么观众会记住这个人或这群人？"
                  className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#4A463E] mb-1">
                    代表金句 / 口头禅（选填）
                  </label>
                  <input
                    type="text"
                    value={figQuote}
                    onChange={(e) => setFigQuote(e.target.value)}
                    className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#4A463E] mb-1">
                    参考信源（选填）
                  </label>
                  <input
                    type="text"
                    value={figSource}
                    onChange={(e) => setFigSource(e.target.value)}
                    placeholder="如：UNESCO / Reuters"
                    className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNewFigureModal(false)}
                  className="rounded-xl border border-[#E6DFD3] bg-white px-4 py-2 font-medium text-[#4A463E]"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={creatingFigure}
                  className="rounded-xl bg-[#C44D34] px-4 py-2 font-semibold text-white hover:bg-[#A63D27] disabled:opacity-50"
                >
                  {creatingFigure ? "保存中..." : "保存到人物库"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
