import { useState } from 'react';
import styles from './GeneratedPasswords.module.css';
import { generateMultiple, generatePassphrase, strengthenPassword } from '../utils/generator.js';

export function GeneratedPasswords({ originalPassword }) {
  const [passwords, setPasswords] = useState([]);
  const [passphrases, setPassphrases] = useState([]);
  const [variations, setVariations] = useState([]);
  const [copied, setCopied] = useState(null);
  const [activeTab, setActiveTab] = useState('random');

  const handleGenerate = () => {
    setPasswords(generateMultiple(4, 16));
    setPassphrases([generatePassphrase(4), generatePassphrase(4), generatePassphrase(3)]);
    if (originalPassword) {
      setVariations(strengthenPassword(originalPassword));
    }
  };

  const copyToClipboard = async (text, id) => {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const allGenerated = passwords.length > 0 || passphrases.length > 0;

  const tabs = [
    { id: 'random', label: 'RANDOM' },
    { id: 'passphrase', label: 'PASSPHRASE' },
    ...(originalPassword ? [{ id: 'variations', label: 'VARIATIONS' }] : []),
  ];

  const currentList = activeTab === 'random' ? passwords
    : activeTab === 'passphrase' ? passphrases
    : variations;

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.title}>
          <span>⚡</span>
          PASSWORD GENERATOR
        </div>
        <button className={styles.generateBtn} onClick={handleGenerate}>
          {allGenerated ? '↺ Regenerate' : '+ Generate'}
        </button>
      </div>

      {allGenerated && (
        <div className={styles.content}>
          <div className={styles.tabs}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className={styles.list}>
            {currentList.map((pw, i) => (
              <div key={`${activeTab}-${i}`} className={styles.item} style={{ animationDelay: `${i * 0.06}s` }}>
                <span className={styles.pwText}>{pw}</span>
                <button
                  className={`${styles.copyBtn} ${copied === `${activeTab}-${i}` ? styles.copied : ''}`}
                  onClick={() => copyToClipboard(pw, `${activeTab}-${i}`)}
                >
                  {copied === `${activeTab}-${i}` ? '✓ Copied' : 'Copy'}
                </button>
              </div>
            ))}
          </div>

          {activeTab === 'variations' && originalPassword && (
            <p className={styles.variationNote}>
              ↑ Strengthened versions of "<strong>{originalPassword.slice(0, 20)}{originalPassword.length > 20 ? '…' : ''}</strong>"
            </p>
          )}
        </div>
      )}

      {!allGenerated && (
        <p className={styles.hint}>
          Click generate to create strong passwords. Never reuse passwords across sites.
        </p>
      )}
    </div>
  );
}
