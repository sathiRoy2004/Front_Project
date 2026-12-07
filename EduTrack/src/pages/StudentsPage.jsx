import React, { useState, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  UserPlus,
  Search,
  FilterX,
  Edit2,
  Trash2,
  UserCheck,
  UserX,
  Mail,
  Download,
  AlertTriangle,
  Eye,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  setStudentSearchQuery,
  setStudentDepartmentFilter,
  setStudentSemesterFilter,
  setStudentSectionFilter,
  setStudentStatusFilter,
  resetStudentFilters,
  selectStudentFilters,
} from '../features/filters/filtersSlice';
import { selectFilteredStudents } from '../selectors/studentSelectors';
import { selectStudentAttendanceStatsMap } from '../selectors/attendanceSelectors';
import { selectAttendanceThreshold } from '../features/preferences/preferencesSlice';
import {
  deleteStudentThunk,
  studentDeactivated,
  studentActivated,
  clearStudentStatusMessage,
} from '../features/students/studentsSlice';
import StudentFormModal from '../components/students/StudentFormModal';
import ConfirmationDialog from '../components/common/ConfirmationDialog';
import ToastNotification from '../components/common/ToastNotification';
import Pagination from '../components/common/Pagination';
import EmptyState from '../components/common/EmptyState';
import { DEPARTMENTS, SEMESTERS, SECTIONS } from '../data/seedData';
import { formatPercentage } from '../utils/attendanceCalculations';
import { generateCsvContent, downloadCsvFile } from '../utils/csvExport';
import { getTodayString } from '../utils/dateUtils';

const getInitials = (name = '') => {
  const parts = name.trim().split(' ');
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase() || 'ST';
};

const DEPT_GRADIENTS = {
  'Computer Science': 'linear-gradient(150deg, #3898ff, #007aff)',
  'Information Technology': 'linear-gradient(150deg, #32ade6, #0284c7)',
  'Electronics & Comm': 'linear-gradient(150deg, #7472e8, #5856d6)',
  'Mechanical Engineering': 'linear-gradient(150deg, #ffac33, #ff9500)',
};

