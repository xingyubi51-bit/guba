"use client";

import React from "react";
import { Layers } from "lucide-react";
import { TIMELINE_SNAPSHOT_MATRIX } from "@/lib/cubaMeta";

export const TimelineMatrixSection: React.FC = () => {
  return (
    <section className="rounded-2xl border border-[#E6DFD3] bg-white p-6 sm:p-8 shadow-xs">
      <div className="mb-5">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1F6E78] mb-1">
          <Layers className="w-3.5 h-3.5" />
          <span>长系列宏观坐标 · 五大节点横截面</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#1C1B18]">
          1958 → 2026 古巴社会变迁对照表
        </h2>
        <p className="mt-1 text-xs text-[#6B665D]">
          做超长系列最容易讲散，把这五个关键年份的人口、货币、餐桌与能源/网络切面放在手边，随时校准每一集的时代坐标
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E6DFD3] bg-[#FAF7F2] text-xs font-semibold text-[#4A463E]">
              <th className="py-3 px-3.5 rounded-tl-xl">关键节点</th>
              <th className="py-3 px-3.5">人口规模</th>
              <th className="py-3 px-3.5">经济与货币特征</th>
              <th className="py-3 px-3.5">餐桌与日常生活</th>
              <th className="py-3 px-3.5 rounded-tr-xl">能源与信息连接</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFE9DF] text-xs leading-relaxed text-[#2C2A26]">
            {TIMELINE_SNAPSHOT_MATRIX.map((row) => (
              <tr key={row.era} className="hover:bg-[#FAF7F2]/60 transition-colors">
                <td className="py-3.5 px-3.5 font-semibold text-[#A13822] whitespace-nowrap align-top">
                  {row.era}
                </td>
                <td className="py-3.5 px-3.5 font-mono-code text-[#1F6E78] whitespace-nowrap align-top">
                  {row.population}
                </td>
                <td className="py-3.5 px-3.5 align-top">{row.economyAndCurrency}</td>
                <td className="py-3.5 px-3.5 align-top">{row.foodAndDaily}</td>
                <td className="py-3.5 px-3.5 align-top">{row.connectivityAndEnergy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
