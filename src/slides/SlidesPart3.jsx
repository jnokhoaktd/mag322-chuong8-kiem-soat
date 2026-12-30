import React, { useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ReferenceDot,
  Legend
} from 'recharts';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ClipboardList,
  HelpCircle,
  Search,
  Wrench
} from 'lucide-react';
import SlideHeader from '../components/SlideHeader';

// ==================== SLIDE 15: QUY TRÌNH KIỂM SOÁT 4 BƯỚC ====================
export function Slide15() {
  const [active, setActive] = useState(0);

  const steps = [
    {
      num: '01',
      title: 'Thiết lập tiêu chuẩn kiểm soát',
      desc: 'Cụ thể hóa mục tiêu thành chuẩn đo lường rõ ràng về số lượng, chất lượng, thời gian, chi phí.',
      caseNote: 'Case KPI cửa hàng: Đặt chuẩn doanh số tháng 500 triệu đ, tỷ lệ khách quay lại ≥ 40%.'
    },
    {
      num: '02',
      title: 'Đo lường kết quả hoạt động',
      desc: 'Thu thập dữ liệu thực tế bằng hệ thống POS, báo cáo định kỳ, quan sát trực tiếp hoặc khảo sát.',
      caseNote: 'Case KPI cửa hàng: Hệ thống POS cuối tháng ghi nhận doanh số thực đạt 410 triệu đ.'
    },
    {
      num: '03',
      title: 'So sánh kết quả với tiêu chuẩn',
      desc: 'Đối chiếu số thực tế với tiêu chuẩn để xác định mức độ sai lệch và xem có vượt ngưỡng cho phép không.',
      caseNote: 'Case KPI cửa hàng: Hụt 90 triệu đ (-18%), vượt xa biên độ sai lệch cho phép (±5%).'
    },
    {
      num: '04',
      title: 'Thực hiện hoạt động hiệu chỉnh',
      desc: 'Tìm nguyên nhân gốc rễ rồi điều chỉnh hoạt động thực thi hoặc rà soát lại tính hợp lý của tiêu chuẩn.',
      caseNote: 'Case KPI cửa hàng: Phát hiện thiếu hàng bán chạy cuối tuần → tối ưu lịch nhập kho & chạy combo giờ vàng.'
    }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 4 · QUY TRÌNH KIỂM SOÁT"
        title="Quy trình Kiểm soát 4 Bước (Từ Case KPI Doanh số)"
        subtitle="Bấm vào từng bước để xem cách áp dụng thực tế tại một cửa hàng bán lẻ"
      />

      <div className="grid grid-cols-4 gap-5 mb-6 flex-1 min-h-0">
        {steps.map((s, idx) => (
          <button
            key={s.num}
            type="button"
            onClick={() => setActive(idx)}
            className={`text-left rounded-3xl p-6 border-2 transition flex flex-col justify-between cursor-pointer ${
              active === idx
                ? 'bg-[#0F172A] text-white border-amber-400 shadow-xl -translate-y-1'
                : 'bg-white text-slate-800 border-slate-200 hover:border-sky-400'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className={`text-3xl font-extrabold ${active === idx ? 'text-amber-400' : 'text-sky-600'}`}>
                  BƯỚC {s.num}
                </span>
                {active === idx && <CheckCircle2 className="w-6 h-6 text-amber-400" />}
              </div>
              <h3 className="text-2xl font-extrabold leading-snug mb-3">{s.title}</h3>
              <p className={`text-base leading-relaxed ${active === idx ? 'text-slate-300' : 'text-slate-600'}`}>
                {s.desc}
              </p>
            </div>
            <div className={`mt-4 pt-3 border-t text-xs font-bold uppercase ${active === idx ? 'border-slate-700 text-sky-300' : 'border-slate-100 text-slate-400'}`}>
              Bước {idx + 1} / 4
            </div>
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-5 flex items-center gap-4 shrink-0">
        <span className="px-3.5 py-1.5 rounded-xl bg-sky-600 text-white font-extrabold text-sm shrink-0">
          MINH HỌA BƯỚC {steps[active].num}
        </span>
        <p className="text-xl font-bold text-slate-800">{steps[active].caseNote}</p>
      </div>
    </div>
  );
}

// ==================== SLIDE 16: VÒNG PHẢN HỒI KIỂM TRA 8 BƯỚC ====================
export function Slide16() {
  const [selected, setSelected] = useState(0);

  const loopSteps = [
    { n: 1, label: 'Công tác mong muốn', ex: 'Đặt mục tiêu thời gian giao hàng trung bình dưới 30 phút.' },
    { n: 2, label: 'Công tác thực tế', ex: 'Đội ngũ shipper vận hành giao hàng thực tế trong tuần cao điểm.' },
    { n: 3, label: 'Đo lường', ex: 'Phần mềm logistics ghi nhận thời gian giao trung bình đạt 44 phút.' },
    { n: 4, label: 'So sánh', ex: 'Đối chiếu thực tế (44 phút) với tiêu chuẩn mong muốn (30 phút).' },
    { n: 5, label: 'Nhận diện sai lệch', ex: 'Xác định độ trễ +14 phút (+46%), vượt ngưỡng cảnh báo.' },
    { n: 6, label: 'Phân tích nguyên nhân', ex: 'Tìm ra khâu đóng gói kho mất 18 phút do thiếu máy in đơn.' },
    { n: 7, label: 'Phương án sửa đổi', ex: 'Đề xuất bổ sung 2 máy in nhiệt & sắp xếp lại kệ hàng bán chạy.' },
    { n: 8, label: 'Sửa đổi', ex: 'Triển khai giải pháp và đưa thời gian giao về mức 27 phút ở tuần sau.' }
  ];

  const cx = 220;
  const cy = 220;
  const radius = 158;

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 4 · VÒNG PHẢN HỒI KIỂM TRA"
        title="Vòng Phản hồi Kiểm tra 8 Bước khép kín"
        subtitle="Bấm vào từng nút số 1 → 8 trên vòng tròn để xem ví dụ minh họa tương ứng"
        dark
      />

      <div className="grid grid-cols-12 gap-8 flex-1 min-h-0 items-center">
        <div className="col-span-6 flex items-center justify-center">
          <svg viewBox="0 0 440 440" className="w-full max-w-[430px] h-auto">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#334155" strokeWidth="4" strokeDasharray="8 8" />
            <circle cx={cx} cy={cy} r="68" fill="#1E293B" stroke="#F59E0B" strokeWidth="2.5" />
            <text x={cx} y={cy - 6} textAnchor="middle" fill="#FBBF24" fontSize="16" fontWeight="800">VÒNG PHẢN HỒI</text>
            <text x={cx} y={cy + 18} textAnchor="middle" fill="#E2E8F0" fontSize="15" fontWeight="700">8 BƯỚC</text>

            {loopSteps.map((st, idx) => {
              const angle = (idx / 8) * Math.PI * 2 - Math.PI / 2;
              const x = cx + Math.cos(angle) * radius;
              const y = cy + Math.sin(angle) * radius;
              const isAct = selected === idx;
              return (
                <g
                  key={st.n}
                  onClick={() => setSelected(idx)}
                  style={{ cursor: 'pointer' }}
                >
                  <circle
                    cx={x}
                    cy={y}
                    r={isAct ? 32 : 25}
                    fill={isAct ? '#F59E0B' : '#0EA5E9'}
                    stroke="#0F172A"
                    strokeWidth="3"
                  />
                  <text
                    x={x}
                    y={y + 6}
                    textAnchor="middle"
                    fill={isAct ? '#0F172A' : '#FFFFFF'}
                    fontSize={isAct ? '20' : '17'}
                    fontWeight="800"
                  >
                    {st.n}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="col-span-6 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-2.5">
            {loopSteps.map((st, idx) => (
              <button
                key={st.n}
                type="button"
                onClick={() => setSelected(idx)}
                className={`text-left px-4 py-3 rounded-xl border text-base font-bold transition cursor-pointer ${
                  selected === idx
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-sky-400'
                }`}
              >
                {st.n}. {st.label}
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-slate-900 border-2 border-sky-500/50 p-6 mt-2">
            <div className="text-xs font-extrabold uppercase text-amber-400 mb-1">
              Đang chọn Bước {loopSteps[selected].n} / 8
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-2">{loopSteps[selected].label}</h3>
            <p className="text-lg text-sky-200 leading-relaxed">{loopSteps[selected].ex}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 17: XỬ LÝ SAU KIỂM TRA ====================
export function Slide17() {
  const [showAns, setShowAns] = useState(false);

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 4 · XỬ LÝ SAU KIỂM TRA & CẢI TIẾN"
        title="Cây Quyết định Xử lý sau Kiểm tra"
        subtitle="Phân tách rõ ràng giữa động viên thành tích tốt và quy trình khắc phục sai lệch"
      />

      <div className="grid grid-cols-2 gap-7 flex-1 min-h-0 mb-5">
        {/* Branch 1: Good result */}
        <div className="rounded-3xl bg-emerald-50 border-2 border-emerald-300 p-7 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-extrabold mb-4">
              <Award className="w-4 h-4" /> NHÁNH 1 · KẾT QUẢ TỐT (ĐẠT / VƯỢT CHUẨN)
            </div>
            <h3 className="text-3xl font-extrabold text-emerald-950 mb-4">Ghi nhận &amp; Nhân rộng kịp thời</h3>
            <div className="space-y-3.5">
              <div className="p-4 rounded-2xl bg-white border border-emerald-200 text-lg font-bold text-slate-800">
                1. Khen thưởng công bằng, kịp thời (thưởng nóng, tuyên dương).
              </div>
              <div className="p-4 rounded-2xl bg-white border border-emerald-200 text-lg font-bold text-slate-800">
                2. Động viên tinh thần &amp; chuẩn hóa cách làm hay cho toàn đội ngũ.
              </div>
            </div>
          </div>
          <div className="text-sm font-bold text-emerald-800 pt-3">
            Mục tiêu: Củng cố hành vi tích cực và tạo động lực bền vững.
          </div>
        </div>

        {/* Branch 2: Below standard */}
        <div className="rounded-3xl bg-rose-50 border-2 border-rose-300 p-7 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-600 text-white text-xs font-extrabold mb-4">
              <AlertTriangle className="w-4 h-4" /> NHÁNH 2 · KHÔNG ĐẠT YÊU CẦU
            </div>
            <h3 className="text-3xl font-extrabold text-rose-950 mb-4">3 Nấc Xử lý Tuần tự</h3>
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-white border border-rose-200 flex items-center gap-3">
                <Search className="w-6 h-6 text-amber-600 shrink-0" />
                <span className="text-lg font-bold text-slate-800">Bước 1: Xác định đúng nguyên nhân (quy trình, công cụ hay con người?).</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-rose-200 flex items-center gap-3">
                <Wrench className="w-6 h-6 text-sky-600 shrink-0" />
                <span className="text-lg font-bold text-slate-800">Bước 2: Sửa chữa kịp thời, đào tạo lại và hỗ trợ nguồn lực.</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-rose-300 flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-rose-600 shrink-0" />
                <span className="text-lg font-bold text-rose-800">Bước 3: Nếu không khắc phục → Cảnh cáo, ngưng việc hoặc sa thải.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-[#0F172A] text-white p-5 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-amber-400 shrink-0" />
          <div className="text-lg">
            <strong className="text-amber-300">Thảo luận nhanh:</strong> Khi nhân viên không đạt KPI lần đầu, nên phạt ngay hay tìm nguyên nhân trước?
            {showAns && (
              <span className="ml-2 text-sky-300 font-bold">
                → Luôn tìm nguyên nhân trước (có thể do thiếu công cụ, đào tạo hoặc mục tiêu chưa hợp lý) rồi mới hỗ trợ sửa chữa!
              </span>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowAns((v) => !v)}
          className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shrink-0 cursor-pointer"
        >
          {showAns ? 'Ẩn gợi ý' : 'Lật gợi ý'}
        </button>
      </div>
    </div>
  );
}

// ==================== SLIDE 18: CHECK SHEETS & PARETO 80/20 ====================
export function Slide18() {
  const paretoData = [
    { name: 'Giao trễ', count: 52, cumPct: 52 },
    { name: 'Sai món', count: 24, cumPct: 76 },
    { name: 'Đổ/rách', count: 12, cumPct: 88 },
    { name: 'Thiếu muỗng', count: 7, cumPct: 95 },
    { name: 'Lỗi khác', count: 5, cumPct: 100 }
  ];

  const tallyRows = [
    { err: 'Giao hàng trễ (>40 phút)', tally: '||||| ||||| ||||| ||||| ||||| ||||| ||||| ||||| ||||| ||||| ||', total: 52 },
    { err: 'Đóng gói sai món / thiếu topping', tally: '||||| ||||| ||||| ||||| ||||', total: 24 },
    { err: 'Bao bì rách / đổ nước', tally: '||||| ||||| ||', total: 12 },
    { err: 'Thiếu ống hút / muỗng', tally: '||||| ||', total: 7 },
    { err: 'Lỗi khác', tally: '|||||', total: 5 }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 5 · CÔNG CỤ QC #1 & #2"
        title="Phiếu Kiểm soát (Check Sheet) & Biểu đồ Pareto (80/20)"
        subtitle="Ghi nhận lỗi giao hàng thực tế (Tổng = 100 lỗi) và chứng minh nguyên lý 20% nguyên nhân gây ra ~80% sự cố"
      />

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
        <div className="col-span-5 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-sky-700 font-extrabold text-lg mb-3">
              <ClipboardList className="w-5 h-5" /> 1. Phiếu Kiểm soát (Check Sheet)
            </div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-200 text-xs uppercase text-slate-500">
                  <th className="py-2">Loại lỗi</th>
                  <th className="py-2">Gạch đếm (Tally)</th>
                  <th className="py-2 text-right">Tổng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {tallyRows.map((r) => (
                  <tr key={r.err}>
                    <td className="py-2.5 font-bold text-slate-800 pr-2">{r.err}</td>
                    <td className="py-2.5 font-mono text-xs text-sky-700 tracking-tighter break-all">{r.tally}</td>
                    <td className="py-2.5 text-right font-extrabold text-slate-900">{r.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-sm font-semibold text-amber-900">
            <strong>Insight 80/20:</strong> Chỉ riêng 2 lỗi đầu (<strong>Giao trễ + Sai món</strong>) đã chiếm tới{' '}
            <strong>76% tổng số sự cố</strong> → Tập trung xử lý trước!
          </div>
        </div>

        <div className="col-span-7 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col">
          <h3 className="text-xl font-extrabold text-slate-900 mb-3">2. Biểu đồ Pareto (Số lỗi &amp; % Tích lũy)</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={paretoData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 14, fontWeight: 600 }} />
                <YAxis yAxisId="left" tick={{ fontSize: 13 }} label={{ value: 'Số lỗi', angle: -90, position: 'insideLeft' }} />
                <YAxis yAxisId="right" orientation="right" domain={[0, 100]} tickFormatter={(v) => `${v}%`} tick={{ fontSize: 13 }} />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="count" name="Số lượng lỗi" fill="#0EA5E9" radius={[8, 8, 0, 0]} barSize={56} />
                <Line yAxisId="right" type="monotone" dataKey="cumPct" name="% Tích lũy" stroke="#F59E0B" strokeWidth={3.5} dot={{ r: 5 }} />
                <ReferenceLine yAxisId="right" y={80} stroke="#F43F5E" strokeDasharray="5 5" label={{ value: 'Ngưỡng 80%', fill: '#F43F5E', fontSize: 12, fontWeight: 700 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 19: BIỂU ĐỒ XƯƠNG CÁ ISHIKAWA ====================
export function Slide19() {
  const [focus, setFocus] = useState(0);

  const branches = [
    {
      name: 'Con người (Man)',
      color: '#38BDF8',
      causes: ['Nhân viên mới chưa quen thao tác', 'Thái độ giao tiếp thiếu kiên nhẫn giờ cao điểm', 'Shipper không gọi điện trước khi giao']
    },
    {
      name: 'Quy trình (Method)',
      color: '#FBBF24',
      causes: ['Không có bước kiểm tra chéo trước khi dán niêm phong', 'Xếp thứ tự làm đơn ưu tiên chưa rõ ràng', 'Xử lý khiếu nại hoàn tiền rườm rà']
    },
    {
      name: 'Công nghệ & Vật tư',
      color: '#34D399',
      causes: ['App POS đồng bộ đơn chậm gây sót món', 'Ly nhựa mỏng dễ bung nắp khi vận chuyển', 'Máy in bill hay kẹt giấy giờ trưa']
    },
    {
      name: 'Môi trường (Environment)',
      color: '#FB7185',
      causes: ['Kẹt xe & trời mưa lớn kéo dài thời gian giao', 'Không gian quầy đóng gói chật hẹp dễ nhầm đơn', 'Lượng đơn tăng đột biến ngày sale 11/11']
    }
  ];

  const cur = branches[focus];

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 5 · CÔNG CỤ QC #3 · ISHIKAWA DIAGRAM"
        title="Biểu đồ Xương cá / Nhân quả: Khách hàng đánh giá 1 sao"
        subtitle="Bấm vào từng nhánh xương chính để phóng lớn và phân tích các nguyên nhân phụ"
        dark
      />

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0 items-center">
        <div className="col-span-8 rounded-3xl bg-slate-900 border border-slate-700 p-5 h-full flex items-center justify-center">
          <svg viewBox="0 0 820 430" className="w-full h-auto max-h-full">
            {/* Spine */}
            <line x1="50" y1="215" x2="630" y2="215" stroke="#94A3B8" strokeWidth="5" />
            <polygon points="630,203 655,215 630,227" fill="#F59E0B" />

            {/* Fish Head (Effect) */}
            <rect x="655" y="160" width="150" height="110" rx="18" fill="#E11D48" />
            <text x="730" y="206" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">KHÁCH HÀNG</text>
            <text x="730" y="232" textAnchor="middle" fill="#FFE4E6" fontSize="17" fontWeight="700">ĐÁNH GIÁ 1 SAO</text>

            {/* 4 Main Bones */}
            {[
              { x1: 240, y1: 65, x2: 320, y2: 215, lx: 195, ly: 48, idx: 0 },
              { x1: 470, y1: 65, x2: 550, y2: 215, lx: 435, ly: 48, idx: 1 },
              { x1: 240, y1: 365, x2: 320, y2: 215, lx: 195, ly: 392, idx: 2 },
              { x1: 470, y1: 365, x2: 550, y2: 215, lx: 435, ly: 392, idx: 3 }
            ].map((b) => {
              const br = branches[b.idx];
              const isAct = focus === b.idx;
              return (
                <g key={br.name} onClick={() => setFocus(b.idx)} style={{ cursor: 'pointer' }}>
                  <line
                    x1={b.x1}
                    y1={b.y1}
                    x2={b.x2}
                    y2={b.y2}
                    stroke={br.color}
                    strokeWidth={isAct ? 6 : 3.5}
                    opacity={isAct ? 1 : 0.6}
                  />
                  {/* Sub-bones */}
                  <line x1={b.x1 - 45} y1={(b.y1 + b.y2) / 2 - 22} x2={(b.x1 + b.x2) / 2 - 10} y2={(b.y1 + b.y2) / 2 - 22} stroke={br.color} strokeWidth="2" opacity="0.7" />
                  <line x1={b.x1 - 25} y1={(b.y1 + b.y2) / 2 + 18} x2={(b.x1 + b.x2) / 2 + 10} y2={(b.y1 + b.y2) / 2 + 18} stroke={br.color} strokeWidth="2" opacity="0.7" />
                  <rect
                    x={b.lx - 90}
                    y={b.ly - 22}
                    width="180"
                    height="36"
                    rx="10"
                    fill={isAct ? br.color : '#1E293B'}
                    stroke={br.color}
                    strokeWidth="2"
                  />
                  <text
                    x={b.lx}
                    y={b.ly + 2}
                    textAnchor="middle"
                    fill={isAct ? '#0F172A' : '#F8FAFC'}
                    fontSize="14"
                    fontWeight="800"
                  >
                    {br.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="col-span-4 rounded-3xl bg-slate-900 border-2 p-6 h-full flex flex-col justify-between" style={{ borderColor: cur.color }}>
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider mb-1" style={{ color: cur.color }}>
              Chi tiết nhánh nguyên nhân
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-4">{cur.name}</h3>
            <ul className="space-y-3.5">
              {cur.causes.map((c, i) => (
                <li key={i} className="p-3.5 rounded-2xl bg-slate-800/90 border border-slate-700 text-base text-slate-100 leading-snug">
                  <strong style={{ color: cur.color }}>#{i + 1}:</strong> {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex gap-2 pt-4">
            {branches.map((b, i) => (
              <button
                key={b.name}
                type="button"
                onClick={() => setFocus(i)}
                className={`flex-1 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                  focus === i ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                }`}
              >
                M{i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 20: HISTOGRAM & CONTROL CHART ====================
export function Slide20() {
  const histData = [
    { range: '10–15p', orders: 14 },
    { range: '15–20p', orders: 36 },
    { range: '20–25p', orders: 58 },
    { range: '25–30p', orders: 42 },
    { range: '30–35p', orders: 18 },
    { range: '>35p', orders: 8 }
  ];

  const controlData = [
    { day: 'T2', val: 23 },
    { day: 'T3', val: 25 },
    { day: 'T4', val: 22 },
    { day: 'T5', val: 27 },
    { day: 'T6', val: 38 }, // Out of control > UCL (33)
    { day: 'T7', val: 24 },
    { day: 'CN', val: 26 }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 5 · CÔNG CỤ QC #4 & #5"
        title="Biểu đồ Mật độ Phân bố (Histogram) & Kiểm soát (Control Chart)"
        subtitle="Theo dõi hình dáng phân bố thời gian giao hàng và cảnh báo điểm vượt giới hạn kiểm soát UCL"
      />

      <div className="grid grid-cols-2 gap-6 flex-1 min-h-0">
        <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col">
          <div className="mb-3">
            <h3 className="text-xl font-extrabold text-slate-900">4. Histogram — Phân bố thời gian giao hàng</h3>
            <p className="text-sm text-slate-500">Đa số đơn tập trung ở mức 20–25 phút (phân bố gần chuẩn).</p>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={histData} margin={{ top: 10, right: 15, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="range" tick={{ fontSize: 13 }} />
                <YAxis tick={{ fontSize: 13 }} />
                <Tooltip />
                <Bar dataKey="orders" name="Số đơn hàng" fill="#0EA5E9" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col">
          <div className="mb-3 flex items-start justify-between gap-2">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">5. Control Chart — Giám sát theo thời gian</h3>
              <p className="text-sm text-slate-500">CL = 25p · UCL = 33p · LCL = 17p · Thứ 6 vượt ngưỡng!</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-extrabold shrink-0">
              Cảnh báo T6: 38p
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={controlData} margin={{ top: 15, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="day" tick={{ fontSize: 13 }} />
                <YAxis domain={[12, 42]} tick={{ fontSize: 13 }} />
                <Tooltip />
                <ReferenceLine y={33} stroke="#F43F5E" strokeDasharray="5 5" label={{ value: 'UCL (33p)', fill: '#F43F5E', fontSize: 12, fontWeight: 700 }} />
                <ReferenceLine y={25} stroke="#0EA5E9" label={{ value: 'CL (25p)', fill: '#0EA5E9', fontSize: 12, fontWeight: 700 }} />
                <ReferenceLine y={17} stroke="#F59E0B" strokeDasharray="5 5" label={{ value: 'LCL (17p)', fill: '#D97706', fontSize: 12, fontWeight: 700 }} />
                <Line type="monotone" dataKey="val" name="Thời gian (phút)" stroke="#0F172A" strokeWidth={3} dot={{ r: 5 }} />
                <ReferenceDot x="T6" y={38} r={9} fill="#F43F5E" stroke="#FFFFFF" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 21: SCATTER DIAGRAM (5 DẠNG TƯƠNG QUAN) ====================
export function Slide21() {
  const patterns = [
    {
      title: 'Dương mạnh',
      color: '#0EA5E9',
      pts: [[15, 82], [25, 72], [36, 62], [48, 52], [58, 40], [70, 30], [82, 18]],
      desc: 'X tăng → Y tăng rõ rệt'
    },
    {
      title: 'Dương yếu',
      color: '#38BDF8',
      pts: [[15, 78], [24, 60], [35, 72], [48, 45], [56, 58], [72, 34], [82, 26]],
      desc: 'Xu hướng tăng nhưng phân tán'
    },
    {
      title: 'Không tương quan',
      color: '#94A3B8',
      pts: [[18, 25], [26, 75], [38, 45], [50, 82], [60, 22], [74, 62], [82, 40]],
      desc: 'X và Y không liên hệ nhau'
    },
    {
      title: 'Âm yếu',
      color: '#F59E0B',
      pts: [[15, 28], [26, 42], [36, 30], [50, 56], [62, 46], [72, 74], [82, 66]],
      desc: 'X tăng → Y có xu hướng giảm'
    },
    {
      title: 'Âm mạnh',
      color: '#F43F5E',
      pts: [[15, 18], [26, 28], [38, 40], [50, 52], [62, 63], [74, 74], [84, 84]],
      desc: 'X tăng → Y giảm rất rõ'
    }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 5 · CÔNG CỤ QC #6 · SCATTER DIAGRAM"
        title="Biểu đồ Phân tán (Scatter Diagram) — 5 Dạng Tương quan"
        subtitle="Kiểm chứng mối quan hệ nhân – quả giữa hai biến số kinh doanh X và Y"
      />

      <div className="grid grid-cols-5 gap-4 flex-1 min-h-0 mb-5">
        {patterns.map((p) => (
          <div key={p.title} className="rounded-3xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col items-center justify-between">
            <h3 className="text-lg font-extrabold text-slate-900 text-center">{p.title}</h3>
            <svg viewBox="0 0 100 100" className="w-full max-w-[170px] h-auto my-2">
              <line x1="10" y1="90" x2="94" y2="90" stroke="#94A3B8" strokeWidth="2" />
              <line x1="10" y1="90" x2="10" y2="8" stroke="#94A3B8" strokeWidth="2" />
              {p.pts.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="4.5" fill={p.color} />
              ))}
            </svg>
            <p className="text-sm font-semibold text-slate-600 text-center">{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-5 shrink-0">
        <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 flex items-center gap-3">
          <span className="px-3 py-1 rounded-xl bg-sky-600 text-white font-extrabold text-xs shrink-0">TƯƠNG QUAN DƯƠNG</span>
          <p className="text-base font-semibold text-slate-800">
            <strong>Chi phí quảng cáo (X)</strong> tăng → <strong>Doanh số bán hàng (Y)</strong> tăng tương ứng.
          </p>
        </div>
        <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 flex items-center gap-3">
          <span className="px-3 py-1 rounded-xl bg-rose-600 text-white font-extrabold text-xs shrink-0">TƯƠNG QUAN ÂM</span>
          <p className="text-base font-semibold text-slate-800">
            <strong>Thời gian chờ thanh toán (X)</strong> tăng → <strong>Độ hài lòng khách hàng (Y)</strong> giảm mạnh.
          </p>
        </div>
      </div>
    </div>
  );
}
