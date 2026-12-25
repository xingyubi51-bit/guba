"use client";

import React, { useMemo, useState } from "react";
import {
  BookMarked,
  Bookmark,
  CheckCheck,
  Clapperboard,
  Clock,
  Download,
  Expand,
  FilePlus2,
  Info,
  ListChecks,
  Minimize2,
  PenLine,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  CATEGORY_META,
  type CategoryId,
  type DossierItem,
  type EpisodeStatus,
  type EpisodeWithItems,
  ERA_LABELS,
  ERA_ORDER,
  ERA_SHORT_LABELS,
  type EraId,
  type GlossaryEntry,
} from "@/lib/cubaMeta";
import { ChecklistCard } from "@/components/ChecklistCard";
import { PhotoStrip } from "@/components/PhotoStrip";
import { GlossarySection } from "@/components/GlossarySection";
import { TimelineMatrixSection } from "@/components/TimelineMatrixSection";
import { EpisodePlanner } from "@/components/EpisodePlanner";
import { ExportModal, type ExportMode } from "@/components/ExportModal";
import { ItemFormModal } from "@/components/ItemFormModal";

type WorkspaceTab = "dossier" | "episodes" | "reference";
type ViewMode = "checklist" | "timeline";

interface CubaWorkbenchProps {
  initialItems: DossierItem[];
  initialGlossary: GlossaryEntry[];
  initialEpisodes: EpisodeWithItems[];
}

