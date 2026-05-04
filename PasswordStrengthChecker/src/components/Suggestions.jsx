import styles from './Suggestions.module.css';

const SEVERITY_CONFIG = {
  critical: { color: '#ff3355', bg: 'rgba(255,51,85,0.08)', border: 'rgba(255,51,85,0.2)', tag: 'CRITICAL' },
  high:     { color: '#ff6633', bg: 'rgba(255,102,51,0.08)', border: 'rgba(255,102,51,0.2)', tag: 'HIGH' },
  medium:   { color: '#ffcc00', bg: 'rgba(255,204,0,0.08)', border: 'rgba(255,204,0,0.2)', tag: 'MEDIUM' },
  low:      { color: '#4488ff', bg: 'rgba(68,136,255,0.08)', border: 'rgba(68,136,255,0.2)', tag: 'LOW' },
};

export function Suggestions({ issues, recommendations }) {
  if (!issues.length && !recommendations.length) return null;

  return (
    <div className={styles.wrapper}>
      {issues.length > 0 && (
        <div className={styles.section}>
          <div className={styles.sectionTitle}>
            <span className={styles.sectionIcon}>⚠️</span>
            ISSUES DETECTED
            <span className={styles.badge}>{issues.length}</span>
          </div>
          <div className={styles.list}>
            {issues.map((issue, i) => {
              const cfg = SEVERITY_CONFIG[issue.severity] || SEVERITY_CONFIG.low;
              return (
                <div
                  key={i}
                  className={styles.issue}
                  style={{ background: cfg.bg, borderColor: cfg.border }}
                  style={{ '--issue-color': cfg.color, background: cfg.bg, borderColor: cfg.border }}
                >
                  <span className={styles.issueTag} style={{ color: cfg.color, borderColor: cfg.border }}>
                    {cfg.tag}
                  </span>
                  <span className={styles.issueText}>{issue.message}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {recommendations.length > 0 && (
        <div className={styles.section}>
          <div className={styles.sectionTitle}>
            <span className={styles.sectionIcon}>💡</span>
            RECOMMENDATIONS
          </div>
          <div className={styles.list}>
            {recommendations.map((rec, i) => (
              <div key={i} className={styles.rec}>
                <span className={styles.recIcon}>{rec.icon}</span>
                <span className={styles.recText}>{rec.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
