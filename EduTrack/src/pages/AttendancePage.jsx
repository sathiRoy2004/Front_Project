import React, { useState, useEffect, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  CheckCheck,
  RotateCcw,
  Save,
  Users,
  Search,
  Keyboard,
  CheckCircle2,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  setAttendanceDate,
  setAttendanceSubjectId,
  setAttendanceSemester,
  setAttendanceSection,
  selectAttendanceSessionFilters,
} from '../features/filters/filtersSlice';
import { selectAllSubjects } from '../features/subjects/subjectsSlice';
import { selectEligibleSessionStudents } from '../selectors/studentSelectors';
import {
  selectActiveSessionRecordMap,
  selectStudentAttendanceStatsMap,
} from '../selectors/attendanceSelectors';
import {
  saveAttendanceSessionThunk,
  clearAttendanceMessage,
  selectAttendanceSaving,
  selectAttendanceSuccess,
  selectAttendanceError,
} from '../features/attendance/attendanceSlice';
import { ATTENDANCE_STATUS, STATUS_CONFIG, formatPercentage } from '../utils/attendanceCalculations';
import ToastNotification from '../components/common/ToastNotification';
import ConfirmationDialog from '../components/common/ConfirmationDialog';
import EmptyState from '../components/common/EmptyState';
import { SEMESTERS, SECTIONS } from '../data/seedData';

const getInitials = (name = '') => {
  const parts = name.trim().split(' ');
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase() || 'ST';
};

