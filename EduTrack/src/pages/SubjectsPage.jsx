import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookPlus,
  Search,
  FilterX,
  Edit2,
  Trash2,
  BookOpen,
  User,
  GraduationCap,
  CalendarCheck,
  Users,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  selectAllSubjects,
  deleteSubject,
  clearSubjectStatusMessage,
} from '../features/subjects/subjectsSlice';
import {
  setSubjectSearchQuery,
  setSubjectDepartmentFilter,
  setSubjectSemesterFilter,
  resetSubjectFilters,
  selectSubjectFilters,
  setAttendanceSubjectId,
  setAttendanceSemester,
  setAttendanceSection,
} from '../features/filters/filtersSlice';
import { selectAllStudents } from '../features/students/studentsSlice';
import { selectAllAttendanceRecords } from '../features/attendance/attendanceSlice';
import { selectAttendanceThreshold } from '../features/preferences/preferencesSlice';
import SubjectFormModal from '../components/subjects/SubjectFormModal';
import ConfirmationDialog from '../components/common/ConfirmationDialog';
import ToastNotification from '../components/common/ToastNotification';
import EmptyState from '../components/common/EmptyState';
import { DEPARTMENTS, SEMESTERS } from '../data/seedData';
import { calculateAttendanceStats, formatPercentage } from '../utils/attendanceCalculations';

