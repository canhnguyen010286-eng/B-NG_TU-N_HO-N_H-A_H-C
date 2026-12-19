import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
  X,
} from 'lucide-react';
import {
  CATEGORY_MAP,
  ELEMENTS,
  type ChemicalElement,
  getElementFullLabel,
} from '../data/elements';

type StudyTab = 'flashcards' | 'quiz';
type QuizMode = 'symbol-to-name' | 'name-to-symbol' | 'mass' | 'atomic-number';

interface QuizQuestion {
  target: ChemicalElement;
  prompt: string;
  subPrompt: string;
  choices: string[];
  correctAnswer: string;
  explanation: string;
}

const MASTERED_STORAGE_KEY = 'periodic_wall_mastered_z_v1';
const BEST_SCORE_STORAGE_KEY = 'periodic_wall_quiz_best_v1';

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildQuiz(mode: QuizMode, length: number): QuizQuestion[] {
  const targets = shuffleArray(ELEMENTS).slice(0, length);
  return targets.map((target) => {
    let prompt = '';
    let subPrompt = '';
    let correctAnswer = '';
    let explanation = '';
    let optionGetter: (el: ChemicalElement) => string;

    if (mode === 'symbol-to-name') {
      prompt = target.symbol;
      subPrompt = 'Kí hiệu hoá học này ứng với nguyên tố nào?';
      correctAnswer = getElementFullLabel(target);
      explanation = `${target.symbol} là ${getElementFullLabel(target)} (Z = ${target.z}, khối lượng ${target.massDisplay} amu).`;
      optionGetter = (el) => getElementFullLabel(el);
    } else if (mode === 'name-to-symbol') {
      prompt = getElementFullLabel(target);
      subPrompt = 'Chọn kí hiệu hoá học đúng của nguyên tố này:';
      correctAnswer = target.symbol;
      explanation = `Nguyên tố ${getElementFullLabel(target)} có kí hiệu là ${target.symbol} (Z = ${target.z}).`;
      optionGetter = (el) => el.symbol;
    } else if (mode === 'mass') {
      prompt = `${target.symbol} · ${getElementFullLabel(target)}`;
      subPrompt = 'Khối lượng nguyên tử (amu) theo SGK là bao nhiêu?';
      correctAnswer = `${target.massDisplay} amu`;
      explanation = `Theo SGK, ${getElementFullLabel(target)} (Z = ${target.z}) có khối lượng nguyên tử là ${target.massDisplay} amu.`;
      optionGetter = (el) => `${el.massDisplay} amu`;
    } else {
      prompt = `${target.symbol} · ${getElementFullLabel(target)}`;
      subPrompt = 'Số hiệu nguyên tử Z của nguyên tố này là bao nhiêu?';
      correctAnswer = `Z = ${target.z}`;
      explanation = `${getElementFullLabel(target)} (${target.symbol}) đứng ở ô số ${target.z} trong bảng tuần hoàn.`;
      optionGetter = (el) => `Z = ${el.z}`;
    }

    const distractors = shuffleArray(
      ELEMENTS.filter((el) => el.z !== target.z && optionGetter(el) !== correctAnswer)
    )
      .map(optionGetter)
      .filter((val, idx, self) => self.indexOf(val) === idx)
      .slice(0, 3);

    return {
      target,
      prompt,
      subPrompt,
      choices: shuffleArray([correctAnswer, ...distractors]),
      correctAnswer,
      explanation,
    };
  });
}

