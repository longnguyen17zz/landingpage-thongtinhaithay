import { SiteHeader } from './components/SiteHeader';
import { HeroSection } from './components/HeroSection';
import { ValuePropSection } from './components/ValuePropSection';
import { QuickCtaBar } from './components/QuickCtaBar';
import { TeacherOverviewSection } from './components/TeacherOverviewSection';
import { TeacherDeepDiveSection } from './components/TeacherDeepDiveSection';
import { LearningPathSection } from './components/LearningPathSection';
import { StudentResultsSection } from './components/StudentResultsSection';
import { FAQSection } from './components/FAQSection';
import { ConsultationCTASection } from './components/ConsultationCTASection';
import { SiteFooter } from './components/SiteFooter';
import { teacherDeepDive } from './content/siteContent';

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <SiteHeader />
      <main>
        <HeroSection />
        <ValuePropSection />
        <QuickCtaBar />
        <TeacherOverviewSection />
        <TeacherDeepDiveSection
          anchor={teacherDeepDive.phuc.anchor}
          eyebrow="Thầy Nguyễn Hữu Phúc"
          headline={teacherDeepDive.phuc.headline}
          copy={teacherDeepDive.phuc.copy}
          bullets={teacherDeepDive.phuc.bullets}
          video={teacherDeepDive.phuc.video}
          tone="red"
        />
        <TeacherDeepDiveSection
          anchor={teacherDeepDive.riley.anchor}
          eyebrow="Thầy Grant J. Riley"
          headline={teacherDeepDive.riley.headline}
          copy={teacherDeepDive.riley.copy}
          bullets={teacherDeepDive.riley.bullets}
          video={teacherDeepDive.riley.video}
          tone="navy"
          reverse
        />
        <LearningPathSection />
        <StudentResultsSection />
        <FAQSection />
        <ConsultationCTASection />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
