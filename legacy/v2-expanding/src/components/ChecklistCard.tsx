"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Bookmark,
  BookOpenCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  ExternalLink,
  Film,
  PenLine,
  Plus,
  Save,
  Scale,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  CATEGORY_META,
  type DossierItem,
  type EpisodeWithItems,
} from "@/lib/cubaMeta";

interface ChecklistCardProps {
  item: DossierItem;
  episodes: EpisodeWithItems[];
  isExpanded: boolean;
  onToggleExpand: () => void;
  onToggleChecked: () => void;
  onToggleStarred: () => void;
  onSaveCreatorNote: (note: string) => Promise<void>;
  onAssignToEpisode: (episodeId: number) => Promise<void>;
  onEditItem: () => void;
  onDeleteItem?: () => void;
}

export const ChecklistCard: React.FC<ChecklistCardProps> = ({
  item,
  episodes,
  isExpanded,
  onToggleExpand,
  onToggleChecked,
  onToggleStarred,
  onSaveCreatorNote,
  onAssignToEpisode,
  onEditItem,
  onDeleteItem,
}) => {
  const meta = CATEGORY_META[item.category];
  const [noteDraft, setNoteDraft] = useState(item.creatorNote);
  const [savingNote, setSavingNote] = useState(false);
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);
  const [showEpisodeMenu, setShowEpisodeMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setNoteDraft(item.creatorNote);
  }, [item.creatorNote]);

  useEffect(() => {
    if (!showEpisodeMenu) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowEpisodeMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showEpisodeMenu]);

  const linkedEpisodes = episodes.filter((ep) =>
    ep.items.some((link) => link.checklistItemId === item.id)
  );

  const handleSaveNote = async () => {
    setSavingNote(true);
    try {
      await onSaveCreatorNote(noteDraft);
      setNoteSavedFeedback(true);
      setTimeout(() => setNoteSavedFeedback(false), 1800);
    } finally {
      setSavingNote(false);
    }
  };

  return (
    <article
      className={`editorial-card rounded-2xl border bg-white p-5 sm:p-6 shadow-xs ${
        item.isChecked
          ? "border-[#1F6E78]/35 bg-[#F4F9F9]/50"
          : "border-[#E6DFD3]"
      }`}
    >
      {/* Top Row: Code, Year, Category, Episode Tags, Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleChecked}
            className="inline-flex items-center gap-1.5 text-xs font-mono-code font-semibold px-2.5 py-1 rounded-lg bg-[#F4EFE6] text-[#1C1B18] hover:bg-[#EAE2D3] transition-colors"
            title={item.isChecked ? "取消已读标记" : "勾选标记为已了解"}
          >
            {item.isChecked ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-[#1F6E78]" />
            ) : (
              <Circle className="w-3.5 h-3.5 text-[#8A8479]" />
            )}
            <span>#{item.code}</span>
          </button>

          <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-[#1C1B18]/5 text-[#3F3C36]">
            {item.yearLabel}
          </span>

          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${meta.badgeClass}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${meta.dotClass}`} />
            {meta.label}
          </span>

          {item.spanishTerm && (
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-xs italic text-[#6B665D] bg-[#FAF7F2] border border-[#E6DFD3]">
              {item.spanishTerm}
            </span>
          )}

          {item.isCustom && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#5B4B8A]/10 text-[#473970] border border-[#5B4B8A]/20">
              自定义条目
            </span>
          )}

          {linkedEpisodes.map((ep) => (
            <span
              key={ep.id}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono-code font-medium bg-[#1F6E78]/10 text-[#16545C] border border-[#1F6E78]/20"
              title={ep.title}
            >
              <Film className="w-2.5 h-2.5" />
              EP{String(ep.episodeNumber).padStart(2, "0")}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Quick Add to Episode Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setShowEpisodeMenu((v) => !v)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white text-[#1F6E78] border border-[#DCE6E7] hover:bg-[#EAF3F4] transition-colors"
              title="将本条目编排进某个分集"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">加入分集</span>
            </button>

            {showEpisodeMenu && (
              <div className="absolute right-0 mt-1.5 w-64 rounded-xl border border-[#E6DFD3] bg-white shadow-xl z-40 p-1.5">
                <div className="px-2.5 py-1.5 text-[11px] font-semibold text-[#6B665D] border-b border-[#EFE9DF]">
                  选择要加入的分集
                </div>
                <div className="max-h-56 overflow-y-auto py-1 space-y-0.5">
                  {episodes.map((ep) => {
                    const alreadyIn = ep.items.some(
                      (l) => l.checklistItemId === item.id
                    );
                    return (
                      <button
                        key={ep.id}
                        type="button"
                        disabled={alreadyIn}
                        onClick={async () => {
                          await onAssignToEpisode(ep.id);
                          setShowEpisodeMenu(false);
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between gap-2 hover:bg-[#FAF7F2] disabled:opacity-50"
                      >
                        <span className="truncate text-[#1C1B18]">
                          <strong className="font-mono-code text-[#1F6E78] mr-1">
                            EP{String(ep.episodeNumber).padStart(2, "0")}
                          </strong>
                          {ep.title.replace(/^第\d+集｜/, "")}
                        </span>
                        {alreadyIn && (
                          <Check className="w-3.5 h-3.5 text-[#1F6E78] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleStarred}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              item.isStarred
                ? "bg-[#B8862D]/15 text-[#7E5712] border-[#B8862D]/40"
                : "bg-white text-[#6B665D] border-[#E6DFD3] hover:bg-[#FAF7F2]"
            }`}
            title="加入我的讲述/科普重点清单"
          >
            <Bookmark
              className={`w-3.5 h-3.5 ${item.isStarred ? "fill-current" : ""}`}
            />
            <span className="hidden sm:inline">
              {item.isStarred ? "已入选题篮" : "收藏讲述"}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleExpand}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#FAF7F2] text-[#1C1B18] border border-[#E6DFD3] hover:bg-[#EFE9DF] transition-colors"
          >
            <span>{isExpanded ? "收起细节" : "展开详述"}</span>
            {isExpanded ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Title & Audience Hook */}
      <div className="cursor-pointer" onClick={onToggleExpand}>
        <h3 className="text-lg sm:text-xl font-bold text-[#1C1B18] leading-snug">
          {item.title}
        </h3>

        <div className="mt-2.5 flex items-start gap-2 rounded-xl bg-[#FAF7F2] px-3.5 py-2.5 border border-[#EFE9DF]">
          <Sparkles className="w-4 h-4 text-[#C44D34] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#4A463E] leading-relaxed">
            <span className="font-semibold text-[#A13822]">
              看点 / 观众共鸣点：
            </span>
            {item.audienceHook}
          </p>
        </div>

        <p className="mt-3 text-sm sm:text-[15px] text-[#2E2C27] leading-relaxed">
          {item.summary}
        </p>

        {!isExpanded && item.creatorNote.trim() && (
          <div className="mt-2.5 rounded-lg bg-[#FFF9EC] border border-[#E9D7AD] px-3 py-1.5 text-xs text-[#735111] flex items-center gap-1.5">
            <PenLine className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              <strong>讲稿批注：</strong>
              {item.creatorNote}
            </span>
          </div>
        )}
      </div>

      {/* Expandable Deep-Dive Details */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-[#EFE9DF] space-y-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#6B665D] mb-2">
              <BookOpenCheck className="w-3.5 h-3.5 text-[#1F6E78]" />
              <span>具体事实与民间细节</span>
            </div>
            <ul className="space-y-2">
              {item.details.map((detail, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[#2C2A26] leading-relaxed"
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1F6E78] shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {item.perspectives && (
            <div className="rounded-xl bg-[#F4F1EA] p-3.5 border border-[#E3DDD1]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5A5449] mb-1">
                <Scale className="w-3.5 h-3.5 text-[#B8862D]" />
                <span>多方视角与客观背景补充</span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#3F3B34] leading-relaxed">
                {item.perspectives}
              </p>
            </div>
          )}

          {/* Creator Note Inline Editor */}
          <div className="rounded-xl bg-[#FFFBF2] p-3.5 border border-[#EADBC0]">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#7E5712]">
                <PenLine className="w-3.5 h-3.5 text-[#B8862D]" />
                <span>创作者讲稿批注 / 画面 B-Roll 备忘</span>
              </div>
              <button
                type="button"
                onClick={handleSaveNote}
                disabled={savingNote}
                className="inline-flex items-center gap-1 rounded-lg bg-[#B8862D] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#996F23] disabled:opacity-50 transition-colors"
              >
                {noteSavedFeedback ? (
                  <>
                    <Check className="w-3 h-3" />
                    <span>已保存</span>
                  </>
                ) : (
                  <>
                    <Save className="w-3 h-3" />
                    <span>{savingNote ? "保存中..." : "保存批注"}</span>
                  </>
                )}
              </button>
            </div>
            <textarea
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              rows={2}
              placeholder="在这里记录你的口播金句、切入视角、想找的档案视频或采访素材..."
              className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-xs text-[#1C1B18] placeholder:text-[#9D968B] focus:outline-none focus:ring-2 focus:ring-[#B8862D]/30"
            />
          </div>

          {/* Sources, Tags & Edit/Delete */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[#6B665D]">
                信源归属：
              </span>
              {item.sources.map((src, sIdx) =>
                src.url ? (
                  <a
                    key={sIdx}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md bg-[#FAF7F2] px-2 py-1 text-xs text-[#1F6E78] border border-[#DCE6E7] hover:bg-[#EAF3F4] transition-colors"
                    title={src.note}
                  >
                    <span className="font-medium">{src.name}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span
                    key={sIdx}
                    className="inline-flex items-center rounded-md bg-[#FAF7F2] px-2 py-1 text-xs text-[#5A5449] border border-[#E6DFD3]"
                    title={src.note}
                  >
                    {src.name}
                  </span>
                )
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2 py-0.5 rounded-full bg-[#F4EFE6] text-[#6B665D]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={onEditItem}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E6DFD3] bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-medium text-[#4A463E] hover:bg-[#EFE9DF]"
              >
                <PenLine className="w-3 h-3" />
                <span>编辑条目</span>
              </button>

              {onDeleteItem && item.isCustom && (
                <button
                  type="button"
                  onClick={onDeleteItem}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#C44D34]/25 bg-[#C44D34]/5 px-2.5 py-1 text-[11px] font-medium text-[#A13822] hover:bg-[#C44D34]/15"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>删除</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </article>
  );
};
