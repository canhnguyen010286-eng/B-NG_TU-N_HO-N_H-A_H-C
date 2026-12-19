import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Volume2, X } from 'lucide-react';
import {
  CATEGORY_MAP,
  type ChemicalElement,
  type PosterPaletteId,
  getElementFullLabel,
} from '../data/elements';
import { BohrModel } from './BohrModel';

interface ElementInspectorProps {
  element: ChemicalElement;
  palette: PosterPaletteId;
  onClose: () => void;
  onSelectByZ: (z: number) => void;
  isModal?: boolean;
}

export function ElementInspector({
  element,
  palette,
  onClose,
  onSelectByZ,
  isModal = false,
}: ElementInspectorProps) {
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);
  const categoryMeta = CATEGORY_MAP[element.category];
  const colorSet = categoryMeta.palettes[palette === 'monochrome' ? 'academic' : palette];

  useEffect(() => {
    setSpeechNotice(null);
  }, [element.z]);

  useEffect(() => {
    if (!isModal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && element.z > 1) onSelectByZ(element.z - 1);
      if (e.key === 'ArrowRight' && element.z < 20) onSelectByZ(element.z + 1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isModal, element.z, onClose, onSelectByZ]);

  const handlePronounce = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechNotice('Trình duyệt chưa hỗ trợ đọc âm thanh.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(element.speechText);
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
      setSpeechNotice(null);
    } catch {
      setSpeechNotice('Không phát được âm thanh lúc này.');
    }
  };

  const content = (
    <div className="flex flex-col h-full bg-white text-[#1B1D21]">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-4 border-b border-[#E9E6DF]">
        <div className="flex items-center gap-3.5 min-w-0">
          <div
            className="w-16 h-16 shrink-0 rounded-lg border flex flex-col justify-between p-1.5"
            style={{
              backgroundColor: colorSet.bg,
              borderColor: colorSet.border,
              color: colorSet.text,
            }}
          >
            <div className="flex items-center justify-between text-[10px] font-mono-num leading-none">
              <span className="font-semibold">{element.z}</span>
              <span>{element.massDisplay}</span>
            </div>
            <div className="font-display text-2xl font-extrabold leading-none text-center">
              {element.symbol}
            </div>
            <div className="h-1" />
          </div>

          <div className="min-w-0">
            <div className="text-xs text-[#5A5F68] flex items-center gap-1.5 flex-wrap">
              <span>{categoryMeta.label}</span>
              <span aria-hidden="true">·</span>
              <span>Chu kì {element.period}</span>
              <span aria-hidden="true">·</span>
              <span>Nhóm {element.groupA}</span>
            </div>
            <h2 className="font-display text-xl font-bold tracking-tight text-[#1B1D21] mt-0.5 truncate">
              {getElementFullLabel(element)}
            </h2>
            <div className="mt-1 flex items-center gap-2 text-xs text-[#5A5F68]">
              <span className="font-mono-num">{element.pronunciation}</span>
              <button
                type="button"
                onClick={handlePronounce}
                className="inline-flex items-center gap-1 text-[#7A4B6B] hover:text-[#633B56] font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A4B6B]"
                title="Nghe phát âm tiếng Anh chuẩn IUPAC"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Nghe</span>
              </button>
            </div>
            {speechNotice && <p className="text-[11px] text-[#9A4E3B] mt-0.5">{speechNotice}</p>}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-2 -mr-1 -mt-1 text-[#5A5F68] hover:text-[#1B1D21] hover:bg-[#F5F4F0] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A4B6B]"
          aria-label="Đóng bảng thông tin nguyên tố"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
        {/* Bohr diagram */}
        <section>
          <h3 className="text-sm font-semibold text-[#1B1D21] mb-2">
            Mô hình nguyên tử Bohr
          </h3>
          <div className="bg-[#FAF9F6] rounded-lg border border-[#ECE9E2] p-4">
            <BohrModel element={element} accentColor={colorSet.accent} />
          </div>
        </section>

        {/* Summary */}
        <section>
          <p className="text-sm leading-relaxed text-[#383C44]">{element.summary}</p>
        </section>

        {/* Textbook specifications */}
        <section>
          <h3 className="text-sm font-semibold text-[#1B1D21] mb-2.5">
            Thông số chuẩn SGK
          </h3>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm border-t border-b border-[#ECE9E2] py-3">
            <div>
              <dt className="text-xs text-[#5A5F68]">Số hiệu nguyên tử Z</dt>
              <dd className="font-mono-num font-semibold text-[#1B1D21] mt-0.5">{element.z}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#5A5F68]">Khối lượng (amu)</dt>
              <dd className="font-mono-num font-semibold text-[#1B1D21] mt-0.5">
                {element.massDisplay}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5A5F68]">Trạng thái (25°C)</dt>
              <dd className="font-medium text-[#1B1D21] mt-0.5">{element.state25C}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#5A5F68]">Hóa trị phổ biến</dt>
              <dd className="font-mono-num font-medium text-[#1B1D21] mt-0.5">{element.valence}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#5A5F68]">Độ âm điện</dt>
              <dd className="font-mono-num font-medium text-[#1B1D21] mt-0.5">
                {element.electronegativity}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5A5F68]">Phát hiện năm</dt>
              <dd className="font-mono-num font-medium text-[#1B1D21] mt-0.5">
                {element.discoveryYear}
              </dd>
            </div>
            <div className="col-span-2 pt-1 border-t border-[#F0EDE7]">
              <dt className="text-xs text-[#5A5F68]">Cấu hình electron</dt>
              <dd className="font-mono-num text-[13px] font-medium text-[#1B1D21] mt-0.5">
                {element.electronConfig}
              </dd>
            </div>
          </dl>
        </section>

        {/* Textbook special note */}
        {element.textbookNote && (
          <section className="rounded-lg bg-[#F8F3F6] border border-[#E5D5E0] px-4 py-3">
            <h3 className="text-xs font-semibold text-[#633B56] mb-1">Ghi chú SGK</h3>
            <p className="text-[13px] leading-relaxed text-[#45283C]">{element.textbookNote}</p>
          </section>
        )}

        {/* Everyday applications */}
        <section>
          <h3 className="text-sm font-semibold text-[#1B1D21] mb-2">Ứng dụng trong đời sống</h3>
          <ul className="space-y-2 text-[13.5px] leading-relaxed text-[#383C44]">
            {element.applications.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: colorSet.accent }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Footer Prev / Next navigation */}
      <div className="flex items-center justify-between gap-2 px-5 py-3.5 border-t border-[#E9E6DF] bg-[#FAF9F6]">
        <button
          type="button"
          disabled={element.z <= 1}
          onClick={() => onSelectByZ(element.z - 1)}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-[#DDD9D1] bg-white text-[#1B1D21] hover:bg-[#F5F4F0] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A4B6B]"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Nguyên tố trước</span>
        </button>

        <span className="font-mono-num text-xs text-[#5A5F68]">{element.z} / 20</span>

        <button
          type="button"
          disabled={element.z >= 20}
          onClick={() => onSelectByZ(element.z + 1)}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-[#DDD9D1] bg-white text-[#1B1D21] hover:bg-[#F5F4F0] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A4B6B]"
        >
          <span>Nguyên tố tiếp</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div
        className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]"
        role="dialog"
        aria-modal="true"
        aria-label={`Thông tin nguyên tố ${element.iupacName}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="w-full max-w-md h-full shadow-2xl overflow-hidden">{content}</div>
      </div>
    );
  }

  return (
    <aside className="rounded-xl border border-[#E2DFD7] overflow-hidden shadow-sm h-full">
      {content}
    </aside>
  );
}
