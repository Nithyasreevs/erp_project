import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, GraduationCap, PhoneCall, Sparkles, Stethoscope, Utensils } from 'lucide-react';
import { ACTIVE_BRAND } from '../../config/brand';
import { IMAGES } from '../../data/images';
import AnimatedPhoto from '../Shared/AnimatedPhoto';
import TiltCard from '../Shared/TiltCard';
import Reveal from './Reveal';
import './Academics.css';

const SCHOOLS = [
  {
    id: 'hotel',
    label: 'School of Hospitality & Culinary Arts',
    short: 'Hotel Management',
    icon: Utensils,
    image: IMAGES.course1.src,
    tagline: 'Commercial culinary kitchens, bakery studio & star-hotel Industrial Exposure Training.',
    courses: [
      {
        slug: 'bsc-catering',
        name: 'B.Sc — Catering and Hotel Administration',
        duration: '3 Years · 6 Semesters',
        eligibility: '12th Pass',
        affiliations: ['Alagappa', 'Lingaya', 'BEST'],
        summary: 'Comprehensive degree covering culinary production, F&B service, front office, and accommodation operations with star-hotel IET.',
        image: IMAGES.course1.src,
      },
      {
        slug: 'diploma-catering-hotel-admin',
        name: 'Diploma — Catering and Hotel Administration',
        duration: '3 Years · 6 Semesters',
        eligibility: '12th Pass',
        affiliations: ['BSS'],
        summary: 'Applied hospitality management diploma blending banquet service, food safety, and operational management.',
        image: IMAGES.gallery2.src,
      },
      {
        slug: 'diploma-hotel-mgmt-catering-science',
        name: 'Diploma — Hotel Management and Catering Science',
        duration: '2 Years · 4 Semesters',
        eligibility: '10th Pass',
        affiliations: ['BSS'],
        summary: 'Fast-track diploma focused on commercial cookery, bakery craft, and front-desk hospitality skills.',
        image: IMAGES.course2.src,
      },
      {
        slug: 'craft-food-production',
        name: 'Craft Course in Food Production',
        duration: '1 Year',
        eligibility: '10th / 12th / Any Degree',
        affiliations: ['BSS'],
        summary: 'Intensive kitchen bench craft course mastering stocks, sauces, bakery, and high-volume plating.',
        image: IMAGES.about1.src,
      },
    ],
  },
  {
    id: 'paramedical',
    label: 'School of Paramedical & Clinical Sciences',
    short: 'Paramedical Sciences',
    icon: Stethoscope,
    image: IMAGES.course3.src,
    tagline: 'Diagnostic microscopy, pathology benches & supervised hospital ward OJT rotations.',
    courses: [
      {
        slug: 'diploma-medical-lab-technician',
        name: 'Diploma in Medical Lab Technician (DMLT)',
        duration: '2 Years · 4 Semesters',
        eligibility: '10th Pass',
        affiliations: ['BSS'],
        summary: 'Hands-on training in clinical biochemistry, pathology, haematology specimen testing, and diagnostic analyser operation.',
        image: IMAGES.course3.src,
      },
      {
        slug: 'diploma-patient-care-management',
        name: 'Diploma in Patient Care Management (DPCM)',
        duration: '2 Years · 4 Semesters',
        eligibility: '10th Pass',
        affiliations: ['BSS'],
        summary: 'Practical ward simulation training in bedside care, vitals monitoring, emergency assistance, and hospital workflows.',
        image: IMAGES.course4.src,
      },
    ],
  },
];

