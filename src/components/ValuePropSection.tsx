function TargetIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#c8102e]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TrendingChartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-[#c8102e]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 3v18h18" />
      <path d="M19 8l-5 5-4-4-3 3" />
      <path d="M14 8h5v5" />
      <rect x="6.5" y="14" width="2.5" height="5" rx="0.5" fill="currentColor" fillOpacity="0.25" />
      <rect x="11" y="11" width="2.5" height="8" rx="0.5" fill="currentColor" fillOpacity="0.25" />
      <rect x="15.5" y="7.5" width="2.5" height="11.5" rx="0.5" fill="currentColor" fillOpacity="0.25" />
    </svg>
  );
}

const items = [
  {
    icon: TargetIcon,
    title: 'Nhận diện đúng vấn đề',
    description: 'Phát hiện lỗi sai và hiểu rõ điểm yếu của bạn.',
  },
  {
    icon: TrendingChartIcon,
    title: 'Định hướng cách cải thiện',
    description: 'Học đúng trọng tâm, tiến bộ vững chắc hơn.',
  },
];

export function ValuePropSection() {
  return (
    <section className="bg-white pt-2 pb-6 sm:pb-8">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Section Heading */}
        <h2 className="text-center font-heading text-lg font-black uppercase tracking-wide text-[#0f1b3d] sm:text-2xl md:text-[26px]">
          HAI THẦY – HAI GÓC NHÌN – CÙNG GIÚP BẠN TIẾN BỘ
        </h2>

        {/* 2 Feature Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
          {items.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-sm transition hover:shadow-md"
            >
              <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-red-50 text-[#c8102e] shadow-inner sm:h-14 sm:w-14">
                <Icon />
              </span>
              <div>
                <p className="text-base font-bold text-[#0f1b3d] sm:text-lg">{title}</p>
                <p className="mt-0.5 text-xs font-medium text-slate-500 sm:text-sm">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
