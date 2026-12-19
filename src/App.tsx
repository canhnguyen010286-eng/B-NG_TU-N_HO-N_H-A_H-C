import { useEffect, useState } from 'react';
import { Printer } from 'lucide-react';
import { ELEMENTS, type ChemicalElement, type ElementCategoryId } from './data/elements';
import { ElementInspector } from './components/ElementInspector';
import { PrintStudioView } from './components/PrintStudioView';
import { StudyArena } from './components/StudyArena';
import { TextbookTableView } from './components/TextbookTableView';
import { WallPosterStage, type PosterSettings } from './components/WallPosterStage';

type ViewId = 'wall' | 'table' | 'study' | 'print';

const SETTINGS_STORAGE_KEY = 'periodic_wall_settings_v1';

const DEFAULT_SETTINGS: PosterSettings = {
  wall: 'plaster',
  frame: 'oak',
  palette: 'textbook',
  layoutMode: '8-groups',
  showShells: true,
  showVietnamese: true,
  showState: true,
  posterTitle: 'Bảng 20 Nguyên Tố Hoá Học',
  posterSubtitle: 'Chuẩn sách giáo khoa Kết nối tri thức với cuộc sống · Dự án treo tường',
};

const NAV_ITEMS: { id: ViewId; label: string }[] = [
  { id: 'wall', label: 'Treo tường' },
  { id: 'table', label: 'Bảng SGK' },
  { id: 'study', label: 'Ôn tập' },
  { id: 'print', label: 'In ấn' },
];

export default function App() {
  const [view, setView] = useState<ViewId>('wall');
  const [selectedElement, setSelectedElement] = useState<ChemicalElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<ElementCategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [settings, setSettings] = useState<PosterSettings>(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_SETTINGS, ...(JSON.parse(saved) as Partial<PosterSettings>) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_SETTINGS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore storage errors
    }
  }, [settings]);

  const updateSettings = (patch: Partial<PosterSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleSelectByZ = (z: number) => {
    const found = ELEMENTS.find((el) => el.z === z);
    if (found) setSelectedElement(found);
  };

  const handleHeaderPrint = () => {
    if (view === 'print') {
      window.print();
    } else {
      setView('print');
      setSelectedElement(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F4F0] text-[#1B1D21]">
      {/* Strict 3-zone top bar */}
      <header className="no-print sticky top-0 z-30 bg-[#F5F4F0]/95 backdrop-blur-xs border-b border-[#E2DFD7]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => {
              setView('wall');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-lg font-extrabold tracking-tight text-[#1B1D21] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A4B6B]"
          >
            Bảng Nguyên Tố
          </button>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium"
            aria-label="Điều hướng chính"
          >
            {NAV_ITEMS.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A4B6B] ${
                    active
                      ? 'text-[#7A4B6B] border-[#7A4B6B] font-semibold'
                      : 'text-[#5A5F68] border-transparent hover:text-[#1B1D21] hover:border-[#C8C3B9]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleHeaderPrint}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#7A4B6B] hover:bg-[#633B56] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A4B6B]"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>In bảng A3</span>
            </button>
          </div>
        </div>

        {/* Compact mobile navigation row */}
        <nav
          className="md:hidden border-t border-[#E6E3DC] px-4 flex items-center justify-between overflow-x-auto"
          aria-label="Điều hướng di động"
        >
          {NAV_ITEMS.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
                className={`py-2.5 px-2 text-xs font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                  active
                    ? 'text-[#7A4B6B] border-[#7A4B6B] font-semibold'
                    : 'text-[#5A5F68] border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main content */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {view === 'wall' && (
          <div className="space-y-6">
            {/* Concise student intro */}
            <div className="no-print flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1B1D21] text-balance">
                  Bảng nguyên tố hóa học treo tường
                </h1>
                <p className="text-sm text-[#5A5F68] mt-1">
                  Tài liệu học tập tương tác gồm 20 nguyên tố đầu tiên (H đến Ca) · Chuẩn SGK Kết nối tri thức với cuộc sống
                </p>
              </div>
              <div className="text-xs text-[#5A5F68] whitespace-nowrap shrink-0">
                4 chu kì · 8 nhóm A · 20 nguyên tố
              </div>
            </div>

            <WallPosterStage
              settings={settings}
              onChangeSettings={updateSettings}
              selectedElement={selectedElement}
              onSelectElement={(el) => setSelectedElement(el)}
              activeCategory={activeCategory}
              onChangeCategory={setActiveCategory}
              searchQuery={searchQuery}
              onChangeSearch={setSearchQuery}
            />
          </div>
        )}

        {view === 'table' && (
          <TextbookTableView
            onSelectElement={(el) => setSelectedElement(el)}
            selectedZ={selectedElement?.z}
          />
        )}

        {view === 'study' && <StudyArena />}

        {view === 'print' && (
          <PrintStudioView
            settings={settings}
            onChangeSettings={updateSettings}
            onSelectElement={(el) => setSelectedElement(el)}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="no-print border-t border-[#E2DFD7] bg-[#F5F4F0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#5A5F68]">
          <span>Bảng Nguyên Tố Treo Tường · Dữ liệu Z = 1 đến 20 theo SGK Kết nối tri thức với cuộc sống</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setView('table')}
              className="hover:text-[#1B1D21] cursor-pointer whitespace-nowrap"
            >
              Tra cứu bảng SGK
            </button>
            <button
              type="button"
              onClick={() => setView('study')}
              className="hover:text-[#1B1D21] cursor-pointer whitespace-nowrap"
            >
              Ôn tập ngay
            </button>
          </div>
        </div>
      </footer>

      {/* Interactive Element Inspector Drawer */}
      {selectedElement && (
        <ElementInspector
          element={selectedElement}
          palette={settings.palette}
          onClose={() => setSelectedElement(null)}
          onSelectByZ={handleSelectByZ}
          isModal
        />
      )}
    </div>
  );
}
