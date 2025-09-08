'use strict';

/**
 * Utility functions for handling dates.
 * All functions operate in UTC to avoid timezone inconsistencies.
 */

/**
 * Checks if the provided value is a valid Date object.
 * @param {any} d - Value to check.
 * @returns {boolean} True if valid Date, false otherwise.
 */
function isValid(d) {
  return d instanceof Date && !isNaN(d.getTime());
}

/**
 * Parses an ISO 8601 date string into a Date object (UTC).
 * Returns null if parsing fails.
 * @param {string} isoString - ISO date string.
 * @returns {Date|null}
 */
function parseISO(isoString) {
  if (typeof isoString !== 'string') return null;
  const date = new Date(isoString);
  return isValid(date) ? date : null;
}

/**
 * Formats a Date object according to a simple token pattern.
 * Supported tokens: YYYY, MM, DD, HH, mm, ss.
 * All values are zero‑padded to two digits except year.
 * @param {Date} date - Date to format (interpreted as UTC).
 * @param {string} pattern - Formatting pattern.
 * @returns {string|null} Formatted string or null if date invalid.
 */
function formatDate(date, pattern) {
  if (!isValid(date) || typeof pattern !== 'string') return null;
  const pad = (num) => String(num).padStart(2, '0');
  const replacements = {
    YYYY: date.getUTCFullYear(),
    MM: pad(date.getUTCMonth() + 1),
    DD: pad(date.getUTCDate()),
    HH: pad(date.getUTCHours()),
    mm: pad(date.getUTCMinutes()),
    ss: pad(date.getUTCSeconds())
  };
  return pattern.replace(/YYYY|MM|DD|HH|mm|ss/g, (match) => replacements[match]);
}

/**
 * Returns a new Date instance offset by a given number of days.
 * The operation is performed in UTC.
 * @param {Date} date - Base date.
 * @param {number} days - Number of days to add (can be negative).
 * @returns {Date|null}
 */
function addDays(date, days) {
  if (!isValid(date) || typeof days !== 'number') return null;
  const result = new Date(date.getTime());
  result.setUTCDate(result.getUTCDate() + days);
  return result;
}

/**
 * Calculates the whole‑day difference between two dates.
 * Result is positive when date2 is later than date1.
 * @param {Date} date1 - Earlier date.
 * @param {Date} date2 - Later date.
 * @returns {number|null} Difference in days or null if inputs invalid.
 */
function diffInDays(date1, date2) {
  if (!isValid(date1) || !isValid(date2)) return null;
  const msPerDay = 24 * 60 * 60 * 1000;
  // Truncate time components to UTC midnight for whole‑day diff.
  const utcMidnight = (d) => Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  return Math.round((utcMidnight(date2) - utcMidnight(date1)) / msPerDay);
}

module.exports = {
  isValid,
  parseISO,
  formatDate,
  addDays,
  diffInDays
};