import { useState } from 'react';
import { PasswordInput } from './components/PasswordInput.jsx';
import { StrengthMeter } from './components/StrengthMeter.jsx';
import { Suggestions } from './components/Suggestions.jsx';
import { GeneratedPasswords } from './components/GeneratedPasswords.jsx';
import { usePasswordStrength } from './hooks/usePasswordStrength.js';
import styles from './App.module.css';

export default function App() {
  const [password, setPassword] = useState('');
  const analysis = usePasswordStrength(password);

  return (
    <div className={styles.page}>
      {/* Background decoration */}
      <div className={styles.bgGlow} />

      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>🔐</span>
            <div>
              <h1 className={styles.title}>PASSWORD<br /><span className={styles.titleAccent}>ANALYZER</span></h1>
            </div>
          </div>
          <p className={styles.tagline}>
            Real-time strength analysis. Smart suggestions. Zero storage.
          </p>
          <div className={styles.pills}>
            <span className={styles.pill}>🛡️ Client-side only</span>
            <span className={styles.pill}>🔒 Never stored</span>
            <span className={styles.pill}>⚡ Instant analysis</span>
          </div>
        </header>

        {/* Main card */}
        <main className={styles.card}>
          {/* Password input */}
          <section className={styles.section}>
            <PasswordInput value={password} onChange={setPassword} />
          </section>

          {/* Strength meter - always show after input */}
          {password && (
            <section className={`${styles.section} ${styles.animated}`}>
              <StrengthMeter
                score={analysis.score}
                label={analysis.label}
                color={analysis.color}
                entropy={analysis.entropy}
                entropyLabel={analysis.entropyLabel}
                crackTime={analysis.crackTime}
                rules={analysis.rules}
              />
            </section>
          )}

          {/* Issues + Recommendations */}
          {password && (analysis.issues.length > 0 || analysis.recommendations.length > 0) && (
            <section className={`${styles.section} ${styles.animated}`}>
              <Suggestions
                issues={analysis.issues}
                recommendations={analysis.recommendations}
              />
            </section>
          )}

          {/* All good message */}
          {password && analysis.score >= 80 && analysis.issues.length === 0 && (
            <section className={`${styles.section} ${styles.animated}`}>
              <div className={styles.allGood}>
                <span className={styles.allGoodIcon}>✅</span>
                <div>
                  <div className={styles.allGoodTitle}>Excellent password!</div>
                  <div className={styles.allGoodText}>No issues detected. This password meets all security requirements.</div>
                </div>
              </div>
            </section>
          )}

          {/* Divider */}
          <div className={styles.divider} />

          {/* Password Generator */}
          <section className={styles.section}>
            <GeneratedPasswords originalPassword={password} />
          </section>
        </main>

        {/* Footer */}
        <footer className={styles.footer}>
          <span>Smart Password Analyzer</span>
          <span className={styles.footerDot}>·</span>
          <span>All analysis happens locally in your browser</span>
          <span className={styles.footerDot}>·</span>
          <span>Your passwords are never transmitted</span>
        </footer>
      </div>
    </div>
  );
}
