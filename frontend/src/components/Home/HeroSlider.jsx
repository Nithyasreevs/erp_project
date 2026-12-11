import { useEffect, useState } from 'react';
import { ArrowRight, Award, Crown, ShieldCheck, Sparkles } from 'lucide-react';
import { HERO_SLIDES } from '../../data/home';
import { IMAGES } from '../../data/images';
import { useLanguage } from '../../i18n/LanguageContext';
import AnimatedPhoto from '../Shared/AnimatedPhoto';
import TiltCard from '../Shared/TiltCard';
import './HeroSlider.css';

const GOLD_PARTICLES = [
  { left: '8%', top: '76%', delay: '0s', duration: '7s', size: 4 },
  { left: '22%', top: '84%', delay: '1.4s', duration: '8.5s', size: 5 },
  { left: '38%', top: '72%', delay: '2.6s', duration: '6.8s', size: 3 },
  { left: '54%', top: '88%', delay: '0.8s', duration: '9s', size: 5 },
  { left: '72%', top: '78%', delay: '3.1s', duration: '7.5s', size: 4 },
  { left: '89%', top: '82%', delay: '1.9s', duration: '8s', size: 3 },
];

export default function HeroSlider() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[current];
  const secondarySlide = HERO_SLIDES[(current + 1) % HERO_SLIDES.length];
  const headlineText = slide.isMainSlide
    ? `${t.hero.prefix} ${t.hero.highlight} ${t.hero.suffix}`
    : `${slide.headlinePrefix} ${slide.headlineHighlight} ${slide.headlineSuffix}`;

  return (
    <section aria-label="Royal Campus Showcase" className="royal-hero">
      {/* Animated Royal Aurora & Ambient Gold Particles */}
      <div aria-hidden="true" className="royal-hero-aurora" />
      <div aria-hidden="true" className="royal-hero-grid" />
      <div aria-hidden="true" className="royal-particles">
        {GOLD_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="royal-particle"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      <div className="site-container royal-hero-inner">
        <div className="royal-hero-grid-layout">
          {/* Left Prestige Editorial Column */}
          <div key={slide.id} className="royal-hero-copy">
            <div className="royal-crest-pill">
              <Crown size={14} aria-hidden="true" />
              <span>{slide.badge}</span>
            </div>

            <p className="royal-hero-eyebrow">{slide.eyebrow}</p>

            <h1 className="royal-hero-headline">
              {headlineText}
              <span className="royal-headline-accent" aria-hidden="true" />
            </h1>

            <p className="royal-hero-subline">{slide.subline}</p>

            <div className="royal-trust-chips">
              <span>
                <ShieldCheck size={14} aria-hidden="true" />
                University &amp; Statutory Approved
              </span>
              <span>
                <Award size={14} aria-hidden="true" />
                25+ Years · 100% Placement Cell
              </span>
            </div>

            <div className="royal-hero-actions">
              <a href="#contact" className="royal-btn-gold royal-btn-shimmer">
                <Sparkles size={15} aria-hidden="true" />
                <span>{t.hero.applyCta}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a href="#academics" className="royal-btn-outline">
                <span>Explore Programmes</span>
              </a>
            </div>
          </div>

          {/* Right Interactive 3D Layered Photo Collage Stage */}
          <div className="royal-stage-col">
            <TiltCard className="royal-stage-tilt" maxTilt={7}>
              {/* Decorative Gold Frame Halo */}
              <div aria-hidden="true" className="royal-stage-halo" />

              {/* Main Framed Campus Photo */}
              <div className="royal-main-frame">
                <AnimatedPhoto
                  key={slide.image}
                  src={slide.image}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  loading="eager"
                  className="royal-main-photo"
                >
                  <div className="royal-frame-caption">
                    <span className="royal-frame-tag">Spotlight {current + 1} / {HERO_SLIDES.length}</span>
                    <p>{slide.caption}</p>
                  </div>
                </AnimatedPhoto>
              </div>

              {/* Floating Top-Right Secondary Inset Frame */}
              <div className="royal-inset-card float-badge">
                <AnimatedPhoto
                  src={secondarySlide.image}
                  alt={secondarySlide.alt}
                  className="royal-inset-photo"
                  kenBurns={false}
                />
                <div className="royal-inset-meta">
                  <small>Next Track</small>
                  <b>{secondarySlide.eyebrow}</b>
                </div>
              </div>

              {/* Floating Bottom-Left Glass Prestige Seal */}
              <div className="royal-glass-seal float-badge-reverse">
                <img src={IMAGES.about3.src} alt="Healthcare training preview" className="royal-seal-thumb" />
                <div>
                  <strong>15,000+</strong>
                  <span>Graduates Worldwide</span>
                </div>
              </div>
            </TiltCard>

            {/* Scene Thumbnails Switcher */}
            <div className="royal-scene-switcher" role="tablist" aria-label="Featured campus scenes">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === current}
                  onClick={() => setCurrent(idx)}
                  className={`royal-scene-thumb ${idx === current ? 'is-active' : ''}`}
                >
                  <img src={s.image} alt="" loading="lazy" />
                  <span>{idx === 0 ? 'Campus' : idx === 1 ? 'Culinary' : 'Clinical'}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
