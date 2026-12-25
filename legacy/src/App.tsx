import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCheck,
  Clock,
  Download,
  Expand,
  Info,
  ListChecks,
  Minimize2,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CATEGORY_META,
  CategoryId,
  CUBA_CHECKLIST,
  ERA_LABELS,
  EraId,
} from './data/cubaChecklist';
import { ChecklistCard } from './components/ChecklistCard';
import { PhotoStrip } from './components/PhotoStrip';
import { GlossarySection } from './components/GlossarySection';
import { ExportModal } from './components/ExportModal';

type ViewMode = 'checklist' | 'timeline';

const STORAGE_CHECKED = 'cuba_dossier_checked_v1';
const STORAGE_STARRED = 'cuba_dossier_starred_v1';

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategoryId>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('checklist');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyStarred, setOnlyStarred] = useState(false);

  const [expandedIds, setExpandedIds] = useState<string[]>([
    '01',
    '05',
    '12',
    '26',
  ]);
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CHECKED);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [starredIds, setStarredIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_STARRED);
      return saved ? JSON.parse(saved) : ['05', '10', '12', '26'];
    } catch {
      return ['05', '10', '12', '26'];
    }
  });

  const [isExportOpen, setIsExportOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CHECKED, JSON.stringify(checkedIds));
    } catch {
      // ignore storage errors
    }
  }, [checkedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STARRED, JSON.stringify(starredIds));
    } catch {
      // ignore storage errors
    }
  }, [starredIds]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CUBA_CHECKLIST.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (onlyStarred && !starredIds.includes(item.id)) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.id,
        item.yearLabel,
        item.title,
        item.spanishTerm || '',
        item.audienceHook,
        item.summary,
        ...item.details,
        item.perspectives || '',
        ...item.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, onlyStarred, starredIds, searchQuery]);

  const timelineGroups = useMemo(() => {
    const eras: EraId[] = [
      '1959-1969',
      '1970-1989',
      '1990-2007',
      '2008-2020',
      '2021-2026',
    ];
    return eras
      .map((era) => ({
        era,
        label: ERA_LABELS[era],
        items: filteredItems.filter((item) => item.era === era),
      }))
      .filter((g) => g.items.length > 0);
  }, [filteredItems]);

  const categoryCounts = useMemo(() => {
    const counts: Record<'all' | CategoryId, number> = {
      all: CUBA_CHECKLIST.length,
      history: 0,
      daily: 0,
      culture: 0,
      recent: 0,
    };
    CUBA_CHECKLIST.forEach((item) => {
      counts[item.category] += 1;
    });
    return counts;
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleChecked = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleStarred = (id: string) => {
    setStarredIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const expandAllVisible = () => {
    setExpandedIds(filteredItems.map((i) => i.id));
  };

  const collapseAll = () => {
    setExpandedIds([]);
  };

  const allVisibleExpanded =
    filteredItems.length > 0 &&
    filteredItems.every((item) => expandedIds.includes(item.id));

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C1B18]">
      {/* Top Editorial Banner */}
      <header className="border-b border-[#E6DFD3] bg-[#F5F0E6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#C44D34]/10 border border-[#C44D34]/25 px-3 py-1 text-xs font-semibold text-[#A13822]">
              <ListChecks className="w-3.5 h-3.5" />
              <span>古巴全景档案与民间观察清单 · 1959–2026</span>
            </span>

            <button
              type="button"
              onClick={() => setIsExportOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1B18] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#33312B] transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>导出 / 复制完整文字清单</span>
            </button>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#1C1B18] leading-tight max-w-4xl">
            被距离与封锁遮蔽的加勒比岛国：古巴建政以来的大事件与民间“小事”清单
          </h1>

          <p className="mt-4 text-sm sm:text-base text-[#4A463E] leading-relaxed max-w-3xl">
            正如你所感受到的，古巴虽然不像朝鲜那样实行极端的物理隔绝，但由于长达六十余年的美古禁运与金融制裁、基础设施限制，加上地理位置距中国遥远，中文互联网上的古巴信息长期零散。下面这份清单结合国际主流通讯社与学术机构资料，系统梳理了
            <strong className="font-semibold text-[#1C1B18]">1959年以来的关键历史转折</strong>、
            <strong className="font-semibold text-[#1C1B18]">普通古巴人的真实日常生活与街头“奇招”</strong>，以及
            <strong className="font-semibold text-[#1C1B18]">2024–2026年正在发生的变化</strong>，既方便你自己深入了解，也适合直接梳理给观众。
          </p>

          {/* Explicit Early Source Attribution & Neutrality Notice */}
          <div className="mt-5 rounded-xl border border-[#DCE6E7] bg-white/85 px-4 py-3 flex items-start gap-3 max-w-4xl">
            <ShieldCheck className="w-4 h-4 text-[#1F6E78] shrink-0 mt-0.5" />
            <p className="text-xs text-[#3E4C4E] leading-relaxed">
              <strong className="text-[#1F6E78]">信源归属与中立编纂说明：</strong>
              本清单核心史实、统计数字与多方观点均明确标注来源，主要引用自
              <span className="font-medium"> BBC News、路透社（Reuters）、美联社（AP）、美国外交关系委员会（CFR）、联合国教科文组织（UNESCO）、自由之家（Freedom House）、哈佛大学魏德海中心、New Scientist </span>
              以及
              <span className="font-medium"> 古巴国家统计局（ONEI）</span>
              等公开报道与档案。涉及争议性议题时均同步呈现古巴官方立场、当地民众体验与外部观察者/批评者视角。
            </p>
          </div>

          {/* 4 Snapshot Metrics */}
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-xl border border-[#E6DFD3] bg-white p-3.5">
              <div className="text-[11px] font-medium text-[#6B665D]">
                革命建政至今（BBC / CFR）
              </div>
              <div className="mt-1 text-xl font-bold font-mono-code text-[#1C1B18]">
                1959–2026
              </div>
              <div className="mt-0.5 text-xs text-[#8A8479]">
                历经冷战、特殊时期与2026危机
              </div>
            </div>

            <div className="rounded-xl border border-[#E6DFD3] bg-white p-3.5">
              <div className="text-[11px] font-medium text-[#6B665D]">
                官方常住人口（ONEI 2025年底）
              </div>
              <div className="mt-1 text-xl font-bold font-mono-code text-[#C44D34]">
                ~943 万
              </div>
              <div className="mt-0.5 text-xs text-[#8A8479]">
                人口学家估算实际常住约800万
              </div>
            </div>

            <div className="rounded-xl border border-[#E6DFD3] bg-white p-3.5">
              <div className="text-[11px] font-medium text-[#6B665D]">
                《每周包裹》容量（New Scientist）
              </div>
              <div className="mt-1 text-xl font-bold font-mono-code text-[#1F6E78]">
                ~1 TB / 周
              </div>
              <div className="mt-0.5 text-xs text-[#8A8479]">
                靠硬盘与U盘传播的“线下互联网”
              </div>
            </div>

            <div className="rounded-xl border border-[#E6DFD3] bg-white p-3.5">
              <div className="text-[11px] font-medium text-[#6B665D]">
                本清单阅读与选题进度
              </div>
              <div className="mt-1 text-xl font-bold font-mono-code text-[#B8862D]">
                {checkedIds.length} / {CUBA_CHECKLIST.length}
              </div>
              <div className="mt-0.5 text-xs text-[#8A8479]">
                已收藏讲述重点：{starredIds.length} 项
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Visual Gallery Strip */}
        <PhotoStrip />

        {/* Sticky Filter & Toolbar */}
        <div className="sticky top-2 z-30 mb-6 rounded-2xl border border-[#E6DFD3] bg-white/95 backdrop-blur-md p-3.5 sm:p-4 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-[#1C1B18] text-white'
                    : 'bg-[#FAF7F2] text-[#4A463E] hover:bg-[#EFE9DF]'
                }`}
              >
                全部（{categoryCounts.all}）
              </button>
              {(['history', 'daily', 'culture', 'recent'] as CategoryId[]).map(
                (catId) => {
                  const meta = CATEGORY_META[catId];
                  const active = selectedCategory === catId;
                  return (
                    <button
                      key={catId}
                      type="button"
                      onClick={() => setSelectedCategory(catId)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                        active
                          ? 'bg-[#1C1B18] text-white border-[#1C1B18]'
                          : 'bg-white text-[#4A463E] border-[#E6DFD3] hover:bg-[#FAF7F2]'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          active ? 'bg-white' : meta.dotClass
                        }`}
                      />
                      <span>{meta.label}</span>
                      <span className="opacity-70">({categoryCounts[catId]})</span>
                    </button>
                  );
                }
              )}
            </div>

            {/* Search & Mode Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 sm:flex-initial sm:w-52">
                <Search className="w-3.5 h-3.5 text-[#8A8479] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜索：停电、硬盘、老爷车..."
                  className="w-full rounded-xl border border-[#E6DFD3] bg-[#FAF7F2] pl-8 pr-7 py-1.5 text-xs text-[#1C1B18] placeholder:text-[#8A8479] focus:outline-none focus:ring-2 focus:ring-[#C44D34]/30 focus:bg-white"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8A8479] hover:text-[#1C1B18]"
                    aria-label="清空搜索"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* View Mode Switcher */}
              <div className="inline-flex rounded-xl border border-[#E6DFD3] bg-[#FAF7F2] p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode('checklist')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                    viewMode === 'checklist'
                      ? 'bg-white text-[#1C1B18] shadow-xs'
                      : 'text-[#6B665D] hover:text-[#1C1B18]'
                  }`}
                >
                  <ListChecks className="w-3.5 h-3.5" />
                  <span>清单</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('timeline')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                    viewMode === 'timeline'
                      ? 'bg-white text-[#1C1B18] shadow-xs'
                      : 'text-[#6B665D] hover:text-[#1C1B18]'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>时间轴</span>
                </button>
              </div>
            </div>
          </div>

          {/* Secondary Utility Row */}
          <div className="mt-3 pt-2.5 border-t border-[#EFE9DF] flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-[#6B665D]">
              <Info className="w-3.5 h-3.5 text-[#1F6E78]" />
              <span>
                当前显示 <strong className="text-[#1C1B18]">{filteredItems.length}</strong> 条目（点击卡片可展开具体细节、多方视角与信源）
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setOnlyStarred((v) => !v)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border transition-colors ${
                  onlyStarred
                    ? 'bg-[#B8862D]/15 text-[#7E5712] border-[#B8862D]/40 font-medium'
                    : 'bg-white text-[#6B665D] border-[#E6DFD3] hover:bg-[#FAF7F2]'
                }`}
              >
                <Bookmark className={`w-3 h-3 ${onlyStarred ? 'fill-current' : ''}`} />
                <span>只看选题收藏（{starredIds.length}）</span>
              </button>

              <button
                type="button"
                onClick={allVisibleExpanded ? collapseAll : expandAllVisible}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E6DFD3] bg-white text-[#4A463E] hover:bg-[#FAF7F2] transition-colors"
              >
                {allVisibleExpanded ? (
                  <>
                    <Minimize2 className="w-3 h-3" />
                    <span>全部折叠为目录</span>
                  </>
                ) : (
                  <>
                    <Expand className="w-3 h-3" />
                    <span>展开全部细节</span>
                  </>
                )}
              </button>

              {checkedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCheckedIds([])}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[#8A8479] hover:text-[#1C1B18] transition-colors"
                  title="重置已读勾选"
                >
                  <CheckCheck className="w-3 h-3" />
                  <span>重置进度</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Checklist / Timeline Content */}
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-[#E6DFD3] bg-white p-12 text-center">
            <p className="text-base font-semibold text-[#1C1B18]">
              没有找到匹配的条目
            </p>
            <p className="mt-1 text-xs text-[#6B665D]">
              试试清空搜索关键词或切换全部分类查看。
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setOnlyStarred(false);
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#1C1B18] text-white text-xs font-medium hover:bg-[#33312B]"
            >
              重置所有筛选条件
            </button>
          </div>
        ) : viewMode === 'checklist' ? (
          <div className="space-y-4">
            {filteredItems.map((item) => (
              <ChecklistCard
                key={item.id}
                item={item}
                isExpanded={expandedIds.includes(item.id)}
                onToggleExpand={() => toggleExpand(item.id)}
                isChecked={checkedIds.includes(item.id)}
                onToggleChecked={() => toggleChecked(item.id)}
                isStarred={starredIds.includes(item.id)}
                onToggleStarred={() => toggleStarred(item.id)}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-10">
            {timelineGroups.map((group) => (
              <section key={group.era} className="relative">
                <div className="sticky top-[124px] sm:top-[116px] z-20 mb-4 inline-flex items-center gap-2 rounded-xl bg-[#1C1B18] px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-sm">
                  <Clock className="w-3.5 h-3.5 text-[#E5A93C]" />
                  <span>{group.label}</span>
                  <span className="text-white/60 font-normal">
                    （{group.items.length} 项）
                  </span>
                </div>

                <div className="space-y-4 pl-3 sm:pl-5 border-l-2 border-[#E0D6C6]">
                  {group.items.map((item) => (
                    <ChecklistCard
                      key={item.id}
                      item={item}
                      isExpanded={expandedIds.includes(item.id)}
                      onToggleExpand={() => toggleExpand(item.id)}
                      isChecked={checkedIds.includes(item.id)}
                      onToggleChecked={() => toggleChecked(item.id)}
                      isStarred={starredIds.includes(item.id)}
                      onToggleStarred={() => toggleStarred(item.id)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Street Glossary */}
        <GlossarySection />

        {/* Footer & Source Summary */}
        <footer className="mt-14 pt-8 border-t border-[#E6DFD3] text-xs text-[#6B665D] space-y-3 pb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="font-semibold text-[#1C1B18]">
              古巴全景清单（1959–2026）｜历史脉络 · 民间细节 · 多方信源
            </p>
            <button
              type="button"
              onClick={() => setIsExportOpen(true)}
              className="text-left sm:text-right font-medium text-[#1F6E78] hover:underline"
            >
              需要带走文字版？点此导出 28 项完整清单 →
            </button>
          </div>
          <p className="leading-relaxed">
            主要参考信源包括：BBC News（Cuba Timeline &amp; 2026 Grid Reports）、Reuters（2024–2025 能源、粮食与配给报道）、Associated Press（2024–2026 Libreta 与 Mipymes 实地报道）、Council on Foreign Relations（U.S.-Cuba Relations）、FIU Cuban Research Institute、UNESCO（1965年古巴扫盲研究报告）、Freedom House（Freedom on the Net）、Harvard Weatherhead Center、New Scientist（El Paquete Semanal 研究）、Al Jazeera 及古巴国家统计局（ONEI）公开统计。
          </p>
        </footer>
      </main>

      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        allItems={CUBA_CHECKLIST}
        starredIds={starredIds}
      />
    </div>
  );
}

export default App;
