"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  Clapperboard,
  Clock,
  Download,
  Film,
  ListPlus,
  Plus,
  Save,
  Search,
  Sparkles,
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
  SEGMENT_ROLES,
} from "@/lib/cubaMeta";

interface EpisodePlannerProps {
  episodes: EpisodeWithItems[];
  allItems: DossierItem[];
  activeEpisodeId: number | null;
  onSelectEpisode: (id: number) => void;
  onCreateEpisode: (payload: {
    episodeNumber?: number;
    seasonTitle: string;
    title: string;
    subtitle: string;
    targetDuration: string;
  }) => Promise<number>;
  onUpdateEpisode: (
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
    payload: { segmentRole?: string; angleNote?: string; direction?: "up" | "down" }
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
  const activeEpisode = useMemo(() => {
    if (activeEpisodeId) {
      return episodes.find((e) => e.id === activeEpisodeId) ?? episodes[0] ?? null;
    }
    return episodes[0] ?? null;
  }, [episodes, activeEpisodeId]);

  const itemMap = useMemo(
    () => new Map(allItems.map((i) => [i.id, i])),
    [allItems]
  );

  // Episode edit drafts
  const [titleDraft, setTitleDraft] = useState("");
  const [subtitleDraft, setSubtitleDraft] = useState("");
  const [seasonDraft, setSeasonDraft] = useState("");
  const [durationDraft, setDurationDraft] = useState("");
  const [statusDraft, setStatusDraft] = useState<EpisodeStatus>("planning");
  const [hookDraft, setHookDraft] = useState("");
  const [arcDraft, setArcDraft] = useState("");
  const [bRollDraft, setBRollDraft] = useState("");
  const [savingEp, setSavingEp] = useState(false);
  const [epSavedToast, setEpSavedToast] = useState(false);

  // Angle note drafts per link id
  const [angleDrafts, setAngleDrafts] = useState<Record<number, string>>({});

  // Create new episode modal
  const [showNewEpModal, setShowNewEpModal] = useState(false);
  const [newEpSeason, setNewEpSeason] = useState("第一季：被距离与封锁遮蔽的岛屿");
  const [newEpTitle, setNewEpTitle] = useState("");
  const [newEpSubtitle, setNewEpSubtitle] = useState("");
  const [newEpDuration, setNewEpDuration] = useState("20–25 分钟");
  const [creatingEp, setCreatingEp] = useState(false);

  // Picker modal to add dossier items into active episode
  const [showPicker, setShowPicker] = useState(false);
  const [pickerQuery, setPickerQuery] = useState("");

  useEffect(() => {
    if (!activeEpisode) return;
    setTitleDraft(activeEpisode.title);
    setSubtitleDraft(activeEpisode.subtitle);
    setSeasonDraft(activeEpisode.seasonTitle);
    setDurationDraft(activeEpisode.targetDuration);
    setStatusDraft(activeEpisode.status);
    setHookDraft(activeEpisode.openingHook);
    setArcDraft(activeEpisode.narrativeArc);
    setBRollDraft(activeEpisode.bRollIdeas);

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
        seasonTitle: seasonDraft,
        title: titleDraft,
        subtitle: subtitleDraft,
        targetDuration: durationDraft,
        status: statusDraft,
        openingHook: hookDraft,
        narrativeArc: arcDraft,
        bRollIdeas: bRollDraft,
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
        episodeNumber: nextNum,
        seasonTitle: newEpSeason.trim() || "第一季：被距离与封锁遮蔽的岛屿",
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
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [allItems, pickerQuery]);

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
      {/* Series Top Bar */}
      <div className="rounded-2xl border border-[#E6DFD3] bg-white p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C44D34]">
            <Clapperboard className="w-3.5 h-3.5" />
            <span>长系列分集策划与脚本工作台</span>
          </div>
          <h2 className="mt-1 text-lg sm:text-xl font-bold text-[#1C1B18]">
            共规划 {episodes.length} 集 · 已编排{" "}
            {episodes.reduce((sum, ep) => sum + ep.items.length, 0)} 条档案素材
          </h2>
          <p className="mt-0.5 text-xs text-[#6B665D]">
            自由新建新季/新分集、调整段落顺序、编写每集开篇钩子与 B-Roll 画面提示，所有改动实时存入 PostgreSQL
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
            <span>新建分集</span>
          </button>
        </div>
      </div>

      {/* Main Split Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Episode List */}
        <aside className="lg:col-span-4 space-y-2.5">
          {episodes.map((ep) => {
            const isActive = activeEpisode?.id === ep.id;
            const statusMeta =
              EPISODE_STATUS_META[ep.status] ?? EPISODE_STATUS_META.planning;
            return (
              <button
                key={ep.id}
                type="button"
                onClick={() => onSelectEpisode(ep.id)}
                className={`w-full text-left rounded-2xl border p-4 transition-all ${
                  isActive
                    ? "border-[#C44D34] bg-white shadow-sm ring-2 ring-[#C44D34]/15"
                    : "border-[#E6DFD3] bg-white/80 hover:bg-white hover:border-[#C44D34]/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono-code text-xs font-bold text-[#1F6E78]">
                    EP{String(ep.episodeNumber).padStart(2, "0")}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold border ${statusMeta.badgeClass}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${statusMeta.dotClass}`} />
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
                <div className="mt-2.5 pt-2 border-t border-[#EFE9DF] flex items-center justify-between text-[11px] text-[#8A8479]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {ep.targetDuration}
                  </span>
                  <span>{ep.items.length} 条素材</span>
                </div>
              </button>
            );
          })}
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
                    EP{String(activeEpisode.episodeNumber).padStart(2, "0")}
                  </span>
                  <span className="text-xs text-[#6B665D]">分集脚本与结构设定</span>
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

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="sm:col-span-2">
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
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-[#4A463E] mb-1">
                      制作状态
                    </label>
                    <select
                      value={statusDraft}
                      onChange={(e) =>
                        setStatusDraft(e.target.value as EpisodeStatus)
                      }
                      className="w-full rounded-lg border border-[#E6DFD3] bg-[#FAF7F2] px-2.5 py-2 text-[#1C1B18]"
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
                  <div>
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
                新建系列分集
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
                  季别 / 子系列名称
                </label>
                <input
                  type="text"
                  value={newEpSeason}
                  onChange={(e) => setNewEpSeason(e.target.value)}
                  className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
                />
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
                  placeholder="如：第7集｜老哈瓦那的建筑密码与国家艺术学院废墟传奇"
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

      {/* Picker Modal */}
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
                挑选档案条目加入 EP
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

            <div className="px-5 py-3 border-b border-[#E6DFD3] bg-[#FAF7F2]">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#8A8479] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={pickerQuery}
                  onChange={(e) => setPickerQuery(e.target.value)}
                  placeholder="搜索编号、关键词或标签..."
                  className="w-full rounded-xl border border-[#E6DFD3] bg-white pl-8 pr-3 py-2 text-xs text-[#1C1B18] focus:outline-none focus:ring-2 focus:ring-[#1F6E78]/30"
                />
              </div>
            </div>

            <div className="p-4 overflow-y-auto flex-1 space-y-2">
              {pickerFilteredItems.map((item) => {
                const alreadyIn = activeEpisode.items.some(
                  (l) => l.checklistItemId === item.id
                );
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#E6DFD3] bg-white p-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono-code font-bold text-[#1F6E78]">
                          #{item.code}
                        </span>
                        <span className="text-[#8A8479]">{item.yearLabel}</span>
                        <span className="text-[11px] px-1.5 py-0.5 rounded bg-[#FAF7F2] text-[#5A5449]">
                          {CATEGORY_META[item.category].shortLabel}
                        </span>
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
