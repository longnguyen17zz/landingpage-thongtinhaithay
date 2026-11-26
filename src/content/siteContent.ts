// Central content model for the PPS Vietnam IELTS landing page.
// Fields marked NEED OWNER CONFIRMATION must not be published as-is;
// see docs/landing-rebuild/02-content-fact-sheet.md and 03-missing-assets.md.

export const brand = {
  name: 'PPS Vietnam IELTS',
};

export const nav = [
  { label: 'Hai thầy', href: '#teachers' },
  { label: 'Cách học', href: '#learning-path' },
  { label: 'Hỏi đáp', href: '#faq' },
  { label: 'Đăng ký tư vấn', href: '#consultation' },
];

export const hero = {
  eyebrow: 'PPS Expert Story',
  headline: 'HỌC IELTS MÃI CHƯA TIẾN BỘ?',
  supporting:
    'Có thể bạn chưa tìm đúng chỗ cần sửa. Hai thầy sẽ giúp bạn gỡ rối và tìm hướng học phù hợp.',
  primaryCta: { label: 'TÌM HIỂU HAI THẦY', href: '#teachers' },
  secondaryCta: { label: 'Đăng ký tư vấn', href: '#consultation' },
};

export type Teacher = {
  id: 'phuc' | 'riley';
  name: string;
  title: string;
  /** Short supporting line shown under the hero badge — verbatim from the Product Owner's reference design. */
  heroNote: string;
  shortIntro: string[];
  photoKey: 'phuc' | 'riley';
  facts: { label: string; confirmed: boolean }[];
};

export const teachers: Teacher[] = [
  {
    id: 'phuc',
    name: 'Thầy Nguyễn Hữu Phúc',
    title: 'Thạc sĩ TESOL - G.Đ học thuật PPS',
    heroNote: 'Đóng vai trò như cố vấn học tập chỉ ra vì sao bạn sai, và nên học gì trước.',
    shortIntro: [
      'Người xây dựng phương pháp học tiếng Anh có hệ thống.',
      'Giúp bạn hiểu mình đang học gì và nên học gì trước.',
    ],
    photoKey: 'phuc' as const,
    facts: [
      { label: 'Thạc sĩ TESOL', confirmed: false },
      { label: 'Hơn 12 năm đồng hành cùng chương trình Cambridge và IELTS', confirmed: false },
      { label: 'Đồng hành cùng hơn 10.000 học viên', confirmed: false },
      { label: 'Cộng tác với hơn 20 trường/học viện', confirmed: false },
    ],
  },
  {
    id: 'riley',
    name: 'Thầy Grant J. Riley',
    title: 'Cựu giám khảo chấm IELTS Speaking',
    heroNote: 'Nghe bài nói của bạn, nhận ra điểm cần cải thiện.',
    shortIntro: [
      'Kinh nghiệm giảng dạy tại Việt Nam và vai trò đánh giá IELTS Speaking.',
      'Giúp bạn nhận diện điểm cần cải thiện và phát triển kỹ năng nói tự tin hơn.',
    ],
    photoKey: 'riley' as const,
    facts: [
      { label: 'Cựu giám khảo IELTS (chức danh/phạm vi cần xác minh)', confirmed: false },
      { label: 'Nhiều năm kinh nghiệm giảng dạy IELTS tại Việt Nam', confirmed: false },
    ],
  },
];

export const teacherDeepDive = {
  phuc: {
    anchor: 'teacher-phuc',
    headline: 'Học đúng cách với phương pháp khoa học',
    copy:
      'Thầy Phúc giúp bạn nhìn rõ mình đang học gì, vì sao cần học và làm thế nào để vận dụng kiến thức vào thực tế.',
    bullets: [
      'Xây dựng nền tảng học tập có hệ thống.',
      'Nhận diện vấn đề trong cách học.',
      'Kết nối kiến thức với việc sử dụng tiếng Anh.',
      'Hiểu quy tắc và vận dụng thay vì ghi nhớ rời rạc.',
    ],
    video: {
      title: 'Thầy Phúc chia sẻ phương pháp học',
      description: 'Video giới thiệu phương pháp học tiếng Anh có hệ thống của thầy Phúc.',
      // NEED OWNER CONFIRMATION — no real video URL supplied yet.
      url: null as string | null,
      posterKey: 'phuc' as const,
    },
  },
  riley: {
    anchor: 'teacher-riley',
    headline: 'Nhận xét chính xác. Phát triển vượt bậc.',
    copy:
      'Thầy Riley giúp bạn nhìn lại cách sử dụng tiếng Anh trong bài thi và giao tiếp, nhận diện điểm cần cải thiện và phát triển câu trả lời rõ ràng hơn.',
    bullets: [
      'Góc nhìn đánh giá chuẩn xác năng lực IELTS Speaking.',
      'Nhận diện điểm mạnh và điểm cần cải thiện.',
      'Feedback cách phát triển câu trả lời tự nhiên.',
      'Hướng dẫn thực hành và phản xạ trực tiếp.',
    ],
    video: {
      title: 'Thầy Riley chia sẻ góc nhìn đánh giá IELTS Speaking',
      description: 'Video nhận xét và hướng dẫn cải thiện kỹ năng Speaking.',
      // NEED OWNER CONFIRMATION — no real video URL supplied yet.
      url: null as string | null,
      posterKey: 'riley' as const,
    },
  },
};