export default function Academics() {
  const [activeSchoolId, setActiveSchoolId] = useState('hotel');
  const [selectedCourseSlug, setSelectedCourseSlug] = useState(SCHOOLS[0].courses[0].slug);

  const activeSchool = SCHOOLS.find((s) => s.id === activeSchoolId) || SCHOOLS[0];
  const activeCourse =
    activeSchool.courses.find((c) => c.slug === selectedCourseSlug) || activeSchool.courses[0];

  const handleSchoolSwitch = (school) => {
    setActiveSchoolId(school.id);
    setSelectedCourseSlug(school.courses[0].slug);
  };

  return (
    <section id="academics" className="royal-academics bg-royal-lattice" aria-labelledby="academics-heading">
      <div className="site-container">
        <Reveal>
          <div className="royal-sec-head">
            <span className="royal-sec-eyebrow">Academic Schools</span>
            <h2 id="academics-heading" className="royal-sec-title">
              Programmes Crafted for Industry Leadership
            </h2>
            <p className="royal-sec-sub">
              Switch between our two specialized schools and select any programme to inspect its practical pathway.
            </p>
          </div>
        </Reveal>

        {/* Interactive School Switcher Tabs */}
        <div className="royal-school-tabs" role="tablist" aria-label="Academic schools">
          {SCHOOLS.map((school) => {
            const IconComp = school.icon;
            const isActive = school.id === activeSchoolId;
            return (
              <button
                key={school.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSchoolSwitch(school)}
                className={`royal-school-tab ${isActive ? 'is-active' : ''}`}
              >
                <IconComp size={18} aria-hidden="true" />
                <span>{school.label}</span>
                <small>{school.courses.length} programmes</small>
              </button>
            );
          })}
        </div>

        {/* Interactive Split Spotlight + Selectable Course List */}
        <div className="royal-acad-split">
          {/* Left: 3D Tilt Live Course Spotlight Card */}
          <TiltCard className="royal-course-spotlight" maxTilt={6}>
            <AnimatedPhoto
              key={activeCourse.image}
              src={activeCourse.image}
              alt={activeCourse.name}
              className="royal-spotlight-photo"
            >
              <span className="royal-spotlight-badge">{activeSchool.short}</span>
            </AnimatedPhoto>

            <div key={activeCourse.slug} className="royal-spotlight-body">
              <div className="royal-spotlight-meta">
                <span>
                  <Clock size={13} aria-hidden="true" />
                  {activeCourse.duration}
                </span>
                <span>
                  <GraduationCap size={14} aria-hidden="true" />
                  Eligibility: {activeCourse.eligibility}
                </span>
              </div>

              <h3 className="royal-spotlight-title">{activeCourse.name}</h3>
              <p className="royal-spotlight-desc">{activeCourse.summary}</p>

              <div className="royal-affiliation-row">
                {activeCourse.affiliations.map((uni) => (
                  <span key={uni} className="royal-uni-pill">
                    <CheckCircle2 size={12} aria-hidden="true" />
                    {uni} Affiliated
                  </span>
                ))}
              </div>

              <div className="royal-spotlight-actions">
                <a href="#contact" className="royal-spotlight-btn-primary royal-btn-shimmer">
                  <Sparkles size={14} aria-hidden="true" />
                  <span>Enquire for This Course</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
                <a href={`tel:${ACTIVE_BRAND.phone.replace(/\s+/g, '')}`} className="royal-spotlight-btn-ghost">
                  <PhoneCall size={14} aria-hidden="true" />
                  <span>Counsellor Desk</span>
                </a>
              </div>
            </div>
          </TiltCard>

          {/* Right: Interactive Course Selector Cards */}
          <div className="royal-course-selector-col">
            <p className="royal-selector-intro">{activeSchool.tagline}</p>
            <div className="royal-selector-list">
              {activeSchool.courses.map((course, idx) => {
                const selected = course.slug === activeCourse.slug;
                return (
                  <button
                    key={course.slug}
                    type="button"
                    onClick={() => setSelectedCourseSlug(course.slug)}
                    className={`royal-course-select-card ${selected ? 'is-selected' : ''}`}
                  >
                    <span className="royal-course-index">{String(idx + 1).padStart(2, '0')}</span>
                    <div className="royal-course-select-copy">
                      <strong>{course.name}</strong>
                      <span>
                        {course.duration} · Eligibility: {course.eligibility}
                      </span>
                    </div>
                    <ArrowRight size={16} className="royal-course-arrow" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
