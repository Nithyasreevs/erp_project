import { useEffect, useState } from 'react';
import { Expand, Sparkles, X } from 'lucide-react';
import { IMAGES } from '../../data/images';
import AnimatedPhoto from '../Shared/AnimatedPhoto';
import TiltCard from '../Shared/TiltCard';
import Reveal from './Reveal';
import './CampusLife.css';

const BENTO_GALLERY = [
  {
    id: 'sim-ward',
    title: 'Hospital Simulation Ward',
    tag: 'Paramedical Lab',
    desc: 'Clinical bedside ward with simulation manikins, vitals monitoring & nursing practice.',
    image: IMAGES.gallery1.src,
    spanClass: 'bento-span-feature',
  },
  {
    id: 'fnb',
    title: 'F&B Service Studio',
    tag: 'Hospitality',
    desc: 'Fine dining table service, banquet artistry & bakery showcase.',
    image: IMAGES.gallery2.src,
    spanClass: 'bento-span-std',
  },
  {
    id: 'diag',
    title: 'Diagnostic Skill Lab',
    tag: 'DMLT',
    desc: 'Microscopy, haematology & biochemistry analysers.',
    image: IMAGES.gallery3.src,
    spanClass: 'bento-span-std',
  },
  {
    id: 'kitchen',
    title: 'Commercial Kitchen Bays',
    tag: 'Culinary',
    desc: 'Stainless-steel culinary stations for daily trade drills.',
    image: '/images/campus/kitchen.jpg',
    spanClass: 'bento-span-std',
  },
  {
    id: 'events',
    title: 'Culinary Fests & Convocation',
    tag: 'Campus Life',
    desc: 'Annual food festivals, seminars & graduation honours.',
    image: IMAGES.gallery6.src,
    spanClass: 'bento-span-wide',
  },
  {
    id: 'library',
    title: 'Reference Library Lounge',
    tag: 'Academics',
    desc: 'Curated culinary, medical & statutory exam collections.',
    image: IMAGES.gallery4.src,
    spanClass: 'bento-span-std',
  },
];

export default function CampusLife() {
  const [selectedCard, setSelectedCard] = useState(null);

  useEffect(() => {
    if (!selectedCard) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCard(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selectedCard]);

  return (
    <section id="campus-showcase" className="royal-bento-section" aria-labelledby="campus-life-heading">
      <div className="site-container">
        <Reveal>
          <div className="royal-sec-head">
            <span className="royal-sec-eyebrow">
              <Sparkles size={12} className="inline mr-1.5" aria-hidden="true" />
              3D Interactive Campus Gallery
            </span>
            <h2 id="campus-life-heading" className="royal-sec-title">
              Life Inside Oscar Campus
            </h2>
            <p className="royal-sec-sub">
              Move your cursor across any architectural frame for live 3D depth tilt and golden spotlight sheen, or click to enlarge.
            </p>
          </div>
        </Reveal>

        <div className="royal-bento-grid">
          {BENTO_GALLERY.map((card, idx) => (
            <Reveal key={card.id} delay={idx * 70} className={card.spanClass}>
              <TiltCard
                as="button"
                type="button"
                maxTilt={6}
                onClick={() => setSelectedCard(card)}
                className="royal-bento-card"
              >
                <AnimatedPhoto src={card.image} alt={card.title} className="royal-bento-photo">
                  <div className="royal-bento-scrim" aria-hidden="true" />
                  <span className="royal-bento-tag">{card.tag}</span>
                  <span className="royal-bento-expand" aria-hidden="true">
                    <Expand size={15} />
                  </span>
                  <div className="royal-bento-caption">
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                  </div>
                </AnimatedPhoto>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      {selectedCard ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCard.title}
          className="campus-modal-backdrop"
          onClick={() => setSelectedCard(null)}
        >
          <div className="campus-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="campus-modal-close"
              aria-label="Close popup"
              onClick={() => setSelectedCard(null)}
            >
              <X size={20} aria-hidden="true" />
            </button>
            <AnimatedPhoto
              src={selectedCard.image}
              alt={selectedCard.title}
              duotone={false}
              className="campus-modal-image-wrap"
            />
            <div className="campus-modal-copy">
              <span className="campus-modal-tag">{selectedCard.tag}</span>
              <h3>{selectedCard.title}</h3>
              <p>{selectedCard.desc}</p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
