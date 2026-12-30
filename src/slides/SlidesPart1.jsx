import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  Eye,
  Flame,
  Gamepad2,
  HelpCircle,
  Layers,
  RefreshCw,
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
        <div className="col-span-7 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-sm font-bold w-fit">
            <Sparkles className="w-4 h-4" />
            QUẢN TRỊ HỌC (MAG322) · ĐẠI HỌC NGÂN HÀNG TP.HCM (HUB)
          </div>

          <h1 className="text-[62px] font-extrabold leading-[1.08] tracking-tight">
            CHƯƠNG 8:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-sky-400">
              CHỨC NĂNG KIỂM SOÁT
            </span>
          </h1>

          <p className="text-2xl font-semibold text-sky-300 tracking-wide">
            CONTROLLING — Từ thực tiễn doanh nghiệp đến hệ thống quản trị chuẩn mực
          </p>

          <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
            Khám phá cách các doanh nghiệp lớn như Vinamilk, Highlands, McDonald&apos;s và Netflix đo lường kết quả,
            phát hiện sai lệch và cải tiến liên tục qua 6 chặng tương tác trực quan.
          </p>

          <div className="flex items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-extrabold text-lg shadow-xl shadow-amber-500/25 transition transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Bắt đầu hành trình</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <div className="px-4 py-3 rounded-2xl bg-slate-800/80 border border-slate-700 text-sm text-slate-300 font-semibold">
              25 Slides · 3 Mini-games · Biểu đồ tương tác
            </div>
          </div>
        </div>

        <div className="col-span-5">
          <div className="rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-900 relative">
            <SafeImage
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80"
              alt="Bảng điều khiển phân tích dữ liệu quản trị"
              className="w-full h-[380px] object-cover opacity-90"
              fallbackTitle="Dashboard Kiểm soát Doanh nghiệp"
            />
            <div className="p-5 bg-slate-900/95 border-t border-slate-800 grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="text-2xl font-extrabold text-amber-400">06</div>
                <div className="text-xs text-slate-400 font-semibold">Chặng kiến thức</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-sky-400">06</div>
                <div className="text-xs text-slate-400 font-semibold">Công cụ QC thật</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-emerald-400">03</div>
                <div className="text-xs text-slate-400 font-semibold">Mini-game trực tiếp</div>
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
  const [votes, setVotes] = useState([2, 3, 4, 1]);
  const [showInsight, setShowInsight] = useState(false);

  const options = [
    { key: 'A', label: 'Giảm giá sốc 50% ngay lập tức để kéo khách quay lại', color: 'bg-rose-500' },
    { key: 'B', label: 'Họp mắng nhân viên bán hàng vì thiếu nhiệt tình', color: 'bg-amber-500' },
    { key: 'C', label: 'Mở sổ sách, kiểm tra doanh số từng món, tồn kho & phản hồi khách', color: 'bg-sky-500' },
    { key: 'D', label: 'Đóng cửa đổi sang bán cà phê muối theo trend', color: 'bg-violet-500' }
  ];

  const totalVotes = votes.reduce((a, b) => a + b, 0);

  const addVote = (idx) => {
    setVotes((prev) => prev.map((v, i) => (i === idx ? v + 1 : v)));
  };

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="KHỞI ĐỘNG ĐỐI ĐÁP · ICE-BREAKER POLL"
        title="Quán trà sữa của bạn bất ngờ giảm 30% doanh thu!"
        subtitle="Mời cả lớp giơ tay bình chọn — Bấm trực tiếp vào từng phương án để cộng phiếu ngay trên màn hình"
      />

      <div className="grid grid-cols-12 gap-8 flex-1 min-h-0">
        <div className="col-span-5 flex flex-col gap-4">
          <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-md bg-white flex-1 flex flex-col">
            <SafeImage
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80"
              alt="Quán trà sữa và cà phê"
              className="w-full h-56 object-cover"
              fallbackTitle="Tình huống thực tế: Cửa hàng F&B"
            />
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-rose-600 font-bold text-sm mb-2">
                  <TrendingDown className="w-4 h-4" /> BỐI CẢNH TÌNH HUỐNG
                </div>
                <p className="text-lg font-semibold text-slate-800 leading-relaxed">
                  Bạn vừa mở quán trà sữa gần trường HUB. Hai tháng đầu rất đông, nhưng tháng thứ 3 doanh thu đột ngột
                  <span className="text-rose-600 font-extrabold"> giảm 30%</span>. Bạn sẽ làm gì đầu tiên?
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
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

        <div className="col-span-7 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3.5">
            {options.map((opt, idx) => {
              const pct = totalVotes > 0 ? Math.round((votes[idx] / totalVotes) * 100) : 0;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => addVote(idx)}
                  className="w-full text-left bg-white hover:bg-sky-50/70 border border-slate-200 hover:border-sky-400 rounded-2xl p-4 shadow-sm transition cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-3">
                      <span className={`w-9 h-9 rounded-xl ${opt.color} text-white font-extrabold flex items-center justify-center shrink-0`}>
                        {opt.key}
                      </span>
                      <span className="text-lg font-bold text-slate-800">{opt.label}</span>
                    </div>
                    <span className="text-lg font-extrabold text-slate-900 shrink-0 tabular-nums">
                      {votes[idx]} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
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

          <div className="rounded-2xl bg-[#0F172A] text-white p-5 flex items-center justify-between gap-4">
            {showInsight ? (
              <p className="text-base leading-relaxed">
                <strong className="text-amber-400">Chìa khóa phương án C:</strong> Trước khi hành động cảm tính, nhà quản trị
                phải <strong className="text-sky-300">đo lường dữ liệu, so sánh với kế hoạch và tìm đúng nguyên nhân sai lệch</strong> — đó chính là <strong className="text-amber-300">Chức năng Kiểm soát!</strong>
              </p>
            ) : (
              <p className="text-base text-slate-300 font-medium">
                Bấm vào các phương án phía trên để bình chọn live, sau đó bấm nút bên phải để chốt bài học dẫn nhập.
              </p>
            )}
            <button
              type="button"
              onClick={() => setShowInsight((v) => !v)}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shrink-0 cursor-pointer"
            >
              {showInsight ? 'Ẩn gợi ý' : 'Chốt dẫn nhập'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 03: AGENDA 6 CHẶNG ====================
export function Slide03({ onJump }) {
  const parts = [
    { num: '01', slideIdx: 3, title: 'Khái niệm, Vai trò & 5 Nguyên tắc', desc: 'Case thất bại, định nghĩa chuẩn, cặp song sinh Hoạch định–Kiểm soát & Mini-game #1', color: 'from-amber-500 to-orange-500' },
    { num: '02', slideIdx: 8, title: 'Nội dung Kiểm tra 4 Lĩnh vực', desc: 'Dashboard kiểm tra Sản xuất, Marketing, Quản trị Nhân sự & Tài chính – Kế toán', color: 'from-sky-500 to-blue-600' },
    { num: '03', slideIdx: 9, title: 'Các Loại hình Kiểm soát & Tài chính', desc: 'Ngăn ngừa – Đồng thời – Phản hồi, 4 Tỷ số, Mô phỏng Điểm hòa vốn & Mini-game #2', color: 'from-emerald-500 to-teal-600' },
    { num: '04', slideIdx: 14, title: 'Quy trình & Xử lý sau Kiểm tra', desc: 'Quy trình 4 bước, Vòng phản hồi 8 bước & Cây quyết định khen thưởng / kỷ luật', color: 'from-violet-500 to-purple-600' },
    { num: '05', slideIdx: 17, title: '6 Công cụ Kiểm tra Chất lượng (QC)', desc: 'Check Sheet, Pareto 80/20, Ishikawa, Histogram, Control Chart & Scatter Diagram', color: 'from-rose-500 to-pink-600' },
    { num: '06', slideIdx: 21, title: 'Triết lý Kiểm soát, Case & Tổng kết', desc: 'Quan liêu (SOPs) vs Phân quyền, Case Study thực chiến & Mini-game Tổng kết #3', color: 'from-amber-400 to-yellow-500' }
  ];

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="BẢN ĐỒ 6 CHẶNG KHÁM PHÁ · AGENDA"
        title="Lộ trình chinh phục Chương 8: Chức năng Kiểm soát"
        subtitle="Bấm trực tiếp vào bất kỳ chặng nào để nhảy nhanh đến phần tương ứng"
        dark
      />

      <div className="grid grid-cols-3 gap-6 flex-1 min-h-0">
        {parts.map((p) => (
          <button
            key={p.num}
            type="button"
            onClick={() => onJump(p.slideIdx)}
            className="group text-left rounded-3xl bg-slate-900/90 border border-slate-700/80 hover:border-amber-400 p-6 flex flex-col justify-between transition hover:-translate-y-1 shadow-xl cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3.5 py-1.5 rounded-xl bg-gradient-to-r ${p.color} text-slate-950 font-extrabold text-sm`}>
                  CHẶNG {p.num}
                </span>
                <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-1 transition" />
              </div>
              <h3 className="text-2xl font-extrabold text-white mb-2.5 leading-snug">{p.title}</h3>
              <p className="text-base text-slate-300 leading-relaxed">{p.desc}</p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-800 text-xs font-bold text-sky-400 uppercase tracking-wider">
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
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 1 · CASE THỰC TẾ MỞ MÀN"
        title="Khi doanh nghiệp trả giá đắt vì thiếu Kiểm soát"
        subtitle="Từ sự cố công nghệ toàn cầu đến bài toán thất thoát hằng ngày tại chuỗi F&B"
      />

      <div className="grid grid-cols-2 gap-7 flex-1 min-h-0">
        <div className="rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <SafeImage
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80"
            alt="Dây chuyền sản xuất kiểm định chất lượng"
            className="w-full h-48 object-cover"
            fallbackTitle="Sự cố kiểm định chất lượng sản phẩm"
          />
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-rose-600 bg-rose-50 px-3 py-1 rounded-full mb-2">
                <Flame className="w-3.5 h-3.5" /> Case Toàn cầu · Samsung Galaxy Note 7
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 mb-2">Thiệt hại hơn 5 tỷ USD vì bỏ qua kiểm định pin</h3>
              <p className="text-base text-slate-600 leading-relaxed">
                Áp lực ra mắt sớm hơn đối thủ khiến quy trình kiểm tra độ an toàn pin bị rút ngắn. Kết quả: phải thu hồi
                2,5 triệu máy toàn cầu và ảnh hưởng nghiêm trọng uy tín thương hiệu.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 flex-1 flex flex-col justify-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-amber-700 bg-amber-50 px-3 py-1 rounded-full w-fit mb-3">
              <ShieldAlert className="w-3.5 h-3.5" /> Case Việt Nam · Chuỗi F&amp;B bán chạy nhưng vẫn lỗ
            </span>
            <h3 className="text-2xl font-extrabold text-slate-900 mb-2">Quán luôn kín bàn nhưng cuối tháng âm tiền?</h3>
            <ul className="space-y-2 text-base text-slate-700">
              <li>• Pha chế không cân định lượng → thất thoát 15–20% nguyên liệu mỗi ngày.</li>
              <li>• Không đối chiếu hóa đơn POS với tồn kho cuối ca → gian lận thu ngân không bị phát hiện.</li>
            </ul>
          </div>

          <div className="rounded-3xl bg-[#0F172A] text-white p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-amber-400 font-extrabold text-lg">
                <HelpCircle className="w-6 h-6 shrink-0" />
                <span>Câu hỏi đối đáp: Kế hoạch rất đẹp, nhân viên rất chăm, vậy lỗ hổng nằm ở đâu?</span>
              </div>
              <button
                type="button"
                onClick={() => setRevealed((v) => !v)}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shrink-0 cursor-pointer"
              >
                {revealed ? 'Ẩn gợi ý' : 'Lật đáp án'}
              </button>
            </div>
            {revealed && (
              <div className="pt-3 border-t border-slate-700 text-sky-200 text-base leading-relaxed">
                <strong>Lỗ hổng nằm ở thiếu cơ chế đo lường &amp; kiểm soát định kỳ!</strong> Khi không có tiêu chuẩn định lượng
                và không đối chiếu thực tế, sai lệch nhỏ tích tụ mỗi ngày sẽ phá hủy toàn bộ lợi nhuận và thương hiệu.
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
  const [flipped, setFlipped] = useState([true, false, false, false]);

  const goals = [
    { num: '01', title: 'Phát hiện sai lệch', detail: 'Nhận diện sớm sự chênh lệch giữa kết quả thực tế với kế hoạch/tiêu chuẩn đề ra.', color: 'border-sky-400 bg-sky-50' },
    { num: '02', title: 'Khắc phục kịp thời', detail: 'Tìm đúng nguyên nhân gốc rễ và can thiệp ngay trước khi tổn thất lan rộng.', color: 'border-amber-400 bg-amber-50' },
    { num: '03', title: 'Giảm thiểu sai lệch', detail: 'Chuẩn hóa quy trình để thu hẹp biên độ lỗi lặp lại trong các chu kỳ vận hành sau.', color: 'border-emerald-400 bg-emerald-50' },
    { num: '04', title: 'Sửa chữa đạt mục tiêu', detail: 'Đưa toàn bộ nguồn lực và hoạt động của tổ chức quay lại đúng quỹ đạo chiến lược.', color: 'border-violet-400 bg-violet-50' }
  ];

  const toggleFlip = (idx) => {
    setFlipped((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 1 · ĐỊNH NGHĨA & MỤC TIÊU CỐT LÕI"
        title="Kiểm soát (Controlling) là gì?"
        subtitle="Bấm vào 4 thẻ mục tiêu bên dưới để lật xem diễn giải chi tiết"
      />

      <div className="rounded-3xl bg-[#0F172A] text-white p-7 mb-6 shadow-lg flex items-center gap-6">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center shrink-0">
          <Target className="w-9 h-9 text-amber-400" />
        </div>
        <div>
          <div className="text-xs font-extrabold uppercase tracking-wider text-amber-400 mb-1">Định nghĩa chuẩn MAG322</div>
          <p className="text-xl leading-relaxed font-medium text-slate-100">
            <strong className="text-white">Kiểm tra / Kiểm soát</strong> là quá trình{' '}
            <span className="text-sky-300 font-bold">đo lường kết quả thực tế</span> và{' '}
            <span className="text-sky-300 font-bold">so sánh với những tiêu chuẩn</span> nhằm{' '}
            <span className="text-amber-300 font-bold">phát hiện sai lệch &amp; nguyên nhân</span>, trên cơ sở đó đưa ra{' '}
            <span className="text-emerald-300 font-bold">biện pháp điều chỉnh kịp thời</span> để đảm bảo tổ chức đạt được mục tiêu.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-5 flex-1 min-h-0">
        {goals.map((g, idx) => (
          <button
            key={g.num}
            type="button"
            onClick={() => toggleFlip(idx)}
            className={`text-left rounded-3xl p-6 border-2 transition flex flex-col justify-between shadow-sm cursor-pointer ${
              flipped[idx] ? g.color : 'bg-white border-slate-200 hover:border-sky-300'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-extrabold text-slate-900">{g.num}</span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/80 text-slate-600 border border-slate-200">
                  {flipped[idx] ? 'Đang mở' : 'Bấm lật'}
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 mb-3">{g.title}</h3>
              {flipped[idx] ? (
                <p className="text-base text-slate-700 leading-relaxed">{g.detail}</p>
              ) : (
                <p className="text-sm text-slate-400 italic">Nhấn vào thẻ để xem giải thích chi tiết...</p>
              )}
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 pt-3 border-t border-slate-200/70">
              Trọng điểm #{idx + 1}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ==================== SLIDE 06: HOẠCH ĐỊNH VS KIỂM SOÁT ====================
export function Slide06() {
  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 1 · MỐI QUAN HỆ CỐT LÕI"
        title="Hoạch định & Kiểm soát — “Cặp song sinh quản trị”"
        subtitle="Không có Hoạch định thì không có chuẩn để đo; không có Kiểm soát thì kế hoạch chỉ nằm trên giấy"
        dark
      />

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0 items-stretch">
        <div className="col-span-4 rounded-3xl bg-slate-900 border border-sky-500/40 p-7 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-extrabold mb-4">
              <Compass className="w-4 h-4" /> CHỨC NĂNG ĐẦU TIÊN
            </div>
            <h3 className="text-3xl font-extrabold text-white mb-4">Hoạch định (Planning)</h3>
            <ul className="space-y-3 text-base text-slate-300">
              <li className="flex gap-2.5"><CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" /> Xác định mục tiêu &amp; tầm nhìn tương lai.</li>
              <li className="flex gap-2.5"><CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" /> Thiết lập hệ thống tiêu chuẩn KPI đo lường.</li>
              <li className="flex gap-2.5"><CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" /> Phân bổ ngân sách và nguồn lực ban đầu.</li>
            </ul>
          </div>
          <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-500/30 text-sm text-sky-200 font-semibold">
            Ví dụ: Đặt KPI doanh số tháng 500 triệu, tỷ lệ đơn giao đúng hạn ≥ 95%.
          </div>
        </div>

        <div className="col-span-4 flex flex-col items-center justify-center">
          <svg viewBox="0 0 360 360" className="w-full max-w-[330px] h-auto">
            <defs>
              <marker id="arrSky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
              </marker>
              <marker id="arrAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#FBBF24" />
              </marker>
            </defs>
            <path d="M 70 115 A 120 120 0 0 1 290 115" fill="none" stroke="#38BDF8" strokeWidth="6" markerEnd="url(#arrSky)" />
            <path d="M 290 245 A 120 120 0 0 1 70 245" fill="none" stroke="#FBBF24" strokeWidth="6" markerEnd="url(#arrAmber)" />
            <circle cx="180" cy="180" r="76" fill="#1E293B" stroke="#475569" strokeWidth="2" />
            <text x="180" y="172" textAnchor="middle" fill="#F8FAFC" fontSize="18" fontWeight="800">VÒNG KHÉP KÍN</text>
            <text x="180" y="198" textAnchor="middle" fill="#94A3B8" fontSize="14" fontWeight="600">Tổ chức &amp; Lãnh đạo</text>
            <text x="180" y="34" textAnchor="middle" fill="#38BDF8" fontSize="15" fontWeight="700">Cung cấp mục tiêu &amp; tiêu chuẩn</text>
            <text x="180" y="342" textAnchor="middle" fill="#FBBF24" fontSize="15" fontWeight="700">Phản hồi dữ liệu điều chỉnh kế hoạch</text>
          </svg>
        </div>

        <div className="col-span-4 rounded-3xl bg-slate-900 border border-amber-500/40 p-7 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-extrabold mb-4">
              <ShieldCheck className="w-4 h-4" /> CHỨC NĂNG KHÉP VÒNG
            </div>
            <h3 className="text-3xl font-extrabold text-white mb-4">Kiểm soát (Controlling)</h3>
            <ul className="space-y-3 text-base text-slate-300">
              <li className="flex gap-2.5"><CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" /> Đo lường kết quả thực hiện thực tế.</li>
              <li className="flex gap-2.5"><CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" /> Đối chiếu thực tế với chuẩn đã hoạch định.</li>
              <li className="flex gap-2.5"><CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" /> Điều chỉnh hành động hoặc sửa lại kế hoạch.</li>
            </ul>
          </div>
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-sm text-amber-200 font-semibold">
            Ví dụ: Phát hiện tỷ lệ giao đúng hạn chỉ đạt 82% → tối ưu khâu đóng gói ngay trong tuần.
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 07: 5 NGUYÊN TẮC KIỂM TRA ====================
export function Slide07() {
  const [activeIdx, setActiveIdx] = useState(0);

  const principles = [
    {
      num: '01',
      title: 'Kiểm tra có trọng điểm',
      short: 'Tập trung vào khâu then chốt, không kiểm tra dàn trải mọi chi tiết nhỏ.',
      example: 'Hãng hàng không ưu tiên kiểm tra tuyệt đối động cơ, áp suất và hệ thống phanh trước mỗi chuyến bay thay vì đếm từng chiếc khăn giấy.'
    },
    {
      num: '02',
      title: 'Kiểm tra phải khách quan',
      short: 'Dựa trên dữ liệu, tiêu chuẩn rõ ràng, tránh cảm tính hay thiên vị cá nhân.',
      example: 'Ngân hàng đánh giá KPI nhân viên tín dụng bằng doanh số giải ngân và tỷ lệ nợ xấu thực tế thay vì dựa vào cảm tình của trưởng phòng.'
    },
    {
      num: '03',
      title: 'Hiệu quả kinh tế',
      short: 'Chi phí bỏ ra cho công tác kiểm tra phải nhỏ hơn lợi ích nó mang lại.',
      example: 'Siêu thị gắn chip chống trộm cho mỹ phẩm, rượu đắt tiền nhưng không gắn chip cho từng gói mì gói 4.000đ.'
    },
    {
      num: '04',
      title: 'Đưa tới hành động',
      short: 'Phát hiện sai sót phải kèm giải pháp khắc phục cụ thể, không viết báo cáo rồi cất tủ.',
      example: 'Sau khi kiểm tra thấy tỷ lệ hủy đơn cao vào khung 12h trưa, quản lý điều động thêm 2 nhân viên part-time hỗ trợ ca trưa ngay hôm sau.'
    },
    {
      num: '05',
      title: 'Phù hợp thực tế tổ chức',
      short: 'Hệ thống kiểm soát phải tương thích với quy mô, văn hóa và đặc thù ngành nghề.',
      example: 'Startup 10 người dùng bảng Trello/OKR tinh gọn thay vì áp đặt bộ quy trình kiểm toán 500 trang như tập đoàn đa quốc gia.'
    }
  ];

  const active = principles[activeIdx];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 1 · 5 NGUYÊN TẮC VÀNG"
        title="5 Nguyên tắc của công tác Kiểm tra hiệu quả"
        subtitle="Bấm vào từng nguyên tắc bên dưới để xem ví dụ thực tiễn doanh nghiệp"
      />

      <div className="grid grid-cols-5 gap-4 mb-6">
        {principles.map((p, idx) => (
          <button
            key={p.num}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={`text-left rounded-2xl p-5 border-2 transition flex flex-col justify-between cursor-pointer ${
              activeIdx === idx
                ? 'bg-[#0F172A] text-white border-amber-400 shadow-xl -translate-y-1'
                : 'bg-white text-slate-800 border-slate-200 hover:border-sky-400'
            }`}
          >
            <div className={`text-3xl font-extrabold mb-3 ${activeIdx === idx ? 'text-amber-400' : 'text-sky-600'}`}>
              {p.num}
            </div>
            <h3 className="text-lg font-extrabold leading-snug mb-2">{p.title}</h3>
            <p className={`text-sm leading-relaxed ${activeIdx === idx ? 'text-slate-300' : 'text-slate-500'}`}>
              {p.short}
            </p>
          </button>
        ))}
      </div>

      <div className="rounded-3xl bg-white border-2 border-sky-200 shadow-md p-7 flex items-center gap-6 flex-1 min-h-0">
        <div className="w-20 h-20 rounded-2xl bg-sky-100 text-sky-700 font-extrabold text-3xl flex items-center justify-center shrink-0">
          {active.num}
        </div>
        <div>
          <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600 mb-1">
            Ví dụ doanh nghiệp · Nguyên tắc {active.num}
          </div>
          <h4 className="text-2xl font-extrabold text-slate-900 mb-2">{active.title}</h4>
          <p className="text-xl text-slate-700 leading-relaxed">{active.example}</p>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 08: MINI-GAME #1 ====================
export function Slide08() {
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
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-10 pb-14 flex flex-col">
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

      <div className="rounded-3xl bg-slate-900 border border-slate-700 p-8 mb-6 flex items-center gap-5">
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
