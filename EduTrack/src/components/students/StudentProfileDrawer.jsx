import React, { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X,
  Mail,
  BookOpen,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  FileSpreadsheet,
  Edit2,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { selectAllStudents } from '../../features/students/studentsSlice';
import { selectAllAttendanceRecords } from '../../features/attendance/attendanceSlice';
import { selectAllSubjects } from '../../features/subjects/subjectsSlice';
import { selectAttendanceThreshold } from '../../features/preferences/preferencesSlice';
import { setReportFilter } from '../../features/filters/filtersSlice';
import {
  calculateAttendanceStats,
  calculateThresholdProjection,
  formatPercentage,
} from '../../utils/attendanceCalculations';
import { formatDisplayDate } from '../../utils/dateUtils';
import StatusBadge from '../common/StatusBadge';

const getInitials = (name = '') => {
  const parts = name.trim().split(' ');
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return name.slice(0, 2).toUpperCase() || 'ST';
};

export const StudentProfileDrawer = ({ studentId, onClose, onEditStudent }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const students = useAppSelector(selectAllStudents);
  const allRecords = useAppSelector(selectAllAttendanceRecords);
  const subjects = useAppSelector(selectAllSubjects);
  const threshold = useAppSelector(selectAttendanceThreshold);

  const student = useMemo(
    () => students.find((s) => s.id === studentId) || null,
    [students, studentId]
  );

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && student) {
        onClose();
      }
    };
    if (student) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [student, onClose]);

  const studentRecords = useMemo(() => {
    if (!student) return [];
    return allRecords
      .filter((r) => r.studentId === student.id)
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [allRecords, student]);

  const overallStats = useMemo(
    () => calculateAttendanceStats(studentRecords),
    [studentRecords]
  );

  const projection = useMemo(
    () => calculateThresholdProjection(overallStats.present, overallStats.absent, threshold),
    [overallStats.present, overallStats.absent, threshold]
  );

  const subjectBreakdown = useMemo(() => {
    if (!student) return [];
    const subjectMap = new Map(subjects.map((s) => [s.id, s]));
    const grouped = new Map();

    // Include enrolled subjects even if 0 records
    for (const subId of student.subjectIds || []) {
      grouped.set(subId, []);
    }
    for (const rec of studentRecords) {
      if (!grouped.has(rec.subjectId)) {
        grouped.set(rec.subjectId, []);
      }
      grouped.get(rec.subjectId).push(rec);
    }

    return Array.from(grouped.entries()).map(([subId, recs]) => {
      const sub = subjectMap.get(subId);
      return {
        subjectId: subId,
        code: sub?.subjectCode || subId,
        name: sub?.subjectName || 'Course',
        stats: calculateAttendanceStats(recs),
      };
    });
  }, [student, studentRecords, subjects]);

  if (!student) return null;

  const isLow = overallStats.percentage !== null && overallStats.percentage < threshold;

  const handleViewFullAudit = () => {
    dispatch(setReportFilter({ field: 'mode', value: 'monthly' }));
    dispatch(setReportFilter({ field: 'studentId', value: student.id }));
    onClose();
    navigate('/reports');
  };

  return (
    <div
      className="drawer-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Academic profile for ${student.name}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-panel">
        {/* Header */}
        <div
          style={{
            padding: '1.2rem 1.4rem',
            borderBottom: '1px solid var(--glass-hairline)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div
              className="student-avatar"
              style={{
                width: '44px',
                height: '44px',
                fontSize: '0.95rem',
                background: 'linear-gradient(145deg, var(--primary-500), var(--primary-700))',
              }}
            >
              {getInitials(student.name)}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {student.name}
                </h3>
                <span className={`badge ${student.status === 'inactive' ? 'badge-neutral' : 'badge-present'}`}>
                  <span className="status-dot" />
                  {student.status === 'inactive' ? 'Inactive' : 'Active'}
                </span>
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                <span className="code-chip" style={{ fontSize: '0.72rem', padding: '0.1rem 0.4rem', marginRight: '0.45rem' }}>
                  {student.studentId}
                </span>
                {student.department} • Sem {student.semester} Sec {student.section}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close student profile"
            className="sidebar-toggle-btn"
          >
            <X size={17} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem 1.4rem', display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          {/* Contact & Standing Card */}
          <div
            style={{
              background: 'var(--glass-surface)',
              border: '1px solid var(--glass-hairline)',
              borderRadius: '16px',
              padding: '1rem 1.1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' }}>
                Overall Attendance Standing
              </span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                <span
                  className="tabular-nums"
                  style={{
                    fontSize: '1.85rem',
                    fontWeight: 800,
                    color: isLow ? 'var(--status-a-text)' : 'var(--text-primary)',
                    letterSpacing: '-0.03em',
                  }}
                >
                  {formatPercentage(overallStats.percentage)}
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  ({overallStats.present} / {overallStats.countable} countable)
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                <Mail size={13} />
                <span>{student.email}</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem', textAlign: 'center' }}>
              <div className="badge badge-present" style={{ justifyContent: 'center' }}>P: {overallStats.present}</div>
              <div className="badge badge-absent" style={{ justifyContent: 'center' }}>A: {overallStats.absent}</div>
              <div className="badge badge-placement" style={{ justifyContent: 'center' }}>PL: {overallStats.internshipPlaced}</div>
              <div className="badge badge-engagement" style={{ justifyContent: 'center' }}>E: {overallStats.officialEngagement}</div>
            </div>
          </div>

          {/* Attendance Recovery / Margin Calculator */}
          {projection.status !== 'no-data' && (
            <div
              style={{
                borderRadius: '14px',
                padding: '0.85rem 1rem',
                background: projection.status === 'recovery' ? 'var(--status-a-bg)' : 'var(--status-p-bg)',
                border: `1px solid ${projection.status === 'recovery' ? 'var(--status-a-border)' : 'var(--status-p-border)'}`,
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.7rem',
              }}
            >
              {projection.status === 'recovery' ? (
                <AlertTriangle size={18} style={{ color: 'var(--status-a-text)', flexShrink: 0, marginTop: '2px' }} />
              ) : (
                <CheckCircle2 size={18} style={{ color: 'var(--status-p-text)', flexShrink: 0, marginTop: '2px' }} />
              )}
              <div style={{ fontSize: '0.82rem', lineHeight: 1.45 }}>
                {projection.status === 'recovery' ? (
                  <>
                    <strong style={{ color: 'var(--status-a-text)' }}>
                      Recovery Plan ({threshold}% Target):
                    </strong>{' '}
                    <span style={{ color: 'var(--text-primary)' }}>
                      Needs{' '}
                      <strong className="tabular-nums">
                        {projection.classesNeeded === Infinity ? 'unreachable' : `${projection.classesNeeded} consecutive Present`}
                      </strong>{' '}
                      session{projection.classesNeeded === 1 ? '' : 's'} to restore eligibility.
                    </span>
                  </>
                ) : (
                  <>
                    <strong style={{ color: 'var(--status-p-text)' }}>
                      Compliant ({threshold}% Target):
                    </strong>{' '}
                    <span style={{ color: 'var(--text-primary)' }}>
                      Safe absence margin of{' '}
                      <strong className="tabular-nums">
                        {projection.safeMargin === Infinity ? 'unlimited' : `${projection.safeMargin} session${projection.safeMargin === 1 ? '' : 's'}`}
                      </strong>{' '}
                      before dropping below floor.
                    </span>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Subject-wise Breakdown */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.6rem' }}>
              <BookOpen size={15} color="var(--primary-500)" />
              <h4 style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Course-wise Breakdown
              </h4>
            </div>
            {subjectBreakdown.length === 0 ? (
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No course enrolments recorded.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {subjectBreakdown.map((item) => {
                  const pct = item.stats.percentage;
                  const subLow = pct !== null && pct < threshold;
                  return (
                    <div
                      key={item.subjectId}
                      style={{
                        background: 'var(--glass-surface)',
                        border: '1px solid var(--glass-hairline)',
                        borderRadius: '12px',
                        padding: '0.7rem 0.9rem',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                        <div>
                          <span className="code-chip" style={{ fontSize: '0.72rem', padding: '0.1rem 0.4rem', marginRight: '0.45rem' }}>
                            {item.code}
                          </span>
                          <span style={{ fontSize: '0.83rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                            {item.name}
                          </span>
                        </div>
                        <span
                          className="tabular-nums"
                          style={{
                            fontSize: '0.86rem',
                            fontWeight: 800,
                            color: subLow ? 'var(--status-a-text)' : 'var(--text-primary)',
                          }}
                        >
                          {formatPercentage(pct)}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                        <span>
                          P: {item.stats.present} • A: {item.stats.absent} • PL: {item.stats.internshipPlaced} • E: {item.stats.officialEngagement}
                        </span>
                        {pct !== null && (
                          <div className="attendance-progress-track" style={{ width: '72px' }}>
                            <div
                              className="attendance-progress-fill"
                              style={{
                                width: `${Math.min(100, Math.max(0, pct))}%`,
                                backgroundColor: subLow ? 'var(--status-a-solid)' : 'var(--status-p-solid)',
                              }}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Recent Attendance Timeline */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.6rem' }}>
              <Calendar size={15} color="var(--primary-500)" />
              <h4 style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Recent Session Log ({studentRecords.length})
              </h4>
            </div>
            {studentRecords.length === 0 ? (
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No attendance sessions recorded yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {studentRecords.slice(0, 10).map((rec) => {
                  const sub = subjects.find((s) => s.id === rec.subjectId);
                  return (
                    <div
                      key={rec.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.52rem 0.78rem',
                        borderRadius: '10px',
                        background: 'var(--glass-surface-recessed)',
                        border: '1px solid var(--glass-hairline)',
                        fontSize: '0.8rem',
                      }}
                    >
                      <div>
                        <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                          {sub?.subjectCode || rec.subjectId}
                        </span>
                        <span style={{ color: 'var(--text-muted)', marginLeft: '0.45rem' }}>
                          {formatDisplayDate(rec.date)}
                        </span>
                      </div>
                      <StatusBadge status={rec.status} showLabel={false} />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleViewFullAudit}>
            <FileSpreadsheet size={14} />
            <span>Open in Audit Ledger</span>
          </button>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {onEditStudent && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  onClose();
                  onEditStudent(student);
                }}
              >
                <Edit2 size={14} />
                <span>Edit Profile</span>
              </button>
            )}
            <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfileDrawer;
