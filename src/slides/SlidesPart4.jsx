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
  Layers,
  Cpu,
  Compass
} from 'lucide-react';
import SlideHeader from '../components/SlideHeader';

// ==================== SLIDE 27 (MỚI): BẢNG ĐỐI CHIẾU 6 CÔNG CỤ QC ====================
export function Slide27() {
  const qcTable = [
    { num: '01', name: 'Phiếu kiểm soát (Check Sheet)', goal: 'Thu thập & thống kê tần suất lỗi có hệ thống.', data: 'Dữ liệu đếm (Tally) theo loại lỗi/thời điểm.', when: 'Giai đoạn đầu tiên khi cần ghi nhận số liệu tại hiện trường.' },
    { num: '02', name: 'Biểu đồ Pareto (80/20)', goal: 'Xác định 20% nguyên nhân gây ra 80% sự cố.', data: 'Tần suất lỗi xếp giảm dần + % tích lũy.', when: 'Cần chọn thứ tự ưu tiên phân bổ ngân sách xử lý lỗi.' },
    { num: '03', name: 'Biểu đồ Xương cá (Ishikawa)', goal: 'Truy tìm nguyên nhân gốc rễ theo nhóm 4M.', data: 'Dữ liệu định tính từ Brainstorming & 5 Whys.', when: 'Đã biết hậu quả/lỗi chính, cần mổ xẻ mọi nguyên nhân gây ra.' },
    { num: '04', name: 'Biểu đồ Mật độ (Histogram)', goal: 'Quan sát hình dáng phân bố & độ tập trung.', data: 'Dữ liệu liên tục chia theo khoảng (điểm, thời gian).', when: 'Đánh giá mức độ đồng đều của chất lượng sản phẩm/dịch vụ.' },
    { num: '05', name: 'Biểu đồ Kiểm soát (Control Chart)', goal: 'Giám sát quy trình ổn định theo thời gian.', data: 'Chuỗi thời gian kèm ngưỡng UCL, CL, LCL.', when: 'Phát hiện sớm biến động bất thường vượt ngưỡng kiểm soát.' },
    { num: '06', name: 'Biểu đồ Phân tán (Scatter)', goal: 'Kiểm chứng mối tương quan giữa 2 biến X – Y.', data: 'Các cặp giá trị định lượng (X, Y).', when: 'Muốn biết biến nguyên nhân X có tác động tới kết quả Y không.' }
  ];

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 5 · BẢNG TỔNG HỢP ÔN THI MAG322"
        title="Bảng Đối chiếu Chọn nhanh 6 Công cụ Kiểm tra Chất lượng (QC)"
        subtitle="Tóm tắt toàn diện mục tiêu, loại dữ liệu và thời điểm áp dụng chuẩn xác cho từng công cụ"
        dark
      />

      <div className="rounded-3xl bg-slate-900 border border-slate-700 p-5 flex-1 min-h-0 flex flex-col justify-between">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-slate-700 text-xs uppercase text-amber-400">
              <th className="py-2.5 pr-3 w-[23%]">Công cụ QC</th>
              <th className="py-2.5 px-3 w-[25%]">Mục đích chính</th>
              <th className="py-2.5 px-3 w-[24%]">Dữ liệu đầu vào</th>
              <th className="py-2.5 pl-3 w-[28%]">Khi nào nên sử dụng?</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-sm">
            {qcTable.map((r) => (
              <tr key={r.num}>
                <td className="py-3 pr-3 font-extrabold text-sky-300">{r.num}. {r.name}</td>
                <td className="py-3 px-3 text-slate-200">{r.goal}</td>
                <td className="py-3 px-3 text-slate-300">{r.data}</td>
                <td className="py-3 pl-3 text-amber-200 font-medium">{r.when}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ==================== SLIDE 28: QUAN LIÊU (SOPs) VS PHÂN QUYỀN ====================
export function Slide28() {
  const [showPoll, setShowPoll] = useState(false);

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 6 · THAY ĐỔI TRONG TRIẾT LÝ KIỂM SOÁT"
        title="Kiểm soát Quan liêu (SOPs) vs. Kiểm soát Phân quyền"
        subtitle="So sánh toàn diện hai triết lý kiểm soát tiêu biểu trong quản trị hiện đại"
        dark
      />

      <div className="grid grid-cols-2 gap-6 flex-1 min-h-0 mb-4">
        <div className="rounded-3xl bg-slate-900 border-2 border-amber-500/40 p-6 flex flex-col justify-between">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-extrabold uppercase mb-2.5">
              Bureaucratic Control
            </span>
            <h3 className="text-2xl font-extrabold text-white mb-3">Kiểm soát Quan liêu (SOPs)</h3>
            <ul className="space-y-2.5 text-base text-slate-200 leading-relaxed">
              <li>• <strong>Bối cảnh dùng:</strong> Khi giám sát trực tiếp quá tốn kém và MBO không phù hợp.</li>
              <li>• <strong>Công cụ cốt lõi:</strong> Hệ thống toàn diện các quy tắc, định mức và <strong>Quy trình vận hành tiêu chuẩn (SOPs)</strong>.</li>
              <li>• <strong>Ưu điểm:</strong> Đảm bảo tính đồng nhất, chính xác cao, giảm rủi ro vận hành &amp; pháp lý.</li>
              <li>• <strong>Hạn chế:</strong> Dễ cứng nhắc, chậm thích nghi với tình huống mới, giảm sáng tạo cá nhân.</li>
            </ul>
          </div>
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-sm text-amber-200 font-semibold">
            <strong>Ví dụ:</strong> McDonald&apos;s (đồng nhất toàn cầu), Hàng không, Quy trình giao dịch &amp; tín dụng Ngân hàng.
          </div>
        </div>

        <div className="rounded-3xl bg-slate-900 border-2 border-sky-500/40 p-6 flex flex-col justify-between">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-extrabold uppercase mb-2.5">
              Decentralized Control
            </span>
            <h3 className="text-2xl font-extrabold text-white mb-3">Kiểm soát Phân quyền (Tự chủ)</h3>
            <ul className="space-y-2.5 text-base text-slate-200 leading-relaxed">
              <li>• <strong>Bối cảnh dùng:</strong> Môi trường biến động nhanh, cần đổi mới sáng tạo &amp; nhân sự tri thức cao.</li>
              <li>• <strong>Công cụ cốt lõi:</strong> Văn hóa doanh nghiệp, giá trị cốt lõi, mục tiêu OKR và tinh thần tự kiểm soát.</li>
              <li>• <strong>Ưu điểm:</strong> Phản ứng thị trường cực nhanh, tăng cam kết, thu hút và giữ chân nhân tài Gen Z.</li>
              <li>• <strong>Hạn chế:</strong> Khó duy trì chuẩn mực đồng đều nếu tuyển dụng sai người hoặc thiếu minh bạch dữ liệu.</li>
            </ul>
          </div>
          <div className="p-3.5 rounded-2xl bg-sky-500/10 border border-sky-400/30 text-sm text-sky-200 font-semibold">
            <strong>Ví dụ:</strong> Netflix (văn hóa &ldquo;Freedom &amp; Responsibility&rdquo;), Spotify, các công ty công nghệ &amp; sáng tạo.
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-slate-800/90 border border-slate-700 p-4 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <HelpCircle className="w-6 h-6 text-amber-400 shrink-0" />
          <div className="text-base">
            <strong className="text-amber-300">Hỏi nhanh Gen Z:</strong> Mới đi làm, bạn chọn môi trường SOPs rõ ràng hay phân quyền tự chủ?
            {showPoll && (
              <span className="ml-2 text-sky-300 font-bold">
                → Doanh nghiệp xuất sắc kết hợp cả hai: SOPs chặt cho khâu tài chính/an toàn &amp; Phân quyền linh hoạt cho khâu sáng tạo!
              </span>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowPoll((v) => !v)}
          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shrink-0 cursor-pointer"
        >
          {showPoll ? 'Ẩn gợi ý' : 'Góc nhìn chuyên gia'}
        </button>
      </div>
    </div>
  );
}

// ==================== SLIDE 29 (MỚI): BALANCED SCORECARD (BSC) & AI ====================
export function Slide29() {
  const bsc = [
    { title: '1. Khía cạnh Tài chính', q: 'Cổ đông nhìn nhận ta thế nào?', kpis: 'Doanh thu, Biên lợi nhuận ròng, ROE, Dòng tiền tự do (FCF).' },
    { title: '2. Khía cạnh Khách hàng', q: 'Khách hàng đánh giá ta ra sao?', kpis: 'Thị phần, Tỷ lệ giữ chân khách hàng, Điểm hài lòng CSAT / NPS.' },
    { title: '3. Quy trình Nội bộ', q: 'Ta cần xuất sắc ở khâu nào?', kpis: 'Thời gian giao hàng, Tỷ lệ lỗi sản phẩm, Hiệu suất xử lý hồ sơ.' },
    { title: '4. Học hỏi & Phát triển', q: 'Ta duy trì năng lực đổi mới ra sao?', kpis: 'Giờ đào tạo/nhân viên, Tỷ lệ gắn kết (eNPS), Số sáng kiến cải tiến.' }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 6 · KIỂM SOÁT HIỆN ĐẠI & CHUYỂN ĐỔI SỐ"
        title="Thẻ điểm Cân bằng (Balanced Scorecard) & Kiểm soát bằng AI"
        subtitle="Vượt qua giới hạn chỉ đo lường tài chính bằng hệ thống kiểm soát chiến lược đa chiều thời gian thực"
      />

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
        <div className="col-span-7 grid grid-cols-2 gap-4">
          {bsc.map((b) => (
            <div key={b.title} className="rounded-3xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-sky-700 font-extrabold text-lg mb-1">
                  <Compass className="w-5 h-5 shrink-0" /> {b.title}
                </div>
                <p className="text-xs font-bold text-amber-600 italic mb-2">{b.q}</p>
                <p className="text-sm text-slate-700 leading-relaxed"><strong>KPI tiêu biểu:</strong> {b.kpis}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="col-span-5 rounded-3xl bg-[#0F172A] text-white p-6 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-extrabold uppercase mb-3">
              <Cpu className="w-4 h-4" /> Kiểm soát Kỷ nguyên 4.0
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-3">Từ báo cáo giấy sang Real-time Control</h3>
            <ul className="space-y-3 text-sm text-slate-200 leading-relaxed">
              <li className="p-3 rounded-xl bg-slate-900 border border-slate-700">
                <strong className="text-amber-300">ERP &amp; BI Dashboard:</strong> Giám đốc xem ngay doanh thu, tồn kho, công nợ từng chi nhánh theo từng phút thay vì chờ cuối tháng.
              </li>
              <li className="p-3 rounded-xl bg-slate-900 border border-slate-700">
                <strong className="text-sky-300">AI Dự báo sai lệch (Predictive Control):</strong> Trí tuệ nhân tạo tự phát hiện bất thường giao dịch ngân hàng hoặc cảnh báo máy sắp hỏng trước khi dừng dây chuyền.
              </li>
              <li className="p-3 rounded-xl bg-slate-900 border border-slate-700">
                <strong className="text-emerald-300">Cảm biến IoT:</strong> Tự động kiểm soát nhiệt độ kho lạnh thực phẩm/dược phẩm 24/7.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 30: CASE STUDY TỔNG HỢP ====================
export function Slide30() {
  const [openStep, setOpenStep] = useState(0);

  const layers = [
    {
      step: 'STEP 1 · DÙNG CÔNG CỤ QC NÀO?',
      title: 'Thu thập dữ liệu & Truy tìm nguyên nhân gốc',
      detail: 'Dùng Phiếu kiểm soát (Check Sheet) ghi nhận 100% đơn hoàn trong 2 tuần → Vẽ Biểu đồ Pareto thấy 2 lỗi lớn nhất (giao nguội + đóng sai món) chiếm 78% → Dùng Xương cá Ishikawa 4M truy ra nguyên nhân gốc do thiếu bước kiểm đơn & bao bì giữ nhiệt kém.'
    },
    {
      step: 'STEP 2 · ÁP DỤNG LOẠI KIỂM SOÁT NÀO?',
      title: 'Kết hợp 3 tầng Ngăn ngừa – Đồng thời – Tài chính',
      detail: 'Ngăn ngừa: chuẩn hóa SOPs đóng gói 3 bước & đổi sang túi giữ nhiệt. Đồng thời: giám sát thời gian ra món trên màn hình POS (Control Chart UCL = 15p). Tài chính: kiểm soát Điểm hòa vốn & tỷ lệ COGS từng chi nhánh theo tuần.'
    },
    {
      step: 'STEP 3 · XỬ LÝ SAU KIỂM TRA & KPI MỚI?',
      title: 'Đào tạo, Khen thưởng & Kỷ luật công bằng',
      detail: 'Không phạt vội lần đầu → Đào tạo lại quy trình đóng gói ca cao điểm; thưởng nóng cho ca có tỷ lệ hoàn đơn < 1%; chỉ cảnh cáo nếu cố tình bỏ qua SOPs nhiều lần. Kết quả sau 30 ngày: đơn hoàn giảm từ 12% xuống 1,8%, lợi nhuận phục hồi +18%!'
    }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 6 · CASE STUDY TỔNG HỢP THỰC CHIẾN"
        title="Giải cứu chuỗi F&B Việt Nam sụt giảm lợi nhuận"
        subtitle="Bấm mở lần lượt 3 lớp giải quyết để vận dụng trọn vẹn quy trình, loại hình và 6 công cụ QC"
      />

      <div className="rounded-3xl bg-[#0F172A] text-white p-5 mb-5 flex items-center gap-5 shrink-0">
        <div className="w-14 h-14 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
          <Building className="w-8 h-8" />
        </div>
        <div className="text-base leading-relaxed">
          <strong className="text-amber-400">Đề bài thực chiến:</strong> Chuỗi trà sữa &amp; bánh ngọt 8 chi nhánh tại TP.HCM
          có doanh thu online tăng 20%, nhưng <strong>lợi nhuận ròng giảm 15%</strong>, <strong>chi phí nguyên liệu tăng từ 31% lên 39%</strong> và{' '}
          <strong>tỷ lệ đơn hoàn trên app vọt lên 12%</strong>. Là Giám đốc Vận hành, bạn xử lý từng bước ra sao?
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
                <h3 className="text-xl font-extrabold text-slate-900 mb-2.5">{l.title}</h3>
                {isOpen ? (
                  <p className="text-sm text-slate-700 leading-relaxed">{l.detail}</p>
                ) : (
                  <p className="text-sm text-slate-500 italic">Bấm để mở lớp giải pháp này...</p>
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

// ==================== SLIDE 31: MINI-GAME TỔNG KẾT #3 ====================
export function Slide31() {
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
      q: 'Thẻ điểm cân bằng (Balanced Scorecard — BSC) đo lường hiệu suất tổ chức trên mấy khía cạnh?',
      options: [
        '4 khía cạnh: Tài chính, Khách hàng, Quy trình nội bộ, Học hỏi & Phát triển',
        'Chỉ 1 khía cạnh duy nhất là Lợi nhuận ròng',
        '2 khía cạnh: Doanh thu và Chi phí cố định',
        '3 khía cạnh: Sản xuất, Bán hàng và Giao vận'
      ],
      ans: 0,
      exp: 'Balanced Scorecard cân bằng 4 khía cạnh: Tài chính, Khách hàng, Quy trình nội bộ, Học hỏi & Phát triển.'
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
      setSelected(-1);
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
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-9 pb-14 flex flex-col">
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
              ? 'Xuất sắc! Bạn đã nắm vững toàn bộ hệ thống kiểm soát, 6 công cụ QC và BSC của Chương 8.'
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
          <div className="flex items-center justify-between mb-3">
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

          <div className="rounded-3xl bg-slate-900 border border-slate-700 p-6 mb-4">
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

          <div className="min-h-[64px] flex items-center justify-between gap-4 rounded-2xl bg-slate-900/90 border border-slate-700 px-5 py-3">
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

// ==================== SLIDE 32: TỔNG KẾT & Q&A ====================
export function Slide32({ onRestart }) {
  const [qaOpen, setQaOpen] = useState(false);

  const pillars = [
    { num: '01', title: 'Bản chất & 5 Nguyên tắc', desc: 'Đo lường – So sánh – Điều chỉnh; Trọng điểm, Khách quan, Kinh tế, Hành động, Phù hợp.' },
    { num: '02', title: '4 Lĩnh vực & Ngân hàng', desc: 'Sản xuất, Marketing, Nhân sự, Tài chính & 4 chốt chặn Ngân hàng (NPL, CAR, KYC/AML, AI).' },
    { num: '03', title: 'Loại hình & Tài chính', desc: 'Ngăn ngừa, Đồng thời, Phản hồi; 3 Báo cáo, Công thức 4 Tỷ số & Điểm hòa vốn BEP.' },
    { num: '04', title: 'Tiêu chuẩn & Quy trình', desc: '5 nhóm & 10 đặc điểm hiệu quả, Quy trình 4 bước, Vòng 8 bước & Hóa giải kháng cự.' },
    { num: '05', title: '6 Công cụ QC', desc: 'Check Sheet, Pareto 80/20, Ishikawa 4M, Histogram, Control Chart UCL/LCL & Scatter.' },
    { num: '06', title: 'Triết lý & Kỷ nguyên Số', desc: 'Cân bằng SOPs chuẩn hóa với Phân quyền tự chủ, Balanced Scorecard (BSC) & AI/ERP.' }
  ];

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-9 pb-14 flex flex-col relative">
      <SlideHeader
        badge="TỔNG KẾT CHƯƠNG 8 · 32 SLIDES · Q&A"
        title="6 Trụ cột Kiến thức Chức năng Kiểm soát (MAG322)"
        subtitle="“Kiểm soát tốt không phải để bắt lỗi, mà để giữ tổ chức đi đúng quỹ đạo và cải tiến không ngừng.”"
        dark
      />

      <div className="grid grid-cols-3 gap-4 mb-5 flex-1 min-h-0">
        {pillars.map((p) => (
          <div key={p.num} className="rounded-2xl bg-slate-900 border border-slate-700/80 p-5 flex flex-col justify-center">
            <span className="text-xs font-extrabold text-amber-400 uppercase mb-1">Trụ cột {p.num}</span>
            <h3 className="text-xl font-extrabold text-white mb-1.5">{p.title}</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-gradient-to-r from-sky-900/70 via-slate-900 to-amber-900/40 border border-slate-700 p-5 flex items-center justify-between gap-6 shrink-0">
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
              Mời các bạn đặt câu hỏi về <strong>Chức năng Kiểm soát</strong>, <strong>6 Công cụ QC</strong>, <strong>Tỷ số Tài chính</strong> hoặc chia sẻ trải nghiệm thực tế!
            </p>
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 font-bold text-base">
              Gợi ý: Dùng Bảng điểm &amp; Đồng hồ ở góc trên phải để cộng điểm cho các câu hỏi hay!
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
