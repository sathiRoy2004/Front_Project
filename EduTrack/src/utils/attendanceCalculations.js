/**
 * Centralized Attendance Calculation Utilities and Policy.
 *
 * ATTENDANCE STATUS DEFINITIONS:
 * - 'P' : Present (Earns attendance credit)
 * - 'A' : Absent (Does not earn attendance credit)
 * - 'PL': Internship Placed (Off-campus approved internship; excluded from countable denominator)
 * - 'E' : Official Engagement (College sports/symposium representation; excluded from countable denominator)
 *
 * CALCULATION FORMULA:
 * Countable Sessions = Present (P) + Absent (A)
 * Attendance % = (Present / Countable Sessions) * 100
 *
 * If Countable Sessions === 0, percentage is null ('N/A').
 */

export const ATTENDANCE_STATUS = {
  PRESENT: 'P',
  ABSENT: 'A',
  INTERNSHIP_PLACED: 'PL',
  OFFICIAL_ENGAGEMENT: 'E',
};

export const STATUS_CONFIG = {
  [ATTENDANCE_STATUS.PRESENT]: {
    code: 'P',
    label: 'Present',
    description: 'Present in class',
    badgeClass: 'badge-present',
    colorHex: '#047857',
    bgHex: 'rgba(52, 199, 89, 0.14)',
    borderHex: 'rgba(16, 185, 129, 0.32)',
    textColor: '#047857',
    chartColor: '#10b981',
  },
  [ATTENDANCE_STATUS.ABSENT]: {
    code: 'A',
    label: 'Absent',
    description: 'Unexcused absence',
    badgeClass: 'badge-absent',
    colorHex: '#ff3b30',
    bgHex: 'rgba(255, 59, 48, 0.12)',
    borderHex: 'rgba(255, 59, 48, 0.3)',
    textColor: '#c81e1e',
    chartColor: '#ff3b30',
  },
  [ATTENDANCE_STATUS.INTERNSHIP_PLACED]: {
    code: 'PL',
    label: 'Internship Placed',
    description: 'Official corporate internship',
    badgeClass: 'badge-placement',
    colorHex: '#5856d6',
    bgHex: 'rgba(88, 86, 214, 0.13)',
    borderHex: 'rgba(88, 86, 214, 0.3)',
    textColor: '#4338ca',
    chartColor: '#5856d6',
  },
  [ATTENDANCE_STATUS.OFFICIAL_ENGAGEMENT]: {
    code: 'E',
    label: 'Official Engagement',
    description: 'College event / sports representation',
    badgeClass: 'badge-engagement',
    colorHex: '#ff9500',
    bgHex: 'rgba(255, 149, 0, 0.14)',
    borderHex: 'rgba(255, 149, 0, 0.32)',
    textColor: '#b45309',
    chartColor: '#ff9500',
  },
};

export const DEFAULT_ATTENDANCE_THRESHOLD = 45; // Default 45% threshold

/**
 * Counts attendance statuses for a given array of records.
 * @param {Array<{ status: string }>} records
 * @returns {{
 *   total: number,
 *   present: number,
 *   absent: number,
 *   internshipPlaced: number,
 *   officialEngagement: number,
 *   countable: number,
 *   percentage: number|null
 * }}
 */
export const calculateAttendanceStats = (records = []) => {
  let present = 0;
  let absent = 0;
  let internshipPlaced = 0;
  let officialEngagement = 0;

  for (const record of records) {
    if (!record || !record.status) continue;
    switch (record.status) {
      case ATTENDANCE_STATUS.PRESENT:
        present++;
        break;
      case ATTENDANCE_STATUS.ABSENT:
        absent++;
        break;
      case ATTENDANCE_STATUS.INTERNSHIP_PLACED:
        internshipPlaced++;
        break;
      case ATTENDANCE_STATUS.OFFICIAL_ENGAGEMENT:
        officialEngagement++;
        break;
      default:
        break;
    }
  }

  const countable = present + absent;
  const percentage = countable > 0 ? Number(((present / countable) * 100).toFixed(1)) : null;

  return {
    total: records.length,
    present,
    absent,
    internshipPlaced,
    officialEngagement,
    countable,
    percentage,
  };
};

/**
 * Calculates individual attendance percentage from countable counts.
 * @param {number} present
 * @param {number} absent
 * @returns {number|null} percentage rounded to 1 decimal or null if no countable sessions
 */
export const calculatePercentage = (present = 0, absent = 0) => {
  const countable = present + absent;
  if (countable === 0) return null;
  return Number(((present / countable) * 100).toFixed(1));
};

/**
 * Determines whether a student is below the configured threshold.
 * Excludes students with null ('N/A') attendance.
 * @param {number|null} percentage
 * @param {number} threshold
 * @returns {boolean}
 */
export const isBelowThreshold = (percentage, threshold = DEFAULT_ATTENDANCE_THRESHOLD) => {
  if (percentage === null || percentage === undefined) return false;
  return percentage < threshold;
};

/**
 * Formats a percentage for display, e.g. "82.5%" or "N/A".
 * @param {number|null} percentage
 * @returns {string}
 */
export const formatPercentage = (percentage) => {
  if (percentage === null || percentage === undefined || isNaN(percentage)) {
    return 'N/A';
  }
  return `${percentage.toFixed(1)}%`;
};

/**
 * Generates a unique key for an attendance session entry: studentId_subjectId_date
 * @param {string} studentId
 * @param {string} subjectId
 * @param {string} date
 * @returns {string}
 */
export const getAttendanceRecordKey = (studentId, subjectId, date) => {
  return `${studentId}_${subjectId}_${date}`;
};

/**
 * Calculates attendance recovery or safe-absence margin relative to a target threshold.
 * - If below threshold: returns how many consecutive Present sessions are needed to reach threshold.
 * - If at/above threshold: returns how many consecutive Absent sessions can be absorbed without dropping below threshold.
 *
 * @param {number} present
 * @param {number} absent
 * @param {number} threshold
 * @returns {{ status: 'no-data'|'recovery'|'safe', classesNeeded: number, safeMargin: number }}
 */
export const calculateThresholdProjection = (
  present = 0,
  absent = 0,
  threshold = DEFAULT_ATTENDANCE_THRESHOLD
) => {
  const countable = present + absent;
  if (countable === 0) {
    return { status: 'no-data', classesNeeded: 0, safeMargin: 0 };
  }

  const pct = (present / countable) * 100;
  if (pct < threshold) {
    if (threshold >= 100) {
      return { status: 'recovery', classesNeeded: Infinity, safeMargin: 0 };
    }
    const needed = Math.ceil((threshold * countable - 100 * present) / (100 - threshold));
    return { status: 'recovery', classesNeeded: Math.max(1, needed), safeMargin: 0 };
  }

  if (threshold <= 0) {
    return { status: 'safe', classesNeeded: 0, safeMargin: Infinity };
  }

  const maxCountable = Math.floor((100 * present) / threshold);
  const margin = Math.max(0, maxCountable - countable);
  return { status: 'safe', classesNeeded: 0, safeMargin: margin };
};

