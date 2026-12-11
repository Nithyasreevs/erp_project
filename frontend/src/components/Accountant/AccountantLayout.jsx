import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ACCOUNTANT_NAV } from '../../config/accountantNav';
import ErpShell from '../Shared/ErpShell';

const ACCOUNTANT = { name: 'Suresh T', branch: 'Kovilpatti Main Campus' };
const alerts = [
  '2 rejected entries need correction',
  'Cash box is above ₹50,000',
  '12 student fees are due this week',
];

export default function AccountantLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const groups = ACCOUNTANT_NAV.map((g) => ({
    ...g,
    items: g.items.map((item) => ({ ...item, key: item.path })),
  }));

  return (
    <ErpShell
      panelTitle="Accountant Desk"
      branchLabel={ACCOUNTANT.branch}
      userName={ACCOUNTANT.name}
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
