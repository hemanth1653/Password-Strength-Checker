const SYMBOLS = '!@#$%^&*()-_=+[]{}|;:,.<>?';
const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

const WORD_LIST = [
  'Tiger', 'Storm', 'Eagle', 'Falcon', 'Blaze', 'Nova', 'Swift',
  'Frost', 'Solar', 'Lunar', 'Zenith', 'Phantom', 'Cipher', 'Nexus',
  'Vortex', 'Prism', 'Vector', 'Orbit', 'Quartz', 'Raven',
  'Atlas', 'Cobalt', 'Jade', 'Onyx', 'Pearl', 'Ruby', 'Sapphire',
  'Amber', 'Crimson', 'Indigo', 'Violet', 'Azure', 'Cyan', 'Ember',
];

function randomChar(str) {
  return str[Math.floor(Math.random() * str.length)];
}

function shuffle(str) {
  return str.split('').sort(() => Math.random() - 0.5).join('');
}

export function generateRandomPassword(length = 16) {
  let password = '';
  // Ensure at least one of each type
  password += randomChar(UPPER);
  password += randomChar(LOWER);
  password += randomChar(DIGITS);
  password += randomChar(SYMBOLS);
  password += randomChar(SYMBOLS);

  const all = UPPER + LOWER + DIGITS + SYMBOLS;
  while (password.length < length) {
    password += randomChar(all);
  }

  return shuffle(password);
}

export function generatePassphrase(wordCount = 4) {
  const words = [];
  for (let i = 0; i < wordCount; i++) {
    words.push(WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)]);
  }
  const num = Math.floor(Math.random() * 900) + 100;
  const sym = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
  return words.join('-') + sym + num;
}

export function strengthenPassword(password) {
  if (!password) return [];
  const variations = [];

  // Variation 1: Leet speak + symbols
  let v1 = password
    .replace(/a/gi, '@')
    .replace(/e/gi, '3')
    .replace(/i/gi, '!')
    .replace(/o/gi, '0')
    .replace(/s/gi, '$');
  // Capitalize first, add number+symbol at end
  v1 = v1.charAt(0).toUpperCase() + v1.slice(1);
  if (!/[0-9]/.test(v1)) v1 += Math.floor(Math.random() * 90 + 10);
  if (!/[^A-Za-z0-9]/.test(v1)) v1 += '#';
  variations.push(v1);

  // Variation 2: Add random prefix/suffix
  const prefixes = ['Tr0n', 'Xy#', 'Qz!', 'Vx@'];
  const suffixes = ['#99', '$X2', '!7Z', '@88'];
  let v2 = password.charAt(0).toUpperCase() + password.slice(1);
  v2 = prefixes[Math.floor(Math.random() * prefixes.length)] + v2 + suffixes[Math.floor(Math.random() * suffixes.length)];
  variations.push(v2);

  // Variation 3: Interleave with random strong chars
  let v3 = '';
  const extras = ['@', '#', '$', '!', '*', '^'];
  for (let i = 0; i < Math.min(password.length, 8); i++) {
    v3 += password[i];
    if (i % 2 === 1) v3 += extras[Math.floor(Math.random() * extras.length)];
  }
  v3 = v3.charAt(0).toUpperCase() + v3.slice(1);
  if (!/[0-9]/.test(v3)) v3 += Math.floor(Math.random() * 90 + 10);
  variations.push(v3);

  return variations;
}

export function generateMultiple(count = 3, length = 16) {
  return Array.from({ length: count }, () => generateRandomPassword(length));
}
