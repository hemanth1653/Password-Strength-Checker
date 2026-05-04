export const COMMON_PASSWORDS = [
  'password', 'password123', '123456', '12345678', '1234567890',
  'qwerty', 'abc123', 'letmein', 'monkey', 'master', 'dragon',
  'baseball', 'football', 'shadow', 'superman', 'michael', 'ashley',
  'sunshine', 'princess', 'welcome', 'admin', 'login', 'hello',
  'pass', 'test', 'iloveyou', 'trustno1', 'password1', 'passw0rd',
  '111111', '000000', 'batman', 'access', 'solo', 'starwars',
];

export const DICTIONARY_WORDS = [
  'love', 'name', 'home', 'work', 'life', 'time', 'year', 'people',
  'way', 'day', 'man', 'woman', 'child', 'world', 'school', 'state',
  'family', 'hand', 'part', 'place', 'case', 'week', 'company', 'system',
  'program', 'question', 'game', 'night', 'book', 'point', 'number',
  'thing', 'water', 'money', 'city', 'name', 'country', 'power',
  'spring', 'summer', 'winter', 'autumn', 'sunday', 'monday', 'tuesday',
  'wednesday', 'thursday', 'friday', 'saturday', 'january', 'february',
];

export const SEQUENTIAL_PATTERNS = [
  '0123', '1234', '2345', '3456', '4567', '5678', '6789',
  '9876', '8765', '7654', '6543', '5432', '4321', '3210',
  'abcd', 'bcde', 'cdef', 'defg', 'efgh', 'fghi', 'ghij',
  'hijk', 'ijkl', 'jklm', 'klmn', 'lmno', 'mnop', 'nopq',
  'opqr', 'pqrs', 'qrst', 'rstu', 'stuv', 'tuvw', 'uvwx',
  'vwxy', 'wxyz', 'zyxw', 'yxwv', 'xwvu', 'wvut', 'vuts',
  'qwer', 'wert', 'erty', 'rtyu', 'tyui', 'yuio', 'uiop',
  'asdf', 'sdfg', 'dfgh', 'fghj', 'ghjk', 'hjkl', 'zxcv',
  'xcvb', 'cvbn', 'vbnm',
];

export function checkRules(password) {
  const rules = [];

  rules.push({
    id: 'length',
    label: 'At least 12 characters',
    passed: password.length >= 12,
    weight: 20,
  });

  rules.push({
    id: 'uppercase',
    label: 'Contains uppercase letter',
    passed: /[A-Z]/.test(password),
    weight: 15,
  });

  rules.push({
    id: 'lowercase',
    label: 'Contains lowercase letter',
    passed: /[a-z]/.test(password),
    weight: 15,
  });

  rules.push({
    id: 'number',
    label: 'Contains a number',
    passed: /[0-9]/.test(password),
    weight: 15,
  });

  rules.push({
    id: 'special',
    label: 'Contains special character (!@#$...)',
    passed: /[^A-Za-z0-9]/.test(password),
    weight: 20,
  });

  rules.push({
    id: 'noCommon',
    label: 'Not a common password',
    passed: !COMMON_PASSWORDS.includes(password.toLowerCase()),
    weight: 15,
  });

  return rules;
}
