import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ADMIN_OFFICE_NAV } from '../../config/adminOfficeNav';
import ErpShell from '../Shared/ErpShell';

const staff = { name: 'Anitha L', branch: 'Kovilpatti Main Campus' };
const alerts = [
  '6 enquiry follow-ups overdue',
  'Exam registration closes in 5 days',
  '4 branch issues need an update',
];

export default function AdminOfficeLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const groups = ADMIN_OFFICE_NAV.map((g) => ({
    ...g,
    items: g.items.map((item) => ({ ...item, key: item.path })),
  }));

  return (
    <ErpShell
      panelTitle="Admin Office"
      branchLabel={staff.branch}
      userName={staff.name}
      alerts={alerts}
      groups={groups}
      activeKey={location.pathname}
      onSelectItem={(item) => navigate(item.path)}
      renderIcon={(item) => {
        const Icon = item?.icon;
        return Icon ? <Icon size={15} aria-hidden="true" /> : null;
      }}
    >
      <Outlet />
    </ErpShell>
  );
}
