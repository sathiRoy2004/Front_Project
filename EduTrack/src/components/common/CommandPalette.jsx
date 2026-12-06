import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  LayoutDashboard,
  Users,
  CalendarCheck,
  BookOpen,
  BarChart3,
  Settings,
  Sun,
  Moon,
  ArrowRight,
  CornerDownLeft,
  SlidersHorizontal,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { selectAllStudents } from '../../features/students/studentsSlice';
import { selectAllSubjects } from '../../features/subjects/subjectsSlice';
import { selectTheme, toggleTheme, toggleCompactView, selectCompactView } from '../../features/preferences/preferencesSlice';
import { selectStudentAttendanceStatsMap } from '../../selectors/attendanceSelectors';
import { formatPercentage } from '../../utils/attendanceCalculations';

export const CommandPalette = ({ isOpen, onClose, onSelectStudent }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const inputRef = useRef(null);

  const students = useAppSelector(selectAllStudents);
  const subjects = useAppSelector(selectAllSubjects);
  const statsMap = useAppSelector(selectStudentAttendanceStatsMap);
  const theme = useAppSelector(selectTheme);
  const compactView = useAppSelector(selectCompactView);

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = [];

    const navPages = [
      { id: 'nav-dash', group: 'Navigation', label: 'Academic Dashboard', subtitle: 'Overview, charts & watchlist', icon: LayoutDashboard, action: () => navigate('/') },
      { id: 'nav-stu', group: 'Navigation', label: 'Student Directory', subtitle: 'Manage cohorts & student profiles', icon: Users, action: () => navigate('/students') },
      { id: 'nav-att', group: 'Navigation', label: 'Take Attendance', subtitle: 'Record live classroom roll call', icon: CalendarCheck, action: () => navigate('/attendance') },
      { id: 'nav-sub', group: 'Navigation', label: 'Course Catalog', subtitle: 'Curriculum, credits & instructors', icon: BookOpen, action: () => navigate('/subjects') },
      { id: 'nav-rep', group: 'Navigation', label: 'Auditing & Reports', subtitle: 'Compliance statements & CSV export', icon: BarChart3, action: () => navigate('/reports') },
      { id: 'nav-set', group: 'Navigation', label: 'Settings & Thresholds', subtitle: 'Compliance floor, theme & backup', icon: Settings, action: () => navigate('/settings') },
    ];

    const quickActions = [
      {
        id: 'act-theme',
        group: 'Preferences',
        label: `Switch to ${theme === 'light' ? 'Dark Obsidian' : 'Light Porcelain'} Glass`,
        subtitle: 'Appearance theme',
        icon: theme === 'light' ? Moon : Sun,
        action: () => dispatch(toggleTheme()),
      },
      {
        id: 'act-density',
        group: 'Preferences',
        label: `Switch Table Density to ${compactView ? 'Comfortable' : 'Compact'}`,
        subtitle: 'Layout spacing',
        icon: SlidersHorizontal,
        action: () => dispatch(toggleCompactView()),
      },
    ];

    for (const p of navPages) {
      if (!q || p.label.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q)) {
        list.push(p);
      }
    }

    for (const a of quickActions) {
      if (!q || a.label.toLowerCase().includes(q) || a.subtitle.toLowerCase().includes(q)) {
        list.push(a);
      }
    }

    const matchingStudents = students
      .filter((s) =>
        !q
          ? false
          : s.name.toLowerCase().includes(q) ||
            s.studentId.toLowerCase().includes(q) ||
            s.department.toLowerCase().includes(q)
      )
      .slice(0, 6);

    for (const s of matchingStudents) {
      const stats = statsMap.get(s.id);
      list.push({
        id: `stu-${s.id}`,
        group: 'Students',
        label: s.name,
        subtitle: `${s.studentId} • ${s.department} • ${formatPercentage(stats?.percentage)}`,
        icon: Users,
        action: () => onSelectStudent(s.id),
      });
    }

    const matchingSubjects = subjects
      .filter((sub) =>
        !q
          ? false
          : sub.subjectCode.toLowerCase().includes(q) ||
            sub.subjectName.toLowerCase().includes(q) ||
            (sub.instructor || '').toLowerCase().includes(q)
      )
      .slice(0, 4);

    for (const sub of matchingSubjects) {
      list.push({
        id: `sub-${sub.id}`,
        group: 'Courses',
        label: `${sub.subjectCode} — ${sub.subjectName}`,
        subtitle: `${sub.department} • ${sub.instructor || 'Instructor TBD'}`,
        icon: BookOpen,
        action: () => navigate('/subjects'),
      });
    }

    return list;
  }, [query, students, subjects, statsMap, theme, compactView, navigate, dispatch, onSelectStudent]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (items.length > 0 ? (prev + 1) % items.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (items.length > 0 ? (prev - 1 + items.length) % items.length : 0));
    } else if (e.key === 'Enter' && items[activeIndex]) {
      e.preventDefault();
      items[activeIndex].action();
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="cmd-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmd-dialog" onKeyDown={handleKeyDown}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.7rem',
            padding: '0.9rem 1.1rem',
            borderBottom: '1px solid var(--glass-hairline)',
          }}
        >
          <Search size={18} color="var(--primary-500)" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page, search student name/ID, or course code..."
            style={{
              flex: 1,
              border: 'none',
              background: 'transparent',
              outline: 'none',
              color: 'var(--text-primary)',
              fontSize: '0.94rem',
              fontWeight: 500,
            }}
          />
          <kbd className="topbar-kbd">ESC</kbd>
        </div>

        <div style={{ maxHeight: '360px', overflowY: 'auto', padding: '0.55rem' }}>
          {items.length === 0 ? (
            <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              No matching pages, students, or courses found for "{query}".
            </div>
          ) : (
            items.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`cmd-item ${isSelected ? 'selected' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 9,
                        background: 'var(--glass-surface-recessed)',
                        border: '1px solid var(--glass-hairline)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--primary-500)',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={15} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.label}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.group} • {item.subtitle}
                      </div>
                    </div>
                  </div>
                  {isSelected ? <CornerDownLeft size={14} color="var(--primary-500)" /> : <ArrowRight size={14} color="var(--text-subtle)" />}
                </button>
              );
            })
          )}
        </div>

        <div
          style={{
            padding: '0.55rem 1rem',
            borderTop: '1px solid var(--glass-hairline)',
            background: 'var(--glass-surface-recessed)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.72rem',
            color: 'var(--text-muted)',
          }}
        >
          <span>Tip: Type a student name or roll ID to open their 360° profile</span>
          <span>↑↓ Navigate • ↵ Open</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
