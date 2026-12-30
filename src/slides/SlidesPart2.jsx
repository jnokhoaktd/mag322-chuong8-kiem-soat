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
  Gamepad2,
  Landmark,
  ShieldAlert,
  Lock,
  Calculator
} from 'lucide-react';
import SlideHeader from '../components/SlideHeader';
import SafeImage from '../components/SafeImage';

// ==================== SLIDE 10: DASHBOARD 4 LĨNH VỰC KIỂM TRA ====================
export function Slide10() {
  const [tab, setTab] = useState(0);

  const areas = [
    {
      name: 'Sản xuất',
      icon: Factory,
      img: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=900&q=80',
      company: 'VD thực tế: Dây chuyền sữa Vinamilk (Chuẩn ISO 9001 & HACCP)',
      method: 'Đo tự động bằng cảm biến IoT, kiểm mẫu từng lô (QC) và định mức OEE.',
      items: [
        { k: 'Chủng loại sản phẩm', v: 'Kiểm soát danh mục SKU sản xuất đúng đơn đặt hàng, tránh sản xuất thừa mã bán chậm.' },
        { k: 'Số lượng sản phẩm', v: 'So sánh sản lượng thực tế theo ca/ngày với kế hoạch định mức để tránh đứt gãy cung ứng.' },
        { k: 'Chất lượng sản phẩm', v: 'Kiểm định độ an toàn, tiêu chuẩn kỹ thuật, giữ tỷ lệ phế phẩm dưới ngưỡng cho phép (< 0,1%).' }
      ]
    },
    {
      name: 'Marketing',
      icon: Megaphone,
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
      company: 'VD thực tế: Chiến dịch Shopee / TikTok Shop Mega Sale',
      method: 'Theo dõi Dashboard Real-time: ROAS, CAC, tỷ lệ chuyển đổi (CR) & điểm CSAT.',
      items: [
        { k: 'Chi phí bán hàng & quảng cáo', v: 'Kiểm soát ngân sách chạy Ads, mã giảm giá, hoa hồng sàn để không đốt tiền lỗ.' },
        { k: 'Mức độ hài lòng khách hàng', v: 'Theo dõi điểm đánh giá sao, tỷ lệ khách mua lại (Retention) và tốc độ phản hồi khiếu nại.' },
        { k: 'Kết quả bán hàng từng nhân viên', v: 'Đo doanh số cá nhân, tỷ lệ chốt đơn và giá trị đơn hàng trung bình (AOV).' }
      ]
    },
    {
      name: 'Quản trị Nhân sự',
      icon: Users,
      img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
      company: 'VD thực tế: Doanh nghiệp dịch vụ & Khối văn phòng',
      method: 'Đánh giá KPI/OKR định kỳ, khảo sát gắn kết nhân viên (eNPS) & tỷ lệ nghỉ việc.',
      items: [
        { k: 'Năng suất lao động', v: 'Đo sản lượng/doanh thu bình quân trên mỗi nhân sự, tỷ lệ hoàn thành công việc đúng hạn.' },
        { k: 'Mối quan hệ lao động & kỷ luật', v: 'Theo dõi mức độ hài lòng nội bộ, tỷ lệ nghỉ việc (Turnover Rate), tỷ lệ vắng mặt & an toàn lao động.' },
        { k: 'Hiệu quả đào tạo & tuyển dụng', v: 'Kiểm tra tỷ lệ nhân sự vượt qua thử việc và mức tăng năng suất sau đào tạo.' }
      ]
    },
    {
      name: 'Tài chính – Kế toán',
      icon: Wallet,
      img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=900&q=80',
      company: 'VD thực tế: Phòng Tài chính Doanh nghiệp & Ngân hàng',
      method: 'Báo cáo tài chính định kỳ, kiểm toán nội bộ và hệ thống kiểm soát ngân sách.',
      items: [
        { k: 'Tài sản của doanh nghiệp', v: 'Kiểm kê tài sản cố định, hàng tồn kho, công nợ phải thu để chống thất thoát và ứ đọng vốn.' },
        { k: 'Kết quả sản xuất kinh doanh', v: 'So sánh doanh thu, giá vốn, chi phí vận hành và lợi nhuận thực tế với ngân sách dự toán.' },
        { k: 'Lưu chuyển tiền tệ', v: 'Kiểm soát chặt chẽ dòng tiền thu – chi nhằm đảm bảo khả năng thanh toán mọi nghĩa vụ đến hạn.' }
      ]
    }
  ];

  const cur = areas[tab];
  const Icon = cur.icon;

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 2 · NỘI DUNG KIỂM TRA THEO LĨNH VỰC"
        title="Dashboard 4 Lĩnh vực Kiểm tra trong Doanh nghiệp"
        subtitle="Bấm chuyển giữa 4 phòng ban để xem chi tiết chỉ tiêu, phương pháp đo và ví dụ thực tế"
      />

      <div className="grid grid-cols-4 gap-4 mb-5">
        {areas.map((a, idx) => {
          const TabIcon = a.icon;
          return (
            <button
              key={a.name}
              type="button"
              onClick={() => setTab(idx)}
              className={`p-3.5 rounded-2xl border-2 font-extrabold text-base flex items-center justify-center gap-2.5 transition cursor-pointer ${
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

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
        <div className="col-span-5 rounded-3xl overflow-hidden border border-slate-200 shadow-md bg-white flex flex-col">
          <SafeImage
            src={cur.img}
            alt={cur.name}
            className="w-full flex-1 object-cover min-h-0"
            fallbackTitle={cur.name}
          />
          <div className="p-4 bg-[#0F172A] text-white space-y-1">
            <div className="text-amber-300 font-extrabold text-sm">{cur.company}</div>
            <div className="text-xs text-slate-300"><strong>Phương pháp đo:</strong> {cur.method}</div>
          </div>
        </div>

        <div className="col-span-7 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col justify-center gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center">
              <Icon className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600">Nội dung kiểm tra trọng tâm</div>
              <h3 className="text-2xl font-extrabold text-slate-900">Lĩnh vực {cur.name}</h3>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {cur.items.map((item, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3.5">
                <span className="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <div>
                  <div className="text-lg font-extrabold text-slate-900">{item.k}</div>
                  <p className="text-sm text-slate-600 leading-relaxed mt-0.5">{item.v}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 11 (MỚI): KIỂM SOÁT TRONG NGÂN HÀNG (HUB) ====================
export function Slide11() {
  const pillars = [
    {
      icon: Landmark,
      badge: 'RỦI RO TÍN DỤNG',
      title: 'Kiểm soát Tín dụng & Nợ xấu (NPL)',
      points: [
        'Thẩm định năng lực tài chính, tài sản bảo đảm trước giải ngân (Ngăn ngừa).',
        'Giám sát mục đích sử dụng vốn & lịch trả nợ định kỳ sau giải ngân.',
        'Mục tiêu kiểm soát: giữ tỷ lệ nợ xấu nội bảng (NPL) dưới chuẩn < 3% theo NHNN.'
      ]
    },
    {
      icon: ShieldCheck,
      badge: 'AN TOÀN VỐN · BASEL II/III',
      title: 'Kiểm soát Thanh khoản & Hệ số CAR',
      points: [
        'Duy trì tỷ lệ an toàn vốn tối thiểu (CAR ≥ 8%) để chống đỡ cú sốc thị trường.',
        'Kiểm soát tỷ lệ dự trữ thanh khoản và tỷ lệ dư nợ trên huy động (LDR ≤ 85%).',
        'Stress-test định kỳ khả năng chi trả khi khách hàng rút tiền hàng loạt.'
      ]
    },
    {
      icon: ShieldAlert,
      badge: 'TUÂN THỦ & VẬN HÀNH',
      title: 'Kiểm soát Nội bộ, KYC & Chống rửa tiền (AML)',
      points: [
        'Áp dụng mô hình 3 tuyến phòng thủ (Kinh doanh → Quản trị rủi ro → Kiểm toán nội bộ).',
        'Xác thực định danh khách hàng (eKYC/KYC) và nguyên tắc “4 mắt” (Maker – Checker).',
        'Cảnh báo tự động các giao dịch chuyển tiền bất thường vượt ngưỡng báo cáo.'
      ]
    },
    {
      icon: Lock,
      badge: 'NGÂN HÀNG SỐ',
      title: 'An ninh mạng & Gian lận Giao dịch Online',
      points: [
        'Hệ thống AI phát hiện gian lận thẻ/tài khoản theo thời gian thực (Real-time Fraud).',
        'Bắt buộc xác thực sinh trắc học khuôn mặt cho giao dịch giá trị cao theo QĐ 2345/NHNN.',
        'Kiểm tra SLA hệ thống Core Banking đảm bảo uptime > 99,9% giờ cao điểm.'
      ]
    }
  ];

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 2 · GÓC NHÌN CHUYÊN NGÀNH ĐẠI HỌC NGÂN HÀNG TP.HCM (HUB)"
        title="Kiểm soát Chuyên sâu trong Ngân hàng Thương mại"
        subtitle="Ngân hàng kinh doanh tiền tệ & niềm tin — nơi chức năng kiểm soát được chuẩn hóa ở mức cao nhất"
        dark
      />

      <div className="grid grid-cols-2 gap-5 flex-1 min-h-0">
        {pillars.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.title} className="rounded-3xl bg-slate-900 border border-slate-700/90 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-extrabold">
                    {p.badge}
                  </span>
                  <Icon className="w-6 h-6 text-sky-400" />
                </div>
                <h3 className="text-xl font-extrabold text-white mb-3">{p.title}</h3>
                <ul className="space-y-2 text-sm text-slate-300 leading-relaxed">
                  {p.points.map((pt, i) => (
                    <li key={i} className="flex gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==================== SLIDE 12: PHÂN LOẠI THEO THỜI ĐIỂM ====================
export function Slide12() {
  const stages = [
    {
      step: 'TRƯỚC ĐẦU VÀO (FEEDFORWARD)',
      title: 'Kiểm soát ngăn ngừa',
      icon: ShieldCheck,
      color: 'bg-sky-600',
      border: 'border-sky-200',
      cafe: 'Kiểm tra độ tươi hạt cà phê, hạn dùng sữa, tuyển đúng barista đạt chuẩn trước khi mở ca.',
      pros: 'Chủ động chặn lỗi trước khi phát sinh tổn thất; tiết kiệm chi phí sửa chữa nhất.',
      cons: 'Đòi hỏi dự báo chính xác, thông tin kịp thời và chi phí thiết lập quy trình đầu vào.'
    },
    {
      step: 'TRONG QUÁ TRÌNH (CONCURRENT)',
      title: 'Kiểm soát đồng thời',
      icon: Activity,
      color: 'bg-amber-500',
      border: 'border-amber-200',
      cafe: 'Quản lý đứng quầy giám sát nhiệt độ pha máy, tốc độ ra món và thái độ phục vụ giờ cao điểm.',
      pros: 'Phát hiện và hiệu chỉnh ngay lập tức khi sai lệch vừa xuất hiện, không để lỗi lọt ra khách hàng.',
      cons: 'Tốn thời gian giám sát trực tiếp của quản lý; dễ gây áp lực nếu giám sát quá sát.'
    },
    {
      step: 'SAU ĐẦU RA (FEEDBACK)',
      title: 'Kiểm soát phản hồi',
      icon: MessageSquare,
      color: 'bg-emerald-600',
      border: 'border-emerald-200',
      cafe: 'Đọc đánh giá sao trên app, tổng hợp tỷ lệ ly bị trả lại và báo cáo doanh thu cuối ngày.',
      pros: 'Có số liệu tổng thể chính xác để rút kinh nghiệm lập kế hoạch kỳ sau & đánh giá khen thưởng.',
      cons: 'Thiệt hại đã xảy ra rồi mới phát hiện nên không thể cứu vãn sản phẩm/dịch vụ đã giao.'
    }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 3 · PHÂN LOẠI THEO THỜI ĐIỂM TRONG HỆ THỐNG"
        title="Từ quầy Highlands / Phúc Long đến 3 Giai đoạn Kiểm soát"
        subtitle="Phân tích đầy đủ ví dụ thực tế, ưu điểm & hạn chế của từng loại kiểm soát theo dòng thời gian"
      />

      <div className="grid grid-cols-3 gap-5 flex-1 min-h-0 mb-4">
        {stages.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.title} className={`rounded-3xl bg-white border-2 ${s.border} shadow-sm p-5 flex flex-col justify-between`}>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-1 rounded-full ${s.color} text-white text-[11px] font-extrabold`}>
                    {s.step}
                  </span>
                  <Icon className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">{s.title}</h3>
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                  <div className="text-[11px] font-extrabold text-amber-700 flex items-center gap-1 mb-0.5">
                    <Coffee className="w-3.5 h-3.5" /> CASE QUÁN CÀ PHÊ
                  </div>
                  <p className="text-sm font-medium text-slate-800 leading-snug">{s.cafe}</p>
                </div>
                <div className="text-sm text-emerald-800 bg-emerald-50/70 rounded-xl p-2.5 leading-snug">
                  <strong>Ưu điểm:</strong> {s.pros}
                </div>
                <div className="text-sm text-rose-800 bg-rose-50/70 rounded-xl p-2.5 leading-snug">
                  <strong>Hạn chế:</strong> {s.cons}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl bg-[#0F172A] text-white p-4 flex items-center gap-4 shrink-0">
        <div className="w-11 h-11 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
          <DollarSign className="w-6 h-6" />
        </div>
        <div className="text-base">
          <strong className="text-amber-400">Trụ cột thứ 4 — Kiểm soát hiệu suất tài chính:</strong> Bao trùm cả 3 giai đoạn thông qua
          ngân sách dự toán (trước), kiểm soát chi phí/dòng tiền (trong) và báo cáo tài chính/tỷ số (sau).
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 13: PHÂN LOẠI THEO CƠ CHẾ KIỂM TRA ====================
export function Slide13() {
  const [selectedCol, setSelectedCol] = useState(1);

  const cols = [
    {
      title: 'Kiểm tra đầu ra',
      sub: 'Output Control',
      color: 'border-sky-400',
      badge: 'bg-sky-500/20 text-sky-300',
      points: [
        'Tình hình tài chính (doanh thu, lợi nhuận, biên lãi gộp).',
        'Mục tiêu cụ thể của tổ chức & từng bộ phận (KPI, thị phần).',
        'Ngân quỹ & định mức chi tiêu được duyệt.'
      ],
      fit: 'Phù hợp khi kết quả dễ đo lường bằng con số, nhân sự có năng lực tự chủ cao.',
      example: 'Tập đoàn bán lẻ giao chỉ tiêu doanh thu quý & biên lợi nhuận cho từng giám đốc khu vực, cuối quý đối chiếu số thực đạt.'
    },
    {
      title: 'Kiểm tra hành vi',
      sub: 'Behavior Control',
      color: 'border-amber-400',
      badge: 'bg-amber-500/20 text-amber-300',
      points: [
        'Giám sát trực tiếp của cấp quản trị tại hiện trường.',
        'Quản lý bằng mục tiêu (MBO — Management By Objectives).',
        'Quy tắc & Quy trình vận hành tiêu chuẩn (SOPs).'
      ],
      fit: 'Phù hợp khi quy trình cần độ chuẩn xác cao, lặp lại nhiều lần hoặc rủi ro sai sót lớn.',
      example: 'Giao dịch viên ngân hàng bắt buộc thực hiện đúng quy trình xác thực KYC 5 bước và lưu chứng từ đầy đủ khi mở tài khoản.'
    },
    {
      title: 'Kiểm tra văn hóa DN',
      sub: 'Clan / Culture Control',
      color: 'border-emerald-400',
      badge: 'bg-emerald-500/20 text-emerald-300',
      points: [
        'Hệ giá trị cốt lõi được lãnh đạo làm gương và lan tỏa.',
        'Các quy tắc, chuẩn mực ứng xử chung của tập thể.',
        'Quá trình xã hội hóa (Onboarding) giúp nhân sự mới hòa nhập.'
      ],
      fit: 'Phù hợp môi trường sáng tạo, làm việc từ xa (WFH), công việc trí thức khó giám sát trực tiếp.',
      example: 'Nhân viên tự giác báo lỗi sớm và bảo vệ uy tín khách hàng ngay cả khi không có quản lý đứng sau theo dõi.'
    }
  ];

  return (
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 3 · PHÂN LOẠI THEO CƠ CHẾ TÁC ĐỘNG"
        title="3 Cơ chế Kiểm tra: Đầu ra — Hành vi — Văn hóa DN"
        subtitle="Bấm vào từng cột để đối chiếu công cụ, điều kiện áp dụng phù hợp và ví dụ thực tế"
        dark
      />

      <div className="grid grid-cols-3 gap-6 flex-1 min-h-0">
        {cols.map((c, idx) => (
          <button
            key={c.title}
            type="button"
            onClick={() => setSelectedCol(idx)}
            className={`text-left rounded-3xl p-6 border-2 transition flex flex-col justify-between cursor-pointer ${
              selectedCol === idx
                ? `bg-slate-800/95 ${c.color} shadow-2xl -translate-y-1`
                : 'bg-slate-900/70 border-slate-700/80 hover:border-slate-500'
            }`}
          >
            <div>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase mb-3 ${c.badge}`}>
                {c.sub}
              </span>
              <h3 className="text-2xl font-extrabold text-white mb-4">{c.title}</h3>
              <ul className="space-y-2.5 text-base text-slate-200 mb-4">
                {c.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-700 text-xs text-slate-300 leading-relaxed">
                <strong className="text-sky-300">Khi nào áp dụng:</strong> {c.fit}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-700 text-sm text-sky-200 leading-relaxed">
              <strong className="text-amber-300">Ví dụ:</strong> {c.example}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ==================== SLIDE 14: 3 BÁO CÁO TÀI CHÍNH ====================
export function Slide14() {
  const [showAns, setShowAns] = useState(false);

  const reports = [
    {
      num: '01',
      name: 'Bảng cân đối kế toán (Balance Sheet)',
      formula: 'Tổng Tài sản = Nợ phải trả + Vốn chủ sở hữu',
      desc: 'Phản ánh “ảnh chụp” quy mô tài sản và nguồn vốn của doanh nghiệp tại một thời điểm nhất định (cuối quý/cuối năm).',
      check: 'Kiểm tra: Tỷ trọng tiền mặt, hàng tồn kho có bị ứ đọng không, nợ ngắn hạn có vượt tài sản ngắn hạn không?'
    },
    {
      num: '02',
      name: 'Báo cáo thu nhập / KQKD (Income Statement)',
      formula: 'Lợi nhuận ròng = Doanh thu − Giá vốn − Chi phí − Thuế',
      desc: 'Đo lường hiệu quả hoạt động sinh lời của doanh nghiệp trong một khoảng thời gian (tháng, quý, năm).',
      check: 'Kiểm tra: Biên lợi nhuận gộp giảm do giá nguyên liệu tăng hay do chiết khấu bán hàng quá tay?'
    },
    {
      num: '03',
      name: 'Báo cáo lưu chuyển tiền tệ (Cash Flow)',
      formula: 'Dòng tiền thuần = Kinh doanh + Đầu tư + Tài chính',
      desc: 'Theo dõi lượng tiền thực thu và thực chi chảy vào/ra khỏi quỹ doanh nghiệp — thước đo sống còn của sức khỏe tài chính.',
      check: 'Kiểm tra: Doanh nghiệp có tạo ra dòng tiền dương từ hoạt động kinh doanh cốt lõi hay đang phải vay nợ để trả lãi?'
    }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 3 · KIỂM TRA TÀI CHÍNH (1/2)"
        title="3 Báo cáo Tài chính Nền tảng trong Kiểm soát Doanh nghiệp"
        subtitle="Mỗi báo cáo trả lời một câu hỏi sống còn khác nhau cho nhà quản trị và ngân hàng"
      />

      <div className="grid grid-cols-3 gap-5 flex-1 min-h-0 mb-5">
        {reports.map((r) => (
          <div key={r.num} className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-extrabold uppercase text-amber-600">Báo cáo #{r.num}</span>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1 mb-3 leading-snug">{r.name}</h3>
              <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 font-mono text-xs font-bold text-sky-900 mb-3">
                {r.formula}
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">{r.desc}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-800 leading-snug">
              <strong className="text-sky-700">Trọng tâm soi lỗi:</strong> {r.check}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-[#0F172A] text-white p-4 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <HelpCircle className="w-6 h-6 text-amber-400 shrink-0" />
          <div className="text-base">
            <strong className="text-amber-300">Câu hỏi đối đáp nhanh:</strong> Vì sao nhiều công ty báo lãi lớn trên sổ sách nhưng vẫn phá sản?
            {showAns && (
              <span className="ml-2 text-emerald-300 font-extrabold">
                → Vì doanh thu ghi nhận theo công nợ chưa thu được tiền, dẫn tới cạn kiệt THANH KHOẢN / DÒNG TIỀN trả nợ đến hạn!
              </span>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowAns((v) => !v)}
          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shrink-0 cursor-pointer"
        >
          {showAns ? 'Ẩn đáp án' : 'Lật đáp án'}
        </button>
      </div>
    </div>
  );
}

// ==================== SLIDE 15 (MỚI): CÔNG THỨC 4 NHÓM TỶ SỐ TÀI CHÍNH ====================
export function Slide15() {
  const rows = [
    {
      group: '1. Tỷ số Lợi nhuận',
      metrics: 'ROS = LN ròng / Doanh thu\nROA = LN ròng / Tổng tài sản\nROE = LN ròng / Vốn CSH',
      meaning: 'Đo lường khả năng sinh lời trên mỗi đồng doanh thu, tài sản và vốn chủ sở hữu.',
      signal: 'ROE > 15% thường tốt; nếu ROS giảm mạnh cần kiểm soát ngay giá vốn & chi phí bán hàng.'
    },
    {
      group: '2. Tỷ số Thanh khoản',
      metrics: 'Thanh toán hiện hành = TSNH / Nợ NH\nThanh toán nhanh = (TSNH − HTK) / Nợ NH',
      meaning: 'Đo khả năng chi trả các khoản nợ ngắn hạn trong vòng 12 tháng tới.',
      signal: 'Ngưỡng an toàn thường ≥ 1,2 – 1,5. Dưới 1,0 cảnh báo nguy cơ mất khả năng thanh toán.'
    },
    {
      group: '3. Tỷ số Nợ (Đòn bẩy)',
      metrics: 'Hệ số Nợ = Tổng Nợ / Tổng Tài sản\nNợ / VCSH (D/E) = Tổng Nợ / Vốn CSH',
      meaning: 'Đo mức độ phụ thuộc vào vốn vay và áp lực trả lãi vay của doanh nghiệp.',
      signal: 'Đòn bẩy quá cao làm tăng rủi ro phá sản khi lãi suất thị trường tăng đột ngột.'
    },
    {
      group: '4. Khả năng Hoạt động',
      metrics: 'Vòng quay HTK = Giá vốn / HTK BQ\nVòng quay KPT = Doanh thu / KPT BQ',
      meaning: 'Đo tốc độ chuyển hóa hàng tồn kho và khoản phải thu thành tiền mặt.',
      signal: 'Vòng quay chậm cho thấy hàng bán ế, tồn kho ứ đọng hoặc chính sách thu hồi nợ yếu.'
    }
  ];

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 3 · KIỂM TRA TÀI CHÍNH (2/2) · CHUẨN ÔN THI HUB"
        title="Bảng Công thức & Đọc chỉ số 4 Nhóm Tỷ số Tài chính"
        subtitle="Công cụ cốt lõi giúp nhà quản trị doanh nghiệp và chuyên viên thẩm định ngân hàng “bắt mạch” tài chính"
      />

      <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-5 flex-1 min-h-0 flex flex-col justify-between">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-slate-200 text-xs uppercase text-slate-500">
              <th className="py-3 pr-3 w-[19%]">Nhóm tỷ số</th>
              <th className="py-3 px-3 w-[31%]">Công thức tiêu biểu</th>
              <th className="py-3 px-3 w-[25%]">Ý nghĩa quản trị</th>
              <th className="py-3 pl-3 w-[25%]">Tín hiệu cảnh báo kiểm soát</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {rows.map((r) => (
              <tr key={r.group}>
                <td className="py-3.5 pr-3 font-extrabold text-sky-800 text-base align-top">{r.group}</td>
                <td className="py-3.5 px-3 font-mono text-xs font-semibold text-slate-800 whitespace-pre-line bg-slate-50/80 rounded-lg align-top">
                  {r.metrics}
                </td>
                <td className="py-3.5 px-3 text-slate-700 leading-relaxed align-top">{r.meaning}</td>
                <td className="py-3.5 pl-3 text-amber-900 bg-amber-50/50 leading-relaxed align-top font-medium">{r.signal}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-3 p-3.5 rounded-2xl bg-[#0F172A] text-white text-sm flex items-center gap-3">
          <Calculator className="w-5 h-5 text-amber-400 shrink-0" />
          <span>
            <strong className="text-amber-300">Lưu ý khi phân tích:</strong> Không bao giờ nhìn 1 tỷ số đơn lẻ — luôn so sánh theo{' '}
            <strong>chuỗi thời gian (3–5 năm)</strong> và so với <strong>trung bình ngành</strong> để kết luận khách quan.
          </span>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 16: INTERACTIVE BREAK-EVEN SIMULATOR ====================
export function Slide16() {
  const [price, setPrice] = useState(50);
  const [fixedCost, setFixedCost] = useState(60000);
  const [varCost, setVarCost] = useState(20);

  const contribution = Math.max(1, price - varCost);
  const breakEvenUnits = Math.ceil(fixedCost / contribution);
  const breakEvenRev = breakEvenUnits * price;

  const data = useMemo(() => {
    const maxQ = Math.max(3500, Math.ceil((breakEvenUnits * 1.6) / 500) * 500);
    const step = Math.round(maxQ / 7);
    const arr = [];
    for (let q = 0; q <= maxQ; q += step) {
      arr.push({
        q,
        revenue: Math.round((q * price) / 1000),
        totalCost: Math.round((fixedCost + q * varCost) / 1000),
        fixed: Math.round(fixedCost / 1000)
      });
    }
    return arr;
  }, [price, fixedCost, varCost, breakEvenUnits]);

  return (
    <div className="w-full h-full bg-[#F8FAFC] text-slate-900 px-14 pt-9 pb-14 flex flex-col">
      <SlideHeader
        badge="PHẦN 3 · MÔ PHỎNG TƯƠNG TÁC · BREAK-EVEN SIMULATOR"
        title="Phân tích Điểm hòa vốn trực tiếp (BEP = FC / (P − VC))"
        subtitle="Kéo 3 thanh trượt bên trái để quan sát Điểm hòa vốn, Vùng Lỗ và Vùng Lãi thay đổi theo thời gian thực"
      />

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
        <div className="col-span-4 rounded-3xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sky-700 font-extrabold text-base">
              <Sliders className="w-5 h-5" /> Tham số mô phỏng (Cửa hàng F&amp;B)
            </div>

            <div>
              <div className="flex justify-between text-sm font-bold mb-1">
                <span>Giá bán đơn vị (P)</span>
                <span className="text-sky-600">{price}.000đ</span>
              </div>
              <input type="range" min={30} max={90} step={5} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full accent-sky-600 cursor-pointer" />
            </div>

            <div>
              <div className="flex justify-between text-sm font-bold mb-1">
                <span>Chi phí cố định / tháng (FC)</span>
                <span className="text-amber-600">{(fixedCost / 1000).toFixed(0)} triệu</span>
              </div>
              <input type="range" min={20000} max={120000} step={5000} value={fixedCost} onChange={(e) => setFixedCost(Number(e.target.value))} className="w-full accent-amber-500 cursor-pointer" />
            </div>

            <div>
              <div className="flex justify-between text-sm font-bold mb-1">
                <span>Chi phí biến đổi / sp (VC)</span>
                <span className="text-rose-600">{varCost}.000đ</span>
              </div>
              <input type="range" min={10} max={Math.min(55, price - 5)} step={2} value={Math.min(varCost, price - 5)} onChange={(e) => setVarCost(Number(e.target.value))} className="w-full accent-rose-500 cursor-pointer" />
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
              <strong>Số dư đảm phí (P − VC):</strong> <span className="text-slate-900 font-bold">{contribution}.000đ/sp</span> — mỗi ly bán ra đóng góp {contribution}.000đ để bù đắp chi phí cố định.
            </div>
          </div>

          <div className="rounded-2xl bg-[#0F172A] text-white p-4 space-y-1.5">
            <div className="text-xs font-extrabold uppercase text-amber-400">Sản lượng &amp; Doanh thu hòa vốn</div>
            <div className="text-3xl font-extrabold text-white">
              {breakEvenUnits.toLocaleString('vi-VN')} <span className="text-sm font-semibold text-slate-300">ly / tháng</span>
            </div>
            <div className="text-sm font-semibold text-sky-300">
              Doanh thu BEP: {(breakEvenRev / 1000).toLocaleString('vi-VN')} triệu đ (~{Math.ceil(breakEvenUnits / 30)} ly/ngày)
            </div>
          </div>
        </div>

        <div className="col-span-8 rounded-3xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-extrabold text-slate-900">Biểu đồ Doanh thu – Tổng chi phí (Đơn vị: Triệu đồng)</h3>
            <div className="flex gap-2 text-xs font-bold">
              <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-700">Q &lt; BEP: Lỗ</span>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">Q &gt; BEP: Lãi</span>
            </div>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 15, right: 25, left: 10, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="q" tick={{ fontSize: 13 }} label={{ value: 'Số lượng (ly)', position: 'insideBottomRight', offset: -5 }} />
                <YAxis tick={{ fontSize: 13 }} label={{ value: 'Triệu đồng', angle: -90, position: 'insideLeft' }} />
                <Tooltip formatter={(val) => `${val} triệu đ`} labelFormatter={(l) => `Sản lượng: ${l} ly`} />
                <Legend />
                <Line type="monotone" dataKey="revenue" name="Tổng doanh thu" stroke="#0EA5E9" strokeWidth={3.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="totalCost" name="Tổng chi phí" stroke="#F43F5E" strokeWidth={3.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="fixed" name="Chi phí cố định" stroke="#F59E0B" strokeWidth={2.5} strokeDasharray="6 6" dot={false} />
                <ReferenceDot x={breakEvenUnits} y={Math.round(breakEvenRev / 1000)} r={8} fill="#10B981" stroke="#0F172A" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SLIDE 17: MINI-GAME #2 ====================
export function Slide17() {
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
    <div className="w-full h-full bg-[#0F172A] text-white px-14 pt-9 pb-14 flex flex-col">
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

      <div className="rounded-3xl bg-slate-900 border border-slate-700 p-7 mb-5 flex items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
          <Gamepad2 className="w-9 h-9" />
        </div>
        <p className="text-2xl font-bold leading-relaxed text-white">{cur.text}</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-5">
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
