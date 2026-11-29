import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Award,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/mpiData';
import { ActivePage } from '../types/mpi';
import { evaluateQuizWritingSentence } from '../utils/textAnalyzer';
import { MascotGuide } from './MascotGuide';
import { ResilientImage } from './ResilientImage';

interface Mission4QuizProps {
  isCompleted: boolean;
  bestScore: number | null;
  onComplete: (score: number) => void;
  onNavigate: (page: ActivePage) => void;
}

export function Mission4Quiz({
  bestScore,
  onComplete,
  onNavigate,
}: Mission4QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [isCurrentCorrect, setIsCurrentCorrect] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  // Per-question answer states
  const [selectedSingle, setSelectedSingle] = useState<string>('');
  const [fillInput, setFillInput] = useState<string>('');
  const [selectedMulti, setSelectedMulti] = useState<string[]>([]);
  const [orderList, setOrderList] = useState<string[]>(
    QUIZ_QUESTIONS[8].orderItems?.map((i) => i.id) || []
  );
  const [writtenSentence, setWrittenSentence] = useState<string>('');

  const question = QUIZ_QUESTIONS[currentIndex];
  const progressPercent = Math.round(((currentIndex + (quizFinished ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100);

  const resetQuestionInputs = () => {
    setAnswered(false);
    setIsCurrentCorrect(false);
    setSelectedSingle('');
    setFillInput('');
    setSelectedMulti([]);
    setWrittenSentence('');
    setOrderList(QUIZ_QUESTIONS[8].orderItems?.map((i) => i.id) || []);
  };

  const handleRestartQuiz = () => {
    setCurrentIndex(0);
    setScore(0);
    setQuizFinished(false);
    resetQuestionInputs();
  };

  const canSubmit = () => {
    if (answered) return false;
    switch (question.type) {
      case 'single':
        return selectedSingle !== '';
      case 'fill':
        return fillInput.trim().length > 0;
      case 'multi':
        return selectedMulti.length > 0;
      case 'order':
        return orderList.length > 0;
      case 'write':
        return writtenSentence.trim().length > 0;
      default:
        return false;
    }
  };

  const handleSubmitAnswer = () => {
    let correct = false;

    if (question.type === 'single') {
      correct = selectedSingle === question.correctOptionId;
    } else if (question.type === 'fill') {
      const normalized = fillInput.trim().toLowerCase();
      correct = (question.correctBlankAnswers || []).includes(normalized);
    } else if (question.type === 'multi') {
      const targets = question.correctOptionIds || [];
      correct =
        selectedMulti.length === targets.length &&
        targets.every((id) => selectedMulti.includes(id));
    } else if (question.type === 'order') {
      const targets = question.correctOrder || [];
      correct = targets.every((id, idx) => orderList[idx] === id);
    } else if (question.type === 'write') {
      const evalResult = evaluateQuizWritingSentence(writtenSentence);
      correct = evalResult.isValid;
    }

    setIsCurrentCorrect(correct);
    setAnswered(true);

    const newScore = correct ? score + 10 : score;
    if (correct) {
      setScore(newScore);
    }

    if (currentIndex === QUIZ_QUESTIONS.length - 1) {
      onComplete(newScore);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      resetQuestionInputs();
    } else {
      setQuizFinished(true);
    }
  };

  const moveOrderItem = (idx: number, direction: -1 | 1) => {
    if (answered) return;
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= orderList.length) return;
    const next = [...orderList];
    const temp = next[idx];
    next[idx] = next[targetIdx];
    next[targetIdx] = temp;
    setOrderList(next);
  };

  const toggleMulti = (id: string) => {
    if (answered) return;
    setSelectedMulti((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const getMotivationMessage = (finalScore: number) => {
    if (finalScore >= 90) {
      return 'Deskriptor Hebat! Kamu sangat mahir menggambarkan objek!';
    }
    if (finalScore >= 70) {
      return 'Petualang Cerdas! Kamu sudah memahami teks deskripsi dengan baik!';
    }
    if (finalScore >= 50) {
      return 'Terus berlatih! Detail pengamatanmu akan semakin tajam!';
    }
    return 'Jangan menyerah! Yuk, jelajahi kembali misi dan tingkatkan kemampuanmu!';
  };

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-mono-nums font-semibold text-sky-700 mb-1">
            Bagian 04 · Evaluasi Pemahaman Teks Deskripsi
          </p>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Kuis Deskripsi
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="self-start sm:self-auto px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
        >
          Kembali ke Beranda
        </button>
      </div>

      {!quizFinished ? (
        <>
          {/* Quiz Progress & Score */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-4 text-xs sm:text-sm font-medium">
              <span className="font-mono-nums text-slate-700">
                Soal {currentIndex + 1} dari {QUIZ_QUESTIONS.length} · {question.category}
              </span>
              <span className="font-mono-nums font-bold text-sky-700">
                Skor Sementara: {score} poin
              </span>
            </div>
            <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-sky-600 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Active Question Card */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 leading-snug">
              {question.prompt}
            </h2>

            {/* Optional Observation Image for Q10 */}
            {question.imageSrc && (
              <div className="rounded-xl overflow-hidden border border-slate-200 max-w-lg mx-auto bg-slate-100">
                <ResilientImage
                  src={question.imageSrc}
                  alt={question.imageAlt || 'Ilustrasi pengamatan kuis'}
                  className="w-full h-auto object-cover"
                  fallbackTitle="Ilustrasi Tepi Sungai"
                />
              </div>
            )}

            {/* Question Type: Single Choice */}
            {question.type === 'single' && question.options && (
              <div className="space-y-3">
                {question.options.map((opt) => {
                  const chosen = selectedSingle === opt.id;
                  const isRightOpt = answered && opt.id === question.correctOptionId;
                  const isWrongChosen = answered && chosen && !isRightOpt;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={answered}
                      onClick={() => setSelectedSingle(opt.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3 ${
                        isRightOpt
                          ? 'bg-emerald-50 border-emerald-500 text-slate-900'
                          : isWrongChosen
                          ? 'bg-amber-50 border-amber-500 text-slate-900'
                          : chosen
                          ? 'bg-sky-50 border-sky-600 text-slate-900'
                          : 'bg-slate-50/70 border-slate-200 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <span className="font-mono-nums font-bold uppercase text-xs px-2 py-0.5 rounded bg-white border border-slate-300 shrink-0 mt-0.5">
                        {opt.id}
                      </span>
                      <span className="text-sm sm:text-[15px] leading-relaxed">{opt.text}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Question Type: Fill in the blank */}
            {question.type === 'fill' && question.options && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {question.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={answered}
                      onClick={() => setFillInput(opt.text)}
                      className={`px-3.5 py-2 text-sm font-semibold rounded-lg border transition-colors ${
                        fillInput.trim().toLowerCase() === opt.text.toLowerCase()
                          ? 'bg-sky-600 text-white border-sky-600'
                          : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">
                    Atau ketik jawabanmu di sini:
                  </label>
                  <input
                    type="text"
                    disabled={answered}
                    value={fillInput}
                    onChange={(e) => setFillInput(e.target.value)}
                    placeholder="Ketik satu kata sifat..."
                    className="w-full sm:w-72 rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-sky-600"
                  />
                </div>
              </div>
            )}

            {/* Question Type: Multi-Select */}
            {question.type === 'multi' && question.options && (
              <div className="space-y-3">
                {question.options.map((opt) => {
                  const chosen = selectedMulti.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={answered}
                      onClick={() => toggleMulti(opt.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3 ${
                        chosen
                          ? 'bg-sky-50 border-sky-600 text-slate-900'
                          : 'bg-slate-50/70 border-slate-200 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                          chosen
                            ? 'bg-sky-600 border-sky-600 text-white'
                            : 'bg-white border-slate-300 text-transparent'
                        }`}
                      >
                        ✓
                      </span>
                      <span className="text-sm sm:text-[15px] leading-relaxed">{opt.text}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Question Type: Reorder Paragraphs */}
            {question.type === 'order' && question.orderItems && (
              <div className="space-y-3">
                {orderList.map((itemId, idx) => {
                  const item = question.orderItems?.find((o) => o.id === itemId);
                  if (!item) return null;
                  const labelOrder = ['Urutan 1 (Identifikasi)', 'Urutan 2 (Deskripsi Bagian)', 'Urutan 3 (Penutup/Kesan)'][idx];

                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <span className="text-xs font-mono-nums font-semibold text-sky-700">
                          {labelOrder} · {item.label}
                        </span>
                        <p className="text-sm text-slate-800 leading-relaxed">{item.text}</p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          disabled={answered || idx === 0}
                          onClick={() => moveOrderItem(idx, -1)}
                          aria-label="Geser ke atas"
                          className="p-2 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={answered || idx === orderList.length - 1}
                          onClick={() => moveOrderItem(idx, 1)}
                          aria-label="Geser ke bawah"
                          className="p-2 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                        >
                          <ArrowDown className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Question Type: Write 1-2 Sentences from Image */}
            {question.type === 'write' && (
              <div className="space-y-2">
                <textarea
                  rows={3}
                  disabled={answered}
                  value={writtenSentence}
                  onChange={(e) => setWrittenSentence(e.target.value)}
                  placeholder="Contoh: Di tepi sungai tampak batu-batu besar berwarna abu-abu dan daun pakis hijau yang tumbuh subur di dekat jembatan kayu."
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 leading-relaxed focus:outline-none focus:border-sky-600"
                />
                <p className="text-xs text-slate-500">
                  Tip: Sebutkan benda yang kamu lihat pada gambar beserta kata sifatnya (misalnya hijau, kasar, tenang, abu-abu, jernih).
                </p>
              </div>
            )}

            {/* Feedback Banner after Answering */}
            {answered && (
              <div
                className={`p-4 rounded-xl border flex items-start gap-3 ${
                  isCurrentCorrect
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
                role="status"
                aria-live="polite"
              >
                {isCurrentCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1 text-sm">
                  <p className="font-bold">
                    {isCurrentCorrect ? 'Jawaban Tepat! (+10 poin)' : 'Perlu Ditingkatkan'}
                  </p>
                  <p className="leading-relaxed">
                    {isCurrentCorrect ? question.successFeedback : question.hintFeedback}
                  </p>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-200">
              {!answered ? (
                <button
                  type="button"
                  disabled={!canSubmit()}
                  onClick={handleSubmitAnswer}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-lg transition-colors"
                >
                  Kirim Jawaban
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors"
                >
                  <span>
                    {currentIndex < QUIZ_QUESTIONS.length - 1
                      ? 'Soal Berikutnya'
                      : 'Lihat Hasil Akhir'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </section>
        </>
      ) : (
        /* Final Score & Motivation Screen */
        <section className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center mx-auto">
              <Award className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-emerald-700 inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Bagian 4 Selesai</span>
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 font-mono-nums">
                Skor Akhir: {score} / 100
              </h2>
              <p className="text-lg font-display font-bold text-sky-700 pt-1">
                {getMotivationMessage(score)}
              </p>
              {bestScore !== null && (
                <p className="text-xs text-slate-500 font-mono-nums">
                  Skor terbaik yang tercatat: {Math.max(bestScore, score)} / 100
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <button
                type="button"
                onClick={handleRestartQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Ulangi Kuis</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors"
              >
                Kembali ke Beranda
              </button>
            </div>
          </div>

          <MascotGuide
            title="Selamat, Petualang Deskriptor!"
            message="Kamu telah menuntaskan seluruh petualangan mengamati sungai, mengenali ciri dan struktur teks deskripsi, merancang tulisanmu sendiri, serta menyelesaikan kuis evaluasi!"
          />
        </section>
      )}
    </main>
  );
}
