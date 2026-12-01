import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BenefitsAndEstimatorSection } from './components/BenefitsAndEstimatorSection';
import { ContactSection } from './components/ContactSection';
import { CtaBanner } from './components/CtaBanner';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { SolutionsSection } from './components/SolutionsSection';
import { SurveyModal } from './components/SurveyModal';
import { UpdateSoonPage } from './components/UpdateSoonPage';
import { WhyChooseSection } from './components/WhyChooseSection';
import { SurveyPrefill } from './utils/whatsapp';

// Set to false when ready to publish the full website
const SHOW_UPDATE_SOON = true;

export function App() {
  const [surveyModalOpen, setSurveyModalOpen] = useState(false);
  const [surveyPrefill, setSurveyPrefill] = useState<SurveyPrefill | undefined>(undefined);

  if (SHOW_UPDATE_SOON) {
    return <UpdateSoonPage />;
  }

  const openSurveyModal = (prefill?: SurveyPrefill) => {
    setSurveyPrefill(prefill);
    setSurveyModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar onOpenSurvey={() => openSurveyModal()} />

      <main>
        <HeroSection onOpenSurvey={() => openSurveyModal()} />
        <AboutSection />
        <SolutionsSection
          onSelectServiceForSurvey={(serviceTitle) => openSurveyModal({ serviceType: serviceTitle })}
        />
        <WhyChooseSection onOpenSurvey={() => openSurveyModal()} />
        <BenefitsAndEstimatorSection
          onEstimateSurvey={(prefill) => openSurveyModal(prefill)}
        />
        <ProcessSection />
        <CtaBanner onOpenSurvey={() => openSurveyModal()} />
        <ContactSection prefill={surveyPrefill} />
      </main>

      <Footer />
      <FloatingWhatsApp />

      <SurveyModal
        isOpen={surveyModalOpen}
        onClose={() => setSurveyModalOpen(false)}
        prefill={surveyPrefill}
      />
    </div>
  );
}

export default App;
