import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import CommandPalette from '../common/CommandPalette';
import StudentProfileDrawer from '../students/StudentProfileDrawer';

export const AppLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [inspectedStudentId, setInspectedStudentId] = useState(null);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleToggleSidebar = () => {
    if (window.innerWidth <= 768) {
      setIsMobileOpen((prev) => !prev);
    } else {
      setIsCollapsed((prev) => !prev);
    }
  };

  const handleCloseMobile = () => {
    setIsMobileOpen(false);
  };

  return (
    <div className="app-container">
      <Sidebar
        isCollapsed={isCollapsed}
        isMobileOpen={isMobileOpen}
        onCloseMobile={handleCloseMobile}
      />
      <div className={`main-wrapper ${isCollapsed ? 'expanded' : ''}`}>
        <Topbar
          onToggleSidebar={handleToggleSidebar}
          onOpenCommandPalette={() => setIsCommandOpen(true)}
        />
        <main className="page-content">
          <Outlet context={{ openStudentProfile: (id) => setInspectedStudentId(id) }} />
        </main>
      </div>

      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onSelectStudent={(id) => setInspectedStudentId(id)}
      />

      <StudentProfileDrawer
        studentId={inspectedStudentId}
        onClose={() => setInspectedStudentId(null)}
      />
    </div>
  );
};

export default AppLayout;
