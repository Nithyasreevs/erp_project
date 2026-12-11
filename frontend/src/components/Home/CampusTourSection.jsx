import { useEffect, useRef, useState } from 'react';
import { Award, Building2, Eye, FlaskConical, Play, ShieldCheck, Stethoscope, Target, Utensils, Volume2, VolumeX } from 'lucide-react';
import { ACTIVE_BRAND } from '../../config/brand';
import { CAMPUS_TOUR } from '../../data/home';
import { IMAGES } from '../../data/images';
import TiltCard from '../Shared/TiltCard';
import './CampusTourSection.css';

const HIGHLIGHT_ICONS = [Utensils, Stethoscope, Building2, Award];

export default function CampusTourSection() {
  const [thumbStage, setThumbStage] = useState('maxres');
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [manualPlayRequested, setManualPlayRequested] = useState(false);
  const [activeTab, setActiveTab] = useState('vision');

  const sectionRef = useRef(null);
  const videoWrapRef = useRef(null);
  const iframeRef = useRef(null);

  const { id: videoId, title: videoTitle, watchUrl } = ACTIVE_BRAND.video;
  const thumbSrc =
    thumbStage === 'maxres'
      ? `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
      : thumbStage === 'hq'
        ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
        : IMAGES.hero1.src;

  const postYtCommand = (func, args = []) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
  };

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    const rootEl = sectionRef.current;
    if (!rootEl || typeof IntersectionObserver === 'undefined') {
      setIsNearViewport(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px', threshold: 0.08 },
    );
    observer.observe(rootEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const cardEl = videoWrapRef.current;
    if (!cardEl || typeof IntersectionObserver === 'undefined') return undefined;
    const playbackObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const visibleEnough = entry.isIntersecting && entry.intersectionRatio >= 0.4;
        if (prefersReducedMotion && !manualPlayRequested) return;
        if (visibleEnough) {
          setIsPlaying(true);
          postYtCommand('playVideo');
        } else {
          setIsPlaying(false);
          postYtCommand('pauseVideo');
        }
      },
      { threshold: [0, 0.4, 0.75] },
    );
    playbackObserver.observe(cardEl);
    return () => playbackObserver.disconnect();
  }, [prefersReducedMotion, manualPlayRequested]);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (nextMuted) postYtCommand('mute');
    else {
      postYtCommand('unMute');
      postYtCommand('setVolume', [100]);
    }
  };

  const showIframe = isNearViewport && (!prefersReducedMotion || manualPlayRequested);
  const embedSrc = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=${
    isPlaying || !prefersReducedMotion ? 1 : 0
  }&mute=1&loop=1&playlist=${videoId}&controls=0&disablekb=1&fs=0&iv_load_policy=3&modestbranding=1&rel=0&playsinline=1&enablejsapi=1`;

  const pillars = {
    vision: {
      title: 'Our Royal Vision',
      icon: Eye,
      body: CAMPUS_TOUR.vision,
    },
    mission: {
      title: 'Our Guiding Mission',
      icon: Target,
      body: CAMPUS_TOUR.mission,
    },
    pedagogy: {
      title: 'Experimental Pedagogy',
      icon: ShieldCheck,
      body: 'Under Oscar Charitable Trust, classroom clarity is paired daily with guided practical hours inside commercial kitchens, mock banquet halls, and diagnostic hospital wards.',
    },
  };

  const currentPillar = pillars[activeTab];

  return (
    <section ref={sectionRef} id="why-oscar" className="royal-cinema-band" aria-label="Why Oscar Institute">
      <div aria-hidden="true" className="royal-cinema-glow" />
      <div className="site-container royal-cinema-inner">
        <div className="royal-cinema-grid">
          {/* Left: Cinema Video Stage */}
          <TiltCard className="royal-cinema-video-col" maxTilt={5}>
            <div ref={videoWrapRef} className="royal-cinema-frame">
              <img
                src={thumbSrc}
                alt={videoTitle}
                width={1280}
                height={720}
                loading="lazy"
                onLoad={(e) => {
                  if (thumbStage !== 'local' && e.currentTarget.naturalWidth <= 120) {
                    setThumbStage((p) => (p === 'maxres' ? 'hq' : 'local'));
                  }
                }}
                onError={() => setThumbStage((p) => (p === 'maxres' ? 'hq' : 'local'))}
                className="royal-cinema-img"
              />
              {showIframe ? (
                <iframe
                  ref={iframeRef}
                  src={embedSrc}
                  title={videoTitle}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="royal-cinema-iframe"
                />
              ) : null}
              <div aria-hidden="true" className="royal-cinema-shield" />
              <div aria-hidden="true" className="royal-cinema-scrim" />

              <div className="royal-cinema-badge">
                <img src={ACTIVE_BRAND.logo} alt="" width={20} height={20} />
                <span>Campus Film · Kovilpatti</span>
              </div>

              {prefersReducedMotion && !manualPlayRequested ? (
                <button
                  type="button"
                  onClick={() => {
                    setIsNearViewport(true);
                    setManualPlayRequested(true);
                    setIsPlaying(true);
                    setTimeout(() => postYtCommand('playVideo'), 300);
                  }}
                  aria-label={`Play ${videoTitle}`}
                  className="royal-cinema-play"
                >
                  <Play size={22} fill="currentColor" aria-hidden="true" />
                </button>
              ) : null}

              <div className="royal-cinema-bottom">
                <p>Campus &amp; Practical Labs Showcase</p>
                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  className="royal-cinema-mute"
                >
                  {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
                </button>
              </div>
            </div>
          </TiltCard>

          {/* Right: Interactive Heritage, Vision & Mission Switcher */}
          <div className="royal-cinema-copy">
            <span className="royal-cinema-eyebrow">Heritage &amp; Distinction</span>
            <h2 className="royal-cinema-title">{CAMPUS_TOUR.title}</h2>
            <p className="royal-cinema-sub">{CAMPUS_TOUR.subtitle}</p>

            <div className="royal-pillar-tabs" role="tablist" aria-label="Vision and Mission">
              {Object.entries(pillars).map(([key, item]) => {
                const IconComp = item.icon;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === key}
                    onClick={() => setActiveTab(key)}
                    className={`royal-pillar-tab ${activeTab === key ? 'is-active' : ''}`}
                  >
                    <IconComp size={15} aria-hidden="true" />
                    <span>{key === 'vision' ? 'Vision' : key === 'mission' ? 'Mission' : 'Pedagogy'}</span>
                  </button>
                );
              })}
            </div>

            <article key={activeTab} className="royal-pillar-card">
              <h3>{currentPillar.title}</h3>
              <p>{currentPillar.body}</p>
            </article>

            <div className="royal-cinema-footer">
              <a href={watchUrl} target="_blank" rel="noopener noreferrer" className="royal-cinema-yt">
                Watch Full Film on YouTube ↗
              </a>
            </div>
          </div>
        </div>

        <div className="royal-cinema-chips">
          {CAMPUS_TOUR.highlights.map((label, idx) => {
            const IconComp = HIGHLIGHT_ICONS[idx] || FlaskConical;
            return (
              <div key={label} className="royal-cinema-chip">
                <IconComp size={16} aria-hidden="true" />
                <span>{label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
