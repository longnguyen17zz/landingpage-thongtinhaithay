import { teacherPhotos } from '../content/images';
import { track } from '../lib/analytics';

export function TeacherOverviewSection() {
  return (
    <section id="teachers" className="font-mulish bg-unset py-8 sm:py-10 lg:py-10 border-t border-slate-100">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-12">
          <h2 className="text-3xl font-black text-[#10243e] sm:text-4xl lg:text-5xl tracking-tight">
            Gặp gỡ 2 thầy - 2 chặng đường đồng hành & bứt phá
          </h2>
        </div>

        {/* 2 Teacher Columns Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* =========================================================
              COLUMN 1: THẦY PHÚC
             ========================================================= */}
          <div className="flex flex-col">
            {/* Visual Portrait Card with Giant Background Typo */}
            <div className="relative flex h-[350px] w-full flex-col items-center justify-end overflow-hidden sm:h-[400px] md:h-[440px]">
              {/* Giant Background Typography: THẦY PHÚC */}
              <div className="pointer-events-none absolute inset-x-0 top-2 flex flex-col items-center select-none z-0">
                <span className="text-2xl sm:text-2xl font-black tracking-[0.25em] text-[#c8102e] uppercase">
                  THẦY
                </span>
                <span className="font-heading text-7xl font-black tracking-tight text-[#c8102e] sm:text-8xl md:text-9xl lg:text-[112px] leading-none">
                  PHÚC
                </span>
              </div>

              {/* Cutout Portrait overlapping the text */}
              <div className="relative z-10 flex w-full justify-center">
                <img
                  src={teacherPhotos.phuc}
                  alt="Thầy Nguyễn Hữu Phúc"
                  className="h-72 w-auto max-w-[320px] object-contain object-bottom drop-shadow-[0_15px_35px_rgba(0,0,0,0.18)] sm:h-80 md:h-[370px] lg:h-[400px]"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Red Accent Divider Line */}
            <div className="w-full border-b-2 border-[#c8102e]" />

            {/* Text Information below Divider */}
            <div className="pt-5 sm:pt-6">
              <h3 className="text-xl sm:text-2xl font-black text-[#10243e] leading-snug">
                Thạc sĩ TESOL với hơn 12 năm kiến tạo thế hệ IELTS
              </h3>
              <p className="mt-1.5 text-sm sm:text-base font-medium text-slate-600">
                Chuyên gia thiết kế chương trình Cambridge & IELTS tại Việt Nam
              </p>

              {/* Stats Metrics (3 columns) */}
              <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-black text-[#c8102e] leading-none">
                    12+ Năm
                  </div>
                  <div className="mt-1.5 text-sm text-slate-500 font-medium leading-snug">
                    kinh nghiệm thiết kế chương trình giảng dạy
                  </div>
                </div>

                <div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-black text-[#c8102e] leading-none">
                    25.000+
                  </div>
                  <div className="mt-1.5 text-sm text-slate-500 font-medium leading-snug">
                    học viên bứt phá điểm số qua các dự án
                  </div>
                </div>

                <div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-black text-[#c8102e] leading-none">
                    20+
                  </div>
                  <div className="mt-1.5 text-sm text-slate-500 font-medium leading-snug">
                    trường, học viện đối tác
                  </div>
                </div>
              </div>

              {/* Badges / Pill Tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="inline-block rounded-full border border-red-300 bg-red-50/50 px-3.5 py-1 text-sm font-bold text-[#c8102e]">
                  Từ vựng kết nối · học từ không quên
                </span>
                <span className="inline-block rounded-full border border-red-300 bg-red-50/50 px-3.5 py-1 text-sm font-bold text-[#c8102e]">
                  Tám yếu tố ngữ pháp · biết sai ở đâu
                </span>
                <span className="inline-block rounded-full border border-red-300 bg-red-50/50 px-3.5 py-1 text-sm font-bold text-[#c8102e]">
                  Phát triển ý · hết bí ý
                </span>
              </div>

              {/* Link Xem hồ sơ đầy đủ */}
              <div className="mt-5">
                <a
                  href="#teacher-phuc"
                  className="text-base sm:text-base font-bold text-[#c8102e] hover:underline"
                >
                  Xem hồ sơ đầy đủ
                </a>
              </div>
            </div>
          </div>

          {/* =========================================================
              COLUMN 2: THẦY RILEY
             ========================================================= */}
          <div className="flex flex-col">
            {/* Visual Portrait Card with Giant Background Typo */}
            <div className="relative flex h-[350px] w-full flex-col items-center justify-end overflow-hidden sm:h-[400px] md:h-[440px]">
              {/* Giant Background Typography: THẦY RILEY */}
              <div className="pointer-events-none absolute inset-x-0 top-2 flex flex-col items-center select-none z-0">
                <span className="text-2xl sm:text-2xl font-black tracking-[0.25em] text-[#10243e] uppercase">
                  THẦY
                </span>
                <span className="font-heading text-7xl font-black tracking-tight text-[#10243e] sm:text-8xl md:text-9xl lg:text-[112px] leading-none">
                  RILEY
                </span>
              </div>

              {/* Cutout Portrait overlapping the text */}
              <div className="relative z-10 flex w-full justify-center">
                <img
                  src={teacherPhotos.riley}
                  alt="Thầy Grant J. Riley"
                  className="h-72 w-auto max-w-[320px] object-contain object-bottom drop-shadow-[0_15px_35px_rgba(0,0,0,0.18)] sm:h-80 md:h-[370px] lg:h-[400px]"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Navy Accent Divider Line */}
            <div className="w-full border-b-2 border-[#10243e]" />

            {/* Text Information below Divider */}
            <div className="pt-5 sm:pt-6">
              <h3 className="text-xl sm:text-2xl font-black text-[#10243e] leading-snug">
                Chuyên gia bản ngữ với kinh nghiệm chấm thi quốc tế
              </h3>
              <p className="mt-1.5 text-sm sm:text-base font-medium text-slate-600">
                Giảng viên người Anh · Cựu giám khảo chấm thi nói & viết
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
                Thầy Riley dạy các buổi Speaking, nhận xét bài Nói từng người.
              </p>

              {/* Stats Metrics (3 columns) */}
              <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-black text-[#10243e] leading-none">
                    Từ 2015
                  </div>
                  <div className="mt-1.5 text-sm text-slate-500 font-medium leading-snug">
                    dạy tiếng Anh tại Việt Nam
                  </div>
                </div>

                <div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-black text-[#10243e] leading-none">
                    140 giờ
                  </div>
                  <div className="mt-1.5 text-sm text-slate-500 font-medium leading-snug">
                    chứng chỉ giảng dạy TEFL
                  </div>
                </div>

                <div>
                  <div className="text-xl sm:text-2xl lg:text-3xl font-black text-[#10243e] leading-none">
                    Thạc sĩ
                  </div>
                  <div className="mt-1.5 text-sm text-slate-500 font-medium leading-snug">
                    loại Xuất sắc, Đại học Plymouth (Anh Quốc)
                  </div>
                </div>
              </div>

              {/* Link Xem hồ sơ đầy đủ */}
              <div className="mt-8 sm:mt-11">
                <a
                  href="#teacher-riley"
                  className="text-base sm:text-base font-bold text-[#10243e] hover:underline"
                >
                  Xem hồ sơ đầy đủ
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Action Bar */}
        <div className="mt-10 sm:mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
          <a
            href="#consultation"
            onClick={() => track('consultation_cta_click', { source: 'teacher_overview' })}
            className="inline-flex items-center justify-center rounded-full bg-[#c8102e] px-7 py-3 text-sm font-bold text-white shadow-md hover:bg-[#b00d27] hover:scale-[1.02] active:scale-[0.98] transition"
          >
            Đăng ký tư vấn ↓
          </a>
          <a
            href="#consultation"
            className="text-sm font-bold text-[#10243e] underline underline-offset-4 hover:text-[#c8102e] transition"
          >
            Hoặc nhắn Zalo
          </a>
        </div>
      </div>
    </section>
  );
}
