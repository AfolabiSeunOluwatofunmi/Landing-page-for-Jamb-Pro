import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Clock, RotateCcw } from 'lucide-react';
import { CTA_URL, MOCK_QUESTIONS } from '../data/landingData';

const INITIAL_SECONDS = 1 * 3600 + 44 * 60 + 28;

function formatTimer(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((n) => String(n).padStart(2, '0')).join(':');
}

export function CbtPhoneMockup() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({
    1: 'C',
  });
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
  const [showSummary, setShowSummary] = useState(false);

  useEffect(() => {
    if (showSummary) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : INITIAL_SECONDS));
    }, 1000);
    return () => window.clearInterval(id);
  }, [showSummary]);

  const currentQuestion = MOCK_QUESTIONS[questionIndex];
  const selectedKey = answers[currentQuestion.id];
  const answeredCount = Object.keys(answers).length;
  const correctCount = MOCK_QUESTIONS.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctKey ? 1 : 0),
    0
  );

  const handleSelectOption = (key: 'A' | 'B' | 'C' | 'D') => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: key }));
  };

  const handleReset = () => {
    setAnswers({});
    setQuestionIndex(0);
    setShowSummary(false);
    setSecondsLeft(INITIAL_SECONDS);
  };

  return (
    <div
      className="mx-auto w-full max-w-[330px] rounded-[36px] bg-[#061020] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] ring-1 ring-white/15"
      aria-label="Interactive smartphone preview of JAMB CBT exam screen"
    >
      {/* Phone inner bezel */}
      <div className="overflow-hidden rounded-[28px] bg-white text-[#0A1931]">
        {/* Phone status bar */}
        <div className="flex items-center justify-between bg-[#0A1931] px-5 pt-2.5 pb-2 text-[11px] font-medium text-white/85">
          <span className="font-mono tabular-nums">9:41</span>
          <div className="h-3.5 w-16 rounded-full bg-[#061020]" aria-hidden="true" />
          <span className="font-mono tabular-nums">4G</span>
        </div>

        {/* CBT Header */}
        <div className="flex items-center justify-between gap-2 bg-[#0A1931] px-4 pb-3.5 pt-1 text-white">
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#D4AF37]">CBT Sample Screen</p>
            <p className="truncate text-sm font-semibold">{currentQuestion.subject}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 rounded-lg bg-[#122647] px-2.5 py-1.5 text-xs font-semibold text-[#D4AF37]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-mono tabular-nums">{formatTimer(secondsLeft)}</span>
          </div>
        </div>

        {/* Progress strip */}
        <div className="h-1.5 w-full bg-slate-200">
          <div
            className="h-full bg-[#D4AF37] transition-all duration-300"
            style={{ width: `${((questionIndex + 1) / MOCK_QUESTIONS.length) * 100}%` }}
          />
        </div>

        {/* Main Screen Body */}
        {showSummary ? (
          <div className="flex min-h-[348px] flex-col justify-between p-4">
            <div className="py-2 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F6EED3] text-[#0A1931]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold text-slate-500">Sample Result Ready</p>
              <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-[#0A1931]">
                {correctCount} / {MOCK_QUESTIONS.length}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                You answered {answeredCount} of {MOCK_QUESTIONS.length} sample questions. Real CBT
                gives your full subject score right after you submit.
              </p>
            </div>

            <div className="space-y-2">
              <a
                href={CTA_URL}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-2.5 text-xs font-bold text-[#0A1931] transition-colors hover:bg-[#C19D2B] whitespace-nowrap"
              >
                <span>Start Full Free Test</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0A1931] transition-colors hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Try Preview Again</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex min-h-[348px] flex-col justify-between p-4">
            <div>
              <div className="mb-2 flex items-center justify-between text-[11px] font-medium text-slate-500">
                <span>{currentQuestion.numberLabel}</span>
                <span className="font-mono tabular-nums">
                  {answeredCount}/{MOCK_QUESTIONS.length} done
                </span>
              </div>

              <p className="text-[13px] font-medium leading-relaxed text-[#0A1931]">
                {currentQuestion.prompt}
              </p>

              <div className="mt-3.5 space-y-2" role="radiogroup" aria-label="Answer options">
                {currentQuestion.options.map((opt) => {
                  const isSelected = selectedKey === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectOption(opt.key)}
                      className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                        isSelected
                          ? 'border-[#0A1931] bg-[#0A1931] text-white'
                          : 'border-slate-200 bg-slate-50 text-[#0A1931] hover:border-[#D4AF37] hover:bg-[#F6EED3]/45'
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                          isSelected
                            ? 'bg-[#D4AF37] text-[#0A1931]'
                            : 'bg-white text-[#0A1931] border border-slate-200'
                        }`}
                      >
                        {opt.key}
                      </span>
                      <span className="flex-1">{opt.text}</span>
                      {isSelected && (
                        <span className="shrink-0 text-[11px] font-semibold text-[#D4AF37]">
                          Selected
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom CBT Controls */}
            <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => setQuestionIndex((prev) => Math.max(0, prev - 1))}
                disabled={questionIndex === 0}
                className="flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-[#0A1931] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Prev</span>
              </button>

              {questionIndex < MOCK_QUESTIONS.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setQuestionIndex((prev) => Math.min(MOCK_QUESTIONS.length - 1, prev + 1))
                  }
                  className="flex min-h-[40px] items-center gap-1 rounded-lg bg-[#0A1931] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#122647] whitespace-nowrap"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSummary(true)}
                  className="flex min-h-[40px] items-center gap-1 rounded-lg bg-[#D4AF37] px-3.5 text-xs font-bold text-[#0A1931] transition-colors hover:bg-[#C19D2B] whitespace-nowrap"
                >
                  <span>Submit</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
