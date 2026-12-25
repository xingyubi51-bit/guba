"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Check, Copy, FileText, X } from "lucide-react";
import {
  CATEGORY_META,
  type DossierItem,
  EPISODE_STATUS_META,
  type EpisodeWithItems,
  type FigureEntry,
  type NarrativeThreadEntry,
} from "@/lib/cubaMeta";

export type ExportMode = "all" | "starred" | "episode" | "series" | "bible";

interface ExportModalProps {
  isOpen: boolean;
  initialMode?: ExportMode;
  onClose: () => void;
  allItems: DossierItem[];
  episodes: EpisodeWithItems[];
  figures: FigureEntry[];
  threads: NarrativeThreadEntry[];
  activeEpisodeId?: number | null;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  initialMode = "all",
  onClose,
  allItems,
  episodes,
  figures,
  threads,
  activeEpisodeId,
}) => {
  const [mode, setMode] = useState<ExportMode>(initialMode);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
    }
  }, [isOpen, initialMode]);

  const starredItems = useMemo(
    () => allItems.filter((i) => i.isStarred),
    [allItems]
  );

  const itemMap = useMemo(
    () => new Map(allItems.map((i) => [i.id, i])),
    [allItems]
  );

  const selectedEpisode = useMemo(() => {
    if (activeEpisodeId) {
      return episodes.find((e) => e.id === activeEpisodeId) ?? episodes[0];
    }
    return episodes[0];
  }, [episodes, activeEpisodeId]);

  const markdownText = useMemo(() => {
    if (mode === "episode" && selectedEpisode) {
      const ep = selectedEpisode;
      const statusLabel = EPISODE_STATUS_META[ep.status]?.label ?? ep.status;
      const rundown = ep.items
        .map((link, idx) => {
          const item = itemMap.get(link.checklistItemId);
          if (!item) return "";
          const detailsStr = item.details.map((d) => `  - ${d}`).join("\n");
          const perspStr = item.perspectives
            ? `\n- **多方视角**：${item.perspectives}`
            : "";
          const noteStr = item.creatorNote.trim()
            ? `\n- **全局讲稿批注**：${item.creatorNote}`
            : "";
          const angleStr = link.angleNote.trim()
            ? `\n- **本集切入角度**：${link.angleNote}`
            : "";
          const srcStr = item.sources.map((s) => s.name).join("、");

          return `### 段落 ${idx + 1}｜[${link.segmentRole}] #${item.code} ${item.title}${
            item.spanishTerm ? `（${item.spanishTerm}）` : ""
          }
- **时间坐标**：${item.yearLabel}
- **观众钩子**：${item.audienceHook}${angleStr}
- **核心概述**：${item.summary}
- **展开细节**：
${detailsStr}${perspStr}${noteStr}
- **信源参考**：${srcStr}
`;
        })
        .filter(Boolean)
        .join("\n");

      return `# S${String(ep.seasonNumber).padStart(2, "0")} · ${ep.seasonTitle}
## ${ep.title}
> ${ep.subtitle}
> 状态：${statusLabel} ｜ 预计时长：${ep.targetDuration} ｜ 收录素材：${ep.items.length} 条

## 一、核心论点（Key Takeaway）
${ep.keyTakeaway || "（待补充）"}

## 二、开篇钩子（Opening Hook）
${ep.openingHook || "（待补充）"}

## 三、叙事主线结构（Narrative Arc）
${ep.narrativeArc || "（待补充）"}

## 四、画面与 B-Roll 线索
${ep.bRollIdeas || "（待补充）"}

## 五、下集悬念钩子（Cliffhanger）
${ep.cliffhanger || "（待补充）"}

---

## 六、分段落素材讲稿底稿

${rundown || "（本集暂未编排素材条目）"}`;
    }

    if (mode === "series" || mode === "bible") {
      const seasonMap = new Map<
        number,
        { seasonTitle: string; eps: EpisodeWithItems[] }
      >();
      episodes.forEach((ep) => {
        const g = seasonMap.get(ep.seasonNumber);
        if (g) g.eps.push(ep);
        else
          seasonMap.set(ep.seasonNumber, {
            seasonTitle: ep.seasonTitle,
            eps: [ep],
          });
      });

      const seasonsBlock = Array.from(seasonMap.entries())
        .sort((a, b) => a[0] - b[0])
        .map(([sNum, group]) => {
          const epBlocks = group.eps
            .map((ep) => {
              const statusLabel =
                EPISODE_STATUS_META[ep.status]?.label ?? ep.status;
              const itemsList = ep.items
                .map((link, idx) => {
                  const item = itemMap.get(link.checklistItemId);
                  if (!item) return "";
                  return `  ${idx + 1}. [${link.segmentRole}] #${item.code} ${item.title}${
                    link.angleNote ? ` —— *${link.angleNote}*` : ""
                  }`;
                })
                .filter(Boolean)
                .join("\n");

              return `### EP${String(ep.episodeNumber).padStart(2, "0")} · ${ep.title}
- **副标题**：${ep.subtitle}
- **状态 / 时长**：${statusLabel} / ${ep.targetDuration}
- **核心论点**：${ep.keyTakeaway || "（待定）"}
- **开篇钩子**：${ep.openingHook}
- **叙事脉络**：${ep.narrativeArc}
- **下集悬念**：${ep.cliffhanger || "（待定）"}
- **编排条目（${ep.items.length} 项）**：
${itemsList || "  （暂无）"}
`;
            })
            .join("\n");

          return `## 第 ${sNum} 季｜${group.seasonTitle}（共 ${group.eps.length} 集）\n\n${epBlocks}`;
        })
        .join("\n---\n\n");

      if (mode === "series") {
        return `# 古巴超长系列分季总策划案（共 ${seasonMap.size} 季 · ${episodes.length} 集）

> 基于 ${allItems.length} 项历史与民间观察档案编排，支持持续扩充新季与新分集。

${seasonsBlock}`;
      }

      const threadsBlock = threads
        .map((t) => {
          const ms = t.keyMilestones
            .map((m) => `  - [${m.era}] ${m.point}`)
            .join("\n");
          return `### ${t.code} · ${t.title}
- **核心追问**：${t.coreQuestion}
- **演进节点**：
${ms}${t.creatorNote ? `\n- **伏笔笔记**：${t.creatorNote}` : ""}`;
        })
        .join("\n\n");

      const figuresBlock = figures
        .map(
          (f) =>
            `- **${f.name}**${f.spanishName ? ` (${f.spanishName})` : ""}｜${f.roleTag}｜${
              f.debutEpisodeNumber
                ? `首秀建议 EP${String(f.debutEpisodeNumber).padStart(2, "0")}`
                : "待定出场"
            }\n  - 定位：${f.tagline}\n  - 戏剧反差：${f.dramaticContrast}`
        )
        .join("\n");

      return `# 古巴超长系列总策划圣经（Series Bible · ${seasonMap.size} 季 ${episodes.length} 集）

## 第一部分：贯穿全系列的 ${threads.length} 条核心暗线
${threadsBlock}

---

## 第二部分：关键历史人物与当代民间群像（${figures.length} 位）
${figuresBlock}

---

## 第三部分：分季分集总纲（${episodes.length} 集）
${seasonsBlock}`;
    }

    const targetItems =
      mode === "starred" && starredItems.length > 0 ? starredItems : allItems;

    const header =
      mode === "starred" && starredItems.length > 0
        ? `# 古巴历史与民间细节精选清单（已收藏 ${targetItems.length} 项）\n`
        : `# 古巴全景清单：1868–2026 历史事件与民间日常（共 ${targetItems.length} 项）\n`;

    const body = targetItems
      .map((item) => {
        const cat = CATEGORY_META[item.category].label;
        const detailsStr = item.details.map((d) => `  - ${d}`).join("\n");
        const perspStr = item.perspectives
          ? `\n- **多方视角**：${item.perspectives}`
          : "";
        const noteStr = item.creatorNote.trim()
          ? `\n- **创作者批注**：${item.creatorNote}`
          : "";
        const srcStr = item.sources.map((s) => s.name).join("、");

        return `## #${item.code} [${item.yearLabel}] ${item.title}${
          item.spanishTerm ? `（${item.spanishTerm}）` : ""
        }
- **分类**：${cat}
- **看点**：${item.audienceHook}
- **概述**：${item.summary}
- **细节**：
${detailsStr}${perspStr}${noteStr}
- **信源**：${srcStr}
`;
      })
      .join("\n---\n\n");

    return `${header}\n> 资料整理自 BBC、路透社、美联社、美国外交关系委员会 (CFR)、UNESCO、Freedom House、大英百科及古巴官方统计局 (ONEI) 等公开信源。\n\n${body}`;
  }, [
    mode,
    selectedEpisode,
    itemMap,
    episodes,
    allItems,
    starredItems,
    figures,
    threads,
  ]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdownText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = markdownText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl bg-[#FAF7F2] border border-[#E6DFD3] shadow-2xl overflow-hidden flex flex-col max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E6DFD3] bg-white">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#C44D34]" />
            <h3 className="font-bold text-base text-[#1C1B18]">
              导出 Markdown 讲稿底稿与系列策划圣经
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#6B665D] hover:bg-[#FAF7F2]"
            aria-label="关闭导出窗口"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-3 bg-[#FAF7F2] border-b border-[#E6DFD3] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMode("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                mode === "all"
                  ? "bg-[#1C1B18] text-white border-[#1C1B18]"
                  : "bg-white text-[#4A463E] border-[#E6DFD3] hover:bg-[#EFE9DF]"
              }`}
            >
              完整清单（{allItems.length} 项）
            </button>
            <button
              type="button"
              onClick={() => setMode("starred")}
              disabled={starredItems.length === 0}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors disabled:opacity-45 ${
                mode === "starred"
                  ? "bg-[#B8862D] text-white border-[#B8862D]"
                  : "bg-white text-[#4A463E] border-[#E6DFD3] hover:bg-[#EFE9DF]"
              }`}
            >
              已收藏选题（{starredItems.length} 项）
            </button>
            {selectedEpisode && (
              <button
                type="button"
                onClick={() => setMode("episode")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  mode === "episode"
                    ? "bg-[#C44D34] text-white border-[#C44D34]"
                    : "bg-white text-[#4A463E] border-[#E6DFD3] hover:bg-[#EFE9DF]"
                }`}
              >
                EP{String(selectedEpisode.episodeNumber).padStart(2, "0")}{" "}
                单集大纲
              </button>
            )}
            <button
              type="button"
              onClick={() => setMode("series")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                mode === "series"
                  ? "bg-[#1F6E78] text-white border-[#1F6E78]"
                  : "bg-white text-[#4A463E] border-[#E6DFD3] hover:bg-[#EFE9DF]"
              }`}
            >
              分季大纲（{episodes.length} 集）
            </button>
            <button
              type="button"
              onClick={() => setMode("bible")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                mode === "bible"
                  ? "bg-[#5B4B8A] text-white border-[#5B4B8A]"
                  : "bg-white text-[#4A463E] border-[#E6DFD3] hover:bg-[#EFE9DF]"
              }`}
            >
              全系列圣经（含暗线与人物）
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#1F6E78] text-white hover:bg-[#17555D] transition-colors shadow-xs"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>已复制到剪贴板</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>一键复制文本</span>
              </>
            )}
          </button>
        </div>

        <div className="p-5 overflow-y-auto flex-1">
          <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed text-[#2C2A26] bg-white p-4 rounded-xl border border-[#E6DFD3]">
            {markdownText}
          </pre>
        </div>
      </div>
    </div>
  );
};
