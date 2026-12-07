import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  BookOpen,
  BarChart3,
  Settings,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { useAppSelector } from '../../app/hooks';
import { selectAttendanceThreshold } from '../../features/preferences/preferencesSlice';
import { selectTotalStudentsCount } from '../../features/students/studentsSlice';
import { selectAllSubjects } from '../../features/subjects/subjectsSlice';

export const Sidebar = ({ isCollapsed, isMobileOpen, onCloseMobile }) => {
  const threshold = useAppSelector(selectAttendanceThreshold);
  const totalStudents = useAppSelector(selectTotalStudentsCount);
  const subjectsCount = useAppSelector(selectAllSubjects).length;

  const navItems = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/students', label: 'Students', icon: Users },
    { to: '/attendance', label: 'Attendance', icon: CalendarCheck },
    { to: '/subjects', label: 'Subjects', icon: BookOpen },
    { to: '/reports', label: 'Reports', icon: BarChart3 },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'var(--glass-overlay)',
            zIndex: 35,
            backdropFilter: 'blur(6px)',
          }}
        />
      )}
      <aside
        className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${
          isMobileOpen ? 'mobile-open' : ''
        }`}
      >
        <div className="sidebar-header">
          <NavLink to="/" className="brand-badge" onClick={onCloseMobile}>
            <div className="brand-icon">
              <GraduationCap size={20} />
            </div>
            <div>
              <span className="brand-name">EduTrack</span>
              <div className="brand-name brand-sub">Academic Registry</div>
            </div>
          </NavLink>
        </div>

        <div className="nav-section-title">Workspace</div>

        <ul className="nav-links">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.to} className="nav-item">
                <NavLink
                  to={item.to}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                  onClick={onCloseMobile}
                  end={item.to === '/'}
                >
                  <Icon size={18} />
                  <span className="nav-text">{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>

        <div className="sidebar-footer">
          <div className="academic-badge">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              <ShieldCheck size={15} color="var(--primary-500)" />
              <span>Policy Active</span>
            </div>
            <p className="tabular-nums" style={{ marginTop: '0.32rem', color: 'var(--text-muted)', fontSize: '0.7rem', lineHeight: 1.45 }}>
              {threshold}% compliance floor • {totalStudents} students • {subjectsCount} courses
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
