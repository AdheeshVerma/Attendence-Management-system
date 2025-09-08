'use strict';

/**
 * Utility functions for input validation.
 * All functions return a boolean indicating whether the input satisfies the validation rule.
 */

/**
 * Checks if the provided value is a non‑empty string.
 * @param {any} value
 * @returns {boolean}
 */
function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Validates an email address using a RFC‑5322‑compatible regular expression.
 * @param {string} email
 * @returns {boolean}
 */
function isEmail(email) {
  if (typeof email !== 'string') return false;
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;
  return emailRegex.test(email.trim());
}

/**
 * Validates a phone number (E.164 format or common national formats).
 * Accepts digits, spaces, dashes, parentheses and leading '+'.
 * @param {string} phone
 * @returns {boolean}
 */
function isPhoneNumber(phone) {
  if (typeof phone !== 'string') return false;
  const cleaned = phone.replace(/\s+/g, '');
  const phoneRegex = /^(\+\d{1,3})?[-.\s]?\(?\d{1,4}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/;
  return phoneRegex.test(cleaned);
}

/**
 * Checks whether a password meets a basic strength policy:
 *   - Minimum 8 characters
 *   - At least one uppercase letter
 *   - At least one lowercase letter
 *   - At least one digit
 *   - At least one special character
 * @param {string} password
 * @returns {boolean}
 */
function isStrongPassword(password) {
  if (typeof password !== 'string') return false;
  const lengthOk = password.length >= 8;
  const upperOk = /[A-Z]/.test(password);
  const lowerOk = /[a-z]/.test(password);
  const digitOk = /\d/.test(password);
  const specialOk = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  return lengthOk && upperOk && lowerOk && digitOk && specialOk;
}

/**
 * Generic object validator.
 * The schema is an object where each key maps to a validation function.
 * The validator function receives the value and should return either:
 *   - true (valid)
 *   - false (invalid) or a string describing the error.
 * The result contains a boolean `valid` flag and an `errors` map.
 * @param {Object} obj
 * @param {Object<string, Function>} schema
 * @returns {{valid: boolean, errors: Object<string, string>}}
 */
function validateObject(obj, schema) {
  const errors = {};
  if (typeof obj !== 'object' || obj === null) {
    return { valid: false, errors: { _: 'Input must be a non‑null object' } };
  }
  for (const key of Object.keys(schema)) {
    const validator = schema[key];
    const value = obj[key];
    try {
      const result = validator(value);
      if (result === true) continue;
      if (result === false) {
        errors[key] = 'Invalid value';
      } else if (typeof result === 'string') {
        errors[key] = result;
      } else {
        errors[key] = 'Invalid value';
      }
    } catch (e) {
      errors[key] = e.message || 'Validation error';
    }
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

module.exports = {
  isNonEmptyString,
  isEmail,
  isPhoneNumber,
  isStrongPassword,
  validateObject,
};
