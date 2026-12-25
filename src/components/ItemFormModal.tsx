"use client";

import React, { useEffect, useState } from "react";
import { FilePlus2, X } from "lucide-react";
import {
  CATEGORY_META,
  type CategoryId,
  type DossierItem,
  ERA_LABELS,
  ERA_ORDER,
  type EraId,
} from "@/lib/cubaMeta";

interface ItemFormModalProps {
  isOpen: boolean;
  editingItem: DossierItem | null;
  onClose: () => void;
  onSave: (payload: {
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
  }) => Promise<void>;
}

export const ItemFormModal: React.FC<ItemFormModalProps> = ({
  isOpen,
  editingItem,
  onClose,
  onSave,
}) => {
  const [yearLabel, setYearLabel] = useState("");
  const [era, setEra] = useState<EraId>("2021-2026");
  const [category, setCategory] = useState<CategoryId>("daily");
  const [title, setTitle] = useState("");
  const [spanishTerm, setSpanishTerm] = useState("");
  const [audienceHook, setAudienceHook] = useState("");
  const [summary, setSummary] = useState("");
  const [detailsText, setDetailsText] = useState("");
  const [perspectives, setPerspectives] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [sourceName, setSourceName] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [creatorNote, setCreatorNote] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editingItem) {
      setYearLabel(editingItem.yearLabel);
      setEra(editingItem.era);
      setCategory(editingItem.category);
      setTitle(editingItem.title);
      setSpanishTerm(editingItem.spanishTerm ?? "");
      setAudienceHook(editingItem.audienceHook);
      setSummary(editingItem.summary);
      setDetailsText(editingItem.details.join("\n"));
      setPerspectives(editingItem.perspectives ?? "");
      setTagsText(editingItem.tags.join("，"));
      setSourceName(editingItem.sources[0]?.name ?? "");
      setSourceUrl(editingItem.sources[0]?.url ?? "");
      setCreatorNote(editingItem.creatorNote);
    } else {
      setYearLabel("");
      setEra("2021-2026");
      setCategory("daily");
      setTitle("");
      setSpanishTerm("");
      setAudienceHook("");
      setSummary("");
      setDetailsText("");
      setPerspectives("");
      setTagsText("");
      setSourceName("");
      setSourceUrl("");
      setCreatorNote("");
    }
  }, [editingItem, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    setSaving(true);
    try {
      await onSave({
        id: editingItem?.id,
        yearLabel: yearLabel.trim() || "补充研究",
        era,
        category,
        title: title.trim(),
        spanishTerm: spanishTerm.trim(),
        audienceHook: audienceHook.trim() || title.trim(),
        summary: summary.trim(),
        details: detailsText
          .split("\n")
          .map((d) => d.trim())
          .filter(Boolean),
        perspectives: perspectives.trim(),
        tags: tagsText
          .split(/[,，、\s]+/)
          .map((t) => t.trim())
          .filter(Boolean),
        sourceName: sourceName.trim() || "创作者调研笔记",
        sourceUrl: sourceUrl.trim(),
        creatorNote: creatorNote.trim(),
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-[#FAF7F2] border border-[#E6DFD3] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E6DFD3] bg-white">
          <div className="flex items-center gap-2">
            <FilePlus2 className="w-4 h-4 text-[#C44D34]" />
            <h3 className="font-bold text-base text-[#1C1B18]">
              {editingItem
                ? `编辑档案条目 #${editingItem.code}`
                : "新增古巴全景档案条目"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#6B665D] hover:bg-[#FAF7F2]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-5 overflow-y-auto flex-1 space-y-4 text-xs"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-[#4A463E] mb-1">
                年份 / 时间标签
              </label>
              <input
                type="text"
                value={yearLabel}
                onChange={(e) => setYearLabel(e.target.value)}
                placeholder="如：1979年 / 民间细节"
                className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#4A463E] mb-1">
                所属历史分期
              </label>
              <select
                value={era}
                onChange={(e) => setEra(e.target.value as EraId)}
                className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
              >
                {ERA_ORDER.map((eId) => (
                  <option key={eId} value={eId}>
                    {ERA_LABELS[eId]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-[#4A463E] mb-1">
                内容分类
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryId)}
                className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
              >
                {(["history", "daily", "culture", "recent"] as CategoryId[]).map(
                  (cId) => (
                    <option key={cId} value={cId}>
                      {CATEGORY_META[cId].label}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block font-semibold text-[#4A463E] mb-1">
                条目标题 *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="一句抓人的标题，如：国家艺术学院（ISA）的废墟建筑奇观"
                className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#4A463E] mb-1">
                西班牙语原词（选填）
              </label>
              <input
                type="text"
                value={spanishTerm}
                onChange={(e) => setSpanishTerm(e.target.value)}
                placeholder="如：Escuelas Nacionales de Arte"
                className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#4A463E] mb-1">
              看点 / 观众共鸣点（Hook）
            </label>
            <input
              type="text"
              value={audienceHook}
              onChange={(e) => setAudienceHook(e.target.value)}
              placeholder="为什么观众会对这件事感兴趣？"
              className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#4A463E] mb-1">
              核心概述 *
            </label>
            <textarea
              required
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="简要概括核心事实与历史脉络..."
              className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#4A463E] mb-1">
              具体细节要点（每行一条）
            </label>
            <textarea
              rows={4}
              value={detailsText}
              onChange={(e) => setDetailsText(e.target.value)}
              placeholder={"第一条细节...\n第二条细节...\n第三条细节..."}
              className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#4A463E] mb-1">
              多方视角补充（选填）
            </label>
            <textarea
              rows={2}
              value={perspectives}
              onChange={(e) => setPerspectives(e.target.value)}
              placeholder="官方叙事、当地居民体验、海外学者视角的不同观察..."
              className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-[#4A463E] mb-1">
                标签（逗号分隔）
              </label>
              <input
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="建筑，冷战，文化"
                className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#4A463E] mb-1">
                主要信源名称
              </label>
              <input
                type="text"
                value={sourceName}
                onChange={(e) => setSourceName(e.target.value)}
                placeholder="如：BBC News / 维基百科"
                className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#4A463E] mb-1">
                信源链接（选填）
              </label>
              <input
                type="url"
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#4A463E] mb-1">
              创作者批注（选填）
            </label>
            <input
              type="text"
              value={creatorNote}
              onChange={(e) => setCreatorNote(e.target.value)}
              placeholder="如：可以和第3集配对讲，需要找老纪录片空镜..."
              className="w-full rounded-lg border border-[#E6DFD3] bg-white px-3 py-2 text-[#1C1B18]"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2 border-t border-[#E6DFD3]">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E6DFD3] bg-white px-4 py-2 text-xs font-medium text-[#4A463E] hover:bg-[#FAF7F2]"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#1C1B18] px-5 py-2 text-xs font-semibold text-white hover:bg-[#33312B] disabled:opacity-50"
            >
              {saving ? "保存中..." : editingItem ? "保存修改" : "录入档案库"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
