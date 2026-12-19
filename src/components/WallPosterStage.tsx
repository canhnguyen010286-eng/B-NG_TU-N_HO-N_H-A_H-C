import { Search, X } from 'lucide-react';
import {
  CATEGORIES,
  CATEGORY_MAP,
  ELEMENTS,
  GROUPS_8,
  PERIODS,
  type ChemicalElement,
  type ElementCategoryId,
  type PosterPaletteId,
} from '../data/elements';

export type WallStyleId = 'plaster' | 'sage' | 'oak' | 'slate';
export type FrameStyleId = 'oak' | 'black' | 'white' | 'pinned';
export type LayoutModeId = '8-groups' | '18-cols';

export interface PosterSettings {
  wall: WallStyleId;
  frame: FrameStyleId;
  palette: PosterPaletteId;
  layoutMode: LayoutModeId;
  showShells: boolean;
  showVietnamese: boolean;
  showState: boolean;
  posterTitle: string;
  posterSubtitle: string;
}

interface WallPosterStageProps {
  settings: PosterSettings;
  onChangeSettings: (patch: Partial<PosterSettings>) => void;
  selectedElement: ChemicalElement | null;
  onSelectElement: (el: ChemicalElement) => void;
  activeCategory: ElementCategoryId | 'all';
  onChangeCategory: (cat: ElementCategoryId | 'all') => void;
  searchQuery: string;
  onChangeSearch: (q: string) => void;
  /** Render flat without wall/frame controls (used inside print preview) */
  compactPreview?: boolean;
}

const WALL_OPTIONS: { id: WallStyleId; label: string; swatch: string }[] = [
  { id: 'plaster', label: 'Tường vôi sáng', swatch: '#EFECE6' },
  { id: 'sage', label: 'Phòng học xanh', swatch: '#DDE5E0' },
  { id: 'oak', label: 'Tường gỗ nhạt', swatch: '#EAE2D5' },
  { id: 'slate', label: 'Bảng đen phấn', swatch: '#20262B' },
];

const FRAME_OPTIONS: { id: FrameStyleId; label: string }[] = [
  { id: 'oak', label: 'Khung gỗ sồi' },
  { id: 'black', label: 'Khung nhôm đen' },
  { id: 'white', label: 'Khung trắng' },
  { id: 'pinned', label: 'Dán tường' },
];

const PALETTE_OPTIONS: { id: PosterPaletteId; label: string }[] = [
  { id: 'textbook', label: 'Sách giáo khoa' },
  { id: 'academic', label: 'Học thuật' },
  { id: 'monochrome', label: 'Đơn sắc' },
];

const WALL_CLASS_MAP: Record<WallStyleId, string> = {
  plaster: 'wall-plaster',
  sage: 'wall-sage',
  oak: 'wall-oak',
  slate: 'wall-slate',
};

const FRAME_CLASS_MAP: Record<FrameStyleId, string> = {
  oak: 'frame-oak',
  black: 'frame-black',
  white: 'frame-white',
  pinned: 'frame-pinned',
};

