import { SEQUENTIAL_PATTERNS, DICTIONARY_WORDS, COMMON_PASSWORDS } from './passwordRules.js';

export function detectPatterns(password) {
  const issues = [];
  const lower = password.toLowerCase();

  // Check for common password
  if (COMMON_PASSWORDS.includes(lower)) {
    issues.push({ type: 'common', severity: 'critical', message: 'This is one of the most common passwords' });
  }

  // Check for sequential patterns
  for (const seq of SEQUENTIAL_PATTERNS) {
    if (lower.includes(seq)) {
      issues.push({ type: 'sequential', severity: 'high', message: `Contains sequential pattern "${seq}"` });
      break;
    }
  }

  // Check for repeating characters
  if (/(.)\1{2,}/.test(password)) {
    issues.push({ type: 'repeating', severity: 'medium', message: 'Contains repeating characters (e.g., "aaa")' });
  }

  // Check for dictionary words
  for (const word of DICTIONARY_WORDS) {
    if (word.length >= 4 && lower.includes(word)) {
      issues.push({ type: 'dictionary', severity: 'medium', message: `Contains common word "${word}"` });
      break;
    }
  }

  // Check for only numbers
  if (/^\d+$/.test(password)) {
    issues.push({ type: 'numbersOnly', severity: 'high', message: 'Password contains only numbers' });
  }

  // Check for only letters
  if (/^[a-zA-Z]+$/.test(password)) {
    issues.push({ type: 'lettersOnly', severity: 'medium', message: 'Password contains only letters' });
  }

  // Check for personal-looking patterns (years)
  if (/19\d{2}|20[0-2]\d/.test(password)) {
    issues.push({ type: 'year', severity: 'low', message: 'Contains what looks like a year — avoid birth years' });
  }

  // Check if too short
  if (password.length < 8) {
    issues.push({ type: 'short', severity: 'critical', message: 'Password is dangerously short' });
  } else if (password.length < 12) {
    issues.push({ type: 'short', severity: 'medium', message: 'Password is shorter than recommended (12+)' });
  }

  return issues;
}
