import React, { useState, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  Download,
  FilterX,
  FileSpreadsheet,
  ArrowUpDown,
  Printer,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  setReportFilter,
  resetReportFilters,
  selectReportFilters,
} from '../features/filters/filtersSlice';
import {
  selectFilteredReportRecords,
  selectReportSummaryStats,
  selectReportCsvExportData,
} from '../selectors/reportSelectors';
import { selectAllStudents } from '../features/students/studentsSlice';
import { selectAllSubjects } from '../features/subjects/subjectsSlice';
import { selectAttendanceThreshold } from '../features/preferences/preferencesSlice';
import { generateCsvContent, downloadCsvFile } from '../utils/csvExport';
import {
  formatPercentage,
  calculateAttendanceStats,
  calculateThresholdProjection,
} from '../utils/attendanceCalculations';
import StatusBadge from '../components/common/StatusBadge';
import EmptyState from '../components/common/EmptyState';
import Pagination from '../components/common/Pagination';
import ToastNotification from '../components/common/ToastNotification';
import { DEPARTMENTS, SEMESTERS, SECTIONS } from '../data/seedData';
import { getTodayString } from '../utils/dateUtils';

export const ReportsPage = () => {
  const dispatch = useAppDispatch();
  const outlet = useOutletContext() || {};
  const filters = useAppSelector(selectReportFilters);
  const records = useAppSelector(selectFilteredReportRecords);
  const summaryStats = useAppSelector(selectReportSummaryStats);
  const csvData = useAppSelector(selectReportCsvExportData);
  const students = useAppSelector(selectAllStudents);
  const subjects = useAppSelector(selectAllSubjects);
  const threshold = useAppSelector(selectAttendanceThreshold);

  const [notification, setNotification] = useState(null);
  const [sortField, setSortField] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc');
  const [reportView, setReportView] = useState('ledger'); // 'ledger' | 'compliance'
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Aggregate per-student compliance summary for the filtered slice
  const studentComplianceRows = useMemo(() => {
    const grouped = new Map();
    for (const r of records) {
      if (!grouped.has(r.studentId)) {
        grouped.set(r.studentId, {
          studentId: r.studentId,
          studentCustomId: r.studentCustomId,
          studentName: r.studentName,
          department: r.department,
          semester: r.semester,
          section: r.section,
          records: [],
        });
      }
      grouped.get(r.studentId).records.push(r);
    }

    return Array.from(grouped.values())
      .map((entry) => {
        const stats = calculateAttendanceStats(entry.records);
        const projection = calculateThresholdProjection(stats.present, stats.absent, threshold);
        const isLow = stats.percentage !== null && stats.percentage < threshold;
        return {
          ...entry,
          stats,
          projection,
          isLow,
        };
      })
      .sort((a, b) => {
        const aPct = a.stats.percentage ?? -1;
        const bPct = b.stats.percentage ?? -1;
        return aPct - bPct;
      });
  }, [records, threshold]);

  const sortedRecords = [...records].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];

    if (aVal === undefined || aVal === null) aVal = '';
    if (bVal === undefined || bVal === null) bVal = '';

    if (typeof aVal === 'string') {
      return sortDirection === 'asc'
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    }
    return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
  });

  const activeTotalCount = reportView === 'ledger' ? sortedRecords.length : studentComplianceRows.length;
  const totalPages = Math.ceil(activeTotalCount / pageSize);
  const paginatedRecords = sortedRecords.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );
  const paginatedCompliance = studentComplianceRows.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleExportCsv = () => {
    try {
      if (reportView === 'compliance') {
        if (studentComplianceRows.length === 0) {
          setNotification({ type: 'error', message: 'No compliance summary rows to export.' });
          return;
        }
        const headers = ['Student ID', 'Student Name', 'Department', 'Semester', 'Section', 'Present', 'Absent', 'PL', 'E', 'Attendance %', 'Standing'];
        const keys = ['studentCustomId', 'studentName', 'department', 'semester', 'section', 'present', 'absent', 'pl', 'e', 'percentage', 'standing'];
        const rows = studentComplianceRows.map((row) => ({
          studentCustomId: row.studentCustomId,
          studentName: row.studentName,
          department: row.department,
          semester: row.semester,
          section: row.section,
          present: row.stats.present,
          absent: row.stats.absent,
          pl: row.stats.internshipPlaced,
          e: row.stats.officialEngagement,
          percentage: formatPercentage(row.stats.percentage),
          standing: row.isLow ? `Below ${threshold}%` : 'Compliant',
        }));
        const csvContent = generateCsvContent(headers, keys, rows);
        downloadCsvFile(csvContent, `edutrack_compliance_summary_${getTodayString()}`);
        setNotification({
          type: 'success',
          message: `Exported compliance summary for ${rows.length} students to CSV.`,
        });
        return;
      }

      if (!csvData.rows || csvData.rows.length === 0) {
        setNotification({
          type: 'error',
          message: 'No records available to export for the current filters.',
        });
        return;
      }

      const csvContent = generateCsvContent(csvData.headers, csvData.keys, csvData.rows);
      const filename = `edutrack_report_${filters.mode}_${getTodayString()}`;
      downloadCsvFile(csvContent, filename);

      setNotification({
        type: 'success',
        message: `Successfully exported ${csvData.rows.length} attendance records to CSV.`,
      });
    } catch (err) {
      setNotification({
        type: 'error',
        message: err.message || 'Failed to generate CSV export.',
      });
    }
  };

  return (
    <div>
      {/* Page Title & Export Action */}
      <div className="page-header-row">
        <div>
          <h2 className="page-heading">Attendance Auditing & Reports</h2>
          <p className="page-subtitle">
            Generate multi-criteria attendance statements, per-student compliance audits, and printable exports.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => window.print()}
            disabled={records.length === 0}
          >
            <Printer size={16} />
            <span>Print Statement</span>
          </button>
          <button
            className="btn btn-primary"
            onClick={handleExportCsv}
            disabled={records.length === 0}
            id="btn-export-csv"
          >
            <Download size={16} />
            <span>Export CSV Statement</span>
          </button>
        </div>
      </div>

      {notification && (
        <ToastNotification
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}

      {/* Filter Mode Toggle & Parameters */}
      <div className="filter-bar" style={{ flexDirection: 'column', alignItems: 'stretch', gap: '0.95rem', padding: '1.1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <div className="ios-segmented-control">
              <button
                type="button"
                className={`ios-segmented-item ${filters.mode === 'daily' ? 'active' : ''}`}
                onClick={() => {
                  dispatch(setReportFilter({ field: 'mode', value: 'daily' }));
                  setCurrentPage(1);
                }}
              >
                Daily
              </button>
              <button
                type="button"
                className={`ios-segmented-item ${filters.mode === 'monthly' ? 'active' : ''}`}
                onClick={() => {
                  dispatch(setReportFilter({ field: 'mode', value: 'monthly' }));
                  setCurrentPage(1);
                }}
              >
                Monthly
              </button>
              <button
                type="button"
                className={`ios-segmented-item ${filters.mode === 'custom' ? 'active' : ''}`}
                onClick={() => {
                  dispatch(setReportFilter({ field: 'mode', value: 'custom' }));
                  setCurrentPage(1);
                }}
              >
                Date Range
              </button>
            </div>

            {filters.mode === 'daily' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  Date:
                </label>
                <input
                  type="date"
                  className="date-input"
                  style={{ width: '160px' }}
                  value={filters.selectedDate}
                  onChange={(e) => {
                    dispatch(setReportFilter({ field: 'selectedDate', value: e.target.value }));
                    setCurrentPage(1);
                  }}
                />
              </div>
            )}

            {filters.mode === 'monthly' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  Month:
                </label>
                <input
                  type="month"
                  className="date-input"
                  style={{ width: '170px' }}
                  value={filters.selectedMonth}
                  onChange={(e) => {
                    dispatch(setReportFilter({ field: 'selectedMonth', value: e.target.value }));
                    setCurrentPage(1);
                  }}
                />
              </div>
            )}

            {filters.mode === 'custom' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  From:
                </label>
                <input
                  type="date"
                  className="date-input"
                  style={{ width: '150px' }}
                  value={filters.startDate}
                  onChange={(e) => {
                    dispatch(setReportFilter({ field: 'startDate', value: e.target.value }));
                    setCurrentPage(1);
                  }}
                />
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  To:
                </label>
                <input
                  type="date"
                  className="date-input"
                  style={{ width: '150px' }}
                  value={filters.endDate}
                  onChange={(e) => {
                    dispatch(setReportFilter({ field: 'endDate', value: e.target.value }));
                    setCurrentPage(1);
                  }}
                />
              </div>
            )}
          </div>

          {/* View Mode Toggle: Ledger vs Compliance Summary */}
          <div className="ios-segmented-control">
            <button
              type="button"
              className={`ios-segmented-item ${reportView === 'ledger' ? 'active' : ''}`}
              onClick={() => {
                setReportView('ledger');
                setCurrentPage(1);
              }}
            >
              Session Ledger
            </button>
            <button
              type="button"
              className={`ios-segmented-item ${reportView === 'compliance' ? 'active' : ''}`}
              onClick={() => {
                setReportView('compliance');
                setCurrentPage(1);
              }}
            >
              Student Compliance
            </button>
          </div>
        </div>

        {/* Lower Row: Specific Selectors */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <select
            className="select-control"
            style={{ width: 'auto', minWidth: '170px' }}
            value={filters.studentId}
            onChange={(e) => {
              dispatch(setReportFilter({ field: 'studentId', value: e.target.value }));
              setCurrentPage(1);
            }}
          >
            <option value="All">All Students</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.studentId} — {s.name}
              </option>
            ))}
          </select>

          <select
            className="select-control"
            style={{ width: 'auto', minWidth: '170px' }}
            value={filters.subjectId}
            onChange={(e) => {
              dispatch(setReportFilter({ field: 'subjectId', value: e.target.value }));
              setCurrentPage(1);
            }}
          >
            <option value="All">All Courses</option>
            {subjects.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.subjectCode} — {sub.subjectName}
              </option>
            ))}
          </select>

          <select
            className="select-control"
            style={{ width: 'auto', minWidth: '150px' }}
            value={filters.department}
            onChange={(e) => {
              dispatch(setReportFilter({ field: 'department', value: e.target.value }));
              setCurrentPage(1);
            }}
          >
            <option value="All">All Departments</option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <select
            className="select-control"
            style={{ width: 'auto', minWidth: '120px' }}
            value={filters.semester}
            onChange={(e) => {
              dispatch(setReportFilter({ field: 'semester', value: e.target.value }));
              setCurrentPage(1);
            }}
          >
            <option value="All">All Semesters</option>
            {SEMESTERS.map((sem) => (
              <option key={sem} value={sem}>
                Sem {sem}
              </option>
            ))}
          </select>

          <select
            className="select-control"
            style={{ width: 'auto', minWidth: '110px' }}
            value={filters.section}
            onChange={(e) => {
              dispatch(setReportFilter({ field: 'section', value: e.target.value }));
              setCurrentPage(1);
            }}
          >
            <option value="All">All Sections</option>
            {SECTIONS.map((sec) => (
              <option key={sec} value={sec}>
                Sec {sec}
              </option>
            ))}
          </select>

          <button
            className="btn btn-secondary btn-sm"
            onClick={() => {
              dispatch(resetReportFilters());
              setCurrentPage(1);
            }}
            title="Reset report filters"
          >
            <FilterX size={15} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Aggregate Report Summary Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
          gap: '0.75rem',
          marginBottom: '1.15rem',
        }}
      >
        <div className="ios-glass-widget">
          <span className="ios-widget-label">Records</span>
          <div className="ios-widget-value">{summaryStats.total}</div>
        </div>

        <div className="ios-glass-widget">
          <span className="ios-widget-label" style={{ color: 'var(--status-p-text)' }}>
            <span className="status-dot" style={{ backgroundColor: 'var(--status-p-solid)' }} />
            Present (P)
          </span>
          <div className="ios-widget-value" style={{ color: 'var(--status-p-text)' }}>{summaryStats.present}</div>
        </div>

        <div className="ios-glass-widget">
          <span className="ios-widget-label" style={{ color: 'var(--status-a-text)' }}>
            <span className="status-dot" style={{ backgroundColor: 'var(--status-a-solid)' }} />
            Absent (A)
          </span>
          <div className="ios-widget-value" style={{ color: 'var(--status-a-text)' }}>{summaryStats.absent}</div>
        </div>

        <div className="ios-glass-widget">
          <span className="ios-widget-label" style={{ color: 'var(--status-pl-text)' }}>
            <span className="status-dot" style={{ backgroundColor: 'var(--status-pl-solid)' }} />
            Placement (PL)
          </span>
          <div className="ios-widget-value" style={{ color: 'var(--status-pl-text)' }}>{summaryStats.internshipPlaced}</div>
        </div>

        <div className="ios-glass-widget">
          <span className="ios-widget-label" style={{ color: 'var(--status-e-text)' }}>
            <span className="status-dot" style={{ backgroundColor: 'var(--status-e-solid)' }} />
            Official Eng (E)
          </span>
          <div className="ios-widget-value" style={{ color: 'var(--status-e-text)' }}>{summaryStats.officialEngagement}</div>
        </div>

        <div className="ios-glass-widget">
          <span className="ios-widget-label" style={{ color: 'var(--primary-600)' }}>
            <span className="status-dot" style={{ backgroundColor: 'var(--primary-500)' }} />
            Report %
          </span>
          <div className="ios-widget-value" style={{ color: 'var(--primary-600)' }}>
            {formatPercentage(summaryStats.percentage)}
          </div>
        </div>
      </div>

      {/* Report Records Table */}
      <div className="table-card">
        {records.length === 0 ? (
          <EmptyState
            icon={FileSpreadsheet}
            title="No attendance records match the selected report criteria"
            description="Adjust your target date, month range, or student/subject filters to examine records."
            action={
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => dispatch(resetReportFilters())}
              >
                Reset Filters
              </button>
            }
          />
        ) : reportView === 'ledger' ? (
          <>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th onClick={() => handleSort('date')} style={{ cursor: 'pointer' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <span>Date</span>
                        <ArrowUpDown size={12} />
                      </div>
                    </th>
                    <th onClick={() => handleSort('studentCustomId')} style={{ cursor: 'pointer' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <span>Student ID</span>
                        <ArrowUpDown size={12} />
                      </div>
                    </th>
                    <th onClick={() => handleSort('studentName')} style={{ cursor: 'pointer' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <span>Student Name</span>
                        <ArrowUpDown size={12} />
                      </div>
                    </th>
                    <th>Dept / Sem</th>
                    <th>Course Code & Title</th>
                    <th style={{ textAlign: 'center' }}>Marked Status</th>
                    <th style={{ textAlign: 'right' }}>Overall %</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedRecords.map((row) => (
                    <tr key={row.id}>
                      <td className="tabular-nums" style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>
                        {row.date}
                      </td>
                      <td>
                        <span className="code-chip">{row.studentCustomId}</span>
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => outlet.openStudentProfile?.(row.studentId)}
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
                          {row.studentName}
                        </button>
                      </td>
                      <td>
                        <span className="badge badge-neutral tabular-nums" style={{ fontSize: '0.72rem' }}>
                          {row.department} (S{row.semester}-{row.section})
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>
                        <strong style={{ color: 'var(--text-primary)' }}>{row.subjectCode}</strong> — {row.subjectName}
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <StatusBadge status={row.status} />
                      </td>
                      <td className="tabular-nums" style={{ textAlign: 'right', fontWeight: 800, color: 'var(--text-primary)' }}>
                        {formatPercentage(row.studentOverallPercentage)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={sortedRecords.length}
              pageSize={pageSize}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </>
        ) : (
          <>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Student Name</th>
                    <th>Cohort</th>
                    <th style={{ textAlign: 'center' }}>P / A / PL / E</th>
                    <th>Period %</th>
                    <th>Policy Standing ({threshold}%)</th>
                    <th style={{ textAlign: 'right' }}>Projection</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedCompliance.map((row) => (
                    <tr key={row.studentId}>
                      <td>
                        <span className="code-chip">{row.studentCustomId}</span>
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => outlet.openStudentProfile?.(row.studentId)}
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
                          {row.studentName}
                        </button>
                      </td>
                      <td>
                        <span className="badge badge-neutral">
                          {row.department} (S{row.semester}-{row.section})
                        </span>
                      </td>
                      <td className="tabular-nums" style={{ textAlign: 'center', fontWeight: 600 }}>
                        {row.stats.present} / {row.stats.absent} / {row.stats.internshipPlaced} / {row.stats.officialEngagement}
                      </td>
                      <td
                        className="tabular-nums"
                        style={{
                          fontWeight: 800,
                          color: row.isLow ? 'var(--status-a-text)' : 'var(--text-primary)',
                        }}
                      >
                        {formatPercentage(row.stats.percentage)}
                      </td>
                      <td>
                        <span className={`badge ${row.isLow ? 'badge-danger' : 'badge-present'}`}>
                          <span className="status-dot" />
                          {row.isLow ? 'Below Floor' : 'Compliant'}
                        </span>
                      </td>
                      <td className="tabular-nums" style={{ textAlign: 'right', fontSize: '0.78rem', fontWeight: 700 }}>
                        {row.projection.status === 'recovery' ? (
                          <span style={{ color: 'var(--status-a-text)' }}>
                            Needs +{row.projection.classesNeeded === Infinity ? 'N/A' : row.projection.classesNeeded} P
                          </span>
                        ) : row.projection.status === 'safe' ? (
                          <span style={{ color: 'var(--status-p-text)' }}>
                            Margin: {row.projection.safeMargin === Infinity ? '∞' : row.projection.safeMargin} A
                          </span>
                        ) : (
                          'N/A'
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={studentComplianceRows.length}
              pageSize={pageSize}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default ReportsPage;