export const StudentsPage = () => {
  const dispatch = useAppDispatch();
  const outlet = useOutletContext() || {};
  const filters = useAppSelector(selectStudentFilters);
  const filteredStudents = useAppSelector(selectFilteredStudents);
  const statsMap = useAppSelector(selectStudentAttendanceStatsMap);
  const threshold = useAppSelector(selectAttendanceThreshold);
  const statusMessage = useAppSelector((state) => state.students.statusMessage);
  const errorMessage = useAppSelector((state) => state.students.error);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [studentToEdit, setStudentToEdit] = useState(null);
  const [deleteConfirmStudent, setDeleteConfirmStudent] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [atRiskOnly, setAtRiskOnly] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  const students = useMemo(() => {
    if (!atRiskOnly) return filteredStudents;
    return filteredStudents.filter((s) => statsMap.get(s.id)?.isLow);
  }, [filteredStudents, atRiskOnly, statsMap]);

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;
  const totalPages = Math.ceil(students.length / pageSize);
  const paginatedStudents = students.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleOpenAddModal = () => {
    setStudentToEdit(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (student) => {
    setStudentToEdit(student);
    setIsModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteConfirmStudent) return;
    setIsDeleting(true);
    try {
      await dispatch(deleteStudentThunk(deleteConfirmStudent.id));
      setSelectedIds((prev) => prev.filter((id) => id !== deleteConfirmStudent.id));
      setDeleteConfirmStudent(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleToggleActive = (student) => {
    if (student.status === 'inactive') {
      dispatch(studentActivated(student.id));
    } else {
      dispatch(studentDeactivated(student.id));
    }
  };

  const toggleSelectAllPage = () => {
    const pageIds = paginatedStudents.map((s) => s.id);
    const allSelected = pageIds.length > 0 && pageIds.every((id) => selectedIds.includes(id));
    if (allSelected) {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  const toggleSelectOne = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBulkAction = (mode) => {
    if (selectedIds.length === 0) return;
    if (mode === 'activate') {
      selectedIds.forEach((id) => dispatch(studentActivated(id)));
    } else if (mode === 'deactivate') {
      selectedIds.forEach((id) => dispatch(studentDeactivated(id)));
    } else if (mode === 'export') {
      const selectedList = students.filter((s) => selectedIds.includes(s.id));
      const headers = ['Student ID', 'Name', 'Department', 'Semester', 'Section', 'Email', 'Status', 'Attendance %'];
      const keys = ['studentId', 'name', 'department', 'semester', 'section', 'email', 'status', 'percentage'];
      const rows = selectedList.map((s) => ({
        ...s,
        percentage: formatPercentage(statsMap.get(s.id)?.percentage),
      }));
      const csv = generateCsvContent(headers, keys, rows);
      downloadCsvFile(csv, `edutrack_selected_students_${getTodayString()}`);
    }
    setSelectedIds([]);
  };

  return (
    <div>
      {/* Page Title & Add Button */}
      <div className="page-header-row">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
            <h2 className="page-heading">Student Directory</h2>
            <span className="badge badge-accent tabular-nums">
              {students.length} {atRiskOnly ? 'At Risk' : 'Enrolled'}
            </span>
          </div>
          <p className="page-subtitle">
            Manage institutional student profiles, cohorts, and click any student to inspect their 360° recovery plan.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn btn-sm ${atRiskOnly ? 'btn-danger' : 'btn-secondary'}`}
            onClick={() => {
              setAtRiskOnly((prev) => !prev);
              setCurrentPage(1);
            }}
            title={`Show only students below ${threshold}% threshold`}
          >
            <AlertTriangle size={14} />
            <span>{atRiskOnly ? `Under ${threshold}% Only` : 'Filter At-Risk'}</span>
          </button>

          <button
            className="btn btn-primary"
            onClick={handleOpenAddModal}
            id="btn-add-student"
          >
            <UserPlus size={17} />
            <span>Register New Student</span>
          </button>
        </div>
      </div>

      {/* Notifications */}
      {statusMessage && (
        <ToastNotification
          type="success"
          message={statusMessage}
          onClose={() => dispatch(clearStudentStatusMessage())}
        />
      )}
      {errorMessage && (
        <ToastNotification
          type="error"
          message={errorMessage}
          onClose={() => dispatch(clearStudentStatusMessage())}
        />
      )}

      {/* Bulk Selection Bar */}
      {selectedIds.length > 0 && (
        <div
          className="ios-progress-container"
          style={{ borderColor: 'var(--primary-200)', background: 'var(--primary-50)' }}
        >
          <span className="tabular-nums" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            {selectedIds.length} student{selectedIds.length > 1 ? 's' : ''} selected
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleBulkAction('activate')}>
              <UserCheck size={14} />
              <span>Activate</span>
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleBulkAction('deactivate')}>
              <UserX size={14} />
              <span>Deactivate</span>
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => handleBulkAction('export')}>
              <Download size={14} />
              <span>Export CSV</span>
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSelectedIds([])}>
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="filter-bar">
        <div className="search-input-wrapper">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            className="input-text"
            placeholder="Search by student ID, roll number, or name..."
            value={filters.searchQuery}
            onChange={(e) => {
              dispatch(setStudentSearchQuery(e.target.value));
              setCurrentPage(1);
            }}
          />
        </div>

        <select
          className="select-control"
          style={{ width: 'auto', minWidth: '170px' }}
          value={filters.department}
          onChange={(e) => {
            dispatch(setStudentDepartmentFilter(e.target.value));
            setCurrentPage(1);
          }}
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
          style={{ width: 'auto', minWidth: '135px' }}
          value={filters.semester}
          onChange={(e) => {
            dispatch(setStudentSemesterFilter(e.target.value));
            setCurrentPage(1);
          }}
        >
          <option value="All">All Semesters</option>
          {SEMESTERS.map((sem) => (
            <option key={sem} value={sem}>
              Semester {sem}
            </option>
          ))}
        </select>

        <select
          className="select-control"
          style={{ width: 'auto', minWidth: '125px' }}
          value={filters.section}
          onChange={(e) => {
            dispatch(setStudentSectionFilter(e.target.value));
            setCurrentPage(1);
          }}
        >
          <option value="All">All Sections</option>
          {SECTIONS.map((sec) => (
            <option key={sec} value={sec}>
              Section {sec}
            </option>
          ))}
        </select>

        <select
          className="select-control"
          style={{ width: 'auto', minWidth: '125px' }}
          value={filters.status}
          onChange={(e) => {
            dispatch(setStudentStatusFilter(e.target.value));
            setCurrentPage(1);
          }}
        >
          <option value="All">All Statuses</option>
          <option value="active">Active Only</option>
          <option value="inactive">Inactive Only</option>
        </select>

        <button
          className="btn btn-secondary btn-sm"
          onClick={() => {
            dispatch(resetStudentFilters());
            setAtRiskOnly(false);
            setCurrentPage(1);
          }}
          title="Reset all filters"
        >
          <FilterX size={15} />
          <span>Reset</span>
        </button>
      </div>

      {/* Students Data Table */}
      <div className="table-card">
        {students.length === 0 ? (
          <EmptyState
            title="No students match the selected filters"
            description="Try clearing search queries or selecting 'All' for department and semester filters."
            action={
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  dispatch(resetStudentFilters());
                  setAtRiskOnly(false);
                }}
              >
                Reset Filters
              </button>
            }
          />
        ) : (
          <>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ width: '40px' }}>
                      <input
                        type="checkbox"
                        aria-label="Select all visible students"
                        checked={
                          paginatedStudents.length > 0 &&
                          paginatedStudents.every((s) => selectedIds.includes(s.id))
                        }
                        onChange={toggleSelectAllPage}
                      />
                    </th>
                    <th>Student</th>
                    <th>Student ID</th>
                    <th>Department</th>
                    <th>Cohort</th>
                    <th>Email Contact</th>
                    <th>Attendance Standing</th>
                    <th>Status</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedStudents.map((student) => {
                    const stats = statsMap.get(student.id) || {};
                    const isLow = stats.isLow;
                    const isInactive = student.status === 'inactive';
                    const initials = getInitials(student.name);
                    const bgGrad = DEPT_GRADIENTS[student.department] || DEPT_GRADIENTS['Computer Science'];
                    const isChecked = selectedIds.includes(student.id);

                    return (
                      <tr
                        key={student.id}
                        style={{
                          opacity: isInactive ? 0.58 : 1,
                        }}
                      >
                        <td>
                          <input
                            type="checkbox"
                            aria-label={`Select ${student.name}`}
                            checked={isChecked}
                            onChange={() => toggleSelectOne(student.id)}
                          />
                        </td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.72rem' }}>
                            <div
                              className="student-avatar"
                              style={{ background: bgGrad }}
                              title={student.department}
                            >
                              {initials}
                            </div>
                            <div>
                              <button
                                type="button"
                                onClick={() => outlet.openStudentProfile?.(student.id)}
                                style={{
                                  background: 'none',
                                  border: 'none',
                                  padding: 0,
                                  fontWeight: 700,
                                  color: 'var(--text-primary)',
                                  cursor: 'pointer',
                                  textAlign: 'left',
                                }}
                                title="Open 360° Academic Profile"
                              >
                                {student.name}
                              </button>
                              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                                {stats.countable || 0} countable sessions
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="code-chip">{student.studentId}</span>
                        </td>
                        <td>
                          <span style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>
                            {student.department}
                          </span>
                        </td>
                        <td>
                          <span className="badge badge-neutral tabular-nums">
                            Sem {student.semester} • Sec {student.section}
                          </span>
                        </td>
                        <td>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.35rem',
                              color: 'var(--text-muted)',
                              fontSize: '0.81rem',
                            }}
                          >
                            <Mail size={13} />
                            {student.email}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} className="tabular-nums">
                            {stats.percentage !== null && (
                              <div className="attendance-progress-track">
                                <div
                                  className="attendance-progress-fill"
                                  style={{
                                    width: `${Math.min(100, Math.max(0, stats.percentage))}%`,
                                    backgroundColor: isLow ? 'var(--status-a-solid)' : 'var(--status-p-solid)',
                                  }}
                                />
                              </div>
                            )}
                            <span
                              style={{
                                fontWeight: 800,
                                fontSize: '0.88rem',
                                color: isLow ? 'var(--status-a-text)' : 'var(--text-primary)',
                              }}
                            >
                              {formatPercentage(stats.percentage)}
                            </span>
                            {isLow && (
                              <span
                                className="badge badge-danger"
                                style={{ fontSize: '0.67rem', padding: '0.12rem 0.42rem' }}
                                title="Attendance is below required threshold"
                              >
                                At Risk
                              </span>
                            )}
                          </div>
                        </td>
                        <td>
                          <span className={`badge ${isInactive ? 'badge-neutral' : 'badge-present'}`}>
                            <span className="status-dot" />
                            {isInactive ? 'Inactive' : 'Active'}
                          </span>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.32rem' }}>
                            <button
                              className="btn btn-secondary btn-sm"
                              title="Inspect 360° Profile"
                              onClick={() => outlet.openStudentProfile?.(student.id)}
                            >
                              <Eye size={14} />
                            </button>
                            <button
                              className="btn btn-secondary btn-sm"
                              title={isInactive ? 'Activate Student' : 'Deactivate Student'}
                              onClick={() => handleToggleActive(student)}
                            >
                              {isInactive ? <UserCheck size={14} /> : <UserX size={14} />}
                            </button>
                            <button
                              className="btn btn-secondary btn-sm"
                              title="Edit Student"
                              onClick={() => handleOpenEditModal(student)}
                            >
                              <Edit2 size={14} />
                            </button>
                            <button
                              className="btn btn-secondary btn-sm"
                              title="Delete Student"
                              onClick={() => setDeleteConfirmStudent(student)}
                              style={{ color: 'var(--status-a-text)' }}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={students.length}
              pageSize={pageSize}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </>
        )}
      </div>

      {/* Add / Edit Student Modal */}
      <StudentFormModal
        isOpen={isModalOpen}
        studentToEdit={studentToEdit}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Confirmation Dialog for Delete */}
      <ConfirmationDialog
        isOpen={Boolean(deleteConfirmStudent)}
        title="Delete Student Record"
        message={`Are you sure you want to delete student "${deleteConfirmStudent?.name}" (${deleteConfirmStudent?.studentId})? Historical attendance integrity will remain preserved.`}
        confirmLabel="Delete Student"
        isDestructive={true}
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteConfirmStudent(null)}
      />
    </div>
  );
};

export default StudentsPage;
