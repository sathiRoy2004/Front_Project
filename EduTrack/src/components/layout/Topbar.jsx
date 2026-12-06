import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  Calendar,
  ShieldAlert,
  Bell,
  Search,
  Sun,
  Moon,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import {
  selectAttendanceThreshold,
  selectTheme,
  toggleTheme,
} from '../../features/preferences/preferencesSlice';
import { selectLowAttendanceStudents } from '../../selectors/attendanceSelectors';

const PAGE_TITLES = {
  '/': 'Academic Dashboard',
  '/students': 'Student Directory',
  '/attendance': 'Class Attendance',
  '/subjects': 'Course Catalog',
  '/reports': 'Auditing & Reports',
  '/settings': 'System Settings',
};

export const Topbar = ({ onToggleSidebar, onOpenCommandPalette }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const currentThreshold = useAppSelector(selectAttendanceThreshold);
  const lowStudents = useAppSelector(selectLowAttendanceStudents);
  const theme = useAppSelector(selectTheme);
  const currentTitle = PAGE_TITLES[location.pathname] || 'EduTrack';

  const [profileSrcIndex, setProfileSrcIndex] = useState(0);
  const profileSources = ['/profile.jpg', '/profile.png', '/profile.svg'];

  const handleImgError = () => {
    if (profileSrcIndex < profileSources.length - 1) {
      setProfileSrcIndex((prev) => prev + 1);
    } else {
      setProfileSrcIndex(-1);
    }
  };

  const todayDateFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="sidebar-toggle-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle navigation menu"
        >
          <Menu size={18} />
        </button>
        <h1 className="page-title">{currentTitle}</h1>
      </div>

      <div className="topbar-right">
        {/* Command Palette Trigger */}
        <button
          type="button"
          className="topbar-search-pill"
          onClick={onOpenCommandPalette}
          title="Open Quick Command Palette (Ctrl/Cmd + K)"
        >
          <Search size={13} color="var(--primary-500)" />
          <span>Search or jump…</span>
          <kbd className="topbar-kbd">⌘K</kbd>
        </button>

        {/* Date Capsule */}
        <div className="topbar-capsule hide-mobile" title="Academic System Date">
          <Calendar size={13} color="var(--primary-500)" />
          <span>{todayDateFormatted}</span>
        </div>

        {/* Threshold Policy Capsule */}
        <div
          className="topbar-capsule hide-mobile tabular-nums"
          style={{
            background: 'var(--status-e-bg)',
            borderColor: 'var(--status-e-border)',
            color: 'var(--status-e-text)',
          }}
          title="Minimum Attendance Policy Floor"
        >
          <ShieldAlert size={13} />
          <span>Floor: {currentThreshold}%</span>
        </div>

        {/* Theme Switcher */}
        <button
          type="button"
          className="topbar-icon-btn"
          onClick={() => dispatch(toggleTheme())}
          title={theme === 'light' ? 'Switch to Obsidian Dark Glass' : 'Switch to Porcelain Light Glass'}
          aria-label="Toggle color theme"
        >
          {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
        </button>

        {/* Compliance Alerts Button */}
        <button
          type="button"
          className="topbar-icon-btn"
          onClick={() => navigate('/reports')}
          title={
            lowStudents.length > 0
              ? `${lowStudents.length} students below ${currentThreshold}% attendance`
              : 'No attendance alerts'
          }
          aria-label="Attendance Alerts"
        >
          <Bell size={15} />
          {lowStudents.length > 0 && (
            <span
              className="tabular-nums"
              style={{
                position: 'absolute',
                top: '-3px',
                right: '-3px',
                minWidth: '16px',
                height: '16px',
                padding: '0 4px',
                backgroundColor: 'var(--status-a-solid)',
                color: '#fff',
                fontSize: '0.62rem',
                fontWeight: 800,
                borderRadius: '9999px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid var(--canvas-bg)',
              }}
            >
              {lowStudents.length}
            </span>
          )}
        </button>

        {/* User Profile Badge */}
        <div className="topbar-user-badge" title="Anubhav Samanta — Dean of Academics">
          {profileSrcIndex >= 0 ? (
            <img
              src={profileSources[profileSrcIndex]}
              alt="Anubhav Samanta"
              onError={handleImgError}
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '1.5px solid var(--primary-500)',
                display: 'block',
              }}
            />
          ) : (
            <div className="topbar-user-avatar">AS</div>
          )}
          <div className="topbar-user-meta" style={{ lineHeight: 1.15, paddingRight: '0.2rem' }}>
            <div style={{ fontSize: '0.77rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Anubhav Samanta
            </div>
            <div style={{ fontSize: '0.64rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Dean of Academics
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
