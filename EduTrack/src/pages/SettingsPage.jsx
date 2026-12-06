import React, { useState, useRef } from 'react';
import {
  Sliders,
  RotateCcw,
  Database,
  Info,
  Sun,
  Moon,
  Download,
  Upload,
  LayoutList,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  setAttendanceThreshold,
  selectAttendanceThreshold,
  selectTheme,
  setTheme,
  selectCompactView,
  toggleCompactView,
  resetPreferences,
} from '../features/preferences/preferencesSlice';
import {
  resetStudents,
  selectTotalStudentsCount,
  selectAllStudents,
} from '../features/students/studentsSlice';
import {
  resetSubjects,
  selectAllSubjects,
} from '../features/subjects/subjectsSlice';
import {
  resetAttendance,
  selectAllAttendanceRecords,
} from '../features/attendance/attendanceSlice';
import { clearPersistedState } from '../utils/storage';
import { getTodayString } from '../utils/dateUtils';
import ConfirmationDialog from '../components/common/ConfirmationDialog';
import ToastNotification from '../components/common/ToastNotification';

export const SettingsPage = () => {
  const dispatch = useAppDispatch();
  const fileInputRef = useRef(null);

  const currentThreshold = useAppSelector(selectAttendanceThreshold);
  const currentTheme = useAppSelector(selectTheme);
  const compactView = useAppSelector(selectCompactView);

  const totalStudents = useAppSelector(selectTotalStudentsCount);
  const allStudents = useAppSelector(selectAllStudents);
  const allSubjects = useAppSelector(selectAllSubjects);
  const allAttendance = useAppSelector(selectAllAttendanceRecords);

  const [thresholdInput, setThresholdInput] = useState(currentThreshold);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  const handleSaveThreshold = (e) => {
    e.preventDefault();
    const val = Number(thresholdInput);
    if (isNaN(val) || val < 0 || val > 100) {
      setNotification({
        type: 'error',
        message: 'Threshold must be a valid number between 0% and 100%.',
      });
      return;
    }
    dispatch(setAttendanceThreshold(val));
    setNotification({
      type: 'success',
      message: `Minimum attendance threshold updated to ${Math.round(val)}%.`,
    });
  };

  const handleConfirmResetData = () => {
    clearPersistedState();
    dispatch(resetStudents());
    dispatch(resetSubjects());
    dispatch(resetAttendance());
    dispatch(resetPreferences());
    setThresholdInput(45);
    setResetConfirmOpen(false);
    setNotification({
      type: 'success',
      message: 'All application data has been reset to the default sample dataset.',
    });
  };

  const handleExportSnapshot = () => {
    try {
      const payload = {
        app: 'EduTrack',
        exportedAt: new Date().toISOString(),
        preferences: {
          attendanceThreshold: currentThreshold,
          theme: currentTheme,
          compactView,
        },
        students: allStudents,
        subjects: allSubjects,
        attendance: allAttendance,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `edutrack_backup_${getTodayString()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setNotification({
        type: 'success',
        message: 'Full JSON snapshot exported successfully.',
      });
    } catch (err) {
      setNotification({
        type: 'error',
        message: 'Failed to export JSON backup.',
      });
    }
  };

  const handleImportSnapshot = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const parsed = JSON.parse(evt.target?.result);
        if (
          !parsed ||
          !Array.isArray(parsed.students) ||
          !Array.isArray(parsed.subjects) ||
          !Array.isArray(parsed.attendance)
        ) {
          throw new Error('Invalid EduTrack backup schema.');
        }

        const entities = {};
        const ids = [];
        for (const s of parsed.students) {
          if (s.id) {
            ids.push(s.id);
            entities[s.id] = s;
          }
        }

        const storageSnapshot = {
          students: { ids, entities },
          subjects: { items: parsed.subjects },
          attendance: { records: parsed.attendance },
          preferences: parsed.preferences || { attendanceThreshold: currentThreshold, theme: currentTheme, compactView },
          savedAt: new Date().toISOString(),
        };

        localStorage.setItem('attendease_state_v1', JSON.stringify(storageSnapshot));
        setNotification({
          type: 'success',
          message: `Imported ${ids.length} students, ${parsed.subjects.length} courses, and ${parsed.attendance.length} attendance records. Reloading workspace...`,
        });
        setTimeout(() => window.location.reload(), 900);
      } catch (err) {
        setNotification({
          type: 'error',
          message: err.message || 'Could not parse backup file.',
        });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  let storageSizeKb = '0';
  try {
    const raw = localStorage.getItem('attendease_state_v1');
    if (raw) {
      storageSizeKb = (new Blob([raw]).size / 1024).toFixed(2);
    }
  } catch (err) {
    // ignore
  }

  return (
    <div style={{ maxWidth: '960px' }}>
      <div className="page-header-row">
        <div>
          <h2 className="page-heading">System Settings & Academic Thresholds</h2>
          <p className="page-subtitle">
            Configure Liquid Glass appearance, compliance policy floors, and manage local data backups.
          </p>
        </div>
      </div>

      {notification && (
        <ToastNotification
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}

      {/* Appearance & Layout Density */}
      <div className="table-card" style={{ padding: '1.45rem', marginBottom: '1.35rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
          <LayoutList size={19} color="var(--primary-500)" />
          <h3 style={{ fontSize: '1.06rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Interface Appearance & Density
          </h3>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1rem',
            marginTop: '0.85rem',
          }}
        >
          <div
            style={{
              background: 'var(--glass-surface-recessed)',
              border: '1px solid var(--glass-hairline)',
              borderRadius: '14px',
              padding: '0.95rem 1.05rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                Liquid Glass Material
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                Porcelain Daylight or Obsidian Dark
              </div>
            </div>

            <div className="ios-segmented-control">
              <button
                type="button"
                className={`ios-segmented-item ${currentTheme === 'light' ? 'active' : ''}`}
                onClick={() => dispatch(setTheme('light'))}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Sun size={13} />
                  Light
                </span>
              </button>
              <button
                type="button"
                className={`ios-segmented-item ${currentTheme === 'dark' ? 'active' : ''}`}
                onClick={() => dispatch(setTheme('dark'))}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Moon size={13} />
                  Dark
                </span>
              </button>
            </div>
          </div>

          <div
            style={{
              background: 'var(--glass-surface-recessed)',
              border: '1px solid var(--glass-hairline)',
              borderRadius: '14px',
              padding: '0.95rem 1.05rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                Table & Card Density
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                Adjust vertical padding across rosters
              </div>
            </div>

            <button
              type="button"
              className={`btn btn-sm ${compactView ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => dispatch(toggleCompactView())}
            >
              {compactView ? 'Compact' : 'Comfortable'}
            </button>
          </div>
        </div>
      </div>

      {/* Threshold Configuration Card */}
      <div className="table-card" style={{ padding: '1.45rem', marginBottom: '1.35rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.7rem' }}>
          <Sliders size={19} color="var(--primary-500)" />
          <h3 style={{ fontSize: '1.06rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Attendance Compliance Threshold
          </h3>
        </div>

        <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '1.15rem', lineHeight: '1.6' }}>
          Students with an individual attendance percentage strictly below this value are flagged on the dashboard,
          directory, and compliance reports. The default institutional threshold is{' '}
          <strong style={{ color: 'var(--primary-600)' }}>45%</strong>.
        </p>

        <form onSubmit={handleSaveThreshold} style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input
              type="number"
              min={0}
              max={100}
              value={thresholdInput}
              onChange={(e) => setThresholdInput(e.target.value)}
              className="input-text tabular-nums"
              style={{ width: '96px', fontWeight: 700, textAlign: 'center' }}
              id="input-threshold"
            />
            <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>%</span>
          </div>

          <input
            type="range"
            min={0}
            max={100}
            value={thresholdInput}
            onChange={(e) => setThresholdInput(e.target.value)}
            style={{ width: '180px', accentColor: 'var(--primary-500)' }}
          />

          <button type="submit" className="btn btn-primary" id="btn-save-threshold">
            Save Threshold Policy
          </button>
        </form>
      </div>

      {/* Local Storage & Backup Card */}
      <div className="table-card" style={{ padding: '1.45rem', marginBottom: '1.35rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.85rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Database size={19} color="var(--primary-500)" />
            <h3 style={{ fontSize: '1.06rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              Workspace Storage & JSON Backup
            </h3>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleExportSnapshot}>
              <Download size={14} />
              <span>Export JSON Backup</span>
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={14} />
              <span>Restore JSON</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportSnapshot}
              style={{ display: 'none' }}
            />
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'var(--glass-surface-recessed)',
            border: '1px solid var(--glass-hairline)',
            borderRadius: '14px',
            padding: '1rem',
            marginBottom: '1.15rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '1rem',
          }}
        >
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
              Stored Students
            </span>
            <div className="tabular-nums" style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {totalStudents} records
            </div>
          </div>

          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
              Stored Courses
            </span>
            <div className="tabular-nums" style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {allSubjects.length} subjects
            </div>
          </div>

          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
              Stored Attendance
            </span>
            <div className="tabular-nums" style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {allAttendance.length} entries
            </div>
          </div>

          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
              Browser Storage
            </span>
            <div className="tabular-nums" style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              ~{storageSizeKb} KB
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.75rem',
            backgroundColor: 'var(--primary-50)',
            border: '1px solid var(--primary-200)',
            borderRadius: '12px',
            padding: '0.85rem 1rem',
            fontSize: '0.84rem',
            color: 'var(--text-secondary)',
            lineHeight: '1.5',
          }}
        >
          <Info size={18} color="var(--primary-500)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong style={{ color: 'var(--text-primary)' }}>Local Persistence Architecture:</strong> EduTrack
            persists all students, course configurations, attendance logs, and theme preferences directly in your
            browser's <code>localStorage</code>. Use JSON backup exports to move snapshots across browsers.
          </div>
        </div>
      </div>

      {/* Reset Demo Data Card */}
      <div className="table-card" style={{ padding: '1.45rem', borderColor: 'var(--status-a-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.7rem' }}>
          <RotateCcw size={19} color="var(--status-a-solid)" />
          <h3 style={{ fontSize: '1.06rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Reset Demonstration Dataset
          </h3>
        </div>

        <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '1.15rem', lineHeight: '1.6' }}>
          Reverts all students, courses, attendance sessions, and thresholds back to the initial seed dataset.
          Custom entries created during this session will be cleared.
        </p>

        <button
          type="button"
          className="btn btn-danger"
          onClick={() => setResetConfirmOpen(true)}
          id="btn-reset-demo-data"
        >
          <RotateCcw size={16} />
          <span>Reset All Demo Data</span>
        </button>
      </div>

      {/* Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={resetConfirmOpen}
        title="Reset Demo Dataset?"
        message="This will restore the original student roster, standard subjects, multi-date attendance history, and default 45% threshold. Are you sure you wish to proceed?"
        confirmLabel="Yes, Reset Everything"
        isDestructive={true}
        onConfirm={handleConfirmResetData}
        onCancel={() => setResetConfirmOpen(false)}
      />
    </div>
  );
};

export default SettingsPage;
