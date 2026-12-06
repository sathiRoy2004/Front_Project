import React from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import {
  Users,
  UserCheck,
  UserX,
  Briefcase,
  Award,
  Percent,
  AlertTriangle,
  CalendarCheck,
  UserPlus,
  ArrowRight,
  ShieldAlert,
  Download,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
  ReferenceLine,
} from 'recharts';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  selectDashboardMetrics,
  selectStatusDistributionData,
  selectAttendanceTrendData,
  selectSubjectAttendanceData,
  selectDepartmentAttendanceData,
  selectRecentSessionsFeed,
} from '../selectors/dashboardSelectors';
import { selectLowAttendanceStudents } from '../selectors/attendanceSelectors';
import { selectAttendanceThreshold } from '../features/preferences/preferencesSlice';
import {
  setAttendanceDate,
  setAttendanceSubjectId,
  setAttendanceSemester,
  setAttendanceSection,
} from '../features/filters/filtersSlice';
import { selectAllSubjects } from '../features/subjects/subjectsSlice';
import SummaryCard from '../components/common/SummaryCard';
import ChartCard from '../components/common/ChartCard';
import {
  formatPercentage,
  calculateThresholdProjection,
} from '../utils/attendanceCalculations';
import { generateCsvContent, downloadCsvFile } from '../utils/csvExport';
import { getTodayString } from '../utils/dateUtils';

const CustomChartTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div
        style={{
          background: 'var(--glass-modal-bg)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          color: 'var(--text-primary)',
          padding: '0.58rem 0.85rem',
          borderRadius: '11px',
          boxShadow: 'var(--glass-shadow)',
          fontSize: '0.78rem',
          border: '1px solid var(--glass-border)',
        }}
      >
        <div style={{ fontWeight: 700, marginBottom: '0.2rem', color: 'var(--text-muted)' }}>
          {label || data.name}
        </div>
        <div className="tabular-nums" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 800 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: data.fill || data.color || data.stroke || 'var(--primary-500)',
            }}
          />
          <span>
            {data.value}
            {typeof data.value === 'number' && data.dataKey === 'percentage' ? '%' : ''}
          </span>
        </div>
      </div>
    );
  }
  return null;
};

