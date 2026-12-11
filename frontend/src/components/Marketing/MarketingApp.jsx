import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AlertTriangle, Award, CalendarDays, CalendarOff, FileCheck2, GraduationCap, IdCard, LayoutDashboard, ListTodo, MapPin, MessageSquareWarning, Send, ShieldAlert, Wallet, TrendingUp } from 'lucide-react';
import { getNavForUser } from '../../config/navigation.js';
import ErpShell from '../Shared/ErpShell.jsx';
import MarketingPages from './MarketingPages.jsx';

const icons = { LayoutDashboard, GraduationCap, TrendingUp, MapPin, FileCheck2, Calendar: CalendarDays, AlertTriangle, IdCard, ListTodo, CalendarOff, Award, MessageSquareWarning, ShieldAlert, Wallet, Send };
const alerts = [
  { type: 'UPDATE', message: '3 enquiry follow-ups are due today' },
  { type: 'UPDATE', message: '3 assigned tasks are due soon' },
  { type: 'URGENT', message: 'December admission target needs attention' },
];

export default function MarketingApp() {
  const navigate = useNavigate();
  const location = useLocation();
  const page = location.pathname.split('/').filter(Boolean)[1] || 'overview';
  const nav = getNavForUser({ role: 'admin', isMarketing: true });
  const active = nav.flatMap((group) => group.items).some((item) => item.key === page);
  if (!active) return <Navigate to="/marketing/overview" replace />;

  return (
    <ErpShell
      panelTitle="Marketing Desk"
      userName="Meena Selvam"
      alerts={alerts}
      groups={nav}
      activeKey={page}
      onSelectItem={(item) => navigate(`/marketing/${item.key}`)}
      renderIcon={(item) => {
        const Icon = icons[item?.icon] || LayoutDashboard;
        return <Icon size={15} aria-hidden="true" />;
      }}
    >
      <MarketingPages page={page} />
    </ErpShell>
  );
}
