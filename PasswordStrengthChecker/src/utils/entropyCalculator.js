export function calculateEntropy(password) {
  if (!password) return 0;

  let charsetSize = 0;
  if (/[a-z]/.test(password)) charsetSize += 26;
  if (/[A-Z]/.test(password)) charsetSize += 26;
  if (/[0-9]/.test(password)) charsetSize += 10;
  if (/[^A-Za-z0-9]/.test(password)) charsetSize += 32;

  if (charsetSize === 0) return 0;

  const entropy = Math.log2(Math.pow(charsetSize, password.length));
  return Math.round(entropy);
}

export function getEntropyLabel(entropy) {
  if (entropy < 28) return { label: 'Trivial', color: '#ff3355' };
  if (entropy < 36) return { label: 'Weak', color: '#ff8833' };
  if (entropy < 60) return { label: 'Reasonable', color: '#ffcc00' };
  if (entropy < 80) return { label: 'Strong', color: '#00cc66' };
  return { label: 'Very Strong', color: '#00ff88' };
}

export function estimateCrackTime(entropy) {
  // Assuming 1 trillion guesses per second (modern GPU cluster)
  const guessesPerSecond = 1e12;
  const totalCombinations = Math.pow(2, entropy);
  const seconds = totalCombinations / (2 * guessesPerSecond);

  if (seconds < 1) return 'instantly';
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
  if (seconds < 2592000) return `${Math.round(seconds / 86400)} days`;
  if (seconds < 31536000) return `${Math.round(seconds / 2592000)} months`;
  if (seconds < 31536000 * 1000) return `${Math.round(seconds / 31536000)} years`;
  if (seconds < 31536000 * 1e6) return `${(seconds / 31536000 / 1000).toFixed(1)}k years`;
  return 'millions of years';
}
