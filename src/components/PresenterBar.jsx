import React, { useEffect, useState } from 'react';
import {
  StickyNote,
  Trophy,
  Timer,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Minus,
  ChevronDown,
  ChevronUp,
  MessageCircleQuestion
} from 'lucide-react';

export default function PresenterBar({
  slideMeta,
  showNotes,
  setShowNotes,
  isDarkSlide
}) {
  const [openTools, setOpenTools] = useState(false);
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);
  const [timerDuration, setTimerDuration] = useState(15);
  const [timeLeft, setTimeLeft] = useState(15);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (timeLeft <= 0) {
      setRunning(false);
      return;
    }
    const id = setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [running, timeLeft]);

  const selectDuration = (sec) => {
    setRunning(false);
    setTimerDuration(sec);
    setTimeLeft(sec);
  };

  return (
    <>
      {/* Top-right compact Presenter Bar */}
      <div className="fixed top-3 right-4 z-50 flex flex-col items-end gap-2">
        <div
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full backdrop-blur-md border shadow-lg transition-colors ${
            isDarkSlide
              ? 'bg-slate-900/80 border-slate-700 text-slate-100'
              : 'bg-white/90 border-slate-200 text-slate-800'
          }`}
        >
          <button
            type="button"
            onClick={() => setShowNotes((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
              showNotes
                ? 'bg-amber-500 text-slate-950'
                : 'hover:bg-amber-500/15'
            }`}
            title="Ghi chú diễn giả (Phím N)"
          >
            <StickyNote className="w-3.5 h-3.5" />
            <span>Notes (N)</span>
          </button>

          <button
            type="button"
            onClick={() => setOpenTools((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
              openTools
                ? 'bg-sky-500 text-white'
                : 'hover:bg-sky-500/15'
            }`}
            title="Bảng điểm & Đồng hồ đếm ngược"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Đội &amp; Timer</span>
            {openTools ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Collapsible Scoreboard & Timer Panel */}
        {openTools && (
          <div className="w-80 rounded-2xl bg-slate-900/95 border border-slate-700 text-slate-100 p-3.5 shadow-2xl backdrop-blur-xl flex flex-col gap-3">
            {/* Scoreboard */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5" /> Bảng điểm tương tác
                </span>
                <button
                  type="button"
                  onClick={() => { setScoreA(0); setScoreB(0); }}
                  className="text-[11px] text-slate-400 hover:text-white cursor-pointer"
                >
                  Đặt lại
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-slate-800/90 border border-slate-700 p-2 flex flex-col items-center">
                  <span className="text-xs font-semibold text-sky-400">Đội A</span>
                  <span className="text-2xl font-extrabold text-white my-0.5">{scoreA}</span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setScoreA((v) => Math.max(0, v - 1))}
                      className="p-1 rounded-lg bg-slate-700 hover:bg-slate-600 cursor-pointer"
                      aria-label="Trừ điểm đội A"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setScoreA((v) => v + 1)}
                      className="px-2.5 py-1 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs flex items-center gap-0.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />1
                    </button>
                  </div>
                </div>
                <div className="rounded-xl bg-slate-800/90 border border-slate-700 p-2 flex flex-col items-center">
                  <span className="text-xs font-semibold text-amber-400">Đội B</span>
                  <span className="text-2xl font-extrabold text-white my-0.5">{scoreB}</span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setScoreB((v) => Math.max(0, v - 1))}
                      className="p-1 rounded-lg bg-slate-700 hover:bg-slate-600 cursor-pointer"
                      aria-label="Trừ điểm đội B"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setScoreB((v) => v + 1)}
                      className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-0.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />1
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Countdown Timer */}
            <div className="border-t border-slate-700/80 pt-2.5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                  <Timer className="w-3.5 h-3.5" /> Đồng hồ câu hỏi
                </span>
                <div className="flex gap-1">
                  {[15, 30].map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => selectDuration(sec)}
                      className={`px-2 py-0.5 rounded-md text-xs font-bold cursor-pointer ${
                        timerDuration === sec
                          ? 'bg-sky-500 text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {sec}s
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div
                  className={`text-3xl font-extrabold tabular-nums ${
                    timeLeft <= 5 && timeLeft > 0
                      ? 'text-rose-400'
                      : timeLeft === 0
                        ? 'text-rose-500'
                        : 'text-white'
                  }`}
                >
                  {String(timeLeft).padStart(2, '0')}s
                </div>
                <div className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      timeLeft <= 5 ? 'bg-rose-500' : 'bg-sky-400'
                    }`}
                    style={{ width: `${(timeLeft / timerDuration) * 100}%` }}
                  />
                </div>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (timeLeft === 0) setTimeLeft(timerDuration);
                      setRunning((r) => !r);
                    }}
                    className="p-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer"
                    aria-label="Chạy hoặc tạm dừng đồng hồ"
                  >
                    {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => { setRunning(false); setTimeLeft(timerDuration); }}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                    aria-label="Đặt lại đồng hồ"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom-left Speaker Notes Drawer */}
      {showNotes && slideMeta && (
        <div className="fixed bottom-16 left-5 z-50 w-[470px] max-w-[92vw] rounded-2xl bg-slate-900/95 border border-amber-500/50 text-slate-100 p-4 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <StickyNote className="w-4 h-4" /> Speaker Notes · Slide {String(slideMeta.num).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setShowNotes(false)}
              className="text-xs text-slate-400 hover:text-white cursor-pointer"
            >
              Đóng (N)
            </button>
          </div>
          <p className="text-sm leading-relaxed text-slate-200 mb-2.5">{slideMeta.notes}</p>
          <div className="rounded-xl bg-sky-500/15 border border-sky-400/30 p-2.5 flex items-start gap-2">
            <MessageCircleQuestion className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
            <p className="text-xs leading-relaxed text-sky-100">
              <strong className="text-sky-300">Gợi mở khán giả:</strong> {slideMeta.prompt}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
