import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaCheck, FaEye, FaEyeSlash, FaHome } from 'react-icons/fa';
import { ACTIVE_BRAND } from '../../config/brand';
import { IMAGES } from '../../data/images';
import AnimatedPhoto from '../Shared/AnimatedPhoto';
import ThemeToggle from '../Shared/ThemeToggle';
import './LoginPage.css';

const ROLE_CONFIG = [
  { value: 'owner', label: 'Owner', path: '/owner', subtitle: 'Executive oversight, branch budgets & KPI approvals.' },
  { value: 'marketing', label: 'Marketing', path: '/marketing/overview', subtitle: 'Admissions pipeline, outreach visits & GPS tracking.' },
  { value: 'branch-head', label: 'Branch Head', path: '/branch-head', subtitle: 'Campus operations, attendance & daily approvals.' },
  { value: 'admin-office', label: 'Admin Office', path: '/admin-office', subtitle: 'Student records, exam checklists & ID cards.' },
  { value: 'accountant', label: 'Accountant', path: '/accountant', subtitle: 'Fee collection, cash book & daily close.' },
  { value: 'staff', label: 'Teaching Staff', path: '/staff', subtitle: 'Timetable, syllabus units & practical photo proofs.' },
  { value: 'student', label: 'Student', path: '/student', subtitle: 'Attendance, fee receipts, timetable & results.' },
];

const DEMO_CREDENTIALS = {
  owner: { identifier: 'owner@arrow.local', secret: 'Demo@123' },
  marketing: { identifier: 'MKT001', secret: 'Demo@123' },
  'branch-head': { identifier: 'HEAD001', secret: 'Demo@123' },
  'admin-office': { identifier: 'ADMIN001', secret: 'Demo@123' },
  accountant: { identifier: 'ACC001', secret: 'Demo@123' },
  staff: { identifier: 'TEACHER001', secret: 'Demo@123' },
  student: { identifier: 'ARROW2026001', secret: '01-01-2005' },
};

