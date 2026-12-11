import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AlertTriangle, Award, BookOpen, CalendarDays, CalendarOff, CheckSquare, FlaskConical, GraduationCap, History, IdCard, IndianRupee, LayoutDashboard, ListTodo, MapPin, MessageSquareWarning, PieChart, Receipt, Send, Settings, ShieldAlert, Users, Wallet, TrendingUp } from 'lucide-react';
import { ROLE_NAVS } from '../../config/navigation.js';
import ErpShell from '../Shared/ErpShell.jsx';
import OwnerPages from './OwnerPages.jsx';

const icons = { LayoutDashboard, CheckSquare, Calendar: CalendarDays, BookOpen, FlaskConical, GraduationCap, IdCard, TrendingUp, MapPin, IndianRupee, Receipt, PieChart, Wallet, Award, ShieldAlert, Users, ListTodo, CalendarOff, MessageSquareWarning, AlertTriangle, Send, History, Settings };
const alerts = [
  { type: 'UPDATE', message: 'Kitchen maintenance request overdue' },
  { type: 'UPDATE', message: '9 items are waiting for your approval' },
  { type: 'URGENT', message: 'Fire safety licence expires in 18 days' },
];

export default function OwnerApp() {
  const navigate = useNavigate();
  const location = useLocation();
  const [branch, setBranch] = useState('All branches');
  const page = location.pathname.split('/').filter(Boolean)[1] || 'overview';
  const nav = ROLE_NAVS.owner.map((g) => ({
    ...g,
    items: g.items.map((item) => ({
      ...item,
      badge: item.badgeKey === 'approvals' ? '9' : undefined,
    })),
  }));
  const active = nav.flatMap((group) => group.items).some((item) => item.key === page);
  if (!active) return <Navigate to="/owner/overview" replace />;

  return (
    <ErpShell
      panelTitle="Owner Command"
      branchLabel={branch}
      userName="Owner"
      alerts={alerts}
      groups={nav}
      activeKey={page}
      onSelectItem={(item) => navigate(`/owner/${item.key}`)}
      renderIcon={(item) => {
        const Icon = icons[item?.icon] || LayoutDashboard;
        return <Icon size={15} aria-hidden="true" />;
      }}
      contextBar={
        <div className="role-context !mb-0">
          <label>
            Viewing Branch
            <select value={branch} onChange={(event) => setBranch(event.target.value)}>
              <option>All branches</option>
              <option>Vellore</option>
              <option>Branch B</option>
              <option>Branch C</option>
              <option>Branch D</option>
            </select>
          </label>
        </div>
      }
    >
      <OwnerPages page={page} branch={branch} />
    </ErpShell>
  );
}
