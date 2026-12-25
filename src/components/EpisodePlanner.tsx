"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  Clapperboard,
  Clock,
  CornerDownRight,
  Download,
  Film,
  Layers,
  ListPlus,
  Plus,
  Save,
  Search,
  Sparkles,
  Target,
  Trash2,
  Video,
  X,
} from "lucide-react";
import {
  CATEGORY_META,
  type DossierItem,
  EPISODE_STATUS_META,
  type EpisodeStatus,
  type EpisodeWithItems,
  SEASON_PRESETS,
  SEGMENT_ROLES,
} from "@/lib/cubaMeta";

interface EpisodePlannerProps {
  episodes: EpisodeWithItems[];
  allItems: DossierItem[];
  activeEpisodeId: number | null;
  onSelectEpisode: (id: number) => void;
  onCreateEpisode: (payload: {
    seasonNumber?: number;
    episodeNumber?: number;
    seasonTitle: string;
    title: string;
    subtitle: string;
    targetDuration: string;
  }) => Promise<number>;
  onUpdateEpisode: (
    episodeId: number,
    payload: Partial<{
      seasonNumber: number;
      episodeNumber: number;
      seasonTitle: string;
      title: string;
      subtitle: string;
      status: EpisodeStatus;
      targetDuration: string;
      keyTakeaway: string;
      openingHook: string;
      narrativeArc: string;
      bRollIdeas: string;
      cliffhanger: string;
    }>
  ) => Promise<void>;
  onDeleteEpisode: (episodeId: number) => Promise<void>;
  onAddItemToEpisode: (
    episodeId: number,
    checklistItemId: number,
    segmentRole: string,
    angleNote: string
  ) => Promise<void>;
  onUpdateEpisodeLink: (
    episodeId: number,
    linkId: number,
    payload: {
      segmentRole?: string;
      angleNote?: string;
      direction?: "up" | "down";
    }
  ) => Promise<void>;
  onRemoveEpisodeLink: (episodeId: number, linkId: number) => Promise<void>;
  onExportEpisode: (episodeId: number) => void;
  onExportSeries: () => void;
}