export const DashboardPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const outlet = useOutletContext() || {};

  const metrics = useAppSelector(selectDashboardMetrics);
  const statusData = useAppSelector(selectStatusDistributionData);
  const trendData = useAppSelector(selectAttendanceTrendData);
  const subjectData = useAppSelector(selectSubjectAttendanceData);
  const departmentData = useAppSelector(selectDepartmentAttendanceData);
  const recentSessions = useAppSelector(selectRecentSessionsFeed);
  const lowStudents = useAppSelector(selectLowAttendanceStudents);
  const threshold = useAppSelector(selectAttendanceThreshold);
  const allSubjects = useAppSelector(selectAllSubjects);

  const handleOpenSession = (session) => {
    const matchedSubject = allSubjects.find((s) => s.subjectCode === session.subjectCode);
    if (session.date) dispatch(setAttendanceDate(session.date));
    if (matchedSubject) dispatch(setAttendanceSubjectId(matchedSubject.id));
    if (session.semester) dispatch(setAttendanceSemester(session.semester));
    if (session.section) dispatch(setAttendanceSection(session.section));
    navigate('/attendance');
  };

  const handleExportWatchlist = () => {
    if (lowStudents.length === 0) return;
    const headers = ['Student ID', 'Name', 'Department', 'Semester', 'Section', 'Present', 'Absent', 'Attendance %', 'Classes Needed'];
    const keys = ['studentId', 'name', 'department', 'semester', 'section', 'present', 'absent', 'percentage', 'classesNeeded'];
    const rows = lowStudents.map(({ student, stats }) => {
      const proj = calculateThresholdProjection(stats.present, stats.absent, threshold);
      return {
        studentId: student.studentId,
        name: student.name,
        department: student.department,
        semester: student.semester,
        section: student.section,
        present: stats.present,
        absent: stats.absent,
        percentage: formatPercentage(stats.percentage),
        classesNeeded: proj.classesNeeded === Infinity ? 'N/A' : proj.classesNeeded,
      };
    });
    const csv = generateCsvContent(headers, keys, rows);
    downloadCsvFile(csv, `edutrack_watchlist_under_${threshold}pct_${getTodayString()}`);
  };

  return (
    <div>
      {/* Header & Quick Actions */}
      <div className="page-header-row">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
            <h2 className="page-heading">Attendance Operations</h2>
            <span className="badge badge-accent" style={{ fontSize: '0.71rem' }}>
              Academic Term 2026–27
            </span>
          </div>
          <p className="page-subtitle">
            Institutional attendance standing, course distributions, and threshold compliance alerts.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => navigate('/students')}
          >
            <UserPlus size={15} />
            <span>Manage Students</span>
          </button>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => navigate('/attendance')}
          >
            <CalendarCheck size={15} />
            <span>Record Attendance</span>
          </button>
        </div>
      </div>

      {/* Summary Cards Grid */}
      <div className="metrics-grid">
        <SummaryCard
          label="Total Enrolled"
          value={metrics.totalStudents}
          subtext="Active student cohort"
          icon={Users}
          iconColor="var(--primary-500)"
          iconBg="var(--primary-50)"
          accentColor="var(--primary-500)"
        />

        <SummaryCard
          label="Present (P)"
          value={metrics.presentCount}
          subtext="Attendance credit"
          icon={UserCheck}
          iconColor="var(--status-p-text)"
          iconBg="var(--status-p-bg)"
          badgeText="P"
          badgeType="present"
          accentColor="var(--status-p-solid)"
        />

        <SummaryCard
          label="Absent (A)"
          value={metrics.absentCount}
          subtext="Unexcused sessions"
          icon={UserX}
          iconColor="var(--status-a-text)"
          iconBg="var(--status-a-bg)"
          badgeText="A"
          badgeType="absent"
          accentColor="var(--status-a-solid)"
        />

        <SummaryCard
          label="Placement (PL)"
          value={metrics.internshipPlacedCount}
          subtext="Exempt from ratio"
          icon={Briefcase}
          iconColor="var(--status-pl-text)"
          iconBg="var(--status-pl-bg)"
          badgeText="PL"
          badgeType="placement"
          accentColor="var(--status-pl-solid)"
        />

        <SummaryCard
          label="Official Eng (E)"
          value={metrics.officialEngagementCount}
          subtext="Exempt from ratio"
          icon={Award}
          iconColor="var(--status-e-text)"
          iconBg="var(--status-e-bg)"
          badgeText="E"
          badgeType="engagement"
          accentColor="var(--status-e-solid)"
        />

        <SummaryCard
          label="Campus Average"
          value={formatPercentage(metrics.overallPercentage)}
          subtext="P / (P + A) ratio"
          icon={Percent}
          iconColor="var(--primary-600)"
          iconBg="var(--primary-50)"
          badgeText="Ratio"
          badgeType="neutral"
          accentColor="var(--primary-400)"
        />

        <SummaryCard
          label="Under Floor"
          value={metrics.lowAttendanceCount}
          subtext={`Below ${threshold}% policy`}
          icon={AlertTriangle}
          iconColor="var(--status-a-text)"
          iconBg="var(--status-a-bg)"
          badgeText="Alert"
          badgeType="danger"
          accentColor="var(--status-a-solid)"
        />
      </div>

      {/* Low Attendance Warning Banner */}
      {lowStudents.length > 0 && (
        <div
          className="glass-panel"
          style={{
            background: 'var(--status-e-bg)',
            borderColor: 'var(--status-e-border)',
            borderRadius: '16px',
            padding: '0.88rem 1.15rem',
            marginBottom: '1.35rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.85rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                backgroundColor: 'rgba(217, 119, 6, 0.16)',
                color: 'var(--status-e-text)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                border: '1px solid var(--status-e-border)',
              }}
            >
              <ShieldAlert size={17} />
            </div>
            <div>
              <strong style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                Compliance Watchlist: {lowStudents.length} Student{lowStudents.length > 1 ? 's' : ''} Below {threshold}% Minimum
              </strong>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', marginTop: '0.1rem' }}>
                Select any student below to review their course breakdown and recovery sessions needed.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              className="btn btn-secondary btn-sm"
              onClick={handleExportWatchlist}
            >
              <Download size={13} />
              <span>Export Defaulters</span>
            </button>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => navigate('/reports')}
            >
              <span>Review Audits</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      )}

      {/* Visual Analytics Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
          gap: '1.1rem',
          marginBottom: '1.35rem',
        }}
      >
        {/* Chart 1: Status Distribution */}
        <ChartCard
          title="Attendance Status Distribution"
          subtitle="Proportion of Present, Absent, Placement, and Official Engagement marks"
          isEmpty={statusData.length === 0}
          minHeight={230}
        >
          <ResponsiveContainer width="100%" height={230}>
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={56}
                outerRadius={84}
                paddingAngle={3}
              >
                {statusData.map((entry) => (
                  <Cell key={entry.code} fill={entry.color} stroke="rgba(255,255,255,0.25)" strokeWidth={1} />
                ))}
              </Pie>
              <Tooltip content={<CustomChartTooltip />} />
              <Legend verticalAlign="bottom" height={30} iconSize={8} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Chart 2: Attendance Trends Over Time */}
        <ChartCard
          title="Campus Attendance Trend"
          subtitle={`Daily attendance rate relative to ${threshold}% compliance threshold`}
          isEmpty={trendData.length === 0}
          minHeight={230}
        >
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={trendData} margin={{ top: 10, right: 15, left: -15, bottom: 0 }}>
              <defs>
                <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#007aff" stopOpacity={0.34} />
                  <stop offset="95%" stopColor="#007aff" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
              <XAxis dataKey="displayDate" stroke="var(--chart-axis)" fontSize={10} />
              <YAxis domain={[0, 100]} stroke="var(--chart-axis)" fontSize={10} unit="%" />
              <Tooltip content={<CustomChartTooltip />} />
              <ReferenceLine
                y={threshold}
                stroke="#ff9500"
                strokeDasharray="4 4"
                strokeWidth={1.5}
              />
              <Area
                type="monotone"
                dataKey="percentage"
                stroke="#007aff"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#trendGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Chart 3: Subject-wise Comparison */}
        <ChartCard
          title="Curriculum Attendance Rate"
          subtitle="Aggregated participation across active course offerings"
          isEmpty={subjectData.length === 0}
          minHeight={230}
        >
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={subjectData} margin={{ top: 10, right: 15, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
              <XAxis dataKey="code" stroke="var(--chart-axis)" fontSize={10} />
              <YAxis domain={[0, 100]} stroke="var(--chart-axis)" fontSize={10} unit="%" />
              <Tooltip content={<CustomChartTooltip />} />
              <ReferenceLine y={threshold} stroke="#ff9500" strokeDasharray="4 4" />
              <Bar dataKey="percentage" fill="#007aff" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Chart 4: Department-wise Comparison */}
        <ChartCard
          title="Department Attendance Overview"
          subtitle="Comparative cohort standings grouped by academic department"
          isEmpty={departmentData.length === 0}
          minHeight={230}
        >
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={departmentData} margin={{ top: 10, right: 15, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
              <XAxis dataKey="department" stroke="var(--chart-axis)" fontSize={9} />
              <YAxis domain={[0, 100]} stroke="var(--chart-axis)" fontSize={10} unit="%" />
              <Tooltip content={<CustomChartTooltip />} />
              <ReferenceLine y={threshold} stroke="#ff9500" strokeDasharray="4 4" />
              <Bar dataKey="percentage" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Lower Section: Recent Sessions & Compliance Watchlist */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '1.1rem',
        }}
      >
        {/* Recent Attendance Activity Feed */}
        <div className="table-card" style={{ padding: '1.15rem', marginBottom: 0 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.85rem',
            }}
          >
            <div>
              <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Recent Class Sessions
              </h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Click any session to open or update roll call
              </p>
            </div>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => navigate('/attendance')}
            >
              Take Attendance
            </button>
          </div>

          {recentSessions.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>No recent sessions recorded.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.52rem' }}>
              {recentSessions.map((session) => (
                <button
                  key={session.id}
                  type="button"
                  onClick={() => handleOpenSession(session)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    textAlign: 'left',
                    padding: '0.68rem 0.85rem',
                    borderRadius: '12px',
                    backgroundColor: 'var(--glass-surface-recessed)',
                    border: '1px solid var(--glass-hairline)',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <strong className="code-chip" style={{ fontSize: '0.78rem', padding: '0.12rem 0.44rem' }}>
                        {session.subjectCode}
                      </strong>
                      <span className="badge badge-neutral" style={{ fontSize: '0.68rem' }}>
                        Sem {session.semester} • Sec {session.section}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      {session.date} • {session.subjectName}
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }} className="tabular-nums">
                    <div style={{ fontWeight: 800, color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                      {session.stats.present} / {session.stats.total} P
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--primary-600)', fontWeight: 700 }}>
                      {formatPercentage(session.stats.percentage)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Low Attendance Watchlist */}
        <div className="table-card" style={{ padding: '1.15rem', marginBottom: 0 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.85rem',
            }}
          >
            <div>
              <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Watchlist: Under {threshold}% Floor
              </h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Students requiring academic intervention & recovery
              </p>
            </div>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => navigate('/students')}
            >
              All Students
            </button>
          </div>

          {lowStudents.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--status-p-text)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>Full Cohort Compliance</div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                All active students meet the {threshold}% minimum attendance threshold.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.52rem' }}>
              {lowStudents.slice(0, 5).map(({ student, stats }) => {
                const projection = calculateThresholdProjection(stats.present, stats.absent, threshold);
                return (
                  <button
                    key={student.id}
                    type="button"
                    onClick={() => outlet.openStudentProfile?.(student.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: '100%',
                      textAlign: 'left',
                      padding: '0.68rem 0.85rem',
                      borderRadius: '12px',
                      backgroundColor: 'var(--status-a-bg)',
                      border: '1px solid var(--status-a-border)',
                      cursor: 'pointer',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, color: 'var(--text-primary)', fontSize: '0.88rem' }}>
                        {student.name}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.12rem' }}>
                        {student.studentId} • {student.department} Sem {student.semester}-{student.section}
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }} className="tabular-nums">
                      <span
                        className="badge badge-danger"
                        style={{ fontSize: '0.76rem', fontWeight: 800 }}
                      >
                        {formatPercentage(stats.percentage)}
                      </span>
                      <div style={{ fontSize: '0.69rem', color: 'var(--status-a-text)', fontWeight: 600, marginTop: '0.18rem' }}>
                        {projection.classesNeeded === Infinity
                          ? `${stats.present}/${stats.countable} P`
                          : `Needs +${projection.classesNeeded} P`}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
