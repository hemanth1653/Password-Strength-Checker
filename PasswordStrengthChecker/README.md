# 🔐 Smart Password Analyzer

A modern React-based password strength checker with real-time analysis, entropy scoring, smart recommendations, and a built-in password generator.

## 🚀 Features

- **Real-time strength analysis** — instant feedback as you type
- **Entropy-based scoring** — cryptographic strength measurement in bits
- **Crack time estimation** — how long it would take to brute-force
- **Pattern detection** — sequential, repeating, dictionary, common passwords
- **Smart recommendations** — context-aware suggestions to improve your password
- **Password generator** — random, passphrase, and variations modes
- **Privacy-first** — 100% client-side, no passwords ever stored or transmitted

## 🛠️ Tech Stack

- React 18
- Vite 5
- CSS Modules
- Google Fonts (Syne + Space Mono)

## ⚙️ Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## 📂 Project Structure

```
src/
├── components/
│   ├── PasswordInput.jsx       # Password input with show/hide
│   ├── StrengthMeter.jsx       # Animated strength bar + stats
│   ├── Suggestions.jsx         # Issues & recommendations
│   └── GeneratedPasswords.jsx  # Password generator (3 modes)
├── utils/
│   ├── passwordRules.js        # Rule-based validation
│   ├── entropyCalculator.js    # Entropy & crack time math
│   ├── patternDetector.js      # Pattern/weakness detection
│   ├── generator.js            # Password generation logic
│   └── recommendationEngine.js # Smart suggestion engine
├── hooks/
│   └── usePasswordStrength.js  # Main analysis hook
├── App.jsx
├── App.module.css
├── index.css
└── main.jsx
```

## 🔍 How It Works

1. User types a password
2. `usePasswordStrength` hook runs all analysis in real time
3. **Rule checker** validates length, character types, common passwords
4. **Pattern detector** finds sequential patterns, repeating chars, dictionary words, years
5. **Entropy calculator** computes bit entropy and estimates crack time
6. **Recommendation engine** generates context-aware improvement tips
7. UI displays strength bar, stats panel, issues list, and suggestions

## 🔐 Security Notes

- Passwords are **never stored** anywhere
- All processing happens **locally in the browser**
- No network requests are made for password analysis
- Strength scoring uses both rule-based + entropy approaches

## 📈 Strength Levels

| Score | Level      | Entropy     |
|-------|------------|-------------|
| 0–20  | Very Weak  | < 28 bits   |
| 20–40 | Weak       | 28–36 bits  |
| 40–60 | Fair       | 36–60 bits  |
| 60–80 | Strong     | 60–80 bits  |
| 80+   | Very Strong| 80+ bits    |

## 📜 License

MIT License — free to use, modify, and distribute.
