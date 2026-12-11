import { useState } from 'react';
import PublicLayout from './PublicLayout';
import HeroSlider from './HeroSlider';
import StatCounter from './StatCounter';
import Academics from './Academics';
import CampusTourSection from './CampusTourSection';
import CampusLife from './CampusLife';
import SocialProofBar from './SocialProofBar';
import AdmissionContacts from './AdmissionContacts';
import Recruiters from './Recruiters';
import { STATS_BAND } from '../../data/home';

export default function HomePage() {
  const [toast, setToast] = useState(null);

  const showToast = (title, message, type = 'success') => {
    setToast({ title, message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.title === title ? null : prev));
    }, 4500);
  };

  return (
    <PublicLayout
      toast={toast}
      onDismissToast={() => setToast(null)}
      onNotify={showToast}
    >
      {/* 1. Royal Asymmetric 3D Stage Hero */}
      <div id="top">
        <HeroSlider />
      </div>

      {/* 2. Floating Prestige Metrics Band overlapping Hero */}
      <section aria-label="Institute statistics" className="relative z-10 -mt-12 pb-8">
        <div className="site-container">
          <div className="offset-shadow-card rounded-3xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[var(--line)] overflow-hidden">
            {STATS_BAND.map((stat, idx) => (
              <StatCounter key={stat.id} item={stat} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Academic Schools & Interactive Course Explorer */}
      <Academics />

      {/* 4. Dark Imperial Cinema Showcase — Why Oscar */}
      <CampusTourSection />

      {/* 5. 3D Tilt Interactive Bento Campus Gallery */}
      <div id="campus-life">
        <CampusLife />
      </div>

      {/* 6. Dual Counter-Scrolling Placement Partners + Google Rating Bar */}
      <Recruiters />

      <section aria-label="Community rating and channels" className="py-12 bg-[var(--bg)] border-b border-[var(--line)]">
        <div className="site-container">
          <SocialProofBar onNotify={showToast} />
        </div>
      </section>

      {/* 7. Split Regional Campus Locator & Interactive Map */}
      <div id="contact">
        <AdmissionContacts />
      </div>
    </PublicLayout>
  );
}