export const learningPath = {
  headline: 'Lộ trình rõ ràng — Bước tiến vững chắc',
  secondaryCta: { label: 'Khám phá lộ trình phù hợp', href: '#consultation' },
  steps: [
    {
      title: 'Xây dựng nền tảng',
      description: 'Xác định điểm xuất phát và củng cố kiến thức ngữ pháp & từ vựng.',
    },
    {
      title: 'Phát triển kỹ năng',
      description: 'Luyện nghe, nói, đọc, viết theo mục tiêu cá nhân.',
    },
    {
      title: 'Luyện tập IELTS',
      description: 'Thực hành đề thi thật và nhận phản hồi theo mục tiêu.',
    },
  ],
};

export type StudentResult = {
  name: string;
  quote: string;
  scoreLabel: string;
  verified: boolean;
};

// Placeholder only — awaiting approved, verifiable results from Product Owner.
// NEED OWNER CONFIRMATION before this section can publish real data.
export const studentResults: StudentResult[] = [
  {
    name: 'Học viên PPS (placeholder)',
    quote:
      'Nội dung minh hoạ — cần thay bằng testimonial thật đã được học viên đồng ý sử dụng.',
    scoreLabel: 'Kết quả cần xác minh',
    verified: false,
  },
];

export const faqs = [
  {
    question: 'Phương pháp có phù hợp với người mất gốc không?',
    answer:
      'Lộ trình bắt đầu từ việc xác định điểm xuất phát của từng người học trước khi xây dựng kế hoạch học phù hợp. NEED OWNER CONFIRMATION cho nội dung chi tiết dành riêng cho người mất gốc.',
  },
  {
    question: 'Chương trình có phù hợp với người luyện IELTS không?',
    answer:
      'Có. Giai đoạn luyện tập IELTS trong lộ trình tập trung vào thực hành đề thi và nhận phản hồi theo mục tiêu band điểm. NEED OWNER CONFIRMATION cho chi tiết chương trình cụ thể.',
  },
  {
    question: 'Hai thầy tham gia giảng dạy/feedback như thế nào?',
    answer:
      'Thông tin về hình thức tham gia trực tiếp (giảng dạy, review, feedback định kỳ...) cần Product Owner xác nhận trước khi công bố. NEED OWNER CONFIRMATION.',
  },
  {
    question: 'Tôi có thể xem video hoặc trải nghiệm trước không?',
    answer:
      'Bạn có thể xem video giới thiệu phương pháp của hai thầy ngay trong trang. Một số video đang chờ Product Owner cung cấp (xem mục video tương ứng).',
  },
  {
    question: 'Sau khi đăng ký tư vấn, PPS sẽ liên hệ như thế nào?',
    answer:
      'Đội ngũ PPS sẽ liên hệ qua số điện thoại bạn cung cấp để trao đổi về mục tiêu và hướng học phù hợp. Thời gian phản hồi cụ thể cần Product Owner xác nhận. NEED OWNER CONFIRMATION.',
  },
  {
    question: 'Tôi tìm hiểu học phí và lịch học ở đâu?',
    answer:
      'Thông tin học phí và lịch học sẽ được tư vấn viên trao đổi trực tiếp sau khi bạn đăng ký tư vấn. NEED OWNER CONFIRMATION cho trang/kênh công bố học phí chính thức (nếu có).',
  },
];

export const consultation = {
  headline: 'Bắt đầu hành trình học IELTS cùng hai thầy',
  copy: 'Để lại thông tin, PPS sẽ liên hệ trao đổi về mục tiêu và hướng học phù hợp.',
  submitLabel: 'ĐĂNG KÝ TƯ VẤN',
  goals: ['IELTS', 'Cambridge', 'Giao tiếp', 'Khác'],
  privacyNote:
    'Thông tin của bạn chỉ được PPS Vietnam IELTS sử dụng để liên hệ tư vấn và không chia sẻ cho bên thứ ba ngoài mục đích này.',
};

export const footer = {
  brandName: 'PPS Vietnam IELTS',
  links: [
    { label: 'Hai thầy', href: '#teachers' },
    { label: 'Lộ trình', href: '#learning-path' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Đăng ký tư vấn', href: '#consultation' },
  ],
  // NEED OWNER CONFIRMATION — no official contact info supplied yet.
  contact: null as { phone?: string; email?: string; address?: string } | null,
  copyright: `© ${new Date().getFullYear()} PPS Vietnam IELTS. All rights reserved.`,
};
