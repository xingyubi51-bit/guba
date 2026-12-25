"use client";

import React, { useState } from "react";
import { Camera, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { PHOTO_GALLERY } from "@/lib/cubaMeta";

export const PhotoStrip: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handlePrev = () => {
    if (activeIndex === null) return;
    setActiveIndex(
      (activeIndex - 1 + PHOTO_GALLERY.length) % PHOTO_GALLERY.length
    );
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % PHOTO_GALLERY.length);
  };

  return (
    <section aria-label="古巴街景实拍图集" className="mb-8">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#6B665D]">
          <Camera className="w-3.5 h-3.5 text-[#C44D34]" />
          <span>
            哈瓦那与特立尼达街头切片 · 实拍图集（{PHOTO_GALLERY.length}{" "}
            张，点击查看大图）
          </span>
        </div>
        <span className="text-xs text-[#8A8479]">图源：Pexels 纪实摄影</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {PHOTO_GALLERY.map((photo, idx) => (
          <button
            key={photo.url}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group relative overflow-hidden rounded-xl border border-[#E6DFD3] bg-white text-left shadow-xs hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-[#C44D34]/40"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAE3D7]">
              <img
                src={photo.url}
                alt={photo.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <span className="absolute top-2.5 left-2.5 rounded-md bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs">
              {photo.tag}
            </span>
            <div className="absolute top-2.5 right-2.5 rounded-full bg-black/45 p-1.5 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-xs">
              <Maximize2 className="w-3.5 h-3.5" />
            </div>
            <div className="p-3">
              <p className="text-xs font-medium leading-relaxed text-[#2C2A26] line-clamp-2">
                {photo.caption}
              </p>
              <p className="mt-1 text-[11px] text-[#8A8479]">{photo.credit}</p>
            </div>
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl bg-[#FAF7F2] overflow-hidden shadow-2xl border border-[#E6DFD3]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute top-3 right-3 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black/80 transition-colors"
              aria-label="关闭大图"
            >
              <X className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/55 p-2 text-white hover:bg-black/80 transition-colors"
              aria-label="上一张"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/55 p-2 text-white hover:bg-black/80 transition-colors"
              aria-label="下一张"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="bg-black flex items-center justify-center max-h-[72vh]">
              <img
                src={PHOTO_GALLERY[activeIndex].url}
                alt={PHOTO_GALLERY[activeIndex].caption}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>

            <div className="p-4 sm:p-5 bg-[#FAF7F2] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <span className="inline-block mb-1 rounded bg-[#C44D34]/10 px-2 py-0.5 text-[11px] font-semibold text-[#A13822]">
                  {PHOTO_GALLERY[activeIndex].tag} · {activeIndex + 1}/
                  {PHOTO_GALLERY.length}
                </span>
                <p className="text-sm font-medium text-[#1C1B18]">
                  {PHOTO_GALLERY[activeIndex].caption}
                </p>
              </div>
              <span className="text-xs text-[#6B665D] shrink-0">
                {PHOTO_GALLERY[activeIndex].credit}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
