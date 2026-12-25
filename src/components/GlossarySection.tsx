import React from 'react';
import { BookMarked } from 'lucide-react';
import { LOCAL_GLOSSARY } from '../data/cubaChecklist';

export const GlossarySection: React.FC = () => {
  return (
    <section
      aria-label="古巴民间高频词速查"
      className="mt-14 rounded-2xl border border-[#E6DFD3] bg-white p-6 sm:p-8 shadow-xs"
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C44D34] mb-1">
            <BookMarked className="w-3.5 h-3.5" />
            <span>民间词典 · 街头切片</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#1C1B18]">
            一听就能拉近距离的 8 个古巴本地高频词
          </h2>
        </div>
        <p className="text-xs text-[#6B665D]">
          结合美联社、路透社、BBC 与 Freedom House 报道整理
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {LOCAL_GLOSSARY.map((entry) => (
          <div
            key={entry.term}
            className="rounded-xl border border-[#EFE9DF] bg-[#FAF7F2] p-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-mono-code text-sm font-semibold text-[#1F6E78]">
                  {entry.term}
                </h3>
              </div>
              <p className="mt-0.5 text-xs font-semibold text-[#A13822]">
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