export function StudyArena() {
  const [tab, setTab] = useState<StudyTab>('flashcards');

  // Flashcard state
  const [mastered, setMastered] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(MASTERED_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as number[];
    } catch {
      // ignore storage errors
    }
    return [];
  });
  const [onlyRemaining, setOnlyRemaining] = useState(false);
  const [deckOrder, setDeckOrder] = useState<number[]>(() => ELEMENTS.map((el) => el.z));
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Quiz state
  const [quizMode, setQuizMode] = useState<QuizMode>('symbol-to-name');
  const [quizLength, setQuizLength] = useState<10 | 20>(10);
  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    buildQuiz('symbol-to-name', 10)
  );
  const [qIndex, setQIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [bestScore, setBestScore] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(BEST_SCORE_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as Record<string, number>;
    } catch {
      // ignore storage errors
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem(MASTERED_STORAGE_KEY, JSON.stringify(mastered));
    } catch {
      // ignore
    }
  }, [mastered]);

  useEffect(() => {
    try {
      localStorage.setItem(BEST_SCORE_STORAGE_KEY, JSON.stringify(bestScore));
    } catch {
      // ignore
    }
  }, [bestScore]);

  const deck = useMemo(() => {
    const ordered = deckOrder
      .map((z) => ELEMENTS.find((el) => el.z === z))
      .filter((el): el is ChemicalElement => Boolean(el));
    if (!onlyRemaining) return ordered;
    return ordered.filter((el) => !mastered.includes(el.z));
  }, [deckOrder, onlyRemaining, mastered]);

  const safeCardIndex = deck.length === 0 ? 0 : Math.min(cardIndex, deck.length - 1);
  const currentCard = deck[safeCardIndex] ?? null;

  useEffect(() => {
    if (tab !== 'flashcards' || !currentCard) return;
    const handleKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === ' ') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.key === 'ArrowRight') {
        setIsFlipped(false);
        setCardIndex((prev) => (prev + 1) % deck.length);
      } else if (e.key === 'ArrowLeft') {
        setIsFlipped(false);
        setCardIndex((prev) => (prev - 1 + deck.length) % deck.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [tab, currentCard, deck.length]);

  const toggleMastered = (z: number) => {
    setMastered((prev) =>
      prev.includes(z) ? prev.filter((item) => item !== z) : [...prev, z]
    );
  };

  const handleShuffle = () => {
    setDeckOrder(shuffleArray(ELEMENTS.map((el) => el.z)));
    setCardIndex(0);
    setIsFlipped(false);
  };

  const handleResetProgress = () => {
    setMastered([]);
    setOnlyRemaining(false);
    setCardIndex(0);
    setIsFlipped(false);
  };

  const startNewQuiz = (nextMode = quizMode, nextLength = quizLength) => {
    setQuizMode(nextMode);
    setQuizLength(nextLength);
    setQuestions(buildQuiz(nextMode, nextLength));
    setQIndex(0);
    setSelectedChoice(null);
    setScore(0);
    setQuizFinished(false);
  };

  const currentQuestion = questions[qIndex];

  const handleChooseAnswer = (choice: string) => {
    if (selectedChoice !== null) return;
    setSelectedChoice(choice);
    if (choice === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (qIndex + 1 >= questions.length) {
      const key = `${quizMode}-${quizLength}`;
      setBestScore((prev) => ({
        ...prev,
        [key]: Math.max(prev[key] ?? 0, score),
      }));
      setQuizFinished(true);
    } else {
      setQIndex((prev) => prev + 1);
      setSelectedChoice(null);
    }
  };

  const bestKey = `${quizMode}-${quizLength}`;
  const currentBest = bestScore[bestKey];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header + Segmented Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1B1D21]">
            Ôn tập 20 nguyên tố
          </h1>
          <p className="text-sm text-[#5A5F68] mt-1">
            Tiến độ ghi nhớ và điểm cao nhất được lưu tự động ngay trên trình duyệt của em.
          </p>
        </div>

        <div
          className="inline-flex items-center p-1 bg-[#EAE7E0] rounded-lg self-start sm:self-auto"
          role="tablist"
          aria-label="Chọn chế độ ôn tập"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'flashcards'}
            onClick={() => setTab('flashcards')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              tab === 'flashcards'
                ? 'bg-white text-[#1B1D21] shadow-xs'
                : 'text-[#5A5F68] hover:text-[#1B1D21]'
            }`}
          >
            Thẻ ghi nhớ
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'quiz'}
            onClick={() => setTab('quiz')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              tab === 'quiz'
                ? 'bg-white text-[#1B1D21] shadow-xs'
                : 'text-[#5A5F68] hover:text-[#1B1D21]'
            }`}
          >
            Kiểm tra nhanh
          </button>
        </div>
      </div>

      {tab === 'flashcards' ? (
        <div className="space-y-5">
          {/* Progress & Deck controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#E2DFD7] rounded-xl px-4 py-3 text-sm">
            <div className="flex items-center gap-3">
              <span className="text-[#5A5F68]">
                Đã thuộc{' '}
                <strong className="font-mono-num text-[#1B1D21]">
                  {mastered.length} / 20
                </strong>
              </span>
              <div className="w-28 h-2 bg-[#ECE9E2] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#7A4B6B] transition-all duration-300"
                  style={{ width: `${(mastered.length / 20) * 100}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <label className="inline-flex items-center gap-1.5 mr-2 text-[#3E434C] cursor-pointer select-none whitespace-nowrap">
                <input
                  type="checkbox"
                  checked={onlyRemaining}
                  onChange={(e) => {
                    setOnlyRemaining(e.target.checked);
                    setCardIndex(0);
                    setIsFlipped(false);
                  }}
                  className="accent-[#7A4B6B] w-3.5 h-3.5 rounded"
                />
                <span>Chỉ thẻ chưa thuộc</span>
              </label>
              <button
                type="button"
                onClick={handleShuffle}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#DDD9D1] bg-white text-[#1B1D21] hover:bg-[#F5F4F0] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Xáo thẻ</span>
              </button>
              <button
                type="button"
                onClick={handleResetProgress}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#DDD9D1] bg-white text-[#5A5F68] hover:text-[#1B1D21] hover:bg-[#F5F4F0] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Đặt lại</span>
              </button>
            </div>
          </div>

          {!currentCard ? (
            <div className="bg-white border border-[#E2DFD7] rounded-2xl p-10 text-center space-y-3">
              <div className="w-11 h-11 mx-auto rounded-full bg-[#EFF6EE] text-[#2D6A2E] flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#1B1D21]">
                Em đã thuộc toàn bộ 20 nguyên tố!
              </h2>
              <p className="text-sm text-[#5A5F68]">
                Thử chuyển sang mục Kiểm tra nhanh để đánh giá lại độ nhớ nhé.
              </p>
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOnlyRemaining(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-[#DDD9D1] bg-white hover:bg-[#F5F4F0] cursor-pointer"
                >
                  Xem lại cả 20 thẻ
                </button>
                <button
                  type="button"
                  onClick={() => setTab('quiz')}
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-[#7A4B6B] text-white hover:bg-[#633B56] cursor-pointer"
                >
                  Làm bài kiểm tra
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Flip Card */}
              <div className="flashcard-perspective max-w-xl mx-auto">
                <button
                  type="button"
                  onClick={() => setIsFlipped((prev) => !prev)}
                  className={`flashcard-inner relative w-full min-h-[300px] sm:min-h-[320px] cursor-pointer block text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A4B6B] rounded-2xl ${
                    isFlipped ? 'is-flipped' : ''
                  }`}
                  aria-label="Lật thẻ ghi nhớ"
                >
                  {/* Front */}
                  <div className="flashcard-face absolute inset-0 rounded-2xl border border-[#DFD8CE] bg-white shadow-sm flex flex-col justify-between p-6 sm:p-8">
                    <div className="flex items-center justify-between text-xs text-[#5A5F68]">
                      <span className="font-mono-num font-semibold">
                        Z = {currentCard.z}
                      </span>
                      <span>
                        Thẻ {safeCardIndex + 1} / {deck.length}
                      </span>
                    </div>
                    <div className="text-center my-auto py-4">
                      <div className="font-display text-7xl sm:text-8xl font-extrabold tracking-tight text-[#1B1D21]">
                        {currentCard.symbol}
                      </div>
                      <p className="text-sm text-[#5A5F68] mt-3">
                        Nhấn vào thẻ (hoặc phím Space) để xem đáp án
                      </p>
                    </div>
                    <div className="text-center text-xs text-[#7A4B6B] font-medium">
                      {mastered.includes(currentCard.z) ? 'Đã đánh dấu: Đã thuộc' : 'Chưa thuộc'}
                    </div>
                  </div>

                  {/* Back */}
                  <div
                    className="flashcard-face flashcard-back absolute inset-0 rounded-2xl border p-6 sm:p-8 shadow-sm flex flex-col justify-between"
                    style={{
                      backgroundColor: CATEGORY_MAP[currentCard.category].palettes.textbook.bg,
                      borderColor: CATEGORY_MAP[currentCard.category].palettes.textbook.border,
                      color: CATEGORY_MAP[currentCard.category].palettes.textbook.text,
                    }}
                  >
                    <div className="flex items-center justify-between text-xs opacity-80">
                      <span>{CATEGORY_MAP[currentCard.category].label}</span>
                      <span className="font-mono-num">
                        Chu kì {currentCard.period} · Nhóm {currentCard.groupA}
                      </span>
                    </div>
                    <div className="text-center my-auto py-2">
                      <div className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                        {getElementFullLabel(currentCard)}
                      </div>
                      <div className="mt-2 font-mono-num text-base font-medium opacity-90">
                        Kí hiệu {currentCard.symbol} · Z = {currentCard.z} · {currentCard.massDisplay} amu
                      </div>
                      <div className="mt-1.5 text-xs opacity-80 font-mono-num">
                        Lớp e⁻: {currentCard.shells.join(', ')} · Trạng thái: {currentCard.state25C}
                      </div>
                      <p className="mt-4 text-sm leading-relaxed max-w-md mx-auto opacity-90">
                        {currentCard.summary}
                      </p>
                    </div>
                    <div className="text-center text-xs opacity-75">
                      Nhấn lần nữa để quay lại mặt trước
                    </div>
                  </div>
                </button>
              </div>

              {/* Action Controls */}
              <div className="max-w-xl mx-auto flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsFlipped(false);
                    setCardIndex((prev) => (prev - 1 + deck.length) % deck.length);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium rounded-lg border border-[#DDD9D1] bg-white text-[#1B1D21] hover:bg-[#F5F4F0] cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Trước</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleMastered(currentCard.z)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    mastered.includes(currentCard.z)
                      ? 'bg-[#EFF6EE] border-[#A7CCA3] text-[#245C25]'
                      : 'bg-[#7A4B6B] border-[#7A4B6B] text-white hover:bg-[#633B56]'
                  }`}
                >
                  <Check className="w-4 h-4" />
                  <span>
                    {mastered.includes(currentCard.z) ? 'Đã thuộc (Bỏ đánh dấu)' : 'Đánh dấu đã thuộc'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsFlipped(false);
                    setCardIndex((prev) => (prev + 1) % deck.length);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium rounded-lg border border-[#DDD9D1] bg-white text-[#1B1D21] hover:bg-[#F5F4F0] cursor-pointer whitespace-nowrap"
                >
                  <span>Tiếp</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          {/* Quiz configuration bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#E2DFD7] rounded-xl px-4 py-3 text-sm">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={quizMode}
                onChange={(e) => startNewQuiz(e.target.value as QuizMode, quizLength)}
                className="px-3 py-1.5 text-sm rounded-lg border border-[#E2DFD7] bg-white text-[#1B1D21] focus:outline-none focus:border-[#7A4B6B] cursor-pointer"
                aria-label="Chọn dạng câu hỏi"
              >
                <option value="symbol-to-name">Dạng: Kí hiệu → Tên nguyên tố</option>
                <option value="name-to-symbol">Dạng: Tên nguyên tố → Kí hiệu</option>
                <option value="mass">Dạng: Khối lượng nguyên tử (amu)</option>
                <option value="atomic-number">Dạng: Số hiệu nguyên tử Z</option>
              </select>

              <div className="inline-flex items-center p-0.5 bg-[#F2F0EB] rounded-lg border border-[#E2DFD7]">
                <button
                  type="button"
                  onClick={() => startNewQuiz(quizMode, 10)}
                  className={`px-3 py-1 text-xs font-medium rounded-md cursor-pointer ${
                    quizLength === 10 ? 'bg-white text-[#1B1D21] shadow-xs' : 'text-[#5A5F68]'
                  }`}
                >
                  10 câu
                </button>
                <button
                  type="button"
                  onClick={() => startNewQuiz(quizMode, 20)}
                  className={`px-3 py-1 text-xs font-medium rounded-md cursor-pointer ${
                    quizLength === 20 ? 'bg-white text-[#1B1D21] shadow-xs' : 'text-[#5A5F68]'
                  }`}
                >
                  20 câu
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-[#5A5F68] tabular-nums">
              {currentBest !== undefined && (
                <span>
                  Cao nhất: <strong className="text-[#1B1D21]">{currentBest}/{quizLength}</strong>
                </span>
              )}
              <button
                type="button"
                onClick={() => startNewQuiz()}
                className="inline-flex items-center gap-1 text-[#7A4B6B] hover:text-[#633B56] font-semibold cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Đề mới</span>
              </button>
            </div>
          </div>

          {quizFinished ? (
            <div className="bg-white border border-[#E2DFD7] rounded-2xl p-8 sm:p-10 text-center space-y-4">
              <p className="text-xs font-semibold text-[#7A4B6B]">Hoàn thành bài kiểm tra</p>
              <div className="font-display text-5xl font-extrabold text-[#1B1D21] tabular-nums">
                {score} / {questions.length}
              </div>
              <p className="text-sm text-[#5A5F68] max-w-md mx-auto">
                {score === questions.length
                  ? 'Xuất sắc! Em đã nắm vững toàn bộ câu hỏi trong lượt này.'
                  : score >= questions.length * 0.8
                    ? 'Rất tốt! Chỉ còn vài nguyên tố nữa là em đạt điểm tuyệt đối.'
                    : 'Cố lên! Hãy xem lại bảng treo tường hoặc thẻ ghi nhớ rồi thử lại nhé.'}
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => startNewQuiz()}
                  className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#7A4B6B] text-white hover:bg-[#633B56] cursor-pointer"
                >
                  Làm lại lượt mới
                </button>
                <button
                  type="button"
                  onClick={() => setTab('flashcards')}
                  className="px-5 py-2.5 text-sm font-medium rounded-lg border border-[#DDD9D1] bg-white text-[#1B1D21] hover:bg-[#F5F4F0] cursor-pointer"
                >
                  Ôn bằng thẻ ghi nhớ
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-[#E2DFD7] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between text-xs text-[#5A5F68] tabular-nums">
                <span>
                  Câu <strong className="text-[#1B1D21]">{qIndex + 1}</strong> / {questions.length}
                </span>
                <span>
                  Điểm hiện tại: <strong className="text-[#1B1D21]">{score}</strong>
                </span>
              </div>

              <div className="text-center py-4">
                <p className="text-sm text-[#5A5F68]">{currentQuestion.subPrompt}</p>
                <div className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1B1D21] mt-3">
                  {currentQuestion.prompt}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQuestion.choices.map((choice) => {
                  const isAnswered = selectedChoice !== null;
                  const isCorrect = choice === currentQuestion.correctAnswer;
                  const isPicked = choice === selectedChoice;

                  let styleClass =
                    'bg-[#FAF9F6] border-[#DFDCD3] text-[#1B1D21] hover:bg-[#F3EAF0] hover:border-[#C5A5BC]';
                  if (isAnswered) {
                    if (isCorrect) {
                      styleClass = 'bg-[#EFF6EE] border-[#5D9B59] text-[#1D4E1F]';
                    } else if (isPicked && !isCorrect) {
                      styleClass = 'bg-[#FBEFEE] border-[#C96B63] text-[#782620]';
                    } else {
                      styleClass = 'bg-[#FAF9F6] border-[#EAE7E0] text-[#7A7F88]';
                    }
                  }

                  return (
                    <button
                      key={choice}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleChooseAnswer(choice)}
                      className={`flex items-center justify-between gap-3 px-4 py-3.5 text-left text-sm sm:text-base font-medium rounded-xl border transition-colors ${
                        isAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${styleClass}`}
                    >
                      <span>{choice}</span>
                      {isAnswered && isCorrect && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold shrink-0">
                          <Check className="w-4 h-4" />
                          Đúng
                        </span>
                      )}
                      {isAnswered && isPicked && !isCorrect && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold shrink-0">
                          <X className="w-4 h-4" />
                          Sai
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedChoice !== null && (
                <div className="pt-4 border-t border-[#ECE9E2] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-sm text-[#3E434C]">{currentQuestion.explanation}</p>
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#7A4B6B] text-white hover:bg-[#633B56] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {qIndex + 1 >= questions.length ? 'Xem kết quả' : 'Câu tiếp theo'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
