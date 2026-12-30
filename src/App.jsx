import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  Maximize2,
  Minimize2,
  X
} from 'lucide-react';
import { SLIDES_META } from './data/slidesMeta';
import PresenterBar from './components/PresenterBar';
import {
  Slide01,
  Slide02,
  Slide03,
  Slide04,
  Slide05,
  Slide06,
  Slide07,
  Slide08,
  Slide09
} from './slides/SlidesPart1';
import {
  Slide10,
  Slide11,
  Slide12,
  Slide13,
  Slide14,
  Slide15,
  Slide16,
  Slide17
} from './slides/SlidesPart2';
import {
  Slide18,
  Slide19,
  Slide20,
  Slide21,
  Slide22,
  Slide23,
  Slide24,
  Slide25,
  Slide26
} from './slides/SlidesPart3';
import {
  Slide27,
  Slide28,
  Slide29,
  Slide30,
  Slide31,
  Slide32
} from './slides/SlidesPart4';

const STAGE_W = 1600;
const STAGE_H = 900;

export default function App() {
  const [index, setIndex] = useState(0);
  const [scale, setScale] = useState(1);
  const [showGrid, setShowGrid] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const total = SLIDES_META.length;
  const currentMeta = SLIDES_META[index];
  const isDarkSlide = currentMeta.theme === 'dark';

  const updateScale = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    setScale(Math.min(vw / STAGE_W, vh / STAGE_H));
  }, []);

  useEffect(() => {
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [updateScale]);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const goTo = useCallback(
    (target) => {
      setIndex(Math.max(0, Math.min(total - 1, target)));
    },
    [total]
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'Escape') {
        if (showGrid) setShowGrid(false);
        else if (showNotes) setShowNotes(false);
        return;
      }

      if (showGrid) return;

      if (e.key === 'ArrowRight' || (e.key === ' ' && tag !== 'BUTTON')) {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      } else if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        setShowGrid((v) => !v);
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setShowNotes((v) => !v);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, showGrid, showNotes, toggleFullscreen]);

  useEffect(() => {
    window.__deck = {
      goTo,
      getTotal: () => total,
      getIndex: () => index
    };
  }, [goTo, total, index]);

  const renderSlide = () => {
    switch (index) {
      case 0: return <Slide01 onNext={next} />;
      case 1: return <Slide02 />;
      case 2: return <Slide03 onJump={goTo} />;
      case 3: return <Slide04 />;
      case 4: return <Slide05 />;
      case 5: return <Slide06 />;
      case 6: return <Slide07 />;
      case 7: return <Slide08 />;
      case 8: return <Slide09 />;
      case 9: return <Slide10 />;
      case 10: return <Slide11 />;
      case 11: return <Slide12 />;
      case 12: return <Slide13 />;
      case 13: return <Slide14 />;
      case 14: return <Slide15 />;
      case 15: return <Slide16 />;
      case 16: return <Slide17 />;
      case 17: return <Slide18 />;
      case 18: return <Slide19 />;
      case 19: return <Slide20 />;
      case 20: return <Slide21 />;
      case 21: return <Slide22 />;
      case 22: return <Slide23 />;
      case 23: return <Slide24 />;
      case 24: return <Slide25 />;
      case 25: return <Slide26 />;
      case 26: return <Slide27 />;
      case 27: return <Slide28 />;
      case 28: return <Slide29 />;
      case 29: return <Slide30 />;
      case 30: return <Slide31 />;
      case 31: return <Slide32 onRestart={() => goTo(0)} />;
      default: return null;
    }
  };

  return (
    <div className="w-screen h-screen bg-slate-950 overflow-hidden relative flex items-center justify-center">
      <div className="fixed top-0 left-0 right-0 h-1 bg-slate-800/70 z-50">
        <div
          className="h-full bg-gradient-to-r from-amber-400 to-sky-400 transition-all duration-300"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>

      <PresenterBar
        slideMeta={currentMeta}
        showNotes={showNotes}
        setShowNotes={setShowNotes}
        isDarkSlide={isDarkSlide}
      />

      <div
        id="slide-stage"
        style={{
          width: `${STAGE_W}px`,
          height: `${STAGE_H}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'center center'
        }}
        className="relative shrink-0 overflow-hidden shadow-2xl"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="w-full h-full overflow-hidden"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>
      </div>

      <nav
        aria-label="Điều hướng slide"
        className={`fixed bottom-3 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md border shadow-xl transition-colors ${
          isDarkSlide
            ? 'bg-slate-900/85 border-slate-700 text-slate-100'
            : 'bg-white/90 border-slate-200 text-slate-800'
        }`}
      >
        <button
          type="button"
          onClick={prev}
          disabled={index === 0}
          className="p-1.5 rounded-full hover:bg-sky-500/15 disabled:opacity-35 cursor-pointer"
          title="Slide trước (←)"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => setShowGrid(true)}
          className="px-3 py-1 rounded-full text-xs font-extrabold tabular-nums bg-amber-500/15 text-amber-500 hover:bg-amber-500/25 cursor-pointer"
          title="Xem lưới 32 slides (Phím G)"
        >
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </button>

        <button
          type="button"
          onClick={next}
          disabled={index === total - 1}
          className="p-1.5 rounded-full hover:bg-sky-500/15 disabled:opacity-35 cursor-pointer"
          title="Slide tiếp theo (→ / Space)"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div className="w-px h-4 bg-current opacity-20 mx-1" />

        <button
          type="button"
          onClick={() => setShowGrid(true)}
          className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold hover:bg-sky-500/15 cursor-pointer"
          title="Lưới 32 slides (G)"
        >
          <Grid2X2 className="w-3.5 h-3.5" />
          <span>Lưới (G)</span>
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold hover:bg-sky-500/15 cursor-pointer"
          title="Toàn màn hình (F)"
        >
          {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          <span>{isFullscreen ? 'Thoát' : 'Full (F)'}</span>
        </button>
      </nav>

      {showGrid && (
        <div className="fixed inset-0 z-[70] bg-slate-950/92 backdrop-blur-xl p-8 flex flex-col">
          <div className="flex items-center justify-between mb-5 shrink-0">
            <div>
              <h2 className="text-2xl font-extrabold text-white">Tổng quan 32 Slides — Chương 8: Chức năng Kiểm soát</h2>
              <p className="text-sm text-slate-400">Bấm vào bất kỳ slide nào để chuyển tới ngay lập tức</p>
            </div>
            <button
              type="button"
              onClick={() => setShowGrid(false)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm cursor-pointer"
            >
              <X className="w-4 h-4" /> Đóng (Esc)
            </button>
          </div>

          <div className="grid grid-cols-4 gap-3 overflow-y-auto thin-scroll pr-1">
            {SLIDES_META.map((m, idx) => (
              <button
                key={m.num}
                type="button"
                onClick={() => {
                  goTo(idx);
                  setShowGrid(false);
                }}
                className={`text-left rounded-2xl p-3.5 border transition flex flex-col justify-between cursor-pointer ${
                  idx === index
                    ? 'bg-amber-500/15 border-amber-400 text-white'
                    : 'bg-slate-900 border-slate-700/80 hover:border-sky-400 text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-extrabold text-amber-400">
                    SLIDE {String(m.num).padStart(2, '0')}
                  </span>
                  <span className={`w-2.5 h-2.5 rounded-full ${m.theme === 'dark' ? 'bg-slate-500' : 'bg-sky-400'}`} />
                </div>
                <div className="text-sm font-bold leading-snug mb-1.5">{m.title}</div>
                <div className="text-[11px] text-slate-400 font-semibold truncate">{m.section}</div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
