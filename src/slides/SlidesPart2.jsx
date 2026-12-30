import React, { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceDot,
  Legend
} from 'recharts';
import {
  Factory,
  Megaphone,
  Users,
  Wallet,
  Coffee,
  ShieldCheck,
  Activity,
  MessageSquare,
  DollarSign,
  Sliders,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Gamepad2
} from 'lucide-react';
import SlideHeader from '../components/SlideHeader';
import SafeImage from '../components/SafeImage';

// ==================== SLIDE 09: DASHBOARD 4 LĨNH VỰC KIỂM TRA ====================
export function Slide09() {
  const [tab, setTab] = useState(0);

  const areas = [
    {
      name: 'Sản xuất',
      icon: Factory,
      img: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=900&q=80',
      company: 'VD thực tế: Dây chuyền sữa Vinamilk',
      items: ['Chủng loại sản phẩm đạt đúng danh mục đặt hàng', 'Số lượng sản phẩm sản xuất theo định mức ca/ngày', 'Chất lượng sản phẩm (độ an toàn, tỷ lệ lỗi < 0,1%)']
    },
    {
      name: 'Marketing',
      icon: Megaphone,
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
      company: 'VD thực tế: Chiến dịch Shopee / TikTok Shop',
      items: ['Chi phí bán hàng & chiết khấu khuyến mãi', 'Chi phí quảng cáo (ROAS, chi phí/đơn hàng)', 'Mức độ hài lòng của người tiêu dùng (đánh giá sao)', 'Kết quả bán hàng của từng nhân viên kinh doanh']
    },
    {
      name: 'Quản trị Nhân sự',
      icon: Users,
      img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
      company: 'VD thực tế: Văn phòng doanh nghiệp dịch vụ',
      items: ['Năng suất lao động bình quân mỗi nhân sự', 'Mối quan hệ giữa những người lao động & tỷ lệ nghỉ việc']
    },
    {
      name: 'Tài chính – Kế toán',
      icon: Wallet,
      img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=900&q=80',
      company: 'VD thực tế: Phòng Tài chính Ngân hàng / DN',
      items: ['Tài sản của doanh nghiệp (cố định & lưu động)', 'Kết quả sản xuất kinh doanh (doanh thu, chi phí, lợi nhuận)', 'Lưu chuyển tiền tệ (dòng tiền thu – chi thực tế)']
    }
  ];

  const cur = areas[tab];
  const Icon = cur.icon;

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 2 · NỘI DUNG KIỂM TRA THEO LĨNH VỰC"
        title="Dashboard 4 Lĩnh vực Kiểm tra trong Doanh nghiệp"
        subtitle="Bấm chuyển giữa 4 phòng ban để xem các chỉ tiêu kiểm soát trọng tâm"
      />

      <div className="grid grid-cols-4 gap-4 mb-6">
        {areas.map((a, idx) => {
          const TabIcon = a.icon;
          return (
            <button
              key={a.name}
              type="button"
              onClick={() => setTab(idx)}
              className={`p-4 rounded-2xl border-2 font-extrabold text-lg flex items-center justify-center gap-3 transition cursor-pointer ${
                tab === idx
                  ? 'bg-[#0F172A] text-amber-400 border-amber-400 shadow-lg'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-sky-400'
              }`}
            >
              <TabIcon className="w-5 h-5" />
              <span>{a.name}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-12 gap-7 flex-1 min-h-0">
        <div className="col-span-5 rounded-3xl overflow-hidden border border-slate-200 shadow-md bg-white flex flex-col">
          <SafeImage
            src={cur.img}
            alt={cur.name}
            className="w-full flex-1 object-cover min-h-0"
            fallbackTitle={cur.name}
          />
          <div className="p-4 bg-[#0F172A] text-amber-300 font-bold text-base">
            {cur.company}
          </div>
        </div>

        <div className="col-span-7 rounded-3xl bg-white border border-slate-200 shadow-sm p-8 flex flex-col justify-center gap-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center">
              <Icon className="w-8 h-8" />
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600">Chỉ tiêu kiểm tra cốt lõi</div>
              <h3 className="text-3xl font-extrabold text-slate-900">Lĩnh vực {cur.name}</h3>
            </div>
          </div>

          <div className="flex flex-col gap-3.5">
            {cur.items.map((item, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-4">
                <span className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 font-extrabold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <span className="text-xl font-semibold text-slate-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 10: PHÂN LOẠI THEO THỜI ĐIỂM ====================
export function Slide10() {
  const stages = [
    {
      step: 'TRƯỚC ĐẦU VÀO',
      title: 'Kiểm soát ngăn ngừa',
      en: 'Feedforward Control',
      icon: ShieldCheck,
      color: 'bg-sky-600',
      border: 'border-sky-200',
      cafe: 'Kiểm tra độ tươi hạt cà phê, sữa, tuyển đúng barista đạt chuẩn trước khi mở ca.',
      theory: 'Dự báo rủi ro; xét duyệt & đánh giá kế hoạch, nguyên vật liệu trước khi thực hiện.'
    },
    {
      step: 'TRONG QUÁ TRÌNH',
      title: 'Kiểm soát đồng thời',
      en: 'Concurrent Control',
      icon: Activity,
      color: 'bg-amber-500',
      border: 'border-amber-200',
      cafe: 'Quản lý đứng quầy giám sát nhiệt độ pha máy, tốc độ ra món giờ cao điểm.',
      theory: 'Giám sát trực tiếp diễn biến khi công việc đang diễn ra để sửa chữa tức thời.'
    },
    {
      step: 'SAU ĐẦU RA',
      title: 'Kiểm soát phản hồi',
      en: 'Feedback Control',
      icon: MessageSquare,
      color: 'bg-emerald-600',
      border: 'border-emerald-200',
      cafe: 'Khảo sát đánh giá khách hàng trên app, tổng hợp tỷ lệ ly bị trả lại cuối ngày.',
      theory: 'Thu thập dữ liệu sau khi hoàn tất để lập kế hoạch kỳ sau & tạo động lực nhân viên.'
    }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 3 · PHÂN LOẠI THEO THỜI ĐIỂM"
        title="Từ quầy Highlands / Phúc Long đến 3 Giai đoạn Kiểm soát"
        subtitle="Kết hợp 3 chốt chặn theo dòng thời gian cùng trụ cột Kiểm soát hiệu suất tài chính"
      />

      <div className="grid grid-cols-3 gap-6 flex-1 min-h-0 mb-5">
        {stages.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.title} className={`rounded-3xl bg-white border-2 ${s.border} shadow-sm p-6 flex flex-col justify-between`}>
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full ${s.color} text-white text-xs font-extrabold`}>
                    {s.step}
                  </span>
                  <Icon className="w-7 h-7 text-slate-700" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">{s.title}</h3>
                <div className="text-sm font-semibold text-slate-400 mb-4">{s.en}</div>
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 mb-4">
                  <div className="text-xs font-extrabold text-amber-700 flex items-center gap-1.5 mb-1">
                    <Coffee className="w-3.5 h-3.5" /> THỰC TẾ QUÁN CÀ PHÊ
                  </div>
                  <p className="text-base font-medium text-slate-800 leading-snug">{s.cafe}</p>
                </div>
                <p className="text-base text-slate-600 leading-relaxed">{s.theory}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl bg-[#0F172A] text-white p-5 flex items-center gap-5 shrink-0">
        <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
          <DollarSign className="w-7 h-7" />
        </div>
        <div className="text-lg">
          <strong className="text-amber-400">Trụ cột thứ 4 — Kiểm soát hiệu suất tài chính:</strong> Theo dõi xuyên suốt doanh thu,
          chi phí, biên lợi nhuận và dòng tiền qua các báo cáo tài chính &amp; ngân sách.
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 11: PHÂN LOẠI THEO CƠ CHẾ KIỂM TRA ====================
export function Slide11() {
  const [selectedCol, setSelectedCol] = useState(1);

  const cols = [
    {
      title: 'Kiểm tra đầu ra',
      sub: 'Output Control',
      color: 'border-sky-400',
      badge: 'bg-sky-500/20 text-sky-300',
      points: ['Tình hình tài chính (doanh thu, lợi nhuận)', 'Mục tiêu cụ thể của tổ chức', 'Ngân quỹ & định mức chi tiêu'],
      example: 'Tập đoàn giao chỉ tiêu doanh số quý cho từng chi nhánh, cuối quý đánh giá dựa trên số thực đạt.'
    },
    {
      title: 'Kiểm tra hành vi',
      sub: 'Behavior Control',
      color: 'border-amber-400',
      badge: 'bg-amber-500/20 text-amber-300',
      points: ['Giám sát trực tiếp của quản lý', 'Quản lý bằng mục tiêu (MBO)', 'Quy tắc & Quy trình vận hành tiêu chuẩn (SOPs)'],
      example: 'Giao dịch viên ngân hàng tuân thủ đúng quy trình xác thực KYC 5 bước khi mở tài khoản cho khách.'
    },
    {
      title: 'Kiểm tra văn hóa DN',
      sub: 'Clan / Culture Control',
      color: 'border-emerald-400',
      badge: 'bg-emerald-500/20 text-emerald-300',
      points: ['Hệ giá trị cốt lõi được chia sẻ', 'Quy tắc, quy phạm ứng xử chung', 'Quá trình xã hội hóa nhân sự mới'],
      example: 'Nhân viên tự giác đặt lợi ích khách hàng lên đầu ngay cả khi không có quản lý đứng sau giám sát.'
    }
  ];

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 3 · PHÂN LOẠI THEO CƠ CHẾ TÁC ĐỘNG"
        title="3 Cơ chế Kiểm tra: Từ Con số đến Văn hóa"
        subtitle="Bấm vào từng cột để làm nổi bật ví dụ ứng dụng thực tế"
        dark
      />

      <div className="grid grid-cols-3 gap-6 flex-1 min-h-0">
        {cols.map((c, idx) => (
          <button
            key={c.title}
            type="button"
            onClick={() => setSelectedCol(idx)}
            className={`text-left rounded-3xl p-7 border-2 transition flex flex-col justify-between cursor-pointer ${
              selectedCol === idx
                ? `bg-slate-800/95 ${c.color} shadow-2xl -translate-y-1`
                : 'bg-slate-900/70 border-slate-700/80 hover:border-slate-500'
            }`}
          >
            <div>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase mb-3 ${c.badge}`}>
                {c.sub}
              </span>
              <h3 className="text-3xl font-extrabold text-white mb-5">{c.title}</h3>
              <ul className="space-y-3 text-lg text-slate-200">
                {c.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-700 text-base text-sky-200 leading-relaxed">
              <strong className="text-amber-300">Thực tế:</strong> {c.example}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ==================== SLIDE 12: KIỂM TRA TÀI CHÍNH ====================
export function Slide12() {
  const [showAns, setShowAns] = useState(false);

  const reports = [
    { name: 'Bảng cân đối kế toán', desc: 'Ảnh chụp Tài sản = Nợ phải trả + Vốn chủ sở hữu tại một thời điểm.' },
    { name: 'Báo cáo thu nhập (KQKD)', desc: 'Tổng hợp Doanh thu, Chi phí và Lợi nhuận trong một kỳ kế toán.' },
    { name: 'Báo cáo lưu chuyển tiền tệ', desc: 'Theo dõi dòng tiền thực thu – thực chi từ kinh doanh, đầu tư, tài chính.' }
  ];

  const ratios = [
    { name: 'Tỷ số lợi nhuận', desc: 'ROS, ROA, ROE — đo hiệu quả sinh lời.' },
    { name: 'Tỷ số thanh khoản', desc: 'Khả năng thanh toán các khoản nợ ngắn hạn.' },
    { name: 'Tỷ số nợ (Đòn bẩy)', desc: 'Mức độ sử dụng vốn vay & rủi ro tài chính.' },
    { name: 'Tỷ số khả năng hoạt động', desc: 'Vòng quay tồn kho, vòng quay khoản phải thu.' }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 3 · KIỂM TRA TÀI CHÍNH"
        title="3 Báo cáo Tài chính & 4 Nhóm Tỷ số Năng lực"
        subtitle="Công cụ đo lường sức khỏe cốt lõi của mọi doanh nghiệp và ngân hàng"
      />

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0 mb-5">
        <div className="col-span-5 rounded-3xl bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <h3 className="text-2xl font-extrabold text-slate-900 mb-3">3 Báo cáo Tài chính nền tảng</h3>
          <div className="flex flex-col gap-3.5 flex-1 justify-center">
            {reports.map((r, i) => (
              <div key={r.name} className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-lg font-extrabold text-sky-700 mb-1">{i + 1}. {r.name}</div>
                <p className="text-base text-slate-600">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-7 grid grid-cols-2 gap-4">
          {ratios.map((rt, i) => (
            <div key={rt.name} className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col justify-center">
              <span className="text-xs font-extrabold uppercase text-amber-600 mb-1">Nhóm tỷ số 0{i + 1}</span>
              <h4 className="text-2xl font-extrabold text-slate-900 mb-2">{rt.name}</h4>
              <p className="text-base text-slate-600 leading-relaxed">{rt.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-[#0F172A] text-white p-5 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-amber-400 shrink-0" />
          <div className="text-lg">
            <strong className="text-amber-300">Câu hỏi đối đáp nhanh:</strong> Công ty báo lãi lớn trên sổ sách nhưng vẫn phá sản vì thiếu gì?
            {showAns && (
              <span className="ml-2 text-emerald-300 font-extrabold">
                → Thiếu THANH KHOẢN / DÒNG TIỀN thực tế để trả nợ đến hạn!
              </span>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowAns((v) => !v)}
          className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shrink-0 cursor-pointer"
        >
          {showAns ? 'Ẩn đáp án' : 'Lật đáp án'}
        </button>
      </div>
    </div>
  );
}

// ==================== SLIDE 13: INTERACTIVE BREAK-EVEN SIMULATOR ====================
export function Slide13() {
  const [price, setPrice] = useState(50); // nghìn đồng/ly
  const [fixedCost, setFixedCost] = useState(60000); // nghìn đồng/tháng (60 triệu)
  const [varCost, setVarCost] = useState(20); // nghìn đồng/ly

  const contribution = Math.max(1, price - varCost);
  const breakEvenUnits = Math.ceil(fixedCost / contribution);
  const breakEvenRev = breakEvenUnits * price;

  const data = useMemo(() => {
    const maxQ = Math.max(3500, Math.ceil(breakEvenUnits * 1.6 / 500) * 500);
    const step = Math.round(maxQ / 7);
    const arr = [];
    for (let q = 0; q <= maxQ; q += step) {
      arr.push({
        q,
        revenue: Math.round((q * price) / 1000), // triệu đồng
        totalCost: Math.round((fixedCost + q * varCost) / 1000),
        fixed: Math.round(fixedCost / 1000)
      });
    }
    return arr;
  }, [price, fixedCost, varCost, breakEvenUnits]);

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 3 · MÔ PHỎNG TƯƠNG TÁC · BREAK-EVEN SIMULATOR"
        title="Phân tích Điểm hòa vốn trực tiếp (Interactive)"
        subtitle="Kéo 3 thanh trượt bên trái để quan sát Điểm hòa vốn dịch chuyển theo thời gian thực"
      />

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
        <div className="col-span-4 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-sky-700 font-extrabold text-lg">
              <Sliders className="w-5 h-5" /> Thông số quán cà phê
            </div>

            <div>
              <div className="flex justify-between text-base font-bold mb-1">
                <span>Giá bán / sản phẩm</span>
                <span className="text-sky-600">{price}.000đ</span>
              </div>
              <input
                type="range"
                min={30}
                max={90}
                step={5}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-base font-bold mb-1">
                <span>Chi phí cố định / tháng</span>
                <span className="text-amber-600">{(fixedCost / 1000).toFixed(0)} triệu</span>
              </div>
              <input
                type="range"
                min={20000}
                max={120000}
                step={5000}
                value={fixedCost}
                onChange={(e) => setFixedCost(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-base font-bold mb-1">
                <span>Chi phí biến đổi / sản phẩm</span>
                <span className="text-rose-600">{varCost}.000đ</span>
              </div>
              <input
                type="range"
                min={10}
                max={Math.min(55, price - 5)}
                step={2}
                value={Math.min(varCost, price - 5)}
                onChange={(e) => setVarCost(Number(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-[#0F172A] text-white p-5 space-y-2">
            <div className="text-xs font-extrabold uppercase text-amber-400">Kết quả Điểm hòa vốn (BEP)</div>
            <div className="text-3xl font-extrabold text-white">
              {breakEvenUnits.toLocaleString('vi-VN')} <span className="text-base font-semibold text-slate-300">sản phẩm</span>
            </div>
            <div className="text-base font-semibold text-sky-300">
              Doanh thu hòa vốn: {(breakEvenRev / 1000).toLocaleString('vi-VN')} triệu đồng
            </div>
          </div>
        </div>

        <div className="col-span-8 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-extrabold text-slate-900">Biểu đồ Doanh thu – Chi phí (Đơn vị: Triệu đồng)</h3>
            <div className="flex gap-3 text-xs font-bold">
              <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-700">Trái BEP: Vùng Lỗ</span>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">Phải BEP: Vùng Lãi</span>
            </div>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 15, right: 25, left: 10, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="q" name="Số lượng" tick={{ fontSize: 13 }} label={{ value: 'Số lượng (sp)', position: 'insideBottomRight', offset: -5 }} />
                <YAxis tick={{ fontSize: 13 }} label={{ value: 'Triệu đồng', angle: -90, position: 'insideLeft' }} />
                <Tooltip formatter={(val) => `${val} triệu đ`} labelFormatter={(l) => `Sản lượng: ${l} sp`} />
                <Legend />
                <Line type="monotone" dataKey="revenue" name="Tổng doanh thu" stroke="#0EA5E9" strokeWidth={3.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="totalCost" name="Tổng chi phí" stroke="#F43F5E" strokeWidth={3.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="fixed" name="Chi phí cố định" stroke="#F59E0B" strokeWidth={2.5} strokeDasharray="6 6" dot={false} />
                <ReferenceDot
                  x={breakEvenUnits}
                  y={Math.round(breakEvenRev / 1000)}
                  r={8}
                  fill="#10B981"
                  stroke="#0F172A"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 14: MINI-GAME #2 ====================
export function Slide14() {
  const items = [
    {
      text: 'Nhà máy Vinamilk kiểm tra nghiêm ngặt độ sạch và hàm lượng đạm của sữa tươi nguyên liệu trước khi đưa vào bồn tiệt trùng.',
      answer: 'Ngăn ngừa',
      explain: 'Thực hiện ở khâu đầu vào trước khi sản xuất → Kiểm soát ngăn ngừa (lường trước).'
    },
    {
      text: 'Quản lý cửa hàng Phúc Long theo dõi màn hình đơn hàng trực tiếp và điều chỉnh nhân sự pha chế ngay khi thấy hàng chờ dài.',
      answer: 'Đồng thời',
      explain: 'Giám sát và xử lý ngay trong lúc hoạt động đang diễn ra → Kiểm soát đồng thời.'
    },
    {
      text: 'Shopee gửi phiếu đánh giá 5 sao sau khi đơn hàng giao thành công để chấm điểm chất lượng nhà bán hàng.',
      answer: 'Phản hồi',
      explain: 'Đo lường kết quả sau khi quá trình đã kết thúc → Kiểm soát phản hồi.'
    },
    {
      text: 'Đội ngũ kỹ sư Google tự giác rà soát mã nguồn kỹ lưỡng nhờ văn hóa đề cao chất lượng và niềm tự hào nghề nghiệp chung.',
      answer: 'Văn hóa DN',
      explain: 'Điều chỉnh hành vi thông qua giá trị cốt lõi và chuẩn mực chung → Kiểm soát văn hóa doanh nghiệp.'
    }
  ];

  const choices = ['Ngăn ngừa', 'Đồng thời', 'Phản hồi', 'Văn hóa DN'];
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);

  const cur = items[idx];
  const ok = picked === cur.answer;

  const choose = (c) => {
    if (picked !== null) return;
    setPicked(c);
    if (c === cur.answer) {
      confetti({ particleCount: 65, spread: 60, origin: { y: 0.65 } });
    }
  };

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-10 pb-14 flex flex-col">
      <SlideHeader
        badge="MINI-GAME #2 · ĐỊNH VỊ NHANH LOẠI KIỂM SOÁT"
        title={`Tình huống ${idx + 1} / ${items.length}: Xếp vào đúng nhóm kiểm soát`}
        subtitle="Chọn đúng loại kiểm soát (Ngăn ngừa / Đồng thời / Phản hồi / Văn hóa DN)"
        dark
      />

      <div className="flex gap-2 mb-5">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => { setIdx(i); setPicked(null); }}
            className={`px-4 py-1.5 rounded-full text-sm font-bold cursor-pointer ${
              idx === i ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Câu {i + 1}
          </button>
        ))}
      </div>

      <div className="rounded-3xl bg-slate-900 border border-slate-700 p-8 mb-6 flex items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
          <Gamepad2 className="w-9 h-9" />
        </div>
        <p className="text-2xl font-bold leading-relaxed text-white">{cur.text}</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {choices.map((c) => {
          let cls = 'bg-slate-800 border-slate-700 hover:border-amber-400 text-white';
          if (picked !== null) {
            if (c === cur.answer) cls = 'bg-emerald-500/25 border-emerald-400 text-emerald-200';
            else if (c === picked) cls = 'bg-rose-500/25 border-rose-400 text-rose-200';
            else cls = 'bg-slate-900/60 border-slate-800 text-slate-500';
          }
          return (
            <button
              key={c}
              type="button"
              onClick={() => choose(c)}
              className={`p-6 rounded-2xl border-2 font-extrabold text-xl flex flex-col items-center justify-center gap-2 transition cursor-pointer ${cls}`}
            >
              <span>{c}</span>
              {picked !== null && c === cur.answer && <CheckCircle2 className="w-6 h-6 text-emerald-400" />}
              {picked === c && c !== cur.answer && <XCircle className="w-6 h-6 text-rose-400" />}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className={`rounded-2xl p-5 flex items-center justify-between gap-4 border ${ok ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-100' : 'bg-rose-500/15 border-rose-400/50 text-rose-100'}`}>
          <p className="text-lg">
            <strong>{ok ? 'Tuyệt vời! ' : 'Chưa chính xác! '}</strong>
            {cur.explain}
          </p>
          {idx < items.length - 1 && (
            <button
              type="button"
              onClick={() => { setIdx(idx + 1); setPicked(null); }}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shrink-0 cursor-pointer"
            >
              Câu tiếp theo →
            </button>
          )}
        </div>
      )}
    </div>
  );
}
