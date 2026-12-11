import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Award, BookOpen, CalendarDays, CalendarOff, CheckSquare, FlaskConical, LayoutDashboard, ListTodo, Megaphone, MessageSquareWarning, ShieldAlert, Wallet } from 'lucide-react';
import { ROLE_NAVS } from '../../config/navigation.js';
import ErpShell from '../Shared/ErpShell.jsx';
import TeacherPages from './TeacherPages.jsx';

const icons = { LayoutDashboard, Calendar: CalendarDays, FlaskConical, BookOpen, Megaphone, Award, CalendarOff, MessageSquareWarning, ShieldAlert, Wallet, CheckSquare, ListTodo };
const alerts = [
  { type: 'URGENT', message: 'Earlier classes still show Planned' },
  { type: 'UPDATE', message: 'Weekly assignment plans need updating this month' },
];

export default function TeacherApp() {
  const navigate = useNavigate();
  const location = useLocation();
  const page = location.pathname.split('/').filter(Boolean)[1] || 'overview';
  const nav = ROLE_NAVS.teacher;
  const active = nav.flatMap((group) => group.items).some((item) => item.key === page);
  if (!active) return <Navigate to="/staff/overview" replace />;

  return (
    <ErpShell
      panelTitle="Teaching Staff"
      userName="Suresh Babu"
      alerts={alerts}
      groups={nav}
      activeKey={page}
      onSelectItem={(item) => navigate(`/staff/${item.key}`)}
      renderIcon={(item) => {
        const Icon = icons[item?.icon] || LayoutDashboard;
        return <Icon size={15} aria-hidden="true" />;
      }}
    >
      <TeacherPages page={page} />
    </ErpShell>
  );
}