export const EpisodePlanner: React.FC<EpisodePlannerProps> = ({
  episodes,
  allItems,
  activeEpisodeId,
  onSelectEpisode,
  onCreateEpisode,
  onUpdateEpisode,
  onDeleteEpisode,
  onAddItemToEpisode,
  onUpdateEpisodeLink,
  onRemoveEpisodeLink,
  onExportEpisode,
  onExportSeries,
}) => {
  const [selectedSeasonFilter, setSelectedSeasonFilter] = useState<
    "all" | number
  >("all");

  const seasonGroups = useMemo(() => {
    const map = new Map<
      number,
      { seasonNumber: number; seasonTitle: string; eps: EpisodeWithItems[] }
    >();
    episodes.forEach((ep) => {
      const existing = map.get(ep.seasonNumber);
      if (existing) {
        existing.eps.push(ep);
      } else {
        map.set(ep.seasonNumber, {
          seasonNumber: ep.seasonNumber,
          seasonTitle: ep.seasonTitle,
          eps: [ep],
        });
      }
    });
    return Array.from(map.values()).sort(
      (a, b) => a.seasonNumber - b.seasonNumber
    );
  }, [episodes]);

  const visibleSeasonGroups = useMemo(() => {
    if (selectedSeasonFilter === "all") return seasonGroups;
    return seasonGroups.filter((g) => g.seasonNumber === selectedSeasonFilter);
  }, [seasonGroups, selectedSeasonFilter]);

  const activeEpisode = useMemo(() => {
    if (activeEpisodeId) {
      return (
        episodes.find((e) => e.id === activeEpisodeId) ?? episodes[0] ?? null
      );
    }
    return episodes[0] ?? null;
  }, [episodes, activeEpisodeId]);

  const itemMap = useMemo(
    () => new Map(allItems.map((i) => [i.id, i])),
    [allItems]
  );

  // Map checklistItemId -> list of episodeNumbers using it
  const itemUsageMap = useMemo(() => {
    const map = new Map<number, number[]>();
    episodes.forEach((ep) => {
      ep.items.forEach((link) => {
        const arr = map.get(link.checklistItemId) ?? [];
        arr.push(ep.episodeNumber);
        map.set(link.checklistItemId, arr);
      });
    });
    return map;
  }, [episodes]);

  // Episode edit drafts
  const [seasonNumDraft, setSeasonNumDraft] = useState(1);
  const [seasonDraft, setSeasonDraft] = useState("");
  const [epNumDraft, setEpNumDraft] = useState(1);
  const [titleDraft, setTitleDraft] = useState("");
  const [subtitleDraft, setSubtitleDraft] = useState("");
  const [durationDraft, setDurationDraft] = useState("");
  const [statusDraft, setStatusDraft] = useState<EpisodeStatus>("planning");
  const [takeawayDraft, setTakeawayDraft] = useState("");
  const [hookDraft, setHookDraft] = useState("");
  const [arcDraft, setArcDraft] = useState("");
  const [bRollDraft, setBRollDraft] = useState("");
  const [cliffhangerDraft, setCliffhangerDraft] = useState("");
  const [savingEp, setSavingEp] = useState(false);
  const [epSavedToast, setEpSavedToast] = useState(false);

  // Angle note drafts per link id
  const [angleDrafts, setAngleDrafts] = useState<Record<number, string>>({});

  // Create new episode modal
  const [showNewEpModal, setShowNewEpModal] = useState(false);
  const [newEpSeasonNum, setNewEpSeasonNum] = useState(3);
  const [newEpSeason, setNewEpSeason] = useState(
    SEASON_PRESETS[2].seasonTitle
  );
  const [newEpTitle, setNewEpTitle] = useState("");
  const [newEpSubtitle, setNewEpSubtitle] = useState("");
  const [newEpDuration, setNewEpDuration] = useState("20–25 分钟");
  const [creatingEp, setCreatingEp] = useState(false);

  // Picker modal to add dossier items into active episode
  const [showPicker, setShowPicker] = useState(false);
  const [pickerQuery, setPickerQuery] = useState("");
  const [pickerOnlyUnused, setPickerOnlyUnused] = useState(false);

  useEffect(() => {
    if (!activeEpisode) return;
    setSeasonNumDraft(activeEpisode.seasonNumber);
    setSeasonDraft(activeEpisode.seasonTitle);
    setEpNumDraft(activeEpisode.episodeNumber);
    setTitleDraft(activeEpisode.title);
    setSubtitleDraft(activeEpisode.subtitle);
    setDurationDraft(activeEpisode.targetDuration);
    setStatusDraft(activeEpisode.status);
    setTakeawayDraft(activeEpisode.keyTakeaway);
    setHookDraft(activeEpisode.openingHook);
    setArcDraft(activeEpisode.narrativeArc);
    setBRollDraft(activeEpisode.bRollIdeas);
    setCliffhangerDraft(activeEpisode.cliffhanger);

    const nextAngles: Record<number, string> = {};
    activeEpisode.items.forEach((l) => {
      nextAngles[l.id] = l.angleNote;
    });
    setAngleDrafts(nextAngles);
  }, [activeEpisode]);

  const handleSaveEpisode = async () => {
    if (!activeEpisode) return;
    setSavingEp(true);
    try {
      await onUpdateEpisode(activeEpisode.id, {
        seasonNumber: seasonNumDraft,
        episodeNumber: epNumDraft,
        seasonTitle: seasonDraft,
        title: titleDraft,
        subtitle: subtitleDraft,
        targetDuration: durationDraft,
        status: statusDraft,
        keyTakeaway: takeawayDraft,
        openingHook: hookDraft,
        narrativeArc: arcDraft,
        bRollIdeas: bRollDraft,
        cliffhanger: cliffhangerDraft,
      });
      setEpSavedToast(true);
      setTimeout(() => setEpSavedToast(false), 1800);
    } finally {
      setSavingEp(false);
    }
  };

  const handleCreateNewEpisode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEpTitle.trim()) return;
    setCreatingEp(true);
    try {
      const nextNum =
        episodes.reduce((acc, ep) => Math.max(acc, ep.episodeNumber), 0) + 1;
      const newId = await onCreateEpisode({
        seasonNumber: newEpSeasonNum,
        episodeNumber: nextNum,
        seasonTitle:
          newEpSeason.trim() || `第${newEpSeasonNum}季：扩展专题`,
        title: newEpTitle.trim(),
        subtitle: newEpSubtitle.trim(),
        targetDuration: newEpDuration.trim() || "20–25 分钟",
      });
      onSelectEpisode(newId);
      setNewEpTitle("");
      setNewEpSubtitle("");
      setShowNewEpModal(false);
    } finally {
      setCreatingEp(false);
    }
  };

  const pickerFilteredItems = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    return allItems.filter((item) => {
      if (pickerOnlyUnused && (itemUsageMap.get(item.id)?.length ?? 0) > 0) {
        return false;
      }
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [allItems, pickerQuery, pickerOnlyUnused, itemUsageMap]);

  // Series production stats
  const seriesStats = useMemo(() => {
    const statusCounts: Record<EpisodeStatus, number> = {
      planning: 0,
      scripting: 0,
      filming: 0,
      published: 0,
    };
    let estimatedTotalMin = 0;
    const uniqueItemIds = new Set<number>();

    episodes.forEach((ep) => {
      statusCounts[ep.status] = (statusCounts[ep.status] ?? 0) + 1;
      const nums = ep.targetDuration.match(/\d+/g);
      if (nums && nums.length > 0) {
        const avg =
          nums.length >= 2
            ? (Number(nums[0]) + Number(nums[1])) / 2
            : Number(nums[0]);
        estimatedTotalMin += avg;
      }
      ep.items.forEach((l) => uniqueItemIds.add(l.checklistItemId));
    });

    return {
      statusCounts,
      estimatedHours: (estimatedTotalMin / 60).toFixed(1),
      coveredItems: uniqueItemIds.size,
      totalItems: allItems.length,
    };
  }, [episodes, allItems.length]);

  // Coverage stats for active episode
  const activeCategoryBreakdown = useMemo(() => {
    const counts = { history: 0, daily: 0, culture: 0, recent: 0 };
    if (!activeEpisode) return counts;
    activeEpisode.items.forEach((l) => {
      const it = itemMap.get(l.checklistItemId);
      if (it) counts[it.category] += 1;
    });
    return counts;
  }, [activeEpisode, itemMap]);

  return (
    <div className="space-y-6">
      {/* Series Top Bar & Progress */}
      <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C44D34]">
              <Clapperboard className="w-3.5 h-3.5" />
              <span>超长系列多季制作策划台 · 实时存入 PostgreSQL</span>
            </div>
            <h2 className="mt-1 text-lg sm:text-xl font-bold text-[#1C1B18]">
              已规划 {seasonGroups.length} 季 · {episodes.length} 集（预计总片长约{" "}
              {seriesStats.estimatedHours} 小时）
            </h2>
            <p className="mt-0.5 text-xs text-[#6B665D]">
              档案素材覆盖率：{seriesStats.coveredItems} /{" "}
              {seriesStats.totalItems} 项已分配到具体分集 · 支持按季筛选、防重复检测与下集悬念衔接
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onExportSeries}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6DFD3] bg-[#FAF7F2] px-3.5 py-2 text-xs font-semibold text-[#1C1B18] hover:bg-[#EFE9DF] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>导出全系列策划案</span>
            </button>

            <button
              type="button"
              onClick={() => setShowNewEpModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#C44D34] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#A63D27] transition-colors shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>新建分集 / 开新季</span>
            </button>
          </div>
        </div>

        {/* Status Pipeline + Season Filter Pills */}
        <div className="pt-3 border-t border-[#EFE9DF] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedSeasonFilter("all")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                selectedSeasonFilter === "all"
                  ? "bg-[#1C1B18] text-white"
                  : "bg-[#FAF7F2] text-[#4A463E] hover:bg-[#EFE9DF]"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>全部季别（{episodes.length} 集）</span>
            </button>
            {seasonGroups.map((g) => (
              <button
                key={g.seasonNumber}
                type="button"
                onClick={() => setSelectedSeasonFilter(g.seasonNumber)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  selectedSeasonFilter === g.seasonNumber
                    ? "bg-[#1F6E78] text-white"
                    : "bg-[#FAF7F2] text-[#4A463E] hover:bg-[#EFE9DF]"
                }`}
              >
                第 {g.seasonNumber} 季（{g.eps.length} 集）
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            {(
              [
                "published",
                "filming",
                "scripting",
                "planning",
              ] as EpisodeStatus[]
            ).map((st) => {
              const meta = EPISODE_STATUS_META[st];
              return (
                <span
                  key={st}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-medium ${meta.badgeClass}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${meta.dotClass}`} />
                  {meta.label} {seriesStats.statusCounts[st]}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Split Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Episode List Grouped by Season */}
        <aside className="lg:col-span-4 space-y-5 lg:max-h-[82vh] lg:overflow-y-auto lg:pr-1">
          {visibleSeasonGroups.map((group) => (
            <div key={group.seasonNumber} className="space-y-2.5">
              <div className="sticky top-0 z-10 rounded-xl bg-[#EFE9DF]/95 backdrop-blur-xs px-3 py-2 border border-[#DFD6C7] flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#1C1B18] truncate">
                  {group.seasonTitle}
                </span>
                <span className="font-mono-code text-[11px] font-semibold text-[#6B665D] shrink-0">
                  {group.eps.length} 集
                </span>
              </div>

              <div className="space-y-2">
                {group.eps.map((ep) => {
                  const isActive = activeEpisode?.id === ep.id;
                  const statusMeta =
                    EPISODE_STATUS_META[ep.status] ??
                    EPISODE_STATUS_META.planning;
                  return (
                    <button
                      key={ep.id}
                      type="button"
                      onClick={() => onSelectEpisode(ep.id)}
                      className={`w-full text-left rounded-2xl border p-3.5 transition-all ${
                        isActive
                          ? "border-[#C44D34] bg-white shadow-sm ring-2 ring-[#C44D34]/15"
                          : "border-[#E6DFD3] bg-white/85 hover:bg-white hover:border-[#C44D34]/40"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-mono-code text-xs font-bold text-[#1F6E78]">
                          S{String(ep.seasonNumber).padStart(2, "0")} · EP
                          {String(ep.episodeNumber).padStart(2, "0")}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold border ${statusMeta.badgeClass}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${statusMeta.dotClass}`}
                          />
                          {statusMeta.label}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-[#1C1B18] leading-snug line-clamp-2">
                        {ep.title}
                      </h3>
                      {ep.subtitle && (
                        <p className="mt-1 text-[11px] text-[#6B665D] line-clamp-1">
                          {ep.subtitle}
                        </p>
                      )}
                      <div className="mt-2 pt-2 border-t border-[#EFE9DF] flex items-center justify-between text-[11px] text-[#8A8479]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {ep.targetDuration}
                        </span>
                        <span className="font-mono-code">
                          {ep.items.length} 条素材
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </aside>

        {/* Right Active Episode Studio */}
        {activeEpisode ? (
          <section className="lg:col-span-8 space-y-5">
            {/* Metadata + Narrative Canvas */}
            <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EFE9DF]">
                <div className="flex items-center gap-2">
                  <Film className="w-4 h-4 text-[#C44D34]" />
                  <span className="font-mono-code text-xs font-bold text-[#1F6E78]">
                    S{String(activeEpisode.seasonNumber).padStart(2, "0")} · EP
                    {String(activeEpisode.episodeNumber).padStart(2, "0")}
                  </span>
                  <span className="text-xs text-[#6B665D]">
                    分集脚本与承上启下结构设定
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onExportEpisode(activeEpisode.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE6E7] bg-[#F4F9F9] px-3 py-1.5 text-xs font-semibold text-[#1F6E78] hover:bg-[#E4F0F1] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>导出本集大纲</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveEpisode}
                    disabled={savingEp}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#1C1B18] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#33312B] disabled:opacity-50 transition-colors"
                  >
                    {epSavedToast ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                        <span>已保存</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-3.5 h-3.5" />
                        <span>{savingEp ? "保存中..." : "保存本集设定"}</span>
                      </>
                    )}
                  </button>

                  {episodes.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDeleteEpisode(activeEpisode.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#C44D34]/25 px-2.5 py-1.5 text-xs text-[#A13822] hover:bg-[#C44D34]/10 transition-colors"
                      title="删除该分集"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 text-xs">
                <div className="col-span-1">
                  <label className="block font-semibold text-[#4A463E] mb-1">
                    季号
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={seasonNumDraft}
                    onChange={(e) => setSeasonNumDraft(Number(e.target.value) || 1)}
                    className="w-full rounded-lg border border-[#E6DFD3] bg-[#FAF7F2] px-2.5 py-2 text-[#1C1B18]"
                  />
                </div>
                <div className="col-span-1">
                  <label className="block font-semibold text-[#4A463E] mb-1">
                    总集号
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={epNumDraft}
                    onChange={(e) => setEpNumDraft(Number(e.target.value) || 1)}
                    className="w-full rounded-lg border border-[#E6DFD3] bg-[#FAF7F2] px-2.5 py-2 text-[#1C1B18]"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block font-semibold text-[#4A463E] mb-1">
                    季别 / 子系列名称
                  </label>
                  <input
                    type="text"
                    value={seasonDraft}
                    onChange={(e) => setSeasonDraft(e.target.value)}
                    className="w-full rounded-lg border border-[#E6DFD3] bg-[#FAF7F2] px-3 py-2 text-[#1C1B18] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C44D34]/30"
                  />
                </div>
                <div className="col-span-1">
                  <label className="block font-semibold text-[#4A463E] mb-1">
                    制作状态
                  </label>
                  <select
                    value={statusDraft}
                    onChange={(e) =>
                      setStatusDraft(e.target.value as EpisodeStatus)
                    }
                    className="w-full rounded-lg border border-[#E6DFD3] bg-[#FAF7F2] px-2 py-2 text-[#1C1B18]"
                  >
                    {(
                      [
                        "planning",
                        "scripting",
                        "filming",
                        "published",
                      ] as EpisodeStatus[]
                    ).map((st) => (
                      <option key={st} value={st}>
                        {EPISODE_STATUS_META[st].label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-span-1">
                  <label className="block font-semibold text-[#4A463E] mb-1">
                    预计时长
                  </label>
                  <input
                    type="text"
                    value={durationDraft}
                    onChange={(e) => setDurationDraft(e.target.value)}
                    className="w-full rounded-lg border border-[#E6DFD3] bg-[#FAF7F2] px-2.5 py-2 text-[#1C1B18]"
                  />
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-[#4A463E] mb-1">
                    本集标题
                  </label>
                  <input
                    type="text"
                    value={titleDraft}
                    onChange={(e) => setTitleDraft(e.target.value)}
                    className="w-full rounded-lg border border-[#E6DFD3] bg-[#FAF7F2] px-3 py-2 text-sm font-bold text-[#1C1B18] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C44D34]/30"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#4A463E] mb-1">
                    副标题 / 核心主题
                  </label>
                  <input
                    type="text"
                    value={subtitleDraft}
                    onChange={(e) => setSubtitleDraft(e.target.value)}
                    className="w-full rounded-lg border border-[#E6DFD3] bg-[#FAF7F2] px-3 py-2 text-[#1C1B18] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C44D34]/30"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1 font-semibold text-[#5B4B8A] mb-1">
                    <Target className="w-3.5 h-3.5" />
                    <span>本集核心论点 / 一句话带走（Key Takeaway）</span>
                  </label>
                  <input
                    type="text"
                    value={takeawayDraft}
                    onChange={(e) => setTakeawayDraft(e.target.value)}
                    placeholder="观众看完这一集，脑海里最应该留下的核心认知是什么？"
                    className="w-full rounded-lg border border-[#E6DFD3] bg-[#FAF7F2] px-3 py-2 text-[#1C1B18] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5B4B8A]/30"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1 font-semibold text-[#A13822] mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>开篇钩子（Opening Hook · 前30秒怎么抓住观众）</span>
                  </label>
                  <textarea
                    rows={2}
                    value={hookDraft}
                    onChange={(e) => setHookDraft(e.target.value)}
                    placeholder="用一个反常识细节、街景切片或悬念问题开场..."
                    className="w-full rounded-lg border border-[#E6DFD3] bg-[#FAF7F2] px-3 py-2 text-[#1C1B18] leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C44D34]/30"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-[#4A463E] mb-1">
                      叙事主线结构（Narrative Arc）
                    </label>
                    <textarea
                      rows={3}
                      value={arcDraft}
                      onChange={(e) => setArcDraft(e.target.value)}
                      placeholder="1) 引入... 2) 转折... 3) 高潮/民间切面... 4) 结尾过渡..."
                      className="w-full rounded-lg border border-[#E6DFD3] bg-[#FAF7F2] px-3 py-2 text-[#1C1B18] leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C44D34]/30"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-1 font-semibold text-[#1F6E78] mb-1">
                      <Video className="w-3.5 h-3.5" />
                      <span>画面与 B-Roll 线索</span>
                    </label>
                    <textarea
                      rows={3}
                      value={bRollDraft}
                      onChange={(e) => setBRollDraft(e.target.value)}
                      placeholder="历史黑白影像、街景空镜、配给本特写、地图动画..."
                      className="w-full rounded-lg border border-[#E6DFD3] bg-[#FAF7F2] px-3 py-2 text-[#1C1B18] leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F6E78]/30"
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-1 font-semibold text-[#875F18] mb-1">
                    <CornerDownRight className="w-3.5 h-3.5" />
                    <span>下集悬念钩子 / 承上启下伏笔（Cliffhanger）</span>
                  </label>
                  <textarea
                    rows={2}
                    value={cliffhangerDraft}
                    onChange={(e) => setCliffhangerDraft(e.target.value)}
                    placeholder="片尾用什么悬念自然引出下一集？让长系列一集追一集..."
                    className="w-full rounded-lg border border-[#E6DFD3] bg-[#FFFDF8] px-3 py-2 text-[#1C1B18] leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B8862D]/30"
                  />
                </div>
              </div>
            </div>

            {/* Episode Rundown (Linked Items) */}
            <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 sm:p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-base font-bold text-[#1C1B18]">
                    本集素材编排顺序（{activeEpisode.items.length} 条）
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-[#6B665D]">
                    <span>题材配比：</span>
                    <span className="text-[#A13822]">
                      大事件 {activeCategoryBreakdown.history}
                    </span>
                    <span>·</span>
                    <span className="text-[#16545C]">
                      民间小事 {activeCategoryBreakdown.daily}
                    </span>
                    <span>·</span>
                    <span className="text-[#875F18]">
                      科教文化 {activeCategoryBreakdown.culture}
                    </span>
                    <span>·</span>
                    <span className="text-[#473970]">
                      近况观察 {activeCategoryBreakdown.recent}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowPicker(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1F6E78] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#17555D] transition-colors"
                >
                  <ListPlus className="w-3.5 h-3.5" />
                  <span>从档案库挑选加入</span>
                </button>
              </div>

              {activeEpisode.items.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#D8CFC0] bg-[#FAF7F2] p-8 text-center">
                  <p className="text-sm font-semibold text-[#1C1B18]">
                    这一集还没有编排任何档案条目
                  </p>
                  <p className="mt-1 text-xs text-[#6B665D]">
                    点击右上角“从档案库挑选加入”，或在全景档案卡片上点击“+ 加入分集”
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {activeEpisode.items.map((link, idx) => {
                    const item = itemMap.get(link.checklistItemId);
                    if (!item) return null;
                    const catMeta = CATEGORY_META[item.category];
                    const otherEps = (itemUsageMap.get(item.id) ?? []).filter(
                      (n) => n !== activeEpisode.episodeNumber
                    );
                    return (
                      <div
                        key={link.id}
                        className="rounded-xl border border-[#EFE9DF] bg-[#FAF7F2] p-4 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono-code text-xs font-bold text-[#8A8479]">
                              #{idx + 1}
                            </span>
                            <span className="font-mono-code text-xs font-semibold px-2 py-0.5 rounded bg-white border border-[#E6DFD3]">
                              档案 #{item.code}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium border ${catMeta.badgeClass}`}
                            >
                              {catMeta.shortLabel}
                            </span>
                            <select
                              value={link.segmentRole}
                              onChange={(e) =>
                                onUpdateEpisodeLink(activeEpisode.id, link.id, {
                                  segmentRole: e.target.value,
                                })
                              }
                              className="rounded-md border border-[#E6DFD3] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#1F6E78]"
                            >
                              {SEGMENT_ROLES.map((r) => (
                                <option key={r} value={r}>
                                  {r}
                                </option>
                              ))}
                            </select>

                            {otherEps.length > 0 && (
                              <span
                                className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono-code bg-[#B8862D]/12 text-[#875F18] border border-[#B8862D]/25"
                                title="该素材也在其他分集出现过，注意在下方写出不同的切入角度防重复"
                              >
                                另见 EP{otherEps.map((n) => String(n).padStart(2, "0")).join("/")}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() =>
                                onUpdateEpisodeLink(activeEpisode.id, link.id, {
                                  direction: "up",
                                })
                              }
                              className="p-1 rounded border border-[#E6DFD3] bg-white text-[#4A463E] hover:bg-[#EFE9DF] disabled:opacity-35"
                              title="上移"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === activeEpisode.items.length - 1}
                              onClick={() =>
                                onUpdateEpisodeLink(activeEpisode.id, link.id, {
                                  direction: "down",
                                })
                              }
                              className="p-1 rounded border border-[#E6DFD3] bg-white text-[#4A463E] hover:bg-[#EFE9DF] disabled:opacity-35"
                              title="下移"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onRemoveEpisodeLink(activeEpisode.id, link.id)
                              }
                              className="p-1 rounded border border-[#E6DFD3] bg-white text-[#A13822] hover:bg-[#C44D34]/10"
                              title="从本集移出"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <h4 className="text-sm font-bold text-[#1C1B18]">
                          {item.title}
                        </h4>

                        <p className="text-xs text-[#4A463E] leading-relaxed">
                          {item.audienceHook}
                        </p>

                        <div className="flex items-center gap-2 pt-1">
                          <input
                            type="text"
                            value={angleDrafts[link.id] ?? ""}
                            onChange={(e) =>
                              setAngleDrafts((prev) => ({
                                ...prev,
                                [link.id]: e.target.value,
                              }))
                            }
                            placeholder="写下这一条在本集的具体讲法 / 转场衔接句..."
                            className="flex-1 rounded-lg border border-[#E6DFD3] bg-white px-2.5 py-1.5 text-xs text-[#1C1B18] focus:outline-none focus:ring-2 focus:ring-[#1F6E78]/30"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateEpisodeLink(activeEpisode.id, link.id, {
                                angleNote: angleDrafts[link.id] ?? "",
                              })
                            }
                            className="rounded-lg border border-[#DCE6E7] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#1F6E78] hover:bg-[#EAF3F4]"
                          >
                            保存讲法
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        ) : null}
      </div>

      {/* New Episode Modal */}
      {showNewEpModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setShowNewEpModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#FAF7F2] border border-[#E6DFD3] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E6DFD3] bg-white">
              <h3 className="font-bold text-base text-[#1C1B18]">
                新建系列分集 / 开辟新季
              </h3>
              <button
                type="button"
                onClick={() => setShowNewEpModal(false)}
                className="p-1.5 rounded-lg text-[#6B665D] hover:bg-[#FAF7F2]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateNewEpisode} className="p-5 space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-[#4A463E] mb-1">
                  快速选择预设季别（或自定义第四季+）
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {SEASON_PRESETS.map((s) => (
                    <button
                      key={s.seasonNumber}
                      type="button"
                      onClick={() => {
                        setNewEpSeasonNum(s.seasonNumber);
                        setNewEpSeason(s.seasonTitle);
                      }}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium ${
                        newEpSeasonNum === s.seasonNumber
                          ? "bg-[#1F6E78] text-white border-[#1F6E78]"
                          : "bg-white text-[#4A463E] border-[#E6DFD3]"
                      }`}
                    >
                      第 {s.seasonNumber} 季
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setNewEpSeasonNum(4);
                      setNewEpSeason("第四季：番外特辑与深水区专题");
                    }}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium ${
                      newEpSeasonNum === 4
                        ? "bg-[#5B4B8A] text-white border-[#5B4B8A]"
                        : "bg-white text-[#4A463E] border-[#E6DFD3]"
                    }`}
                  >
                    + 第 4 季（番外）
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <input
                    type="number"
                    min={1}
                    value={newEpSeasonNum}
                    onChange={(e) =>
                      setNewEpSeasonNum(Number(e.target.value) || 1)
                    }
                    className="col-span-1 rounded-lg border border-[#E6DFD3] bg-white px-2.5 py-2 text-[#1C1B18]"
                  />
                  <input
                    type="text"
                    value={newEpSeason}
                    onChange={(e) => setNewEpSeason(e.target.value)}
                    className="col-span-3 rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-[#4A463E] mb-1">
                  分集标题 *
                </label>
                <input
                  type="text"
                  required
                  value={newEpTitle}
                  onChange={(e) => setNewEpTitle(e.target.value)}
                  placeholder="如：第19集｜古巴拳击手与棒球叛逃潮：小国奥运金牌奇迹背后的暗流"
                  className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#4A463E] mb-1">
                  副标题 / 内容摘要
                </label>
                <input
                  type="text"
                  value={newEpSubtitle}
                  onChange={(e) => setNewEpSubtitle(e.target.value)}
                  placeholder="简要说明这一集重点讲哪几个侧面..."
                  className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#4A463E] mb-1">
                  目标时长
                </label>
                <input
                  type="text"
                  value={newEpDuration}
                  onChange={(e) => setNewEpDuration(e.target.value)}
                  className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNewEpModal(false)}
                  className="rounded-xl border border-[#E6DFD3] bg-white px-4 py-2 font-medium text-[#4A463E]"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={creatingEp}
                  className="rounded-xl bg-[#C44D34] px-4 py-2 font-semibold text-white hover:bg-[#A63D27] disabled:opacity-50"
                >
                  {creatingEp ? "创建中..." : "创建并进入编辑"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Picker Modal with Cross-Episode Duplicate Radar */}
      {showPicker && activeEpisode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setShowPicker(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-[#FAF7F2] border border-[#E6DFD3] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E6DFD3] bg-white">
              <h3 className="font-bold text-base text-[#1C1B18]">
                挑选档案条目加入 S
                {String(activeEpisode.seasonNumber).padStart(2, "0")} · EP
                {String(activeEpisode.episodeNumber).padStart(2, "0")}
              </h3>
              <button
                type="button"
                onClick={() => setShowPicker(false)}
                className="p-1.5 rounded-lg text-[#6B665D] hover:bg-[#FAF7F2]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-5 py-3 border-b border-[#E6DFD3] bg-[#FAF7F2] flex flex-col sm:flex-row sm:items-center gap-2.5">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-[#8A8479] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={pickerQuery}
                  onChange={(e) => setPickerQuery(e.target.value)}
                  placeholder="搜索编号、关键词或标签..."
                  className="w-full rounded-xl border border-[#E6DFD3] bg-white pl-8 pr-3 py-2 text-xs text-[#1C1B18] focus:outline-none focus:ring-2 focus:ring-[#1F6E78]/30"
                />
              </div>

              <button
                type="button"
                onClick={() => setPickerOnlyUnused((v) => !v)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors shrink-0 ${
                  pickerOnlyUnused
                    ? "bg-[#C44D34] text-white border-[#C44D34]"
                    : "bg-white text-[#4A463E] border-[#E6DFD3] hover:bg-[#EFE9DF]"
                }`}
              >
                仅看未编排素材
              </button>
            </div>

            <div className="p-4 overflow-y-auto flex-1 space-y-2">
              {pickerFilteredItems.map((item) => {
                const alreadyIn = activeEpisode.items.some(
                  (l) => l.checklistItemId === item.id
                );
                const usedInEps = itemUsageMap.get(item.id) ?? [];
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#E6DFD3] bg-white p-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs">
                        <span className="font-mono-code font-bold text-[#1F6E78]">
                          #{item.code}
                        </span>
                        <span className="text-[#8A8479]">{item.yearLabel}</span>
                        <span className="text-[11px] px-1.5 py-0.5 rounded bg-[#FAF7F2] text-[#5A5449]">
                          {CATEGORY_META[item.category].shortLabel}
                        </span>
                        {usedInEps.length > 0 ? (
                          <span className="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-[#B8862D]/12 text-[#875F18]">
                            已用于 EP
                            {usedInEps
                              .map((n) => String(n).padStart(2, "0"))
                              .join("/")}
                          </span>
                        ) : (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-700/10 text-emerald-800">
                            尚未编排
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs font-bold text-[#1C1B18] truncate">
                        {item.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={alreadyIn}
                      onClick={() =>
                        onAddItemToEpisode(
                          activeEpisode.id,
                          item.id,
                          "主线叙事",
                          ""
                        )
                      }
                      className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors disabled:bg-[#F4EFE6] disabled:text-[#8A8479] bg-[#1F6E78] text-white hover:bg-[#17555D]"
                    >
                      {alreadyIn ? "已在本集" : "+ 加入"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