export function WallPosterStage({
  settings,
  onChangeSettings,
  selectedElement,
  onSelectElement,
  activeCategory,
  onChangeCategory,
  searchQuery,
  onChangeSearch,
  compactPreview = false,
}: WallPosterStageProps) {
  const isDarkWall = settings.wall === 'slate';
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesFilter = (el: ChemicalElement): boolean => {
    const catMatch = activeCategory === 'all' || el.category === activeCategory;
    if (!catMatch) return false;
    if (!normalizedQuery) return true;
    return (
      String(el.z) === normalizedQuery ||
      el.symbol.toLowerCase().includes(normalizedQuery) ||
      el.iupacName.toLowerCase().includes(normalizedQuery) ||
      (el.vietnameseName?.toLowerCase().includes(normalizedQuery) ?? false)
    );
  };

  const accentHeadingColor =
    settings.palette === 'textbook'
      ? isDarkWall
        ? '#DEC1D5'
        : '#7A4B6B'
      : settings.palette === 'academic'
        ? isDarkWall
          ? '#9FC5E8'
          : '#255075'
        : isDarkWall
          ? '#F0F2F5'
          : '#1B1D21';

  const posterPaperClass = isDarkWall ? 'poster-paper-dark text-[#F0F2F5]' : 'poster-paper text-[#1B1D21]';
  const mutedTextClass = isDarkWall ? 'text-[#B2B9C2]' : 'text-[#5A5F68]';
  const ruleClass = isDarkWall ? 'border-[#333B44]' : 'border-[#DDD8CE]';

  const posterBody = (
    <div
      className={`print-poster-surface relative rounded-[3px] ${posterPaperClass} ${
        settings.frame !== 'pinned' ? 'frame-mat' : ''
      } px-4 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7`}
    >
      {/* Subtle corner brass pins when frameless "Dán tường" mode is active */}
      {settings.frame === 'pinned' && !compactPreview && (
        <>
          <span
            aria-hidden="true"
            className="no-print absolute top-2.5 left-2.5 w-3 h-3 rounded-full bg-gradient-to-br from-[#DFC07A] to-[#987534] shadow-sm border border-black/15"
          />
          <span
            aria-hidden="true"
            className="no-print absolute top-2.5 right-2.5 w-3 h-3 rounded-full bg-gradient-to-br from-[#DFC07A] to-[#987534] shadow-sm border border-black/15"
          />
          <span
            aria-hidden="true"
            className="no-print absolute bottom-2.5 left-2.5 w-3 h-3 rounded-full bg-gradient-to-br from-[#DFC07A] to-[#987534] shadow-sm border border-black/15"
          />
          <span
            aria-hidden="true"
            className="no-print absolute bottom-2.5 right-2.5 w-3 h-3 rounded-full bg-gradient-to-br from-[#DFC07A] to-[#987534] shadow-sm border border-black/15"
          />
        </>
      )}

      {/* Poster header */}
      <div
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b-2"
        style={{ borderColor: accentHeadingColor }}
      >
        <div>
          <h2 className="font-display text-xl sm:text-2xl lg:text-[28px] font-extrabold tracking-tight leading-tight text-balance">
            {settings.posterTitle}
          </h2>
          <p className={`text-xs sm:text-sm mt-1 ${mutedTextClass}`}>{settings.posterSubtitle}</p>
        </div>
        <div className="sm:text-right shrink-0">
          <div
            className="font-mono-num text-sm sm:text-base font-semibold"
            style={{ color: accentHeadingColor }}
          >
            Z = 1 – 20
          </div>
          <div className={`text-xs ${mutedTextClass}`}>
            Khối lượng nguyên tử tính bằng amu
          </div>
        </div>
      </div>

      {/* Scrollable wrapper on narrow screens so nothing ever clips */}
      <div className="mt-4 overflow-x-auto pb-1">
        <div
          className={
            settings.layoutMode === '18-cols'
              ? 'min-w-[920px]'
              : 'min-w-[680px]'
          }
        >
          {/* Column headers */}
          {settings.layoutMode === '8-groups' ? (
            <div className="grid grid-cols-[44px_repeat(8,minmax(0,1fr))] gap-2 sm:gap-2.5 mb-2">
              <div className={`text-[11px] font-mono-num flex items-end justify-center pb-1 ${mutedTextClass}`}>
                CK
              </div>
              {GROUPS_8.map((g) => (
                <div key={g.label} className="text-center pb-1">
                  <div
                    className="font-display text-xs sm:text-sm font-bold leading-none"
                    style={{ color: accentHeadingColor }}
                  >
                    {g.label}
                  </div>
                  <div className={`text-[10px] font-mono-num mt-0.5 ${mutedTextClass}`}>
                    Nhóm {g.sub}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-[36px_repeat(18,minmax(0,1fr))] gap-1 mb-2">
              <div className={`text-[10px] font-mono-num flex items-end justify-center pb-0.5 ${mutedTextClass}`}>
                CK
              </div>
              {Array.from({ length: 18 }, (_, i) => {
                const col = i + 1;
                const match = GROUPS_8.find((g) => Number(g.sub) === col);
                return (
                  <div key={col} className="text-center pb-0.5">
                    <div
                      className="font-display text-[10px] font-bold leading-none min-h-[12px]"
                      style={{ color: match ? accentHeadingColor : 'transparent' }}
                    >
                      {match ? match.label : '·'}
                    </div>
                    <div className={`text-[10px] font-mono-num ${mutedTextClass}`}>{col}</div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Rows by Period */}
          <div className="space-y-2 sm:space-y-2.5">
            {PERIODS.map((period) => {
              const colsCount = settings.layoutMode === '8-groups' ? 8 : 18;
              return (
                <div
                  key={period}
                  className={
                    settings.layoutMode === '8-groups'
                      ? 'grid grid-cols-[44px_repeat(8,minmax(0,1fr))] gap-2 sm:gap-2.5 items-stretch'
                      : 'grid grid-cols-[36px_repeat(18,minmax(0,1fr))] gap-1 items-stretch'
                  }
                >
                  {/* Period axis label */}
                  <div className="flex flex-col items-center justify-center">
                    <span
                      className="font-display text-base sm:text-lg font-bold tabular-nums leading-none"
                      style={{ color: accentHeadingColor }}
                    >
                      {period}
                    </span>
                  </div>

                  {/* Period cells */}
                  {Array.from({ length: colsCount }, (_, idx) => {
                    const colNumber = idx + 1;
                    const element = ELEMENTS.find(
                      (el) =>
                        el.period === period &&
                        (settings.layoutMode === '8-groups' ? el.col8 : el.col18) === colNumber
                    );

                    if (!element) {
                      return (
                        <div
                          key={`empty-${period}-${colNumber}`}
                          aria-hidden="true"
                          className={
                            settings.layoutMode === '8-groups' && period === 1
                              ? `rounded-md border border-dashed ${
                                  isDarkWall ? 'border-[#2D353E]' : 'border-[#E7E3DC]'
                                } opacity-50`
                              : ''
                          }
                        />
                      );
                    }

                    const cat = CATEGORY_MAP[element.category].palettes[settings.palette];
                    const isMatched = matchesFilter(element);
                    const isSelected = selectedElement?.z === element.z;
                    const isCompact = settings.layoutMode === '18-cols';

                    return (
                      <button
                        key={element.z}
                        type="button"
                        onClick={() => onSelectElement(element)}
                        style={{
                          backgroundColor: isDarkWall ? cat.darkBg : cat.bg,
                          borderColor: isSelected
                            ? accentHeadingColor
                            : isDarkWall
                              ? cat.darkBorder
                              : cat.border,
                          color: isDarkWall ? cat.darkText : cat.text,
                        }}
                        className={`group relative flex flex-col justify-between text-left rounded-[6px] border transition-transform duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A4B6B] ${
                          isCompact
                            ? 'p-1.5 min-h-[76px]'
                            : 'p-2 sm:p-2.5 min-h-[106px] sm:min-h-[118px]'
                        } ${
                          isMatched
                            ? 'opacity-100 hover:-translate-y-0.5 hover:shadow-md'
                            : 'opacity-25 hover:opacity-75'
                        } ${isSelected ? 'ring-2 ring-offset-1 ring-[#7A4B6B]' : ''}`}
                        aria-label={`Nguyên tố ${element.z}: ${element.iupacName}${
                          element.vietnameseName ? ` (${element.vietnameseName})` : ''
                        }, kí hiệu ${element.symbol}, khối lượng ${element.massDisplay} amu`}
                      >
                        {/* Top color band encoding category */}
                        <span
                          aria-hidden="true"
                          className="absolute top-0 left-0 right-0 h-[3.5px] rounded-t-[5px]"
                          style={{
                            backgroundColor: isDarkWall ? cat.darkBorder : cat.accent,
                          }}
                        />

                        {/* Atomic number Z & Mass amu */}
                        <div className="flex items-baseline justify-between gap-1 pt-0.5 leading-none font-mono-num">
                          <span
                            className={
                              isCompact
                                ? 'text-[10px] font-semibold'
                                : 'text-xs sm:text-[13px] font-semibold'
                            }
                          >
                            {element.z}
                          </span>
                          <span
                            className={
                              isCompact
                                ? 'text-[9px] opacity-85'
                                : 'text-[10px] sm:text-xs opacity-85'
                            }
                          >
                            {element.massDisplay}
                          </span>
                        </div>

                        {/* Symbol & Name */}
                        <div className="my-auto text-center py-0.5">
                          <div
                            className={`font-display font-extrabold tracking-tight leading-none ${
                              isCompact
                                ? 'text-lg sm:text-xl'
                                : 'text-2xl sm:text-[32px] lg:text-[36px]'
                            }`}
                          >
                            {element.symbol}
                          </div>
                          <div
                            className={`font-medium leading-tight mt-1 truncate ${
                              isCompact ? 'text-[9px]' : 'text-[11px] sm:text-xs'
                            }`}
                          >
                            {element.iupacName}
                          </div>
                          {settings.showVietnamese && element.vietnameseName && !isCompact && (
                            <div className="text-[10px] sm:text-[11px] opacity-80 leading-tight">
                              ({element.vietnameseName})
                            </div>
                          )}
                        </div>

                        {/* Optional bottom metadata */}
                        {!isCompact && (settings.showShells || settings.showState) ? (
                          <div className="flex items-center justify-between gap-1 text-[10px] leading-none opacity-80 pt-1">
                            <span className="font-mono-num truncate">
                              {settings.showShells ? element.shells.join('·') : ''}
                            </span>
                            <span className="shrink-0">
                              {settings.showState ? element.state25C : ''}
                            </span>
                          </div>
                        ) : (
                          <div className="h-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Legend inside the poster */}
      <div className={`mt-5 pt-3.5 border-t ${ruleClass}`}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {!compactPreview && (
            <button
              type="button"
              onClick={() => onChangeCategory('all')}
              className={`no-print text-xs font-medium whitespace-nowrap pb-0.5 transition-colors cursor-pointer ${
                activeCategory === 'all'
                  ? 'border-b-2 font-semibold'
                  : `${mutedTextClass} hover:opacity-100 opacity-85`
              }`}
              style={
                activeCategory === 'all'
                  ? { borderColor: accentHeadingColor, color: accentHeadingColor }
                  : undefined
              }
            >
              Tất cả (20)
            </button>
          )}
          {CATEGORIES.map((cat) => {
            const p = cat.palettes[settings.palette];
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  !compactPreview && onChangeCategory(isActive ? 'all' : cat.id)
                }
                className={`inline-flex items-center gap-1.5 text-xs whitespace-nowrap transition-opacity ${
                  compactPreview ? 'cursor-default' : 'cursor-pointer'
                } ${
                  activeCategory === 'all' || isActive
                    ? 'opacity-100 font-medium'
                    : 'opacity-45 hover:opacity-85'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="w-3 h-3 rounded-[3px] border shrink-0"
                  style={{
                    backgroundColor: isDarkWall ? p.darkBg : p.bg,
                    borderColor: isDarkWall ? p.darkBorder : p.accent,
                  }}
                />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div className={`mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] ${mutedTextClass}`}>
          <span>
            (1) Khối lượng nguyên tử trung bình làm tròn theo SGK Kết nối tri thức (riêng Cl lấy 35,5 amu).
          </span>
          <span className="font-mono-num">
            {settings.layoutMode === '8-groups' ? 'Bố cục 8 nhóm A' : 'Bố cục 18 cột chuẩn'}
          </span>
        </div>
      </div>
    </div>
  );

  if (compactPreview) {
    return <div className="print-only-poster">{posterBody}</div>;
  }

  return (
    <div className="space-y-4">
      {/* Clean Workspace Control Strip above the wall */}
      <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white border border-[#E2DFD7] rounded-xl px-4 py-3">
        {/* Search */}
        <div className="relative w-full lg:w-64 shrink-0">
          <Search
            className="w-4 h-4 text-[#747982] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="Tìm tên, kí hiệu hoặc Z..."
            className="w-full pl-9 pr-8 py-2 text-sm bg-[#F8F7F4] border border-[#E2DFD7] rounded-lg text-[#1B1D21] placeholder:text-[#7A7F88] focus:outline-none focus:border-[#7A4B6B] transition-colors"
            aria-label="Tìm kiếm nguyên tố"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onChangeSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7079] hover:text-[#1B1D21]"
              aria-label="Xóa tìm kiếm"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Layout, Palette & Display Toggles */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
          {/* Layout segmented control */}
          <div
            className="inline-flex items-center p-0.5 bg-[#F2F0EB] rounded-lg border border-[#E2DFD7]"
            role="group"
            aria-label="Bố cục bảng"
          >
            <button
              type="button"
              onClick={() => onChangeSettings({ layoutMode: '8-groups' })}
              className={`px-2.5 py-1.5 rounded-md font-medium whitespace-nowrap transition-colors cursor-pointer ${
                settings.layoutMode === '8-groups'
                  ? 'bg-white text-[#1B1D21] shadow-xs'
                  : 'text-[#5A5F68] hover:text-[#1B1D21]'
              }`}
            >
              8 nhóm A
            </button>
            <button
              type="button"
              onClick={() => onChangeSettings({ layoutMode: '18-cols' })}
              className={`px-2.5 py-1.5 rounded-md font-medium whitespace-nowrap transition-colors cursor-pointer ${
                settings.layoutMode === '18-cols'
                  ? 'bg-white text-[#1B1D21] shadow-xs'
                  : 'text-[#5A5F68] hover:text-[#1B1D21]'
              }`}
            >
              18 cột chuẩn
            </button>
          </div>

          {/* Palette selector */}
          <select
            value={settings.palette}
            onChange={(e) => onChangeSettings({ palette: e.target.value as PosterPaletteId })}
            className="px-2.5 py-1.5 rounded-lg border border-[#E2DFD7] bg-white text-[#1B1D21] font-medium focus:outline-none focus:border-[#7A4B6B] cursor-pointer"
            aria-label="Chọn bảng màu poster"
          >
            {PALETTE_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                Màu: {opt.label}
              </option>
            ))}
          </select>

          {/* Toggle checkboxes */}
          <label className="inline-flex items-center gap-1.5 text-[#3D4148] cursor-pointer select-none whitespace-nowrap">
            <input
              type="checkbox"
              checked={settings.showShells}
              onChange={(e) => onChangeSettings({ showShells: e.target.checked })}
              className="accent-[#7A4B6B] w-3.5 h-3.5 rounded"
            />
            <span>Lớp e⁻</span>
          </label>
          <label className="inline-flex items-center gap-1.5 text-[#3D4148] cursor-pointer select-none whitespace-nowrap">
            <input
              type="checkbox"
              checked={settings.showState}
              onChange={(e) => onChangeSettings({ showState: e.target.checked })}
              className="accent-[#7A4B6B] w-3.5 h-3.5 rounded"
            />
            <span>Trạng thái</span>
          </label>
          <label className="inline-flex items-center gap-1.5 text-[#3D4148] cursor-pointer select-none whitespace-nowrap">
            <input
              type="checkbox"
              checked={settings.showVietnamese}
              onChange={(e) => onChangeSettings({ showVietnamese: e.target.checked })}
              className="accent-[#7A4B6B] w-3.5 h-3.5 rounded"
            />
            <span>Tên Việt</span>
          </label>
        </div>
      </div>

      {/* The Wall Scene hosting the framed periodic table */}
      <div
        className={`print-only-poster relative rounded-2xl border border-[#DFDCD3] overflow-hidden transition-colors duration-200 ${WALL_CLASS_MAP[settings.wall]} px-4 py-8 sm:px-8 sm:py-11 lg:px-12 lg:py-14`}
      >
        {/* Subtle brass wall hook and hanging cord for framed styles */}
        {settings.frame !== 'pinned' && (
          <div
            aria-hidden="true"
            className="no-print flex flex-col items-center -mt-4 mb-0 select-none pointer-events-none"
          >
            <span className="w-3 h-3 rounded-full bg-gradient-to-br from-[#DFC07A] to-[#8C6A2B] border border-black/20 shadow-sm z-10" />
            <svg
              width="220"
              height="28"
              viewBox="0 0 220 28"
              className="-mt-1.5 overflow-visible"
            >
              <line
                x1="110"
                y1="2"
                x2="18"
                y2="28"
                stroke={isDarkWall ? 'rgba(220,200,150,0.45)' : 'rgba(92,74,52,0.38)'}
                strokeWidth="1.4"
              />
              <line
                x1="110"
                y1="2"
                x2="202"
                y2="28"
                stroke={isDarkWall ? 'rgba(220,200,150,0.45)' : 'rgba(92,74,52,0.38)'}
                strokeWidth="1.4"
              />
            </svg>
          </div>
        )}

        {/* Framed poster */}
        <div className={`mx-auto max-w-[1160px] ${FRAME_CLASS_MAP[settings.frame]}`}>
          {posterBody}
        </div>

        {/* Subtle wall & frame customization bar anchored quietly below the frame */}
        <div className="no-print mt-7 flex flex-wrap items-center justify-between gap-4 max-w-[1160px] mx-auto">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`text-xs font-medium mr-1 ${
                isDarkWall ? 'text-[#C8CFD6]' : 'text-[#52565E]'
              }`}
            >
              Mặt tường:
            </span>
            {WALL_OPTIONS.map((w) => {
              const active = settings.wall === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => onChangeSettings({ wall: w.id })}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? isDarkWall
                        ? 'bg-white/15 border-white/50 text-white font-semibold'
                        : 'bg-white border-[#7A4B6B] text-[#1B1D21] font-semibold'
                      : isDarkWall
                        ? 'bg-white/5 border-white/15 text-[#D0D5DB] hover:bg-white/10'
                        : 'bg-white/60 border-[#D8D3C9] text-[#4E525A] hover:bg-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-sm border border-black/15 shrink-0"
                    style={{ backgroundColor: w.swatch }}
                  />
                  <span>{w.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`text-xs font-medium mr-1 ${
                isDarkWall ? 'text-[#C8CFD6]' : 'text-[#52565E]'
              }`}
            >
              Khung treo:
            </span>
            {FRAME_OPTIONS.map((f) => {
              const active = settings.frame === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onChangeSettings({ frame: f.id })}
                  className={`px-2.5 py-1.5 text-xs rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? isDarkWall
                        ? 'bg-white/15 border-white/50 text-white font-semibold'
                        : 'bg-white border-[#7A4B6B] text-[#1B1D21] font-semibold'
                      : isDarkWall
                        ? 'bg-white/5 border-white/15 text-[#D0D5DB] hover:bg-white/10'
                        : 'bg-white/60 border-[#D8D3C9] text-[#4E525A] hover:bg-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="no-print text-xs text-[#5A5F68] text-center">
        Nhấn vào bất kì ô nguyên tố nào trên bảng để xem mô hình nguyên tử Bohr, cách đọc chuẩn IUPAC và ứng dụng thực tế.
      </p>
    </div>
  );
}
