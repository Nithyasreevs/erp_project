import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Languages } from 'lucide-react';
import { STUDENT_NAV } from '../../config/studentNav';
import { student, notices as initialNotices, leaveRequests as initialLeaves, certificates as initialCertificates, queries as initialQueries } from '../../data/student';
import { useLanguage } from '../../i18n/LanguageContext';
import { Toast } from '../Shared/PanelShared';
import ErpShell from '../Shared/ErpShell';

export default function StudentLayout() {
  const { lang, setLang, t } = useLanguage();
  const s = t.student;
  const location = useLocation();
  const navigate = useNavigate();
  const [toast, setToast] = useState('');
  const [noticeRows, setNoticeRows] = useState(initialNotices);
  const [leaves, setLeaves] = useState(initialLeaves);
  const [certificateRows, setCertificateRows] = useState(initialCertificates);
  const [queryRows, setQueryRows] = useState(initialQueries);

  const labelFor = (item) => s[item.key] || item.label;
  const toggleLanguage = () => setLang(lang === 'en' ? 'ta' : 'en');

  const academicKeys = ['home', 'timetable', 'attendance', 'assignments', 'syllabus', 'exams', 'results', 'calendar'];
  const servicesKeys = ['fees', 'idCard', 'placement', 'certificates', 'hostel'];
  const supportKeys = ['notices', 'leave', 'feedback', 'help', 'profile'];

  const mapItem = (item) => ({ ...item, key: item.path, label: labelFor(item) });

  const groups = [
    { group: 'Academics', items: STUDENT_NAV.filter((i) => academicKeys.includes(i.key)).map(mapItem) },
    { group: 'Campus & Fees', items: STUDENT_NAV.filter((i) => servicesKeys.includes(i.key)).map(mapItem) },
    { group: 'Updates & Me', items: STUDENT_NAV.filter((i) => supportKeys.includes(i.key)).map(mapItem) },
  ].filter((g) => g.items.length > 0);

  const context = {
    s,
    toast: (message) => {
      setToast(message);
      window.setTimeout(() => setToast(''), 2600);
    },
    noticeRows,
    setNoticeRows,
    leaves,
    setLeaves,
    certificateRows,
    setCertificateRows,
    queryRows,
    setQueryRows,
  };

  return (
    <ErpShell
      panelTitle={s.portal || 'Student Portal'}
      branchLabel={`${student.regNo} · ${student.branch}`}
      userName={student.name}
      alerts={[
        { type: 'UPDATE', message: 'Semester 3 practical schedule published' },
        { type: 'URGENT', message: 'Check attendance status & fee instalment due dates' },
      ]}
      groups={groups}
      activeKey={location.pathname}
      onSelectItem={(item) => navigate(item.path)}
      renderIcon={(item) => {
        const Icon = item?.icon;
        return Icon ? <Icon size={15} aria-hidden="true" /> : null;
      }}
      topRightExtra={
        <button
          type="button"
          onClick={toggleLanguage}
          aria-label="Toggle language"
          className="inline-flex h-9 items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-2.5 text-xs font-bold text-[var(--navy)] hover:border-[var(--brand)] cursor-pointer"
        >
          <Languages size={14} className="text-[var(--brand)]" aria-hidden="true" />
          <span>{lang === 'en' ? 'தமிழ்' : 'EN'}</span>
        </button>
      }
    >
      <Outlet context={context} />
      <Toast message={toast} onClose={() => setToast('')} />
    </ErpShell>
  );
}
