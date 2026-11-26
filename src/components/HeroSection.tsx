import { teachers } from '../content/siteContent';
import { teacherPhotos } from '../content/images';
import { track } from '../lib/analytics';

// Subtle spark accents flanking the headline
function SparkBurst({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" stroke="#ffc20e" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
      <line x1="14" y1="3" x2="14" y2="9" />
      <line x1="5" y1="7" x2="10" y2="12" />
      <line x1="23" y1="7" x2="18" y2="12" />
    </svg>
  );
}

function HandwrittenCallout({
  align,
}: {
  align: 'left' | 'right';
}) {
  const isLeft = align === 'left';
  const filterId = isLeft ? 'shadow-phuc-callout' : 'shadow-riley-callout';
  const pathId = isLeft ? 'curve-phuc-text' : 'curve-riley-text';

  if (isLeft) {
    // Thầy Phúc: Nằm ở khoảng trống trên cao bên vai phải, vòm cong rộng thoáng không bao giờ bị cắt chữ, mũi tên móc ngược (↩)
    return (
      <div className="pointer-events-none absolute -top-4 sm:-top-2 md:top-0 lg:top-1 -right-16 sm:-right-24 md:-right-32 lg:-right-36 z-30 w-[270px] sm:w-[300px] md:w-[330px] h-[120px] sm:h-[130px] md:h-[140px] select-none overflow-visible rotate-[-3deg]">
        <svg viewBox="0 0 320 130" className="w-full h-full overflow-visible" fill="none" aria-hidden="true">
          <defs>
            <filter id={filterId} x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="3.5" floodColor="#000000" floodOpacity="0.95" />
            </filter>
            {/* Đường cung vòm mở rộng 300px giúp chữ thoải mái không bao giờ bị hụt/mất chữ cái đầu và cuối */}
            <path id={pathId} d="M 15 48 C 95 14, 225 14, 305 48" />
          </defs>

          {/* Dòng chữ viết tay bút dạ Patrick Hand to rõ, nguyên vẹn 100% */}
          <text
            filter={`url(#${filterId})`}
            style={{
              fontFamily: "'Patrick Hand', 'Segoe Print', cursive, sans-serif",
              fontStyle: 'italic',
              fontSize: '29px',
              fontWeight: 700,
              fill: '#ffffff',
              stroke: '#10243e',
              strokeWidth: '0.9px',
              paintOrder: 'stroke fill',
              letterSpacing: '0.5px',
            }}
          >
            <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
              Thầy Nguyễn Hữu Phúc
            </textPath>
          </text>

          {/* Mũi tên doodle dạng móc ngược (scoop hook ↩) uốn xuống dưới và móc sang trái vào thầy Phúc */}
          <g filter={`url(#${filterId})`} stroke="#ffc20e" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            {/* Thân mũi tên móc ngược từ dưới chữ Phúc */}
            <path d="M 235 54 C 240 92, 160 115, 75 102" />
            {/* Đầu mũi tên vẽ tay 2 nét chỉ sang trái vào thầy */}
            <path d="M 92 90 L 75 102 L 90 114" />
          </g>
        </svg>
      </div>
    );
  }

  // Thầy Riley: Nằm ở khoảng trống trên cao bên vai trái, vòm cong rộng thoáng không bao giờ bị cắt chữ, mũi tên móc ngược (↪)
  return (
    <div className="pointer-events-none absolute -top-4 sm:-top-2 md:top-0 lg:top-1 -left-16 sm:-left-24 md:-left-32 lg:-left-36 z-30 w-[270px] sm:w-[300px] md:w-[330px] h-[120px] sm:h-[130px] md:h-[140px] select-none overflow-visible rotate-[3deg]">
      <svg viewBox="0 0 320 130" className="w-full h-full overflow-visible" fill="none" aria-hidden="true">
        <defs>
          <filter id={filterId} x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="2.5" stdDeviation="3.5" floodColor="#000000" floodOpacity="0.95" />
          </filter>
          {/* Đường cung vòm mở rộng 300px giúp chữ thoải mái không bao giờ bị hụt/mất chữ cái đầu và cuối */}
          <path id={pathId} d="M 15 48 C 95 14, 225 14, 305 48" />
        </defs>

        {/* Dòng chữ viết tay bút dạ Patrick Hand to rõ, nguyên vẹn 100% */}
        <text
          filter={`url(#${filterId})`}
          style={{
            fontFamily: "'Patrick Hand', 'Segoe Print', cursive, sans-serif",
            fontStyle: 'italic',
            fontSize: '29px',
            fontWeight: 700,
            fill: '#ffffff',
            stroke: '#10243e',
            strokeWidth: '0.9px',
            paintOrder: 'stroke fill',
            letterSpacing: '0.5px',
          }}
        >
          <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
            Thầy Grant J. Riley
          </textPath>
        </text>

        {/* Mũi tên doodle dạng móc ngược (scoop hook ↪) uốn xuống dưới và móc sang phải vào thầy Riley */}
        <g filter={`url(#${filterId})`} stroke="#ffc20e" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Thân mũi tên móc ngược từ dưới chữ Thầy */}
          <path d="M 85 54 C 80 92, 160 115, 245 102" />
          {/* Đầu mũi tên vẽ tay 2 nét chỉ sang phải vào thầy */}
          <path d="M 228 90 L 245 102 L 230 114" />
        </g>
      </svg>
    </div>
  );
}