export const AttendancePage = () => {
  const dispatch = useAppDispatch();
  const outlet = useOutletContext() || {};
  const sessionFilters = useAppSelector(selectAttendanceSessionFilters);
  const subjects = useAppSelector(selectAllSubjects);
  const eligibleStudents = useAppSelector(selectEligibleSessionStudents);
  const existingRecordMap = useAppSelector(selectActiveSessionRecordMap);
  const studentStatsMap = useAppSelector(selectStudentAttendanceStatsMap);

  const isSaving = useAppSelector(selectAttendanceSaving);
  const successMessage = useAppSelector(selectAttendanceSuccess);
  const errorMessage = useAppSelector(selectAttendanceError);

  const [draftMarks, setDraftMarks] = useState({});
  const [markAllConfirmOpen, setMarkAllConfirmOpen] = useState(false);
  const [rosterSearch, setRosterSearch] = useState('');
  const [statusViewFilter, setStatusViewFilter] = useState('ALL');
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [keyboardRollCall, setKeyboardRollCall] = useState(false);

  // Sync draft marks whenever session filters change or existing records are loaded
  useEffect(() => {
    const marks = {};
    for (const student of eligibleStudents) {
      const record = existingRecordMap.get(student.id);
      if (record && record.status) {
        marks[student.id] = record.status;
      }
    }
    setDraftMarks(marks);
    setFocusedIndex(0);
  }, [
    sessionFilters.date,
    sessionFilters.subjectId,
    sessionFilters.semester,
    sessionFilters.section,
    existingRecordMap,
    eligibleStudents,
  ]);

  const selectedSubject = subjects.find((s) => s.id === sessionFilters.subjectId);

  const hasUnsavedChanges = useMemo(() => {
    for (const student of eligibleStudents) {
      const existing = existingRecordMap.get(student.id)?.status;
      const draft = draftMarks[student.id];
      if (existing !== draft) return true;
    }
    return false;
  }, [eligibleStudents, existingRecordMap, draftMarks]);

  const visibleStudents = useMemo(() => {
    return eligibleStudents.filter((student) => {
      if (rosterSearch.trim()) {
        const q = rosterSearch.toLowerCase();
        if (
          !student.name.toLowerCase().includes(q) &&
          !student.studentId.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      const mark = draftMarks[student.id];
      if (statusViewFilter === 'UNMARKED') return !mark;
      if (statusViewFilter === 'P') return mark === 'P';
      if (statusViewFilter === 'A') return mark === 'A';
      return true;
    });
  }, [eligibleStudents, rosterSearch, statusViewFilter, draftMarks]);

  const handleStatusSelect = (studentId, status) => {
    setDraftMarks((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  // Keyboard roll-call navigation (P / A / L / E + ArrowUp / ArrowDown)
  useEffect(() => {
    if (!keyboardRollCall || visibleStudents.length === 0) return;

    const handleKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      const key = e.key.toLowerCase();
      const targetStudent = visibleStudents[focusedIndex];

      if (key === 'arrowdown') {
        e.preventDefault();
        setFocusedIndex((i) => Math.min(visibleStudents.length - 1, i + 1));
      } else if (key === 'arrowup') {
        e.preventDefault();
        setFocusedIndex((i) => Math.max(0, i - 1));
      } else if (targetStudent) {
        let nextStatus = null;
        if (key === 'p' || key === '1') nextStatus = ATTENDANCE_STATUS.PRESENT;
        else if (key === 'a' || key === '2') nextStatus = ATTENDANCE_STATUS.ABSENT;
        else if (key === 'l' || key === '3') nextStatus = ATTENDANCE_STATUS.INTERNSHIP_PLACED;
        else if (key === 'e' || key === '4') nextStatus = ATTENDANCE_STATUS.OFFICIAL_ENGAGEMENT;

        if (nextStatus) {
          e.preventDefault();
          handleStatusSelect(targetStudent.id, nextStatus);
          setFocusedIndex((i) => Math.min(visibleStudents.length - 1, i + 1));
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [keyboardRollCall, visibleStudents, focusedIndex]);

  const handleMarkAllPresent = () => {
    const newMarks = { ...draftMarks };
    for (const student of eligibleStudents) {
      newMarks[student.id] = ATTENDANCE_STATUS.PRESENT;
    }
    setDraftMarks(newMarks);
    setMarkAllConfirmOpen(false);
  };

  const handleMarkUnmarkedPresent = () => {
    const newMarks = { ...draftMarks };
    for (const student of eligibleStudents) {
      if (!newMarks[student.id]) {
        newMarks[student.id] = ATTENDANCE_STATUS.PRESENT;
      }
    }
    setDraftMarks(newMarks);
  };

  const handleDiscardChanges = () => {
    const marks = {};
    for (const student of eligibleStudents) {
      const record = existingRecordMap.get(student.id);
      if (record && record.status) {
        marks[student.id] = record.status;
      }
    }
    setDraftMarks(marks);
  };

  const handleSaveAttendance = async () => {
    const sessionRecords = Object.entries(draftMarks).map(([studentId, status]) => ({
      studentId,
      status,
    }));

    if (sessionRecords.length === 0) {
      return;
    }

    await dispatch(
      saveAttendanceSessionThunk({
        date: sessionFilters.date,
        subjectId: sessionFilters.subjectId,
        semester: sessionFilters.semester,
        section: sessionFilters.section,
        sessionRecords,
      })
    );
  };

  let draftPresent = 0;
  let draftAbsent = 0;
  let draftPL = 0;
  let draftE = 0;
  let draftUnmarked = 0;

  for (const student of eligibleStudents) {
    const mark = draftMarks[student.id];
    if (mark === 'P') draftPresent++;
    else if (mark === 'A') draftAbsent++;
    else if (mark === 'PL') draftPL++;
    else if (mark === 'E') draftE++;
    else draftUnmarked++;
  }

  const markedCount = draftPresent + draftAbsent + draftPL + draftE;
  const completionPct = eligibleStudents.length > 0
    ? Math.round((markedCount / eligibleStudents.length) * 100)
    : 0;

  const draftCountable = draftPresent + draftAbsent;
  const draftPercentage = draftCountable > 0 ? ((draftPresent / draftCountable) * 100).toFixed(1) : 'N/A';

  return (
    <div>
      {/* Page Title & Save Action */}
      <div className="page-header-row">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
            <h2 className="page-heading">Class Attendance Tracker</h2>
            {selectedSubject && (
              <span className="badge badge-accent tabular-nums">
                {selectedSubject.subjectCode} • Sem {sessionFilters.semester}-{sessionFilters.section}
              </span>
            )}
            {hasUnsavedChanges && (
              <span className="badge badge-engagement">
                Unsaved Draft
              </span>
            )}
          </div>
          <p className="page-subtitle">
            Record, verify, and persist lecture participation with live ratio calculations.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn btn-sm ${keyboardRollCall ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setKeyboardRollCall((prev) => !prev)}
            title="Toggle fast keyboard roll call (P/A/L/E keys + Up/Down)"
          >
            <Keyboard size={15} />
            <span>{keyboardRollCall ? 'Roll Call Keys: On' : 'Keyboard Roll Call'}</span>
          </button>

          {draftUnmarked > 0 && markedCount > 0 && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleMarkUnmarkedPresent}
              disabled={isSaving}
            >
              <CheckCircle2 size={15} color="var(--status-p-solid)" />
              <span>Mark Remaining ({draftUnmarked}) P</span>
            </button>
          )}

          {hasUnsavedChanges && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleDiscardChanges}
              disabled={isSaving}
            >
              <RotateCcw size={14} />
              <span>Revert</span>
            </button>
          )}

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setMarkAllConfirmOpen(true)}
            disabled={eligibleStudents.length === 0 || isSaving}
            id="btn-mark-all-present"
          >
            <CheckCheck size={16} color="var(--primary-500)" />
            <span>Mark All Present</span>
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSaveAttendance}
            disabled={eligibleStudents.length === 0 || isSaving || Object.keys(draftMarks).length === 0}
            id="btn-save-attendance"
          >
            <Save size={16} />
            <span>{isSaving ? 'Saving...' : 'Save Attendance Session'}</span>
          </button>
        </div>
      </div>

      {/* Notifications */}
      {successMessage && (
        <ToastNotification
          type="success"
          message={successMessage}
          onClose={() => dispatch(clearAttendanceMessage())}
        />
      )}
      {errorMessage && (
        <ToastNotification
          type="error"
          message={errorMessage}
          onClose={() => dispatch(clearAttendanceMessage())}
        />
      )}

      {/* Session Filter Bar */}
      <div className="filter-bar" style={{ padding: '0.95rem 1.15rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', minWidth: '160px' }}>
          <label style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
            Lecture Date
          </label>
          <input
            type="date"
            className="date-input"
            value={sessionFilters.date}
            onChange={(e) => dispatch(setAttendanceDate(e.target.value))}
            id="attendance-date-picker"
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', flex: 1, minWidth: '240px' }}>
          <label style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
            Course Offering
          </label>
          <select
            className="select-control"
            value={sessionFilters.subjectId}
            onChange={(e) => dispatch(setAttendanceSubjectId(e.target.value))}
            id="attendance-subject-select"
          >
            {subjects.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.subjectCode} — {sub.subjectName} ({sub.department})
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', minWidth: '130px' }}>
          <label style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
            Semester
          </label>
          <select
            className="select-control"
            value={sessionFilters.semester}
            onChange={(e) => dispatch(setAttendanceSemester(Number(e.target.value)))}
          >
            {SEMESTERS.map((sem) => (
              <option key={sem} value={sem}>
                Semester {sem}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', minWidth: '115px' }}>
          <label style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
            Section
          </label>
          <select
            className="select-control"
            value={sessionFilters.section}
            onChange={(e) => dispatch(setAttendanceSection(e.target.value))}
          >
            {SECTIONS.map((sec) => (
              <option key={sec} value={sec}>
                Section {sec}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Session Completion Progress Capsule */}
      {eligibleStudents.length > 0 && (
        <div className="ios-progress-container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
            <span className="tabular-nums" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Roster Completion:{' '}
              <span style={{ color: 'var(--primary-600)' }}>{markedCount}</span> of {eligibleStudents.length} students ({completionPct}%)
            </span>
            {keyboardRollCall && (
              <span className="badge badge-accent" style={{ fontSize: '0.7rem' }}>
                Keys: P (Present) • A (Absent) • L (PL) • E (Eng) • ↑↓ Row
              </span>
            )}
          </div>

          <div className="ios-progress-pill-track">
            <div
              className="ios-progress-pill-fill"
              style={{
                width: `${completionPct}%`,
                background:
                  completionPct === 100
                    ? 'linear-gradient(90deg, #10b981, #059669)'
                    : 'linear-gradient(90deg, var(--primary-400), var(--primary-600))',
              }}
            />
          </div>
        </div>
      )}

      {/* Live Session Metrics Summary Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
          gap: '0.75rem',
          marginBottom: '1.15rem',
        }}
      >
        <div className="ios-glass-widget">
          <span className="ios-widget-label">Eligible</span>
          <div className="ios-widget-value">{eligibleStudents.length}</div>
        </div>

        <div className="ios-glass-widget">
          <span className="ios-widget-label" style={{ color: 'var(--status-p-text)' }}>
            <span className="status-dot" style={{ backgroundColor: 'var(--status-p-solid)' }} />
            Present (P)
          </span>
          <div className="ios-widget-value" style={{ color: 'var(--status-p-text)' }}>{draftPresent}</div>
        </div>

        <div className="ios-glass-widget">
          <span className="ios-widget-label" style={{ color: 'var(--status-a-text)' }}>
            <span className="status-dot" style={{ backgroundColor: 'var(--status-a-solid)' }} />
            Absent (A)
          </span>
          <div className="ios-widget-value" style={{ color: 'var(--status-a-text)' }}>{draftAbsent}</div>
        </div>

        <div className="ios-glass-widget">
          <span className="ios-widget-label" style={{ color: 'var(--status-pl-text)' }}>
            <span className="status-dot" style={{ backgroundColor: 'var(--status-pl-solid)' }} />
            Placement (PL)
          </span>
          <div className="ios-widget-value" style={{ color: 'var(--status-pl-text)' }}>{draftPL}</div>
        </div>

        <div className="ios-glass-widget">
          <span className="ios-widget-label" style={{ color: 'var(--status-e-text)' }}>
            <span className="status-dot" style={{ backgroundColor: 'var(--status-e-solid)' }} />
            Official Eng (E)
          </span>
          <div className="ios-widget-value" style={{ color: 'var(--status-e-text)' }}>{draftE}</div>
        </div>

        <div className="ios-glass-widget">
          <span className="ios-widget-label">Unmarked</span>
          <div
            className="ios-widget-value"
            style={{ color: draftUnmarked > 0 ? 'var(--status-e-text)' : 'var(--text-muted)' }}
          >
            {draftUnmarked}
          </div>
        </div>

        <div className="ios-glass-widget">
          <span className="ios-widget-label" style={{ color: 'var(--primary-600)' }}>
            <span className="status-dot" style={{ backgroundColor: 'var(--primary-500)' }} />
            Session %
          </span>
          <div className="ios-widget-value" style={{ color: 'var(--primary-600)' }}>
            {draftPercentage !== 'N/A' ? `${draftPercentage}%` : 'N/A'}
          </div>
        </div>
      </div>

      {/* Roster Quick Filter Toolbar */}
      {eligibleStudents.length > 0 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginBottom: '0.85rem',
            flexWrap: 'wrap',
          }}
        >
          <div className="search-input-wrapper" style={{ maxWidth: '300px' }}>
            <Search size={15} className="search-icon" />
            <input
              type="text"
              className="input-text"
              placeholder="Filter current class roster..."
              value={rosterSearch}
              onChange={(e) => {
                setRosterSearch(e.target.value);
                setFocusedIndex(0);
              }}
            />
          </div>

          <div className="ios-segmented-control">
            {[
              { id: 'ALL', label: `All (${eligibleStudents.length})` },
              { id: 'UNMARKED', label: `Unmarked (${draftUnmarked})` },
              { id: 'P', label: `Present (${draftPresent})` },
              { id: 'A', label: `Absent (${draftAbsent})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`ios-segmented-item ${statusViewFilter === tab.id ? 'active' : ''}`}
                onClick={() => {
                  setStatusViewFilter(tab.id);
                  setFocusedIndex(0);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Attendance Marking Table */}
      <div className="table-card">
        {eligibleStudents.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No eligible students found for this class session"
            description={`No active students are registered for Semester ${sessionFilters.semester}, Section ${sessionFilters.section} in the selected course.`}
          />
        ) : visibleStudents.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No students match the active roster filter"
            description="Switch back to 'All' or clear the search input to view the full class roster."
            action={
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setRosterSearch('');
                  setStatusViewFilter('ALL');
                }}
              >
                Show All Students
              </button>
            }
          />
        ) : (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ width: '60px' }}>#</th>
                  <th>Student</th>
                  <th>Student ID</th>
                  <th>Cumulative %</th>
                  <th>Recorded Status</th>
                  <th style={{ textAlign: 'center', width: '270px' }}>Mark Participation</th>
                </tr>
              </thead>
              <tbody>
                {visibleStudents.map((student, index) => {
                  const currentStatus = draftMarks[student.id];
                  const initials = getInitials(student.name);
                  const overall = studentStatsMap.get(student.id);
                  const isFocused = keyboardRollCall && index === focusedIndex;

                  return (
                    <tr
                      key={student.id}
                      className={isFocused ? 'row-focused' : ''}
                      onClick={() => setFocusedIndex(index)}
                    >
                      <td className="tabular-nums" style={{ color: 'var(--text-muted)', fontWeight: 600 }}>
                        {index + 1}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                          <div
                            className="student-avatar"
                            style={{
                              width: '30px',
                              height: '30px',
                              fontSize: '0.72rem',
                              background: 'linear-gradient(145deg, var(--primary-500), var(--primary-700))',
                            }}
                          >
                            {initials}
                          </div>
                          <div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                outlet.openStudentProfile?.(student.id);
                              }}
                              style={{
                                background: 'none',
                                border: 'none',
                                padding: 0,
                                fontWeight: 700,
                                color: 'var(--text-primary)',
                                cursor: 'pointer',
                                textAlign: 'left',
                              }}
                            >
                              {student.name}
                            </button>
                            <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                              {student.department}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="code-chip">{student.studentId}</span>
                      </td>
                      <td className="tabular-nums">
                        <span
                          style={{
                            fontWeight: 700,
                            color: overall?.isLow ? 'var(--status-a-text)' : 'var(--text-primary)',
                          }}
                        >
                          {formatPercentage(overall?.percentage)}
                        </span>
                      </td>
                      <td>
                        {currentStatus ? (
                          <span className={`badge ${STATUS_CONFIG[currentStatus]?.badgeClass}`}>
                            <span className="status-dot" />
                            <strong>{currentStatus}</strong> • {STATUS_CONFIG[currentStatus]?.label}
                          </span>
                        ) : (
                          <span className="badge badge-neutral">
                            <span className="status-dot" style={{ backgroundColor: 'var(--text-subtle)' }} />
                            Unmarked
                          </span>
                        )}
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <div className="status-pill-group" style={{ justifyContent: 'center' }}>
                          <button
                            type="button"
                            className={`status-pill-btn ${currentStatus === 'P' ? 'active-p' : ''}`}
                            onClick={() => handleStatusSelect(student.id, ATTENDANCE_STATUS.PRESENT)}
                            title="Present (Credit earned)"
                            id={`status-p-${student.id}`}
                          >
                            P
                          </button>
                          <button
                            type="button"
                            className={`status-pill-btn ${currentStatus === 'A' ? 'active-a' : ''}`}
                            onClick={() => handleStatusSelect(student.id, ATTENDANCE_STATUS.ABSENT)}
                            title="Absent (Unexcused)"
                            id={`status-a-${student.id}`}
                          >
                            A
                          </button>
                          <button
                            type="button"
                            className={`status-pill-btn ${currentStatus === 'PL' ? 'active-pl' : ''}`}
                            onClick={() => handleStatusSelect(student.id, ATTENDANCE_STATUS.INTERNSHIP_PLACED)}
                            title="Internship Placed (Excluded from denominator)"
                            id={`status-pl-${student.id}`}
                          >
                            PL
                          </button>
                          <button
                            type="button"
                            className={`status-pill-btn ${currentStatus === 'E' ? 'active-e' : ''}`}
                            onClick={() => handleStatusSelect(student.id, ATTENDANCE_STATUS.OFFICIAL_ENGAGEMENT)}
                            title="Official Engagement (Excluded from denominator)"
                            id={`status-e-${student.id}`}
                          >
                            E
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Confirmation Dialog for Mark All Present */}
      <ConfirmationDialog
        isOpen={markAllConfirmOpen}
        title="Mark All Students Present"
        message={`This will set all ${eligibleStudents.length} registered students for ${selectedSubject?.subjectCode || 'this session'} to 'Present (P)'. You can still adjust individual students before saving.`}
        confirmLabel="Mark All Present"
        onConfirm={handleMarkAllPresent}
        onCancel={() => setMarkAllConfirmOpen(false)}
      />
    </div>
  );
};

export default AttendancePage;