export const CubaWorkbench: React.FC<CubaWorkbenchProps> = ({
  initialItems,
  initialGlossary,
  initialEpisodes,
}) => {
  const [items, setItems] = useState<DossierItem[]>(initialItems);
  const [glossary, setGlossary] = useState<GlossaryEntry[]>(initialGlossary);
  const [episodes, setEpisodes] = useState<EpisodeWithItems[]>(initialEpisodes);

  const [activeTab, setActiveTab] = useState<WorkspaceTab>("dossier");
  const [selectedCategory, setSelectedCategory] = useState<"all" | CategoryId>(
    "all"
  );
  const [selectedEra, setSelectedEra] = useState<"all" | EraId>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("checklist");
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyStarred, setOnlyStarred] = useState(false);
  const [onlyWithNotes, setOnlyWithNotes] = useState(false);

  const [expandedIds, setExpandedIds] = useState<number[]>(() =>
    initialItems
      .filter((i) => ["01", "05", "12", "26", "29", "32"].includes(i.code))
      .map((i) => i.id)
  );

  const [activeEpisodeId, setActiveEpisodeId] = useState<number | null>(
    initialEpisodes[0]?.id ?? null
  );

  const [isExportOpen, setIsExportOpen] = useState(false);
  const [exportInitialMode, setExportInitialMode] =
    useState<ExportMode>("all");

  const [isItemFormOpen, setIsItemFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<DossierItem | null>(null);

  const refreshDossier = async () => {
    const res = await fetch("/api/dossier", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      setItems(data.items);
      setGlossary(data.glossary);
      setEpisodes(data.episodes);
    }
  };

  // Item CRUD handlers
  const handleToggleChecked = async (item: DossierItem) => {
    const next = !item.isChecked;
    setItems((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, isChecked: next } : i))
    );
    await fetch(`/api/items/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isChecked: next }),
    });
  };

  const handleToggleStarred = async (item: DossierItem) => {
    const next = !item.isStarred;
    setItems((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, isStarred: next } : i))
    );
    await fetch(`/api/items/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isStarred: next }),
    });
  };

  const handleSaveCreatorNote = async (itemId: number, creatorNote: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, creatorNote } : i))
    );
    await fetch(`/api/items/${itemId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ creatorNote }),
    });
  };

  const handleResetChecked = async () => {
    setItems((prev) => prev.map((i) => ({ ...i, isChecked: false })));
    await fetch("/api/items/reset-checked", { method: "POST" });
  };

  const handleSaveItemForm = async (payload: {
    id?: number;
    yearLabel: string;
    era: EraId;
    category: CategoryId;
    title: string;
    spanishTerm: string;
    audienceHook: string;
    summary: string;
    details: string[];
    perspectives: string;
    tags: string[];
    sourceName: string;
    sourceUrl: string;
    creatorNote: string;
  }) => {
    const sources = [
      {
        name: payload.sourceName,
        note: "创作者录入/编辑",
        url: payload.sourceUrl || undefined,
      },
    ];

    if (payload.id) {
      await fetch(`/api/items/${payload.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          yearLabel: payload.yearLabel,
          era: payload.era,
          category: payload.category,
          title: payload.title,
          spanishTerm: payload.spanishTerm,
          audienceHook: payload.audienceHook,
          summary: payload.summary,
          details: payload.details,
          perspectives: payload.perspectives,
          tags: payload.tags,
          sources,
          creatorNote: payload.creatorNote,
        }),
      });
    } else {
      const res = await fetch("/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          yearLabel: payload.yearLabel,
          era: payload.era,
          category: payload.category,
          title: payload.title,
          spanishTerm: payload.spanishTerm,
          audienceHook: payload.audienceHook,
          summary: payload.summary,
          details: payload.details,
          perspectives: payload.perspectives,
          tags: payload.tags,
          sources,
          creatorNote: payload.creatorNote,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.item?.id) {
          setExpandedIds((prev) => [...prev, data.item.id]);
        }
      }
    }
    await refreshDossier();
  };

  const handleDeleteItem = async (itemId: number) => {
    await fetch(`/api/items/${itemId}`, { method: "DELETE" });
    await refreshDossier();
  };

  // Glossary handlers
  const handleAddGlossaryTerm = async (payload: {
    term: string;
    literal: string;
    explanation: string;
    source: string;
    categoryTag: string;
  }) => {
    await fetch("/api/glossary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    await refreshDossier();
  };

  const handleDeleteGlossaryTerm = async (id: number) => {
    await fetch(`/api/glossary/${id}`, { method: "DELETE" });
    await refreshDossier();
  };

  // Episode handlers
  const handleCreateEpisode = async (payload: {
    episodeNumber?: number;
    seasonTitle: string;
    title: string;
    subtitle: string;
    targetDuration: string;
  }) => {
    const res = await fetch("/api/episodes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    await refreshDossier();
    return data.episode.id as number;
  };

  const handleUpdateEpisode = async (
    episodeId: number,
    payload: Partial<{
      episodeNumber: number;
      seasonTitle: string;
      title: string;
      subtitle: string;
      status: EpisodeStatus;
      targetDuration: string;
      openingHook: string;
      narrativeArc: string;
      bRollIdeas: string;
    }>
  ) => {
    await fetch(`/api/episodes/${episodeId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    await refreshDossier();
  };

  const handleDeleteEpisode = async (episodeId: number) => {
    await fetch(`/api/episodes/${episodeId}`, { method: "DELETE" });
    if (activeEpisodeId === episodeId) {
      const remaining = episodes.filter((e) => e.id !== episodeId);
      setActiveEpisodeId(remaining[0]?.id ?? null);
    }
    await refreshDossier();
  };

  const handleAddItemToEpisode = async (
    episodeId: number,
    checklistItemId: number,
    segmentRole = "主线叙事",
    angleNote = ""
  ) => {
    await fetch(`/api/episodes/${episodeId}/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ checklistItemId, segmentRole, angleNote }),
    });
    await refreshDossier();
  };

  const handleUpdateEpisodeLink = async (
    episodeId: number,
    linkId: number,
    payload: {
      segmentRole?: string;
      angleNote?: string;
      direction?: "up" | "down";
    }
  ) => {
    await fetch(`/api/episodes/${episodeId}/items/${linkId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    await refreshDossier();
  };

  const handleRemoveEpisodeLink = async (episodeId: number, linkId: number) => {
    await fetch(`/api/episodes/${episodeId}/items/${linkId}`, {
      method: "DELETE",
    });
    await refreshDossier();
  };

  // Derived stats and filters
  const checkedCount = useMemo(
    () => items.filter((i) => i.isChecked).length,
    [items]
  );
  const starredCount = useMemo(
    () => items.filter((i) => i.isStarred).length,
    [items]
  );
  const notedCount = useMemo(
    () => items.filter((i) => i.creatorNote.trim().length > 0).length,
    [items]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<"all" | CategoryId, number> = {
      all: items.length,
      history: 0,
      daily: 0,
      culture: 0,
      recent: 0,
    };
    items.forEach((item) => {
      counts[item.category] += 1;
    });
    return counts;
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      if (selectedEra !== "all" && item.era !== selectedEra) {
        return false;
      }
      if (onlyStarred && !item.isStarred) {
        return false;
      }
      if (onlyWithNotes && !item.creatorNote.trim()) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.code,
        item.yearLabel,
        item.title,
        item.spanishTerm || "",
        item.audienceHook,
        item.summary,
        ...item.details,
        item.perspectives || "",
        item.creatorNote,
        ...item.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [
    items,
    selectedCategory,
    selectedEra,
    onlyStarred,
    onlyWithNotes,
    searchQuery,
  ]);

  const timelineGroups = useMemo(() => {
    return ERA_ORDER.map((era) => ({
      era,
      label: ERA_LABELS[era],
      items: filteredItems.filter((item) => item.era === era),
    })).filter((g) => g.items.length > 0);
  }, [filteredItems]);

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const expandAllVisible = () => {
    setExpandedIds(filteredItems.map((i) => i.id));
  };

  const collapseAll = () => {
    setExpandedIds([]);
  };

  const allVisibleExpanded =
    filteredItems.length > 0 &&
    filteredItems.every((item) => expandedIds.includes(item.id));

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C1B18]">
      {/* Top Editorial Banner */}
      <header className="border-b border-[#E6DFD3] bg-[#F5F0E6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#C44D34]/10 border border-[#C44D34]/25 px-3 py-1 text-xs font-semibold text-[#A13822]">
              <ListChecks className="w-3.5 h-3.5" />
              <span>古巴全景档案与长系列策划工作台 · 1898–2026</span>
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setEditingItem(null);
                  setIsItemFormOpen(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#C44D34]/35 bg-white px-3.5 py-2 text-xs font-semibold text-[#A13822] hover:bg-[#FAF7F2] transition-colors shadow-xs"
              >
                <FilePlus2 className="w-3.5 h-3.5" />
                <span>新增档案条目</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setExportInitialMode(
                    activeTab === "episodes" ? "series" : "all"
                  );
                  setIsExportOpen(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1B18] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#33312B] transition-colors shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>导出 Markdown 底稿</span>
              </button>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#1C1B18] leading-tight max-w-4xl">
            被距离与封锁遮蔽的加勒比岛国：古巴百年大事件、民间“小事”与超长系列分集工作台
          </h1>

          <p className="mt-4 text-sm sm:text-base text-[#4A463E] leading-relaxed max-w-3xl">
            在原有 28 项核心档案基础上，本工作台新增了{" "}
            <strong className="font-semibold text-[#1C1B18]">
              1898–1958 革命前传、安哥拉冷战出兵、雪茄车间朗读者、《乐满哈瓦那》、普拉多换房大会、土发明与美食体育
            </strong>{" "}
            等深度素材（共 {items.length} 条），并内置{" "}
            <strong className="font-semibold text-[#1C1B18]">
              PostgreSQL 持久化的长系列分集策划台
            </strong>
            ——你可以直接围绕这些条目编排第1集到第N集的叙事主线、开篇钩子与讲稿批注。
          </p>

          {/* Source Attribution & Neutrality Notice */}
          <div className="mt-5 rounded-xl border border-[#DCE6E7] bg-white/85 px-4 py-3 flex items-start gap-3 max-w-4xl">
            <ShieldCheck className="w-4 h-4 text-[#1F6E78] shrink-0 mt-0.5" />
            <p className="text-xs text-[#3E4C4E] leading-relaxed">
              <strong className="text-[#1F6E78]">信源归属与中立编纂说明：</strong>
              本档案核心史实与统计主要引用自{" "}
              <span className="font-medium">
                BBC News、路透社（Reuters）、美联社（AP）、美国外交关系委员会（CFR）、UNESCO、Freedom
                House、大英百科全书、NPR、哈佛大学魏德海中心、New Scientist
              </span>{" "}
              以及 <span className="font-medium">古巴国家统计局（ONEI）</span>
              。涉及争议议题均同步保留官方、当地民众与外部观察者多方视角。
            </p>
          </div>

          {/* 4 Snapshot Metrics */}
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-xl border border-[#E6DFD3] bg-white p-3.5">
              <div className="text-[11px] font-medium text-[#6B665D]">
                档案时间跨度（含前传）
              </div>
              <div className="mt-1 text-xl font-bold font-mono-code text-[#1C1B18]">
                1898–2026
              </div>
              <div className="mt-0.5 text-xs text-[#8A8479]">
                已收录 {items.length} 项历史与民间观察
              </div>
            </div>

            <div className="rounded-xl border border-[#E6DFD3] bg-white p-3.5">
              <div className="text-[11px] font-medium text-[#6B665D]">
                官方常住人口（ONEI 2025年底）
              </div>
              <div className="mt-1 text-xl font-bold font-mono-code text-[#C44D34]">
                ~943 万
              </div>
              <div className="mt-0.5 text-xs text-[#8A8479]">
                人口学家估算实际常住约800万
              </div>
            </div>

            <div className="rounded-xl border border-[#E6DFD3] bg-white p-3.5">
              <div className="text-[11px] font-medium text-[#6B665D]">
                系列分集策划进度
              </div>
              <div className="mt-1 text-xl font-bold font-mono-code text-[#1F6E78]">
                {episodes.length} 集规划
              </div>
              <div className="mt-0.5 text-xs text-[#8A8479]">
                本地高频词典已扩充至 {glossary.length} 词
              </div>
            </div>

            <div className="rounded-xl border border-[#E6DFD3] bg-white p-3.5">
              <div className="text-[11px] font-medium text-[#6B665D]">
                阅读进度与讲稿收藏
              </div>
              <div className="mt-1 text-xl font-bold font-mono-code text-[#B8862D]">
                {checkedCount} / {items.length}
              </div>
              <div className="mt-0.5 text-xs text-[#8A8479]">
                收藏 {starredCount} 项 · 含批注 {notedCount} 项
              </div>
            </div>
          </div>

          {/* Primary Workspace Tabs */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("dossier")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                activeTab === "dossier"
                  ? "bg-[#1C1B18] text-white shadow-sm"
                  : "bg-white text-[#4A463E] border border-[#E6DFD3] hover:bg-[#FAF7F2]"
              }`}
            >
              <ListChecks className="w-4 h-4" />
              <span>全景档案清单（{items.length}）</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("episodes")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                activeTab === "episodes"
                  ? "bg-[#C44D34] text-white shadow-sm"
                  : "bg-white text-[#4A463E] border border-[#E6DFD3] hover:bg-[#FAF7F2]"
              }`}
            >
              <Clapperboard className="w-4 h-4" />
              <span>长系列分集策划台（{episodes.length} 集）</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("reference")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                activeTab === "reference"
                  ? "bg-[#1F6E78] text-white shadow-sm"
                  : "bg-white text-[#4A463E] border border-[#E6DFD3] hover:bg-[#FAF7F2]"
              }`}
            >
              <BookMarked className="w-4 h-4" />
              <span>民间词典（{glossary.length}）与变迁对照表</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeTab === "dossier" && (
          <>
            <PhotoStrip />

            {/* Sticky Filter & Toolbar */}
            <div className="sticky top-2 z-30 mb-6 rounded-2xl border border-[#E6DFD3] bg-white/95 backdrop-blur-md p-3.5 sm:p-4 shadow-sm space-y-3">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                {/* Category Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("all")}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                      selectedCategory === "all"
                        ? "bg-[#1C1B18] text-white"
                        : "bg-[#FAF7F2] text-[#4A463E] hover:bg-[#EFE9DF]"
                    }`}
                  >
                    全部（{categoryCounts.all}）
                  </button>
                  {(["history", "daily", "culture", "recent"] as CategoryId[]).map(
                    (catId) => {
                      const meta = CATEGORY_META[catId];
                      const active = selectedCategory === catId;
                      return (
                        <button
                          key={catId}
                          type="button"
                          onClick={() => setSelectedCategory(catId)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                            active
                              ? "bg-[#1C1B18] text-white border-[#1C1B18]"
                              : "bg-white text-[#4A463E] border-[#E6DFD3] hover:bg-[#FAF7F2]"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              active ? "bg-white" : meta.dotClass
                            }`}
                          />
                          <span>{meta.label}</span>
                          <span className="opacity-70">
                            ({categoryCounts[catId]})
                          </span>
                        </button>
                      );
                    }
                  )}
                </div>

                {/* Search & Mode Controls */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative flex-1 sm:flex-initial sm:w-56">
                    <Search className="w-3.5 h-3.5 text-[#8A8479] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="搜索：雪茄、停电、换房、批注..."
                      className="w-full rounded-xl border border-[#E6DFD3] bg-[#FAF7F2] pl-8 pr-7 py-1.5 text-xs text-[#1C1B18] placeholder:text-[#8A8479] focus:outline-none focus:ring-2 focus:ring-[#C44D34]/30 focus:bg-white"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8A8479] hover:text-[#1C1B18]"
                        aria-label="清空搜索"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* View Mode Switcher */}
                  <div className="inline-flex rounded-xl border border-[#E6DFD3] bg-[#FAF7F2] p-0.5">
                    <button
                      type="button"
                      onClick={() => setViewMode("checklist")}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                        viewMode === "checklist"
                          ? "bg-white text-[#1C1B18] shadow-xs"
                          : "text-[#6B665D] hover:text-[#1C1B18]"
                      }`}
                    >
                      <ListChecks className="w-3.5 h-3.5" />
                      <span>清单</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("timeline")}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                        viewMode === "timeline"
                          ? "bg-white text-[#1C1B18] shadow-xs"
                          : "text-[#6B665D] hover:text-[#1C1B18]"
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>时间轴</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Era Filter Row */}
              <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#EFE9DF]">
                <span className="text-[11px] font-medium text-[#8A8479] mr-1">
                  时期筛选：
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedEra("all")}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${
                    selectedEra === "all"
                      ? "bg-[#1F6E78] text-white"
                      : "bg-[#FAF7F2] text-[#5A5449] hover:bg-[#EFE9DF]"
                  }`}
                >
                  全部时期
                </button>
                {ERA_ORDER.map((eraId) => (
                  <button
                    key={eraId}
                    type="button"
                    onClick={() => setSelectedEra(eraId)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${
                      selectedEra === eraId
                        ? "bg-[#1F6E78] text-white"
                        : "bg-[#FAF7F2] text-[#5A5449] hover:bg-[#EFE9DF]"
                    }`}
                  >
                    {ERA_SHORT_LABELS[eraId]}
                  </button>
                ))}
              </div>

              {/* Secondary Utility Row */}
              <div className="pt-2 border-t border-[#EFE9DF] flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-[#6B665D]">
                  <Info className="w-3.5 h-3.5 text-[#1F6E78]" />
                  <span>
                    当前显示{" "}
                    <strong className="text-[#1C1B18]">
                      {filteredItems.length}
                    </strong>{" "}
                    条目（可直接点击“+ 加入分集”或展开写讲稿批注）
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setOnlyStarred((v) => !v)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border transition-colors ${
                      onlyStarred
                        ? "bg-[#B8862D]/15 text-[#7E5712] border-[#B8862D]/40 font-medium"
                        : "bg-white text-[#6B665D] border-[#E6DFD3] hover:bg-[#FAF7F2]"
                    }`}
                  >
                    <Bookmark
                      className={`w-3 h-3 ${onlyStarred ? "fill-current" : ""}`}
                    />
                    <span>只看选题收藏（{starredCount}）</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOnlyWithNotes((v) => !v)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border transition-colors ${
                      onlyWithNotes
                        ? "bg-[#5B4B8A]/12 text-[#473970] border-[#5B4B8A]/35 font-medium"
                        : "bg-white text-[#6B665D] border-[#E6DFD3] hover:bg-[#FAF7F2]"
                    }`}
                  >
                    <PenLine className="w-3 h-3" />
                    <span>含批注（{notedCount}）</span>
                  </button>

                  <button
                    type="button"
                    onClick={
                      allVisibleExpanded ? collapseAll : expandAllVisible
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E6DFD3] bg-white text-[#4A463E] hover:bg-[#FAF7F2] transition-colors"
                  >
                    {allVisibleExpanded ? (
                      <>
                        <Minimize2 className="w-3 h-3" />
                        <span>全部折叠</span>
                      </>
                    ) : (
                      <>
                        <Expand className="w-3 h-3" />
                        <span>展开全部</span>
                      </>
                    )}
                  </button>

                  {checkedCount > 0 && (
                    <button
                      type="button"
                      onClick={handleResetChecked}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[#8A8479] hover:text-[#1C1B18] transition-colors"
                      title="重置已读勾选"
                    >
                      <CheckCheck className="w-3 h-3" />
                      <span>重置进度</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Checklist / Timeline Content */}
            {filteredItems.length === 0 ? (
              <div className="rounded-2xl border border-[#E6DFD3] bg-white p-12 text-center">
                <p className="text-base font-semibold text-[#1C1B18]">
                  没有找到匹配的条目
                </p>
                <p className="mt-1 text-xs text-[#6B665D]">
                  试试清空搜索关键词或切换全部分类/时期查看。
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedEra("all");
                    setSearchQuery("");
                    setOnlyStarred(false);
                    setOnlyWithNotes(false);
                  }}
                  className="mt-4 px-4 py-2 rounded-xl bg-[#1C1B18] text-white text-xs font-medium hover:bg-[#33312B]"
                >
                  重置所有筛选条件
                </button>
              </div>
            ) : viewMode === "checklist" ? (
              <div className="space-y-4">
                {filteredItems.map((item) => (
                  <ChecklistCard
                    key={item.id}
                    item={item}
                    episodes={episodes}
                    isExpanded={expandedIds.includes(item.id)}
                    onToggleExpand={() => toggleExpand(item.id)}
                    onToggleChecked={() => handleToggleChecked(item)}
                    onToggleStarred={() => handleToggleStarred(item)}
                    onSaveCreatorNote={(note) =>
                      handleSaveCreatorNote(item.id, note)
                    }
                    onAssignToEpisode={(epId) =>
                      handleAddItemToEpisode(epId, item.id)
                    }
                    onEditItem={() => {
                      setEditingItem(item);
                      setIsItemFormOpen(true);
                    }}
                    onDeleteItem={() => handleDeleteItem(item.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-10">
                {timelineGroups.map((group) => (
                  <section key={group.era} className="relative">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="w-3 h-3 rounded-full bg-[#C44D34] ring-4 ring-[#C44D34]/15" />
                      <h2 className="text-lg sm:text-xl font-bold text-[#1C1B18]">
                        {group.label}
                      </h2>
                      <span className="text-xs font-mono-code text-[#8A8479]">
                        ({group.items.length} 条)
                      </span>
                    </div>
                    <div className="pl-4 sm:pl-6 border-l-2 border-[#E2D9CA] space-y-4">
                      {group.items.map((item) => (
                        <ChecklistCard
                          key={item.id}
                          item={item}
                          episodes={episodes}
                          isExpanded={expandedIds.includes(item.id)}
                          onToggleExpand={() => toggleExpand(item.id)}
                          onToggleChecked={() => handleToggleChecked(item)}
                          onToggleStarred={() => handleToggleStarred(item)}
                          onSaveCreatorNote={(note) =>
                            handleSaveCreatorNote(item.id, note)
                          }
                          onAssignToEpisode={(epId) =>
                            handleAddItemToEpisode(epId, item.id)
                          }
                          onEditItem={() => {
                            setEditingItem(item);
                            setIsItemFormOpen(true);
                          }}
                          onDeleteItem={() => handleDeleteItem(item.id)}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "episodes" && (
          <EpisodePlanner
            episodes={episodes}
            allItems={items}
            activeEpisodeId={activeEpisodeId}
            onSelectEpisode={setActiveEpisodeId}
            onCreateEpisode={handleCreateEpisode}
            onUpdateEpisode={handleUpdateEpisode}
            onDeleteEpisode={handleDeleteEpisode}
            onAddItemToEpisode={handleAddItemToEpisode}
            onUpdateEpisodeLink={handleUpdateEpisodeLink}
            onRemoveEpisodeLink={handleRemoveEpisodeLink}
            onExportEpisode={(epId) => {
              setActiveEpisodeId(epId);
              setExportInitialMode("episode");
              setIsExportOpen(true);
            }}
            onExportSeries={() => {
              setExportInitialMode("series");
              setIsExportOpen(true);
            }}
          />
        )}

        {activeTab === "reference" && (
          <div className="space-y-8">
            <TimelineMatrixSection />
            <GlossarySection
              glossary={glossary}
              onAddTerm={handleAddGlossaryTerm}
              onDeleteTerm={handleDeleteGlossaryTerm}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-14 border-t border-[#E6DFD3] bg-[#F5F0E6] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B665D]">
          <p>
            古巴全景档案与超长系列策划工作台 · 数据持久存储于 PostgreSQL（支持持续扩充新集与田野笔记）。
          </p>
          <p>图片均来自 Pexels 授权纪实摄影，数据标注原始信源。</p>
        </div>
      </footer>

      {/* Modals */}
      <ExportModal
        isOpen={isExportOpen}
        initialMode={exportInitialMode}
        onClose={() => setIsExportOpen(false)}
        allItems={items}
        episodes={episodes}
        activeEpisodeId={activeEpisodeId}
      />

      <ItemFormModal
        isOpen={isItemFormOpen}
        editingItem={editingItem}
        onClose={() => {
          setIsItemFormOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSaveItemForm}
      />
    </div>
  );
};
