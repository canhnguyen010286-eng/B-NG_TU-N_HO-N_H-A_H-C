import { useState } from 'react';
import { Download, Printer } from 'lucide-react';
import { buildPosterSvg, type ChemicalElement, type PosterPaletteId } from '../data/elements';
import { WallPosterStage, type PosterSettings } from './WallPosterStage';

interface PrintStudioViewProps {
  settings: PosterSettings;
  onChangeSettings: (patch: Partial<PosterSettings>) => void;
  onSelectElement: (el: ChemicalElement) => void;
}

type PaperSizeId = 'a4' | 'a3' | 'a2';

const PAPER_SIZES: {
  id: PaperSizeId;
  label: string;
  dim: string;
  bestFor: string;
  paper: string;
}[] = [
  {
    id: 'a4',
    label: 'A4 ngang',
    dim: '297 × 210 mm',
    bestFor: 'Dán góc bàn học cá nhân hoặc kẹp sổ ôn tập.',
    paper: 'Giấy 120–160 gsm mờ',
  },
  {
    id: 'a3',
    label: 'A3 ngang (Khuyên dùng)',
    dim: '420 × 297 mm',
    bestFor: 'Treo tường phòng học tại nhà — chữ rõ ở khoảng cách 1,5–2 m.',
    paper: 'Giấy Couché / mỹ thuật mờ 200 gsm',
  },
  {
    id: 'a2',
    label: 'A2 treo lớp',
    dim: '594 × 420 mm',
    bestFor: 'Treo bảng lớp học hoặc góc học tập nhóm, dùng file SVG sắc nét.',
    paper: 'In PP cán mờ hoặc giấy ảnh mờ 250 gsm',
  },
];

