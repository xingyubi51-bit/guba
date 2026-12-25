import React from 'react';
import {
  Bookmark,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Sparkles,
  Scale,
  BookOpenCheck,
} from 'lucide-react';
import { CATEGORY_META, ChecklistItem } from '../data/cubaChecklist';

interface ChecklistCardProps {
  item: ChecklistItem;
  isExpanded: boolean;
  onToggleExpand: () => void;
  isChecked: boolean;
  onToggleChecked: () => void;
  isStarred: boolean;
  onToggleStarred: () => void;
}

export const ChecklistCard: React.FC<ChecklistCardProps> = ({
  item,
  isExpanded,
  onToggleExpand,
  isChecked,
  onToggleChecked,
  isStarred,
  onToggleStarred,
}) => {
  const meta = CATEGORY_META[item.category];

  return (
    <article
      className={`editorial-card rounded-2xl border bg-white p-5 sm:p-6 shadow-xs ${
        isChecked
          ? 'border-[#1F6E78]/35 bg-[#F4F9F9]/50'
          : 'border-[#E6DFD3]'
      }`}
    >
      {/* Top Row: ID, Year, Category, Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleChecked}
            className="inline-flex items-center gap-1.5 text-xs font-mono-code font-semibold px-2.5 py-1 rounded-lg bg-[#F4EFE6] text-[#1C1B18] hover:bg-[#EAE2D3] transition-colors"
            title={isChecked ? '取消已读标记' : '勾选标记为已了解'}
          >
            {isChecked ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-[#1F6E78]" />
            ) : (
              <Circle className="w-3.5 h-3.5 text-[#8A8479]" />
            )}
            <span>#{item.id}</span>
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
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleStarred}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              isStarred
                ? 'bg-[#B8862D]/15 text-[#7E5712] border-[#B8862D]/40'
                : 'bg-white text-[#6B665D] border-[#E6DFD3] hover:bg-[#FAF7F2]'
            }`}
            title="加入我的讲述/科普重点清单"
          >
            <Bookmark className={`w-3.5 h-3.5 ${isStarred ? 'fill-current' : ''}`} />
            <span className="hidden sm:inline">{isStarred ? '已入选题篮' : '收藏讲述'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleExpand}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#FAF7F2] text-[#1C1B18] border border-[#E6DFD3] hover:bg-[#EFE9DF] transition-colors"
          >
            <span>{isExpanded ? '收起细节' : '展开详述'}</span>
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
            <span className="font-semibold text-[#A13822]">看点 / 观众共鸣点：</span>
            {item.audienceHook}
          </p>
        </div>

        <p className="mt-3 text-sm sm:text-[15px] text-[#2E2C27] leading-relaxed">
          {item.summary}
        </p>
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

          {/* Sources & Tags */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[#6B665D]">信源归属：</span>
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
          </div>
        </div>
      )}
    </article>
  );
};
