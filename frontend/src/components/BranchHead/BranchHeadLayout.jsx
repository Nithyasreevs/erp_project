import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { BRANCH_HEAD_NAV } from '../../config/branchHeadNav';
import { branchHeadDashboard } from '../../data/branchHeadDashboard';
import ErpShell from '../Shared/ErpShell';

const alerts = [
  'Fire safety licence expires in 18 days',
  'Kitchen maintenance request overdue',
  '9 items are waiting for your approval',
];

export default function BranchHeadLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const groups = BRANCH_HEAD_NAV.map((g) => ({
    ...g,
    items: g.items.map((item) => ({ ...item, key: item.path })),
  }));

  return (
    <ErpShell
      panelTitle="Branch Head"
      branchLabel={branchHeadDashboard.user.branch}
      userName={branchHeadDashboard.user.name}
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