export default function LoginPage() {
  const navigate = useNavigate();
  const timerRef = useRef(null);

  const [role, setRole] = useState('student');
  const [identifier, setIdentifier] = useState('');
  const [secret, setSecret] = useState('');
  const [showSecret, setShowSecret] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const activeRole = ROLE_CONFIG.find((item) => item.value === role) || ROLE_CONFIG[6];
  const isStudent = role === 'student';

  const identifierLabel = isStudent ? 'Register Number' : 'Username / Employee ID';
  const secretLabel = isStudent ? 'Date of Birth' : 'Password';
  const secretPlaceholder = isStudent ? 'Date of Birth (DD-MM-YYYY)' : 'Password';

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleRoleChange = (nextRole) => {
    setRole(nextRole);
    setIdentifier('');
    setSecret('');
    setShowSecret(false);
    setErrors({});
    setLoginError('');
  };

  const fillDemoCredentials = () => {
    const credentials = DEMO_CREDENTIALS[role];
    setIdentifier(credentials.identifier);
    setSecret(credentials.secret);
    setErrors({});
    setLoginError('');
    setIsVerified(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoginError('');
    const nextErrors = {};
    if (!identifier.trim()) nextErrors.identifier = `${identifierLabel} is required.`;
    if (!secret.trim()) nextErrors.secret = `${secretLabel} is required.`;
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    if (!isVerified) {
      setLoginError('Please complete the verification check before signing in.');
      return;
    }

    const demoCredentials = DEMO_CREDENTIALS[role];
    const matches =
      identifier.trim().toLowerCase() === demoCredentials.identifier.toLowerCase() &&
      secret === demoCredentials.secret;

    if (!matches) {
      setLoginError('Invalid demo credentials for the selected role. Click "Fill Demo Credentials" below.');
      return;
    }

    setErrors({});
    setIsLoading(true);
    timerRef.current = setTimeout(() => {
      setIsLoading(false);
      navigate(activeRole.path);
    }, 550);
  };

  return (
    <main className="login-split-page">
      {/* Left Animated Editorial Showcase */}
      <aside className="login-showcase-pane">
        <AnimatedPhoto
          src={IMAGES.loginBackdrop.src}
          alt={IMAGES.loginBackdrop.alt}
          className="login-showcase-photo"
          kenBurns
          duotone
        />
        <div className="login-showcase-overlay" aria-hidden="true" />

        <div className="login-showcase-content">
          <div className="login-showcase-top">
            <Link to="/" className="login-back-pill">
              <FaHome aria-hidden="true" />
              <span>Back to Campus Home</span>
            </Link>
            <ThemeToggle />
          </div>
          <div className="login-showcase-hero">
            <span className="login-showcase-tag">Oscar Institute · Since 2002</span>
            <h1>Skills for a brighter future</h1>
            <p>
              Building careers through practical training in hospitality, healthcare, and management.
            </p>
          </div>
        </div>
      </aside>

      {/* Right Authentication Form Card */}
      <section className="login-form-pane" aria-labelledby="login-role-heading">
        <div className="login-form-card">
          <div className="login-brand-row">
            <img src={ACTIVE_BRAND.logo} alt={`${ACTIVE_BRAND.name} Logo`} className="login-logo" />
            <div>
              <span className="login-brand-kicker">Oscar Institute</span>
              <h2 id="login-role-heading">{activeRole.label} Sign In</h2>
            </div>
          </div>

          <p className="login-subtitle">{activeRole.subtitle}</p>

          {loginError ? (
            <div className="login-alert-error" role="alert">
              {loginError}
            </div>
          ) : null}

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <div className="login-field-group">
              <label htmlFor="login-role" className="login-label">
                Portal Role
              </label>
              <select
                id="login-role"
                value={role}
                onChange={(e) => handleRoleChange(e.target.value)}
                className="login-select"
                disabled={isLoading}
              >
                {ROLE_CONFIG.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="login-field-group">
              <label htmlFor="login-identifier" className="login-label">
                {identifierLabel}
              </label>
              <input
                id="login-identifier"
                type="text"
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  setErrors((prev) => ({ ...prev, identifier: '' }));
                }}
                placeholder={identifierLabel}
                autoComplete="username"
                disabled={isLoading}
                className={`login-input ${errors.identifier ? 'has-error' : ''}`}
              />
              {errors.identifier ? <p className="login-field-error">{errors.identifier}</p> : null}
            </div>

            <div className="login-field-group">
              <label htmlFor="login-secret" className="login-label">
                {secretLabel}
              </label>
              <div className="login-password-wrap">
                <input
                  id="login-secret"
                  type={showSecret ? 'text' : 'password'}
                  value={secret}
                  onChange={(e) => {
                    setSecret(e.target.value);
                    setErrors((prev) => ({ ...prev, secret: '' }));
                  }}
                  placeholder={secretPlaceholder}
                  disabled={isLoading}
                  className={`login-input ${errors.secret ? 'has-error' : ''}`}
                />
                <button
                  type="button"
                  onClick={() => setShowSecret((v) => !v)}
                  className="login-eye-btn"
                  aria-label={showSecret ? 'Hide password' : 'Show password'}
                >
                  {showSecret ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.secret ? <p className="login-field-error">{errors.secret}</p> : null}
            </div>

            <label className="login-verify-row">
              <input
                type="checkbox"
                checked={isVerified}
                onChange={(e) => setIsVerified(e.target.checked)}
              />
              <span className={`login-verify-box ${isVerified ? 'checked' : ''}`}>
                {isVerified ? <FaCheck size={11} /> : null}
              </span>
              <span>I confirm this is a campus ERP session</span>
            </label>

            <div className="login-actions">
              <button type="submit" disabled={isLoading} className="login-submit-btn">
                {isLoading ? 'Signing in...' : `Enter ${activeRole.label} Workspace`}
              </button>
              <button
                type="button"
                onClick={fillDemoCredentials}
                className="login-demo-btn"
              >
                Fill Demo Credentials ({DEMO_CREDENTIALS[role].identifier})
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
