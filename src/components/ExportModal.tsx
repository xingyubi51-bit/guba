import React, { useMemo, useState } from 'react';
import { Check, Copy, FileText, X } from 'lucide-react';
import { CATEGORY_META, ChecklistItem } from '../data/cubaChecklist';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  allItems: ChecklistItem[];
  starredIds: string[];
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  allItems,
  starredIds,
}) => {
  const [mode, setMode] = useState<'starred' | 'all'>(
    starredIds.length > 0 ? 'starred' : 'all'
  );
  const [copied, setCopied] = useState(false);

  const targetItems = useMemo(() => {
    if (mode === 'starred' && starredIds.length > 0) {
      return allItems.filter((i) => starredIds.includes(i.id));
    }
    return allItems;
  }, [mode, allItems, starredIds]);

  const markdownText = useMemo(() => {
    const header =
      mode === 'starred' && starredIds.length > 0
        ? `# 古巴历史与民间细节精选清单（已收藏 ${targetItems.length} 项）\n`
        : `# 古巴全景清单：1959–2026 历史事件与民间日常（共 ${targetItems.length} 项）\n`;

    const body = targetItems
      .map((item) => {
        const cat = CATEGORY_META[item.category].label;
        const detailsStr = item.details.map((d) => `  - ${d}`).join('\n');
        const perspStr = item.perspectives
          ? `\n- **多方视角**：${item.perspectives}`
          : '';
        const srcStr = item.sources.map((s) => s.name).join('、');

        return `## #${item.id} [${item.yearLabel}] ${item.title}${
          item.spanishTerm ? `（${item.spanishTerm}）` : ''
        }
- **分类**：${cat}
- **看点**：${item.audienceHook}
- **概述**：${item.summary}
- **细节**：
${detailsStr}${perspStr}
- **信源**：${srcStr}
`;
      })
      .join('\n---\n\n');

    return `${header}\n> 资料整理自 BBC、路透社、美联社、美国外交关系委员会 (CFR)、UNESCO、Freedom House 及古巴官方统计局 (ONEI) 等公开信源。\n\n${body}`;
  }, [mode, starredIds.length, targetItems]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdownText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = markdownText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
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
              导出文字版清单（Markdown / 讲稿底稿）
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
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                mode === 'all'
                  ? 'bg-[#1C1B18] text-white border-[#1C1B18]'
                  : 'bg-white text-[#4A463E] border-[#E6DFD3] hover:bg-[#EFE9DF]'
              }`}
            >
              完整 28 项清单
            </button>
            <button
              type="button"
              onClick={() => setMode('starred')}
              disabled={starredIds.length === 0}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors disabled:opacity-45 ${
                mode === 'starred'
                  ? 'bg-[#B8862D] text-white border-[#B8862D]'
                  : 'bg-white text-[#4A463E] border-[#E6DFD3] hover:bg-[#EFE9DF]'
              }`}
            >
              仅已收藏选题（{starredIds.length} 项）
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
                <span>一键复制文本清单</span>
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