export function PrintStudioView({
  settings,
  onChangeSettings,
  onSelectElement,
}: PrintStudioViewProps) {
  const [paperSize, setPaperSize] = useState<PaperSizeId>('a3');
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const selectedSize = PAPER_SIZES.find((s) => s.id === paperSize) ?? PAPER_SIZES[1];

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadSvg = () => {
    const svgContent = buildPosterSvg({
      title: settings.posterTitle,
      subtitle: settings.posterSubtitle,
      palette: settings.palette,
      showShells: settings.showShells,
      showVietnamese: settings.showVietnamese,
      showState: settings.showState,
      layoutMode: settings.layoutMode,
    });
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `bang-nguyen-to-treo-tuong-${paperSize}.svg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setExportNotice(
      `Đã tải file vector SVG (${selectedSize.label}). Em có thể gửi file này ra tiệm in để phóng to mọi kích thước không bị vỡ nét.`
    );
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="no-print">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1B1D21]">
          Thiết kế &amp; In poster treo tường
        </h1>
        <p className="text-sm text-[#5A5F68] mt-1">
          Tùy chỉnh tiêu đề lớp học, chọn khổ giấy và xuất bản in PDF hoặc file vector SVG sắc nét để đóng khung treo tường.
        </p>
      </div>

      {/* Two-zone configuration layout */}
      <div className="no-print grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 bg-white border border-[#E2DFD7] rounded-xl p-5 space-y-5">
          <div>
            <h2 className="text-sm font-semibold text-[#1B1D21] mb-3">Nội dung trên poster</h2>
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="poster-title"
                  className="block text-xs font-medium text-[#5A5F68] mb-1"
                >
                  Tiêu đề bảng
                </label>
                <input
                  id="poster-title"
                  type="text"
                  value={settings.posterTitle}
                  onChange={(e) => onChangeSettings({ posterTitle: e.target.value })}
                  maxLength={60}
                  className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#DDD9D1] rounded-lg text-[#1B1D21] focus:outline-none focus:border-[#7A4B6B]"
                />
              </div>
              <div>
                <label
                  htmlFor="poster-subtitle"
                  className="block text-xs font-medium text-[#5A5F68] mb-1"
                >
                  Dòng phụ (tên lớp / trường / nhóm thực hiện)
                </label>
                <input
                  id="poster-subtitle"
                  type="text"
                  value={settings.posterSubtitle}
                  onChange={(e) => onChangeSettings({ posterSubtitle: e.target.value })}
                  maxLength={90}
                  className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#DDD9D1] rounded-lg text-[#1B1D21] focus:outline-none focus:border-[#7A4B6B]"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-[#ECE9E2] pt-4 space-y-3">
            <h2 className="text-sm font-semibold text-[#1B1D21]">Tùy chọn hiển thị khi in</h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-[#5A5F68] mb-1">Bảng màu</label>
                <select
                  value={settings.palette}
                  onChange={(e) =>
                    onChangeSettings({ palette: e.target.value as PosterPaletteId })
                  }
                  className="w-full px-2.5 py-2 text-sm rounded-lg border border-[#DDD9D1] bg-white focus:outline-none focus:border-[#7A4B6B]"
                >
                  <option value="textbook">Sách giáo khoa</option>
                  <option value="academic">Học thuật</option>
                  <option value="monochrome">Đơn sắc (đen trắng)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#5A5F68] mb-1">Bố cục cột</label>
                <select
                  value={settings.layoutMode}
                  onChange={(e) =>
                    onChangeSettings({
                      layoutMode: e.target.value as '8-groups' | '18-cols',
                    })
                  }
                  className="w-full px-2.5 py-2 text-sm rounded-lg border border-[#DDD9D1] bg-white focus:outline-none focus:border-[#7A4B6B]"
                >
                  <option value="8-groups">8 nhóm A (chữ to)</option>
                  <option value="18-cols">18 cột chuẩn</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-xs text-[#3E434C]">
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.showShells}
                  onChange={(e) => onChangeSettings({ showShells: e.target.checked })}
                  className="accent-[#7A4B6B] w-3.5 h-3.5 rounded"
                />
                <span>Hiện số lớp e⁻</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.showState}
                  onChange={(e) => onChangeSettings({ showState: e.target.checked })}
                  className="accent-[#7A4B6B] w-3.5 h-3.5 rounded"
                />
                <span>Hiện trạng thái</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.showVietnamese}
                  onChange={(e) => onChangeSettings({ showVietnamese: e.target.checked })}
                  className="accent-[#7A4B6B] w-3.5 h-3.5 rounded"
                />
                <span>Hiện tên Việt</span>
              </label>
            </div>
          </div>

          <div className="border-t border-[#ECE9E2] pt-4 space-y-2.5">
            <h2 className="text-sm font-semibold text-[#1B1D21]">Khổ giấy gợi ý</h2>
            <div className="space-y-2">
              {PAPER_SIZES.map((size) => {
                const active = size.id === paperSize;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setPaperSize(size.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#F8F3F6] border-[#7A4B6B] text-[#1B1D21]'
                        : 'bg-[#FAF9F6] border-[#E5E2DB] text-[#3E434C] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold">{size.label}</span>
                      <span className="font-mono-num text-xs text-[#5A5F68]">{size.dim}</span>
                    </div>
                    <p className="text-xs text-[#5A5F68] mt-0.5">{size.bestFor}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Export Actions */}
          <div className="border-t border-[#ECE9E2] pt-4 space-y-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#7A4B6B] text-white hover:bg-[#633B56] transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>In bảng ngay (PDF / Máy in)</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadSvg}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-[#DDD9D1] bg-white text-[#1B1D21] hover:bg-[#F5F4F0] transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Tải file ảnh vector SVG</span>
            </button>
            {exportNotice && (
              <p className="text-xs leading-relaxed text-[#245C25] bg-[#EFF6EE] border border-[#BFD9BC] rounded-lg px-3 py-2">
                {exportNotice}
              </p>
            )}
          </div>
        </div>

        {/* Mounting Tips Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white border border-[#E2DFD7] rounded-xl p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <h2 className="text-sm font-semibold text-[#1B1D21]">
                Hướng dẫn treo tường — Khổ {selectedSize.label}
              </h2>
              <span className="font-mono-num text-xs text-[#5A5F68]">{selectedSize.paper}</span>
            </div>
            <ol className="space-y-2 text-sm text-[#3E434C] list-decimal list-inside">
              <li>
                Chọn <strong className="text-[#1B1D21]">In bảng ngay</strong> rồi bật mục{' '}
                <em>Đồ họa nền (Background graphics)</em> trong hộp thoại in để giữ đầy đủ màu phân loại.
              </li>
              <li>
                Nếu in khổ A3 hoặc A2 tại tiệm in, ưu tiên gửi file{' '}
                <strong className="text-[#1B1D21]">SVG</strong> để đường viền và chữ tiếng Việt sắc nét tuyệt đối.
              </li>
              <li>
                Treo bảng ngang tầm mắt học sinh (tâm bảng cách sàn khoảng 135–145 cm đối với góc bàn học).
              </li>
            </ol>
          </div>

          <div className="border border-[#DFDCD3] rounded-xl overflow-hidden shadow-xs bg-white">
            <WallPosterStage
              settings={{ ...settings, wall: 'plaster', frame: 'pinned' }}
              onChangeSettings={onChangeSettings}
              selectedElement={null}
              onSelectElement={onSelectElement}
              activeCategory="all"
              onChangeCategory={() => {}}
              searchQuery=""
              onChangeSearch={() => {}}
              compactPreview
            />
          </div>
        </div>
      </div>

      {/* Print-only full-width poster */}
      <div className="hidden print:block">
        <WallPosterStage
          settings={{ ...settings, wall: 'plaster', frame: 'pinned' }}
          onChangeSettings={onChangeSettings}
          selectedElement={null}
          onSelectElement={() => {}}
          activeCategory="all"
          onChangeCategory={() => {}}
          searchQuery=""
          onChangeSearch={() => {}}
          compactPreview
        />
      </div>
    </div>
  );
}
