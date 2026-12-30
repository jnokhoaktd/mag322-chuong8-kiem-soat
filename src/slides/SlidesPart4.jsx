import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  XCircle,
  Clock,
  Trophy,
  RotateCcw,
  HelpCircle,
  Building,
  Sparkles,
  MessageSquare,
  X,
  Layers
} from 'lucide-react';
import SlideHeader from '../components/SlideHeader';

// ==================== SLIDE 22: QUAN LIÊU (SOPs) VS PHÂN QUYỀN ====================
export function Slide22() {
  const [showPoll, setShowPoll] = useState(false);

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 6 · THAY ĐỔI TRONG TRIẾT LÝ KIỂM SOÁT"
        title="Kiểm soát Quan liêu (SOPs) vs. Kiểm soát Phân quyền"
        subtitle="Hai triết lý quản trị đối lập: Chuẩn hóa chặt chẽ hay Trao quyền tự chủ?"
        dark
      />

      <div className="grid grid-cols-2 gap-7 flex-1 min-h-0 mb-5">
        <div className="rounded-3xl bg-slate-900 border-2 border-amber-500/40 p-7 flex flex-col justify-between">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-extrabold uppercase mb-3">
              Bureaucratic Control
            </span>
            <h3 className="text-3xl font-extrabold text-white mb-4">Kiểm soát Quan liêu (SOPs)</h3>
            <ul className="space-y-3 text-lg text-slate-200">
              <li>• Dùng khi giám sát trực tiếp quá tốn kém và MBO không phù hợp.</li>
              <li>• Kiểm soát bằng hệ thống quy tắc và <strong>Quy trình vận hành tiêu chuẩn (SOPs)</strong>.</li>
              <li>• Đảm bảo đồng nhất tuyệt đối, giảm thiểu sai sót vận hành.</li>
            </ul>
          </div>
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-base text-amber-200 font-semibold">
            <strong>Ví dụ:</strong> McDonald&apos;s (mọi chiếc burger giống hệt nhau toàn cầu), Quy trình giao dịch Ngân hàng.
          </div>
        </div>

        <div className="rounded-3xl bg-slate-900 border-2 border-sky-500/40 p-7 flex flex-col justify-between">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-extrabold uppercase mb-3">
              Decentralized Control
            </span>
            <h3 className="text-3xl font-extrabold text-white mb-4">Kiểm soát Phân quyền</h3>
            <ul className="space-y-3 text-lg text-slate-200">
              <li>• Xu hướng hiện đại: trao quyền tự chủ, tin tưởng và tự kiểm soát.</li>
              <li>• Dựa trên giá trị văn hóa chung, mục tiêu OKR và trách nhiệm cá nhân.</li>
              <li>• Tăng tốc độ đổi mới sáng tạo và sự gắn kết của nhân tài.</li>
            </ul>
          </div>
          <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-400/30 text-base text-sky-200 font-semibold">
            <strong>Ví dụ:</strong> Netflix (văn hóa &ldquo;Freedom &amp; Responsibility&rdquo;), các doanh nghiệp công nghệ &amp; sáng tạo.
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-slate-800/90 border border-slate-700 p-5 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-amber-400 shrink-0" />
          <div className="text-lg">
            <strong className="text-amber-300">Hỏi nhanh Gen Z:</strong> Mới đi làm, bạn chọn môi trường SOPs rõ ràng hay phân quyền tự chủ?
            {showPoll && (
              <span className="ml-2 text-sky-300 font-bold">
                → Doanh nghiệp xuất sắc thường kết hợp cả hai: SOPs cho khâu an toàn/tài chính &amp; Phân quyền cho khâu sáng tạo!
              </span>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowPoll((v) => !v)}
          className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shrink-0 cursor-pointer"
        >
          {showPoll ? 'Ẩn gợi ý' : 'Góc nhìn chuyên gia'}
        </button>
      </div>
    </div>
  );
}

