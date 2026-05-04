import { useState } from 'react';
import styles from './PasswordInput.module.css';

export function PasswordInput({ value, onChange }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={styles.wrapper}>
      <label className={styles.label}>
        <span className={styles.labelIcon}>🔑</span>
        ENTER PASSWORD
      </label>
      <div className={styles.inputRow}>
        <input
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder="Type your password..."
          className={styles.input}
          spellCheck={false}
          autoComplete="off"
        />
        <button
          type="button"
          onClick={() => setVisible(v => !v)}
          className={styles.toggle}
          title={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? '🙈' : '👁️'}
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className={styles.clear}
            title="Clear"
          >
            ✕
          </button>
        )}
      </div>
      <div className={styles.charCount}>
        <span style={{ color: value.length >= 12 ? '#00ff88' : value.length >= 8 ? '#ffcc00' : '#ff3355' }}>
          {value.length}
        </span>
        {' '}characters
      </div>
    </div>
  );
}
