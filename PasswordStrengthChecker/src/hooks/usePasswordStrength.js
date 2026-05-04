import { useMemo } from 'react';
import { checkRules } from '../utils/passwordRules.js';
import { calculateEntropy, getEntropyLabel, estimateCrackTime } from '../utils/entropyCalculator.js';
import { detectPatterns } from '../utils/patternDetector.js';
import { getRecommendations } from '../utils/recommendationEngine.js';

export function usePasswordStrength(password) {
  return useMemo(() => {
    if (!password) {
      return {
        score: 0,
        label: 'Enter a password',
        color: '#5a5a70',
        rules: [],
        issues: [],
        recommendations: [],
        entropy: 0,
        entropyLabel: { label: '', color: '#5a5a70' },
        crackTime: '-',
        percent: 0,
      };
    }

    const rules = checkRules(password);
    const issues = detectPatterns(password);
    const recommendations = getRecommendations(password, rules, issues);
    const entropy = calculateEntropy(password);
    const entropyLabel = getEntropyLabel(entropy);
    const crackTime = estimateCrackTime(entropy);

    // Score calculation
    const ruleScore = rules.reduce((acc, r) => acc + (r.passed ? r.weight : 0), 0);
    const issuePenalty = issues.reduce((acc, i) => {
      const pen = { critical: 25, high: 15, medium: 8, low: 3 };
      return acc + (pen[i.severity] || 0);
    }, 0);

    let rawScore = Math.max(0, ruleScore - issuePenalty);

    // Bonus for length
    if (password.length >= 16) rawScore = Math.min(100, rawScore + 10);
    if (password.length >= 20) rawScore = Math.min(100, rawScore + 5);

    const score = Math.min(100, Math.max(0, rawScore));

    let label, color;
    if (score < 20) { label = 'Very Weak'; color = '#ff3355'; }
    else if (score < 40) { label = 'Weak'; color = '#ff6633'; }
    else if (score < 60) { label = 'Fair'; color = '#ffcc00'; }
    else if (score < 80) { label = 'Strong'; color = '#00cc66'; }
    else { label = 'Very Strong'; color = '#00ff88'; }

    return {
      score,
      label,
      color,
      rules,
      issues,
      recommendations,
      entropy,
      entropyLabel,
      crackTime,
      percent: score,
    };
  }, [password]);
}
