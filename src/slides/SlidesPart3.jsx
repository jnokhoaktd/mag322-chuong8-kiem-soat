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
  ShieldCheck,
  Users,
  Wrench
} from 'lucide-react';
import SlideHeader from '../components/SlideHeader';

// ==================== SLIDE 18 (MỚI): 5 NHÓM TIÊU CHUẨN & 10 ĐẶC ĐIỂM ====================
export function Slide18() {
  const [activeStd, setActiveStd] = useState(0);

  const fiveGroups = [
    { name: 'Tiêu chuẩn vật chất', ex: 'Số sản phẩm/giờ, định mức nguyên liệu, độ bền sản phẩm.' },
    { name: 'Tiêu chuẩn phi vật chất', ex: 'Độ hài lòng khách hàng (CSAT), uy tín thương hiệu, đạo đức.' },
    { name: 'Tiêu chuẩn vốn', ex: 'ROA, ROE, tỷ lệ an toàn vốn CAR, vòng quay vốn.' },
    { name: 'Tiêu chuẩn chi phí', ex: 'Chi phí/đơn hàng, giá vốn COGS, chi phí quảng cáo/doanh thu.' },
    { name: 'Tiêu chuẩn doanh thu', ex: 'Doanh thu/cửa hàng, doanh thu/nhân viên, tăng trưởng YoY.' }
  ];

  const tenStds = [
    { n: 1, t: 'Chính xác', d: 'Dữ liệu đo lường phải trung thực, đáng tin cậy; thông tin sai lệch sẽ dẫn đến quyết định điều chỉnh sai lầm.' },
    { n: 2, t: 'Kịp thời', d: 'Cung cấp cảnh báo đủ sớm để nhà quản trị can thiệp trước khi tổn thất lan rộng không thể cứu vãn.' },
    { n: 3, t: 'Tính kinh tế', d: 'Dùng mức kiểm soát tối thiểu nhưng vẫn đạt mục tiêu; chi phí vận hành hệ thống phải nhỏ hơn lợi ích thu về.' },
    { n: 4, t: 'Linh hoạt', d: 'Có khả năng thích nghi và điều chỉnh nhanh khi bối cảnh thị trường, công nghệ hay cơ hội kinh doanh thay đổi.' },
    { n: 5, t: 'Dễ hiểu', d: 'Mọi nhân sự sử dụng và chịu sự kiểm soát phải hiểu rõ chỉ tiêu, cách tính và ý nghĩa của hệ thống.' },
    { n: 6, t: 'Tiêu chí hợp lý', d: 'Tiêu chuẩn đặt ra phải khả thi, có thể đạt được khi nỗ lực, tránh quá cao gây nản lòng hoặc quá thấp gây ỷ lại.' },
    { n: 7, t: 'Tập trung chiến lược', d: 'Chọn đúng yếu tố trọng yếu quyết định thành bại của tổ chức thay vì kiểm soát dàn trải mọi chi tiết.' },
    { n: 8, t: 'Nhấn mạnh ngoại lệ', d: 'Tập trung sự chú ý của lãnh đạo vào những điểm vượt ngưỡng bất thường để tiết kiệm thời gian quản trị.' },
    { n: 9, t: 'Đa tiêu chí', d: 'Kết hợp nhiều thước đo cân bằng (tài chính, chất lượng, khách hàng), tránh chạy theo một chỉ số duy nhất.' },
    { n: 10, t: 'Hành động hiệu chỉnh', d: 'Hệ thống không chỉ báo cáo lỗi mà phải gợi ý ngay hành động khắc phục cụ thể và người chịu trách nhiệm.' }
  ];

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 4 · HỆ THỐNG TIÊU CHUẨN KIỂM SOÁT"
        title="5 Nhóm Tiêu chuẩn & 10 Đặc điểm Hệ thống Kiểm soát Hiệu quả"
        subtitle="Bấm vào từng tiêu chuẩn (1 → 10) bên phải để xem giải thích chi tiết chuẩn giáo trình MAG322"
        dark
      />

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
        <div className="col-span-5 rounded-3xl bg-slate-900 border border-slate-700 p-5 flex flex-col justify-between">
          <div>
            <div className="text-xs font-extrabold uppercase text-amber-400 mb-3">5 Nhóm Tiêu chuẩn cốt lõi</div>
            <div className="space-y-2.5">
              {fiveGroups.map((g, i) => (
                <div key={g.name} className="p-3 rounded-2xl bg-slate-800/85 border border-slate-700">
                  <div className="text-base font-extrabold text-sky-300">{i + 1}. {g.name}</div>
                  <p className="text-xs text-slate-300 mt-0.5 leading-snug">{g.ex}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-7 flex flex-col justify-between gap-4">
          <div className="grid grid-cols-5 gap-2.5">
            {tenStds.map((s, idx) => (
              <button
                key={s.n}
                type="button"
                onClick={() => setActiveStd(idx)}
                className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
                  activeStd === idx
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
                    : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-sky-400'
                }`}
              >
                <div className={`text-xs font-extrabold ${activeStd === idx ? 'text-slate-900' : 'text-amber-400'}`}>
                  #{String(s.n).padStart(2, '0')}
                </div>
                <div className="text-sm font-extrabold leading-tight mt-0.5">{s.t}</div>
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-slate-900 border-2 border-sky-500/50 p-6 flex-1 flex flex-col justify-center">
            <div className="text-xs font-extrabold uppercase text-amber-400 mb-1">
              Tiêu chuẩn hiệu quả #{tenStds[activeStd].n} / 10
            </div>
            <h3 className="text-3xl font-extrabold text-white mb-3">{tenStds[activeStd].t}</h3>
            <p className="text-xl text-sky-200 leading-relaxed">{tenStds[activeStd].d}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 19: QUY TRÌNH KIỂM SOÁT 4 BƯỚC ====================
export function Slide19() {
  const [active, setActive] = useState(0);

  const steps = [
    {
      num: '01',
      title: 'Thiết lập tiêu chuẩn kiểm soát',
      desc: 'Chuyển hóa mục tiêu chiến lược thành các chuẩn mực định lượng (SMART) về số lượng, chất lượng, thời gian và chi phí.',
      note: 'Yêu cầu: Cụ thể, đo lường được, khả thi và gắn với trách nhiệm từng vị trí.',
      caseNote: 'Case KPI cửa hàng: Đặt chuẩn doanh số tháng 500 triệu đ, chi phí nguyên liệu ≤ 33%, tỷ lệ khách quay lại ≥ 40%.'
    },
    {
      num: '02',
      title: 'Đo lường kết quả hoạt động',
      desc: 'Thu thập dữ liệu thực tế qua 4 nguồn: quan sát trực tiếp, báo cáo thống kê (POS/ERP), báo cáo miệng và báo cáo văn bản.',
      note: 'Yêu cầu: Phải đo lường khách quan, đúng tần suất và nhất quán cùng đơn vị với tiêu chuẩn.',
      caseNote: 'Case KPI cửa hàng: Hệ thống POS cuối tháng ghi nhận doanh số thực đạt 410 triệu đ, COGS tăng lên 38%.'
    },
    {
      num: '03',
      title: 'So sánh kết quả với tiêu chuẩn',
      desc: 'Đối chiếu số thực tế với tiêu chuẩn để xác định độ lệch (dương/âm) và kiểm tra xem có vượt biên độ sai lệch chấp nhận được không.',
      note: 'Yêu cầu: Phân biệt rõ sai lệch ngẫu nhiên nhỏ với sai lệch hệ thống vượt ngưỡng cảnh báo.',
      caseNote: 'Case KPI cửa hàng: Doanh số hụt 90 triệu đ (−18%), vượt xa biên độ sai lệch cho phép (±5%) → Bắt buộc can thiệp!'
    },
    {
      num: '04',
      title: 'Thực hiện hoạt động hiệu chỉnh',
      desc: 'Truy tìm nguyên nhân gốc rễ rồi chọn 1 trong 3 hướng: Giữ nguyên, Điều chỉnh hoạt động thực thi (sửa ngay / sửa gốc) hoặc Điều chỉnh tiêu chuẩn.',
      note: 'Yêu cầu: Xác định rõ người thực hiện, nguồn lực hỗ trợ và mốc thời gian đánh giá lại.',
      caseNote: 'Case KPI cửa hàng: Phát hiện thiếu hàng bán chạy cuối tuần & thất thoát topping → chuẩn hóa định lượng & tối ưu lịch nhập kho.'
    }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 4 · QUY TRÌNH KIỂM SOÁT 4 BƯỚC"
        title="Quy trình Kiểm soát 4 Bước (Phân tích từ Case KPI Doanh số)"
        subtitle="Bấm vào từng bước để xem yêu cầu chuyên môn và minh họa thực tế tại cửa hàng bán lẻ"
      />

      <div className="grid grid-cols-4 gap-4 mb-5 flex-1 min-h-0">
        {steps.map((s, idx) => (
          <button
            key={s.num}
            type="button"
            onClick={() => setActive(idx)}
            className={`text-left rounded-3xl p-5 border-2 transition flex flex-col justify-between cursor-pointer ${
              active === idx
                ? 'bg-[#0F172A] text-white border-amber-400 shadow-xl -translate-y-1'
                : 'bg-white text-slate-800 border-slate-200 hover:border-sky-400'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-2xl font-extrabold ${active === idx ? 'text-amber-400' : 'text-sky-600'}`}>
                  BƯỚC {s.num}
                </span>
                {active === idx && <CheckCircle2 className="w-5 h-5 text-amber-400" />}
              </div>
              <h3 className="text-xl font-extrabold leading-snug mb-2">{s.title}</h3>
              <p className={`text-sm leading-relaxed mb-3 ${active === idx ? 'text-slate-300' : 'text-slate-600'}`}>
                {s.desc}
              </p>
            </div>
            <div className={`p-2.5 rounded-xl text-xs leading-snug ${active === idx ? 'bg-slate-800 text-sky-200' : 'bg-slate-50 text-slate-500'}`}>
              {s.note}
            </div>
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-4 flex items-center gap-4 shrink-0">
        <span className="px-3.5 py-1.5 rounded-xl bg-sky-600 text-white font-extrabold text-xs shrink-0">
          CASE BƯỚC {steps[active].num}
        </span>
        <p className="text-lg font-bold text-slate-800">{steps[active].caseNote}</p>
      </div>
    </div>
  );
}

// ==================== SLIDE 20: VÒNG PHẢN HỒI KIỂM TRA 8 BƯỚC ====================
export function Slide20() {
  const [selected, setSelected] = useState(0);

  const loopSteps = [
    { n: 1, label: 'Công tác mong muốn', ex: 'Thiết lập chuẩn thời gian giao hàng trung bình ≤ 30 phút cho 95% đơn hàng nội thành.' },
    { n: 2, label: 'Công tác thực tế', ex: 'Đội ngũ kho và shipper vận hành giao nhận thực tế xuyên suốt tuần cao điểm khuyến mãi.' },
    { n: 3, label: 'Đo lường', ex: 'Hệ thống phần mềm logistics tự động ghi nhận thời gian giao trung bình đạt 44 phút.' },
    { n: 4, label: 'So sánh', ex: 'Đối chiếu kết quả thực tế (44 phút) với tiêu chuẩn mong muốn ban đầu (30 phút).' },
    { n: 5, label: 'Nhận diện sai lệch', ex: 'Xác định độ trễ +14 phút (+46%), vượt xa biên độ chấp nhận và làm tăng tỷ lệ hủy đơn.' },
    { n: 6, label: 'Phân tích nguyên nhân', ex: 'Truy vết dữ liệu phát hiện khâu đóng gói tại kho mất 18 phút do thiếu máy in đơn và kệ hàng bố trí xa nhau.' },
    { n: 7, label: 'Phương án sửa đổi', ex: 'Đề xuất bổ sung 2 máy in nhiệt tốc độ cao và gom nhóm 20 sản phẩm bán chạy ra khu đóng gói nhanh.' },
    { n: 8, label: 'Sửa đổi', ex: 'Triển khai giải pháp đồng bộ; tuần kế tiếp thời gian giao hàng giảm xuống còn 27 phút (đạt chuẩn!).' }
  ];

  const cx = 220;
  const cy = 220;
  const radius = 158;

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 4 · VÒNG PHẢN HỒI KIỂM TRA (GIÁO TRÌNH HUB)"
        title="Vòng Phản hồi Kiểm tra 8 Bước khép kín"
        subtitle="Bấm vào từng nút số 1 → 8 trên vòng tròn để theo dõi trọn vẹn một chu kỳ kiểm soát thực tế"
        dark
      />

      <div className="grid grid-cols-12 gap-8 flex-1 min-h-0 items-center">
        <div className="col-span-5 flex items-center justify-center">
          <svg viewBox="0 0 440 440" className="w-full max-w-[420px] h-auto">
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
                <g key={st.n} onClick={() => setSelected(idx)} style={{ cursor: 'pointer' }}>
                  <circle cx={x} cy={y} r={isAct ? 32 : 25} fill={isAct ? '#F59E0B' : '#0EA5E9'} stroke="#0F172A" strokeWidth="3" />
                  <text x={x} y={y + 6} textAnchor="middle" fill={isAct ? '#0F172A' : '#FFFFFF'} fontSize={isAct ? '20' : '17'} fontWeight="800">
                    {st.n}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="col-span-7 flex flex-col gap-3.5">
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

          <div className="rounded-3xl bg-slate-900 border-2 border-sky-500/50 p-6 mt-1">
            <div className="text-xs font-extrabold uppercase text-amber-400 mb-1">
              Phân tích chi tiết Bước {loopSteps[selected].n} / 8
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-2">{loopSteps[selected].label}</h3>
            <p className="text-lg text-sky-200 leading-relaxed">{loopSteps[selected].ex}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 21 (MỚI): MA TRẬN ĐIỀU CHỈNH & KHÁNG CỰ TÂM LÝ ====================
export function Slide21() {
  const decisions = [
    {
      title: '1. Không làm gì (Giữ nguyên)',
      cond: 'Khi kết quả đạt tiêu chuẩn hoặc sai lệch nằm trong biên độ ngẫu nhiên cho phép.',
      ex: 'Tỷ lệ giao trễ tháng này là 3,2% (trong ngưỡng cho phép ≤ 5%) → Duy trì vận hành hiện tại.'
    },
    {
      title: '2. Điều chỉnh hoạt động thực thi',
      cond: 'Khi tiêu chuẩn là hợp lý nhưng quy trình, công cụ hoặc nhân sự thực hiện chưa đạt.',
      ex: 'Gồm sửa chữa tức thời (chữa cháy ngay) và sửa chữa cơ bản (tìm nguyên nhân gốc để không tái diễn).'
    },
    {
      title: '3. Điều chỉnh lại tiêu chuẩn',
      cond: 'Khi môi trường biến động mạnh (khủng hoảng, luật mới) hoặc chuẩn ban đầu đặt phi thực tế.',
      ex: 'Thị trường suy thoái làm sức mua chung giảm 30% → Cần rà soát điều chỉnh lại chỉ tiêu KPI khả thi.'
    }
  ];

  const resistances = [
    { cause: 'Kiểm soát quá mức (Micromanagement)', fix: 'Chỉ kiểm soát các điểm trọng yếu, trao quyền tự chủ cho nhân viên.' },
    { cause: 'Tiêu chuẩn mơ hồ hoặc thiếu công bằng', fix: 'Công khai tiêu chí SMART từ đầu kỳ, cho nhân viên tham gia góp ý KPI.' },
    { cause: 'Tâm lý sợ bị soi mói, bắt lỗi để phạt', fix: 'Truyền thông rõ mục đích kiểm soát là hỗ trợ cải tiến và khen thưởng công bằng.' },
    { cause: 'Hệ thống báo cáo rườm rà tốn thời gian', fix: 'Tự động hóa đo lường qua POS/ERP để giảm gánh nặng báo cáo thủ công.' }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 4 · QUYẾT ĐỊNH ĐIỀU CHỈNH & TÂM LÝ TỔ CHỨC"
        title="3 Hướng Điều chỉnh & Nghệ thuật Hóa giải Kháng cự Kiểm soát"
        subtitle="Kiểm soát hiệu quả đòi hỏi vừa ra quyết định đúng, vừa thấu hiểu tâm lý con người"
      />

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
        <div className="col-span-6 flex flex-col gap-3.5">
          <div className="text-xs font-extrabold uppercase text-sky-700 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> 3 Quyết định điều chỉnh khi đối chiếu tiêu chuẩn
          </div>
          {decisions.map((d) => (
            <div key={d.title} className="rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex-1 flex flex-col justify-center">
              <h3 className="text-lg font-extrabold text-slate-900 mb-1">{d.title}</h3>
              <p className="text-sm text-slate-600 mb-1.5"><strong>Điều kiện:</strong> {d.cond}</p>
              <p className="text-xs text-sky-800 bg-sky-50 rounded-xl p-2.5 font-medium"><strong>VD:</strong> {d.ex}</p>
            </div>
          ))}
        </div>

        <div className="col-span-6 rounded-3xl bg-[#0F172A] text-white p-6 flex flex-col justify-between">
          <div>
            <div className="text-xs font-extrabold uppercase text-amber-400 flex items-center gap-1.5 mb-3">
              <Users className="w-4 h-4" /> Vì sao nhân viên kháng cự kiểm soát &amp; Cách hóa giải
            </div>
            <div className="space-y-3">
              {resistances.map((r, i) => (
                <div key={i} className="p-3.5 rounded-2xl bg-slate-900 border border-slate-700">
                  <div className="text-sm font-extrabold text-rose-300 mb-1">Rào cản {i + 1}: {r.cause}</div>
                  <div className="text-sm text-emerald-200 leading-snug">→ <strong>Giải pháp:</strong> {r.fix}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 22: XỬ LÝ SAU KIỂM TRA ====================
export function Slide22() {
  const [showAns, setShowAns] = useState(false);

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 4 · XỬ LÝ SAU KIỂM TRA & CẢI TIẾN"
        title="Cây Quyết định Xử lý sau Kiểm tra: Động viên & Chế tài"
        subtitle="Gắn kết chặt chẽ kết quả kiểm soát với cơ chế đãi ngộ, đào tạo và kỷ luật minh bạch"
      />

      <div className="grid grid-cols-2 gap-6 flex-1 min-h-0 mb-4">
        <div className="rounded-3xl bg-emerald-50 border-2 border-emerald-300 p-6 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-extrabold mb-3">
              <Award className="w-4 h-4" /> NHÁNH 1 · KẾT QUẢ TỐT (ĐẠT / VƯỢT CHUẨN)
            </div>
            <h3 className="text-2xl font-extrabold text-emerald-950 mb-3">Khen thưởng Kịp thời &amp; Nhân rộng chuẩn mực</h3>
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-white border border-emerald-200 text-base font-bold text-slate-800">
                1. Ghi nhận công khai, thưởng tài chính/phi tài chính kịp thời ngay sau khi hoàn thành mục tiêu.
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-emerald-200 text-base font-bold text-slate-800">
                2. Đúc kết kinh nghiệm thành “Best Practice” để đào tạo nhân rộng cho các bộ phận khác.
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-emerald-200 text-base font-bold text-slate-800">
                3. Xem xét nâng bậc lương, trao cơ hội thăng tiến và giao nhiệm vụ thách thức cao hơn.
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-rose-50 border-2 border-rose-300 p-6 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-600 text-white text-xs font-extrabold mb-3">
              <AlertTriangle className="w-4 h-4" /> NHÁNH 2 · KHÔNG ĐẠT YÊU CẦU
            </div>
            <h3 className="text-2xl font-extrabold text-rose-950 mb-3">Quy trình 3 Nấc Công bằng &amp; Nhân văn</h3>
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-white border border-rose-200 flex items-start gap-3">
                <Search className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <span className="text-base font-bold text-slate-800">Nấc 1 — Xác định nguyên nhân: Lỗi do thiếu kỹ năng, thiếu công cụ, quy trình bất hợp lý hay thái độ chủ quan?</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-rose-200 flex items-start gap-3">
                <Wrench className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <span className="text-base font-bold text-slate-800">Nấc 2 — Sửa chữa &amp; Hỗ trợ: Hướng dẫn kèm cặp (Coaching), đào tạo bổ sung và đặt lộ trình cải thiện (PIP).</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-rose-300 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <span className="text-base font-bold text-rose-800">Nấc 3 — Chế tài kỷ luật: Nếu đã hỗ trợ nhưng vẫn không khắc phục hoặc cố tình vi phạm → Cảnh cáo, ngưng việc, sa thải.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-[#0F172A] text-white p-4 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <HelpCircle className="w-6 h-6 text-amber-400 shrink-0" />
          <div className="text-base">
            <strong className="text-amber-300">Thảo luận nhanh:</strong> Khi nhân viên không đạt KPI lần đầu, nên phạt ngay hay tìm nguyên nhân trước?
            {showAns && (
              <span className="ml-2 text-sky-300 font-bold">
                → Luôn tìm nguyên nhân trước! Phạt vội dễ xử oan nếu lỗi xuất phát từ hệ thống hoặc thiếu đào tạo, làm mất động lực toàn đội.
              </span>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowAns((v) => !v)}
          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shrink-0 cursor-pointer"
        >
          {showAns ? 'Ẩn gợi ý' : 'Lật gợi ý'}
        </button>
      </div>
    </div>
  );
}

// ==================== SLIDE 23: CHECK SHEETS & PARETO 80/20 ====================
export function Slide23() {
  const paretoData = [
    { name: 'Giao trễ', count: 52, cumPct: 52 },
    { name: 'Sai món', count: 24, cumPct: 76 },
    { name: 'Đổ/rách', count: 12, cumPct: 88 },
    { name: 'Thiếu muỗng', count: 7, cumPct: 95 },
    { name: 'Lỗi khác', count: 5, cumPct: 100 }
  ];

  const tallyRows = [
    { err: 'Giao hàng trễ (>40 phút)', tally: '||||| ||||| ||||| ||||| ||||| ||||| ||||| ||||| ||||| ||||| ||', total: 52, pct: '52%' },
    { err: 'Đóng gói sai món / thiếu topping', tally: '||||| ||||| ||||| ||||| ||||', total: 24, pct: '24%' },
    { err: 'Bao bì rách / đổ nước', tally: '||||| ||||| ||', total: 12, pct: '12%' },
    { err: 'Thiếu ống hút / muỗng', tally: '||||| ||', total: 7, pct: '7%' },
    { err: 'Lỗi khác', tally: '|||||', total: 5, pct: '5%' }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 5 · CÔNG CỤ QC #1 & #2"
        title="Phiếu Kiểm soát (Check Sheet) & Biểu đồ Pareto (Quy tắc 80/20)"
        subtitle="Thu thập dữ liệu lỗi có hệ thống (Tổng = 100 đơn lỗi) và tập trung nguồn lực vào 20% nguyên nhân trọng yếu"
      />

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
        <div className="col-span-5 rounded-3xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-sky-700 font-extrabold text-base mb-1">
              <ClipboardList className="w-5 h-5" /> 1. Phiếu Kiểm soát (Check Sheet)
            </div>
            <p className="text-xs text-slate-500 mb-3">
              Biểu mẫu thiết kế sẵn để nhân viên tuyến đầu ghi nhận nhanh tần suất sai lỗi bằng gạch đếm (tally) ngay khi sự cố xảy ra.
            </p>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-200 text-[11px] uppercase text-slate-500">
                  <th className="py-2">Loại lỗi</th>
                  <th className="py-2">Gạch đếm</th>
                  <th className="py-2 text-right">SL</th>
                  <th className="py-2 text-right">%</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {tallyRows.map((r) => (
                  <tr key={r.err}>
                    <td className="py-2 font-bold text-slate-800 pr-2">{r.err}</td>
                    <td className="py-2 font-mono text-[11px] text-sky-700 tracking-tighter break-all">{r.tally}</td>
                    <td className="py-2 text-right font-extrabold text-slate-900">{r.total}</td>
                    <td className="py-2 text-right font-bold text-amber-600">{r.pct}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900 leading-relaxed">
            <strong>Quy tắc 80/20 (Vilfredo Pareto):</strong> ~20% nguyên nhân gây ra ~80% hậu quả. Ở đây, chỉ 2 nhóm lỗi đầu (<strong>Giao trễ + Sai món</strong>) đã chiếm <strong>76% tổng sự cố</strong> → ưu tiên xử lý trước!
          </div>
        </div>

        <div className="col-span-7 rounded-3xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col">
          <div className="mb-2">
            <h3 className="text-lg font-extrabold text-slate-900">2. Biểu đồ Pareto (Cột tần suất giảm dần &amp; Đường % Tích lũy)</h3>
            <p className="text-xs text-slate-500">Trục trái biểu diễn số lượng lỗi từng loại; trục phải biểu diễn tỷ lệ phần trăm tích lũy chạm mốc 80%.</p>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={paretoData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 13, fontWeight: 600 }} />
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

// ==================== SLIDE 24: BIỂU ĐỒ XƯƠNG CÁ ISHIKAWA ====================
export function Slide24() {
  const [focus, setFocus] = useState(0);

  const branches = [
    {
      name: 'Con người (Man)',
      color: '#38BDF8',
      causes: [
        'Nhân viên mới chưa được đào tạo bài bản quy trình pha chế & đóng gói.',
        'Thái độ giao tiếp thiếu kiên nhẫn khi khách hàng hối đơn giờ cao điểm.',
        'Shipper không gọi xác nhận trước khi giao khiến khách chờ lâu.'
      ]
    },
    {
      name: 'Quy trình (Method)',
      color: '#FBBF24',
      causes: [
        'Thiếu bước kiểm tra chéo (Checklist 2 lần) trước khi dán tem niêm phong.',
        'Chưa phân luồng ưu tiên giữa đơn tại chỗ và đơn giao hàng trên app.',
        'Quy trình giải quyết khiếu nại và hoàn tiền rườm rà qua nhiều cấp.'
      ]
    },
    {
      name: 'Công nghệ & Vật tư',
      color: '#34D399',
      causes: [
        'Phần mềm POS đồng bộ đơn từ app giao hàng chậm 3–5 phút gây sót món.',
        'Ly nhựa và nắp ép mỏng dễ bung đổ khi shipper di chuyển qua đường xóc.',
        'Máy in bill thường xuyên kẹt giấy vào khung giờ trưa 11h30–13h00.'
      ]
    },
    {
      name: 'Môi trường (Environment)',
      color: '#FB7185',
      causes: [
        'Kẹt xe giờ tan tầm và mưa lớn kéo dài thời gian giao hàng thực tế.',
        'Không gian bàn soạn đơn chật hẹp, thiếu ánh sáng nên dễ nhầm túi đơn.',
        'Lượng đơn tăng đột biến gấp 3 lần vào các ngày Mega Sale (11/11, 12/12).'
      ]
    }
  ];

  const cur = branches[focus];

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 5 · CÔNG CỤ QC #3 · ISHIKAWA DIAGRAM (4M)"
        title="Biểu đồ Xương cá / Nhân quả: Khách hàng đánh giá 1 sao"
        subtitle="Phân rã hệ thống từ kết quả về các nhóm nguyên nhân gốc (bấm từng nhánh để xem chi tiết)"
        dark
      />

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0 items-center">
        <div className="col-span-8 rounded-3xl bg-slate-900 border border-slate-700 p-5 h-full flex flex-col justify-between">
          <svg viewBox="0 0 820 390" className="w-full h-auto max-h-[370px]">
            <line x1="50" y1="195" x2="630" y2="195" stroke="#94A3B8" strokeWidth="5" />
            <polygon points="630,183 655,195 630,207" fill="#F59E0B" />
            <rect x="655" y="140" width="150" height="110" rx="18" fill="#E11D48" />
            <text x="730" y="186" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">KHÁCH HÀNG</text>
            <text x="730" y="212" textAnchor="middle" fill="#FFE4E6" fontSize="17" fontWeight="700">ĐÁNH GIÁ 1 SAO</text>

            {[
              { x1: 240, y1: 55, x2: 320, y2: 195, lx: 195, ly: 38, idx: 0 },
              { x1: 470, y1: 55, x2: 550, y2: 195, lx: 435, ly: 38, idx: 1 },
              { x1: 240, y1: 335, x2: 320, y2: 195, lx: 195, ly: 362, idx: 2 },
              { x1: 470, y1: 335, x2: 550, y2: 195, lx: 435, ly: 362, idx: 3 }
            ].map((b) => {
              const br = branches[b.idx];
              const isAct = focus === b.idx;
              return (
                <g key={br.name} onClick={() => setFocus(b.idx)} style={{ cursor: 'pointer' }}>
                  <line x1={b.x1} y1={b.y1} x2={b.x2} y2={b.y2} stroke={br.color} strokeWidth={isAct ? 6 : 3.5} opacity={isAct ? 1 : 0.6} />
                  <line x1={b.x1 - 45} y1={(b.y1 + b.y2) / 2 - 20} x2={(b.x1 + b.x2) / 2 - 10} y2={(b.y1 + b.y2) / 2 - 20} stroke={br.color} strokeWidth="2" opacity="0.7" />
                  <line x1={b.x1 - 25} y1={(b.y1 + b.y2) / 2 + 16} x2={(b.x1 + b.x2) / 2 + 10} y2={(b.y1 + b.y2) / 2 + 16} stroke={br.color} strokeWidth="2" opacity="0.7" />
                  <rect x={b.lx - 90} y={b.ly - 20} width="180" height="34" rx="10" fill={isAct ? br.color : '#1E293B'} stroke={br.color} strokeWidth="2" />
                  <text x={b.lx} y={b.ly + 2} textAnchor="middle" fill={isAct ? '#0F172A' : '#F8FAFC'} fontSize="14" fontWeight="800">
                    {br.name}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="p-3 rounded-xl bg-slate-800/80 text-xs text-slate-300">
            <strong className="text-amber-300">Kỹ thuật kết hợp:</strong> Dùng phương pháp <strong>Brainstorming + 5 Whys</strong> (hỏi “Tại sao?” 5 lần liên tiếp) trên từng nhánh xương để tìm ra đúng gốc rễ thay vì chỉ xử lý triệu chứng bề mặt.
          </div>
        </div>

        <div className="col-span-4 rounded-3xl bg-slate-900 border-2 p-5 h-full flex flex-col justify-between" style={{ borderColor: cur.color }}>
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider mb-1" style={{ color: cur.color }}>
              Chi tiết nhánh nguyên nhân
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-3">{cur.name}</h3>
            <ul className="space-y-3">
              {cur.causes.map((c, i) => (
                <li key={i} className="p-3.5 rounded-2xl bg-slate-800/90 border border-slate-700 text-sm text-slate-100 leading-relaxed">
                  <strong style={{ color: cur.color }}>Nguyên nhân #{i + 1}:</strong> {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex gap-2 pt-3">
            {branches.map((b, i) => (
              <button
                key={b.name}
                type="button"
                onClick={() => setFocus(i)}
                className={`flex-1 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                  focus === i ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                }`}
              >
                Nhánh {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 25: HISTOGRAM & CONTROL CHART ====================
export function Slide25() {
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
    { day: 'T6', val: 38 },
    { day: 'T7', val: 24 },
    { day: 'CN', val: 26 }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 5 · CÔNG CỤ QC #4 & #5"
        title="Biểu đồ Mật độ Phân bố (Histogram) & Kiểm soát (Control Chart)"
        subtitle="Phân tích hình dáng phân bố dữ liệu và giám sát biến động quy trình theo thời gian thực"
      />

      <div className="grid grid-cols-2 gap-6 flex-1 min-h-0">
        <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col">
          <div className="mb-2">
            <h3 className="text-lg font-extrabold text-slate-900">4. Histogram — Phân bố thời gian giao hàng (176 đơn)</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Cho thấy giá trị trung tâm (20–25 phút), độ phân tán và mức độ lệch của dữ liệu. Nếu đồ thị lệch phải kéo dài → quy trình đang mất ổn định.
            </p>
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

        <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col">
          <div className="mb-2 flex items-start justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">5. Control Chart — Giám sát biến động theo ngày</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Phân biệt <strong>biến động tự nhiên</strong> (nằm trong dải LCL–UCL) với <strong>biến động bất thường</strong> (điểm đỏ T6 = 38p vượt UCL = 33p → bắt buộc điều tra!).
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-extrabold shrink-0">
              Vượt UCL: 38p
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

// ==================== SLIDE 26: SCATTER DIAGRAM (5 DẠNG TƯƠNG QUAN) ====================
export function Slide26() {
  const patterns = [
    { title: 'Dương mạnh (r ≈ +0,9)', color: '#0EA5E9', pts: [[15, 82], [25, 72], [36, 62], [48, 52], [58, 40], [70, 30], [82, 18]], desc: 'X tăng → Y tăng rất rõ theo đường thẳng.' },
    { title: 'Dương yếu (r ≈ +0,5)', color: '#38BDF8', pts: [[15, 78], [24, 60], [35, 72], [48, 45], [56, 58], [72, 34], [82, 26]], desc: 'Có xu hướng tăng nhưng còn nhiều yếu tố nhiễu.' },
    { title: 'Không tương quan (r ≈ 0)', color: '#94A3B8', pts: [[18, 25], [26, 75], [38, 45], [50, 82], [60, 22], [74, 62], [82, 40]], desc: 'Điểm rải ngẫu nhiên, X không dự báo được Y.' },
    { title: 'Âm yếu (r ≈ −0,5)', color: '#F59E0B', pts: [[15, 28], [26, 42], [36, 30], [50, 56], [62, 46], [72, 74], [82, 66]], desc: 'X tăng → Y có xu hướng giảm mức độ vừa.' },
    { title: 'Âm mạnh (r ≈ −0,9)', color: '#F43F5E', pts: [[15, 18], [26, 28], [38, 40], [50, 52], [62, 63], [74, 74], [84, 84]], desc: 'X tăng → Y giảm mạnh, ngược chiều rõ rệt.' }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 5 · CÔNG CỤ QC #6 · SCATTER DIAGRAM"
        title="Biểu đồ Phân tán (Scatter Diagram) — 5 Dạng Tương quan"
        subtitle="Kiểm chứng mối liên hệ giữa hai biến định lượng X và Y để phục vụ phân tích nguyên nhân & dự báo"
      />

      <div className="grid grid-cols-5 gap-4 flex-1 min-h-0 mb-4">
        {patterns.map((p) => (
          <div key={p.title} className="rounded-3xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900 text-center">{p.title}</h3>
            <svg viewBox="0 0 100 100" className="w-full max-w-[165px] h-auto my-1">
              <line x1="10" y1="90" x2="94" y2="90" stroke="#94A3B8" strokeWidth="2" />
              <line x1="10" y1="90" x2="10" y2="8" stroke="#94A3B8" strokeWidth="2" />
              {p.pts.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="4.5" fill={p.color} />
              ))}
            </svg>
            <p className="text-xs font-semibold text-slate-600 text-center leading-snug">{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 shrink-0">
        <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3.5 text-sm text-slate-800">
          <strong className="text-sky-700 block mb-0.5">Ví dụ Tương quan Dương:</strong>
          Ngân sách quảng cáo (X) tăng kéo theo Doanh số bán hàng (Y) tăng mạnh.
        </div>
        <div className="rounded-2xl bg-rose-50 border border-rose-200 p-3.5 text-sm text-slate-800">
          <strong className="text-rose-700 block mb-0.5">Ví dụ Tương quan Âm:</strong>
          Thời gian chờ giao dịch tại quầy (X) tăng làm Điểm hài lòng CSAT (Y) sụt giảm.
        </div>
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-sm text-slate-800">
          <strong className="text-amber-800 block mb-0.5">Lưu ý thống kê quan trọng:</strong>
          Tương quan cao <em>chưa chắc</em> là quan hệ nhân – quả; luôn kiểm chứng thêm logic thực tế!
        </div>
      </div>
    </div>
  );
}
