import { teachers } from '../content/siteContent';
import { teacherPhotos } from '../content/images';

export function TeacherOverviewSection() {
  return (
    <section id="teachers" className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">
            Hai thầy – Hai góc nhìn – Cùng giúp bạn tiến bộ
          </h2>
          <p className="mt-3 text-base text-ink/70">
            Mỗi thầy có vai trò và chuyên môn riêng, cùng bổ trợ để bạn nhìn rõ vấn đề và tìm
            đúng hướng cải thiện.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
          {teachers.map((teacher, i) => (
            <article
              key={teacher.id}
              className={`flex flex-col items-center gap-5 rounded-card bg-white p-6 text-center shadow-card sm:flex-row sm:items-start sm:text-left ${
                i === 1 ? 'sm:flex-row-reverse sm:text-right' : ''
              }`}
            >
              <img
                src={teacherPhotos[teacher.photoKey]}
                alt={`${teacher.name} — ${teacher.title}`}
                className="h-28 w-28 shrink-0 rounded-2xl object-cover sm:h-32 sm:w-32"
              />
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-extrabold text-navy">{teacher.name}</h3>
                <p className="text-sm font-bold text-pps-red">{teacher.title}</p>
                {teacher.shortIntro.map((line) => (
                  <p key={line} className="text-sm text-ink/70">
                    {line}
                  </p>
                ))}
                <a
                  href={`#${teacher.id === 'phuc' ? 'teacher-phuc' : 'teacher-riley'}`}
                  className={`mt-2 inline-flex items-center gap-1 self-center text-sm font-bold text-pps-red hover:underline ${
                    i === 1 ? 'sm:self-end' : 'sm:self-start'
                  }`}
                >
                  Tìm hiểu thêm →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
