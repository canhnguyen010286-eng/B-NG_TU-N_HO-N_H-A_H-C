import { useMemo, useState } from 'react';
import { ArrowUpDown, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  CATEGORY_MAP,
  ELEMENTS,
  type ChemicalElement,
  type ElementCategoryId,
  getElementFullLabel,
} from '../data/elements';

interface TextbookTableViewProps {
  onSelectElement: (el: ChemicalElement) => void;
  selectedZ?: number;
}

type SortKey = 'z' | 'iupacName' | 'symbol' | 'massNumber';

export function TextbookTableView({ onSelectElement, selectedZ }: TextbookTableViewProps) {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ElementCategoryId | 'all'>('all');
  const [sortKey, setSortKey] = useState<SortKey>('z');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [showExtended, setShowExtended] = useState(true);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = ELEMENTS.filter((el) => {
      if (categoryFilter !== 'all' && el.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        String(el.z) === q ||
        el.symbol.toLowerCase().includes(q) ||
        el.iupacName.toLowerCase().includes(q) ||
        (el.vietnameseName?.toLowerCase().includes(q) ?? false) ||
        el.massDisplay.includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'z') cmp = a.z - b.z;
      else if (sortKey === 'massNumber') cmp = a.massNumber - b.massNumber;
      else cmp = a[sortKey].localeCompare(b[sortKey], 'en');
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [query, categoryFilter, sortKey, sortDir]);

  return (
    <div className="space-y-5">
      {/* Intro & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1B1D21] text-balance">
            Bảng 20 nguyên tố hoá học đầu tiên
          </h1>
          <p className="text-sm text-[#5A5F68] mt-1">
            Biên soạn đúng theo bảng sách giáo khoa Kết nối tri thức với cuộc sống. Nhấn vào từng dòng để mở mô hình nguyên tử.
          </p>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-[#3E434C] cursor-pointer select-none whitespace-nowrap">
          <input
            type="checkbox"
            checked={showExtended}
            onChange={(e) => setShowExtended(e.target.checked)}
            className="accent-[#7A4B6B] w-4 h-4 rounded"
          />
          <span>Hiện cột phân loại &amp; lớp e⁻</span>
        </label>
      </div>

      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-white border border-[#E2DFD7] rounded-xl p-3">
        <div className="relative flex-1 max-w-sm">
          <Search
            className="w-4 h-4 text-[#747982] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo Z, kí hiệu, tên hoặc khối lượng..."
            className="w-full pl-9 pr-8 py-2 text-sm bg-[#F8F7F4] border border-[#E2DFD7] rounded-lg text-[#1B1D21] placeholder:text-[#7A7F88] focus:outline-none focus:border-[#7A4B6B]"
            aria-label="Tìm nguyên tố trong bảng"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7079] hover:text-[#1B1D21]"
              aria-label="Xóa từ khóa tìm kiếm"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as ElementCategoryId | 'all')}
          className="px-3 py-2 text-sm rounded-lg border border-[#E2DFD7] bg-white text-[#1B1D21] focus:outline-none focus:border-[#7A4B6B] cursor-pointer"
          aria-label="Lọc theo phân loại"
        >
          <option value="all">Tất cả phân loại (20)</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.label}
            </option>
          ))}
        </select>

        <div className="sm:ml-auto text-xs text-[#5A5F68] tabular-nums whitespace-nowrap px-1">
          Đang hiện <span className="font-semibold text-[#1B1D21]">{rows.length}</span> / 20 nguyên tố
        </div>
      </div>

      {/* Textbook Table (styled faithfully after the attached Kết nối tri thức table header hue) */}
      <div className="bg-white border border-[#DFD8CE] rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-[#7A4B6B] text-white">
                <th className="text-center font-semibold px-4 py-3.5 border-r border-white/15 w-[15%]">
                  <button
                    type="button"
                    onClick={() => toggleSort('z')}
                    className="inline-flex items-center gap-1.5 hover:opacity-85 cursor-pointer whitespace-nowrap"
                  >
                    <span>Số hiệu nguyên tử Z</span>
                    <ArrowUpDown className="w-3.5 h-3.5 opacity-80" />
                  </button>
                </th>
                <th className="text-left font-semibold px-5 py-3.5 border-r border-white/15">
                  <button
                    type="button"
                    onClick={() => toggleSort('iupacName')}
                    className="inline-flex items-center gap-1.5 hover:opacity-85 cursor-pointer whitespace-nowrap"
                  >
                    <span>Tên nguyên tố hoá học (IUPAC)</span>
                    <ArrowUpDown className="w-3.5 h-3.5 opacity-80" />
                  </button>
                </th>
                <th className="text-center font-semibold px-4 py-3.5 border-r border-white/15 w-[14%]">
                  <button
                    type="button"
                    onClick={() => toggleSort('symbol')}
                    className="inline-flex items-center gap-1.5 hover:opacity-85 cursor-pointer whitespace-nowrap"
                  >
                    <span>Kí hiệu hoá học</span>
                    <ArrowUpDown className="w-3.5 h-3.5 opacity-80" />
                  </button>
                </th>
                <th className="text-center font-semibold px-4 py-3.5 border-r border-white/15 w-[18%]">
                  <button
                    type="button"
                    onClick={() => toggleSort('massNumber')}
                    className="inline-flex items-center gap-1.5 hover:opacity-85 cursor-pointer whitespace-nowrap"
                  >
                    <span>Khối lượng nguyên tử(1) (amu)</span>
                    <ArrowUpDown className="w-3.5 h-3.5 opacity-80" />
                  </button>
                </th>
                {showExtended && (
                  <>
                    <th className="text-left font-semibold px-4 py-3.5 border-r border-white/15 w-[16%] whitespace-nowrap">
                      Phân loại
                    </th>
                    <th className="text-center font-semibold px-4 py-3.5 border-r border-white/15 w-[12%] whitespace-nowrap">
                      Vị trí
                    </th>
                    <th className="text-center font-semibold px-4 py-3.5 w-[12%] whitespace-nowrap">
                      Lớp e⁻
                    </th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={showExtended ? 7 : 4}
                    className="px-6 py-10 text-center text-sm text-[#5A5F68]"
                  >
                    Không tìm thấy nguyên tố phù hợp với &ldquo;{query}&rdquo;. Hãy thử tìm bằng số hiệu (1–20) hoặc kí hiệu hoá học.
                  </td>
                </tr>
              ) : (
                rows.map((el, idx) => {
                  const isSelected = selectedZ === el.z;
                  const stripeClass = isSelected
                    ? 'bg-[#F3EAF0]'
                    : idx % 2 === 0
                      ? 'bg-[#FAF6F8]/70'
                      : 'bg-white';

                  return (
                    <tr
                      key={el.z}
                      onClick={() => onSelectElement(el)}
                      className={`${stripeClass} border-t border-[#EAE3E7] hover:bg-[#F3EAF0] transition-colors cursor-pointer`}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectElement(el);
                        }
                      }}
                    >
                      <td className="px-4 py-3 text-center font-mono-num font-semibold text-[#1B1D21] border-r border-[#F0EAEF]">
                        {el.z}
                      </td>
                      <td className="px-5 py-3 text-[#1B1D21] font-medium border-r border-[#F0EAEF]">
                        {getElementFullLabel(el)}
                      </td>
                      <td className="px-4 py-3 text-center font-display font-bold text-base text-[#5E3651] border-r border-[#F0EAEF]">
                        {el.symbol}
                      </td>
                      <td className="px-4 py-3 text-center font-mono-num font-medium text-[#1B1D21] border-r border-[#F0EAEF]">
                        {el.massDisplay}
                      </td>
                      {showExtended && (
                        <>
                          <td className="px-4 py-3 text-[#3E434C] border-r border-[#F0EAEF] whitespace-nowrap">
                            {CATEGORY_MAP[el.category].label}
                          </td>
                          <td className="px-4 py-3 text-center text-[#5A5F68] font-mono-num text-xs border-r border-[#F0EAEF] whitespace-nowrap">
                            CK {el.period} · {el.groupA}
                          </td>
                          <td className="px-4 py-3 text-center font-mono-num text-xs text-[#3E434C] whitespace-nowrap">
                            {el.shells.join(', ')}
                          </td>
                        </>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footnote explaining (1) */}
      <p className="text-xs leading-relaxed text-[#5A5F68]">
        <span className="font-semibold text-[#1B1D21]">Ghi chú (1):</span> Giá trị khối lượng nguyên tử được làm tròn đến hàng đơn vị theo SGK <em>Kết nối tri thức với cuộc sống</em> (riêng chlorine lấy <span className="font-mono-num font-medium">35,5</span> amu). Argon (Z = 18, 40 amu) có khối lượng nguyên tử lớn hơn potassium (Z = 19, 39 amu) vì bảng tuần hoàn sắp xếp theo số hiệu nguyên tử Z tăng dần.
      </p>
    </div>
  );
}
