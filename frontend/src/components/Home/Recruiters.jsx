import { useState } from 'react';
import './Recruiters.css';

const recruiters = [
  { name: 'Royal Caribbean', logo: '/place/royal.webp' },
  { name: 'Malar Hospital', logo: '/place/malarhospital.webp' },
  { name: 'Sai Lab', logo: '/place/sailab.webp' },
  { name: 'Sodexo', logo: '/place/sodexo.webp' },
  { name: 'SVP', logo: '/place/svp.webp' },
  { name: 'Taj Hotels', logo: '/place/taj.webp' },
  { name: 'Sri Srinivasa', logo: '/place/srisrinivasa.webp' },
  { name: 'Sterling', logo: '/place/sterling.webp' },
  { name: 'IHG Hotels', logo: '/place/ihg.webp' },
  { name: 'Sudha Sundar', logo: '/place/sudhasundar.webp' },
  { name: "Domino's", logo: '/place/domino.webp' },
  { name: 'Micro Labs', logo: '/place/microlabs.webp' },
  { name: 'Off Record', logo: '/place/offrecord.webp' },
  { name: 'KFC', logo: '/place/kfc.webp' },
  { name: 'Carnival Cruise Line', logo: '/place/carnival.webp' },
  { name: 'Anandha', logo: '/place/anandha.webp' },
  { name: 'Costa Cruises', logo: '/place/costa.webp' },
  { name: 'DSF Grand Plaza', logo: '/place/dsf.webp' },
  { name: 'GRT Hotels & Resorts', logo: '/place/grt.webp' },
];

export default function Recruiters() {
  const [failedImages, setFailedImages] = useState({});
  const rowA = recruiters.slice(0, 10);
  const rowB = recruiters.slice(9);

  const renderRow = (items, prefix, isDuplicate) => (
    <div className="recruiters-grid" aria-hidden={isDuplicate || undefined}>
      {items.map((company, index) => {
        const hasFailed = Boolean(failedImages[company.name]);
        return (
          <div className="recruiter-logo-card" key={`${prefix}-${isDuplicate ? 'dup' : 'main'}-${company.name}-${index}`}>
            {!hasFailed ? (
              <>
                <img
                  src={company.logo}
                  alt={isDuplicate ? '' : company.name}
                  loading="lazy"
                  onError={() => setFailedImages((c) => ({ ...c, [company.name]: true }))}
                />
                <span className="recruiter-card-name">{company.name}</span>
              </>
            ) : (
              <span className="recruiter-fallback-name">{company.name}</span>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <section id="recruiters" className="recruiters-section" aria-labelledby="recruiters-heading">
      <div className="recruiters-head">
        <span className="recruiters-pill">Global &amp; Domestic Placement Partners</span>
        <h2 id="recruiters-heading" className="recruiters-heading">
          Prestigious Hospitality &amp; Healthcare Recruiters
        </h2>
      </div>

      <div className="recruiters-window ticker-mask">
        <div className="animate-marquee">
          {renderRow(rowA, 'rowA', false)}
          {renderRow(rowA, 'rowA', true)}
        </div>
      </div>

      <div className="recruiters-window ticker-mask mt-4">
        <div className="animate-marquee-reverse">
          {renderRow(rowB, 'rowB', false)}
          {renderRow(rowB, 'rowB', true)}
        </div>
      </div>
    </section>
  );
}