function TeacherCard({
  photoKey,
  name,
  title,
  note,
  align,
}: {
  photoKey: 'phuc' | 'riley';
  name: string;
  title: string;
  note: string;
  align: 'left' | 'right';
}) {
  const isLeft = align === 'left';

  return (
    <div
      className={`relative mx-auto flex w-full max-w-[360px] sm:max-w-[420px] md:max-w-[460px] lg:max-w-[500px] flex-col items-center text-center ${
        isLeft ? 'md:ml-0 md:mr-auto' : 'md:ml-auto md:mr-0'
      }`}
    >
      {/* Character cutout portrait with Handwritten Callout & Arrow */}
      <div className="relative z-10 flex w-full justify-center">
        <HandwrittenCallout align={align} />

        <img
          src={teacherPhotos[photoKey]}
          alt={`${name} — ${title}`}
          className="h-72 w-auto max-w-[300px] object-contain object-bottom drop-shadow-[0_22px_45px_rgba(0,0,0,0.55)] sm:h-80 sm:max-w-[340px] md:h-[390px] md:max-w-[380px] lg:h-[440px] lg:max-w-[430px] xl:h-[480px] xl:max-w-[460px]"
          loading="eager"
        />
      </div>

      {/* Floating Typography (Dạng chữ nổi sang trọng) */}
      <div className="relative z-20 -mt-4 sm:-mt-6 flex flex-col items-center text-center px-1 sm:px-2 w-full max-w-[380px] sm:max-w-[440px] md:max-w-[480px] lg:max-w-[520px]">
        {/* Highlighted Info Pod to make details big & pop out */}
        <div className="w-full rounded-2xl bg-black/45 px-4 sm:px-6 py-3.5 backdrop-blur-md border border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          {/* Qualification / Title in vivid brand yellow on a single line */}
          <p className="text-sm sm:text-base md:text-base lg:text-[17px] font-black text-[#ffc20e] leading-snug tracking-normal sm:tracking-wide drop-shadow-sm whitespace-nowrap">
            {title}
          </p>

          {/* Short Note in crisp, readable white text */}
          <p className="mt-1.5 text-xs sm:text-sm md:text-[15px] font-medium leading-relaxed text-white/95 drop-shadow-sm">
            {note}
          </p>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const [phuc, riley] = teachers;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#ffffff] via-[#000000] to-[#aaa9a9] text-white pb-6 sm:pb-8 md:pb-10 lg:pb-12"
    >
      {/* Infinite Diagonal Running Marquee Watermark Ticker (chạy chéo màn hình) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex flex-col justify-center items-center overflow-hidden select-none"
      >
        <div className="w-[240%] -rotate-12 flex flex-col gap-6 opacity-[0.06] sm:opacity-[0.07]">
          {/* Track 1: HỌC CÙNG HAI THẦY • IELTS */}
          <div className="animate-marquee flex items-center whitespace-nowrap text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-black uppercase tracking-[0.22em] text-white">
            <span className="shrink-0 pr-12">
              HỌC CÙNG HAI THẦY • IELTS • HỌC CÙNG HAI THẦY • IELTS • HỌC CÙNG HAI THẦY • IELTS •&nbsp;
            </span>
            <span className="shrink-0 pr-12">
              HỌC CÙNG HAI THẦY • IELTS • HỌC CÙNG HAI THẦY • IELTS • HỌC CÙNG HAI THẦY • IELTS •&nbsp;
            </span>
          </div>

          {/* Track 2: IELTS PPS VIETNAM • HỌC CÙNG HAI THẦY (reverse direction) */}
          <div className="animate-marquee-reverse flex items-center whitespace-nowrap text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase tracking-[0.28em] text-white/80">
            <span className="shrink-0 pr-12">
              IELTS PPS VIETNAM • HỌC CÙNG HAI THẦY • IELTS PPS VIETNAM • HỌC CÙNG HAI THẦY •&nbsp;
            </span>
            <span className="shrink-0 pr-12">
              IELTS PPS VIETNAM • HỌC CÙNG HAI THẦY • IELTS PPS VIETNAM • HỌC CÙNG HAI THẦY •&nbsp;
            </span>
          </div>
        </div>
      </div>

      {/* Subtle background glow/texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 20%, white 1.5px, transparent 1.5px)',
          backgroundSize: '36px 36px',
        }}
        aria-hidden="true"
      />

      {/* Main Grid: Widened layout with top breathing room for curved text callouts */}
      <div className="relative z-20 mx-auto grid max-w-[1560px] grid-cols-1 items-end gap-6 px-4 pt-4 sm:px-6 md:grid-cols-[minmax(0,420px)_1fr_minmax(0,420px)] md:gap-4 md:pt-7 lg:grid-cols-[minmax(0,460px)_1fr_minmax(0,460px)] lg:gap-8 xl:grid-cols-[minmax(0,500px)_1fr_minmax(0,500px)] xl:px-8">
        {/* Left Column: Thầy Nguyễn Hữu Phúc */}
        <div className="order-2 md:order-1 md:justify-self-start w-full">
          <TeacherCard
            photoKey={phuc.photoKey}
            name={phuc.name}
            title={phuc.title}
            note={phuc.heroNote}
            align="left"
          />
        </div>

        {/* Center Column: Typography, Sparkles, CTAs */}
        <div className="order-1 text-center md:order-2 px-2 sm:px-4 mb-8 md:mb-8">
          {/* Main Headline with burst rays */}
          <div className="relative inline-block">
            {/* Left burst ray */}
            <SparkBurst className="absolute -left-8 -top-5 h-9 w-9 text-pps-yellow sm:-left-11 sm:-top-6 sm:h-11 sm:w-11 md:-left-13 md:h-12 md:w-12 rotate-[-30deg]" />

            <h1 className="font-heading tracking-tight leading-none">
              <span className="block text-3xl font-black text-white sm:text-4xl md:text-5xl lg:text-[56px] xl:text-[66px] drop-shadow-md whitespace-nowrap">
                HỌC IELTS
              </span>
              <span className="relative mt-2 sm:mt-3 block text-2xl font-black text-[#ffc20e] italic sm:text-4xl md:text-5xl lg:text-[52px] xl:text-[60px] drop-shadow-md whitespace-nowrap">
                MÃI CHƯA TĂNG BAND?
              </span>
            </h1>

            {/* Right burst ray */}
            <SparkBurst className="absolute -right-8 -top-5 h-9 w-9 text-pps-yellow sm:-right-11 sm:-top-6 sm:h-11 sm:w-11 md:-right-13 md:h-12 md:w-12 rotate-[30deg]" />

            {/* Double curved yellow brush stroke swoosh under "MÃI CHƯA TIẾN BỘ?" */}
            <div className="mx-auto mt-0.5 sm:mt-1 flex flex-col items-center gap-0.5">
              <svg
                viewBox="0 0 340 16"
                className="h-3.5 w-64 text-[#ffc20e] sm:h-4 sm:w-80 md:w-96 lg:w-[440px] xl:w-[500px]"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M4 10 C 90 2, 250 2, 336 10 C 250 5, 90 5, 4 10 Z" />
              </svg>
              <svg
                viewBox="0 0 280 10"
                className="h-2.5 w-52 text-[#ffc20e] opacity-85 sm:w-64 md:w-80 lg:w-[360px] xl:w-[410px]"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M4 7 C 70 2, 210 2, 276 7 C 210 4, 70 4, 4 7 Z" />
              </svg>
            </div>
          </div>

          {/* Supporting Copy with Prominent Highlight Markers */}
          <div className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl md:text-[22px] font-semibold leading-relaxed text-white drop-shadow-md">
            <p className="tracking-wide">Có thể bạn chưa tìm đúng chỗ cần sửa.</p>
            <p className="mt-2.5 tracking-wide flex flex-wrap items-center justify-center gap-2">
              <span className="inline-block rounded-lg bg-[#ffc20e] px-3.5 py-1 text-base sm:text-lg md:text-xl font-black text-[#1a1a2e] shadow-[0_4px_16px_rgba(255,194,14,0.55)] scale-105">
                Hai thầy
              </span>
              <span>sẽ giúp bạn</span>
              <span className="font-black text-[#ffc20e] underline decoration-[#ffc20e] decoration-[2.5px] underline-offset-4 drop-shadow-[0_2px_8px_rgba(255,194,14,0.3)]">
                gỡ rối
              </span>
              <span>và</span>
              <span className="font-black text-[#ffc20e] underline decoration-[#ffc20e] decoration-[2.5px] underline-offset-4 drop-shadow-[0_2px_8px_rgba(255,194,14,0.3)]">
                tìm hướng học
              </span>
              <span>phù hợp.</span>
            </p>
          </div>

          {/* Single Focused Hero CTA */}
          <div className="mt-8 flex justify-center">
            <a
              href="#consultation"
              onClick={() => track('consultation_cta_click', { source: 'hero' })}
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-full bg-[#ffc20e] px-10 py-4.5 text-base sm:text-lg md:text-xl font-black text-[#1a1a2e] animate-cta-pulse transition-all duration-300 hover:brightness-105 hover:scale-105 active:scale-95 shadow-[0_12px_30px_rgba(255,194,14,0.45)] whitespace-nowrap"
            >
              {/* Shimmer Light Streak */}
              <div
                className="pointer-events-none absolute inset-0 -top-2 -bottom-2 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent animate-shimmer"
                aria-hidden="true"
              />

              <span className="relative z-10 tracking-wider uppercase">ĐĂNG KÝ TƯ VẤN NGAY</span>
              <span className="relative z-10 inline-block text-xl font-black transition-transform duration-300 group-hover:translate-x-1.5 animate-nudge-arrow">
                →
              </span>
            </a>
          </div>
        </div>

        {/* Right Column: Thầy Grant J. Riley */}
        <div className="order-3 md:justify-self-end w-full">
          <TeacherCard
            photoKey={riley.photoKey}
            name={riley.name}
            title={riley.title}
            note={riley.heroNote}
            align="right"
          />
        </div>
      </div>

      {/* Smooth Curved Wave transition at the bottom */}
      <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none z-10 pointer-events-none">
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-12 sm:h-16 md:h-20"
          preserveAspectRatio="none"
        >
          <path
            d="M0,45 C280,85 500,10 720,45 C980,80 1200,15 1440,42 L1440,96 L0,96 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
}