// ==================== SLIDE 23: CASE STUDY TỔNG HỢP ====================
export function Slide23() {
  const [openStep, setOpenStep] = useState(0);

  const layers = [
    {
      step: 'STEP 1 · DÙNG CÔNG CỤ GÌ?',
      title: 'Thu thập dữ liệu & Truy tìm nguyên nhân gốc',
      detail: 'Dùng Phiếu kiểm soát (Check Sheet) thống kê 100% đơn hoàn trong 2 tuần → Vẽ Biểu đồ Pareto thấy 2 lỗi lớn nhất (giao nguội + sai món) chiếm 78% → Dùng Xương cá Ishikawa truy ra nguyên nhân do thiếu bước kiểm đơn trước khi giao.'
    },
    {
      step: 'STEP 2 · ÁP DỤNG LOẠI KIỂM SOÁT NÀO?',
      title: 'Kết hợp 3 tầng Ngăn ngừa – Đồng thời – Tài chính',
      detail: 'Ngăn ngừa: chuẩn hóa SOPs đóng gói 3 bước & túi giữ nhiệt. Đồng thời: giám sát thời gian ra món trực tiếp trên màn hình POS. Tài chính: theo dõi Điểm hòa vốn & tỷ lệ chi phí nguyên liệu (COGS) hàng tuần.'
    },
    {
      step: 'STEP 3 · XỬ LÝ SAU KIỂM TRA RA SAO?',
      title: 'Đào tạo, Khen thưởng & Kỷ luật công bằng',
      detail: 'Không phạt vội lần đầu → Đào tạo lại quy trình đóng gói cho nhân viên ca cao điểm; thưởng nóng cho ca có tỷ lệ hoàn đơn < 1%; chỉ áp dụng cảnh cáo nếu cố tình bỏ qua quy trình SOPs nhiều lần.'
    }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 6 · CASE STUDY TỔNG HỢP THỰC CHIẾN"
        title="Giải cứu chuỗi F&B Việt Nam sụt giảm lợi nhuận"
        subtitle="Bấm mở lần lượt 3 lớp giải quyết bên dưới để vận dụng trọn vẹn kiến thức Chương 8"
      />

      <div className="rounded-3xl bg-[#0F172A] text-white p-6 mb-6 flex items-center gap-5 shrink-0">
        <div className="w-14 h-14 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
          <Building className="w-8 h-8" />
        </div>
        <div className="text-lg leading-relaxed">
          <strong className="text-amber-400">Đề bài thực chiến:</strong> Chuỗi trà sữa &amp; bánh ngọt 8 chi nhánh tại TP.HCM
          có doanh thu online tăng 20%, nhưng <strong>lợi nhuận ròng giảm 15%</strong> và <strong>tỷ lệ đơn hoàn trên app tăng vọt lên 12%</strong>.
          Là Giám đốc Vận hành, bạn xử lý thế nào?
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5 flex-1 min-h-0">
        {layers.map((l, idx) => {
          const isOpen = idx <= openStep;
          return (
            <button
              key={l.step}
              type="button"
              onClick={() => setOpenStep(idx)}
              className={`text-left rounded-3xl p-6 border-2 transition flex flex-col justify-between cursor-pointer ${
                isOpen
                  ? 'bg-white border-sky-500 shadow-lg'
                  : 'bg-slate-100 border-slate-200 hover:border-amber-400 opacity-85'
              }`}
            >
              <div>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold mb-3 ${isOpen ? 'bg-sky-600 text-white' : 'bg-slate-300 text-slate-700'}`}>
                  {l.step}
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-3">{l.title}</h3>
                {isOpen ? (
                  <p className="text-base text-slate-700 leading-relaxed">{l.detail}</p>
                ) : (
                  <p className="text-base text-slate-500 italic">Bấm để mở lớp giải pháp này...</p>
                )}
              </div>
              <div className="text-xs font-extrabold uppercase text-amber-600 pt-3 border-t border-slate-200">
                {isOpen ? 'Đã mở giải pháp ✓' : 'Nhấn để mở →'}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ==================== SLIDE 24: MINI-GAME TỔNG KẾT #3 ====================
export function Slide24() {
  const questions = [
    {
      q: 'Trình tự chuẩn của quy trình kiểm soát gồm 4 bước nào?',
      options: [
        'Đo lường → Lập chuẩn → So sánh → Khen thưởng',
        'Thiết lập tiêu chuẩn → Đo lường → So sánh → Hiệu chỉnh',
        'Phát hiện lỗi → Phạt nhân viên → Sửa đổi → Báo cáo',
        'Lập ngân sách → Giám sát → Kỷ luật → Kết thúc'
      ],
      ans: 1,
      exp: 'Quy trình chuẩn: (1) Thiết lập tiêu chuẩn → (2) Đo lường → (3) So sánh → (4) Hiệu chỉnh.'
    },
    {
      q: 'Kiểm tra nguyên liệu đầu vào trước khi đưa vào sản xuất thuộc loại kiểm soát nào?',
      options: ['Kiểm soát phản hồi', 'Kiểm soát đồng thời', 'Kiểm soát ngăn ngừa', 'Kiểm soát văn hóa'],
      ans: 2,
      exp: 'Kiểm soát ngăn ngừa (Feedforward) chặn sai sót ngay từ đầu vào trước khi quá trình diễn ra.'
    },
    {
      q: 'Công cụ QC nào dựa trên nguyên lý 20% nguyên nhân gây ra 80% lỗi?',
      options: ['Biểu đồ Pareto', 'Biểu đồ Histogram', 'Biểu đồ Phân tán', 'Biểu đồ Kiểm soát'],
      ans: 0,
      exp: 'Biểu đồ Pareto giúp tập trung nguồn lực vào 20% nguyên nhân trọng yếu gây ra 80% sai lỗi.'
    },
    {
      q: 'Trên Control Chart, một điểm dữ liệu vượt lên trên đường UCL cho biết điều gì?',
      options: [
        'Quy trình đang rất ổn định',
        'Quy trình vượt ngưỡng kiểm soát trên, cần kiểm tra nguyên nhân ngay',
        'Chi phí cố định đã giảm',
        'Không có ý nghĩa thống kê'
      ],
      ans: 1,
      exp: 'UCL là giới hạn kiểm soát trên — điểm vượt UCL báo hiệu biến động bất thường cần xử lý ngay.'
    },
    {
      q: 'Kiểm soát quan liêu (Bureaucratic Control) sử dụng công cụ trọng tâm nào?',
      options: [
        'Hệ thống quy tắc & Quy trình vận hành tiêu chuẩn (SOPs)',
        'Chỉ dựa vào cảm tính cá nhân của lãnh đạo',
        'Xóa bỏ hoàn toàn mọi quy định nội bộ',
        'Chỉ kiểm tra sau khi kết thúc năm tài chính'
      ],
      ans: 0,
      exp: 'Kiểm soát quan liêu dùng hệ thống toàn diện các quy tắc và SOPs để chuẩn hóa hành vi.'
    }
  ];

  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished || selected !== null) return;
    if (timeLeft <= 0) {
      setSelected(-1); // Timeout
      return;
    }
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [timeLeft, selected, finished]);

  const cur = questions[qIdx];

  const pick = (i) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === cur.ans) {
      setScore((s) => s + 1);
      confetti({ particleCount: 55, spread: 60, origin: { y: 0.65 } });
    }
  };

  const nextQ = () => {
    if (qIdx < questions.length - 1) {
      setQIdx(qIdx + 1);
      setSelected(null);
      setTimeLeft(15);
    } else {
      setFinished(true);
      confetti({ particleCount: 130, spread: 90, origin: { y: 0.55 } });
    }
  };

  const restart = () => {
    setQIdx(0);
    setSelected(null);
    setScore(0);
    setTimeLeft(15);
    setFinished(false);
  };

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="MINI-GAME TỔNG KẾT · 5 CÂU HỎI · 15 GIÂY / CÂU"
        title="Ai là Nhà Quản Trị Kiểm Soát Xuất Sắc?"
        subtitle="Tổng ôn toàn bộ kiến thức Chương 8 — Trả lời nhanh trong 15 giây!"
        dark
      />

      {finished ? (
        <div className="flex-1 flex flex-col items-center justify-center rounded-3xl bg-slate-900 border-2 border-amber-400 p-10 text-center gap-5">
          <Trophy className="w-20 h-20 text-amber-400" />
          <h3 className="text-4xl font-extrabold text-white">Hoàn thành thử thách Chương 8!</h3>
          <p className="text-2xl font-bold text-sky-300">
            Điểm số của lớp: <span className="text-amber-400 text-4xl font-extrabold">{score} / {questions.length}</span>
          </p>
          <p className="text-lg text-slate-300 max-w-xl">
            {score >= 4
              ? 'Xuất sắc! Bạn đã nắm vững toàn bộ hệ thống kiểm soát & 6 công cụ QC của Chương 8.'
              : 'Rất tốt! Cùng ôn lại nhanh 6 trụ cột ở Slide tổng kết tiếp theo nhé.'}
          </p>
          <button
            type="button"
            onClick={restart}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-lg cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" /> Chơi lại từ đầu
          </button>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between min-h-0">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="px-4 py-1.5 rounded-full bg-sky-500/20 text-sky-300 font-extrabold text-sm">
                Câu {qIdx + 1} / {questions.length}
              </span>
              <span className="px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 font-extrabold text-sm">
                Điểm hiện tại: {score}
              </span>
            </div>
            <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-extrabold text-lg tabular-nums ${timeLeft <= 5 ? 'bg-rose-500/25 text-rose-300' : 'bg-amber-500/20 text-amber-300'}`}>
              <Clock className="w-5 h-5" /> {String(timeLeft).padStart(2, '0')}s
            </div>
          </div>

          <div className="rounded-3xl bg-slate-900 border border-slate-700 p-7 mb-5">
            <p className="text-2xl font-extrabold leading-relaxed text-white">{cur.q}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            {cur.options.map((opt, i) => {
              let cls = 'bg-slate-800 border-slate-700 hover:border-sky-400 text-white';
              if (selected !== null) {
                if (i === cur.ans) cls = 'bg-emerald-500/25 border-emerald-400 text-emerald-200';
                else if (i === selected) cls = 'bg-rose-500/25 border-rose-400 text-rose-200';
                else cls = 'bg-slate-900/50 border-slate-800 text-slate-500';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => pick(i)}
                  className={`p-5 rounded-2xl border-2 text-left text-lg font-bold flex items-center justify-between gap-3 transition cursor-pointer ${cls}`}
                >
                  <span>{String.fromCharCode(65 + i)}. {opt}</span>
                  {selected !== null && i === cur.ans && <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />}
                  {selected === i && i !== cur.ans && <XCircle className="w-6 h-6 text-rose-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="min-h-[68px] flex items-center justify-between gap-4 rounded-2xl bg-slate-900/90 border border-slate-700 px-5 py-3">
            {selected !== null ? (
              <>
                <p className="text-base text-sky-200">
                  <strong className={selected === cur.ans ? 'text-emerald-400' : 'text-amber-400'}>
                    {selected === cur.ans ? 'Chính xác! ' : selected === -1 ? 'Hết giờ! ' : 'Chưa đúng! '}
                  </strong>
                  {cur.exp}
                </p>
                <button
                  type="button"
                  onClick={nextQ}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shrink-0 cursor-pointer"
                >
                  {qIdx < questions.length - 1 ? 'Câu tiếp theo →' : 'Xem tổng kết điểm'}
                </button>
              </>
            ) : (
              <p className="text-base text-slate-400">Chọn nhanh 1 đáp án A / B / C / D trước khi đồng hồ về 00s!</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ==================== SLIDE 25: TỔNG KẾT & Q&A ====================
export function Slide25({ onRestart }) {
  const [qaOpen, setQaOpen] = useState(false);

  const pillars = [
    { num: '01', title: 'Bản chất & Nguyên tắc', desc: 'Đo lường – So sánh – Điều chỉnh; 5 nguyên tắc vàng.' },
    { num: '02', title: '4 Lĩnh vực Kiểm tra', desc: 'Sản xuất, Marketing, Nhân sự, Tài chính – Kế toán.' },
    { num: '03', title: 'Loại hình & Tài chính', desc: 'Ngăn ngừa, Đồng thời, Phản hồi, 4 Tỷ số & Điểm hòa vốn.' },
    { num: '04', title: 'Quy trình & Vòng 8 bước', desc: '4 bước cốt lõi, vòng phản hồi 8 bước & thưởng/phạt.' },
    { num: '05', title: '6 Công cụ QC', desc: 'Check Sheet, Pareto, Ishikawa, Histogram, Control & Scatter.' },
    { num: '06', title: 'Triết lý Hiện đại', desc: 'Cân bằng SOPs chuẩn hóa và Phân quyền tự chủ.' }
  ];

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-10 pb-14 flex flex-col relative">
      <SlideHeader
        badge="TỔNG KẾT CHƯƠNG 8 · Q&A"
        title="6 Trụ cột Chức năng Kiểm soát (MAG322)"
        subtitle="“Kiểm soát tốt không phải để bắt lỗi, mà để giữ tổ chức đi đúng mục tiêu và cải tiến không ngừng.”"
        dark
      />

      <div className="grid grid-cols-3 gap-4 mb-6 flex-1 min-h-0">
        {pillars.map((p) => (
          <div key={p.num} className="rounded-2xl bg-slate-900 border border-slate-700/80 p-5 flex flex-col justify-center">
            <span className="text-xs font-extrabold text-amber-400 uppercase mb-1">Trụ cột {p.num}</span>
            <h3 className="text-xl font-extrabold text-white mb-1.5">{p.title}</h3>
            <p className="text-base text-slate-300 leading-snug">{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-gradient-to-r from-sky-900/70 via-slate-900 to-amber-900/40 border border-slate-700 p-6 flex items-center justify-between gap-6 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
            <Sparkles className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-white">Cảm ơn Giảng viên &amp; Các bạn đã lắng nghe!</h3>
            <p className="text-base text-slate-300">Môn Quản trị học (MAG322) · Đại học Ngân hàng TP.HCM (HUB)</p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold text-base cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Quay lại trang đầu
          </button>
          <button
            type="button"
            onClick={() => setQaOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-base shadow-lg cursor-pointer"
          >
            <MessageSquare className="w-5 h-5" /> Chế độ Q&amp;A
          </button>
        </div>
      </div>

      {qaOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-10">
          <div className="max-w-3xl w-full rounded-3xl bg-slate-900 border-2 border-amber-400 p-10 text-center relative shadow-2xl">
            <button
              type="button"
              onClick={() => setQaOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
              aria-label="Đóng chế độ Q&A"
            >
              <X className="w-6 h-6" />
            </button>
            <Layers className="w-16 h-16 text-amber-400 mx-auto mb-4" />
            <div className="text-sm font-extrabold uppercase tracking-widest text-sky-400 mb-2">
              PHIÊN THẢO LUẬN &amp; HỎI ĐÁP CÙNG LỚP
            </div>
            <h2 className="text-5xl font-extrabold text-white mb-4">Q &amp; A TIME</h2>
            <p className="text-xl text-slate-300 leading-relaxed mb-6">
              Mời các bạn đặt câu hỏi về <strong>Chức năng Kiểm soát</strong>, <strong>6 Công cụ QC</strong> hoặc chia sẻ
              trải nghiệm thực tế tại nơi làm thêm / doanh nghiệp!
            </p>
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 font-bold text-base">
              Gợi ý: Sử dụng bảng điểm &amp; đồng hồ ở góc trên phải để chấm điểm câu hỏi hay!
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
