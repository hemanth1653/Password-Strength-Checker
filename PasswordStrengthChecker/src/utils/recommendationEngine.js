export function getRecommendations(password, rules, issues) {
  const recs = [];

  const failedRules = rules.filter(r => !r.passed);

  for (const rule of failedRules) {
    switch (rule.id) {
      case 'length':
        recs.push({ icon: '📏', text: 'Make it longer — aim for at least 12 characters' });
        break;
      case 'uppercase':
        recs.push({ icon: '🔠', text: 'Add uppercase letters (A-Z) for more complexity' });
        break;
      case 'lowercase':
        recs.push({ icon: '🔡', text: 'Include lowercase letters (a-z)' });
        break;
      case 'number':
        recs.push({ icon: '🔢', text: 'Add at least one number (0-9)' });
        break;
      case 'special':
        recs.push({ icon: '✳️', text: 'Use special characters like !@#$%^&*' });
        break;
      case 'noCommon':
        recs.push({ icon: '🚫', text: 'This password is in known breach lists — change it immediately' });
        break;
    }
  }

  for (const issue of issues) {
    switch (issue.type) {
      case 'sequential':
        recs.push({ icon: '↗️', text: 'Avoid sequential patterns like "1234" or "abcd"' });
        break;
      case 'repeating':
        recs.push({ icon: '🔁', text: 'Avoid repeating characters like "aaa" or "111"' });
        break;
      case 'dictionary':
        recs.push({ icon: '📖', text: 'Avoid common dictionary words — they\'re easy to guess' });
        break;
      case 'year':
        recs.push({ icon: '📅', text: 'Don\'t use birth years or recognizable dates' });
        break;
      case 'numbersOnly':
        recs.push({ icon: '🔢', text: 'Don\'t use numbers only — mix in letters and symbols' });
        break;
      case 'lettersOnly':
        recs.push({ icon: '🔤', text: 'Don\'t use letters only — mix in numbers and symbols' });
        break;
    }
  }

  // Remove duplicates
  const seen = new Set();
  return recs.filter(r => {
    if (seen.has(r.text)) return false;
    seen.add(r.text);
    return true;
  });
}
