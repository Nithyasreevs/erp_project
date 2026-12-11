import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './theme/ThemeContext.jsx';
import { LanguageProvider } from './i18n/LanguageContext.jsx';

import HomePage from './components/Home/HomePage.jsx';
import LoginPage from './components/Login/LoginPage.jsx';

import BranchHeadLayout from './components/BranchHead/BranchHeadLayout.jsx';
import BranchHeadDashboard from './components/BranchHead/BranchHeadDashboard.jsx';
import BranchHeadPages from './components/BranchHead/BranchHeadPages.jsx';
import { BRANCH_HEAD_PAGES } from './config/branchHeadNav.js';

import AccountantLayout from './components/Accountant/AccountantLayout.jsx';
import AccountantPanel from './components/Accountant/AccountantPanel.jsx';
import { ACCOUNTANT_PAGES } from './config/accountantNav.js';

import AdminOfficeLayout from './components/AdminOffice/AdminOfficeLayout.jsx';
import AdminOfficePanel from './components/AdminOffice/AdminOfficePanel.jsx';
import { ADMIN_OFFICE_PAGES } from './config/adminOfficeNav.js';

import StudentLayout from './components/Student/StudentLayout.jsx';
import StudentPanel from './components/Student/StudentPanel.jsx';
import { STUDENT_NAV } from './config/studentNav.js';

import MarketingApp from './components/Marketing/MarketingApp.jsx';
import TeacherApp from './components/TeachingStaff/TeacherApp.jsx';
import OwnerApp from './components/Owner/OwnerApp.jsx';

import './components/Shared/panel-layout.css';
import './components/Shared/role-workspace.css';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />

            <Route path="/branch-head" element={<BranchHeadLayout />}>
              <Route index element={<BranchHeadDashboard />} />
              {BRANCH_HEAD_PAGES.filter((page) => page.path !== '/branch-head').map((page) => (
                <Route
                  key={page.path}
                  path={page.path.replace('/branch-head/', '')}
                  element={<BranchHeadPages page={page.label} />}
                />
              ))}
            </Route>

            <Route path="/accountant" element={<AccountantLayout />}>
              {ACCOUNTANT_PAGES.map((page) =>
                page.path === '/accountant' ? (
                  <Route key={page.path} index element={<AccountantPanel page={page.label} />} />
                ) : (
                  <Route
                    key={page.path}
                    path={page.path.replace('/accountant/', '')}
                    element={<AccountantPanel page={page.label} />}
                  />
                ),
              )}
            </Route>

            <Route path="/admin-office" element={<AdminOfficeLayout />}>
              {ADMIN_OFFICE_PAGES.map((page) =>
                page.path === '/admin-office' ? (
                  <Route key={page.path} index element={<AdminOfficePanel page={page.label} />} />
                ) : (
                  <Route
                    key={page.path}
                    path={page.path.replace('/admin-office/', '')}
                    element={<AdminOfficePanel page={page.label} />}
                  />
                ),
              )}
            </Route>

            <Route path="/student" element={<StudentLayout />}>
              <Route index element={<StudentPanel page="home" />} />
              {STUDENT_NAV.filter((page) => page.key !== 'home').map((page) => (
                <Route
                  key={page.path}
                  path={page.path.replace('/student/', '')}
                  element={<StudentPanel page={page.path.replace('/student/', '')} />}
                />
              ))}
            </Route>

            <Route path="/marketing/*" element={<MarketingApp />} />
            <Route path="/staff/*" element={<TeacherApp />} />
            <Route path="/owner/*" element={<OwnerApp />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}
