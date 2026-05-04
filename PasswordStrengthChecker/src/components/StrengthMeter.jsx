import { useEffect, useRef } from 'react';
import styles from './StrengthMeter.module.css';

export function StrengthMeter({ score, label, color, entropy, entropyLabel, crackTime, rules }) {
  const barRef = useRef(null);

  useEffect(() => {
    if (barRef.current) {
      barRef.current.style.width = `${score}%`;
      barRef.current.style.background = color;
      barRef.current.style.boxShadow = score > 0 ? `0 0 12px ${color}55` : 'none';
    }
  }, [score, color]);

  const segments = [0, 25, 50, 75, 100];

  return (
    <div className={styles.wrapper}>
      {/* Main strength bar */}
      <div className={styles.barSection}>
        <div className={styles.barHeader}>
          <span className={styles.strengthLabel} style={{ color }}>
            {label}
          </span>
          <span className={styles.scoreText} style={{ color }}>
            {score}/100
          </span>
        </div>
        <div className={styles.barTrack}>
          <div ref={barRef} className={styles.barFill} />
          {/* Segment markers */}
          {[25, 50, 75].map(pos => (
            <div
              key={pos}
              className={styles.marker}
              style={{ left: `${pos}%` }}
            />
          ))}
        </div>
        <div className={styles.segmentLabels}>
          <span>Very Weak</span>
          <span>Weak</span>
          <span>Fair</span>
          <span>Strong</span>
          <span>Max</span>
        </div>
      </div>

      {/* Stats row */}
      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statLabel}>ENTROPY</span>
          <span className={styles.statValue} style={{ color: entropyLabel.color }}>
            {entropy} <span className={styles.statUnit}>bits</span>
          </span>
          <span className={styles.statSub}>{entropyLabel.label}</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.stat}>
          <span className={styles.statLabel}>CRACK TIME</span>
          <span className={styles.statValue} style={{ color: entropyLabel.color }}>
            {crackTime}
          </span>
          <span className={styles.statSub}>at 1T guesses/sec</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.stat}>
          <span className={styles.statLabel}>RULES</span>
          <span className={styles.statValue}>
            <span style={{ color: '#00ff88' }}>{rules.filter(r => r.passed).length}</span>
            <span style={{ color: 'var(--text3)' }}>/{rules.length}</span>
          </span>
          <span className={styles.statSub}>passed</span>
        </div>
      </div>

      {/* Rules checklist */}
      {rules.length > 0 && (
        <div className={styles.rules}>
          {rules.map(rule => (
            <div key={rule.id} className={`${styles.rule} ${rule.passed ? styles.rulePassed : styles.ruleFailed}`}>
              <span className={styles.ruleIcon}>{rule.passed ? '✓' : '✗'}</span>
              <span className={styles.ruleText}>{rule.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