export const SubjectsPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const allSubjects = useAppSelector(selectAllSubjects);
  const allStudents = useAppSelector(selectAllStudents);
  const allRecords = useAppSelector(selectAllAttendanceRecords);
  const threshold = useAppSelector(selectAttendanceThreshold);
  const filters = useAppSelector(selectSubjectFilters);
  const statusMessage = useAppSelector((state) => state.subjects.statusMessage);
  const errorMessage = useAppSelector((state) => state.subjects.error);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [subjectToEdit, setSubjectToEdit] = useState(null);
  const [deleteSubjectTarget, setDeleteSubjectTarget] = useState(null);

  const subjectMetricsMap = useMemo(() => {
    const map = new Map();
    for (const sub of allSubjects) {
      const recs = allRecords.filter((r) => r.subjectId === sub.id);
      const enrolled = allStudents.filter(
        (s) =>
          s.status !== 'inactive' &&
          Number(s.semester) === Number(sub.semester) &&
          (!Array.isArray(s.subjectIds) || s.subjectIds.length === 0 || s.subjectIds.includes(sub.id))
      );
      const uniqueDates = new Set(recs.map((r) => `${r.date}_${r.section}`));
      map.set(sub.id, {
        stats: calculateAttendanceStats(recs),
        enrolledCount: enrolled.length,
        sessionsCount: uniqueDates.size,
      });
    }
    return map;
  }, [allSubjects, allStudents, allRecords]);

  const filteredSubjects = allSubjects.filter((subject) => {
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      const codeMatches = subject.subjectCode.toLowerCase().includes(q);
      const nameMatches = subject.subjectName.toLowerCase().includes(q);
      const instMatches = (subject.instructor || '').toLowerCase().includes(q);
      if (!codeMatches && !nameMatches && !instMatches) return false;
    }
    if (filters.department !== 'All' && subject.department !== filters.department) {
      return false;
    }
    if (filters.semester !== 'All' && Number(subject.semester) !== Number(filters.semester)) {
      return false;
    }
    return true;
  });

  const handleOpenAdd = () => {
    setSubjectToEdit(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (subject) => {
    setSubjectToEdit(subject);
    setIsModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deleteSubjectTarget) {
      dispatch(deleteSubject(deleteSubjectTarget.id));
      setDeleteSubjectTarget(null);
    }
  };

  const handleJumpToAttendance = (sub) => {
    dispatch(setAttendanceSubjectId(sub.id));
    dispatch(setAttendanceSemester(Number(sub.semester)));
    if (sub.sections && sub.sections.length > 0) {
      dispatch(setAttendanceSection(sub.sections[0]));
    }
    navigate('/attendance');
  };

  return (
    <div>
      <div className="page-header-row">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <h2 className="page-heading">Course Offerings & Subjects</h2>
            <span className="badge badge-accent tabular-nums">{filteredSubjects.length} Courses</span>
          </div>
          <p className="page-subtitle">
            Configure curriculum catalog, faculty assignments, credits, and monitor course-level attendance health.
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd} id="btn-add-subject">
          <BookPlus size={18} />
          <span>Add Course Offering</span>
        </button>
      </div>

      {statusMessage && (
        <ToastNotification
          type="success"
          message={statusMessage}
          onClose={() => dispatch(clearSubjectStatusMessage())}
        />
      )}
      {errorMessage && (
        <ToastNotification
          type="error"
          message={errorMessage}
          onClose={() => dispatch(clearSubjectStatusMessage())}
        />
      )}

      {/* Filter and Search Bar */}
      <div className="filter-bar">
        <div className="search-input-wrapper">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            className="input-text"
            placeholder="Search by course code, title, or instructor..."
            value={filters.searchQuery}
            onChange={(e) => dispatch(setSubjectSearchQuery(e.target.value))}
          />
        </div>

        <select
          className="select-control"
          style={{ width: 'auto', minWidth: '160px' }}
          value={filters.department}
          onChange={(e) => dispatch(setSubjectDepartmentFilter(e.target.value))}
        >
          <option value="All">All Departments</option>
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        <select
          className="select-control"
          style={{ width: 'auto', minWidth: '130px' }}
          value={filters.semester}
          onChange={(e) => dispatch(setSubjectSemesterFilter(e.target.value))}
        >
          <option value="All">All Semesters</option>
          {SEMESTERS.map((sem) => (
            <option key={sem} value={sem}>
              Semester {sem}
            </option>
          ))}
        </select>

        <button
          className="btn btn-secondary btn-sm"
          onClick={() => dispatch(resetSubjectFilters())}
          title="Reset filters"
        >
          <FilterX size={15} />
          <span>Reset</span>
        </button>
      </div>

      {/* Subjects Grid */}
      {filteredSubjects.length === 0 ? (
        <div className="table-card">
          <EmptyState
            icon={BookOpen}
            title="No courses match the criteria"
            description="Adjust your search query or department/semester filters to browse available curriculum."
            action={
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => dispatch(resetSubjectFilters())}
              >
                Reset Filters
              </button>
            }
          />
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))',
            gap: '1.15rem',
            marginBottom: '2rem',
          }}
        >
          {filteredSubjects.map((sub) => {
            const metrics = subjectMetricsMap.get(sub.id);
            const pct = metrics?.stats?.percentage ?? null;
            const isLow = pct !== null && pct < threshold;

            return (
              <div
                key={sub.id}
                className="table-card"
                style={{
                  padding: '1.25rem',
                  marginBottom: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.65rem',
                    }}
                  >
                    <span className="code-chip" style={{ fontSize: '0.88rem', fontWeight: 700 }}>
                      {sub.subjectCode}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      {pct !== null && (
                        <span className={`badge tabular-nums ${isLow ? 'badge-danger' : 'badge-present'}`}>
                          {formatPercentage(pct)}
                        </span>
                      )}
                      <span className="badge badge-neutral tabular-nums">
                        {sub.credits ? `${sub.credits} Credits` : '3 Credits'}
                      </span>
                    </div>
                  </div>

                  <h3
                    style={{
                      fontSize: '1.04rem',
                      fontWeight: 800,
                      color: 'var(--text-primary)',
                      marginBottom: '0.35rem',
                    }}
                  >
                    {sub.subjectName}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.81rem',
                      color: 'var(--text-muted)',
                      marginBottom: '0.9rem',
                    }}
                  >
                    {sub.department} • Semester {sub.semester}
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.4rem',
                      padding: '0.78rem',
                      backgroundColor: 'var(--glass-surface-recessed)',
                      borderRadius: '12px',
                      border: '1px solid var(--glass-hairline)',
                      fontSize: '0.8rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <User size={13} color="var(--primary-500)" />
                      <span>
                        Instructor: <strong style={{ color: 'var(--text-primary)' }}>{sub.instructor || 'TBD'}</strong>
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <GraduationCap size={13} color="var(--primary-500)" />
                      <span>
                        Sections:{' '}
                        <strong style={{ color: 'var(--text-primary)' }}>
                          {sub.sections && sub.sections.length > 0 ? sub.sections.join(', ') : 'All'}
                        </strong>
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }} className="tabular-nums">
                      <Users size={13} color="var(--primary-500)" />
                      <span>
                        Cohort: <strong style={{ color: 'var(--text-primary)' }}>{metrics?.enrolledCount || 0} students</strong> • {metrics?.sessionsCount || 0} sessions logged
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    marginTop: '1.1rem',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--glass-hairline)',
                  }}
                >
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => handleJumpToAttendance(sub)}
                  >
                    <CalendarCheck size={13} />
                    <span>Take Roll Call</span>
                  </button>

                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleOpenEdit(sub)}
                    >
                      <Edit2 size={13} />
                      <span>Edit</span>
                    </button>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => setDeleteSubjectTarget(sub)}
                      style={{ color: 'var(--status-a-text)' }}
                    >
                      <Trash2 size={13} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      <SubjectFormModal
        isOpen={isModalOpen}
        subjectToEdit={subjectToEdit}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Confirmation Dialog for Delete */}
      <ConfirmationDialog
        isOpen={Boolean(deleteSubjectTarget)}
        title="Delete Course Offering"
        message={`Are you sure you want to remove course "${deleteSubjectTarget?.subjectCode} — ${deleteSubjectTarget?.subjectName}"?`}
        confirmLabel="Delete Subject"
        isDestructive={true}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteSubjectTarget(null)}
      />
    </div>
  );
};

export default SubjectsPage;
