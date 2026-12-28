import { useCallback, useEffect, useState } from 'react';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  where,
} from 'firebase/firestore';
import { FirebaseProvider, useFirebase } from './contexts/FirebaseContext';
import { db } from './lib/firebase';
import {
  BUDGET_OPTIONS,
  DEFAULT_PROJECTS,
  DEFAULT_STUDIO_PROFILE,
  DEFAULT_TESTIMONIALS,
  type BudgetOption,
  type PortfolioProjectRecord,
  type StudioProfileRecord,
  type TestimonialRecord,
} from './lib/types';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { PricingSection } from './components/PricingSection';
import { AboutAndWhySection } from './components/AboutAndWhySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { StudioDrawer } from './components/StudioDrawer';

type DrawerTab = 'enquiries' | 'projects' | 'testimonials' | 'profile';

function PortfolioPage() {
  const { user, isAdmin } = useFirebase();
  const [projects, setProjects] = useState<PortfolioProjectRecord[]>(DEFAULT_PROJECTS);
  const [testimonials, setTestimonials] = useState<TestimonialRecord[]>(DEFAULT_TESTIMONIALS);
  const [studioProfile, setStudioProfile] = useState<StudioProfileRecord>(DEFAULT_STUDIO_PROFILE);
  const [selectedBudget, setSelectedBudget] = useState<BudgetOption>(BUDGET_OPTIONS[1]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>('enquiries');

  const loadPublicContent = useCallback(async () => {
    try {
      const [projSnap, testSnap, profileSnap] = await Promise.all([
        getDocs(query(collection(db, 'projects'), where('isPublished', '==', true), limit(24))),
        getDocs(query(collection(db, 'testimonials'), where('isPublished', '==', true), limit(24))),
        getDoc(doc(db, 'studio_settings', 'profile')),
      ]);

      if (!projSnap.empty) {
        const remoteProjects = projSnap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<PortfolioProjectRecord, 'id'>) }))
          .sort((a, b) => a.sortOrder - b.sortOrder);
        setProjects(remoteProjects);
      } else {
        setProjects(DEFAULT_PROJECTS);
      }

      if (!testSnap.empty) {
        const remoteTestimonials = testSnap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<TestimonialRecord, 'id'>) }))
          .sort((a, b) => a.sortOrder - b.sortOrder);
        setTestimonials(remoteTestimonials);
      } else {
        setTestimonials(DEFAULT_TESTIMONIALS);
      }

      if (profileSnap.exists()) {
        setStudioProfile(profileSnap.data() as StudioProfileRecord);
      }
    } catch {
      // Gracefully keep bundled studio defaults if offline or unavailable
    }
  }, []);

  useEffect(() => {
    void loadPublicContent();
  }, [loadPublicContent]);

  const openDrawer = (tab: DrawerTab = 'enquiries') => {
    setDrawerTab(tab);
    setDrawerOpen(true);
  };

  const handleSelectPlanForForm = (budget: BudgetOption) => {
    setSelectedBudget(budget);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F6] text-[#151A18]">
      <Navbar />
      <main className="flex-1">
        <HeroSection
          portraitUrl={studioProfile.portraitUrl}
          isAdmin={isAdmin}
          onEditPortrait={() => openDrawer('profile')}
        />
        <ServicesSection />
        <PortfolioSection projects={projects} />
        <PricingSection onSelectPlanForForm={handleSelectPlanForForm} />
        <AboutAndWhySection
          portraitUrl={studioProfile.portraitUrl}
          isAdmin={isAdmin}
          onEditPortrait={() => openDrawer('profile')}
        />
        <TestimonialsSection
          testimonials={testimonials}
          isAdmin={isAdmin}
          onEditTestimonials={() => openDrawer('testimonials')}
        />
        <ContactSection
          selectedBudget={selectedBudget}
          onOpenStudioDrawer={() => openDrawer('enquiries')}
        />
      </main>
      <Footer
        studioProfile={studioProfile}
        onOpenStudio={() => openDrawer('enquiries')}
        userSignedIn={Boolean(user)}
        isAdmin={isAdmin}
      />
      <StudioDrawer
        open={drawerOpen}
        initialTab={drawerTab}
        onClose={() => setDrawerOpen(false)}
        projects={projects}
        testimonials={testimonials}
        studioProfile={studioProfile}
        onDataChanged={loadPublicContent}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <FirebaseProvider>
        <PortfolioPage />
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
