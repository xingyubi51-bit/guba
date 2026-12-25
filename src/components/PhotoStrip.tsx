import React, { useState } from 'react';
import { Camera, X, Maximize2 } from 'lucide-react';
import { PHOTO_GALLERY } from '../data/cubaChecklist';

export const PhotoStrip: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section aria-label="哈瓦那街景实拍" className="mb-10">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#6B665D]">
          <Camera className="w-3.5 h-3.5 text-[#C44D34]" />
          <span>哈瓦那街头切片 · 实拍图集（点击查看大图）</span>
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
            <img
              src={PHOTO_GALLERY[activeIndex].url}
              alt={PHOTO_GALLERY[activeIndex].caption}
              className="w-full max-h-[72vh] object-cover"
            />
            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-[#FAF7F2]">
              <p className="text-sm font-medium text-[#1C1B18]">
                {PHOTO_GALLERY[activeIndex].caption}
              </p>
              <span className="text-xs text-[#6B665D] shrink-0">
                摄影：{PHOTO_GALLERY[activeIndex].credit}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
