import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  AlertOctagon,
  ArrowRight,
  CheckCircle2,
  Compass,
  Flame,
  Gamepad2,
  HelpCircle,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingDown,
  XCircle
} from 'lucide-react';
import SlideHeader from '../components/SlideHeader';
import SafeImage from '../components/SafeImage';

// ==================== SLIDE 01: TRANG BÌA ====================
export function Slide01({ onNext }) {
  return (
    <div className="w-full h-full bg-[#0F172A] text-white relative overflow-hidden flex items-center px-16 py-12">
      <div className="absolute -top-32 -right-32 w-[540px] h-[540px] rounded-full bg-sky-500/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-12 gap-10 items-center w-full">
        <div className="col-span-7 flex flex-col gap-5">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-sm font-bold w-fit">
            <Sparkles className="w-4 h-4" />
            QUẢN TRỊ HỌC (MAG322) · ĐẠI HỌC NGÂN HÀNG TP.HCM (HUB)
          </div>

          <h1 className="text-[60px] font-extrabold leading-[1.08] tracking-tight">
            CHƯƠNG 8:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-sky-400">
              CHỨC NĂNG KIỂM SOÁT
            </span>
          </h1>

          <p className="text-2xl font-semibold text-sky-300">
            CONTROLLING — Đo lường chuẩn xác · Phòng ngừa rủi ro · Cải tiến liên tục
          </p>

          <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
            Hệ thống hóa trọn vẹn lý thuyết Chương 8 gắn liền thực tiễn doanh nghiệp Việt Nam và chuẩn mực ngành
            Tài chính – Ngân hàng: từ khái niệm, 5 nguyên tắc, phân loại kiểm soát, phân tích tỷ số &amp; điểm hòa vốn,
            quy trình 8 bước, 6 công cụ QC đến triết lý SOPs &amp; Balanced Scorecard.
          </p>

          <div className="grid grid-cols-2 gap-3 max-w-2xl text-sm text-slate-300">
            <div className="px-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <strong className="text-amber-300">Mục tiêu học tập 1:</strong> Hiểu bản chất, vai trò, loại hình &amp; quy trình kiểm soát.
            </div>
            <div className="px-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <strong className="text-sky-300">Mục tiêu học tập 2:</strong> Vận dụng 6 công cụ QC &amp; mô hình tài chính giải quyết Case thực tế.
            </div>
          </div>

          <div className="flex items-center gap-4 pt-1">
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-extrabold text-lg shadow-xl shadow-amber-500/25 transition cursor-pointer"
            >
              <span>Bắt đầu hành trình</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <div className="px-4 py-3 rounded-2xl bg-slate-800/80 border border-slate-700 text-sm text-slate-300 font-semibold">
              32 Slides Chuyên sâu · 3 Mini-games · Mô phỏng Live
            </div>
          </div>
        </div>

        <div className="col-span-5">
          <div className="rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-900">
            <SafeImage
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80"
              alt="Bảng điều khiển phân tích dữ liệu quản trị"
              className="w-full h-[360px] object-cover opacity-90"
              fallbackTitle="Dashboard Kiểm soát Doanh nghiệp"
            />
            <div className="p-5 bg-slate-900/95 border-t border-slate-800 grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="text-2xl font-extrabold text-amber-400">32</div>
                <div className="text-xs text-slate-400 font-semibold">Slides chi tiết</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-sky-400">06</div>
                <div className="text-xs text-slate-400 font-semibold">Công cụ QC + BSC</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-emerald-400">03</div>
                <div className="text-xs text-slate-400 font-semibold">Mini-game tính điểm</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 02: ICE-BREAKER POLL ====================
export function Slide02() {
  const [votes, setVotes] = useState([2, 3, 5, 1]);
  const [showInsight, setShowInsight] = useState(false);

  const options = [
    { key: 'A', label: 'Giảm giá sốc 50% ngay lập tức để kéo khách quay lại', sub: 'Rủi ro: biên lợi nhuận âm, chưa biết khách bỏ đi vì giá hay vì chất lượng.', color: 'bg-rose-500' },
    { key: 'B', label: 'Họp phê bình nhân viên bán hàng vì thiếu nhiệt tình', sub: 'Rủi ro: kết luận cảm tính, gây ức chế tinh thần nếu lỗi do nguyên liệu hoặc đối thủ.', color: 'bg-amber-500' },
    { key: 'C', label: 'Mở POS đối chiếu doanh số từng món, tồn kho & khảo sát phản hồi khách', sub: 'Tư duy kiểm soát: đo lường thực tế, so sánh chuẩn và khoanh vùng nguyên nhân gốc.', color: 'bg-sky-500' },
    { key: 'D', label: 'Đổi mô hình sang bán cà phê muối hoặc đóng cửa trả mặt bằng', sub: 'Rủi ro: lãng phí toàn bộ vốn đầu tư ban đầu khi chưa chẩn đoán đúng bệnh.', color: 'bg-violet-500' }
  ];

  const totalVotes = votes.reduce((a, b) => a + b, 0);

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="KHỞI ĐỘNG ĐỐI ĐÁP · ICE-BREAKER POLL"
        title="Quán trà sữa của bạn bất ngờ giảm 30% doanh thu!"
        subtitle="Bấm trực tiếp vào từng phương án để cộng phiếu live — Sau đó phân tích hệ quả của từng lựa chọn"
      />

      <div className="grid grid-cols-12 gap-7 flex-1 min-h-0">
        <div className="col-span-5 flex flex-col">
          <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-md bg-white flex-1 flex flex-col">
            <SafeImage
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80"
              alt="Quán trà sữa và cà phê"
              className="w-full h-48 object-cover"
              fallbackTitle="Tình huống thực tế: Cửa hàng F&B"
            />
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 text-rose-600 font-bold text-xs uppercase">
                  <TrendingDown className="w-4 h-4" /> Bối cảnh kinh doanh thực tế
                </div>
                <p className="text-base font-semibold text-slate-800 leading-relaxed">
                  Bạn đầu tư <strong>450 triệu đồng</strong> mở quán trà sữa gần cơ sở Hoàng Diệu 2 (HUB).
                  Tháng 1–2 đạt doanh thu <strong>180 triệu/tháng</strong>, nhưng sang tháng 3 tụt còn{' '}
                  <strong className="text-rose-600">126 triệu (-30%)</strong>, trong khi tiền thuê mặt bằng và lương nhân viên vẫn không đổi.
                </p>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-600">
                  <strong>Dữ liệu bổ sung:</strong> Chi phí nguyên liệu (COGS) tăng từ 32% lên 39% doanh thu; lượng đánh giá 3 sao trên GrabFood tăng gấp đôi.
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <span className="text-sm font-semibold text-slate-500">Tổng lượt chọn: <strong className="text-slate-900">{totalVotes}</strong></span>
                <button
                  type="button"
                  onClick={() => setVotes([0, 0, 0, 0])}
                  className="text-xs font-bold text-slate-500 hover:text-slate-900 px-3 py-1.5 rounded-lg bg-slate-100 cursor-pointer"
                >
                  Reset phiếu
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-7 flex flex-col justify-between gap-3.5">
          <div className="flex flex-col gap-3">
            {options.map((opt, idx) => {
              const pct = totalVotes > 0 ? Math.round((votes[idx] / totalVotes) * 100) : 0;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setVotes((prev) => prev.map((v, i) => (i === idx ? v + 1 : v)))}
                  className="w-full text-left bg-white hover:bg-sky-50/70 border border-slate-200 hover:border-sky-400 rounded-2xl p-3.5 shadow-sm transition cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <div className="flex items-center gap-3">
                      <span className={`w-8 h-8 rounded-xl ${opt.color} text-white font-extrabold flex items-center justify-center shrink-0`}>
                        {opt.key}
                      </span>
                      <span className="text-base font-bold text-slate-900">{opt.label}</span>
                    </div>
                    <span className="text-base font-extrabold text-slate-900 shrink-0 tabular-nums">
                      {votes[idx]} ({pct}%)
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 pl-11 mb-2">{opt.sub}</p>
                  <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${opt.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.35 }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl bg-[#0F172A] text-white p-4 flex items-center justify-between gap-4">
            {showInsight ? (
              <p className="text-sm leading-relaxed">
                <strong className="text-amber-400">Chìa khóa phương án C:</strong> Quản trị chuyên nghiệp không chữa cháy bằng cảm tính.
                Nhà quản trị phải <strong className="text-sky-300">đo lường số liệu thực tế (POS, COGS, đánh giá), đối chiếu với mục tiêu ban đầu và truy tìm nguyên nhân gốc</strong> — đó chính là <strong className="text-amber-300">Chức năng Kiểm soát!</strong>
              </p>
            ) : (
              <p className="text-sm text-slate-300 font-medium">
                Bấm vào A/B/C/D để cập nhật bình chọn live, sau đó bấm nút bên phải để chốt bài học dẫn nhập.
              </p>
            )}
            <button
              type="button"
              onClick={() => setShowInsight((v) => !v)}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shrink-0 cursor-pointer"
            >
              {showInsight ? 'Ẩn gợi ý' : 'Chốt dẫn nhập'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 03: AGENDA 6 CHẶNG (32 SLIDES) ====================
export function Slide03({ onJump }) {
  const parts = [
    { num: '01', range: 'Slide 04–09', slideIdx: 3, title: 'Khái niệm, Vai trò & 5 Nguyên tắc', desc: 'Case Samsung/F&B, định nghĩa chuẩn, 3 rủi ro khi thiếu kiểm soát, cặp song sinh Hoạch định–Kiểm soát, 5 nguyên tắc & Mini-game #1.', color: 'from-amber-500 to-orange-500' },
    { num: '02', range: 'Slide 10–11', slideIdx: 9, title: 'Nội dung Kiểm tra 4 Lĩnh vực & Ngân hàng', desc: 'Dashboard Sản xuất, Marketing, Nhân sự, Tài chính – Kế toán + Chuyên sâu kiểm soát Ngân hàng thương mại (CAR, NPL, KYC/AML).', color: 'from-sky-500 to-blue-600' },
    { num: '03', range: 'Slide 12–17', slideIdx: 11, title: 'Loại hình Kiểm soát & Tài chính', desc: 'Ngăn ngừa–Đồng thời–Phản hồi, Đầu ra–Hành vi–Văn hóa, 3 Báo cáo, Công thức 4 Tỷ số, Mô phỏng Điểm hòa vốn & Mini-game #2.', color: 'from-emerald-500 to-teal-600' },
    { num: '04', range: 'Slide 18–22', slideIdx: 17, title: 'Tiêu chuẩn, Quy trình & Xử lý sau Kiểm tra', desc: '5 nhóm & 10 tiêu chuẩn hệ thống hiệu quả, Quy trình 4 bước, Vòng phản hồi 8 bước, Hóa giải kháng cự & Khen thưởng/Chế tài.', color: 'from-violet-500 to-purple-600' },
    { num: '05', range: 'Slide 23–27', slideIdx: 22, title: '6 Công cụ Kiểm tra Chất lượng (QC)', desc: 'Check Sheet, Pareto 80/20, Xương cá Ishikawa, Histogram, Control Chart UCL/CL/LCL, Scatter 5 dạng & Bảng đối chiếu ôn thi.', color: 'from-rose-500 to-pink-600' },
    { num: '06', range: 'Slide 28–32', slideIdx: 27, title: 'Triết lý Kiểm soát, BSC, Case & Tổng kết', desc: 'Quan liêu (SOPs) vs Phân quyền, Kiểm soát kỷ nguyên số (BSC & AI), Case Study thực chiến, Mini-game Tổng kết #3 & Q&A.', color: 'from-amber-400 to-yellow-500' }
  ];

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="BẢN ĐỒ 6 CHẶNG KHÁM PHÁ · 32 SLIDES"
        title="Lộ trình Chuyên sâu Chương 8: Chức năng Kiểm soát"
        subtitle="Bấm trực tiếp vào bất kỳ chặng nào để nhảy nhanh đến phần tương ứng trong bài giảng"
        dark
      />

      <div className="grid grid-cols-3 gap-5 flex-1 min-h-0">
        {parts.map((p) => (
          <button
            key={p.num}
            type="button"
            onClick={() => onJump(p.slideIdx)}
            className="group text-left rounded-3xl bg-slate-900/90 border border-slate-700/80 hover:border-amber-400 p-6 flex flex-col justify-between transition hover:-translate-y-1 shadow-xl cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`px-3 py-1 rounded-xl bg-gradient-to-r ${p.color} text-slate-950 font-extrabold text-xs`}>
                  CHẶNG {p.num} · {p.range}
                </span>
                <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-1 transition" />
              </div>
              <h3 className="text-xl font-extrabold text-white mb-2 leading-snug">{p.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{p.desc}</p>
            </div>
            <div className="pt-3 mt-3 border-t border-slate-800 text-xs font-bold text-sky-400 uppercase tracking-wider">
              Nhảy tới Slide {String(p.slideIdx + 1).padStart(2, '0')} →
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ==================== SLIDE 04: CASE THỰC TẾ MỞ MÀN ====================
export function Slide04() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 1 · CASE THỰC TẾ MỞ MÀN"
        title="Bài học đắt giá khi doanh nghiệp buông lỏng Kiểm soát"
        subtitle="Phân tích nguyên nhân và thiệt hại thực tế ở cả tập đoàn đa quốc gia lẫn chuỗi bán lẻ nội địa"
      />

      <div className="grid grid-cols-2 gap-6 flex-1 min-h-0">
        <div className="rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <SafeImage
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80"
            alt="Dây chuyền sản xuất kiểm định chất lượng"
            className="w-full h-44 object-cover"
            fallbackTitle="Sự cố kiểm định chất lượng sản phẩm"
          />
          <div className="p-5 flex-1 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-rose-600 bg-rose-50 px-3 py-1 rounded-full mb-2">
                <Flame className="w-3.5 h-3.5" /> Case Toàn cầu · Samsung Galaxy Note 7 (2016)
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 mb-2">Thiệt hại ước tính 5,3 tỷ USD &amp; thu hồi 2,5 triệu máy</h3>
              <ul className="space-y-1.5 text-sm text-slate-600 leading-relaxed">
                <li>• <strong>Nguyên nhân:</strong> Áp lực ra mắt sớm hơn iPhone 7 khiến quy trình kiểm định an toàn pin bị rút gọn; thiết kế khoang pin quá chật gây đoản mạch.</li>
                <li>• <strong>Hệ quả:</strong> Hàng loạt sự cố cháy nổ, bị cấm mang lên máy bay toàn cầu, vốn hóa bốc hơi hàng chục tỷ USD chỉ trong 2 tuần.</li>
                <li>• <strong>Bài học:</strong> Kiểm soát chất lượng đầu ra không thể bị đánh đổi lấy tốc độ ra mắt.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-5 flex-1 flex flex-col justify-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-amber-700 bg-amber-50 px-3 py-1 rounded-full w-fit mb-2.5">
              <ShieldAlert className="w-3.5 h-3.5" /> Case Việt Nam · Chuỗi F&amp;B 6 chi nhánh tại TP.HCM
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 mb-2">Quán luôn kín bàn nhưng cuối quý lỗ ròng 180 triệu?</h3>
            <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
              <li>• <strong>Thất thoát định lượng:</strong> Pha chế không cân gram trà/sữa theo công thức chuẩn → hao hụt 15–22% nguyên liệu mỗi ngày.</li>
              <li>• <strong>Lỗ hổng thu ngân:</strong> Không đối chiếu tổng hóa đơn POS với số ly giấy xuất kho cuối ca → xuất hiện tình trạng thu tiền mặt không in bill.</li>
              <li>• <strong>Không có báo cáo tuần:</strong> Chủ quán chỉ xem sổ sách cuối quý nên khi phát hiện lỗ đã quá muộn để xoay dòng tiền.</li>
            </ul>
          </div>

          <div className="rounded-3xl bg-[#0F172A] text-white p-5 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-amber-400 font-extrabold text-base">
                <HelpCircle className="w-5 h-5 shrink-0" />
                <span>Câu hỏi đối đáp: Kế hoạch rất đẹp, nhân viên rất chăm, vậy lỗ hổng thực sự nằm ở đâu?</span>
              </div>
              <button
                type="button"
                onClick={() => setRevealed((v) => !v)}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shrink-0 cursor-pointer"
              >
                {revealed ? 'Ẩn gợi ý' : 'Lật đáp án'}
              </button>
            </div>
            {revealed && (
              <div className="pt-2.5 border-t border-slate-700 text-sky-200 text-sm leading-relaxed">
                <strong>Lỗ hổng nằm ở thiếu hệ thống tiêu chuẩn định lượng và cơ chế kiểm soát định kỳ!</strong> Khi không đo lường
                thường xuyên và không đối chiếu thực tế với định mức, những sai lệch nhỏ tích tụ hằng ngày sẽ phá hủy toàn bộ lợi nhuận và uy tín thương hiệu.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 05: ĐỊNH NGHĨA & 4 MỤC TIÊU ====================
export function Slide05() {
  const [flipped, setFlipped] = useState([true, true, false, false]);

  const goals = [
    { num: '01', title: 'Phát hiện sai lệch', detail: 'Nhận diện sớm mọi chênh lệch giữa kết quả thực tế với kế hoạch/định mức chuẩn, kể cả nguy cơ tiềm ẩn trước khi sự cố xảy ra.', color: 'border-sky-400 bg-sky-50' },
    { num: '02', title: 'Khắc phục kịp thời', detail: 'Truy tìm đúng nguyên nhân gốc rễ (con người, quy trình, công cụ hay tiêu chuẩn) và hành động ngay trước khi tổn thất lan rộng.', color: 'border-amber-400 bg-amber-50' },
    { num: '03', title: 'Giảm thiểu sai lệch', detail: 'Thu hẹp biên độ dao động chất lượng, chuẩn hóa quy trình vận hành để ngăn lỗi tương tự tái diễn ở chu kỳ sau.', color: 'border-emerald-400 bg-emerald-50' },
    { num: '04', title: 'Sửa chữa đạt mục tiêu', detail: 'Điều phối lại nguồn lực, điều chỉnh tiến độ hoặc cập nhật mục tiêu nhằm đảm bảo tổ chức hoàn thành sứ mệnh chiến lược.', color: 'border-violet-400 bg-violet-50' }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 1 · ĐỊNH NGHĨA, BẢN CHẤT & 4 TRỌNG ĐIỂM"
        title="Kiểm soát (Controlling) là gì theo giáo trình MAG322?"
        subtitle="Nắm chắc định nghĩa chuẩn, 4 đặc trưng bản chất và bấm lật 4 thẻ mục tiêu cốt lõi"
      />

      <div className="rounded-3xl bg-[#0F172A] text-white p-6 mb-4 shadow-lg flex items-center gap-5">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center shrink-0">
          <Target className="w-8 h-8 text-amber-400" />
        </div>
        <div>
          <div className="text-xs font-extrabold uppercase tracking-wider text-amber-400 mb-1">Định nghĩa chuẩn Giáo trình Quản trị học (HUB)</div>
          <p className="text-lg leading-relaxed font-medium text-slate-100">
            <strong className="text-white">Kiểm tra / Kiểm soát</strong> là quá trình{' '}
            <span className="text-sky-300 font-bold">đo lường kết quả thực tế</span> và{' '}
            <span className="text-sky-300 font-bold">so sánh với những tiêu chuẩn</span> nhằm{' '}
            <span className="text-amber-300 font-bold">phát hiện sự sai lệch và nguyên nhân sai lệch</span>, trên cơ sở đó đưa ra{' '}
            <span className="text-emerald-300 font-bold">biện pháp điều chỉnh kịp thời</span> để đảm bảo tổ chức đạt được mục tiêu.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 mb-4 text-sm font-semibold">
        <div className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700">
          <strong className="text-sky-700">Trọng điểm 1:</strong> Là một quá trình liên tục, không phải hoạt động đơn lẻ.
        </div>
        <div className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700">
          <strong className="text-sky-700">Trọng điểm 2:</strong> Bao phủ hoạt động đã xảy ra, đang xảy ra và sẽ xảy ra.
        </div>
        <div className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700">
          <strong className="text-sky-700">Trọng điểm 3:</strong> Phát hiện cả sai lệch hiện hữu lẫn nguy cơ sai lệch.
        </div>
        <div className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700">
          <strong className="text-sky-700">Trọng điểm 4:</strong> Mục đích cuối cùng là khắc phục để hoàn thành mục tiêu.
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 flex-1 min-h-0">
        {goals.map((g, idx) => (
          <button
            key={g.num}
            type="button"
            onClick={() => setFlipped((prev) => prev.map((v, i) => (i === idx ? !v : v)))}
            className={`text-left rounded-3xl p-5 border-2 transition flex flex-col justify-between shadow-sm cursor-pointer ${
              flipped[idx] ? g.color : 'bg-white border-slate-200 hover:border-sky-300'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-extrabold text-slate-900">{g.num}</span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/80 text-slate-600 border border-slate-200">
                  {flipped[idx] ? 'Đang mở' : 'Bấm lật'}
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-2">{g.title}</h3>
              {flipped[idx] ? (
                <p className="text-sm text-slate-700 leading-relaxed">{g.detail}</p>
              ) : (
                <p className="text-sm text-slate-400 italic">Nhấn vào thẻ để mở giải thích chi tiết...</p>
              )}
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 pt-2 border-t border-slate-200/70">
              Mục tiêu cốt lõi #{idx + 1}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ==================== SLIDE 06 (MỚI): TẦM QUAN TRỌNG & 3 RỦI RO ====================
export function Slide06() {
  const pillars = [
    {
      num: '01',
      title: 'Thích ứng biến động môi trường (VUCA)',
      desc: 'Thị trường, lãi suất, hành vi khách hàng và đối thủ thay đổi liên tục. Kiểm soát đóng vai trò như “radar” giúp doanh nghiệp phát hiện tín hiệu sớm để kịp xoay chuyển chiến lược.'
    },
    {
      num: '02',
      title: 'Ngăn chặn hiệu ứng sai sót dây chuyền',
      desc: 'Trong tổ chức quy mô lớn nhiều tầng nấc, một sai sót nhỏ ở khâu mua hàng hay thẩm định hồ sơ có thể nhân rộng thành tổn thất hàng tỷ đồng ở khâu tài chính.'
    },
    {
      num: '03',
      title: 'Hỗ trợ phân quyền & ủy quyền an toàn',
      desc: 'Nhà quản trị chỉ dám trao quyền cho cấp dưới khi có hệ thống đo lường và báo cáo phản hồi tin cậy. Kiểm soát tốt chính là nền tảng của tổ chức linh hoạt.'
    },
    {
      num: '04',
      title: 'Tối ưu chi phí & bảo vệ tài sản tổ chức',
      desc: 'Giảm tỷ lệ phế phẩm, chống lãng phí thời gian, ngăn ngừa gian lận nội bộ và đảm bảo tuân thủ chặt chẽ pháp luật, chuẩn mực ngành.'
    }
  ];

  const risks = [
    { title: 'Rủi ro tài chính & dòng tiền', stat: '60%', note: 'Doanh nghiệp nhỏ phá sản vì mất kiểm soát dòng tiền & chi phí vượt dự toán.' },
    { title: 'Rủi ro uy tín & mất khách hàng', stat: '1 → 10', note: '1 khách hàng trải nghiệm lỗi có thể chia sẻ tiêu cực tới 10+ khách tiềm năng trên mạng xã hội.' },
    { title: 'Rủi ro pháp lý & gian lận nội bộ', stat: '~5%', note: 'Theo ACFE, doanh nghiệp trung bình thất thoát ~5% doanh thu mỗi năm do gian lận thiếu kiểm soát.' }
  ];

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 1 · TẦM QUAN TRỌNG SỐNG CÒN"
        title="Vì sao Kiểm soát là “Hệ miễn dịch” của Doanh nghiệp?"
        subtitle="4 giá trị cốt lõi của công tác kiểm soát và 3 rủi ro nghiêm trọng khi tổ chức buông lỏng kiểm tra"
        dark
      />

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
        <div className="col-span-7 grid grid-cols-2 gap-4">
          {pillars.map((p) => (
            <div key={p.num} className="rounded-2xl bg-slate-900 border border-slate-700/80 p-5 flex flex-col justify-between">
              <div>
                <span className="text-xs font-extrabold text-amber-400 uppercase tracking-wider">Giá trị {p.num}</span>
                <h3 className="text-xl font-extrabold text-white mt-1 mb-2 leading-snug">{p.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="col-span-5 rounded-3xl bg-slate-900/95 border-2 border-rose-500/40 p-6 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-extrabold uppercase mb-3">
              <AlertOctagon className="w-4 h-4" /> 3 Rủi ro khi thiếu Kiểm soát
            </div>
            <div className="space-y-4">
              {risks.map((r) => (
                <div key={r.title} className="p-4 rounded-2xl bg-slate-800/90 border border-slate-700 flex items-center gap-4">
                  <div className="w-20 shrink-0 text-center">
                    <div className="text-2xl font-extrabold text-amber-400">{r.stat}</div>
                  </div>
                  <div>
                    <div className="text-base font-extrabold text-white">{r.title}</div>
                    <p className="text-xs text-slate-300 leading-relaxed mt-0.5">{r.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-sky-500/10 border border-sky-400/30 text-sm text-sky-200 flex items-center gap-2.5">
            <Lock className="w-5 h-5 text-sky-400 shrink-0" />
            <span><strong>Nguyên lý quản trị:</strong> Tin tưởng là tốt, nhưng kiểm soát dựa trên dữ liệu mới tạo nên sự bền vững!</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 07: HOẠCH ĐỊNH VS KIỂM SOÁT ====================
export function Slide07() {
  const rows = [
    { dim: 'Vai trò chính', plan: 'Định hướng tương lai, xác lập mục tiêu và chọn chiến lược.', ctrl: 'Đo lường thực tế, đối chiếu chuẩn và giữ tổ chức đi đúng hướng.' },
    { dim: 'Thời điểm trọng tâm', plan: 'Đi trước hành động (hướng tới tương lai).', ctrl: 'Xuyên suốt trước – trong – sau hành động (dựa trên dữ liệu thực).' },
    { dim: 'Sản phẩm đầu ra', plan: 'Hệ thống mục tiêu SMART, ngân sách, tiêu chuẩn KPI.', ctrl: 'Báo cáo sai lệch, nguyên nhân gốc và hành động hiệu chỉnh.' },
    { dim: 'Quan hệ phụ thuộc', plan: 'Không có Kiểm soát → Kế hoạch chỉ nằm trên giấy.', ctrl: 'Không có Hoạch định → Không có tiêu chuẩn để so sánh.' }
  ];

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 1 · MỐI QUAN HỆ CỐT LÕI"
        title="Hoạch định & Kiểm soát — “Cặp song sinh quản trị”"
        subtitle="Phân tích đối chiếu 4 chiều và cơ chế vòng phản hồi khép kín giữa hai chức năng trụ cột"
        dark
      />

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0 items-center">
        <div className="col-span-8 rounded-3xl bg-slate-900 border border-slate-700 p-5 h-full flex flex-col justify-between">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-700 text-xs uppercase">
                <th className="py-3 pr-3 text-slate-400 w-[20%]">Tiêu chí</th>
                <th className="py-3 px-3 text-sky-400 w-[40%]">Hoạch định (Planning)</th>
                <th className="py-3 pl-3 text-amber-400 w-[40%]">Kiểm soát (Controlling)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-base">
              {rows.map((r) => (
                <tr key={r.dim}>
                  <td className="py-4 pr-3 font-extrabold text-slate-200">{r.dim}</td>
                  <td className="py-4 px-3 text-slate-300 leading-relaxed">{r.plan}</td>
                  <td className="py-4 pl-3 text-slate-300 leading-relaxed">{r.ctrl}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="p-3.5 rounded-2xl bg-slate-800/90 border border-slate-700 text-sm text-sky-200">
            <strong>Ví dụ thực tế:</strong> Bộ phận Kinh doanh hoạch định KPI tháng là <strong>500 triệu</strong> &amp; tỷ lệ giao đúng hạn <strong>≥ 95%</strong>. Kiểm soát phát hiện tuần 2 mới đạt 82% đúng hạn → lập tức điều phối thêm nhân sự đóng gói để vẫn cán đích cuối tháng.
          </div>
        </div>

        <div className="col-span-4 flex flex-col items-center justify-center">
          <svg viewBox="0 0 360 360" className="w-full max-w-[330px] h-auto">
            <defs>
              <marker id="arrSky7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
              </marker>
              <marker id="arrAmber7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#FBBF24" />
              </marker>
            </defs>
            <path d="M 70 115 A 120 120 0 0 1 290 115" fill="none" stroke="#38BDF8" strokeWidth="6" markerEnd="url(#arrSky7)" />
            <path d="M 290 245 A 120 120 0 0 1 70 245" fill="none" stroke="#FBBF24" strokeWidth="6" markerEnd="url(#arrAmber7)" />
            <circle cx="180" cy="180" r="82" fill="#1E293B" stroke="#475569" strokeWidth="2.5" />
            <text x="180" y="168" textAnchor="middle" fill="#F8FAFC" fontSize="17" fontWeight="800">VÒNG KHÉP KÍN</text>
            <text x="180" y="192" textAnchor="middle" fill="#38BDF8" fontSize="13" fontWeight="700">Hoạch định → Tổ chức</text>
            <text x="180" y="212" textAnchor="middle" fill="#FBBF24" fontSize="13" fontWeight="700">Lãnh đạo → Kiểm soát</text>
            <text x="180" y="34" textAnchor="middle" fill="#38BDF8" fontSize="14" fontWeight="700">Cung cấp mục tiêu &amp; tiêu chuẩn KPI</text>
            <text x="180" y="342" textAnchor="middle" fill="#FBBF24" fontSize="14" fontWeight="700">Phản hồi dữ liệu điều chỉnh kế hoạch</text>
          </svg>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 08: 5 NGUYÊN TẮC KIỂM TRA ====================
export function Slide08() {
  const [activeIdx, setActiveIdx] = useState(0);

  const principles = [
    {
      num: '01',
      title: 'Kiểm tra có trọng điểm',
      short: 'Tập trung vào các khâu then chốt quyết định thành bại thay vì dàn trải.',
      detail: 'Nguồn lực thời gian và nhân sự có hạn nên nhà quản trị phải xác định đúng “điểm kiểm soát chiến lược” (nơi dễ phát sinh sai sót lớn hoặc ảnh hưởng mạnh nhất tới chi phí/chất lượng).',
      example: 'Hãng hàng không tập trung kiểm tra nghiêm ngặt động cơ, hệ thống phanh, áp suất cabin và sức khỏe phi công trước mỗi chuyến bay, thay vì mất giờ kiểm đếm từng chiếc khăn giấy.'
    },
    {
      num: '02',
      title: 'Kiểm tra phải khách quan',
      short: 'Đánh giá dựa trên dữ liệu định lượng và tiêu chuẩn minh bạch, không cảm tính.',
      detail: 'Loại bỏ định kiến cá nhân, sự thiên vị hay cảm xúc nhất thời. Tiêu chuẩn phải được công bố trước và đo bằng hệ thống số liệu kiểm chứng được.',
      example: 'Ngân hàng đánh giá KPI chuyên viên khách hàng dựa trên doanh số giải ngân, tỷ lệ nợ xấu NPL và điểm hài lòng khách hàng (CSAT), thay vì cảm tình của trưởng phòng.'
    },
    {
      num: '03',
      title: 'Hiệu quả kinh tế',
      short: 'Lợi ích mang lại từ công tác kiểm tra phải lớn hơn chi phí bỏ ra để thực hiện.',
      detail: 'Chi phí kiểm tra bao gồm lương kiểm soát viên, phần mềm, thời gian dừng máy và thủ tục giấy tờ. Kiểm soát quá mức sẽ làm tổ chức cồng kềnh và giảm lợi nhuận.',
      example: 'Siêu thị gắn chip chống trộm cho mỹ phẩm, rượu ngoại giá trị cao nhưng không gắn chip cho từng gói mì 4.000đ vì chi phí chip và nhân công vượt xa giá trị thất thoát.'
    },
    {
      num: '04',
      title: 'Đưa tới hành động',
      short: 'Mọi phát hiện sai lệch phải gắn liền với phương án sửa chữa cụ thể và kịp thời.',
      detail: 'Kiểm tra không phải để thu thập báo cáo cất vào tủ. Nếu phát hiện lỗi mà không có người chịu trách nhiệm khắc phục và thời hạn hoàn thành thì công tác kiểm tra trở nên vô nghĩa.',
      example: 'Khi báo cáo POS cho thấy tỷ lệ hủy đơn tăng 25% vào khung 11h30–13h00, quản lý cửa hàng lập tức điều động thêm 2 nhân sự part-time ca trưa ngay ngày hôm sau.'
    },
    {
      num: '05',
      title: 'Phù hợp thực tế tổ chức',
      short: 'Thiết kế hệ thống kiểm tra tương thích quy mô, ngành nghề và văn hóa DN.',
      detail: 'Không rập khuôn máy móc mô hình của tập đoàn lớn áp cho doanh nghiệp nhỏ. Hệ thống kiểm soát cần linh hoạt để hỗ trợ công việc chứ không bóp nghẹt sáng tạo.',
      example: 'Startup công nghệ 15 người dùng bảng Jira/OKR tinh gọn hàng tuần, trong khi ngân hàng thương mại bắt buộc phải có hệ thống kiểm toán nội bộ 3 tuyến phòng thủ chặt chẽ.'
    }
  ];

  const active = principles[activeIdx];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 1 · 5 NGUYÊN TẮC VÀNG"
        title="5 Nguyên tắc của công tác Kiểm tra hiệu quả"
        subtitle="Bấm vào từng nguyên tắc để xem phân tích chuyên sâu & ví dụ ứng dụng tại doanh nghiệp"
      />

      <div className="grid grid-cols-5 gap-4 mb-5">
        {principles.map((p, idx) => (
          <button
            key={p.num}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={`text-left rounded-2xl p-4 border-2 transition flex flex-col justify-between cursor-pointer ${
              activeIdx === idx
                ? 'bg-[#0F172A] text-white border-amber-400 shadow-xl -translate-y-1'
                : 'bg-white text-slate-800 border-slate-200 hover:border-sky-400'
            }`}
          >
            <div className={`text-2xl font-extrabold mb-2 ${activeIdx === idx ? 'text-amber-400' : 'text-sky-600'}`}>
              {p.num}
            </div>
            <h3 className="text-base font-extrabold leading-snug mb-1.5">{p.title}</h3>
            <p className={`text-xs leading-relaxed ${activeIdx === idx ? 'text-slate-300' : 'text-slate-500'}`}>
              {p.short}
            </p>
          </button>
        ))}
      </div>

      <div className="rounded-3xl bg-white border-2 border-sky-200 shadow-md p-6 grid grid-cols-12 gap-6 items-center flex-1 min-h-0">
        <div className="col-span-6 border-r border-slate-200 pr-6">
          <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600 mb-1">
            Phân tích nguyên tắc {active.num}
          </div>
          <h4 className="text-2xl font-extrabold text-slate-900 mb-2">{active.title}</h4>
          <p className="text-base text-slate-700 leading-relaxed">{active.detail}</p>
        </div>
        <div className="col-span-6">
          <div className="text-xs font-extrabold uppercase tracking-wider text-amber-600 mb-1">
            Ví dụ thực tế doanh nghiệp
          </div>
          <p className="text-base font-semibold text-slate-800 leading-relaxed bg-amber-50/70 border border-amber-200 rounded-2xl p-4">
            {active.example}
          </p>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 09: MINI-GAME #1 ====================
export function Slide09() {
  const cases = [
    {
      q: 'Công ty chi 50 triệu đồng thuê đơn vị kiểm toán độc lập chỉ để tìm ra một khoản chênh lệch văn phòng phẩm trị giá 2 triệu đồng.',
      options: ['Kiểm tra có trọng điểm', 'Hiệu quả kinh tế', 'Kiểm tra khách quan', 'Phù hợp thực tế'],
      answer: 1,
      explain: 'Vi phạm nguyên tắc Hiệu quả kinh tế: Chi phí kiểm tra (50 triệu) lớn gấp 25 lần lợi ích thu hồi (2 triệu)!'
    },
    {
      q: 'Cuối quý, trưởng phòng chấm KPI nhân viên A đạt Xuất sắc vì hay đi uống cà phê chung, dù doanh số của A thấp hơn B tới 30%.',
      options: ['Kiểm tra khách quan', 'Đưa tới hành động', 'Hiệu quả kinh tế', 'Kiểm tra có trọng điểm'],
      answer: 0,
      explain: 'Vi phạm nguyên tắc Khách quan: Đánh giá dựa trên cảm tính thân quen thay vì số liệu KPI minh bạch.'
    },
    {
      q: 'Bộ phận QC lập báo cáo dài 40 trang chỉ ra 12 lỗi nghiêm trọng của dây chuyền đóng gói, nhưng nộp xong ban quản lý cất vào tủ không chỉnh sửa gì.',
      options: ['Phù hợp thực tế', 'Hiệu quả kinh tế', 'Đưa tới hành động', 'Kiểm tra khách quan'],
      answer: 2,
      explain: 'Vi phạm nguyên tắc Đưa tới hành động: Kiểm tra chỉ có ý nghĩa khi dẫn đến biện pháp sửa chữa kịp thời.'
    }
  ];

  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);

  const cur = cases[step];
  const isCorrect = selected === cur.answer;

  const handleChoose = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === cur.answer) {
      confetti({ particleCount: 70, spread: 65, origin: { y: 0.65 } });
    }
  };

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="MINI-GAME #1 · BẮT BỆNH NGUYÊN TẮC KIỂM SOÁT"
        title={`Tình huống ${step + 1} / ${cases.length}: Đâu là nguyên tắc bị vi phạm?`}
        subtitle="Mời các đội đọc tình huống, chọn nhanh đáp án và cộng điểm trên Presenter Bar!"
        dark
      />

      <div className="flex gap-2 mb-5">
        {cases.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => { setStep(idx); setSelected(null); }}
            className={`px-4 py-1.5 rounded-full text-sm font-bold cursor-pointer transition ${
              step === idx ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Tình huống {idx + 1}
          </button>
        ))}
      </div>

      <div className="rounded-3xl bg-slate-900 border border-slate-700 p-7 mb-5 flex items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
          <Gamepad2 className="w-9 h-9" />
        </div>
        <p className="text-2xl font-bold leading-relaxed text-white">{cur.q}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-5">
        {cur.options.map((opt, idx) => {
          let cls = 'bg-slate-800/90 border-slate-700 hover:border-sky-400 text-white';
          if (selected !== null) {
            if (idx === cur.answer) cls = 'bg-emerald-500/25 border-emerald-400 text-emerald-200';
            else if (idx === selected) cls = 'bg-rose-500/25 border-rose-400 text-rose-200';
            else cls = 'bg-slate-900/60 border-slate-800 text-slate-500';
          }
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleChoose(idx)}
              className={`p-5 rounded-2xl border-2 text-left text-xl font-bold flex items-center justify-between transition cursor-pointer ${cls}`}
            >
              <span>{String.fromCharCode(65 + idx)}. {opt}</span>
              {selected !== null && idx === cur.answer && <CheckCircle2 className="w-6 h-6 text-emerald-400" />}
              {selected === idx && idx !== cur.answer && <XCircle className="w-6 h-6 text-rose-400" />}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className={`rounded-2xl p-5 flex items-center justify-between gap-4 border ${isCorrect ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-100' : 'bg-rose-500/15 border-rose-400/50 text-rose-100'}`}>
          <p className="text-lg font-medium">
            <strong>{isCorrect ? 'Chính xác! ' : 'Chưa đúng rồi! '}</strong>
            {cur.explain}
          </p>
          {step < cases.length - 1 && (
            <button
              type="button"
              onClick={() => { setStep(step + 1); setSelected(null); }}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shrink-0 cursor-pointer"
            >
              Tình huống tiếp →
            </button>
          )}
        </div>
      )}
    </div>
  );
}
